import { docsUrl, markdownPath, siteOrigin, type SiteLocale } from "../lib/urls.ts"
import type { UseCasePage } from "../use-cases/list.ts"

// The home page's words, one key per string. All three locales say the same things.

/** A docs page as the Markdown copy an agent reads. */
const docsMarkdown = (locale: SiteLocale, slug: string) =>
  siteOrigin + markdownPath(docsUrl(locale, "zeabur", slug))

/** A screenshot from Zeabur's docs, its text alternative, and the label beside it. */
type Shot = { id: string; alt: string }

/** One stop of the use-case section: the tab, its text and two screenshots. */
export type Case = {
  tab?: string
  title: string
  body: string
  link: string
  /** The docs page the link opens, unless `page` names a use-case page. */
  slug: string
  page?: UseCasePage
  /** A prompt to copy, shown above the link. */
  prompt?: string
  /** What the prompt does, for the words on its button. */
  kind?: AiKind
  /** Omitted for the AI case, which shows a chat instead. */
  main?: Shot
  detail: Shot & { label: string }
}

type IntroCell = Shot & {
  before: string
  title: string
  body: string
  scene?: { every: string; keep: string; today: string; yesterday: string }
}

/** The page behind an answer: a use case, or a docs page by slug. */
type FaqLink = { text: string } & ({ page: UseCasePage } | { slug: string })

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
  }
  stage: { main: Shot; templates: Shot; tagTemplates: string; tagProject: string }
  /** Deploy, operate and recover; `before` is the chore a cell replaces, struck out. */
  intro: {
    title: string
    body: string
    pillars: { name: string; body: string; cells: [IntroCell, IntroCell] }[]
  }
  /** A leading `*` marks a feature violet, `!` orange. */
  features: { title: string; body: string; rows: [string[], string[], string[]] }
  cases: { label: string; title: string; list: Case[] }
  /** Who it is for, by what they run today. */
  who: { title: string }
  more: Case[]
  /** What people ask before they trust it with production. */
  faq: { title: string; items: { q: string; a: string; link: FaqLink }[] }
  compare: {
    label: string
    title: string
    body: string
    hosts: string
    /** Column headings: approach, where deployments live, how AI works with it, leaving. */
    heads: [string, string, string, string]
    rows: [Row, Row, Row]
    /** Words inside the three pictures; the rest are file and object names. */
    scene: { panel: string; database: string }
  }
  final: { title: string; install: string }
  copy: { label: string; done: string; failed: string }
  /** A prompt behind a button (AiEntry): the hero's heading and line, then the buttons. */
  ai: {
    title: string
    line: string
    full: string
    claude: string
    codex: string
  } & Record<AiKind, { label: string; copy: string }>
  /** The tooltip on the Nuphos tile among the AI tools. */
  nuphos: string
  members: { label: string; title: string; lead: string; community: string }
  discord: { label: string; title: string; body: string; link: string }
}

/** Install and migration prompts name the task on their button; any other prompt is `hand`. */
export type AiKind = "install" | "migrate" | "hand"

type Row = { who: string; where: string; ai: string; leave: string }

/** The heading as one line, for the social image. */
export const heroTitle = (t: LandingCopy) => t.hero.title.join("")

export const hosts = [
  "AWS",
  "GCP",
  "Hetzner",
  "DigitalOcean",
  "Vultr",
  "tencent",
  "alibaba",
  "Linode",
] as const

const hostNames: Record<SiteLocale, Record<string, string>> = {
  "zh-TW": { tencent: "騰訊雲", alibaba: "阿里雲" },
  "zh-CN": { tencent: "腾讯云", alibaba: "阿里云" },
  en: { tencent: "Tencent Cloud", alibaba: "Alibaba Cloud" },
}
export const hostName = (locale: SiteLocale, name: string) => hostNames[locale][name] ?? name

const zhTW: LandingCopy = {
  title: "Zeabur 開源版：給小型團隊的自架部署平台",
  description:
    "Zeabur 開源版把部署、監控、權限和備份放在同一個面板，跑在你自己的伺服器上。給沒有專職維運的小型技術團隊，也能接上現有的 Kubernetes 叢集。原始碼採 Apache-2.0 授權。",
  hero: {
    title: ["小團隊的正式服務，\n跑在", "自己的伺服器", "上。"],
    lead: "Zeabur 開源版把部署、監控、權限和備份放在同一個面板，沒有專職維運，也能管好正式環境。從一台主機開始，或接上現有的 Kubernetes 叢集。不想用了，移除面板，服務照常執行。",
    install: "自己動手安裝",
    source: "GitHub",
    prompt: `照著 ${docsMarkdown("zh-TW", "install/one-command")} 把 Zeabur 開源版裝到我的伺服器上。
如果我還沒有伺服器，先問我預算和想用的主機商，再比較 2 vCPU、4 GiB 記憶體以上的方案。列出方案、地區和月費，等我同意後，再用主機商自己的 CLI 建立伺服器。付款方式我自己在主機商網站設定。
如果伺服器已經裝好 Kubernetes，改照 ${docsMarkdown("zh-TW", "install/existing-cluster")} 安裝。
每次改動伺服器之前，先告訴我要做什麼，等我同意。建立管理員帳號的連結交給我，不要自己開啟。`,
  },
  stage: {
    main: {
      id: "project-services",
      alt: "shop 專案的服務清單，右邊是網域、儲存空間和備份",
    },
    templates: { id: "template-list", alt: "應用程式範本：搜尋 n8n，列出可以直接部署的版本" },
    tagTemplates: "範本：搜尋 n8n，選一個部署",
    tagProject: "專案頁：服務、網域、備份",
  },
  intro: {
    title: "部署、維運、復原，\n在同一個面板做完。",
    body: "原本散落在 SSH、腳本和日誌裡的工作，Zeabur 開源版都整理到面板上，團隊裡的每個人都能接手。",
    pillars: [
      {
        name: "部署",
        body: "從 Git 或映像檔上線，網域和 HTTPS 一起設定好。",
        cells: [
          {
            id: "git-github",
            alt: "從 GitHub 部署：用搜尋選儲存庫",
            before: "SSH 進去 git pull",
            title: "推上 GitHub 就上線",
            body: "不用再 SSH 進主機拉程式碼、重新啟動服務。推上新的提交，自動建置、上線。",
          },
          {
            id: "domain-cert",
            alt: "網域旁邊寫著憑證狀態",
            before: "certbot renew",
            title: "網域綁上就有 HTTPS",
            body: "不用設定 nginx 和 certbot，憑證自動申請、自動更新。",
          },
        ],
      },
      {
        name: "維運",
        body: "出錯時看得到原因，每個人只碰得到自己的專案。",
        cells: [
          {
            id: "service-problem",
            alt: "服務概覽寫出 worker 反覆崩潰，附上怎麼處理",
            before: "翻日誌猜原因",
            title: "出錯時，不用翻日誌",
            body: "服務頁用一句話寫出哪裡出錯、怎麼處理。",
          },
          {
            id: "members-list",
            alt: "成員清單：每個人的角色、登入方式和上次登入時間",
            before: "共用 root 密碼",
            title: "每個人只碰得到自己的專案",
            body: "傳一個連結給同事，用通行密鑰登入。每個專案分別選開發者或檢視者。",
          },
        ],
      },
      {
        name: "復原",
        body: "資料有備份，新版有問題也退得回去。",
        cells: [
          {
            id: "backup-schedule-form",
            alt: "備份排程：每天 03:00 UTC",
            scene: { every: "每天 03:00", keep: "保留 7 天", today: "今天", yesterday: "昨天" },
            before: "自己寫備份腳本",
            title: "資料庫每天備份到 S3",
            body: "設好 S3，PostgreSQL、MySQL 這些資料庫每天自動備份，出事從備份還原。",
          },
          {
            id: "rollback-review",
            alt: "回滾到 #1 之前，先列出會撤銷哪些變更",
            before: "git revert 再部署一次",
            title: "新版有問題，退回上一版",
            body: "從部署紀錄挑一版退回去，套用前先看會改什麼。",
          },
        ],
      },
    ],
  },
  features: {
    title: "部署之外，\n還能做這些事。",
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
    label: "AI 原生",
    title: "部署、查問題、升級，\n也能交給 AI 工具。",
    list: [
      {
        title: "跟 Claude Code 說「幫我部署」。",
        body: "把伺服器的 SSH 登入資訊交給 Claude Code 或 Codex，接著說「幫我部署」「為什麼掛了」「升級到新版」，它就會去做。它改了什麼，面板上都看得到。想讓它只管一個專案，給它一把 API 權杖就好。",
        link: "用 AI 工具操作叢集",
        slug: "reference/api-tokens",
        page: "ai",
        detail: {
          id: "api-token-create",
          alt: "建立 API 權杖：deploy-shop 在 shop 是開發者，有效 30 天",
          label: "只給一個專案，30 天到期",
        },
      },
      {
        title: "按「複製診斷」，把原因貼給 AI。",
        body: "服務出錯時，服務頁會寫出原因。按「複製診斷」，原因會連同最近的事件和當掉前的日誌一起複製，變數的值會隱藏。整段貼進 AI 對話，不用再另外找日誌。",
        link: "看懂狀態與診斷",
        slug: "cluster/diagnosis",
        main: {
          id: "service-problem",
          alt: "worker 反覆崩潰，服務概覽提供日誌、終端機和複製診斷的按鈕",
        },
        detail: {
          id: "home-problems",
          alt: "首頁列出問題，依原因分組",
          label: "同一個原因，合成一組",
        },
      },
    ],
  },
  who: { title: "你現在用什麼，\n都有辦法接過來。" },
  more: [
    {
      title: "團隊小，沒有專職維運。",
      body: "服務已經有客戶在用，先從一台主機開始。要在主機壞掉時繼續服務，再加到三台組成叢集：壞掉那台的服務約 6 分鐘後會移到另外兩台。資料庫每天備份到你選的 S3。",
      link: "小團隊怎麼開始",
      slug: "cluster/nodes",
      page: "small-team",
      main: { id: "cluster-nodes", alt: "叢集的節點清單：每台主機的狀態、記憶體和磁碟用量" },
      detail: {
        id: "backup-list",
        alt: "備份紀錄列出每次備份的狀態、項目數和保留期限",
        label: "整個叢集備份到 S3",
      },
    },
    {
      title: "從 Coolify、Dokploy 搬過來。",
      body: "先搬一個服務到新主機試用，原本的面板照常執行。服務在叢集裡是標準的 Kubernetes 物件，日後換工具也不用再搬一次。",
      prompt: `把這台 VPS 上用 Docker Compose 跑的服務，照著 ${docsMarkdown("zh-TW", "deploy/compose")} 搬到裝了 Zeabur 開源版的新伺服器，資料庫的資料也一起搬。切換之前不要停掉原本的服務。動手前先列出要建立的服務和要搬的資料，等我確認。`,
      link: "三個平台的差別",
      slug: "deploy/compose",
      page: "from-panels",
      kind: "migrate",
      main: {
        id: "compose-services",
        alt: "讀取後的服務清單：db 換成 Zeabur 開源版管理的 PostgreSQL，下方列出和原本不同的地方",
      },
      detail: {
        id: "database-overview",
        alt: "PostgreSQL 資料庫 orders 的概覽與連線資訊",
        label: "資料庫由 Zeabur 開源版管理",
      },
    },
    {
      title: "已經有 Kubernetes 叢集。",
      body: "用 Zeabur Desktop 選一個 kubeconfig context 就能打開，叢集裡不用裝任何東西。Helm、Argo CD 和 kubectl 照樣用，套用前先看會改哪幾行 YAML。要給團隊用，再裝 Helm chart。",
      link: "接上現有叢集",
      prompt: `照著 ${docsMarkdown("zh-TW", "install/existing-cluster")} 把 Zeabur 開源版裝進我現在的 Kubernetes 叢集。動手前先告訴我會用哪個 kubeconfig context、會在叢集裡建立或修改什麼，等我同意。`,
      slug: "install/existing-cluster",
      page: "existing-cluster",
      kind: "install",
      main: { id: "existing-namespaces", alt: "既有的 Namespace 出現在專案頁" },
      detail: {
        id: "change-review",
        alt: "儲存 web 的變更：列出 YAML 的前後差異",
        label: "套用前，先看 YAML 差異",
      },
    },
    {
      tab: "以前的 Zeabur 年底關閉",
      title: "從以前的 Zeabur 搬過來。",
      body: "以前的 Zeabur 在 2026 年 12 月 31 日關閉。AI 會先列出你的服務、資料庫和網域，再到新主機上重建，並還原資料。",
      link: "搬家指南",
      kind: "migrate",
      prompt: `讀 ${docsMarkdown("zh-TW", "get-started/from-zeabur-com")}，把我在以前的 Zeabur 上的服務搬到我自己伺服器上的 Zeabur 開源版。`,
      slug: "get-started/from-zeabur-com",
      main: { id: "project-services", alt: "shop 專案的服務清單" },
      detail: { id: "template-list", alt: "範本清單", label: "常用的範本都有對照" },
    },
  ],
  faq: {
    title: "用在正式環境之前",
    items: [
      {
        q: "和以前的 Zeabur 是同一套嗎？",
        a: "是兩個不同的產品。以前的 Zeabur 是託管平台，在 2026 年 12 月 31 日關閉。Zeabur 開源版裝在你自己的主機上，服務、資料和登入帳號都留在你的叢集裡。",
        link: { text: "從以前的 Zeabur 搬家", page: "from-zeabur" },
      },
      {
        q: "面板會不會變成攻擊入口？",
        a: "面板不存主機的 SSH 金鑰，也沒有能讀寫專案的帳號。每個請求都用登入者自己的權限，由 Kubernetes 決定准不准。",
        link: { text: "預設的安全設定", page: "security" },
      },
      {
        q: "停止維護了怎麼辦？",
        a: "服務是標準的 Kubernetes 物件，不靠面板執行。移除 Zeabur 開源版之後，服務、網域和資料都留在原處，用 kubectl 或 Helm 就能接著管理。",
        link: { text: "移除後會留下什麼", slug: "leave/uninstall" },
      },
      {
        q: "要先學會 Kubernetes 嗎？",
        a: "部署、網域、變數和備份都在面板上操作。服務出錯時，畫面會寫出原因和怎麼處理，也能把整段診斷複製給 AI。",
        link: { text: "小團隊的做法", page: "small-team" },
      },
      {
        q: "要多大的主機？",
        a: "部署映像檔、範本和資料庫，要 2 GiB 記憶體；從 Git 建置，要 4 GiB。磁碟至少空出 30 GiB。",
        link: { text: "安裝需求", slug: "install/one-command" },
      },
      {
        q: "會傳資料出去嗎？",
        a: "預設會傳版本、每天的使用人數，以及用過哪些功能。專案名稱、網域、日誌和機密變數都不會傳，也可以整個關掉。",
        link: { text: "傳送的完整清單", slug: "reference/telemetry" },
      },
    ],
  },
  compare: {
    label: "錢和控制權",
    title: "面板壞了或拿掉，\n網站都還在。",
    body: "Zeabur 開源版採 Apache-2.0 授權，不收授權費，也不照用量計費。主機向你選的主機商租，帳單直接從主機商來。資料庫可以排程每天備份到 S3；主機和 Zeabur 開源版什麼時候升級由你決定，照文件自己做，或叫 AI 照文件做。不想用了，移除面板，服務照常執行。",
    hosts: "沒有主機？AI 可以幫你在這些主機商開",
    heads: ["做法", "部署設定存在", "AI 怎麼操作", "不用了的時候"],
    rows: [
      {
        who: "一般的自架面板",
        where: "面板的資料庫",
        ai: "透過面板的 API",
        leave: "設定在面板的資料庫裡，要另外搬出來。",
      },
      {
        who: "直接讓 AI 改主機",
        where: "各台主機的設定檔",
        ai: "用 SSH，什麼都能改",
        leave: "改過哪些地方，要登入主機一台一台查。",
      },
      {
        who: "Zeabur 開源版",
        where: "叢集裡，換個工具也能改",
        ai: "用 Kubernetes 標準指令，只能改你授權的專案",
        leave: "移除後服務照常執行，用 kubectl 或交給 AI 繼續管理。",
      },
    ],
    scene: { panel: "面板", database: "面板的資料庫" },
  },
  final: {
    title: "安裝 Zeabur。",
    install: "安裝指南",
  },
  copy: { label: "複製", done: "已複製", failed: "無法複製" },
  ai: {
    title: "用 AI 安裝 Zeabur",
    line: "AI 先列出安裝計畫，你同意後才動手。",
    full: "查看完整指令",
    claude: "在 Claude Code 開啟",
    codex: "在 Codex 開啟",
    install: { label: "用 AI 安裝", copy: "複製安裝指令" },
    migrate: { label: "用 AI 搬家", copy: "複製搬家指令" },
    hand: { label: "交給 AI", copy: "複製指令" },
  },
  nuphos: "把工作交給 Nuphos 的 Bot 吧",
  members: {
    label: "專案",
    title: "Zeabur 的所有開源專案",
    lead: "不一定要整套裝。只想讓每個人用自己的帳號登入 kubectl，裝 Zeabur Identity 就好；只想推程式碼就建置，裝 Zeabur Builder 就好。",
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
  title: "Zeabur 开源版：给小型团队的自建部署平台",
  description:
    "Zeabur 开源版把部署、监控、权限和备份放在同一个面板，运行在你自己的服务器上。给没有专职运维的小型技术团队，也能接入现有的 Kubernetes 集群。源代码采用 Apache-2.0 许可。",
  hero: {
    title: ["小团队的生产服务，\n跑在", "自己的服务器", "上。"],
    lead: "Zeabur 开源版把部署、监控、权限和备份放在同一个面板，没有专职运维，也能管好生产环境。从一台服务器开始，或接入现有的 Kubernetes 集群。不想用了，卸载面板，服务照常运行。",
    install: "自己动手安装",
    source: "GitHub",
    prompt: `按照 ${docsMarkdown("zh-CN", "install/one-command")} 把 Zeabur 开源版装到我的服务器上。
如果我还没有服务器，先问我预算和想用的云服务商，再比较 2 vCPU、4 GiB 内存以上的方案。列出方案、地域和月费，等我同意后，再用服务商自己的 CLI 创建服务器。付款方式我自己在服务商网站设置。
如果服务器上已经在运行 Kubernetes，改按 ${docsMarkdown("zh-CN", "install/existing-cluster")} 安装。
每次改动服务器之前，先告诉我要做什么，等我同意。创建管理员账号的链接交给我，不要自己打开。`,
  },
  stage: {
    main: { id: "project-services", alt: "shop 项目的服务列表，右侧是域名、存储和备份" },
    templates: { id: "template-list", alt: "应用模板：搜索 n8n，列出可以直接部署的版本" },
    tagTemplates: "模板：搜索 n8n，选一个部署",
    tagProject: "项目页：服务、域名、备份",
  },
  intro: {
    title: "部署、运维、恢复，\n在同一个面板做完。",
    body: "原来散落在 SSH、脚本和日志里的工作，Zeabur 开源版都整理到面板上，团队里的每个人都能接手。",
    pillars: [
      {
        name: "部署",
        body: "从 Git 或镜像上线，域名和 HTTPS 一起设置好。",
        cells: [
          {
            id: "git-github",
            alt: "从 GitHub 部署：搜索选择仓库",
            before: "SSH 进去 git pull",
            title: "推上 GitHub 就上线",
            body: "不用再 SSH 进服务器拉代码、重启服务。推送新的提交，自动构建、上线。",
          },
          {
            id: "domain-cert",
            alt: "域名旁边显示证书状态",
            before: "certbot renew",
            title: "域名绑上就有 HTTPS",
            body: "不用配置 nginx 和 certbot，证书自动申请、自动续期。",
          },
        ],
      },
      {
        name: "运维",
        body: "出错时看得到原因，每个人只能访问自己的项目。",
        cells: [
          {
            id: "service-problem",
            alt: "服务概览写出 worker 反复崩溃，并附上怎么处理",
            before: "翻日志猜原因",
            title: "出错时，不用翻日志",
            body: "服务页用一句话写出哪里出错、怎么处理。",
          },
          {
            id: "members-list",
            alt: "成员列表：每个人的角色、登录方式和上次登录时间",
            before: "共用 root 密码",
            title: "每个人只能访问自己的项目",
            body: "发一个链接给同事，用通行密钥登录。每个项目分别选开发者或查看者。",
          },
        ],
      },
      {
        name: "恢复",
        body: "数据有备份，新版有问题也退得回去。",
        cells: [
          {
            id: "backup-schedule-form",
            alt: "备份计划：每天 03:00 UTC",
            scene: { every: "每天 03:00", keep: "保留 7 天", today: "今天", yesterday: "昨天" },
            before: "自己写备份脚本",
            title: "数据库每天备份到 S3",
            body: "配好 S3，PostgreSQL、MySQL 这些数据库每天自动备份，出事从备份恢复。",
          },
          {
            id: "rollback-review",
            alt: "回滚到 #1 之前，先列出会撤销哪些变更",
            before: "git revert 再部署一次",
            title: "新版有问题，回到上一版",
            body: "从部署记录挑一版回滚，应用前先看会改什么。",
          },
        ],
      },
    ],
  },
  features: {
    title: "部署之外，\n还能做这些事。",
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
    label: "AI 原生",
    title: "部署、排障、升级，\n也可以交给 AI 工具。",
    list: [
      {
        title: "跟 Claude Code 说“帮我部署”。",
        body: "把服务器的 SSH 登录信息交给 Claude Code 或 Codex，然后说“帮我部署”“为什么挂了”“升级到新版”，它就会去做。它改了什么，面板上都看得到。想让它只管一个项目，给它一个 API 令牌就行。",
        link: "用 AI 工具操作集群",
        slug: "reference/api-tokens",
        page: "ai",
        detail: {
          id: "api-token-create",
          alt: "创建 API 令牌：deploy-shop 在 shop 是开发者，有效期 30 天",
          label: "只给一个项目，30 天到期",
        },
      },
      {
        title: "点击“复制诊断”，把报错原因粘贴给 AI。",
        body: "服务出错时，服务页会写出原因。点“复制诊断”，原因会连同最近的事件和崩溃前的日志一起复制，变量的值会隐藏。整段贴进 AI 对话，不用再另外找日志。",
        link: "看懂状态与诊断",
        slug: "cluster/diagnosis",
        main: {
          id: "service-problem",
          alt: "worker 反复崩溃，服务概览提供日志、终端和复制诊断按钮",
        },
        detail: {
          id: "home-problems",
          alt: "首页列出问题，按原因分组",
          label: "同一个原因，合成一组",
        },
      },
    ],
  },
  who: { title: "你现在用什么，\n都有办法接过来。" },
  more: [
    {
      title: "团队小，没有专职运维。",
      body: "服务已经有客户在用，先从一台服务器开始。要在服务器坏掉时继续服务，再加到三台组成集群：坏掉那台的服务约 6 分钟后会迁移到另外两台。数据库每天备份到你选的 S3。",
      link: "小团队怎么开始",
      slug: "cluster/nodes",
      page: "small-team",
      main: { id: "cluster-nodes", alt: "集群的节点列表：每台服务器的状态、内存和磁盘用量" },
      detail: {
        id: "backup-list",
        alt: "备份记录列出每次备份的状态、条目数和保留期限",
        label: "整个集群备份到 S3",
      },
    },
    {
      title: "从 Coolify、Dokploy 迁过来。",
      body: "先迁一个服务到新服务器试用，原来的面板照常运行。服务在集群里是标准的 Kubernetes 对象，以后换工具也不用再迁一次。",
      prompt: `把这台 VPS 上用 Docker Compose 运行的服务，按照 ${docsMarkdown("zh-CN", "deploy/compose")} 迁到装了 Zeabur 开源版的新服务器，数据库的数据也一起迁。切换之前不要停掉原来的服务。动手前先列出要创建的服务和要迁的数据，等我确认。`,
      link: "三个平台的区别",
      slug: "deploy/compose",
      page: "from-panels",
      kind: "migrate",
      main: {
        id: "compose-services",
        alt: "读取后的服务列表：db 换成 Zeabur 开源版管理的 PostgreSQL，下方列出与原服务的差异",
      },
      detail: {
        id: "database-overview",
        alt: "PostgreSQL 数据库 orders 的概览和连接信息",
        label: "数据库由 Zeabur 开源版管理",
      },
    },
    {
      title: "已经有 Kubernetes 集群。",
      body: "用 Zeabur Desktop 选一个 kubeconfig context 就能打开，集群里不用装任何东西。Helm、Argo CD 和 kubectl 照样用，应用前先看会改哪几行 YAML。要给团队用，再装 Helm chart。",
      link: "接入现有集群",
      prompt: `按照 ${docsMarkdown("zh-CN", "install/existing-cluster")} 把 Zeabur 开源版装进我现在的 Kubernetes 集群。动手前先告诉我会用哪个 kubeconfig context、会在集群里创建或修改什么，等我同意。`,
      slug: "install/existing-cluster",
      page: "existing-cluster",
      kind: "install",
      main: { id: "existing-namespaces", alt: "已有的 Namespace 出现在项目页" },
      detail: {
        id: "change-review",
        alt: "保存 web 的变更：列出 YAML 的前后差异",
        label: "应用前，先看 YAML 差异",
      },
    },
    {
      tab: "以前的 Zeabur 年底关闭",
      title: "从以前的 Zeabur 迁过来。",
      body: "以前的 Zeabur 在 2026 年 12 月 31 日关闭。AI 会先列出你的服务、数据库和域名，再到新服务器上重建，并恢复数据。",
      link: "迁移指南",
      kind: "migrate",
      prompt: `读 ${docsMarkdown("zh-CN", "get-started/from-zeabur-com")}，把我在以前的 Zeabur 上的服务迁到我自己服务器上的 Zeabur 开源版。`,
      slug: "get-started/from-zeabur-com",
      main: { id: "project-services", alt: "shop 项目的服务列表" },
      detail: { id: "template-list", alt: "模板列表", label: "常用的模板都有对照" },
    },
  ],
  faq: {
    title: "用在生产环境之前",
    items: [
      {
        q: "和以前的 Zeabur 是同一套吗？",
        a: "是两个不同的产品。以前的 Zeabur 是托管平台，在 2026 年 12 月 31 日关闭。Zeabur 开源版装在你自己的服务器上，服务、数据和登录账号都留在你的集群里。",
        link: { text: "从以前的 Zeabur 迁移", page: "from-zeabur" },
      },
      {
        q: "面板会不会变成攻击入口？",
        a: "面板不保存服务器的 SSH 密钥，也没有能读写项目的账号。每个请求都用登录者自己的权限，由 Kubernetes 决定是否允许。",
        link: { text: "默认的安全设置", page: "security" },
      },
      {
        q: "停止维护了怎么办？",
        a: "服务是标准的 Kubernetes 对象，不靠面板运行。卸载 Zeabur 开源版之后，服务、域名和数据都留在原处，用 kubectl 或 Helm 就能接着管理。",
        link: { text: "卸载后会留下什么", slug: "leave/uninstall" },
      },
      {
        q: "要先学会 Kubernetes 吗？",
        a: "部署、域名、变量和备份都在面板上操作。服务出错时，界面会写出原因和处理办法，也能把整段诊断复制给 AI。",
        link: { text: "小团队的做法", page: "small-team" },
      },
      {
        q: "要多大的服务器？",
        a: "部署镜像、模板和数据库，要 2 GiB 内存；从 Git 构建，要 4 GiB。磁盘至少空出 30 GiB。",
        link: { text: "安装要求", slug: "install/one-command" },
      },
      {
        q: "会往外传数据吗？",
        a: "默认会传版本、每天的使用人数，以及用过哪些功能。项目名称、域名、日志和机密变量都不会传，也可以完全关闭。",
        link: { text: "发送的完整清单", slug: "reference/telemetry" },
      },
    ],
  },
  compare: {
    label: "钱和控制权",
    title: "面板出故障或卸载，\n网站都不受影响。",
    body: "Zeabur 开源版采用 Apache-2.0 许可，不收许可费，也不按用量计费。服务器向你选的云服务商租，账单直接来自服务商。数据库可以定时每天备份到 S3；服务器和 Zeabur 开源版什么时候升级由你决定，按文档自己做，或让 AI 按文档做。不想用了，移除面板，服务照常运行。",
    hosts: "没有服务器？AI 可以帮你在这些服务商创建",
    heads: ["做法", "部署配置存在", "AI 怎么操作", "不用了的时候"],
    rows: [
      {
        who: "常见的自建面板",
        where: "面板的数据库",
        ai: "通过面板的 API",
        leave: "配置在面板的数据库里，要另外迁出来。",
      },
      {
        who: "直接让 AI 改主机",
        where: "各台主机的配置文件",
        ai: "用 SSH，什么都能改",
        leave: "改过哪些地方，要登录主机一台一台查。",
      },
      {
        who: "Zeabur 开源版",
        where: "集群里，换个工具也能改",
        ai: "用 Kubernetes 标准命令，只能改你授权的项目",
        leave: "移除后服务照常运行，用 kubectl 或交给 AI 继续管理。",
      },
    ],
    scene: { panel: "面板", database: "面板的数据库" },
  },
  final: {
    title: "安装 Zeabur。",
    install: "安装指南",
  },
  copy: { label: "复制", done: "已复制", failed: "无法复制" },
  ai: {
    title: "用 AI 安装 Zeabur",
    line: "AI 先列出安装计划，你同意后才动手。",
    full: "查看完整指令",
    claude: "在 Claude Code 中打开",
    codex: "在 Codex 中打开",
    install: { label: "用 AI 安装", copy: "复制安装指令" },
    migrate: { label: "用 AI 迁移", copy: "复制迁移指令" },
    hand: { label: "交给 AI", copy: "复制指令" },
  },
  nuphos: "把工作交给 Nuphos 的 Bot 吧",
  members: {
    label: "项目",
    title: "Zeabur 的全部开源项目",
    lead: "不一定要整套装。只想让每个人用自己的账号登录 kubectl，装 Zeabur Identity 就行；只想推代码就构建，装 Zeabur Builder 就行。",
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
  title: "Zeabur OSS: self-hosted deployment for small teams",
  description:
    "Zeabur OSS puts deployment, monitoring, permissions, and backups in one dashboard on your own servers. For small technical teams without a dedicated DevOps engineer, and for Kubernetes clusters you already run. Apache-2.0 licensed.",
  hero: {
    title: ["Run your team's production\non ", "servers you own", "."],
    lead: "Zeabur OSS puts deployment, monitoring, permissions, and backups in one dashboard, so a team without a DevOps engineer can run production well. Start with one server, or open the Kubernetes cluster you already have. If you stop using it, remove the dashboard and your services keep running.",
    install: "Install it yourself",
    source: "GitHub",
    prompt: `Follow ${docsMarkdown("en", "install/one-command")} to install Zeabur Open Source on my server.
If I don't have a server yet, ask me for my budget and preferred provider, then compare plans with at least 2 vCPUs and 4 GiB of memory. List the plan, region and monthly price, and wait for my OK before you create it with the provider's own CLI. I set up payment on the provider's site myself.
If the server already runs Kubernetes, follow ${docsMarkdown("en", "install/existing-cluster")} instead.
Before each change to the server, tell me what you will do and wait for my OK. Give me the link for setting up the admin account; don't open it yourself.`,
  },
  stage: {
    main: {
      id: "project-services",
      alt: "The shop project's services. Domains, storage and backups are on the right",
    },
    templates: {
      id: "template-list",
      alt: "App templates: a search for n8n lists versions ready to deploy",
    },
    tagTemplates: "Templates: search n8n and deploy one",
    tagProject: "Project page: services, domains, backups",
  },
  intro: {
    title: "Deploy, operate, and recover\nin one dashboard.",
    body: "Zeabur OSS takes the work out of SSH sessions, scripts, and log files and puts it where anyone on the team can pick it up.",
    pillars: [
      {
        name: "Deploy",
        body: "Go live from Git or an image, with the domain and HTTPS set up along the way.",
        cells: [
          {
            id: "git-github",
            alt: "Deploy from GitHub: pick a repository by search",
            before: "ssh in, git pull",
            title: "Push to GitHub and it's live",
            body: "No more SSH-ing in to pull code and restart. Push a commit and it builds and goes live.",
          },
          {
            id: "domain-cert",
            alt: "A domain with its certificate status",
            before: "certbot renew",
            title: "Add a domain, get HTTPS",
            body: "No nginx or certbot to set up. Certificates are issued and renewed for you.",
          },
        ],
      },
      {
        name: "Operate",
        body: "See why something failed, and give each person only their own projects.",
        cells: [
          {
            id: "service-problem",
            alt: "The service overview says worker keeps crashing and what to do",
            before: "Guessing from the logs",
            title: "Errors, without digging through logs",
            body: "The service page says what went wrong and how to fix it in one sentence.",
          },
          {
            id: "members-list",
            alt: "The member list with each person's role, sign-in methods and last sign-in",
            before: "Sharing the root password",
            title: "Each person gets only their projects",
            body: "Send a teammate a link and they sign in with a passkey. Make them a developer or a viewer per project.",
          },
        ],
      },
      {
        name: "Recover",
        body: "Keep backups of your data, and go back when a release is bad.",
        cells: [
          {
            id: "backup-schedule-form",
            alt: "Backup schedule: every day at 03:00 UTC",
            scene: {
              every: "Every day 03:00",
              keep: "Kept 7 days",
              today: "Today",
              yesterday: "Yesterday",
            },
            before: "Writing backup scripts",
            title: "Daily database backups to S3",
            body: "Connect S3 storage, and databases such as PostgreSQL and MySQL back up every day. Restore from a backup when something goes wrong.",
          },
          {
            id: "rollback-review",
            alt: "Before the rollback to #1, a list of the changes it undoes",
            before: "git revert, deploy again",
            title: "Bad release? Go back",
            body: "Pick an earlier release from the deploy history and see what changes before you apply it.",
          },
        ],
      },
    ],
  },
  features: {
    title: "What else you can do\nbesides deploying.",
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
    label: "AI-native",
    title: "Hand deploys, debugging, and upgrades\nto your AI tools.",
    list: [
      {
        title: "Tell Claude Code “deploy this.”",
        body: 'Give Claude Code or Codex the SSH login for your server, then say "deploy this", "why is it down?" or "upgrade to the new version". It does the work, and every change shows up in the dashboard. To keep it to one project, give it an API token instead.',
        link: "Run a cluster with AI tools",
        slug: "reference/api-tokens",
        page: "ai",
        detail: {
          id: "api-token-create",
          alt: "Create API token: deploy-shop is a developer in shop for 30 days",
          label: "One project, expires in 30 days",
        },
      },
      {
        title: "Copy the diagnosis into your AI chat.",
        body: "When a service fails, its page states the cause. Copy diagnosis copies the cause together with recent events and the log from before the crash, with variable values hidden. Paste it all into your AI chat; you don't need to find the logs separately.",
        link: "Statuses and diagnosis",
        slug: "cluster/diagnosis",
        main: {
          id: "service-problem",
          alt: "The worker service keeps crashing. Its overview offers logs, a terminal and Copy diagnosis",
        },
        detail: {
          id: "home-problems",
          alt: "Problems on Home, grouped by cause",
          label: "One cause, one group",
        },
      },
    ],
  },
  who: { title: "Start from\nwhat you run today." },
  more: [
    {
      title: "A small team without a DevOps engineer.",
      body: "Customers already use your service, so start with one server. To keep serving when a server fails, grow to a cluster of three: services on the failed one move to the other two after about 6 minutes. Databases back up every day to the S3 storage you choose.",
      link: "How small teams start",
      slug: "cluster/nodes",
      page: "small-team",
      main: {
        id: "cluster-nodes",
        alt: "The cluster's nodes: each server's status, memory and disk use",
      },
      detail: {
        id: "backup-list",
        alt: "Backup history with each backup's status, item count and retention date",
        label: "The whole cluster, backed up to S3",
      },
    },
    {
      title: "Coming from Coolify or Dokploy.",
      body: "Try one service on a new server while your current panel keeps running. In the cluster, services are standard Kubernetes objects, so changing tools later doesn't mean another migration.",
      prompt: `Move the services this VPS runs with Docker Compose to the new server running Zeabur OSS, following ${docsMarkdown("en", "deploy/compose")}. Move the database data too. Don't stop the old services before we switch. Before you start, list the services you will create and the data you will move, and wait for my OK.`,
      link: "How the three differ",
      slug: "deploy/compose",
      page: "from-panels",
      kind: "migrate",
      main: {
        id: "compose-services",
        alt: "Service list after reading the files: db becomes a PostgreSQL database Zeabur OSS manages, with the differences listed below",
      },
      detail: {
        id: "database-overview",
        alt: "Overview and connection details for the orders PostgreSQL database",
        label: "Zeabur OSS runs the database",
      },
    },
    {
      title: "Already running Kubernetes.",
      body: "Pick a kubeconfig context in Zeabur Desktop and open it; nothing gets installed in the cluster. Keep using Helm, Argo CD, and kubectl, and see which lines of YAML change before you apply. Install the Helm chart when your team needs it.",
      link: "Open an existing cluster",
      prompt: `Follow ${docsMarkdown("en", "install/existing-cluster")} to install Zeabur OSS into my Kubernetes cluster. Before you start, tell me which kubeconfig context you will use and what you will create or change in the cluster, and wait for my OK.`,
      slug: "install/existing-cluster",
      page: "existing-cluster",
      kind: "install",
      main: { id: "existing-namespaces", alt: "Existing namespaces shown as projects" },
      detail: {
        id: "change-review",
        alt: "Saving changes to web, with the YAML diff",
        label: "The YAML diff before you apply",
      },
    },
    {
      tab: "The old Zeabur shuts down this year",
      title: "Move over from the old Zeabur.",
      body: "The old Zeabur shuts down on December 31, 2026. AI lists your services, databases and domains, rebuilds them on a new server, and restores the data.",
      link: "Migration guide",
      kind: "migrate",
      prompt: `Read ${docsMarkdown("en", "get-started/from-zeabur-com")} and move my services from the old Zeabur to Zeabur OSS on my own server.`,
      slug: "get-started/from-zeabur-com",
      main: { id: "project-services", alt: "The shop project's services" },
      detail: {
        id: "template-list",
        alt: "Template list",
        label: "Common templates have a match",
      },
    },
  ],
  faq: {
    title: "Before you run production on it",
    items: [
      {
        q: "Is this the same as the old Zeabur?",
        a: "They are two different products. The old Zeabur is a hosted platform that shuts down on December 31, 2026. Zeabur OSS runs on your own servers, and your services, data, and accounts stay in your cluster.",
        link: { text: "Move off the old Zeabur", page: "from-zeabur" },
      },
      {
        q: "Does the dashboard become a way in for attackers?",
        a: "The dashboard stores no SSH keys for your servers and has no account that can read or write your projects. Every request uses the signed-in person's own permissions, and Kubernetes decides whether to allow it.",
        link: { text: "Security defaults", page: "security" },
      },
      {
        q: "What if it stops being maintained?",
        a: "Your services are standard Kubernetes objects and don't need the dashboard to run. After you remove Zeabur OSS, services, domains, and data stay where they are, and you manage them with kubectl or Helm.",
        link: { text: "What stays after removal", slug: "leave/uninstall" },
      },
      {
        q: "Do I have to learn Kubernetes first?",
        a: "You deploy, add domains, set variables, and make backups in the dashboard. When a service fails, it states the cause and what to do, and you can copy the full diagnosis into an AI chat.",
        link: { text: "How small teams use it", page: "small-team" },
      },
      {
        q: "How big a server do I need?",
        a: "2 GiB of memory to deploy images, templates, and databases, or 4 GiB to build from Git. Leave at least 30 GiB of disk free.",
        link: { text: "Install requirements", slug: "install/one-command" },
      },
      {
        q: "Does it send data anywhere?",
        a: "By default it sends the version, the number of people using it each day, and which features were used. It never sends project names, domains, logs, or secrets, and you can turn it off.",
        link: { text: "Everything it sends", slug: "reference/telemetry" },
      },
    ],
  },
  compare: {
    label: "Money and control",
    title: "Your sites keep running\nif the dashboard breaks or you remove it.",
    body: "Zeabur Open Source is Apache-2.0 licensed: no license fee and no usage billing. You rent servers from the provider you choose, and the bill comes from them. Databases can back up to S3 on a daily schedule. You decide when to upgrade the servers and Zeabur OSS: follow the docs yourself, or have AI follow them. To stop using it, remove the dashboard; your services keep running.",
    hosts: "No server yet? AI can create one on any of these",
    heads: ["Approach", "Deployments live in", "How AI changes it", "When you leave"],
    rows: [
      {
        who: "A typical self-hosted panel",
        where: "The panel's database",
        ai: "Through the panel's API",
        leave: "Settings stay in the panel's database. Move them out yourself.",
      },
      {
        who: "AI editing servers directly",
        where: "Config files on each server",
        ai: "Full access over SSH",
        leave: "Sign in to each server to see what changed.",
      },
      {
        who: "Zeabur Open Source",
        where: "In the cluster, editable with other tools",
        ai: "Standard Kubernetes commands, only in projects you grant",
        leave: "Services keep running. Manage them with kubectl, or hand them to AI.",
      },
    ],
    scene: { panel: "Dashboard", database: "Dashboard database" },
  },
  final: {
    title: "Install Zeabur.",
    install: "Install guide",
  },
  copy: { label: "Copy", done: "Copied", failed: "Couldn't copy" },
  ai: {
    title: "Install Zeabur with AI",
    line: "AI lists an install plan first and starts once you approve it.",
    full: "View full prompt",
    claude: "Open in Claude Code",
    codex: "Open in Codex",
    install: { label: "Install with AI", copy: "Copy install prompt" },
    migrate: { label: "Move with AI", copy: "Copy migration prompt" },
    hand: { label: "Hand it to AI", copy: "Copy prompt" },
  },
  nuphos: "Hand your to-dos to a little Nuphos bot",
  members: {
    label: "Projects",
    title: "Every Zeabur open-source project",
    lead: "You don't need all of them. To have everyone sign in to kubectl with their own account, install Zeabur Identity alone. To build on every push, install Zeabur Builder alone.",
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
