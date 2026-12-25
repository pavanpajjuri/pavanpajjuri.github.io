import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://pavanpajjuri.github.io",
  integrations: [sitemap()],
  // Addresses used by the previous version of the site.
  redirects: {
    "/home": "/",
    "/splash": "/",
    "/experience": "/#experience",
    "/projects": "/#projects",
    "/opensource": "/#projects",
    "/education": "/#education",
    "/contact": "/#contact",
  },
});
