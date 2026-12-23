import templates from "./templates.json"

export type Manifest = { aliases: Record<string, string>; docs: string[] }
export type Phase = "open" | "closed" | "final"
const origin = "https://zeabur.com"
const guide = "/docs/zeabur/get-started/from-zeabur-com"
const notice = "/blog/legacy/zeabur-is-shutting-down"
const language = /^\/(zh-TW|zh-CN|en-US|ja-JP|id-ID|es-ES)(?=\/|$)/i
const languages = ["zh-TW", "zh-CN", "en-US", "ja-JP", "id-ID", "es-ES"]
const dashboard =
  /^\/(?:projects|account|auth|login|oauth|servers|teams?|invites|agent|support|ai-hub|omni|email|domains|templates\/[^/]+\/deploy$|(?:new|checkout|fork-git-repo|unsubscribe|referral|payment-callback|dc)$|(?:assets|github-app|uploads|ingest|_next|og-images)(?:\/|$))/
const api = /^\/(?:api|graphql)(?:\/|$)/
const sitemap =
  /^\/(?:(?:(?:blogs|templates|providers|changelogs|docs)\/)?sitemap|sitemap_index)\.xml$/
const codes = new Map(Object.entries(templates))

function split(path: string) {
  const match = path.match(language)
  const lang = languages.find((l) => l.toLowerCase() === match?.[1]?.toLowerCase())
  const prefix = lang && lang !== "en-US" ? "/" + lang : ""
  return {
    prefix: prefix.startsWith("/zh-") ? prefix : "",
    archive: prefix,
    path: path.slice(match?.[0].length ?? 0) || "/",
  }
}

export function router(manifest: Manifest) {
  const pages = new Set(manifest.docs)
  const aliases = new Map(Object.entries(manifest.aliases))
  return function route(
    url: URL,
    phase: Phase = "open",
    keepMaps = true,
  ): { status: number; location?: string } {
    const { hostname, pathname, search } = url
    const redirect = (path: string, status = 301, query = search) => ({
      status,
      location: origin + path + query,
    })
    const gone = { status: 410 }
    const asset = { status: 200 }
    const key = pathname.replace(/\/+$/, "") || "/"
    const { prefix, path, archive } = split(key)
    const direct = (target: string) =>
      target === pathname && hostname === "zeabur.com" ? asset : redirect(target)
    if (hostname === "oss.zeabur.com") {
      if (pathname === "/robots.txt") return asset
      return redirect(aliases.get(key) ?? key)
    }
    if (hostname === "dash.zeabur.com")
      return phase === "open" ? { status: 0 } : redirect(notice, phase === "final" ? 301 : 302, "")
    const docsHost = hostname === "docs.zeabur.com"
    if (!docsHost && hostname !== "zeabur.com" && hostname !== "www.zeabur.com")
      return { status: 404 }
    if (!docsHost && (api.test(path) || dashboard.test(path))) {
      if (phase === "open") return hostname === "zeabur.com" ? { status: 0 } : redirect(pathname)
      if (api.test(path)) return gone
      if (path === "/agent") return redirect(prefix + guide)
      if (!path.startsWith("/templates/"))
        return redirect(archive + notice, phase === "final" ? 301 : 302, "")
    }
    if (!docsHost && sitemap.test(key)) return keepMaps ? direct(key) : gone
    if (!docsHost && /^\/blog\/legacy(?:\/|$)/.test(path)) return direct(archive + path)
    const canonical = path === "/" ? prefix || "/" : prefix + path
    if (!docsHost) {
      const alias = aliases.get(canonical)
      if (alias) return redirect(alias)
      if (pages.has(canonical)) return direct(canonical)
    }
    if (docsHost || /^\/docs(?:\/|$)/.test(path)) {
      const inner = split(path.replace(/^\/docs(?=\/|$)/, "") || "/")
      const locale = inner.prefix || prefix
      if (
        /^\/(?:legal|terms-of-service|privacy-policy|billing-terms|terms-of-billing)(?:[/.]|$)/.test(
          inner.path,
        )
      )
        return gone
      if (inner.path === "/") return redirect(locale + "/docs/zeabur")
      if (/^\/marketplace(?:\/|$)/.test(inner.path)) {
        const slug = codes.get(inner.path.split("/")[2]?.toUpperCase() ?? "")
        return redirect(locale + (slug ? "/catalog/templates/" + slug : "/catalog/browse"))
      }
      return redirect(locale + guide)
    }
    if (path === "/blogs") return redirect(prefix + "/blog")
    if (path.startsWith("/blogs/")) return redirect(archive + "/blog/legacy" + path.slice(6))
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
    if (
      /^\/(?:pricing|about|changelogs|careers|events|terms-of-service|privacy-policy|billing-terms|legal)(?:\/|$)/.test(
        path,
      )
    )
      return gone
    if (/^\/(?:404|500)$/.test(path)) return { status: 404 }
    if (path.startsWith("/forum")) return redirect(archive + notice)
    if (path === "/skills" || path === "/claude-code")
      return { status: 301, location: "https://github.com/zeabur-oss/skills" + search }
    if (/^\/providers(?:\/|$)/.test(path))
      return redirect(
        prefix +
          (/^\/providers(?:\/(?:aws|aws_eks|gcp))?$/.test(path)
            ? "/use-cases/from-cloud"
            : "/use-cases/hosts"),
      )
    if (/^\/product\/(?:vps|managed-clusters|dedicated-server)$/.test(path))
      return redirect(prefix + "/use-cases/hosts")
    if (path.startsWith("/product/")) return redirect(prefix + "/zeabur", 302)
    return direct(canonical)
  }
}
