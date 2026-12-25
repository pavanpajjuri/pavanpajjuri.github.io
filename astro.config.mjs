import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://pavanpajjuri.github.io",
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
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
