import type { AstroIntegration } from "astro"
import { router } from "../src/worker/routes.ts"

import { docsPages } from "../src/lib/content.ts"
import { locales, localePrefix } from "../src/lib/urls.ts"
import changes from "../src/content/archive/changelogs/en.json"

// Mirror the apex Worker without a prior production build. Keep Astro in
// charge of its assets, HMR, and normal page canonicalization.
export function previewRoute(aliases: Record<string, string>) {
  const docs = [...docsPages().values()].flatMap(({ path }) => [path, path + ".md"])
  for (const locale of locales) docs.push(localePrefix(locale) + "/docs/search.json")
  const route = router({ aliases, docs, changelogs: changes.map(({ slug }) => slug) })
  return (path: string) => {
    const url = new URL(path, "https://zeabur.com")
    if (url.origin !== "https://zeabur.com") return
    const result = route(url)
    if (
      result.page ||
      (result.location &&
        /^\/(?:[a-z]{2}-[a-z]{2}\/)?(?:templates|blogs|changelogs?|models|product|docs\/(?:[a-z]{2}-[a-z]{2}\/)?marketplace)(?:\/|$)/i.test(
          url.pathname,
        ))
    )
      return result
  }
}

export const previewLegacy = (aliases: Record<string, string>): AstroIntegration => ({
  name: "legacy-preview",
  hooks: {
    "astro:config:setup"({ command, updateConfig }) {
      // Let the Worker handle legacy URLs ending in / before Astro rejects them.
      if (command === "dev") updateConfig({ trailingSlash: "ignore" })
    },
    "astro:server:setup"({ server }) {
      const route = previewRoute(aliases)
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || (req.method !== "GET" && req.method !== "HEAD")) return next()
        const result = route(req.url)
        if (!result) return next()
        if (result.location) {
          const { pathname, search } = new URL(result.location)
          res
            .writeHead(result.status, { Location: pathname + search, "Cache-Control": "no-store" })
            .end()
          return
        }
        if (!result.page) return next()
        // Ask the local Astro server to render the same retirement page the Worker serves.
        try {
          const page = await fetch("http://localhost:" + req.socket.localPort + result.page)
          if (!page.ok) throw Error("Cannot render " + result.page)
          const html = await page.text()
          res
            .writeHead(410, {
              "Content-Type": "text/html; charset=utf-8",
              "X-Robots-Tag": "noindex",
            })
            .end(html)
        } catch (error) {
          next(error)
        }
      })
    },
  },
})
