import { readFileSync } from "node:fs"
import { join } from "node:path"
import type { SiteData, SitePage } from "../../scripts/sync-docs.ts"
import { docsUrl } from "./urls.ts"

/** A JSON file in content/, which scripts/sync-docs.ts writes before every build. */
export function readContent<T>(name: string): T {
  return JSON.parse(readFileSync(join(process.cwd(), "content", name), "utf8"))
}

let pages: Map<string, SitePage & { path: string }> | undefined

/** Each synced docs page in each locale, by its lower-cased path. */
export function docsPages() {
  pages ??= new Map(
    Object.values(readContent<SiteData>("site.json").pages).map((page) => {
      const path = docsUrl(page.locale, page.repo, page.slug)
      return [path.toLowerCase(), { ...page, path }]
    }),
  )
  return pages
}
