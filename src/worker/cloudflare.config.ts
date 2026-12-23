import { bindings, defineConfig, triggers } from "cf/config"

export default defineConfig(({ mode }) => {
  const oss = mode === "oss"
  return {
    worker: {
      name: oss ? "zeabur-oss-website" : "zeabur-apex",
      compatibilityDate: "2026-12-07",
      entrypoint: "./worker.js",
      workersDev: false,
      previewUrls: false,
      assets: {
        htmlHandling: "drop-trailing-slash",
        notFoundHandling: "404-page",
        // Keep the existing OSS assets and _redirects ahead of legacy URLs.
        runWorkerFirst: !oss,
      },
      ...(oss
        ? {
            // Navigation must reach the Worker on a miss, not the static 404 page.
            compatibilityFlags: ["assets_navigation_has_no_effect"],
            domains: ["oss.zeabur.com"],
            env: { ASSETS: bindings.assets(), OSS: bindings.text("yes") },
          }
        : {
            env: {
              ASSETS: bindings.assets(),
              DASHBOARD: bindings.text("open"),
              SITEMAPS_UNTIL: bindings.text("2027-01-15T00:00:00Z"),
              LOCAL_PREVIEW: bindings.text(mode === "development" ? "yes" : "no"),
            },
            triggers: ["zeabur.com", "www.zeabur.com", "docs.zeabur.com", "oss.zeabur.com"].map(
              (host) => triggers.fetch({ pattern: host + "/*", zone: "zeabur.com" }),
            ),
          }),
    },
  }
})
