import assert from "node:assert/strict";
import { test } from "node:test";
import { assetUrl, DOWNLOAD_TARGETS, isDownloadTarget, versionFromReleaseUrl } from "../src/lib/releases.ts";

test("every target names a file published in release v0.5.0", () => {
  const published = [
    "bgmail-linux-x86_64.deb",
    "bgmail-linux-x86_64.pkg.tar.zst",
    "bgmail-linux-x86_64.rpm",
    "bgmail-linux-x86_64.tar.gz",
    "BGMail_0.5.0_aarch64.dmg",
    "BGMail_0.5.0_x64-setup.exe",
    "BGMail_0.5.0_x64_en-US.msi",
    "BGMail_0.5.0_x86_64.AppImage",
    "BGMail_0.5.0_x86_64.dmg",
  ];
  const names = DOWNLOAD_TARGETS.map((target) => assetUrl(target, "0.5.0").split("/").at(-1));
  assert.deepEqual(names.toSorted(), published.toSorted());
});

test("the version comes from the tag's address only", () => {
  const base = "https://github.com/belizariogr/bgmail/releases";
  assert.equal(versionFromReleaseUrl(`${base}/tag/v1.12.3`), "1.12.3");
  assert.equal(versionFromReleaseUrl(base), null);
  assert.equal(versionFromReleaseUrl(null), null);
});

test("only known targets are accepted", () => {
  assert.ok(isDownloadTarget("linux-deb"));
  assert.ok(!isDownloadTarget("toString"));
  assert.ok(!isDownloadTarget(""));
});
