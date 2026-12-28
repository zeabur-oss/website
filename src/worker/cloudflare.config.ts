// The site on Cloudflare Workers, deployed by .github/workflows/pages.yml: the files of dist/ as
// static assets, and worker.ts for old addresses.
import { bindings, defineConfig } from "cf/config"
import { siteOrigin } from "../lib/urls.ts"
import { workerRules } from "../shutdown/ended.ts"

export default defineConfig({
  worker: {
    name: "zeabur-oss-website",
    entrypoint: "./worker.ts",
    compatibilityDate: "2026-12-07",
    env: { ASSETS: bindings.assets() },
    assets: {
      // Pages are dist/<path>/index.html at URLs without a trailing slash (astro.config.ts).
      htmlHandling: "drop-trailing-slash",
      // A missing page gets the nearest 404.html, so each language has its own.
      notFoundHandling: "404-page",
      runWorkerFirst: workerRules,
    },
    domains: [new URL(siteOrigin).host],
    workersDev: false,
  },
})
