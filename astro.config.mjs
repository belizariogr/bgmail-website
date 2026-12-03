import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.SITE_URL || "https://bgmail.app",
  // `privacy.astro` is served at /privacy itself, without a redirect to /privacy/.
  build: { format: "preserve" },
});
