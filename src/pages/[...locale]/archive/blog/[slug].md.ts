import type { APIContext } from "astro"
import { postMarkdown } from "../../../../archive/build-archive.ts"
import { stories } from "../../../../archive/stories.ts"
import posts from "../../../../content/archive/post-dates.json"
import { locales, localePrefix } from "../../../../lib/urls.ts"

export function getStaticPaths() {
  return locales.flatMap((lang) =>
    Object.keys(posts).map((slug) => ({
      params: { locale: localePrefix(lang).slice(1) || undefined, slug },
      props: { lang, slug },
    })),
  )
}

export function GET({ props }: APIContext<{ lang: string; slug: string }>) {
  const { lang, slug } = props
  const markdown = postMarkdown(lang, slug).replace(
    /^# .+$/m,
    (heading) => heading + "\n\n> " + stories[lang]?.note + "\n",
  )
  return new Response(markdown, { headers: { "Content-Type": "text/markdown; charset=utf-8" } })
}
