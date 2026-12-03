import {
  assetUrl,
  isDownloadTarget,
  LATEST_RELEASE_URL,
  versionFromReleaseUrl,
} from "../lib/releases.ts";

/** Of answers about the latest release: a new one takes up to 5 minutes to show. */
export const CACHEABLE = "public, max-age=300";

export interface Deps {
  fetch: (url: string, init: RequestInit) => Promise<Response>;
  /** Serves the static site, including its 404 page. */
  serveAsset: (request: Request) => Promise<Response>;
}

/**
 * Version of the latest release. Read from GitHub's `releases/latest` redirect
 * and not from its API, whose anonymous limit is per IP address, and Workers
 * share theirs.
 */
async function latestVersion(deps: Deps): Promise<string | null> {
  try {
    const response = await deps.fetch(LATEST_RELEASE_URL, { method: "HEAD", redirect: "manual" });
    return versionFromReleaseUrl(response.headers.get("location"));
  } catch {
    return null;
  }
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

  if (pathname === "/api/version") {
    const version = await latestVersion(deps);
    return Response.json(
      { version },
      { status: version ? 200 : 502, headers: { "cache-control": version ? CACHEABLE : "no-store" } },
    );
  }

  const target = pathname.match(/^\/download\/([^/]+)$/)?.[1] ?? "";
  if (isDownloadTarget(target)) {
    const version = await latestVersion(deps);
    const url = version && assetUrl(target, version);
    // The release's own page still gets the visitor the file.
    return url && (await exists(deps, url))
      ? redirect(url, CACHEABLE)
      : redirect(LATEST_RELEASE_URL, "no-store");
  }

  return deps.serveAsset(request);
}
