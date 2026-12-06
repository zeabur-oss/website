import { docsUrl, localePrefix, type SiteLocale } from "../lib/urls.ts"

// The use cases: the hub's groups and cards, and the pages each use case has.

/** The use cases with a page of their own, in the order the menu lists them. */
export const useCasePages = [
  "hosts",
  "high-availability",
  "existing-cluster",
  "ai",
  "security",
] as const
export type UseCasePage = (typeof useCasePages)[number]

export const useCasesUrl = (locale: string) => `${localePrefix(locale)}/use-cases`
export const useCaseUrl = (locale: string, page: UseCasePage) => `${useCasesUrl(locale)}/${page}`

type CardId = UseCasePage | "migrate" | "kubesolo" | "team"
type Card = { tag: string; title: string; line: string }
type Group = { title: string; who: string; cards: [CardId, CardId] }

export type HubCopy = {
  meta: { title: string; description: string }
  label: string
  title: string
  lead: string
  /** The menu's link to the hub. */
  all: string
  /** The heading above the links to other use cases. */
  related: string
  /** The closing call to action of every use-case page, linking to the install prompts. */
  cta: { title: string; accent: string; link: string }
  groups: Group[]
  cards: Record<CardId, Card>
}

const groups = (titles: [string, string][]): Group[] =>
  (
    [
      ["migrate", "hosts"],
      ["high-availability", "kubesolo"],
      ["existing-cluster", "team"],
      ["ai", "security"],
    ] as [CardId, CardId][]
  ).map((cards, i) => {
    const [title, who] = titles[i] ?? ["", ""]
    return { title, who, cards }
  })

export const hubCopy: Record<SiteLocale, HubCopy> = {
  "zh-TW": {
    meta: {
      title: "使用情境：你想拿 Zeabur 開源版來做什麼？",
      description:
        "從以前的 Zeabur 搬家、自己選主機商、三台主機組成叢集、讓現有叢集變好用、用 AI 工具操作叢集、擋下 AI 攻擊工具。",
    },
    label: "使用情境",
    title: "你想拿它\n來做什麼？",
    lead: "同一套 Zeabur 開源版，不同的人用法不一樣。找到最像你的那一個。",
    all: "所有使用情境",
    related: "其他使用情境",
    cta: { title: "挑一段提示詞，", accent: "開始安裝。", link: "所有安裝提示詞" },
    groups: groups([
      ["用過以前的 Zeabur", "想要一樣好用，但跑在自己的主機上。"],
      ["自己架站的開發者", "一兩個專案，想穩一點、省一點。"],
      ["已經在用 Kubernetes", "叢集跑得很好，但只有你會用。"],
      ["用 AI 寫程式的人", "每天開著 Claude Code 或 Codex。"],
    ]),
    cards: {
      migrate: {
        tag: "搬家",
        title: "從以前的 Zeabur 搬家",
        line: "照搬家指南，用 Claude Code 或 Codex 把服務和資料搬到你的主機。",
      },
      hosts: {
        tag: "主機",
        title: "主機商自己選，確認後才開",
        line: "AWS、DigitalOcean、Linode、騰訊雲。AI 先列出方案、地區和月費，你同意後才建立。",
      },
      "high-availability": {
        tag: "高可用",
        title: "一台主機故障，服務照常",
        line: "三台主機組成叢集，一台故障時，服務移到另外兩台。",
      },
      kubesolo: {
        tag: "KubeSolo",
        title: "一台小機器，用 KubeSolo",
        line: "1400 MiB 記憶體就能裝。適合一個人用，在自己的電腦用 kubeconfig 連線。",
      },
      "existing-cluster": {
        tag: "既有叢集",
        title: "讓現有叢集變好用",
        line: "裝一個 Helm chart，原本的服務直接出現在介面上。",
      },
      team: {
        tag: "團隊",
        title: "幫客戶架站，一人一個專案",
        line: "邀請客戶或外包，每個人只看得到自己的專案。",
      },
      ai: {
        tag: "AI",
        title: "用 AI 工具操作叢集",
        line: "Claude Code、Codex 用 kubectl 操作，只授權需要的專案。",
      },
      security: {
        tag: "安全",
        title: "擋下 AI 攻擊工具",
        line: "攻擊工具把常見手法自動化。預設設定先擋下其中幾招。",
      },
    },
  },
  "zh-CN": {
    meta: {
      title: "使用场景：你想用 Zeabur 开源版做什么？",
      description:
        "从以前的 Zeabur 迁移、自己选云服务商、三台服务器组成集群、让现有集群更好用、用 AI 工具操作集群、挡住 AI 攻击工具。",
    },
    label: "使用场景",
    title: "你想用它\n做什么？",
    lead: "同一套 Zeabur 开源版，不同的人用法不一样。找到最像你的那一个。",
    all: "所有使用场景",
    related: "其他使用场景",
    cta: { title: "选一段提示词，", accent: "开始安装。", link: "所有安装提示词" },
    groups: groups([
      ["用过以前的 Zeabur", "想要一样好用，但跑在自己的服务器上。"],
      ["自己建站的开发者", "一两个项目，想稳一点、省一点。"],
      ["已经在用 Kubernetes", "集群跑得很好，但只有你会用。"],
      ["用 AI 写代码的人", "每天开着 Claude Code 或 Codex。"],
    ]),
    cards: {
      migrate: {
        tag: "迁移",
        title: "从以前的 Zeabur 迁移",
        line: "按迁移指南，用 Claude Code 或 Codex 把服务和数据迁到你的服务器。",
      },
      hosts: {
        tag: "服务器",
        title: "云服务商自己选，确认后才开",
        line: "AWS、DigitalOcean、Linode、腾讯云。AI 先列出套餐、地域和月费，你同意后才创建。",
      },
      "high-availability": {
        tag: "高可用",
        title: "一台服务器故障，服务照常",
        line: "三台服务器组成集群，一台故障时，服务转移到另外两台。",
      },
      kubesolo: {
        tag: "KubeSolo",
        title: "一台小机器，用 KubeSolo",
        line: "1400 MiB 内存就能装。适合一个人用，在自己的电脑上用 kubeconfig 连接。",
      },
      "existing-cluster": {
        tag: "现有集群",
        title: "让现有集群更好用",
        line: "装一个 Helm chart，原有的服务直接出现在界面上。",
      },
      team: {
        tag: "团队",
        title: "帮客户建站，一人一个项目",
        line: "邀请客户或外包，每个人只看得到自己的项目。",
      },
      ai: {
        tag: "AI",
        title: "用 AI 工具操作集群",
        line: "Claude Code、Codex 用 kubectl 操作，只授权需要的项目。",
      },
      security: {
        tag: "安全",
        title: "挡住 AI 攻击工具",
        line: "攻击工具把常见手法自动化。默认设置先挡住其中几招。",
      },
    },
  },
  en: {
    meta: {
      title: "Use cases: what will you run on Zeabur OSS?",
      description:
        "Move off the old Zeabur, pick your own provider, run three servers as one cluster, open an existing cluster to your team, let AI tools use the cluster, and stop AI attack tools.",
    },
    label: "Use cases",
    title: "What will you\nrun on it?",
    lead: "Different people use the same Zeabur OSS in different ways. Find the one closest to you.",
    all: "All use cases",
    related: "Other use cases",
    cta: { title: "Pick a prompt", accent: "and start installing.", link: "All install prompts" },
    groups: groups([
      ["You used the old Zeabur", "You want it just as easy, on servers you own."],
      ["You host your own projects", "One or two projects. You want them steadier and cheaper."],
      ["You already run Kubernetes", "The cluster runs well, but only you can use it."],
      ["You code with AI", "Claude Code or Codex is open all day."],
    ]),
    cards: {
      migrate: {
        tag: "Move",
        title: "Move off the old Zeabur",
        line: "Follow the moving guide: Claude Code or Codex moves your services and data to your server.",
      },
      hosts: {
        tag: "Servers",
        title: "Pick your provider, approve before it buys",
        line: "AWS, DigitalOcean, Linode, Tencent Cloud. The AI lists plan, region and monthly price, and creates nothing until you agree.",
      },
      "high-availability": {
        tag: "High availability",
        title: "One server fails, the services stay up",
        line: "Three servers form one cluster. When one fails, its services move to the other two.",
      },
      kubesolo: {
        tag: "KubeSolo",
        title: "One small machine with KubeSolo",
        line: "Installs with 1400 MiB of memory. For one person, who connects from their own computer with a kubeconfig.",
      },
      "existing-cluster": {
        tag: "Existing cluster",
        title: "Make your cluster easy to use",
        line: "Install one Helm chart, and the services you already run show up in the interface.",
      },
      team: {
        tag: "Teams",
        title: "Host for clients and give each one a project",
        line: "Invite clients or contractors. Each person sees only their own project.",
      },
      ai: {
        tag: "AI",
        title: "Let AI tools run your cluster",
        line: "Claude Code and Codex use kubectl, with access to only the projects they need.",
      },
      security: {
        tag: "Security",
        title: "Stop AI attack tools",
        line: "Attack tools automate the usual tricks. The default settings stop several of them.",
      },
    },
  },
}

/** Where each card of the hub goes. */
export function cardUrl(locale: SiteLocale, id: CardId) {
  if (id === "migrate") return docsUrl(locale, "zeabur", "get-started/from-zeabur-com")
  if (id === "kubesolo") return docsUrl(locale, "zeabur", "install/one-command")
  if (id === "team") return docsUrl(locale, "zeabur", "cluster/members")
  return useCaseUrl(locale, id)
}

/** The hub card's colour. */
export const cardTone: Record<CardId, "violet" | "ink" | "paper" | "orange"> = {
  migrate: "violet",
  hosts: "ink",
  "high-availability": "ink",
  kubesolo: "paper",
  "existing-cluster": "paper",
  team: "violet",
  ai: "violet",
  security: "orange",
}
