// The site as static assets on Cloudflare Workers, deployed by .github/workflows/pages.yml.
import { defineConfig } from "cf/config"
import { siteOrigin } from "./src/lib/urls.ts"

export default defineConfig({
  worker: {
    name: "zeabur-oss-website",
    compatibilityDate: "2026-12-07",
    assets: {
      // Pages are dist/<path>/index.html at URLs without a trailing slash (astro.config.ts).
      htmlHandling: "drop-trailing-slash",
      // A missing page gets the nearest 404.html, so each language has its own.
      notFoundHandling: "404-page",
    },
    domains: [new URL(siteOrigin).host],
    workersDev: false,
  },
})
