import assert from "node:assert/strict";
import { test } from "node:test";
import { CACHEABLE, type Deps, handle } from "../src/lib/server.ts";

const BASE = "https://github.com/belizariogr/bgmail/releases";

/** GitHub answering with release `version`; `missing` files don't exist. */
function deps({ version = "0.6.0", missing = false, down = false } = {}): Deps {
  return {
    fetch: async (url) => {
      if (down) throw new Error("network");
      if (url === `${BASE}/latest`) {
        return new Response(null, { status: 302, headers: { location: `${BASE}/tag/v${version}` } });
      }
      return new Response(null, { status: missing ? 404 : 302 });
    },
    serveAsset: async () => new Response("asset", { status: 404 }),
  };
}

const get = (path: string, d: Deps) => handle(new Request(`https://site.test${path}`), d);

test("a download redirects to the latest release's file", async () => {
  const response = await get("/download/macos-arm64", deps());
  assert.equal(response.status, 302);
  assert.equal(response.headers.get("location"), `${BASE}/download/v0.6.0/BGMail_0.6.0_aarch64.dmg`);
  assert.equal(response.headers.get("cache-control"), CACHEABLE);
});

test("without the file or GitHub, it leads to the release page and isn't cached", async () => {
  for (const d of [deps({ missing: true }), deps({ down: true })]) {
    const response = await get("/download/windows-exe", d);
    assert.equal(response.headers.get("location"), `${BASE}/latest`);
    assert.equal(response.headers.get("cache-control"), "no-store");
  }
});

test("the version is reported, or an error when unknown", async () => {
  assert.deepEqual(await (await get("/api/version", deps())).json(), { version: "0.6.0" });
  assert.equal((await get("/api/version", deps({ down: true }))).status, 502);
});

test("anything else is left to the static site", async () => {
  for (const path of ["/download/nope", "/download/", "/download/linux-deb/x", "/api/other"]) {
    assert.equal(await (await get(path, deps())).text(), "asset", path);
  }
});

test("the root is the page in the visitor's language, without a redirect", async () => {
  const visit = async (headers: Record<string, string>) =>
    handle(new Request("https://site.test/?ref=x", { headers }), {
      ...deps(),
      serveAsset: async ({ url }) => new Response(new URL(url).pathname, { headers: { etag: "x" } }),
    });

  const brazilian = await visit({ "accept-language": "pt-BR,en;q=0.5" });
  assert.equal(brazilian.status, 200);
  assert.equal(await brazilian.text(), "/lang/pt-br/");
  assert.equal(brazilian.headers.get("content-language"), "pt-BR");
  assert.equal(brazilian.headers.get("cache-control"), "private, no-cache");
  assert.equal(brazilian.headers.get("etag"), "x");
  assert.equal(brazilian.headers.get("set-cookie"), null);

  const chosen = await visit({ cookie: "a=b; lang=de; c=d", "accept-language": "pt-BR" });
  assert.match(chosen.headers.get("set-cookie") ?? "", /^lang=de; .*Max-Age=31536000/);
  assert.equal(await chosen.text(), "/lang/de/");
  const invalid = await visit({ cookie: "lang=//evil.test", "accept-language": "ja" });
  assert.equal(await invalid.text(), "/lang/ja/");
});

test("the root is a page even when the language's file is missing", async () => {
  const response = await handle(new Request("https://site.test/"), {
    ...deps(),
    serveAsset: async ({ url }) =>
      new URL(url).pathname === "/" ? new Response("home") : new Response("", { status: 404 }),
  });
  assert.equal(await response.text(), "home");
});
