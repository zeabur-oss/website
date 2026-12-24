import { localePrefix, type SiteLocale } from "../lib/urls.ts"

// The use cases: the hub's groups and cards, and the pages each use case has.

/** The use cases with a page of their own, in the order the menu lists them. */
export const useCasePages = [
  "small-team",
  "coolify-dokploy",
  "existing-cluster",
  "from-cloud",
  "from-zeabur",
  "hosts",
  "high-availability",
  "security",
  "ai",
] as const
export type UseCasePage = (typeof useCasePages)[number]

export const useCasesUrl = (locale: string) => `${localePrefix(locale)}/use-cases`
export const useCaseUrl = (locale: string, page: UseCasePage) => `${useCasesUrl(locale)}/${page}`

type Card = { title: string; line: string }

export type HubCopy = {
  meta: { title: string; description: string }
  label: string
  title: string
  /** The link to the hub, and the hub's list of the use cases that are not featured. */
  all: string
  /** The heading above the links to other use cases. */
  related: string
  /** The closing call to action of every use-case page. */
  cta: { title: string; link: string }
  cards: Record<UseCasePage, Card>
}

/** The problems the home page, the menu and the hub lead with, each with the part of the product
 *  that answers it. */
export const featured: {
  page: UseCasePage
  shot: string
  box: [number, number, number, number]
}[] = [
  { page: "small-team", shot: "git-builds", box: [296, 1300, 1100, 600] },
  { page: "coolify-dokploy", shot: "restart-review", box: [48, 48, 1024, 560] },
  { page: "high-availability", shot: "cluster-nodes", box: [40, 510, 800, 600] },
  { page: "existing-cluster", shot: "service-problem", box: [300, 880, 1230, 600] },
]

export const moreUseCases = useCasePages.filter((page) => !featured.some((f) => f.page === page))

export const hubCopy: Record<SiteLocale, HubCopy> = {
  "zh-TW": {
    meta: {
      title: "使用情境：小團隊、Coolify 和 Dokploy、現有的 Kubernetes 叢集",
      description:
        "沒有專職維運的小團隊、用 Coolify 或 Dokploy 遇到瓶頸的人，以及已經有 Kubernetes 叢集的團隊，各自怎麼開始用 Zeabur 開源版。",
    },
    label: "使用情境",
    title: "使用情境",
    all: "更多使用情境",
    related: "其他使用情境",
    cta: { title: "用 AI 安裝 Zeabur 開源版", link: "所有安裝方式" },
    cards: {
      "small-team": {
        title: "沒有專職維運的團隊",
        line: "部署、查問題、權限和備份，都在同一個面板處理。",
      },
      "coolify-dokploy": {
        title: "更新時網站會中斷",
        line: "用 Coolify 或 Dokploy 也遇過？Zeabur 開源版會等新版準備好，才停掉舊版。",
      },
      "existing-cluster": {
        title: "現有叢集的 Pod 起不來",
        line: "用 Zeabur Desktop 接上現有的 Kubernetes 叢集，直接看到原因和處理方式。",
      },
      security: {
        title: "不想把主機權限全交給面板",
        line: "每個請求都用登入者自己的權限執行，面板既不存主機的 SSH 金鑰，也沒有自己的叢集權限。",
      },
      "from-zeabur": {
        title: "從以前的 Zeabur 搬家",
        line: "照著搬家指南，用 Claude Code 或 Codex 把服務和資料搬到自己的主機。",
      },
      "from-cloud": {
        title: "從 Railway、Render 搬到自己的主機",
        line: "從 Heroku 和 Fly.io 搬過來也可以，服務、變數和資料庫都能交給 Claude Code 或 Codex 搬。",
      },
      hosts: {
        title: "用一台 4 GB 的主機架部署面板",
        line: "由 Claude Code 或 Codex 先報價，等你同意後，才在你的雲端帳號建立主機並裝好 Zeabur 開源版。",
      },
      "high-availability": {
        title: "主機故障時服務會停",
        line: "三台主機組成叢集後，壞掉那台的服務約 6 分鐘後會移到另外兩台。",
      },
      ai: {
        title: "用 Claude Code 管理 Zeabur 開源版",
        line: "連上主機後，就能讓 Claude Code 或 Codex 幫忙部署、查問題和改設定。",
      },
    },
  },
  "zh-CN": {
    meta: {
      title: "使用场景：小团队、Coolify 和 Dokploy、现有的 Kubernetes 集群",
      description:
        "没有专职运维的小团队、用 Coolify 或 Dokploy 遇到瓶颈的人，以及已经有 Kubernetes 集群的团队，各自怎么开始用 Zeabur 开源版。",
    },
    label: "使用场景",
    title: "使用场景",
    all: "更多使用场景",
    related: "其他使用场景",
    cta: { title: "用 AI 安装 Zeabur 开源版", link: "所有安装方式" },
    cards: {
      "small-team": {
        title: "没有专职运维的团队",
        line: "部署、排错、权限和备份，都在同一个面板处理。",
      },
      "coolify-dokploy": {
        title: "更新时网站会中断",
        line: "用 Coolify 或 Dokploy 也遇到过？Zeabur 开源版会等新版准备好，才停掉旧版。",
      },
      "existing-cluster": {
        title: "现有集群的 Pod 起不来",
        line: "用 Zeabur Desktop 连接现有的 Kubernetes 集群，直接看到原因和处理方式。",
      },
      security: {
        title: "不想把服务器权限全交给面板",
        line: "每个请求都用登录者自己的权限执行，面板既不保存服务器的 SSH 密钥，也没有自己的集群权限。",
      },
      "from-zeabur": {
        title: "从以前的 Zeabur 迁移",
        line: "按照迁移指南，用 Claude Code 或 Codex 把服务和数据迁到自己的服务器。",
      },
      "from-cloud": {
        title: "从 Railway、Render 迁到自己的服务器",
        line: "从 Heroku 和 Fly.io 迁过来也可以，服务、变量和数据库都能交给 Claude Code 或 Codex 迁移。",
      },
      hosts: {
        title: "用一台 4 GB 的服务器搭部署面板",
        line: "由 Claude Code 或 Codex 先报价，等你同意后，才在你的云账号创建服务器并装好 Zeabur 开源版。",
      },
      "high-availability": {
        title: "服务器故障时服务会停",
        line: "三台服务器组成集群，宕机那台的服务约 6 分钟后会迁移到另外两台。",
      },
      ai: {
        title: "用 Claude Code 管理 Zeabur 开源版",
        line: "连上服务器后，就能让 Claude Code 或 Codex 帮忙部署、排查问题和改配置。",
      },
    },
  },
  en: {
    meta: {
      title: "Use cases: small teams, Coolify and Dokploy, existing Kubernetes",
      description:
        "Start with Zeabur OSS as a small team without a DevOps engineer, get past the limits of Coolify or Dokploy, or connect an existing Kubernetes cluster.",
    },
    label: "Use cases",
    title: "Use cases",
    all: "More use cases",
    related: "Other use cases",
    cta: {
      title: "Install Zeabur OSS with AI",
      link: "All ways to install",
    },
    cards: {
      "small-team": {
        title: "Teams without a DevOps engineer",
        line: "Deploy, debug, manage access, and run backups from one dashboard.",
      },
      "coolify-dokploy": {
        title: "Sites that go down during updates",
        line: "Seen this on Coolify or Dokploy? Zeabur OSS stops the old version only after the new one is ready.",
      },
      "existing-cluster": {
        title: "Pods that won't start in your cluster",
        line: "Open your Kubernetes cluster in Zeabur Desktop and see the cause and the fix.",
      },
      security: {
        title: "Limit what the dashboard can access",
        line: "Every request uses the signed-in user's permissions. The dashboard stores no SSH keys and has no cluster access of its own.",
      },
      "from-zeabur": {
        title: "Move off the old Zeabur",
        line: "Move your services and data to your server with Claude Code or Codex.",
      },
      "from-cloud": {
        title: "Move from Railway, Render, Heroku, or Fly.io",
        line: "Move your services, variables, and databases to your own server with Claude Code or Codex.",
      },
      hosts: {
        title: "Run your dashboard on one 4 GB server",
        line: "Claude Code or Codex quotes the price first. Once you approve, it creates servers in your cloud account and installs Zeabur OSS.",
      },
      "high-availability": {
        title: "Services that stop when a server fails",
        line: "Run three servers as one cluster. Services on a failed server move to the other two in about 6 minutes.",
      },
      ai: {
        title: "Manage Zeabur OSS with Claude Code",
        line: "Connect Claude Code or Codex to your server to deploy, debug, and change settings in Zeabur OSS.",
      },
    },
  },
}
