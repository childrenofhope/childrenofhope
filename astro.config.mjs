// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://childrenofhopecdc.com",
  output: "static",
  trailingSlash: "ignore",
  // The brand assets page is shared by direct link only — keep it out of the sitemap.
  integrations: [sitemap({ filter: (page) => !page.includes("/brand-assets") })],
  build: {
    // Keep clean URLs (e.g. /contact) as .html files Cloudflare Pages serves directly.
    format: "file",
  },
});
