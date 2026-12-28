import { renameSync, rmdirSync } from "node:fs"
import sitemap from "@astrojs/sitemap"
import { unified } from "@astrojs/markdown-remark"
import mdx from "@astrojs/mdx"
import tailwindcss from "@tailwindcss/vite"
import expressiveCode from "astro-expressive-code"
import type { AstroIntegration } from "astro"
import { defineConfig } from "astro/config"
import type { SiteData } from "./scripts/sync-docs.ts"
import { readContent } from "./src/lib/content.ts"
import { localePrefix, locales, siteOrigin } from "./src/lib/urls.ts"
import { rehypeReferences } from "./src/blog/rehype-references.ts"
import { remarkTerms } from "./src/blog/remark-terms.ts"
import { rehypeDocsHtml } from "./src/mdx/rehype-docs-html.ts"
import { remarkDocs } from "./src/mdx/remark-docs.ts"

const site = readContent<SiteData>("site.json")

// Cloudflare answers these with a 301 from public/_redirects (scripts/sync-docs.ts). Astro's
// meta-refresh pages are for `astro preview`.
const redirects = Object.fromEntries(site.redirects.map(({ from, to }) => [from, to]))

/** Astro writes only the root /404 as a file. Cloudflare looks for one in each language too. */
const localized404: AstroIntegration = {
  name: "localized-404",
  hooks: {
    "astro:build:done": ({ dir }) => {
      for (const prefix of locales.map(localePrefix).filter(Boolean)) {
        const page = new URL(`.${prefix}/404`, dir)
        renameSync(new URL(`${page}/index.html`), new URL(`${page}.html`))
        rmdirSync(page)
      }
    },
  },
}

/** The 404 and shutdown pages stay out of search, and of the archive only the blog posts go in. */
const noindex = /\/(?:404|ended\/[^/]+|archive|archive\/changelog\/[^/]+)$/

export default defineConfig({
  site: siteOrigin,
  trailingSlash: "never",
  i18n: { locales: [...locales], defaultLocale: "en", routing: { prefixDefaultLocale: false } },
  prefetch: { prefetchAll: true, defaultStrategy: "viewport" },
  build: { format: "directory", concurrency: 8 },
  redirects,
  experimental: { parallelPrerender: true },
  markdown: {
    processor: unified({
      remarkPlugins: [remarkDocs, remarkTerms],
      rehypePlugins: [rehypeDocsHtml, rehypeReferences],
      smartypants: false,
    }),
  },
  integrations: [
    sitemap({
      filter: (url) => !noindex.test(url),
    }),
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
    localized404,
  ],
  vite: {
    plugins: [tailwindcss()],
  },
})
