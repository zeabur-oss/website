import { anyShot, identityShot, shot, type ShotImage } from "../../landing/shots.ts"
import sharp from "sharp"
import type { APIRoute, GetStaticPaths } from "astro"
import { getCollection } from "astro:content"
import { dateFormat, postSlug, postsFor } from "../../blog/blog.ts"
import { blogCopy } from "../../blog/copy.ts"
import { brandCopy } from "../../brand/copy.ts"
import { catalogCopy } from "../../catalog/copy.ts"
import { catalog } from "../../catalog/data.ts"
import { landingCopy } from "../../landing/copy.ts"
import { chrome } from "../../lib/chrome.ts"
import { docsPages } from "../../lib/content.ts"
import { productIds, productName, type ProductId } from "../../lib/products.ts"
import { pageRow, pageSlugs, pageText } from "../../lib/site-pages.ts"
import { renderOg, sentences, type OgCard, type Scene } from "../../lib/og.ts"
import { summary } from "../../lib/seo.ts"
import { aiCopy } from "../../use-cases/copy/ai.ts"
import { existingClusterCopy } from "../../use-cases/copy/existing-cluster.ts"
import { fromCloudCopy } from "../../use-cases/copy/from-cloud.ts"
import { coolifyDokployCopy } from "../../use-cases/copy/coolify-dokploy.ts"
import { fromZeaburCopy } from "../../use-cases/copy/from-zeabur.ts"
import { highAvailabilityCopy } from "../../use-cases/copy/high-availability.ts"
import { hostsCopy } from "../../use-cases/copy/hosts.ts"
import { securityCopy } from "../../use-cases/copy/security.ts"
import { smallTeamCopy } from "../../use-cases/copy/small-team.ts"
import { hubCopy, type UseCasePage } from "../../use-cases/list.ts"
import type { NodesCopy, PageBase } from "../../use-cases/page-copy.ts"
import { docsCopy } from "../../docs/copy.ts"
import { localeInfo, locales, siteLocale, type SiteLocale } from "../../lib/urls.ts"

// The agent of the home page's AI scene and the project it changes.
const agent: Scene = {
  kind: "agent",
  icon: "folder",
  title: "blog",
  items: ["web", "blog.example.com"],
}

type Crop = { left: number; top: number; width: number; height: number }

/** Part of a screenshot from the docs, as a PNG for satori, which reads no AVIF. */
async function shotScene(image: ShotImage, crop: Crop): Promise<Scene> {
  const png = await sharp(`public${image.src}`)
    .extract(crop)
    .resize({ width: 920 })
    .png()
    .toBuffer()
  const { width, height } = crop
  return { kind: "shot", src: `data:image/png;base64,${png.toString("base64")}`, width, height }
}

// Anchor the last six service rows to the activity panel below them.
// The number of alerts above the table varies.
function services(locale: SiteLocale) {
  const image = shot(locale, "project-services")
  return shotScene(image, { left: 114, top: image.height - 916, width: 800, height: 600 })
}

/** Templates in the catalog, by name only: the logos are their owners'. */
const catalogApps = ["n8n", "WordPress", "Dify", "OpenClaw", "Ghost", "Gitea"]

/** What a product page shows: the screen people use, else the steps of its pipeline. */
async function productScene(slug: string, locale: SiteLocale): Promise<Scene> {
  switch (slug) {
    case "zeabur":
      return services(locale)
    case "desktop":
      return shotScene(anyShot(locale, "desktop:list"), {
        left: 510,
        top: 0,
        width: 620,
        height: 590,
      })
    case "identity":
      return shotScene(identityShot("sign-in"), {
        left: 0,
        top: 60,
        width: 1040,
        height: 920,
      })
    case "catalog":
      return { kind: "apps", apps: catalogApps }
    case "builder":
      return {
        kind: "steps",
        steps: [
          { icon: "git_branch", name: "Git", sub: "main → 3e1a9c2" },
          { icon: "hammer", name: "Build", sub: "buildkitd" },
          { icon: "package", name: "Registry", sub: "team-a/whoami" },
        ],
      }
    default:
      return {
        kind: "steps",
        steps: [
          { icon: "server", name: "Server", sub: "sudo zeatend" },
          { icon: "list_check", name: "Review", sub: "zeatend plan" },
          { icon: "check_circle", name: "Install", sub: "zeatend apply" },
        ],
      }
  }
}

// The cards leave out sentences with Kubernetes words, which put off people who only want to deploy.
const k8s = /Kubernetes|kubectl|kubeconfig|Namespace|Helm/
const plain = (text: string) =>
  sentences(text)
    .filter((s) => !k8s.test(s))
    .join("")
    .trim() || undefined

/** Cloud providers Zeabur can create servers on, and your own machines. */
const providers: Record<SiteLocale, string[]> = {
  en: ["AWS", "DigitalOcean", "Linode", "Alibaba Cloud", "Tencent Cloud", "Your machines"],
  "zh-TW": ["AWS", "DigitalOcean", "Linode", "阿里雲", "騰訊雲", "自己的機器"],
  "zh-CN": ["AWS", "DigitalOcean", "Linode", "阿里云", "腾讯云", "自己的机器"],
}

/** The nodes demo of a use case (Nodes.astro) with node 2 offline. */
const nodes = (t: NodesCopy): Scene => ({
  kind: "nodes",
  nodes: [
    { name: `${t.node} 1`, role: t.roles[0], services: ["web", "redis"], moved: ["api"] },
    { name: `${t.node} 2`, role: t.isolated, services: [], moved: [], down: true },
    { name: `${t.node} 3`, role: t.roles[2], services: ["db"], moved: ["worker"] },
  ],
})

const useCaseScene = (page: UseCasePage, locale: SiteLocale): Scene | undefined => {
  switch (page) {
    case "ai":
      return agent
    case "small-team":
      return {
        kind: "steps",
        steps: landingCopy[locale].intro.pillars.map((p, i) => ({
          icon: ["git_branch", "first_aid_kit"][i] ?? "storage",
          name: p.name,
        })),
      }
    case "high-availability":
      return nodes(highAvailabilityCopy[locale].nodes)
    case "hosts":
      return { kind: "apps", apps: providers[locale] }
    case "security":
      return {
        kind: "steps",
        steps: securityCopy[locale].cheese.layers.map((name) => ({ icon: "shield", name })),
      }
    default:
      return undefined
  }
}

const useCases: Record<UseCasePage, Record<SiteLocale, PageBase>> = {
  "small-team": smallTeamCopy,
  "coolify-dokploy": coolifyDokployCopy,
  "from-zeabur": fromZeaburCopy,
  "from-cloud": fromCloudCopy,
  hosts: hostsCopy,
  "high-availability": highAvailabilityCopy,
  "existing-cluster": existingClusterCopy,
  ai: aiCopy,
  security: securityCopy,
}

// /og/home/<locale>.png, /og/use-cases/<locale>.png, /og/use-cases/<page>/<locale>.png,
// /og/<product page>/<locale>.png, /og/blog/<locale>/index.png, /og/brand/<locale>.png, /og/blog/<locale>/<slug>.png,
// /og/catalog/<locale>/index.png, /og/catalog/<locale>/<templates|components>/<id>.png,
// /og/<docs page path>.png for each page in the language it is written in, /og/404/<locale>.png.
export const getStaticPaths: GetStaticPaths = async () => {
  const paths: { params: { path: string }; props: { card: OgCard } }[] = []
  const add = (path: string, card: OgCard) => paths.push({ params: { path }, props: { card } })
  for (const locale of locales) {
    const t = blogCopy[locale]
    const hero = landingCopy[locale].hero
    const date = dateFormat(locale, "long")
    const gap = localeInfo(locale).titleGap
    add(`home/${locale}`, {
      locale,
      scene: await services(locale),
      title: [
        { text: hero.title[0] },
        { text: hero.title[1], accent: true },
        { text: hero.title[2] },
      ],
      sub: plain(hero.lead),
    })
    const hub = hubCopy[locale]
    add(`use-cases/${locale}`, { locale, title: hub.title, label: hub.label })
    for (const [page, copy] of Object.entries(useCases)) {
      const c = copy[locale]
      add(`use-cases/${page}/${locale}`, {
        locale,
        title: [{ text: `${c.title}\n` }, { text: c.accent, accent: true }],
        scene: useCaseScene(page as UseCasePage, locale),
        sub: plain(c.lead),
        label: hub.label,
      })
    }
    add(`404/${locale}`, {
      locale,
      title: docsCopy[locale].notFound.title,
      sub: docsCopy[locale].notFound.body,
      label: "404",
    })
    for (const slug of pageSlugs) {
      const text = await pageText(locale, slug)
      add(`${slug}/${locale}`, {
        locale,
        title: [{ text: `${text.titleDim}${gap}` }, { text: text.title, accent: true }],
        scene: await productScene(slug, locale),
        sub: plain(text.sub),
        label: pageRow(slug).name,
      })
    }
    add(`blog/${locale}/index`, { locale, title: t.title, sub: t.description })
    add(`brand/${locale}`, { locale, title: brandCopy[locale].title, sub: brandCopy[locale].lead })
    const tc = catalogCopy[locale]
    add(`catalog/${locale}/index`, {
      locale,
      title: tc.title,
      sub: plain(tc.description(catalog.templates.length, catalog.components.length)),
      label: productName.catalog,
    })
    for (const [kind, entries] of [
      ["templates", catalog.templates],
      ["components", catalog.components],
    ] as const) {
      for (const x of entries) {
        add(`catalog/${locale}/${kind}/${x.id}`, {
          locale,
          title: x.name,
          sub: x.summary[locale],
          label: `${productName.catalog} · ${(kind === "templates" ? tc.template : tc.component).kind}`,
        })
      }
    }
    for (const post of await postsFor(locale)) {
      add(`blog/${locale}/${postSlug(post.id)}`, {
        locale,
        title: post.data.title,
        sub: post.data.description,
        label: `${t.title} · ${date.format(post.data.pubDate)}`,
      })
    }
  }
  for (const entry of await getCollection("docs")) {
    const page = docsPages().get(`/${entry.id}`.toLowerCase())
    if (!page) continue
    const data = entry.data as { title: string; description?: string }
    const locale = siteLocale(page.locale)
    const docs = chrome[locale].nav.docs
    const label = (productIds as readonly string[]).includes(page.repo)
      ? `${productName[page.repo as ProductId]} · ${docs}`
      : docs
    add(entry.id.toLowerCase(), {
      locale,
      title: data.title,
      sub: data.description ?? summary(entry.body ?? ""),
      label,
    })
  }
  return paths
}

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await renderOg((props as { card: OgCard }).card)), {
    headers: { "Content-Type": "image/png" },
  })
