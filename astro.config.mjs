import { defineConfig } from "astro/config";

export default defineConfig({
  // The published address: a domain of its own comes from the Cloudflare build (see README).
  site: process.env.SITE_URL || "https://bgmail-website.pages.dev",
});
