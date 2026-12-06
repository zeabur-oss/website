import sitemap from "@astrojs/sitemap"
import { unified } from "@astrojs/markdown-remark"
import starlight from "@astrojs/starlight"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"
import type { SiteData } from "./scripts/sync-docs.ts"
import { chrome } from "./src/lib/chrome.ts"
import { docsPages, readContent } from "./src/lib/content.ts"
import { githubOrg } from "./src/lib/site.ts"
import { docsUrl, localePrefix, locales, siteOrigin } from "./src/lib/urls.ts"
import { rehypeReferences } from "./src/blog/rehype-references.ts"
import { remarkTerms } from "./src/blog/remark-terms.ts"
import { rehypeDocsHtml } from "./src/mdx/rehype-docs-html.ts"
import { remarkDocs } from "./src/mdx/remark-docs.ts"

const site = readContent<SiteData>("site.json")

const redirects = Object.fromEntries([
  ...site.redirects.map(({ from, to }) => [from, to]),
  ...locales.map((locale) => [`${localePrefix(locale)}/docs`, docsUrl(locale, "zeabur")]),
  // The old agent page; its prompt is now on the home page.
  ...locales.map((locale) => [
    `${localePrefix(locale)}/agent`,
    docsUrl(locale, "zeabur", "get-started/from-zeabur-com"),
  ]),
])

// Starlight shows the English page where a translation is missing. Its canonical link points at
// the English page, so the sitemap leaves it out.
const fallbacks = new Set(
  [...docsPages().values()]
    .filter((page) => page.locale === "en")
    .flatMap((page) =>
      locales
        .map((locale) => docsUrl(locale, page.repo, page.slug))
        .filter((path) => !docsPages().has(path.toLowerCase())),
    )
    .map((path) => `${siteOrigin}${path}`),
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
    sitemap({ filter: (page) => !fallbacks.has(page.replace(/\/$/, "")) }),
    starlight({
      title: "Zeabur OSS",
      defaultLocale: "root",
      locales: Object.fromEntries(
        locales.map((lang) => [lang === "en" ? "root" : lang, { label: chrome[lang].lang, lang }]),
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
        styleOverrides: {
          borderRadius: "0.5rem",
          borderColor: "var(--site-line)",
          codeBackground: "var(--docs-code-bg)",
          codeFontSize: "0.8125rem",
        },
        // After Starlight's own theme colours, which set the frame backgrounds.
        customizeTheme(theme) {
          theme.styleOverrides.frames = {
            ...theme.styleOverrides.frames,
            editorBackground: "var(--docs-code-bg)",
            terminalBackground: "var(--docs-code-bg)",
          }
        },
      },
      lastUpdated: false,
      credits: false,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
})
