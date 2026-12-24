import { localePrefix, type SiteLocale } from "../lib/urls.ts"

// The use cases: the hub's groups and cards, and the pages each use case has.

/** The use cases with a page of their own, in the order the menu lists them. */
export const useCasePages = [
  "small-team",
  "from-panels",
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

type Card = { tag: string; title: string; line: string }
type Group = { title: string; cards: UseCasePage[] }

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
  cards: Record<UseCasePage, Card>
}

const groups = (titles: string[]): Group[] =>
  (
    [
      ["small-team", "high-availability", "hosts", "security"],
      ["from-panels", "from-cloud", "from-zeabur"],
      ["existing-cluster", "ai"],
    ] as UseCasePage[][]
  ).map((cards, i) => {
    return { title: titles[i] ?? "", cards }
  })

export const hubCopy: Record<SiteLocale, HubCopy> = {
  "zh-TW": {
    meta: {
      title: "使用情境：小團隊、Coolify 和 Dokploy、現有的 Kubernetes 叢集",
      description:
        "沒有專職維運的小團隊、想從 Coolify 或 Dokploy 換過來的人，以及已經有 Kubernetes 叢集的團隊，各自怎麼開始用 Zeabur 開源版。",
    },
    label: "使用情境",
    title: "你現在怎麼部署，\n就從哪裡開始",
    all: "所有使用情境",
    related: "其他使用情境",
    cta: { title: "貼給 Claude Code 或 Codex，開始安裝。", link: "所有安裝提示詞" },
    groups: groups(["沒有專職維運的團隊", "從其他平台搬過來", "已經在用 Kubernetes"]),
    cards: {
      "small-team": {
        tag: "小團隊",
        title: "沒有專職維運，也能管好正式環境",
        line: "部署、監控、權限和備份在同一個面板，跑在你自己的主機上。",
      },
      "from-panels": {
        tag: "搬家",
        title: "從 Coolify、Dokploy 搬過來",
        line: "原本的面板照常執行，先搬一個服務試用。附上三個平台的差別。",
      },
      "existing-cluster": {
        tag: "既有叢集",
        title: "面板配合你的 Kubernetes 叢集",
        line: "用 Zeabur Desktop 讀 kubeconfig 就能開始。Helm、Argo CD、kubectl 照樣用。",
      },
      security: {
        tag: "安全",
        title: "面板沒有萬能鑰匙",
        line: "每個請求都用登入者自己的權限。面板不存主機的 SSH 金鑰，也沒有自己的叢集讀寫權限。",
      },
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
        line: "Claude Code 或 Codex 先報價，你同意後才在你的雲端帳號建立主機、裝好 Zeabur 開源版。",
      },
      "high-availability": {
        tag: "高可用",
        title: "壞一台主機，不用半夜起來搬服務",
        line: "三台主機組成一個叢集。一台斷網或當機，約 6 分鐘後，它上面的服務會移到另外兩台。",
      },
      ai: {
        tag: "AI",
        title: "Claude Code 會用 Kubernetes，就會管理 Zeabur 開源版",
        line: "Claude Code、Codex 連上主機就能部署、查問題、改設定。",
      },
    },
  },
  "zh-CN": {
    meta: {
      title: "使用场景：小团队、Coolify 和 Dokploy、现有的 Kubernetes 集群",
      description:
        "没有专职运维的小团队、想从 Coolify 或 Dokploy 换过来的人，以及已经有 Kubernetes 集群的团队，各自怎么开始用 Zeabur 开源版。",
    },
    label: "使用场景",
    title: "你现在怎么部署，\n就从哪里开始",
    all: "所有使用场景",
    related: "其他使用场景",
    cta: { title: "用 Claude Code 或 Codex 安装。", link: "所有安装提示词" },
    groups: groups(["没有专职运维的团队", "从其他平台迁过来", "已经在用 Kubernetes"]),
    cards: {
      "small-team": {
        tag: "小团队",
        title: "没有专职运维，也能管好生产环境",
        line: "部署、监控、权限和备份在同一个面板，运行在你自己的服务器上。",
      },
      "from-panels": {
        tag: "迁移",
        title: "从 Coolify、Dokploy 迁过来",
        line: "原来的面板照常运行，先迁一个服务试用。附上三个平台的区别。",
      },
      "existing-cluster": {
        tag: "现有集群",
        title: "面板配合你的 Kubernetes 集群",
        line: "用 Zeabur Desktop 读取 kubeconfig 就能开始。Helm、Argo CD、kubectl 照样用。",
      },
      security: {
        tag: "安全",
        title: "面板没有万能钥匙",
        line: "每个请求都用登录者自己的权限。面板不保存服务器的 SSH 密钥，也没有自己的集群读写权限。",
      },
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
        line: "Claude Code 或 Codex 先报价，你同意后才在你的云账号创建服务器、装好 Zeabur 开源版。",
      },
      "high-availability": {
        tag: "高可用",
        title: "坏一台服务器，不用半夜起来迁移服务",
        line: "三台服务器组成一个集群。一台断网或宕机，约 6 分钟后，它上面的服务会迁移到另外两台。",
      },
      ai: {
        tag: "AI",
        title: "Claude Code 会用 Kubernetes，就会管理 Zeabur 开源版",
        line: "Claude Code、Codex 连上服务器就能部署、排查问题、改配置。",
      },
    },
  },
  en: {
    meta: {
      title: "Use cases: small teams, Coolify and Dokploy users, existing Kubernetes clusters",
      description:
        "How to start with Zeabur OSS as a small team without a DevOps engineer, as a Coolify or Dokploy user, or with a Kubernetes cluster you already run.",
    },
    label: "Use cases",
    title: "Start from how\nyou deploy today",
    all: "All use cases",
    related: "Other use cases",
    cta: {
      title: "Install with Claude Code or Codex.",
      link: "All install prompts",
    },
    groups: groups([
      "Teams without a DevOps engineer",
      "Moving from another platform",
      "You already run Kubernetes",
    ]),
    cards: {
      "small-team": {
        tag: "Small teams",
        title: "Run production well without a DevOps hire",
        line: "Deployment, monitoring, permissions, and backups in one dashboard on your own servers.",
      },
      "from-panels": {
        tag: "Move",
        title: "Move from Coolify or Dokploy",
        line: "Your current panel keeps running while you try one service. Includes how the three differ.",
      },
      "existing-cluster": {
        tag: "Existing cluster",
        title: "A dashboard that fits your Kubernetes cluster",
        line: "Start with Zeabur Desktop and your kubeconfig. Keep using Helm, Argo CD, and kubectl.",
      },
      security: {
        tag: "Security",
        title: "The dashboard has no master key",
        line: "Every request uses the signed-in person's own permissions. The dashboard stores no SSH keys for your servers and has no cluster access of its own.",
      },
      "from-zeabur": {
        tag: "Move",
        title: "Move off the old Zeabur",
        line: "Follow the migration guide: Claude Code or Codex moves your services and data to your server.",
      },
      "from-cloud": {
        tag: "Move",
        title: "Move from Railway or Render to your own server",
        line: "Heroku and Fly.io too. Claude Code or Codex moves your services, variables, and databases.",
      },
      hosts: {
        tag: "Servers",
        title: "One 4 GB server runs your own deployment dashboard",
        line: "Claude Code or Codex shows you the price first. It creates servers in your cloud account and installs Zeabur OSS only after you agree.",
      },
      "high-availability": {
        tag: "High availability",
        title: "When a server fails at night, you don't get up",
        line: "Run three servers as one cluster. When one loses its network or crashes, its services move to the other two after about 6 minutes.",
      },
      ai: {
        tag: "AI",
        title: "If Claude Code knows Kubernetes, it can manage Zeabur OSS",
        line: "Claude Code and Codex deploy, debug and change settings once they reach your server.",
      },
    },
  },
}

/** The hub card's colour. */
export const cardTone: Record<UseCasePage, "violet" | "ink" | "paper" | "orange"> = {
  "small-team": "violet",
  "high-availability": "ink",
  "from-panels": "ink",
  "from-cloud": "paper",
  "from-zeabur": "paper",
  hosts: "ink",
  "existing-cluster": "violet",
  ai: "ink",
  security: "orange",
}
