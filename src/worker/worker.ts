import { localePrefix, locales } from "../lib/urls.ts"
import { gone } from "../redirects.ts"

type Env = { ASSETS: { fetch(request: Request | URL): Promise<Response> } }

const under = (path: string, parent: string) => path === parent || path.startsWith(parent + "/")

export default {
  // The static files, with public/_redirects and public/_headers applied. _redirects cannot answer
  // 410, so this does.
  async fetch(request: Request, env: Env): Promise<Response> {
    const response = await env.ASSETS.fetch(request)
    if (response.status !== 404) return response
    const { pathname } = new URL(request.url)
    const prefix = locales.map(localePrefix).find((p) => p && under(pathname, p)) ?? ""
    if (!gone.some((path) => under(pathname, prefix + path))) return response
    const page = await env.ASSETS.fetch(new URL(`${prefix}/410`, request.url))
    return new Response(request.method === "HEAD" ? null : page.body, {
      status: 410,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    })
  },
}
