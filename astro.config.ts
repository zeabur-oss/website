import sitemap from "@astrojs/sitemap"
import { unified } from "@astrojs/markdown-remark"
import mdx from "@astrojs/mdx"
import tailwindcss from "@tailwindcss/vite"
import expressiveCode from "astro-expressive-code"
import type { AstroIntegration } from "astro"
import { defineConfig } from "astro/config"
import { fileURLToPath } from "node:url"
import { createIndex } from "pagefind"
import type { SiteData } from "./scripts/sync-docs.ts"
import { readContent } from "./src/lib/content.ts"
import { docsUrl, localePrefix, locales, siteOrigin } from "./src/lib/urls.ts"
import { rehypeReferences } from "./src/blog/rehype-references.ts"
import { remarkTerms } from "./src/blog/remark-terms.ts"
import { rehypeDocsHtml } from "./src/mdx/rehype-docs-html.ts"
import { remarkDocs } from "./src/mdx/remark-docs.ts"

const site = readContent<SiteData>("site.json")

const redirects = Object.fromEntries([
  ...site.redirects.map(({ from, to }) => [from, to]),
  ...locales.map((locale) => [`${localePrefix(locale)}/docs`, docsUrl(locale, "zeabur")]),
])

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
    sitemap(),
    searchIndex(),
    expressiveCode({
      themes: ["github-dark", "github-light"],
      themeCssSelector: (theme) => `[data-theme="${theme.type}"]`,
      useDarkModeMediaQuery: false,
      defaultProps: { frame: "none" },
      styleOverrides: {
        borderRadius: "0.75rem",
        borderColor: "var(--site-line)",
        codeBackground: "var(--site-card)",
        codeFontFamily: "var(--font-stack-mono)",
        codeFontSize: "0.875rem",
        uiFontFamily: "inherit",
        frames: {
          editorBackground: "var(--site-card)",
          terminalBackground: "var(--site-card)",
          frameBoxShadowCssValue: "none",
        },
      },
    }),
    mdx(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
})

/** Writes the Pagefind index of the docs pages (the ones with `data-pagefind-body`) to `dist/pagefind/`. */
function searchIndex(): AstroIntegration {
  return {
    name: "search-index",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const site = fileURLToPath(dir)
        const { index } = await createIndex({})
        if (!index) throw new Error("pagefind could not start")
        const { page_count, errors } = await index.addDirectory({ path: site })
        if (errors.length > 0) throw new Error(errors.join("\n"))
        await index.writeFiles({ outputPath: `${site}pagefind` })
        logger.info(`indexed ${page_count} pages`)
      },
    },
  }
}
