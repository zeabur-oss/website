import { execFileSync } from "node:child_process"
import { readFileSync, readdirSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import sitemap from "@astrojs/sitemap"
import { unified } from "@astrojs/markdown-remark"
import starlight from "@astrojs/starlight"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"
import type { AstroIntegration } from "astro"
import type { SiteData } from "./scripts/sync-docs.ts"
import { starlightIcons } from "./src/lib/icons.ts"
import { chrome } from "./src/lib/chrome.ts"
import { githubOrg } from "./src/lib/site.ts"
import { docsUrl, localePrefix, locales, siteOrigin } from "./src/lib/urls.ts"
import { rehypeReferences } from "./src/blog/rehype-references.ts"
import { remarkTerms } from "./src/blog/remark-terms.ts"
import { rehypeDocsHtml } from "./src/mdx/rehype-docs-html.ts"
import { remarkDocs } from "./src/mdx/remark-docs.ts"

// content/ comes from scripts/sync-docs.ts, which `bun run build` runs first.
const site: SiteData = JSON.parse(readFileSync("content/site.json", "utf8"))

const redirects = Object.fromEntries([
  ...site.redirects.map(({ from, to }) => [from, to]),
  ...locales.map((locale) => [`${localePrefix(locale)}/docs`, docsUrl(locale, "zeabur")]),
])

// Docs pages copied into a language they are not written in (scripts/sync-docs.ts) point their
// canonical link at the original, so the sitemap leaves them out.
const copies = new Set(
  readdirSync("src/content/docs", { recursive: true, encoding: "utf8" })
    .filter((file) => /\.mdx?$/.test(file))
    .flatMap((file) => {
      const written = /^contentLocale: (\S+)$/m.exec(
        readFileSync(join("src/content/docs", file), "utf8"),
      )
      const [first] = file.split("/")
      const locale = locales.find((l) => l === first) ?? "en"
      if (!written || written[1] === locale) return []
      const path = file.replace(/\.mdx?$/, "").replace(/(^|\/)index$/, "")
      return [`${siteOrigin}/${path}`.replace(/\/$/, "")]
    }),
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
        styleOverrides: { borderRadius: "0.5rem", codeFontSize: "0.8125rem" },
      },
      lastUpdated: false,
      credits: false,
    }),
    lineSeed(),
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

/** LINE Seed TW: slices for the docs, and a font of only its own characters for every other page. */
function lineSeed(): AstroIntegration {
  const run = (...args: string[]) => {
    execFileSync("python3", ["scripts/line_seed.py", ...args], { stdio: "inherit" })
  }
  return {
    name: "line-seed",
    hooks: {
      "astro:config:setup": () => run("slices"),
      "astro:build:done": ({ dir }) => run("pages", fileURLToPath(dir)),
    },
  }
}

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
