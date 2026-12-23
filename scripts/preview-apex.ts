import { legacyPages } from "./legacy-pages.ts"
import { readFileSync } from "node:fs"
import { router, type Manifest } from "../src/worker/routes.ts"

const manifest: Manifest = await Bun.file(".local/routes.json").json()
const route = router(manifest)
const jobs = new Set<string>()
for (const name of ["home", "docs", "templates", "changelogs", "providers", "blogs", "new"]) {
  const xml = readFileSync(
    name === "new" ? ".local/apex/sitemap-0.xml" : "scripts/sitemaps/" + name + ".xml",
    "utf8",
  )
  for (const [, href] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    if (href) jobs.add(name === "new" ? href.replace("https://", "https://oss.") : href)
  }
}
for (const [path, to] of legacyPages()) {
  const href = "https://zeabur.com" + path
  const result = route(new URL(href))
  if (
    to
      ? result.location !== "https://zeabur.com" + to || result.status !== 301
      : result.status !== 410
  )
    throw Error("Unexpected legacy route " + href)
  jobs.add(href)
}
const targets = new Set<string>()
async function check(list: Set<string>, final: boolean) {
  const queue = list.values()
  await Promise.all(
    Array.from({ length: 10 }, async () => {
      for (const href of queue) {
        const url = new URL(href)
        const response = await fetch("http://127.0.0.1:8792" + url.pathname + url.search, {
          method: "GET",
          headers: { "X-Preview-Host": url.hostname },
          redirect: "manual",
        })
        const body = await response.text()
        if (
          response.status === 410 &&
          (!body.includes("410 Gone") ||
            response.headers.has("location") ||
            !body.includes('class="button primary large'))
        )
          throw Error("Missing retirement message at " + href)
        if (
          final &&
          url.pathname.includes("/archive/blog/") &&
          (body.includes('name="robots" content="noindex"') ||
            response.headers.get("x-robots-tag")?.includes("noindex"))
        )
          throw Error("Unexpected noindex at " + href)
        if (final && !response.headers.get("content-type")?.includes("text/html"))
          throw Error("Not HTML " + href)
        if (url.hash && !body.includes('id="' + url.hash.slice(1) + '"'))
          throw Error("Missing anchor " + href)
        const expected = route(url)
        if (response.status !== (final ? 200 : expected.status))
          throw Error(href + " returned " + response.status)
        if (expected.location) {
          const actual = new URL(response.headers.get("location") ?? "")
          const target = new URL(expected.location)
          if (actual.href !== target.href) throw Error("Wrong Location for " + href)
          targets.add(expected.location)
        }
      }
    }),
  )
}
await check(jobs, false)
await check(targets, true)
console.log("Verified " + jobs.size + " sources and " + targets.size + " destinations")
