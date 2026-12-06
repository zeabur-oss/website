import type { CollectionEntry } from "astro:content"
import type { MarkdownHeading } from "astro"
import type { Nodes, Root, RootContent } from "mdast"
import remarkGfm from "remark-gfm"
import remarkMdx from "remark-mdx"
import remarkParse from "remark-parse"
import { unified } from "unified"
import { productIds, productName, type ProductId } from "../lib/products.ts"
import { docsPageData, entryPath } from "./page-data.ts"
import type { SearchSection } from "./search.ts"

const parser = unified().use(remarkParse).use(remarkGfm).use(remarkMdx)

/** The words a reader sees: no code blocks, imports or JSX expressions. */
function plain(node: Nodes): string {
  if (node.type === "code" || node.type === "mdxjsEsm" || node.type === "mdxFlowExpression")
    return ""
  if (node.type === "text" || node.type === "inlineCode") return node.value
  if ("children" in node) {
    const sep =
      node.type === "root" || node.type === "list" ? "\n" : node.type === "paragraph" ? "" : " "
    return node.children.map((c) => plain(c as Nodes)).join(sep)
  }
  return ""
}

/** The page's h2 sections, each linked by the slug Astro gave its heading. */
export function pageSections(entry: CollectionEntry<"docs">, headings: MarkdownHeading[]) {
  const { path } = entryPath(entry)
  const { repo, title } = entry.data
  const product = (productIds as readonly string[]).includes(repo)
    ? productName[repo as ProductId]
    : undefined
  const section = [product, docsPageData(entry).group].filter(Boolean).join(" / ")
  const slugs = headings.filter((h) => h.depth === 2)

  const tree = parser.parse(entry.body ?? "") as Root
  const parts: { heading: string; anchor?: string; nodes: RootContent[] }[] = [
    { heading: "", nodes: [] },
  ]
  for (const node of tree.children) {
    if (node.type === "heading" && node.depth === 2) {
      const slug = slugs[parts.length - 1]
      parts.push({ heading: slug?.text ?? plain(node), anchor: slug?.slug, nodes: [] })
    } else parts.at(-1)?.nodes.push(node)
  }

  return parts.flatMap((part, i): SearchSection[] => {
    const text = part.nodes.map(plain).join(" ").replace(/\s+/g, " ").trim()
    if (!text && !part.heading) return []
    return [
      {
        id: `${path}#${i}`,
        url: part.anchor ? `${path}#${part.anchor}` : path,
        title,
        heading: part.heading,
        section,
        text,
        excerpt: text.slice(0, 200),
      },
    ]
  })
}
