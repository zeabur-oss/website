import type { SiteData } from "../../scripts/sync-docs.ts"
import { readContent } from "./content.ts"
import type { ProductId } from "./products.ts"

let releases: SiteData["releases"] | undefined

/** The latest full release of a product, with its page and files, which the docs sync read. */
export function release(id: ProductId) {
  releases ??= readContent<SiteData>("site.json").releases
  const found = releases[id]
  if (!found) throw new Error(`content/site.json has no release of ${id}`)
  return found
}

export const releaseTag = (id: ProductId) => release(id).tag
