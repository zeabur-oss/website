import type { PageRow, PageText } from "../../lib/site-pages.ts"

/** What every section of a product page gets. */
export type SectionProps = {
  row: PageRow
  text: PageText
}

/** The commands named `key`, which a page's text refers to. */
export function command(commands: Record<string, string>, key: string) {
  const code = commands[key]
  if (code === undefined) throw new Error(`no commands named ${key}`)
  return code
}
