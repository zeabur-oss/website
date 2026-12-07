// The site's navigation, shared by the header, its small-screen menu and the footer.
import { chrome } from "./chrome.ts"
import { sitePages, type NavGroup, type SitePage } from "./site-pages.ts"
import {
  hubCopy,
  useCasePages,
  useCaseUrl,
  useCasesUrl,
  type UseCasePage,
} from "../use-cases/list.ts"
import { blogUrl, docsUrl, homeUrl, type SiteLocale } from "./urls.ts"

type NavItem = {
  name: string
  href: string
  line?: string
  icon?: string
  /** Not released yet: shown with "Stay tuned". */
  soon?: boolean
  /** The use case the link opens, for the menu's drawing. */
  page?: UseCasePage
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
  const useCases: NavItem[] = [
    ...useCasePages.map((page) => ({
      name: hub.cards[page].title,
      line: hub.cards[page].line,
      href: useCaseUrl(locale, page),
      page,
    })),
    { name: hub.all, href: useCasesUrl(locale), icon: "arrow_right" },
  ]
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
