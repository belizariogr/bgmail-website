/** Which download to offer a visitor. Runs in the browser. */

import type { DownloadTarget } from "./releases.ts";

export type Os = "macos" | "windows" | "linux" | "unknown";

export interface BrowserHints {
  userAgent: string;
  /** `navigator.userAgentData?.platform` (Chromium only). */
  platform?: string;
  /** Tells an iPad, which presents itself as a Mac, from one. */
  maxTouchPoints?: number;
}

/** `unknown` covers phones, tablets and ChromeOS, which BGMail doesn't run on. */
export function detectOs({ userAgent, platform = "", maxTouchPoints = 0 }: BrowserHints): Os {
  if (/Android|iPhone|iPad|iPod|CrOS|Mobile/i.test(userAgent)) return "unknown";
  if (/Windows/i.test(platform) || /Windows NT/i.test(userAgent)) return "windows";
  if (/macOS/i.test(platform) || /Macintosh/i.test(userAgent)) {
    return maxTouchPoints > 1 ? "unknown" : "macos";
  }
  if (/Linux/i.test(platform) || /Linux|X11/i.test(userAgent)) return "linux";
  return "unknown";
}

/**
 * The main download of a system. Only Chromium tells a Mac's CPU
 * (`architecture`); elsewhere Apple silicon is the likely one, and the page
 * keeps the Intel link beside it.
 */
export function primaryTarget(os: Os, architecture?: string): DownloadTarget | null {
  switch (os) {
    case "macos":
      return architecture === "x86" ? "macos-x64" : "macos-arm64";
    case "windows":
      return "windows-exe";
    case "linux":
      return "linux-appimage";
    case "unknown":
      return null;
  }
}
