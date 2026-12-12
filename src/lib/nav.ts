// The site's navigation, shared by the header, its small-screen menu and the footer.
import { chrome } from "./chrome.ts"
import { sitePages, type NavGroup, type SitePage } from "./site-pages.ts"
import { hostsCopy } from "../use-cases/copy/hosts.ts"
import { cardUrl, hubCopy, useCaseUrl, useCasesUrl } from "../use-cases/list.ts"
import type { MenuArtKind } from "../components/menu-art.ts"
import { blogUrl, docsUrl, homeUrl, type SiteLocale } from "./urls.ts"

type NavItem = {
  name: string
  href: string
  line?: string
  icon?: string
  /** Not released yet: shown with "Stay tuned". */
  soon?: boolean
  /** The use-case menu's drawing for the link. */
  art?: MenuArtKind
}

type NavSection = { title: string; items: NavItem[] }

/** A part of the home page, from any page of the site. */
const homeSection = (locale: string, id: string) =>
  `${homeUrl(locale) === "/" ? "" : homeUrl(locale)}/#${id}`

export async function siteNav(locale: SiteLocale) {
  const t = chrome[locale]
  const zeaburDocs = (slug?: string) => docsUrl(locale, "zeabur", slug)
  const pages = await sitePages(locale)
  const item = (p: SitePage): NavItem => ({
    name: p.name,
    line: p.navLine,
    href: p.href ?? homeSection(locale, "members"),
    icon: p.icon,
    soon: !p.released,
  })
  const group = (g: NavGroup) => pages.filter((p) => p.group === g).map(item)
  const product: NavSection[] = [
    { title: t.groups.manage, items: group("manage") },
    {
      title: t.groups.install,
      items: [
        ...group("install"),
        { name: t.groups.allInstalls, href: homeSection(locale, "start"), icon: "arrow_down" },
      ],
    },
    { title: t.groups.components, items: group("components") },
  ]
  const hub = hubCopy[locale]
  const card = (id: Exclude<MenuArtKind, "minis">): NavItem => ({
    name: hub.cards[id].title,
    line: hub.cards[id].line,
    href: cardUrl(locale, id),
    art: id,
  })
  const minis = hostsCopy[locale].remote
  // What a reader gets done, and the features that work in any of them.
  const useCases = {
    scenarios: {
      title: t.groups.scenarios,
      items: [
        card("from-zeabur"),
        card("from-cloud"),
        card("hosts"),
        {
          name: minis.title.replace(/[。.]$/, ""),
          line: minis.line,
          href: `${useCaseUrl(locale, "hosts")}#remote`,
          art: "minis",
        },
        card("existing-cluster"),
      ] satisfies NavItem[],
    },
    features: {
      title: t.groups.features,
      items: [card("high-availability"), card("ai"), card("security")] satisfies NavItem[],
    },
    all: { name: hub.all, href: useCasesUrl(locale), icon: "arrow_right" } satisfies NavItem,
  }
  return {
    product,
    useCases,
    docs: zeaburDocs(),
    security: zeaburDocs("reference/security"),
    overview: docsUrl(locale, "overview"),
    blog: blogUrl(locale),
    start: homeSection(locale, "start"),
  }
}
