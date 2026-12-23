import posts from "../content/archive/posts.json"
import templates from "./templates.json"

export type Manifest = { aliases: Record<string, string>; docs: string[]; changelogs: string[] }
export type Phase = "open" | "closed"
const origin = "https://zeabur.com"
const language = /^\/(zh-TW|zh-CN|en-US|ja-JP|id-ID|es-ES)(?=\/|$)/i
const languages = ["zh-TW", "zh-CN", "en-US", "ja-JP", "id-ID", "es-ES"]
const dashboard =
  /^\/(?:projects|account|auth|login|oauth|servers|teams?|invites|agent|support|ai-hub|omni|email|domains|templates\/[^/]+\/deploy$|(?:new|checkout|fork-git-repo|unsubscribe|referral|payment-callback|dc)$|(?:assets|github-app|uploads|ingest|_next|og-images)(?:\/|$))/
const api = /^\/(?:api|graphql)(?:\/|$)/
const sitemap =
  /^\/(?:(?:(?:blogs|templates|providers|changelogs|docs)\/)?sitemap|sitemap_index)\.xml$/
// The old docs app redirected these marketplace aliases to template codes.
const marketplace = new Map(
  Object.entries({
    dragonfly: "UKMPPL",
    ghost: "SHEU50",
    halo: "Q6H2MA",
    memos: "KIJROJ",
    mongodb: "KXL04P",
    mysql: "DGLGRG",
    n8n: "W2H4RW",
    postgresql: "B20CX0",
    redis: "KQZHXT",
    rsshub: "X46PTP",
    umami: "01NQCC",
    "uptime-kuma": "Q764RP",
    wordpress: "CV344X",
  }),
)
const codes = new Map(Object.entries(templates))

function split(path: string) {
  const match = path.match(language)
  const lang = languages.find((l) => l.toLowerCase() === match?.[1]?.toLowerCase())
  const prefix = lang && lang !== "en-US" ? "/" + lang : ""
  return {
    prefix: prefix.startsWith("/zh-") ? prefix : "",

    path: path.slice(match?.[0].length ?? 0) || "/",
  }
}

export function router(manifest: Manifest, redirectOrigin = origin) {
  const changes = new Set(manifest.changelogs)
  const pages = new Set(manifest.docs)
  const aliases = new Map(Object.entries(manifest.aliases))
  return function route(
    url: URL,
    phase: Phase = "open",
    keepMaps = true,
  ): { status: number; location?: string; page?: string } {
    const { hostname, pathname, search } = url
    const redirect = (path: string, status = 301, query = search) => ({
      status,
      location: redirectOrigin + path + query,
    })
    const asset = { status: 200 }
    const key = pathname.replace(/\/+$/, "") || "/"
    const { prefix, path } = split(key)
    const legacyLocale = path.startsWith("/docs/") ? split(path.slice(5)).prefix : ""
    const gone = { status: 410, page: (legacyLocale || prefix) + "/archive/removed" }
    const direct = (target: string) =>
      target === pathname && hostname === "zeabur.com" ? asset : redirect(target)
    if (hostname === "oss.zeabur.com") {
      if (pathname === "/robots.txt") return asset
      return redirect(aliases.get(key) ?? key)
    }
    // The 410 page shares the site's stylesheet, fonts and scripts on retired hosts.
    if (
      (hostname === "docs.zeabur.com" || hostname === "dash.zeabur.com") &&
      (key.startsWith("/_astro/") || key === "/favicon.svg")
    )
      return asset
    if (hostname === "dash.zeabur.com") return phase === "open" ? { status: 0 } : gone
    const docsHost = hostname === "docs.zeabur.com"
    if (!docsHost && hostname !== "zeabur.com" && hostname !== "www.zeabur.com")
      return { status: 404 }
    if (!docsHost && (api.test(path) || dashboard.test(path))) {
      if (phase === "open") return hostname === "zeabur.com" ? { status: 0 } : redirect(pathname)
      if (api.test(path)) return { status: 410 }
      if (!path.startsWith("/templates/")) return gone
    }
    if (!docsHost && sitemap.test(key)) return keepMaps ? direct(key) : { status: 410 }
    if (!docsHost && /^\/archive(?:\/|$)/.test(path)) return direct(prefix + path)
    const canonical = path === "/" ? prefix || "/" : prefix + path
    // Only the OSS host owns /docs as an alias. The hosted docs have retired.
    const doc = docsHost
      ? { path, prefix }
      : path.startsWith("/docs/")
        ? split(path.slice(5))
        : null
    if (doc?.path === "/marketplace") return redirect((doc.prefix || prefix) + "/catalog")
    if (doc?.path.startsWith("/marketplace/")) {
      const slug = codes.get(marketplace.get(doc.path.slice("/marketplace/".length)) ?? "")
      if (slug) return redirect((doc.prefix || prefix) + "/catalog/templates/" + slug)
      return gone
    }
    if (docsHost) return gone
    if (pages.has(canonical)) return direct(canonical)
    if (path === "/docs") return gone
    const alias = aliases.get(canonical)
    if (alias) return redirect(alias)
    if (path.startsWith("/docs/")) return gone
    if (path === "/product/ai-hub" || /^\/models(?:\/|$)/.test(path))
      return redirect(prefix + "/archive/changelog/aihub-shutdown")
    const change = path.match(/^\/changelogs?\/([^/]+)$/)?.[1]
    if (change && changes.has(change)) return redirect(prefix + "/archive/changelog/" + change)
    if (path === "/blogs/zeabur-cli") return redirect(prefix + "/archive/changelog/zeabur-cli")
    if (path.startsWith("/blogs/")) {
      const name = path
        .slice(7)
        .replace(
          /^(?:clawdbot|moltbot)-with-zeabur-ai(?=\.md$|$)/,
          "openclaw-moltbot-clawdbot-with-zeabur-ai",
        )
      return Object.hasOwn(posts, name.replace(/\.md$/, ""))
        ? redirect(prefix + "/archive/blog/" + name)
        : gone
    }
    if (path === "/templates/search") return redirect(prefix + "/catalog/browse", 301, "")
    if (path === "/templates") {
      const params = new URLSearchParams(search)
      params.delete("search")
      return redirect(prefix + "/catalog", 301, params.size ? "?" + params : "")
    }
    const template = path.match(/^\/templates\/([^/]+)(?:\/deploy)?$/)
    if (template) {
      const slug = codes.get(template[1]?.toUpperCase() ?? "")
      return slug ? redirect(prefix + "/catalog/templates/" + slug) : gone
    }
    if (/^\/(?:404|500)$/.test(path)) return { status: 404 }
    if (
      /^\/(?:pricing|about|changelogs?|ai|canvas|chat|signup|aws-byos|create-template|marketplace|careers|events|terms-of-service|privacy-policy|billing-terms|legal|product|providers|forum|skills|claude-code|blogs)(?:\/|$)/.test(
        path,
      )
    )
      return gone
    return direct(canonical)
  }
}

// Before cutover, only take over retired URLs. Leave current site redirects,
// missing pages and static assets to Astro or the OSS assets binding.
export function legacyRoute(manifest: Manifest, redirectOrigin = origin) {
  const route = router(manifest, redirectOrigin)
  return (path: string) => {
    const url = new URL(path, origin)
    if (url.origin !== origin) return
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
