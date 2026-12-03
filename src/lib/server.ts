import { LOCALE_COOKIE, LOCALES, localePath, pickLocale } from "./locales.ts";
import {
  assetUrl,
  type Fetch,
  isDownloadTarget,
  LATEST_RELEASE_URL,
  latestVersion,
} from "./releases.ts";

/** Of answers about the latest release: a new one takes up to 5 minutes to show. */
export const CACHEABLE = "public, max-age=300";

export interface Deps {
  fetch: Fetch;
  /** Serves the static site, including its 404 page. */
  serveAsset: (request: Request) => Promise<Response>;
  /** The visitor's country (ISO 3166), as Cloudflare sees it. */
  country?: string | undefined;
}

/** Whether GitHub has the file: a release could rename or lack one. */
async function exists(deps: Deps, url: string): Promise<boolean> {
  try {
    const { status } = await deps.fetch(url, { method: "HEAD", redirect: "manual" });
    return status < 400;
  } catch {
    return false;
  }
}

function redirect(location: string, cacheControl: string): Response {
  return new Response(null, {
    status: 302,
    headers: { location, "cache-control": cacheControl },
  });
}

export async function handle(request: Request, deps: Deps): Promise<Response> {
  const { pathname } = new URL(request.url);

  if (pathname === "/") {
    const cookie = request.headers.get("cookie") ?? "";
    const chosen = cookie.match(new RegExp(`(?:^|;\\s*)${LOCALE_COOKIE}=([^;]*)`))?.[1];
    const locale = pickLocale({
      chosen,
      country: deps.country,
      acceptLanguage: request.headers.get("accept-language"),
    });
    // The page itself, at the root's address: no redirect, no page in between.
    const page = await deps.serveAsset(new Request(new URL(localePath(locale), request.url), request));
    const headers = new Headers(page.headers);
    headers.set("cache-control", "private, no-cache");
    headers.set("content-language", LOCALES[locale].lang);
    // Safari keeps a script's cookie for 7 days, and the server's for as long as it says.
    if (chosen === locale) {
      headers.append("set-cookie", `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`);
    }
    return new Response(page.body, { status: page.status, headers });
  }

  if (pathname === "/api/version") {
    const version = await latestVersion(deps.fetch);
    return Response.json(
      { version },
      { status: version ? 200 : 502, headers: { "cache-control": version ? CACHEABLE : "no-store" } },
    );
  }

  const target = pathname.match(/^\/download\/([^/]+)$/)?.[1] ?? "";
  if (isDownloadTarget(target)) {
    const version = await latestVersion(deps.fetch);
    const url = version && assetUrl(target, version);
    // The release's own page still gets the visitor the file.
    return url && (await exists(deps, url))
      ? redirect(url, CACHEABLE)
      : redirect(LATEST_RELEASE_URL, "no-store");
  }

  return deps.serveAsset(request);
}
