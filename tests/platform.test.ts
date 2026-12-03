import assert from "node:assert/strict";
import { test } from "node:test";
import { detectOs, primaryTarget } from "../src/lib/platform.ts";

const UA = {
  safariMac: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15",
  edgeWindows: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/150.0.0.0 Safari/537.36 Edg/150.0.0.0",
  firefoxLinux: "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:150.0) Gecko/20100101 Firefox/150.0",
  android: "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 Chrome/150.0.0.0 Mobile Safari/537.36",
  iphone: "Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1",
  chromeOs: "Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 Chrome/150.0.0.0 Safari/537.36",
};

test("desktop systems are recognized", () => {
  assert.equal(detectOs({ userAgent: UA.safariMac }), "macos");
  assert.equal(detectOs({ userAgent: UA.edgeWindows }), "windows");
  assert.equal(detectOs({ userAgent: UA.firefoxLinux }), "linux");
  assert.equal(detectOs({ userAgent: "", platform: "Windows" }), "windows");
});

test("systems BGMail doesn't run on are unknown", () => {
  for (const userAgent of [UA.android, UA.iphone, UA.chromeOs, ""]) {
    assert.equal(detectOs({ userAgent }), "unknown");
  }
  assert.equal(detectOs({ userAgent: UA.safariMac, maxTouchPoints: 5 }), "unknown", "iPad");
});

test("each system gets its main download", () => {
  assert.equal(primaryTarget("macos"), "macos-arm64");
  assert.equal(primaryTarget("macos", "arm"), "macos-arm64");
  assert.equal(primaryTarget("macos", "x86"), "macos-x64");
  assert.equal(primaryTarget("windows"), "windows-exe");
  assert.equal(primaryTarget("linux"), "linux-appimage");
  assert.equal(primaryTarget("unknown"), null);
});
