import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const site = process.env.SITE_URL || "https://flexarion.alwaysdata.net";
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  integrations: [
    sitemap({
      // Les versions embarquées (itch.io / Game Jolt) ne sont pas des pages à indexer.
      filter: (page) => !page.includes("/jouer/embed/") && !page.includes("/jouer/rewire-embed/"),
      lastmod: new Date(),
      i18n: {
        defaultLocale: "fr",
        locales: {
          fr: "fr-FR",
        },
      },
    }),
  ],
  build: {
    inlineStylesheets: "always",
  },
});
