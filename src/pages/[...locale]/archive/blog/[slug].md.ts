import type { APIContext, InferGetStaticPropsType } from "astro"
import { entriesOf, entryDate, entrySlug } from "../../../../archive/archive.ts"
import { archiveCopy } from "../../../../archive/copy.ts"
import { localePaths } from "../../../../lib/urls.ts"

export async function getStaticPaths() {
  const paths = await Promise.all(
    localePaths().map(async ({ params, props }) =>
      (await entriesOf("blog", props.locale)).map((entry) => ({
        params: { ...params, slug: entrySlug(entry) },
        props: { ...props, entry },
      })),
    ),
  )
  return paths.flat()
}

export function GET({ props }: APIContext<InferGetStaticPropsType<typeof getStaticPaths>>) {
  const { entry, locale } = props
  const { title, description, author } = entry.data
  const blocks = [
    `# ${title}`,
    `${author} · ${entryDate(entry)}`,
    `> ${archiveCopy[locale].markdownNote}`,
    ...(description ? [`> ${description}`] : []),
    entry.body,
  ]
  return new Response(blocks.join("\n\n") + "\n", {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  })
}
