import { CACHEABLE, handle } from "./handler.ts";

interface Env {
  ASSETS: Fetcher;
}

export default {
  async fetch(request, env, ctx) {
    const cache = caches.default;
    // Query strings don't change the answer, so they don't split the cache.
    const { origin, pathname } = new URL(request.url);
    const key = new Request(origin + pathname);
    const read = request.method === "GET";

    const cached = read ? await cache.match(key) : undefined;
    if (cached) return cached;

    const response = await handle(request, {
      fetch: (url, init) => fetch(url, init),
      serveAsset: (assetRequest) => env.ASSETS.fetch(assetRequest),
      country: request.cf?.country,
    });
    if (read && response.headers.get("cache-control") === CACHEABLE) {
      ctx.waitUntil(cache.put(key, response.clone()));
    }
    return response;
  },
} satisfies ExportedHandler<Env>;
