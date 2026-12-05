import type { APIRoute, GetStaticPaths } from "astro"
import { getCollection } from "astro:content"
import { dateFormat, postSlug, postsFor } from "../../blog/blog.ts"
import { blogCopy } from "../../blog/copy.ts"
import { catalogCopy } from "../../catalog/copy.ts"
import { catalog } from "../../catalog/data.ts"
import { heroTitle, landingCopy } from "../../landing/copy.ts"
import { chrome } from "../../lib/chrome.ts"
import { docsPages } from "../../lib/content.ts"
import { productIds, productName, type ProductId } from "../../lib/products.ts"
import { pageRow, pageSlugs, pageText } from "../../lib/site-pages.ts"
import { renderOg, type OgCard } from "../../lib/og.ts"
import { summary } from "../../lib/seo.ts"
import { aiCopy } from "../../use-cases/copy/ai.ts"
import { existingClusterCopy } from "../../use-cases/copy/existing-cluster.ts"
import { highAvailabilityCopy } from "../../use-cases/copy/high-availability.ts"
import { hostsCopy } from "../../use-cases/copy/hosts.ts"
import { securityCopy } from "../../use-cases/copy/security.ts"
import { hubCopy, type UseCasePage } from "../../use-cases/list.ts"
import type { PageBase } from "../../use-cases/page-copy.ts"
import { localeInfo, locales, siteLocale, type SiteLocale } from "../../lib/urls.ts"

// English cards use the traditional Han font.
const han = (locale: string) => localeInfo(locale).han ?? "tc"

const notFound: Record<SiteLocale, { title: string; sub: string }> = {
  en: {
    title: "Page not found",
    sub: "The page may have moved. The docs and the blog are a click away.",
  },
  "zh-TW": { title: "找不到這個頁面", sub: "頁面可能搬家了，可以從文件或部落格找找看。" },
  "zh-CN": { title: "找不到这个页面", sub: "页面可能搬走了，可以从文档或博客找找看。" },
}

const useCases: Record<UseCasePage, Record<SiteLocale, PageBase>> = {
  hosts: hostsCopy,
  "high-availability": highAvailabilityCopy,
  "existing-cluster": existingClusterCopy,
  ai: aiCopy,
  security: securityCopy,
}

// /og/home/<locale>.png, /og/use-cases/<locale>.png, /og/use-cases/<page>/<locale>.png, /og/blog/<locale>/index.png, /og/blog/<locale>/<slug>.png,
// /og/catalog/<locale>/index.png, /og/catalog/<locale>/<templates|components>/<id>.png,
// /og/<docs page path>.png for each page in the language it is written in, /og/404/<locale>.png.
// A product page uses its repository's README cover, which scripts/sync-docs.ts copies to
// /og/<id>.png; a page about one part of a repository gets /og/<slug>/<locale>.png.
export const getStaticPaths: GetStaticPaths = async () => {
  const paths: { params: { path: string }; props: { card: OgCard } }[] = []
  const add = (path: string, card: OgCard) => paths.push({ params: { path }, props: { card } })
  for (const locale of locales) {
    const t = blogCopy[locale]
    const home = landingCopy[locale]
    const date = dateFormat(locale, "long")
    add(`home/${locale}`, {
      kicker: "Zeabur Open Source",
      title: heroTitle(home),
      sub: home.description,
      han: han(locale),
    })
    const gap = localeInfo(locale).titleGap
    const hub = hubCopy[locale]
    add(`use-cases/${locale}`, {
      kicker: hub.label,
      title: hub.title.replaceAll("\n", gap),
      sub: hub.meta.description,
      han: han(locale),
    })
    for (const [page, copy] of Object.entries(useCases)) {
      const c = copy[locale]
      add(`use-cases/${page}/${locale}`, {
        kicker: hub.label,
        title: `${c.title}${gap}${c.accent}`,
        sub: c.meta.description,
        han: han(locale),
      })
    }
    add(`404/${locale}`, { kicker: "404", ...notFound[locale], han: han(locale) })
    for (const slug of pageSlugs) {
      const row = pageRow(slug)
      if (slug === row.repo) continue
      const text = await pageText(locale, slug)
      add(`${slug}/${locale}`, {
        kicker: row.name,
        title: `${text.titleDim}${localeInfo(locale).titleGap}${text.title}`,
        sub: text.meta.description,
        han: han(locale),
      })
    }
    add(`blog/${locale}/index`, {
      kicker: "Zeabur Open Source",
      title: t.title,
      sub: t.description,
      han: han(locale),
    })
    const tc = catalogCopy[locale]
    add(`catalog/${locale}/index`, {
      kicker: productName.catalog,
      title: tc.title,
      sub: tc.description(catalog.templates.length, catalog.components.length),
      han: han(locale),
    })
    for (const [kind, entries] of [
      ["templates", catalog.templates],
      ["components", catalog.components],
    ] as const) {
      for (const x of entries) {
        add(`catalog/${locale}/${kind}/${x.id}`, {
          kicker: `${productName.catalog} · ${(kind === "templates" ? tc.template : tc.component).kind}`,
          title: x.name,
          sub: x.summary[locale],
          han: han(locale),
        })
      }
    }
    for (const post of await postsFor(locale)) {
      add(`blog/${locale}/${postSlug(post.id)}`, {
        kicker: `${t.title} · ${date.format(post.data.pubDate)}`,
        title: post.data.title,
        sub: post.data.description,
        han: han(locale),
      })
    }
  }
  for (const entry of await getCollection("docs")) {
    const page = docsPages().get(`/${entry.id}`.toLowerCase())
    if (!page) continue
    const data = entry.data as { title: string; description?: string }
    const lang = siteLocale(page.locale)
    const words = chrome[lang]
    const product = (productIds as readonly string[]).includes(page.repo)
      ? productName[page.repo as ProductId]
      : "Zeabur Open Source"
    add(entry.id.toLowerCase(), {
      kicker: `${product} · ${words.nav.docs}`,
      title: data.title,
      sub: data.description ?? summary(entry.body ?? ""),
      han: han(lang),
    })
  }
  return paths
}

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await renderOg((props as { card: OgCard }).card)), {
    headers: { "Content-Type": "image/png" },
  })
