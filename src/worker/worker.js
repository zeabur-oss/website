import { noindexArchive } from "../archive/indexing.ts"
import manifest from "../../.local/routes.json"
import { legacyRoute, router } from "./routes.ts"

const route = router(manifest)
const legacy = legacyRoute(manifest, "https://oss.zeabur.com")

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    // Preview the apex on the local development server without proxying real accounts.
    const preview = env.LOCAL_PREVIEW === "yes"
    if (preview) url.hostname = request.headers.get("X-Preview-Host") ?? "zeabur.com"
    const oss = env.OSS === "yes"
    const result = oss
      ? legacy(url.pathname + url.search)
      : route(url, env.DASHBOARD, Date.now() < Date.parse(env.SITEMAPS_UNTIL))
    if (!result) return env.ASSETS.fetch(request)
    if (result.status === 0)
      return preview ? new Response("Origin pass-through", { status: 503 }) : fetch(request)
    if (result.location) return Response.redirect(result.location, result.status)
    if (result.page) {
      // Serve the explanation at the original URL, without forwarding cookies or validators.
      const page = await env.ASSETS.fetch(new URL(result.page, request.url).href)
      if (page.status !== 200) return new Response(null, { status: 410 })
      return new Response(request.method === "HEAD" ? null : page.body, {
        status: 410,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "X-Robots-Tag": "noindex",
          "Cache-Control": "public, max-age=300",
        },
      })
    }
    if (result.status !== 200) return new Response(null, { status: result.status })
    const response = await env.ASSETS.fetch(request)
    if (!noindexArchive(url.pathname)) return response
    const archived = new Response(response.body, response)
    archived.headers.set("X-Robots-Tag", "noindex")
    return archived
  },
}
