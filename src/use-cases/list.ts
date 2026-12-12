import { docsUrl, localePrefix, type SiteLocale } from "../lib/urls.ts"

// The use cases: the hub's groups and cards, and the pages each use case has.

/** The use cases with a page of their own, in the order the menu lists them. */
export const useCasePages = [
  "from-zeabur",
  "from-cloud",
  "hosts",
  "high-availability",
  "existing-cluster",
  "ai",
  "security",
] as const
export type UseCasePage = (typeof useCasePages)[number]

export const useCasesUrl = (locale: string) => `${localePrefix(locale)}/use-cases`
export const useCaseUrl = (locale: string, page: UseCasePage) => `${useCasesUrl(locale)}/${page}`

type CardId = UseCasePage | "kubesolo" | "team"
type Card = { tag: string; title: string; line: string }
type Group = { title: string; cards: CardId[] }

export type HubCopy = {
  meta: { title: string; description: string }
  label: string
  title: string
  /** The menu's link to the hub. */
  all: string
  /** The heading above the links to other use cases. */
  related: string
  /** The closing call to action of every use-case page, linking to the install prompts. */
  cta: { title: string; link: string }
  groups: Group[]
  cards: Record<CardId, Card>
}

const groups = (titles: string[]): Group[] =>
  (
    [
      ["from-zeabur", "from-cloud"],
      ["hosts", "kubesolo"],
      ["high-availability", "team"],
      ["existing-cluster"],
      ["ai", "security"],
    ] as CardId[][]
  ).map((cards, i) => {
    return { title: titles[i] ?? "", cards }
  })

export const hubCopy: Record<SiteLocale, HubCopy> = {
  "zh-TW": {
    meta: {
      title: "使用情境：搬家、多台主機、接上現有叢集",
      description:
        "從以前的 Zeabur 或 Railway、Render 搬家、自己選主機商、三台主機組成叢集、讓現有叢集變好用、用 AI 工具操作叢集、擋下 AI 攻擊工具。",
    },
    label: "使用情境",
    title: "搬家、多台主機、\n接上現有叢集",
    all: "所有使用情境",
    related: "其他使用情境",
    cta: { title: "貼給 Claude Code 或 Codex，開始安裝。", link: "所有安裝提示詞" },
    groups: groups([
      "從其他平台遷移",
      "自己架站的開發者",
      "多台主機和團隊",
      "已經在用 Kubernetes",
      "用 AI 寫程式的人",
    ]),
    cards: {
      "from-zeabur": {
        tag: "搬家",
        title: "從以前的 Zeabur 搬家",
        line: "照搬家指南，用 Claude Code 或 Codex 把服務和資料搬到你的主機。",
      },
      "from-cloud": {
        tag: "搬家",
        title: "從 Railway、Render 搬到自己的主機",
        line: "Heroku 和 Fly.io 也可以。服務、變數和資料庫，交給 Claude Code 或 Codex 搬。",
      },
      hosts: {
        tag: "主機",
        title: "一台 4 GB 的主機，架好自己的部署面板",
        line: "Agent 先報價，你同意後才在你的雲端帳號建立主機、裝好 Zeabur 開源版。",
      },
      "high-availability": {
        tag: "高可用",
        title: "壞一台主機，不用半夜起來搬服務",
        line: "三台主機組成一個叢集。一台斷網或當機，約 6 分鐘後，它上面的服務會移到另外兩台。",
      },
      kubesolo: {
        tag: "KubeSolo",
        title: "一台小機器，用 KubeSolo",
        line: "1400 MiB 記憶體就能裝。適合一個人用，在自己的電腦用 kubeconfig 連線。",
      },
      "existing-cluster": {
        tag: "既有叢集",
        title: "讓現有叢集變好用",
        line: "裝一個 Helm chart，叢集就有部署面板，原本的服務直接出現在上面。",
      },
      team: {
        tag: "團隊",
        title: "幫客戶架站，一人一個專案",
        line: "邀請客戶或外包，每個人只看得到自己的專案。",
      },
      ai: {
        tag: "AI",
        title: "Claude Code 會用 Kubernetes，就會管理 Zeabur 開源版",
        line: "Claude Code、Codex 連上主機就能部署、查問題、改設定。",
      },
      security: {
        tag: "安全",
        title: "擋下 AI 攻擊工具",
        line: "面板不存 SSH 金鑰，也沒有自己的權限。攻破面板拿不到主機。",
      },
    },
  },
  "zh-CN": {
    meta: {
      title: "使用场景：迁移、多台服务器、接入现有集群",
      description:
        "从以前的 Zeabur 或 Railway、Render 迁移、自己选云服务商、三台服务器组成集群、让现有集群更好用、用 AI 工具操作集群、挡住 AI 攻击工具。",
    },
    label: "使用场景",
    title: "迁移、多台服务器、\n接入现有集群",
    all: "所有使用场景",
    related: "其他使用场景",
    cta: { title: "用 Claude Code 或 Codex 安装。", link: "所有安装提示词" },
    groups: groups([
      "从其他平台迁移",
      "自己建站的开发者",
      "多台服务器和团队",
      "已经在用 Kubernetes",
      "用 AI 写代码的人",
    ]),
    cards: {
      "from-zeabur": {
        tag: "迁移",
        title: "从以前的 Zeabur 迁移",
        line: "按迁移指南，用 Claude Code 或 Codex 把服务和数据迁到你的服务器。",
      },
      "from-cloud": {
        tag: "迁移",
        title: "从 Railway、Render 迁到自己的服务器",
        line: "Heroku 和 Fly.io 也可以。服务、变量和数据库，交给 Claude Code 或 Codex 迁移。",
      },
      hosts: {
        tag: "服务器",
        title: "一台 4 GB 的服务器，搭好自己的部署面板",
        line: "Agent 先报价，你同意后才在你的云账号创建服务器、装好 Zeabur 开源版。",
      },
      "high-availability": {
        tag: "高可用",
        title: "坏一台服务器，不用半夜起来迁移服务",
        line: "三台服务器组成一个集群。一台断网或宕机，约 6 分钟后，它上面的服务会迁移到另外两台。",
      },
      kubesolo: {
        tag: "KubeSolo",
        title: "一台小机器，用 KubeSolo",
        line: "1400 MiB 内存就能装。适合一个人用，在自己的电脑上用 kubeconfig 连接。",
      },
      "existing-cluster": {
        tag: "现有集群",
        title: "让现有集群更好用",
        line: "装一个 Helm chart，集群就有部署面板，原有的服务直接出现在上面。",
      },
      team: {
        tag: "团队",
        title: "帮客户建站，一人一个项目",
        line: "邀请客户或外包，每个人只看得到自己的项目。",
      },
      ai: {
        tag: "AI",
        title: "Claude Code 会用 Kubernetes，就会管理 Zeabur 开源版",
        line: "Claude Code、Codex 连上服务器就能部署、排查问题、改配置。",
      },
      security: {
        tag: "安全",
        title: "挡住 AI 攻击工具",
        line: "面板不保存 SSH 密钥，也没有自己的权限。攻破面板拿不到服务器。",
      },
    },
  },
  en: {
    meta: {
      title: "Use cases: move in, scale out, or bring your own cluster",
      description:
        "Move off the old Zeabur, Railway or Render, pick your own provider, run three servers as one cluster, open an existing cluster to your team, let AI tools use the cluster, and stop AI attack tools.",
    },
    label: "Use cases",
    title: "Move in, scale out,\nor bring your own cluster",
    all: "All use cases",
    related: "Other use cases",
    cta: {
      title: "Install with Claude Code or Codex.",
      link: "All install prompts",
    },
    groups: groups([
      "Moving from another platform",
      "You host your own projects",
      "Several servers and a team",
      "You already run Kubernetes",
      "You code with AI",
    ]),
    cards: {
      "from-zeabur": {
        tag: "Move",
        title: "Move off the old Zeabur",
        line: "Follow the moving guide: Claude Code or Codex moves your services and data to your server.",
      },
      "from-cloud": {
        tag: "Move",
        title: "Move from Railway or Render to your own server",
        line: "Heroku and Fly.io too. Claude Code or Codex moves your services, variables, and databases.",
      },
      hosts: {
        tag: "Servers",
        title: "One 4 GB server runs your own deployment panel",
        line: "The agent quotes first, and creates servers in your cloud account and installs Zeabur OSS only after you agree.",
      },
      "high-availability": {
        tag: "High availability",
        title: "When a server fails at night, you don't get up",
        line: "Run three servers as one cluster. When one loses its network or crashes, its services move to the other two after about 6 minutes.",
      },
      kubesolo: {
        tag: "KubeSolo",
        title: "One small machine with KubeSolo",
        line: "Installs with 1400 MiB of memory. For one person, who connects from their own computer with a kubeconfig.",
      },
      "existing-cluster": {
        tag: "Existing cluster",
        title: "Make your cluster easy to use",
        line: "Install one Helm chart and your cluster gets a deployment panel, with the services you already run on it.",
      },
      team: {
        tag: "Teams",
        title: "Host for clients and give each one a project",
        line: "Invite clients or contractors. Each person sees only their own project.",
      },
      ai: {
        tag: "AI",
        title: "If Claude Code knows Kubernetes, it can manage Zeabur OSS",
        line: "Claude Code and Codex deploy, debug and change settings once they reach your server.",
      },
      security: {
        tag: "Security",
        title: "Stop AI attack tools",
        line: "The panel stores no SSH keys and has no permissions of its own. Breaking into it does not reach your servers.",
      },
    },
  },
}

/** Where each card of the hub goes. */
export function cardUrl(locale: SiteLocale, id: CardId) {
  if (id === "kubesolo") return docsUrl(locale, "zeabur", "install/one-command")
  if (id === "team") return docsUrl(locale, "zeabur", "cluster/members")
  return useCaseUrl(locale, id)
}

/** The hub card's colour. */
export const cardTone: Record<CardId, "violet" | "ink" | "paper" | "orange"> = {
  "from-zeabur": "violet",
  "from-cloud": "ink",
  hosts: "ink",
  "high-availability": "ink",
  kubesolo: "paper",
  "existing-cluster": "paper",
  team: "violet",
  ai: "violet",
  security: "orange",
}
