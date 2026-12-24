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
      ["small-team", "coolify-dokploy", "high-availability", "hosts", "security"],
      ["from-cloud", "from-zeabur"],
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
        "沒有專職維運的小團隊、用 Coolify 或 Dokploy 遇到瓶頸的人，以及已經有 Kubernetes 叢集的團隊，各自怎麼開始用 Zeabur 開源版。",
    },
    label: "使用情境",
    title: "從你現在的環境\n開始用 Zeabur 開源版",
    all: "所有使用情境",
    related: "其他使用情境",
    cta: { title: "把安裝提示詞貼給 Claude Code 或 Codex 就能開始", link: "所有安裝提示詞" },
    groups: groups(["沒有專職維運的團隊", "從其他平台搬過來", "已經在用 Kubernetes"]),
    cards: {
      "small-team": {
        title: "沒有專職維運，也能管好正式環境",
        line: "在自己的主機上，用同一個面板管好部署、監控、權限和備份。",
      },
      "coolify-dokploy": {
        title: "用 Coolify、Dokploy 遇到瓶頸",
        line: "更新時服務不中斷，主機壞掉會自己恢復，面板也不握有主機的權限。",
      },
      "existing-cluster": {
        title: "面板配合你的 Kubernetes 叢集",
        line: "用 Zeabur Desktop 讀 kubeconfig 就能開始，原本的 Helm、Argo CD 和 kubectl 照樣能用。",
      },
      security: {
        title: "面板沒有萬能鑰匙",
        line: "面板不存主機的 SSH 金鑰，也沒有自己的叢集權限，每個請求都用登入者自己的權限執行。",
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
        title: "一台 4 GB 的主機，架好自己的部署面板",
        line: "由 Claude Code 或 Codex 先報價，等你同意後，才在你的雲端帳號建立主機並裝好 Zeabur 開源版。",
      },
      "high-availability": {
        title: "壞一台主機，不用半夜起來搬服務",
        line: "三台主機組成叢集後，其中一台斷網或當機，約 6 分鐘後上面的服務就會移到另外兩台。",
      },
      ai: {
        title: "Claude Code 會用 Kubernetes，就會管理 Zeabur 開源版",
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
    title: "从你现在的环境\n开始用 Zeabur 开源版",
    all: "所有使用场景",
    related: "其他使用场景",
    cta: { title: "把安装提示词粘贴给 Claude Code 或 Codex 就能开始", link: "所有安装提示词" },
    groups: groups(["没有专职运维的团队", "从其他平台迁过来", "已经在用 Kubernetes"]),
    cards: {
      "small-team": {
        title: "没有专职运维，也能管好生产环境",
        line: "在自己的服务器上，用同一个面板管好部署、监控、权限和备份。",
      },
      "coolify-dokploy": {
        title: "用 Coolify、Dokploy 遇到瓶颈",
        line: "更新时服务不中断，服务器坏掉会自己恢复，面板也不握有服务器的权限。",
      },
      "existing-cluster": {
        title: "面板配合你的 Kubernetes 集群",
        line: "用 Zeabur Desktop 读取 kubeconfig 就能开始，原来的 Helm、Argo CD 和 kubectl 照样能用。",
      },
      security: {
        title: "面板没有万能钥匙",
        line: "面板不保存服务器的 SSH 密钥，也没有自己的集群权限，每个请求都用登录者自己的权限执行。",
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
        title: "一台 4 GB 的服务器，搭好自己的部署面板",
        line: "由 Claude Code 或 Codex 先报价，等你同意后，才在你的云账号创建服务器并装好 Zeabur 开源版。",
      },
      "high-availability": {
        title: "坏一台服务器，不用半夜起来迁移服务",
        line: "三台服务器组成集群后，其中一台断网或宕机，约 6 分钟后上面的服务就会迁移到另外两台。",
      },
      ai: {
        title: "Claude Code 会用 Kubernetes，就会管理 Zeabur 开源版",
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
    title: "Start from your\ncurrent setup",
    all: "All use cases",
    related: "Other use cases",
    cta: {
      title: "Install with Claude Code or Codex",
      link: "All install prompts",
    },
    groups: groups([
      "Teams without a DevOps engineer",
      "Moving from another platform",
      "Existing Kubernetes clusters",
    ]),
    cards: {
      "small-team": {
        title: "Run production without a DevOps hire",
        line: "Deploy, monitor, manage permissions, and run backups from one dashboard on your own servers.",
      },
      "coolify-dokploy": {
        title: "Hitting the limits of Coolify or Dokploy",
        line: "Update without downtime, recover from a failed server, and keep server keys out of the dashboard.",
      },
      "existing-cluster": {
        title: "Manage your existing Kubernetes cluster",
        line: "Start with Zeabur Desktop and your kubeconfig. Keep using Helm, Argo CD, and kubectl.",
      },
      security: {
        title: "The dashboard has no master key",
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
        line: "Claude Code or Codex quotes the price first, then creates servers in your cloud account and installs Zeabur OSS after you agree.",
      },
      "high-availability": {
        title: "Keep running when a server fails",
        line: "Run three servers as one cluster. If one crashes or loses network access, its services move to the other two in about 6 minutes.",
      },
      ai: {
        title: "Claude Code already knows Kubernetes",
        line: "Once Claude Code or Codex reaches your server, it can deploy, debug, and change settings in Zeabur OSS.",
      },
    },
  },
}

/** The hub card's colour. */
export const cardTone: Record<UseCasePage, "violet" | "ink" | "paper" | "orange"> = {
  "small-team": "violet",
  "high-availability": "ink",
  "coolify-dokploy": "ink",
  "from-cloud": "paper",
  "from-zeabur": "paper",
  hosts: "ink",
  "existing-cluster": "violet",
  ai: "ink",
  security: "orange",
}
