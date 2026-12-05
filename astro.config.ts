import { createRequire } from "node:module"
import { dirname } from "node:path"
import sitemap from "@astrojs/sitemap"
import { unified } from "@astrojs/markdown-remark"
import starlight from "@astrojs/starlight"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"
import type { SiteData } from "./scripts/sync-docs.ts"
import { starlightIcons } from "./src/lib/icons.ts"
import { chrome } from "./src/lib/chrome.ts"
import { docsPages, readContent } from "./src/lib/content.ts"
import { githubOrg } from "./src/lib/site.ts"
import { docsUrl, localePrefix, localeTable, locales, siteOrigin } from "./src/lib/urls.ts"
import { rehypeReferences } from "./src/blog/rehype-references.ts"
import { remarkTerms } from "./src/blog/remark-terms.ts"
import { rehypeDocsHtml } from "./src/mdx/rehype-docs-html.ts"
import { remarkDocs } from "./src/mdx/remark-docs.ts"

const site = readContent<SiteData>("site.json")

const redirects = Object.fromEntries([
  ...site.redirects.map(({ from, to }) => [from, to]),
  ...locales.map((locale) => [`${localePrefix(locale)}/docs`, docsUrl(locale, "zeabur")]),
])

// Docs pages copied into a language they are not written in (scripts/sync-docs.ts) point their
// canonical link at the original, so the sitemap leaves them out.
const copies = new Set(
  [...docsPages().values()]
    .filter((page) => page.contentLocale !== page.locale)
    .map((page) => `${siteOrigin}${page.path}`),
)

export default defineConfig({
  site: siteOrigin,
  trailingSlash: "never",
  prefetch: { prefetchAll: true, defaultStrategy: "viewport" },
  build: { format: "directory", concurrency: 8 },
  redirects,
  markdown: {
    processor: unified({
      remarkPlugins: [remarkDocs, remarkTerms],
      rehypePlugins: [rehypeDocsHtml, rehypeReferences],
      smartypants: false,
    }),
  },
  integrations: [
    sitemap({ filter: (page) => !copies.has(page.replace(/\/$/, "")) }),
    starlight({
      title: "Zeabur OSS",
      defaultLocale: "root",
      locales: Object.fromEntries(
        locales.map((locale) => [
          locale === "en" ? "root" : locale,
          { label: chrome[locale].lang, lang: localeTable[locale].lang },
        ]),
      ),
      favicon: "/favicon.svg",
      social: [{ icon: "github", label: "GitHub", href: githubOrg }],
      customCss: ["./src/styles/docs.css"],
      routeMiddleware: "./src/route-data.ts",
      components: {
        Head: "./src/components/docs/Head.astro",
        Header: "./src/components/docs/Header.astro",
        Sidebar: "./src/components/docs/Sidebar.astro",
        PageTitle: "./src/components/docs/PageTitle.astro",
        MarkdownContent: "./src/components/docs/MarkdownContent.astro",
        Pagination: "./src/components/docs/Pagination.astro",
        ThemeSelect: "./src/components/docs/ThemeSelect.astro",
      },
      expressiveCode: {
        defaultProps: { frame: "none" },
        styleOverrides: { borderRadius: "0.5rem", codeFontSize: "0.8125rem" },
      },
      lastUpdated: false,
      credits: false,
    }),
  ],
  vite: {
    plugins: [tailwindcss(), iconsForStarlight()],
    // Bun links packages from its own cache, outside the project: let the dev server send the font files.
    server: {
      fs: {
        allow: [
          process.cwd(),
          dirname(createRequire(import.meta.url).resolve("@fontsource/dm-mono/package.json")),
        ],
      },
    },
  },
})

/** Starlight's built-in icons (header, asides, pagination, sidebar carets) drawn with the site's icons. */
function iconsForStarlight() {
  const overrides = JSON.stringify(starlightIcons())
  return {
    name: "site-icons-for-starlight",
    enforce: "pre" as const,
    transform(code: string, id: string) {
      if (!id.includes("@astrojs/starlight/dist/components-internals/Icons.js")) return
      return code.replace("...BuiltInIcons,", `...BuiltInIcons, ...${overrides},`)
    },
  }
}
