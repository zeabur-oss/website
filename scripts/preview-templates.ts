import type { AstroIntegration } from "astro"
import { router } from "../src/worker/routes.ts"

// The static Astro dev server has no Worker. Run the same template decisions
// before Astro drops the query string, keeping redirects on the preview host.
export const previewTemplates: AstroIntegration = {
  name: "template-preview",
  hooks: {
    "astro:server:setup"({ server }) {
      const route = router({ aliases: {}, docs: [], changelogs: [] })
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !/^\/(?:[a-z]{2}-[a-z]{2}\/)?templates(?:[/?]|$)/i.test(req.url))
          return next()
        const result = route(new URL(req.url, "https://zeabur.com"))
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
}
