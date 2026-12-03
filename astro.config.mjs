import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.SITE_URL || "https://bgmail.app",
  // `privacy.astro` is served at /privacy itself, without a redirect to /privacy/.
  build: { format: "preserve" },
  // Older browsers get the theme's `light-dark()` colors and the header's blur in a form they know.
  vite: { build: { cssTarget: ["chrome111", "edge111", "firefox114", "safari16.4"] } },
});
