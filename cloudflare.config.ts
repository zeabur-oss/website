// The site as static assets on Cloudflare Workers, deployed by .github/workflows/pages.yml.
import { defineConfig } from "cf/config"

export default defineConfig({
  worker: {
    name: "zeabur-oss-website",
    compatibilityDate: "2026-12-07",
    assets: {
      // Pages are dist/<path>/index.html at URLs without a trailing slash (astro.config.ts).
      htmlHandling: "drop-trailing-slash",
      notFoundHandling: "404-page",
    },
    domains: ["oss.zeabur.com"],
    workersDev: false,
  },
})
