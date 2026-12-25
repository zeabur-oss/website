// The projects whose docs the site carries, in the order the site lists them.
export const productIds = ["zeabur", "identity", "builder", "catalog", "zeatend"] as const
export type ProductId = (typeof productIds)[number]

/** One Phosphor icon per product, the same in the header, the docs and the product pages. */
export const productIcon: Record<ProductId, string> = {
  zeabur: "grid",
  identity: "fingerprint",
  builder: "layers",
  catalog: "checkbox",
  zeatend: "terminal_box",
}

/** Names are not translated. */
export const productName: Record<ProductId, string> = {
  zeabur: "Zeabur OSS",
  identity: "Zeabur Identity",
  builder: "Zeabur Builder",
  catalog: "Zeabur Catalog",
  zeatend: "Zeatend",
}

/** Repositories whose docs the site carries as a guide, with no product page. */
export const guideIds = ["design-system"] as const

const docsNames: Record<string, string> = {
  ...productName,
  "design-system": "Zeabur Design System",
}

/** The name of the project a docs page belongs to; none for the site's own pages. */
export const docsName = (repo: string): string | undefined => docsNames[repo]
