import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { SITE } from "./src/config.mjs";

// Static build for Cloudflare Pages (output: dist/).
export default defineConfig({
  site: SITE.url,
  trailingSlash: "always",
  integrations: [sitemap()],
  // CSS is ~5 KB: inline it (one request less, and the built pages can be opened straight from disk).
  build: { format: "directory", inlineStylesheets: "always" },
});
