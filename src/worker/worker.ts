// Answers 410 at the addresses of the hosted Zeabur service. Cloudflare runs this only for
// workerRules, and serves the rest of the site itself.
import { isSiteLocale, localePrefix, type SiteLocale } from "../lib/urls.ts"
import { retiredLocales } from "../redirects.ts"
import { endedFolder, endedTopic, shutdownAt } from "../shutdown/ended.ts"

type Assets = { fetch: (request: Request) => Promise<Response> }

function languageLocale(tag: string): SiteLocale | undefined {
  const [language, ...rest] = tag.toLowerCase().split("-")
  if (language === "en") return "en"
  if (language !== "zh") return undefined
  if (rest.includes("hans")) return "zh-CN"
  return rest.some((part) => ["hant", "tw", "hk", "mo"].includes(part)) ? "zh-TW" : "zh-CN"
}

/** The site language a browser prefers most, or English. */
function preferredLocale(acceptLanguage: string): SiteLocale {
  const wanted = acceptLanguage
    .split(",")
    .map((item) => {
      const [tag = "", ...parameters] = item.split(";").map((part) => part.trim())
      const q = parameters.find((parameter) => parameter.startsWith("q="))
      return { locale: languageLocale(tag), q: q ? Number(q.slice(2)) : 1 }
    })
    .filter(({ q }) => q > 0)
    .sort((a, b) => b.q - a.q)
  return wanted.find(({ locale }) => locale)?.locale ?? "en"
}

export async function respond(request: Request, assets: Assets, now: number) {
  const url = new URL(request.url)
  const segments = url.pathname.split("/").filter(Boolean)
  const [first = ""] = segments
  const prefixed = isSiteLocale(first) || retiredLocales.includes(first)
  const topic = endedTopic(segments.slice(prefixed ? 1 : 0).join("/"))
  if (!topic) return assets.fetch(request)

  const fixed = isSiteLocale(first) ? first : first === "en-US" ? "en" : undefined
  const locale = fixed ?? preferredLocale(request.headers.get("Accept-Language") ?? "")
  const folder = `${url.origin}${localePrefix(locale)}/${endedFolder}`
  // The folder has no page of its own, so it gets the 404 page.
  if (now < shutdownAt) return assets.fetch(new Request(folder))

  const page = await assets.fetch(new Request(`${folder}/${topic}`))
  const headers = new Headers({
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "public, max-age=0, must-revalidate",
    "X-Robots-Tag": "noindex",
  })
  if (!fixed) headers.set("Vary", "Accept-Language")
  return new Response(request.method === "HEAD" ? null : page.body, { status: 410, headers })
}

export default {
  fetch: (request: Request, env: { ASSETS: Assets }) => respond(request, env.ASSETS, Date.now()),
}
