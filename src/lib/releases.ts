/** The app's releases on GitHub, shared by the pages and the function. */

export const REPO_URL = "https://github.com/belizariogr/bgmail";
export const LATEST_RELEASE_URL = `${REPO_URL}/releases/latest`;
export const INSTALL_COMMAND = `curl -fL ${LATEST_RELEASE_URL}/download/install.sh | sh`;

/**
 * Release file of each download. The names are the ones the app's release
 * workflow publishes (its updater, `crates/auto_update`, relies on them too).
 */
const FILES = {
  "macos-arm64": (v: string) => `BGMail_${v}_aarch64.dmg`,
  "macos-x64": (v: string) => `BGMail_${v}_x86_64.dmg`,
  "windows-exe": (v: string) => `BGMail_${v}_x64-setup.exe`,
  "windows-msi": (v: string) => `BGMail_${v}_x64_en-US.msi`,
  "linux-appimage": (v: string) => `BGMail_${v}_x86_64.AppImage`,
  "linux-deb": () => "bgmail-linux-x86_64.deb",
  "linux-rpm": () => "bgmail-linux-x86_64.rpm",
  "linux-arch": () => "bgmail-linux-x86_64.pkg.tar.zst",
  "linux-tarball": () => "bgmail-linux-x86_64.tar.gz",
} satisfies Record<string, (version: string) => string>;

export type DownloadTarget = keyof typeof FILES;
export const DOWNLOAD_TARGETS = Object.keys(FILES) as DownloadTarget[];

export function isDownloadTarget(value: string): value is DownloadTarget {
  return Object.hasOwn(FILES, value);
}

/** The site's own address for a download, always the latest release's file. */
export function downloadPath(target: DownloadTarget): string {
  return `/download/${target}`;
}

export function assetUrl(target: DownloadTarget, version: string): string {
  return `${REPO_URL}/releases/download/v${version}/${FILES[target](version)}`;
}

/** Version in the address `releases/latest` redirects to (`…/releases/tag/v1.2.3`). */
export function versionFromReleaseUrl(location: string | null): string | null {
  return location?.match(/\/releases\/tag\/v(\d+\.\d+\.\d+)$/)?.[1] ?? null;
}

export type Fetch = (url: string, init: RequestInit) => Promise<Response>;

/**
 * Version of the latest release, or `null` when GitHub doesn't answer. Read from
 * the `releases/latest` redirect and not from GitHub's API, whose anonymous limit
 * is per IP address, and Workers and build machines share theirs.
 */
export async function latestVersion(fetch: Fetch): Promise<string | null> {
  try {
    const response = await fetch(LATEST_RELEASE_URL, { method: "HEAD", redirect: "manual" });
    return versionFromReleaseUrl(response.headers.get("location"));
  } catch {
    return null;
  }
}
