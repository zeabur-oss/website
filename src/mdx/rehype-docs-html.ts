import type { Element, Root } from "hast"
import { visit } from "unist-util-visit"
import type { VFile } from "vfile"
import { contextOf, rewriteHref, rewriteSrc } from "./remark-docs.ts"

/** Rewrites the links and image paths of docs pages, and marks paragraphs that are a single link. */
export function rehypeDocsHtml() {
  return (tree: Root, file: VFile) => {
    const context = contextOf(file)
    if (!context) return
    visit(tree, "element", (node: Element) => {
      const props = node.properties
      if (node.tagName === "a" && "dataRewritten" in props) delete props.dataRewritten
      else if (node.tagName === "a" && typeof props.href === "string") {
        props.href = rewriteHref(props.href, context)
      }
      if (node.tagName === "img" && typeof props.src === "string") {
        props.src = rewriteSrc(props.src, context)
      }
      if (node.tagName === "p" && isLoneLink(node)) {
        node.properties = { ...props, className: ["docs-next"] }
      }
    })
  }
}

/** A paragraph that is only a link, such as "[Install Zeabur on one server](…)": shown as a link
 * with an arrow rather than as prose. */
function isLoneLink(node: Element) {
  const [only, ...others] = node.children.filter((c) => !(c.type === "text" && !c.value.trim()))
  return !others.length && only?.type === "element" && only.tagName === "a"
}
