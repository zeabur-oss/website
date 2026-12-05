import { docsUrl, markdownPath, siteOrigin, type SiteLocale } from "../lib/urls.ts"

// The home page's words, one key per string. All three locales say the same things.

/** A docs page as the Markdown copy an agent reads. */
const docsMarkdown = (locale: SiteLocale, slug: string) =>
  siteOrigin + markdownPath(docsUrl(locale, "zeabur", slug))

/** A screenshot from Zeabur's docs, its text alternative, and the label beside it. */
type Shot = { id: string; alt: string }

/** One stop of the use-case section: the tab, its text and two screenshots. */
type Case = {
  tab: string
  title: string
  body: string
  link: string
  /** The docs page the link opens. */
  slug: string
  main: Shot
  detail: Shot & { label: string }
}

export type LandingCopy = {
  title: string
  description: string
  hero: {
    /** The heading in three parts; the middle one is set in violet. */
    title: [string, string, string]
    lead: string
    install: string
    source: string
    prompt: string
    promptNote: string
    hosts: { label: string }
  }
  stage: { main: Shot; templates: Shot; tagTemplates: string; tagProject: string }
  /** A leading `*` marks a feature violet, `!` orange. */
  features: { title: string; body: string; rows: [string[], string[], string[]] }
  cases: { label: string; title: string; list: Case[] }
  compare: {
    label: string
    title: string
    /** Column headings: approach, where deployments live, how AI works with it, leaving. */
    heads: [string, string, string, string]
    rows: [Row, Row, Row]
    art: Art
    /** Words inside the three pictures; the rest are file and object names. */
    scene: { panel: string; database: string }
  }
  final: { title: string; install: string }
  copy: { label: string; done: string; failed: string }
  members: { label: string; title: string; lead: string; community: string }
  discord: { label: string; title: string; body: string; link: string }
}

type Row = { who: string; where: string; ai: string; leave: string }

/** The compare section's picture: an agent changes the cluster, the dashboard reads the same objects. */
interface Art {
  agent: string
  ask: string
  reply: string
  done: string
  cluster: string
  read: string
  project: string
  replicas: string
  running: string
}

/** The heading as one line, for the social image. */
export const heroTitle = (t: LandingCopy) => t.hero.title.join("")

export const hosts = [
  "Hetzner",
  "DigitalOcean",
  "Vultr",
  "tencent",
  "alibaba",
  "Linode",
  "AWS",
] as const

const hostNames: Record<SiteLocale, Record<string, string>> = {
  "zh-TW": { tencent: "騰訊雲", alibaba: "阿里雲" },
  "zh-CN": { tencent: "腾讯云", alibaba: "阿里云" },
  en: { tencent: "Tencent Cloud", alibaba: "Alibaba Cloud" },
}
export const hostName = (locale: SiteLocale, name: string) => hostNames[locale][name] ?? name

const zhTW: LandingCopy = {
  title: "Zeabur 開源版",
  description:
    "一樣用 Git、Docker Compose 或範本部署，一樣有網域、資料庫和備份，裝在你自己的主機上。原始碼採 Apache-2.0 授權。",
  hero: {
    title: ["以前的 Zeabur，\n現在裝在", "你的主機", "上。"],
    lead: "一樣用 Git、Docker Compose 或範本部署，一樣有網域、資料庫和備份。部署設定存在你自己的 Kubernetes 叢集，在面板改或用 kubectl 改都可以。原始碼公開，只要付主機的錢。",
    install: "安裝指南",
    source: "GitHub",
    prompt: `照著 ${docsMarkdown("zh-TW", "install/one-command")} 把 Zeabur 開源版裝到我的伺服器上。
如果我還沒有伺服器，先問我預算和想用的主機商，再比較方案。列出方案、地區和月費，等我同意後，再用主機商自己的 CLI 建立伺服器。付款方式我自己在主機商網站設定。
如果伺服器已經裝好 Kubernetes，改照 ${docsMarkdown("zh-TW", "install/existing-cluster")} 安裝。
每次改動伺服器之前，先告訴我要做什麼，等我同意。建立管理員帳號的連結交給我，不要自己開啟。`,
    promptNote:
      "複製後貼到 Claude Code 或 Codex。如果還沒有主機，會先列出方案、地區和月費，你同意後才建立。",
    hosts: {
      label: "沒有主機？AI 可以幫你在這些主機商開",
    },
  },
  stage: {
    main: {
      id: "project-services",
      alt: "shop 專案的服務清單，右邊是網域、儲存空間、資料庫和備份",
    },
    templates: { id: "template-list", alt: "應用程式範本：搜尋 n8n，列出可以直接部署的版本" },
    tagTemplates: "範本：搜尋 n8n，選一個部署",
    tagProject: "專案頁：網域、資料庫、備份",
  },
  features: {
    title: "一個面板，\n從部署管到備份。",
    body: "資料庫支援 PostgreSQL、MySQL、MariaDB、MongoDB 和 Dragonfly。每項功能都有文件。",
    rows: [
      [
        "從 Git 部署",
        "上傳資料夾部署",
        "容器映像檔",
        "匯入 Docker Compose",
        "*套用範本",
        "PostgreSQL",
        "MySQL",
        "MariaDB",
        "MongoDB",
        "Dragonfly（相容 Redis）",
        "S3 物件儲存",
        "排程工作",
        "映像檔自動更新",
      ],
      [
        "自訂網域與 HTTPS",
        "網域訪客密碼",
        "限制進出 IP",
        "維護頁面",
        "回滾到先前版本",
        "健康檢查",
        "共用環境變數",
        "即時日誌",
        "網頁終端機",
        "磁碟區",
        "檔案備份到 S3",
        "*複製診斷，貼進 AI 對話",
      ],
      [
        "多台主機組成叢集",
        "!節點離線就通知你",
        "整個叢集備份",
        "通行密鑰登入",
        "*成員只看得到你授權的專案",
        "會過期的 API 權杖",
        "GitHub 私有儲存庫",
        "從 Vault、1Password 同步機密變數",
        "CrowdSec",
        "Falco",
        "Trivy",
        "裝進既有的 Kubernetes 叢集",
        "移除面板，服務照常執行",
      ],
    ],
  },
  cases: {
    label: "使用情境",
    title: "你是哪一種？",
    list: [
      {
        tab: "用過以前的 Zeabur",
        title: "從以前的 Zeabur\n搬到自己的主機。",
        body: "一樣用面板部署服務、設定網域、建立資料庫和備份。搬家指南一步步帶你準備主機、安裝，再搬服務和資料。可以交給 Claude Code 或 Codex 照著做。",
        link: "搬家指南",
        slug: "get-started/from-zeabur-com",
        main: { id: "project-services", alt: "shop 專案的服務清單" },
        detail: { id: "template-list", alt: "範本清單", label: "從範本部署" },
      },
      {
        tab: "想自己挑主機商",
        title: "主機商自己選，\n確認後才開主機。",
        body: "Hetzner、DigitalOcean、Vultr、騰訊雲、阿里雲，也可以用 Linode 或 AWS。照著安裝提示詞，AI 會先列出方案、地區和月費，等你點頭才用主機商的 CLI 開主機。付款由你在主機商網站完成。",
        link: "安裝指南",
        slug: "install/one-command",
        main: { id: "cluster-nodes", alt: "叢集的節點清單" },
        detail: { id: "notify-channel-add", alt: "新增通知管道", label: "節點離線就通知你" },
      },
      {
        tab: "已經有 Kubernetes",
        title: "用 Helm chart\n裝進現有叢集。",
        body: "服務不用搬。裝好之後，原本的 Namespace 直接出現在專案頁。成員用通行密鑰登入，只看得到你授權的專案。",
        link: "裝進既有叢集",
        slug: "install/existing-cluster",
        main: { id: "existing-namespaces", alt: "既有的 Namespace 出現在專案頁" },
        detail: {
          id: "members-invite-review",
          alt: "邀請成員前的確認",
          label: "成員只看得到你授權的專案",
        },
      },
      {
        tab: "每天用 AI",
        title: "AI 工具\n直接用 kubectl。",
        body: "部署設定就是一般的 Kubernetes 資源，不用另外串 Zeabur 的 API。只授權一個專案給 AI，它就只能動那個專案。出問題時按「複製診斷」，貼進對話就好。",
        link: "API 權杖",
        slug: "reference/api-tokens",
        main: { id: "terminal-connected", alt: "服務的網頁終端機" },
        detail: {
          id: "diagnosis",
          alt: "worker 反覆崩潰的診斷，右下有複製診斷按鈕",
          label: "複製診斷，貼進 AI 對話",
        },
      },
      {
        tab: "在意安全",
        title: "零信任架構，\n每個請求都驗證。",
        body: "面板自己沒有任何 Kubernetes 權限，每個請求都帶著登入者的權杖，交給 Kubernetes 檢查。一鍵安裝的 K3s、RKE2 和 KubeSolo 依 CIS 基準強化，新專案預設不能存取主機。",
        link: "安全設計",
        slug: "reference/security",
        main: {
          id: "members-invite-review",
          alt: "邀請成員前的確認：erin 只拿到檢視 shop 的 RoleBinding",
        },
        detail: {
          id: "members-list",
          alt: "成員清單：每個人的角色和登入方式",
          label: "每個人只有自己的權限",
        },
      },
    ],
  },
  compare: {
    label: "和其他做法的差別",
    title: "AI 用得了，\n想走也走得了。",
    heads: ["做法", "部署設定存在", "AI 怎麼操作", "不用了的時候"],
    rows: [
      {
        who: "Coolify、Dokploy",
        where: "面板自己的資料庫",
        ai: "透過面板的 API",
        leave: "設定在面板的資料庫裡，要另外搬出來。",
      },
      {
        who: "直接讓 AI 改主機",
        where: "散在主機上的設定檔",
        ai: "用 SSH，什麼都能改",
        leave: "改過哪些地方，要登入主機一台一台查。",
      },
      {
        who: "Zeabur 開源版",
        where: "你叢集裡的 Kubernetes 資源",
        ai: "用 kubectl，只能改你授權的專案",
        leave: "移除後服務照常執行，改用 kubectl 或 Helm 管理。",
      },
    ],
    scene: { panel: "面板", database: "面板的資料庫" },
    art: {
      agent: "Server Manager",
      ask: "把 web 調成 2 個副本",
      reply: "好，用 kubectl 改：",
      done: "改好了，2 個都在執行。",
      cluster: "你的叢集",
      read: "同一份資源",
      project: "專案 blog",
      replicas: "2 個副本",
      running: "執行中",
    },
  },
  final: {
    title: "複製提示詞，\n開始安裝。",
    install: "安裝指南",
  },
  copy: { label: "複製", done: "已複製", failed: "無法複製" },
  members: {
    label: "專案",
    title: "Zeabur 的所有開源專案",
    lead: "可以整套一起用，也可以只拿其中一個，放進你現有的叢集。",
    community: "在 GitHub 上追蹤進度、回報問題，或讀部落格上的設計說明。",
  },
  discord: {
    label: "社群",
    title: "加入 Zeabur 的 Discord",
    body: "安裝或使用時卡住了，可以在這裡發問；想要什麼功能，也可以直接提出來。",
    link: "加入 Discord",
  },
}

const zhCN: LandingCopy = {
  title: "Zeabur 开源版",
  description:
    "一样用 Git、Docker Compose 或模板部署，一样有域名、数据库和备份，装在你自己的主机上。源代码采用 Apache-2.0 许可。",
  hero: {
    title: ["以前的 Zeabur，\n现在装在", "你的主机", "上。"],
    lead: "一样用 Git、Docker Compose 或模板部署，一样有域名、数据库和备份。部署配置存在你自己的 Kubernetes 集群里，在面板上改或用 kubectl 改都可以。源代码公开，只要付主机的钱。",
    install: "安装指南",
    source: "GitHub",
    prompt: `按照 ${docsMarkdown("zh-CN", "install/one-command")} 把 Zeabur 开源版装到我的服务器上。
如果我还没有服务器，先问我预算和想用的云服务商，再比较方案。列出方案、地域和月费，等我同意后，再用服务商自己的 CLI 创建服务器。付款方式我自己在服务商网站设置。
如果服务器上已经在运行 Kubernetes，改按 ${docsMarkdown("zh-CN", "install/existing-cluster")} 安装。
每次改动服务器之前，先告诉我要做什么，等我同意。创建管理员账号的链接交给我，不要自己打开。`,
    promptNote:
      "复制后粘贴到 Claude Code 或 Codex。如果还没有主机，会先列出方案、地域和月费，你同意后才创建。",
    hosts: {
      label: "没有主机？AI 可以帮你在这些服务商创建",
    },
  },
  stage: {
    main: { id: "project-services", alt: "shop 项目的服务列表，右侧是域名、存储、数据库和备份" },
    templates: { id: "template-list", alt: "应用模板：搜索 n8n，列出可以直接部署的版本" },
    tagTemplates: "模板：搜索 n8n，选一个部署",
    tagProject: "项目页：域名、数据库、备份",
  },
  features: {
    title: "一个面板，\n从部署管到备份。",
    body: "数据库支持 PostgreSQL、MySQL、MariaDB、MongoDB 和 Dragonfly。每项功能都有文档。",
    rows: [
      [
        "从 Git 部署",
        "上传文件夹部署",
        "容器镜像",
        "导入 Docker Compose",
        "*套用模板",
        "PostgreSQL",
        "MySQL",
        "MariaDB",
        "MongoDB",
        "Dragonfly（兼容 Redis）",
        "S3 对象存储",
        "定时任务",
        "镜像自动更新",
      ],
      [
        "自定义域名与 HTTPS",
        "域名访问密码",
        "限制进出 IP",
        "维护页面",
        "回滚到之前的版本",
        "健康检查",
        "共享环境变量",
        "实时日志",
        "网页终端",
        "卷",
        "文件备份到 S3",
        "*复制诊断，贴进 AI 对话",
      ],
      [
        "多台主机组成集群",
        "!节点离线就通知你",
        "整个集群备份",
        "通行密钥登录",
        "*成员只看得到你授权的项目",
        "会过期的 API 令牌",
        "GitHub 私有仓库",
        "从 Vault、1Password 同步机密变量",
        "CrowdSec",
        "Falco",
        "Trivy",
        "装进现有的 Kubernetes 集群",
        "移除面板，服务照常运行",
      ],
    ],
  },
  cases: {
    label: "使用场景",
    title: "你是哪一种？",
    list: [
      {
        tab: "用过以前的 Zeabur",
        title: "从以前的 Zeabur\n搬到自己的主机。",
        body: "一样用面板部署服务、设置域名、创建数据库和备份。迁移指南一步步带你准备主机、安装，再迁移服务和数据。可以交给 Claude Code 或 Codex 照着做。",
        link: "迁移指南",
        slug: "get-started/from-zeabur-com",
        main: { id: "project-services", alt: "shop 项目的服务列表" },
        detail: { id: "template-list", alt: "模板列表", label: "从模板部署" },
      },
      {
        tab: "想自己选服务商",
        title: "云服务商自己选，\n确认后才创建主机。",
        body: "Hetzner、DigitalOcean、Vultr、腾讯云、阿里云，也可以用 Linode 或 AWS。按照安装提示词，AI 会先列出方案、地域和月费，等你点头才用服务商的 CLI 创建主机。付款由你在服务商网站完成。",
        link: "安装指南",
        slug: "install/one-command",
        main: { id: "cluster-nodes", alt: "集群的节点列表" },
        detail: { id: "notify-channel-add", alt: "添加通知渠道", label: "节点离线就通知你" },
      },
      {
        tab: "已经有 Kubernetes",
        title: "用 Helm chart\n装进现有集群。",
        body: "服务不用迁移。装好之后，原来的 Namespace 直接出现在项目页。成员用通行密钥登录，只看得到你授权的项目。",
        link: "装进现有集群",
        slug: "install/existing-cluster",
        main: { id: "existing-namespaces", alt: "现有的 Namespace 出现在项目页" },
        detail: {
          id: "members-invite-review",
          alt: "邀请成员前的确认",
          label: "成员只看得到你授权的项目",
        },
      },
      {
        tab: "每天用 AI",
        title: "AI 工具\n直接用 kubectl。",
        body: "部署配置就是普通的 Kubernetes 资源，不用另外对接 Zeabur 的 API。只授权一个项目给 AI，它就只能改那个项目。出问题时点“复制诊断”，贴进对话就行。",
        link: "API 令牌",
        slug: "reference/api-tokens",
        main: { id: "terminal-connected", alt: "服务的网页终端" },
        detail: {
          id: "diagnosis",
          alt: "worker 反复崩溃的诊断，右下角有复制诊断按钮",
          label: "复制诊断，贴进 AI 对话",
        },
      },
      {
        tab: "在意安全",
        title: "零信任架构，\n每个请求都验证。",
        body: "面板自己没有任何 Kubernetes 权限，每个请求都带着登录者的令牌，交给 Kubernetes 检查。一键安装的 K3s、RKE2 和 KubeSolo 按 CIS 基准加固，新项目默认不能访问主机。",
        link: "安全设计",
        slug: "reference/security",
        main: {
          id: "members-invite-review",
          alt: "邀请成员前的确认：erin 只获得查看 shop 的 RoleBinding",
        },
        detail: {
          id: "members-list",
          alt: "成员列表：每个人的角色和登录方式",
          label: "每个人只有自己的权限",
        },
      },
    ],
  },
  compare: {
    label: "和其他做法的区别",
    title: "AI 用得了，\n想走也走得了。",
    heads: ["做法", "部署配置存在", "AI 怎么操作", "不用了的时候"],
    rows: [
      {
        who: "Coolify、Dokploy",
        where: "面板自己的数据库",
        ai: "通过面板的 API",
        leave: "配置在面板的数据库里，要另外迁出来。",
      },
      {
        who: "直接让 AI 改主机",
        where: "散落在主机上的配置文件",
        ai: "用 SSH，什么都能改",
        leave: "改过哪些地方，要登录主机一台一台查。",
      },
      {
        who: "Zeabur 开源版",
        where: "你集群里的 Kubernetes 资源",
        ai: "用 kubectl，只能改你授权的项目",
        leave: "移除后服务照常运行，改用 kubectl 或 Helm 管理。",
      },
    ],
    scene: { panel: "面板", database: "面板的数据库" },
    art: {
      agent: "Server Manager",
      ask: "把 web 扩到 2 个副本",
      reply: "好，用 kubectl 改：",
      done: "改好了，2 个都在运行。",
      cluster: "你的集群",
      read: "同一份资源",
      project: "项目 blog",
      replicas: "2 个副本",
      running: "运行中",
    },
  },
  final: {
    title: "复制提示词，\n开始安装。",
    install: "安装指南",
  },
  copy: { label: "复制", done: "已复制", failed: "无法复制" },
  members: {
    label: "项目",
    title: "Zeabur 的全部开源项目",
    lead: "可以整套一起用，也可以只拿其中一个，放进你现有的集群。",
    community: "在 GitHub 上跟进进度、反馈问题，或者读博客上的设计说明。",
  },
  discord: {
    label: "社区",
    title: "加入 Zeabur 的 Discord",
    body: "安装或使用时卡住了，可以在这里提问；想要什么功能，也可以直接提出来。",
    link: "加入 Discord",
  },
}

const en: LandingCopy = {
  title: "Zeabur Open Source",
  description:
    "Deploy from Git, Docker Compose or a template, with domains, databases and backups, on servers you own. Apache-2.0 licensed.",
  hero: {
    title: ["The Zeabur you know,\nnow on ", "your own servers", "."],
    lead: "Deploy from Git, Docker Compose or a template, with domains, databases and backups as before. Your deployments live in your own Kubernetes cluster, so you can change them in the dashboard or with kubectl. The source is open, and you pay only for the servers.",
    install: "Install guide",
    source: "GitHub",
    prompt: `Follow ${docsMarkdown("en", "install/one-command")} to install Zeabur Open Source on my server.
If I don't have a server yet, ask me for my budget and preferred provider, then compare plans. List the plan, region and monthly price, and wait for my OK before you create it with the provider's own CLI. I set up payment on the provider's site myself.
If the server already runs Kubernetes, follow ${docsMarkdown("en", "install/existing-cluster")} instead.
Before each change to the server, tell me what you will do and wait for my OK. Give me the link for setting up the admin account; don't open it yourself.`,
    promptNote:
      "Paste it into Claude Code or Codex. If you don't have a server, the agent lists plans, regions and monthly prices first, and creates one only after you agree.",
    hosts: {
      label: "No server yet? AI can create one on any of these",
    },
  },
  stage: {
    main: {
      id: "project-services",
      alt: "The services of the shop project, with domains, storage, databases and backups on the right",
    },
    templates: {
      id: "template-list",
      alt: "App templates: a search for n8n lists versions ready to deploy",
    },
    tagTemplates: "Templates: search n8n and deploy one",
    tagProject: "Project page: domains, databases, backups",
  },
  features: {
    title: "One dashboard,\nfrom deploys to backups.",
    body: "Databases: PostgreSQL, MySQL, MariaDB, MongoDB and Dragonfly. Every feature has docs.",
    rows: [
      [
        "Deploy from Git",
        "Deploy an uploaded folder",
        "Container images",
        "Import Docker Compose",
        "*Deploy a template",
        "PostgreSQL",
        "MySQL",
        "MariaDB",
        "MongoDB",
        "Dragonfly (Redis-compatible)",
        "S3 object storage",
        "Scheduled jobs",
        "Image auto-updates",
      ],
      [
        "Custom domains with HTTPS",
        "Domain passwords",
        "Inbound and outbound IP limits",
        "Maintenance pages",
        "Roll back to an earlier version",
        "Health checks",
        "Shared variables",
        "Live logs",
        "Web terminal",
        "Volumes",
        "File backups to S3",
        "*Paste a diagnosis into your AI chat",
      ],
      [
        "Clusters of several servers",
        "!Alerts when a node goes offline",
        "Whole-cluster backups",
        "Passkey sign-in",
        "*Members see only the projects you grant them",
        "Expiring API tokens",
        "Private GitHub repositories",
        "Secrets synced from Vault or 1Password",
        "CrowdSec",
        "Falco",
        "Trivy",
        "Install into an existing cluster",
        "Remove the dashboard, services keep running",
      ],
    ],
  },
  cases: {
    label: "Use cases",
    title: "Start from where you are.",
    list: [
      {
        tab: "You used Zeabur",
        title: "Move from Zeabur\nto your own servers.",
        body: "Deploy services, set up domains, and create databases and backups from the dashboard, as before. The migration guide walks you through each step: prepare a server, install, then move services and data. Claude Code or Codex can follow it for you.",
        link: "Migration guide",
        slug: "get-started/from-zeabur-com",
        main: { id: "project-services", alt: "The services of the shop project" },
        detail: { id: "template-list", alt: "The template list", label: "Deploy from a template" },
      },
      {
        tab: "You pick the provider",
        title: "Pick a provider.\nNo server until you agree.",
        body: "Hetzner, DigitalOcean, Vultr, Tencent Cloud, Alibaba Cloud, Linode or AWS. The install prompt lists the plan, region and monthly price first, and creates the server with the provider's CLI only after you agree. You pay on the provider's site.",
        link: "Install guide",
        slug: "install/one-command",
        main: { id: "cluster-nodes", alt: "The nodes of a cluster" },
        detail: {
          id: "notify-channel-add",
          alt: "Adding a notification channel",
          label: "Alerts when a node is down",
        },
      },
      {
        tab: "You run Kubernetes",
        title: "Install into your cluster\nwith a Helm chart.",
        body: "Nothing moves. After the install, your existing namespaces appear on the projects page. Members sign in with passkeys and see only the projects you grant them.",
        link: "Install into an existing cluster",
        slug: "install/existing-cluster",
        main: { id: "existing-namespaces", alt: "Existing namespaces on the projects page" },
        detail: {
          id: "members-invite-review",
          alt: "Reviewing a member invitation",
          label: "Members see only their projects",
        },
      },
      {
        tab: "You work with AI",
        title: "AI tools use\nkubectl directly.",
        body: "Deployments are standard Kubernetes resources, so there is no separate Zeabur API to connect. Grant the tool one project, and it can change only that project. When something breaks, press Copy diagnosis and paste it into the chat.",
        link: "API tokens",
        slug: "reference/api-tokens",
        main: { id: "terminal-connected", alt: "A service's web terminal" },
        detail: {
          id: "diagnosis",
          alt: "The diagnosis of a crash-looping worker, with the Copy diagnosis button",
          label: "Copy the diagnosis for AI",
        },
      },
      {
        tab: "You care about security",
        title: "Zero trust:\nevery request is checked.",
        body: "The dashboard has no Kubernetes permissions of its own. Each request carries the signed-in user's token, and Kubernetes checks it. One-command installs harden K3s, RKE2 and KubeSolo to the CIS benchmark, and new projects can't reach the host by default.",
        link: "Security design",
        slug: "reference/security",
        main: {
          id: "members-invite-review",
          alt: "Reviewing an invitation: erin gets one RoleBinding to view shop",
        },
        detail: {
          id: "members-list",
          alt: "Members: each person's role and sign-in methods",
          label: "Access per person",
        },
      },
    ],
  },
  compare: {
    label: "How it differs",
    title: "AI can use it.\nYou can leave it.",
    heads: ["Approach", "Deployments live in", "How AI changes it", "When you leave"],
    rows: [
      {
        who: "Coolify, Dokploy",
        where: "The panel's own database",
        ai: "Through the panel's API",
        leave: "Settings stay in the panel's database. Move them out yourself.",
      },
      {
        who: "AI editing servers directly",
        where: "Config files across servers",
        ai: "Over SSH, with access to everything",
        leave: "Sign in to each server to see what changed.",
      },
      {
        who: "Zeabur Open Source",
        where: "Kubernetes resources in your cluster",
        ai: "With kubectl, only in projects you grant",
        leave: "Services keep running. Manage them with kubectl or Helm.",
      },
    ],
    scene: { panel: "Dashboard", database: "Dashboard database" },
    art: {
      agent: "Server Manager",
      ask: "Scale web to 2 replicas",
      reply: "Sure, with kubectl:",
      done: "Done. Both are running.",
      cluster: "Your cluster",
      read: "Same objects",
      project: "Project blog",
      replicas: "2 replicas",
      running: "Running",
    },
  },
  final: {
    title: "Copy the prompt\nand start installing.",
    install: "Install guide",
  },
  copy: { label: "Copy", done: "Copied", failed: "Couldn't copy" },
  members: {
    label: "Projects",
    title: "Every Zeabur open-source project",
    lead: "Use them together, or pick one and add it to the cluster you already have.",
    community: "Follow the work and report issues on GitHub, or read the design notes on the blog.",
  },
  discord: {
    label: "Community",
    title: "Join Zeabur on Discord",
    body: "Ask there when you get stuck installing or using it, or suggest a feature you want.",
    link: "Join Discord",
  },
}

export const landingCopy: Record<SiteLocale, LandingCopy> = { en, "zh-TW": zhTW, "zh-CN": zhCN }
