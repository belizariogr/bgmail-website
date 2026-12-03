import { CACHEABLE, handle } from "../src/lib/server.ts";

interface Env {
  ASSETS: Fetcher;
}

/** Runs only for the paths in `public/_routes.json`; the rest is served as static files. */
export const onRequest: PagesFunction<Env> = async ({ request, env, waitUntil }) => {
  const cache = caches.default;
  // Query strings don't change the answer, so they don't split the cache.
  const { origin, pathname } = new URL(request.url);
  const key = new Request(origin + pathname);
  const read = request.method === "GET" && pathname !== "/";

  const cached = read ? await cache.match(key) : undefined;
  if (cached) return cached;

  const response = await handle(request, {
    fetch: (url, init) => fetch(url, init),
    serveAsset: (assetRequest) => env.ASSETS.fetch(assetRequest),
    country: request.cf?.country as string | undefined,
  });
  if (read && response.headers.get("cache-control") === CACHEABLE) {
    waitUntil(cache.put(key, response.clone()));
  }
  return response;
};
