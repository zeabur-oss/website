import { bindings, defineConfig, triggers } from "cf/config"

export default defineConfig(({ mode }) => ({
  worker: {
    name: "zeabur-apex",
    compatibilityDate: "2026-12-07",
    entrypoint: "./worker.js",
    workersDev: false,
    previewUrls: false,
    assets: {
      htmlHandling: "drop-trailing-slash",
      notFoundHandling: "404-page",
      runWorkerFirst: true,
    },
    env: {
      ASSETS: bindings.assets(),
      DASHBOARD: bindings.text("open"),
      SITEMAPS_UNTIL: bindings.text("2027-01-15T00:00:00Z"),
      LOCAL_PREVIEW: bindings.text(mode === "development" ? "yes" : "no"),
    },
    triggers: ["zeabur.com", "www.zeabur.com", "docs.zeabur.com", "oss.zeabur.com"].map((host) =>
      triggers.fetch({ pattern: host + "/*", zone: "zeabur.com" }),
    ),
  },
}))
