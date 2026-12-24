import { docsUrl, markdownPath, siteOrigin, type SiteLocale } from "../lib/urls.ts"
import type { UseCasePage } from "../use-cases/list.ts"

// The home page's words, one key per string. All three locales say the same things.

/** A docs page as the Markdown copy an agent reads. */
const docsMarkdown = (locale: SiteLocale, slug: string) =>
  siteOrigin + markdownPath(docsUrl(locale, "zeabur", slug))

/** A screenshot from Zeabur's docs and its text alternative. */
type Shot = { id: string; alt: string }

/** One stop of the use-case section: its text and two screenshots. */
export type Case = {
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
  detail: Shot
}

type IntroCell = Shot & {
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
  stage: { main: Shot; templates: Shot }
  /** Deploy, operate and recover. */
  intro: {
    title: string
    pillars: { name: string; cells: [IntroCell, IntroCell] }[]
  }
  /** A leading `*` marks a feature violet, `!` orange. */
  features: { title: string; rows: [string[], string[], string[]] }
  cases: { title: string; list: Case[] }
  /** Who it is for, by what they run today. */
  who: { title: string }
  more: Case[]
  /** What people ask before they trust it with production. */
  faq: { title: string; items: { q: string; a: string; link: FaqLink }[] }
  compare: {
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
  members: { title: string; lead: string; community: string }
  discord: { link: string }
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
    "Zeabur 開源版把部署、監控、權限和備份放在同一個面板，裝在你自己的伺服器上就能用。適合沒有專職維運的小型技術團隊，也能接上現有的 Kubernetes 叢集，原始碼採 Apache-2.0 授權。",
  hero: {
    title: ["小團隊也能管好\n", "伺服器", "上的服務"],
    lead: "就算沒有專職維運，在自己的主機裝上 Zeabur 開源版，也能用同一個面板部署服務、查問題、分權限和做備份。哪天不想用了，把面板移除，服務還是照常執行。",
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
  },
  intro: {
    title: "部署、維運和復原\n都在同一個面板完成",
    pillars: [
      {
        name: "部署",
        cells: [
          {
            id: "git-github",
            alt: "從 GitHub 部署：用搜尋選儲存庫",
            title: "推上 GitHub 就上線",
            body: "程式碼推上 GitHub 後會自動建置並上線，不用再連進主機拉程式碼和重新啟動服務。",
          },
          {
            id: "domain-cert",
            alt: "網域旁邊寫著憑證狀態",
            title: "網域綁上就有 HTTPS",
            body: "綁好網域後憑證會自動申請並更新，不用自己設 nginx 和 certbot。",
          },
        ],
      },
      {
        name: "維運",
        cells: [
          {
            id: "service-problem",
            alt: "服務概覽寫出 worker 反覆崩潰，附上怎麼處理",
            title: "出錯時不用從日誌找原因",
            body: "服務頁會用一句話寫出哪裡出錯，以及該怎麼處理。",
          },
          {
            id: "members-list",
            alt: "成員清單：每個人的角色、登入方式和上次登入時間",
            title: "每個人只碰得到自己的專案",
            body: "傳一個連結邀請同事用通行密鑰登入，再替每個專案分別選開發者或檢視者。",
          },
        ],
      },
      {
        name: "復原",
        cells: [
          {
            id: "backup-schedule-form",
            alt: "備份排程：每天 03:00 UTC",
            scene: { every: "每天 03:00", keep: "保留 7 天", today: "今天", yesterday: "昨天" },
            title: "資料庫每天備份到 S3",
            body: "設好 S3 之後，PostgreSQL、MySQL 這些資料庫每天都會自動備份，出事時就從備份還原。",
          },
          {
            id: "rollback-review",
            alt: "回滾到 #1 之前，先列出會撤銷哪些變更",
            title: "新版有問題就退回上一版",
            body: "從部署紀錄選一個舊版本，看過會改什麼之後再退回去。",
          },
        ],
      },
    ],
  },
  features: {
    title: "除了部署\n這些功能也都有",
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
        "退回先前版本",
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
      ],
    ],
  },
  cases: {
    title: "部署、查問題和升級\n也能交給 AI 工具",
    list: [
      {
        title: "請 Claude Code 幫你部署和升級",
        body: "給 Claude Code 或 Codex 一把只限單一專案的 API 權杖，它就能幫你部署和查問題。要升級整個叢集時，再給它伺服器的 SSH 登入資訊。它改了什麼，面板上都看得到。",
        link: "用 AI 工具操作叢集",
        slug: "reference/api-tokens",
        page: "ai",
        detail: {
          id: "api-token-create",
          alt: "建立 API 權杖：deploy-shop 在 shop 是開發者，有效 30 天",
        },
      },
      {
        title: "把出錯的原因複製給 AI",
        body: "服務出錯時按「複製診斷」，原因、最近的事件和當掉前的日誌會一起複製，變數的值也會隱藏，貼進 AI 對話就能接著問。",
        link: "看懂狀態與診斷",
        slug: "cluster/diagnosis",
        main: {
          id: "service-problem",
          alt: "worker 反覆崩潰，服務概覽提供日誌、終端機和複製診斷的按鈕",
        },
        detail: {
          id: "home-problems",
          alt: "首頁列出問題，依原因分組",
        },
      },
    ],
  },
  who: { title: "不管服務現在放在哪裡\n都能接過來" },
  more: [
    {
      title: "沒有專職維運的團隊",
      body: "服務已經有客戶在用的話，先從一台主機開始就好。想在主機壞掉時也能自動恢復，再加到三台組成叢集，壞掉那台上的服務約 6 分鐘後會移到另外兩台。",
      link: "小團隊怎麼開始",
      slug: "cluster/nodes",
      page: "small-team",
      main: { id: "cluster-nodes", alt: "叢集的節點清單：每台主機的狀態、記憶體和磁碟用量" },
      detail: {
        id: "backup-list",
        alt: "備份紀錄列出每次備份的狀態、項目數和保留期限",
      },
    },
    {
      title: "從 Coolify 或 Dokploy 搬過來",
      body: "先搬一個服務到新主機試用，原本的面板照常執行。服務在叢集裡是標準的 Kubernetes 物件，日後想換工具也不用再搬一次。",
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
      },
    },
    {
      title: "已經有 Kubernetes 叢集",
      body: "用 Zeabur Desktop 選好 kubeconfig context 就能打開，不用在叢集裡裝任何東西，Helm、Argo CD 和 kubectl 也都照常使用。套用變更前會先列出要改哪幾行 YAML，等整個團隊都要用，再裝 Helm chart 就好。",
      link: "接上現有叢集",
      prompt: `照著 ${docsMarkdown("zh-TW", "install/existing-cluster")} 把 Zeabur 開源版裝進我現在的 Kubernetes 叢集。動手前先告訴我會用哪個 kubeconfig context、會在叢集裡建立或修改什麼，等我同意。`,
      slug: "install/existing-cluster",
      page: "existing-cluster",
      kind: "install",
      main: { id: "existing-namespaces", alt: "既有的 Namespace 出現在專案頁" },
      detail: {
        id: "change-review",
        alt: "儲存 web 的變更：列出 YAML 的前後差異",
      },
    },
    {
      title: "從以前的 Zeabur 搬過來",
      body: "以前的 Zeabur 在 2026 年 12 月 31 日關閉，AI 會先列出你的服務、資料庫和網域，再到新主機上重建並還原資料。",
      link: "搬家指南",
      kind: "migrate",
      prompt: `讀 ${docsMarkdown("zh-TW", "get-started/from-zeabur-com")}，把我在以前的 Zeabur 上的服務搬到我自己伺服器上的 Zeabur 開源版。`,
      slug: "get-started/from-zeabur-com",
      main: { id: "project-services", alt: "shop 專案的服務清單" },
      detail: { id: "template-list", alt: "範本清單" },
    },
  ],
  faq: {
    title: "用在正式環境之前的常見問題",
    items: [
      {
        q: "和以前的 Zeabur 是同一套嗎？",
        a: "是兩個不同的產品。以前的 Zeabur 是託管平台，會在 2026 年 12 月 31 日關閉；Zeabur 開源版裝在你自己的主機上，服務、資料和登入帳號都留在你的叢集裡。",
        link: { text: "從以前的 Zeabur 搬家", page: "from-zeabur" },
      },
      {
        q: "面板會不會變成攻擊入口？",
        a: "面板不存主機的 SSH 金鑰，也沒有能讀寫專案的帳號。每個請求都用登入者自己的權限，由 Kubernetes 決定准不准。",
        link: { text: "預設的安全設定", page: "security" },
      },
      {
        q: "停止維護了怎麼辦？",
        a: "服務是標準的 Kubernetes 物件，不靠面板執行，所以移除 Zeabur 開源版之後，服務、網域和資料都還在原處，用 kubectl 或 Helm 就能接著管理。",
        link: { text: "移除後會留下什麼", slug: "leave/uninstall" },
      },
      {
        q: "要先學會 Kubernetes 嗎？",
        a: "不用，部署、網域、變數和備份都在面板上操作。服務出錯時畫面會寫出原因和處理方式，也能把整段診斷複製給 AI。",
        link: { text: "小團隊的做法", page: "small-team" },
      },
      {
        q: "要多大的主機？",
        a: "只部署映像檔、範本和資料庫的話要 2 GiB 記憶體，要從 Git 建置則要 4 GiB，磁碟都至少要空出 30 GiB。",
        link: { text: "安裝需求", slug: "install/one-command" },
      },
      {
        q: "會傳資料出去嗎？",
        a: "預設會傳版本、每天的使用人數和用過哪些功能，不會傳專案名稱、網域、日誌和機密變數，也可以整個關掉。",
        link: { text: "傳送的完整清單", slug: "reference/telemetry" },
      },
    ],
  },
  compare: {
    title: "面板壞了或拿掉\n網站都還在",
    body: "Zeabur 開源版採 Apache-2.0 授權，不收授權費也不照用量計費，主機直接向你選的主機商租。主機和 Zeabur 開源版什麼時候升級也由你決定，可以照文件自己做，或交給 AI 處理。",
    hosts: "還沒有主機的話，AI 可以幫你在這些主機商開",
    heads: ["做法", "部署設定存在哪裡", "AI 怎麼操作", "不用了的時候"],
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
    title: "把 Zeabur 開源版裝到自己的主機",
    install: "安裝指南",
  },
  copy: { label: "複製", done: "已複製", failed: "無法複製" },
  ai: {
    title: "用 AI 安裝 Zeabur 開源版",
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
    title: "也可以只裝需要的專案",
    lead: "只想讓每個人用自己的帳號登入 kubectl，裝 Zeabur Identity 就好；只想在推程式碼後自動建置，裝 Zeabur Builder 就好。",
    community: "在 GitHub 上追蹤進度、回報問題，或讀部落格上的設計說明。",
  },
  discord: {
    link: "加入 Discord",
  },
}

const zhCN: LandingCopy = {
  title: "Zeabur 开源版：给小型团队的自建部署平台",
  description:
    "Zeabur 开源版把部署、监控、权限和备份放在同一个面板，装在你自己的服务器上就能用。适合没有专职运维的小型技术团队，也能接入现有的 Kubernetes 集群，源代码采用 Apache-2.0 许可。",
  hero: {
    title: ["小团队也能管好\n", "服务器", "上的服务"],
    lead: "就算没有专职运维，在自己的服务器上装 Zeabur 开源版，也能用同一个面板部署服务、排查问题、分配权限和做备份。哪天不想用了，把面板卸载，服务还是照常运行。",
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
  },
  intro: {
    title: "部署、运维和恢复\n都在同一个面板完成",
    pillars: [
      {
        name: "部署",
        cells: [
          {
            id: "git-github",
            alt: "从 GitHub 部署：搜索选择仓库",
            title: "推送到 GitHub 就上线",
            body: "代码推送到 GitHub 后会自动构建并上线，不用再登录服务器拉代码和重启服务。",
          },
          {
            id: "domain-cert",
            alt: "域名旁边显示证书状态",
            title: "绑定域名就有 HTTPS",
            body: "不用配置 nginx 和 certbot，证书会自动申请和续期。",
          },
        ],
      },
      {
        name: "运维",
        cells: [
          {
            id: "service-problem",
            alt: "服务概览提示 worker 反复崩溃，并附上处理办法",
            title: "出错时不用翻日志找原因",
            body: "服务页会用一句话说明哪里出错，以及该怎么处理。",
          },
          {
            id: "members-list",
            alt: "成员列表：每个人的角色、登录方式和上次登录时间",
            title: "每个人只能访问自己的项目",
            body: "发一个链接邀请同事用通行密钥登录，再给每个项目分别选开发者或查看者。",
          },
        ],
      },
      {
        name: "恢复",
        cells: [
          {
            id: "backup-schedule-form",
            alt: "备份计划：每天 03:00 UTC",
            scene: { every: "每天 03:00", keep: "保留 7 天", today: "今天", yesterday: "昨天" },
            title: "数据库每天备份到 S3",
            body: "配置好 S3 之后，PostgreSQL、MySQL 这些数据库每天都会自动备份，出事时就从备份恢复。",
          },
          {
            id: "rollback-review",
            alt: "回滚到 #1 之前，先列出会撤销哪些变更",
            title: "新版有问题就退回上一版",
            body: "从部署记录选一个旧版本，看过会改什么之后再退回去。",
          },
        ],
      },
    ],
  },
  features: {
    title: "除了部署\n这些功能也都有",
    rows: [
      [
        "从 Git 部署",
        "上传文件夹部署",
        "容器镜像",
        "导入 Docker Compose",
        "*使用模板",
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
        "*复制诊断，粘贴到 AI 对话",
      ],
      [
        "多台主机组成集群",
        "!节点离线就通知你",
        "整个集群备份",
        "通行密钥登录",
        "*成员只能看到你授权的项目",
        "会过期的 API 令牌",
        "GitHub 私有仓库",
        "从 Vault、1Password 同步机密变量",
        "CrowdSec",
        "Falco",
        "Trivy",
        "装进现有的 Kubernetes 集群",
      ],
    ],
  },
  cases: {
    title: "部署、排查问题和升级\n也能交给 AI 工具",
    list: [
      {
        title: "让 Claude Code 帮你部署和升级",
        body: "给 Claude Code 或 Codex 一个只限单个项目的 API 令牌，它就能帮你部署和排查问题。要升级整个集群时，再给它服务器的 SSH 登录信息。它改了什么，面板上都能看到。",
        link: "用 AI 工具操作集群",
        slug: "reference/api-tokens",
        page: "ai",
        detail: {
          id: "api-token-create",
          alt: "创建 API 令牌：deploy-shop 在 shop 是开发者，有效期 30 天",
        },
      },
      {
        title: "把出错的原因复制给 AI",
        body: "服务出错时点“复制诊断”，原因、最近的事件和崩溃前的日志会一起复制，变量的值也会隐藏，粘贴到 AI 对话里就能接着问。",
        link: "看懂状态与诊断",
        slug: "cluster/diagnosis",
        main: {
          id: "service-problem",
          alt: "worker 反复崩溃，服务概览提供日志、终端和复制诊断按钮",
        },
        detail: {
          id: "home-problems",
          alt: "首页列出问题，按原因分组",
        },
      },
    ],
  },
  who: { title: "不管服务现在放在哪里\n都能接过来" },
  more: [
    {
      title: "没有专职运维的团队",
      body: "服务已经有客户在用的话，先从一台服务器开始就好。想在服务器坏掉时也能自动恢复，再加到三台组成集群，坏掉那台上的服务约 6 分钟后会迁移到另外两台。",
      link: "小团队怎么开始",
      slug: "cluster/nodes",
      page: "small-team",
      main: { id: "cluster-nodes", alt: "集群的节点列表：每台服务器的状态、内存和磁盘用量" },
      detail: {
        id: "backup-list",
        alt: "备份记录列出每次备份的状态、条目数和保留期限",
      },
    },
    {
      title: "从 Coolify 或 Dokploy 迁过来",
      body: "先迁一个服务到新服务器试用，原来的面板照常运行。服务在集群里是标准的 Kubernetes 对象，以后想换工具也不用再迁一次。",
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
      },
    },
    {
      title: "已经有 Kubernetes 集群",
      body: "用 Zeabur Desktop 选好 kubeconfig context 就能打开，不用在集群里装任何东西，Helm、Argo CD 和 kubectl 也都照常使用。应用变更前会先列出要改哪几行 YAML，等整个团队都要用，再装 Helm chart 就好。",
      link: "接入现有集群",
      prompt: `按照 ${docsMarkdown("zh-CN", "install/existing-cluster")} 把 Zeabur 开源版装进我现在的 Kubernetes 集群。动手前先告诉我会用哪个 kubeconfig context、会在集群里创建或修改什么，等我同意。`,
      slug: "install/existing-cluster",
      page: "existing-cluster",
      kind: "install",
      main: { id: "existing-namespaces", alt: "已有的 Namespace 出现在项目页" },
      detail: {
        id: "change-review",
        alt: "保存 web 的变更：列出 YAML 的前后差异",
      },
    },
    {
      title: "从以前的 Zeabur 迁过来",
      body: "以前的 Zeabur 在 2026 年 12 月 31 日关闭，AI 会先列出你的服务、数据库和域名，再到新服务器上重建并恢复数据。",
      link: "迁移指南",
      kind: "migrate",
      prompt: `读 ${docsMarkdown("zh-CN", "get-started/from-zeabur-com")}，把我在以前的 Zeabur 上的服务迁到我自己服务器上的 Zeabur 开源版。`,
      slug: "get-started/from-zeabur-com",
      main: { id: "project-services", alt: "shop 项目的服务列表" },
      detail: { id: "template-list", alt: "模板列表" },
    },
  ],
  faq: {
    title: "用在生产环境之前的常见问题",
    items: [
      {
        q: "和以前的 Zeabur 是同一套吗？",
        a: "是两个不同的产品。以前的 Zeabur 是托管平台，会在 2026 年 12 月 31 日关闭；Zeabur 开源版装在你自己的服务器上，服务、数据和登录账号都留在你的集群里。",
        link: { text: "从以前的 Zeabur 迁移", page: "from-zeabur" },
      },
      {
        q: "面板会不会变成攻击入口？",
        a: "面板不保存服务器的 SSH 密钥，也没有能读写项目的账号。每个请求都用登录者自己的权限，由 Kubernetes 决定是否允许。",
        link: { text: "默认的安全设置", page: "security" },
      },
      {
        q: "停止维护了怎么办？",
        a: "服务是标准的 Kubernetes 对象，不靠面板运行，所以卸载 Zeabur 开源版之后，服务、域名和数据都还在原处，用 kubectl 或 Helm 就能接着管理。",
        link: { text: "卸载后会留下什么", slug: "leave/uninstall" },
      },
      {
        q: "要先学会 Kubernetes 吗？",
        a: "不用，部署、域名、变量和备份都在面板上操作。服务出错时界面会提示原因和处理办法，也能把整段诊断复制给 AI。",
        link: { text: "小团队的做法", page: "small-team" },
      },
      {
        q: "要多大的服务器？",
        a: "只部署镜像、模板和数据库的话要 2 GiB 内存，要从 Git 构建则要 4 GiB，磁盘都至少要空出 30 GiB。",
        link: { text: "安装要求", slug: "install/one-command" },
      },
      {
        q: "会往外传数据吗？",
        a: "默认会传版本、每天的使用人数和用过哪些功能，不会传项目名称、域名、日志和机密变量，也可以完全关闭。",
        link: { text: "发送的完整清单", slug: "reference/telemetry" },
      },
    ],
  },
  compare: {
    title: "面板坏了或卸载\n网站都还在",
    body: "Zeabur 开源版采用 Apache-2.0 许可，不收许可费也不按用量计费，服务器直接向你选的云服务商租。服务器和 Zeabur 开源版什么时候升级也由你决定，可以按文档自己做，或交给 AI 处理。",
    hosts: "没有服务器？AI 可以帮你在这些服务商创建",
    heads: ["做法", "部署配置存放在", "AI 怎么操作", "不用了的时候"],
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
    title: "把 Zeabur 开源版装到自己的服务器",
    install: "安装指南",
  },
  copy: { label: "复制", done: "已复制", failed: "无法复制" },
  ai: {
    title: "用 AI 安装 Zeabur 开源版",
    line: "AI 会先列出安装计划，等你同意才动手。",
    full: "查看完整指令",
    claude: "在 Claude Code 中打开",
    codex: "在 Codex 中打开",
    install: { label: "用 AI 安装", copy: "复制安装指令" },
    migrate: { label: "用 AI 迁移", copy: "复制迁移指令" },
    hand: { label: "交给 AI", copy: "复制指令" },
  },
  nuphos: "把工作交给 Nuphos 的 Bot 吧",
  members: {
    title: "也可以只装需要的项目",
    lead: "只想让每个人用自己的账号登录 kubectl，装 Zeabur Identity 就行；只想在推送代码后自动构建，装 Zeabur Builder 就行。",
    community: "在 GitHub 上跟进进度、反馈问题，或者读博客上的设计说明。",
  },
  discord: {
    link: "加入 Discord",
  },
}

const en: LandingCopy = {
  title: "Zeabur OSS: self-hosted deployment on your own servers",
  description:
    "Deploy, monitor, set permissions, and back up production on your own servers or existing Kubernetes clusters. Apache-2.0 licensed, with no license fee.",
  hero: {
    title: ["Run production\non ", "servers you own", ""],
    lead: "One open-source dashboard for deploys, monitoring, permissions, and backups, built for teams running production on their own servers or existing Kubernetes clusters.",
    install: "Read the install guide",
    source: "View on GitHub",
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
  },
  intro: {
    title: "Deploy, operate, and recover\nas a team",
    pillars: [
      {
        name: "Deploy",
        cells: [
          {
            id: "git-github",
            alt: "Deploy from GitHub: pick a repository by search",
            title: "Push to GitHub to deploy",
            body: "Push a commit to build and deploy your code, with no SSH or manual restarts.",
          },
          {
            id: "domain-cert",
            alt: "A domain with its certificate status",
            title: "Add a domain, get HTTPS",
            body: "Skip nginx and certbot setup. Zeabur OSS issues and renews certificates for you.",
          },
        ],
      },
      {
        name: "Operate",
        cells: [
          {
            id: "service-problem",
            alt: "The service overview says worker keeps crashing and what to do",
            title: "See why a service failed",
            body: "Each service page explains what went wrong and how to fix it in one sentence.",
          },
          {
            id: "members-list",
            alt: "The member list with each person's role, sign-in methods and last sign-in",
            title: "Scope access by project",
            body: "Invite teammates by link to sign in with a passkey, and assign developer or viewer roles per project.",
          },
        ],
      },
      {
        name: "Recover",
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
            title: "Daily database backups to S3",
            body: "Connect S3 storage to back up PostgreSQL, MySQL, and other databases, and restore whenever something goes wrong.",
          },
          {
            id: "rollback-review",
            alt: "Before the rollback to #1, a list of the changes it undoes",
            title: "Roll back a bad release",
            body: "Pick an earlier release from deploy history and see every change before you apply it.",
          },
        ],
      },
    ],
  },
  features: {
    title: "Everything else\nyou need",
    rows: [
      [
        "Deploy from Git",
        "Upload a folder to deploy",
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
        "Release rollbacks",
        "Health checks",
        "Shared variables",
        "Live logs",
        "Web terminal",
        "Volumes",
        "File backups to S3",
        "*Copy diagnosis for AI chat",
      ],
      [
        "Multi-server clusters",
        "!Offline node alerts",
        "Whole-cluster backups",
        "Passkey sign-in",
        "*Per-project permissions",
        "Expiring API tokens",
        "Private GitHub repositories",
        "Secrets synced from Vault or 1Password",
        "CrowdSec",
        "Falco",
        "Trivy",
        "Install into an existing cluster",
      ],
    ],
  },
  cases: {
    title: "Let AI handle deploys,\ndebugging, and upgrades",
    list: [
      {
        title: "Deploy from Claude Code or Codex",
        body: "Give Claude Code or Codex an API token for one project to deploy and debug, or SSH access to upgrade the whole cluster. Every change shows up in the dashboard.",
        link: "Run a cluster with AI tools",
        slug: "reference/api-tokens",
        page: "ai",
        detail: {
          id: "api-token-create",
          alt: "Create API token: deploy-shop is a developer in shop for 30 days",
        },
      },
      {
        title: "Share redacted failure context with AI",
        body: "Copy diagnosis bundles the cause, recent events, and pre-crash logs with variable values hidden, ready to paste into your AI chat.",
        link: "How statuses and diagnosis work",
        slug: "cluster/diagnosis",
        main: {
          id: "service-problem",
          alt: "The worker service keeps crashing. Its overview offers logs, a terminal and Copy diagnosis",
        },
        detail: {
          id: "home-problems",
          alt: "Problems on Home, grouped by cause",
        },
      },
    ],
  },
  who: { title: "Start from\nwhat you run today" },
  more: [
    {
      title: "Small teams without a DevOps engineer",
      body: "Start on one server, then grow to a three-server cluster: if one server fails, its services move to the other two in about 6 minutes.",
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
      },
    },
    {
      title: "Coming from Coolify or Dokploy",
      body: "Test one service on a new server while your current panel stays online. Because services run as standard Kubernetes objects, switching tools later won't force another migration.",
      prompt: `Move the services this VPS runs with Docker Compose to the new server running Zeabur OSS, following ${docsMarkdown("en", "deploy/compose")}. Move the database data too. Don't stop the old services before we switch. Before you start, list the services you will create and the data you will move, and wait for my OK.`,
      link: "Compare Zeabur OSS, Coolify, and Dokploy",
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
      },
    },
    {
      title: "Already running Kubernetes",
      body: "Open a kubeconfig context in Zeabur Desktop without installing anything in your cluster. Keep using Helm, Argo CD, and kubectl, review the YAML diff before you apply, and install the Helm chart only when your team needs it.",
      link: "Open an existing cluster",
      prompt: `Follow ${docsMarkdown("en", "install/existing-cluster")} to install Zeabur OSS into my Kubernetes cluster. Before you start, tell me which kubeconfig context you will use and what you will create or change in the cluster, and wait for my OK.`,
      slug: "install/existing-cluster",
      page: "existing-cluster",
      kind: "install",
      main: { id: "existing-namespaces", alt: "Existing namespaces shown as projects" },
      detail: {
        id: "change-review",
        alt: "Saving changes to web, with the YAML diff",
      },
    },
    {
      title: "Migrate from the old Zeabur",
      body: "The old Zeabur shuts down on December 31, 2026. AI lists your services, databases and domains, rebuilds them on a new server, and restores the data.",
      link: "Migration guide",
      kind: "migrate",
      prompt: `Read ${docsMarkdown("en", "get-started/from-zeabur-com")} and move my services from the old Zeabur to Zeabur OSS on my own server.`,
      slug: "get-started/from-zeabur-com",
      main: { id: "project-services", alt: "The shop project's services" },
      detail: {
        id: "template-list",
        alt: "Template list",
      },
    },
  ],
  faq: {
    title: "Before you move production",
    items: [
      {
        q: "Is this the same as the old Zeabur?",
        a: "No. The old Zeabur is a hosted platform shutting down on December 31, 2026. Zeabur OSS runs on your own servers, keeping your services, data, and accounts in your cluster.",
        link: { text: "Move off the old Zeabur", page: "from-zeabur" },
      },
      {
        q: "Could the dashboard expose my servers?",
        a: "The dashboard stores no SSH keys and holds no account that can read or write your projects. Every request runs with the signed-in user's own permissions, and Kubernetes decides whether to allow it.",
        link: { text: "Security defaults", page: "security" },
      },
      {
        q: "What if Zeabur OSS stops being maintained?",
        a: "Services run as standard Kubernetes objects and don't depend on the dashboard. If you remove Zeabur OSS, your services, domains, and data stay put, and you can manage them with kubectl or Helm.",
        link: { text: "What stays after removal", slug: "leave/uninstall" },
      },
      {
        q: "Do I have to learn Kubernetes first?",
        a: "No. You handle deploys, domains, variables, and backups in the dashboard. When a service fails, it states the cause and next step, and you can copy the diagnosis into an AI chat.",
        link: { text: "How small teams use it", page: "small-team" },
      },
      {
        q: "How big a server do I need?",
        a: "2 GiB of memory to deploy images, templates, and databases, or 4 GiB to build from Git. Leave at least 30 GiB of free disk space.",
        link: { text: "Install requirements", slug: "install/one-command" },
      },
      {
        q: "Does it send data anywhere?",
        a: "By default, it sends your version, daily active user count, and feature usage. It never sends project names, domains, logs, or secrets, and you can turn it off.",
        link: { text: "Everything it sends", slug: "reference/telemetry" },
      },
    ],
  },
  compare: {
    title: "Your services keep running\neven if the dashboard breaks",
    body: "Zeabur OSS is Apache-2.0 licensed with no license fee or usage billing. You pay your server provider directly and upgrade servers or Zeabur OSS on your own schedule, manually or with AI.",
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
        who: "Zeabur OSS",
        where: "The cluster, editable with other tools",
        ai: "Standard Kubernetes commands, limited to projects you grant access to",
        leave: "Services keep running. Manage them with kubectl, or hand them to AI.",
      },
    ],
    scene: { panel: "Dashboard", database: "Dashboard database" },
  },
  final: {
    title: "Install Zeabur OSS",
    install: "Install guide",
  },
  copy: { label: "Copy", done: "Copied", failed: "Couldn't copy" },
  ai: {
    title: "Install Zeabur OSS with AI",
    line: "AI shows the install plan first and waits for your approval.",
    full: "View full prompt",
    claude: "Open in Claude Code",
    codex: "Open in Codex",
    install: { label: "Install with AI", copy: "Copy install prompt" },
    migrate: { label: "Migrate with AI", copy: "Copy migration prompt" },
    hand: { label: "Set up with AI", copy: "Copy prompt" },
  },
  nuphos: "Hand your to-dos to a little Nuphos bot",
  members: {
    title: "Use only the parts you need",
    lead: "Install Zeabur Identity on its own for per-user kubectl sign-in, or Zeabur Builder alone to build on every push.",
    community: "Follow progress and report issues on GitHub, or read design notes on the blog.",
  },
  discord: {
    link: "Join Discord",
  },
}

export const landingCopy: Record<SiteLocale, LandingCopy> = { en, "zh-TW": zhTW, "zh-CN": zhCN }
