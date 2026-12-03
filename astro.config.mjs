import { defineConfig } from "astro/config";

export default defineConfig({
  // The published address, set in the Cloudflare build (see README). Without it
  // the pages leave out the tags that need absolute addresses.
  site: process.env.SITE_URL || undefined,
  // The Worker answers `/` with the visitor's language; this is for `npm run dev`.
  redirects: { "/": "/en/" },
});
