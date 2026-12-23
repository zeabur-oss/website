// The site as a Cloudflare Worker with static assets, deployed by .github/workflows/pages.yml.
import { bindings, defineConfig } from "cf/config"
import { siteOrigin } from "../lib/urls.ts"

export default defineConfig({
  worker: {
    name: "zeabur-oss-website",
    compatibilityDate: "2026-12-07",
    entrypoint: "./worker.ts",
    assets: {
      // Pages are dist/<path>/index.html at URLs without a trailing slash (astro.config.ts).
      htmlHandling: "drop-trailing-slash",
      notFoundHandling: "404-page",
      runWorkerFirst: ["/*", "!/_astro/*"],
    },
    env: { ASSETS: bindings.assets() },
    domains: [new URL(siteOrigin).host],
    workersDev: false,
  },
})
