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
  /** What a deployment platform does; `before` is the chore it replaces, struck out. */
  intro: {
    title: string
    body: string
    cells: (Shot & {
      before: string
      title: string
      body: string
      scene?: { every: string; keep: string; today: string; yesterday: string }
    })[]
  }
  /** A leading `*` marks a feature violet, `!` orange. */
  features: { title: string; body: string; rows: [string[], string[], string[]] }
  cases: { label: string; title: string; list: Case[] }
  /** The cases after the comparison. */
  more: Case[]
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
  title: "Zeabur 開源版",
  description:
    "點幾下就上線，跑在你自己的伺服器上。Zeabur 開源版是開源的部署平台：推上程式碼或挑一個範本就上線，網域、HTTPS、資料庫和備份都在同一個面板上。之後的事也能交給 Claude Code 或 Codex。只付伺服器的錢，原始碼採 Apache-2.0 授權。",
  hero: {
    title: ["點幾下就上線，\n跑在", "你自己的伺服器", "上。"],
    lead: "Zeabur 開源版是開源的部署平台。推上程式碼，或從範本挑一個 n8n，它就變成一個有網址的服務。之後的部署、查問題、升級，也能交給 Claude Code 或 Codex。你只付伺服器的錢。",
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
      alt: "shop 專案的服務清單，右邊是網域、儲存空間、資料庫和備份",
    },
    templates: { id: "template-list", alt: "應用程式範本：搜尋 n8n，列出可以直接部署的版本" },
    tagTemplates: "範本：搜尋 n8n，選一個部署",
    tagProject: "專案頁：網域、資料庫、備份",
  },
  intro: {
    title: "在自己的伺服器上\n部署、加網域、備份資料庫。",
    body: "SSH 進去更新、設定 HTTPS、寫備份腳本、翻日誌找原因，自己架站的這些雜事，Zeabur 開源版都在你的伺服器上替你做。",
    cells: [
      {
        id: "git-github",
        alt: "從 GitHub 部署：用搜尋選儲存庫",
        before: "SSH 進去 git pull",
        title: "推上 GitHub 就上線",
        body: "不用再 SSH 進主機拉程式碼、重啟服務。推上新的提交，自動建置、上線。",
      },
      {
        id: "template-list",
        alt: "範本清單：搜尋 n8n，列出每個範本需要的 CPU 和記憶體",
        before: "自己寫 docker-compose.yml",
        title: "n8n 挑了就能用",
        body: "範本寫好設定和需要的資源，不用自己研究 Docker Compose。",
      },
      {
        id: "domain-cert",
        alt: "網域旁邊寫著憑證狀態",
        before: "certbot renew",
        title: "網域綁上就有 HTTPS",
        body: "不用設定 nginx 和 certbot，憑證自動申請、自動更新。",
      },
      {
        id: "backup-schedule-form",
        alt: "備份排程：每天 03:00 UTC",
        scene: { every: "每天 03:00", keep: "保留 7 天", today: "今天", yesterday: "昨天" },
        before: "自己寫備份腳本",
        title: "資料庫每天備份到 S3",
        body: "設好 S3，PostgreSQL、MySQL 這些資料庫每天自動備份，出事從備份還原。",
      },
      {
        id: "service-problem",
        alt: "服務概覽寫出 worker 反覆崩潰，附上怎麼處理",
        before: "翻日誌猜原因",
        title: "出錯時，不用翻日誌",
        body: "服務頁用一句話寫出哪裡出錯、怎麼處理。",
      },
      {
        id: "rollback-review",
        alt: "回滾到 #2 之前，先列出會撤銷哪些變更",
        before: "git revert 再部署一次",
        title: "新版有問題，退回上一版",
        body: "從部署紀錄挑一版退回去，套用前先看會改什麼。",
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
        body: "服務頁寫出的原因，按「複製診斷」就能整段貼給 AI，它從這裡接手修。同一個原因弄壞好幾個服務，首頁會合成一組，一起交給它。它改了什麼，面板上也看得到。",
        link: "看懂狀態與診斷",
        slug: "cluster/diagnosis",
        main: {
          id: "service-problem",
          alt: "服務概覽的出了什麼問題：worker 反覆崩潰，附怎麼處理和開啟日誌、終端機按鈕",
        },
        detail: {
          id: "home-problems",
          alt: "首頁的需要你處理，依原因分組",
          label: "同一個原因，合成一組",
        },
      },
      {
        title: "加到三台主機，壞一台服務也不停。",
        body: "一台主機就能開始；之後加到三台組成叢集，一台壞了，網站、API 這類服務換到另外兩台繼續跑。資料庫有自己的備份，整個叢集也能用 Velero 備份到 S3。",
        link: "三台主機，壞一台網站也不停",
        slug: "cluster/nodes",
        page: "high-availability",
        main: { id: "cluster-nodes", alt: "叢集的節點清單：每台主機的狀態、記憶體和磁碟用量" },
        detail: {
          id: "backup-list",
          alt: "備份紀錄列出每次備份的狀態、項目數和保留期限",
          label: "整個叢集備份到 S3",
        },
      },
    ],
  },
  more: [
    {
      tab: "以前的 Zeabur 年底關閉",
      title: "從以前的 Zeabur 搬過來。",
      body: "以前的 Zeabur 在 2026 年 12 月 31 日關閉。把搬家指南交給 Claude Code 或 Codex：它會列出你的服務、變數、資料庫和網域，在新主機上重建，連資料庫和磁碟的資料一起還原，再用臨時網址測過。等你同意才切換，網域的 DNS 由你自己到網域商改。舊的服務會留到你刪除，或以前的 Zeabur 方案到期為止。",
      link: "搬家指南",
      kind: "migrate",
      prompt: `讀 ${docsMarkdown("zh-TW", "get-started/from-zeabur-com")}，把我在以前的 Zeabur 上的服務搬到我自己伺服器上的 Zeabur 開源版。`,
      slug: "get-started/from-zeabur-com",
      main: { id: "project-services", alt: "shop 專案的服務清單" },
      detail: { id: "template-list", alt: "範本清單", label: "常用的範本都有對照" },
    },
    {
      title: "從 VPS 上的 Docker Compose 搬過來。",
      body: "交給 Claude Code 或 Codex，它會照文件把 Docker Compose 的服務和資料庫搬到一台新伺服器，動手前先列出要建立的服務和要搬的資料，等你確認。原本的 VPS 照常跑，確認沒問題再切換。搬完之後，繼續用你習慣的 AI 管理。",
      prompt: `把這台 VPS 上用 Docker Compose 跑的服務，照著 ${docsMarkdown("zh-TW", "deploy/compose")} 搬到裝了 Zeabur 開源版的新伺服器，資料庫的資料也一起搬。切換之前不要停掉原本的服務。動手前先列出要建立的服務和要搬的資料，等我確認。`,
      link: "想自己搬：匯入 Docker Compose",
      slug: "deploy/compose",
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
      title: "用 Helm chart 裝進現有叢集。",
      body: "部署設定就是叢集裡的一般 Kubernetes 資源，面板沒有自己的資料庫。已經有叢集，用一個 Helm chart 裝進去，原本的 Namespace 會直接出現在專案頁。成員用自己的帳號登入，權限照 Kubernetes 的 RBAC。",
      link: "裝進既有叢集",
      prompt: `照著 ${docsMarkdown("zh-TW", "install/existing-cluster")} 把 Zeabur 開源版裝進我現在的 Kubernetes 叢集。動手前先告訴我會用哪個 kubeconfig context、會在叢集裡建立或修改什麼，等我同意。`,
      slug: "install/existing-cluster",
      kind: "install",
      main: { id: "existing-namespaces", alt: "既有的 Namespace 出現在專案頁" },
      detail: {
        id: "members-invite-review",
        alt: "邀請成員前的確認",
        label: "每個人只拿到給他的專案",
      },
    },
  ],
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
    title: "貼給 Claude Code 或 Codex，\n開始安裝。",
    install: "安裝指南",
  },
  copy: { label: "複製", done: "已複製", failed: "無法複製" },
  ai: {
    title: "用 AI 安裝 Zeabur",
    line: "Claude Code 或 Codex 會先確認你的環境，列出安裝計畫，等你同意後才動手。",
    full: "查看完整指令",
    claude: "在 Claude Code 開啟",
    codex: "在 Codex 開啟",
    install: { label: "用 AI 安裝", copy: "複製安裝指令" },
    migrate: { label: "用 AI 搬家", copy: "複製搬家指令" },
    hand: { label: "交給 AI", copy: "複製指令" },
  },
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
  title: "Zeabur 开源版",
  description:
    "点几下就上线，跑在你自己的服务器上。Zeabur 开源版是开源的部署平台：推上代码或挑一个模板就上线，域名、HTTPS、数据库和备份都在同一个面板上。之后的事也能交给 Claude Code 或 Codex。只付服务器的钱，源代码采用 Apache-2.0 许可。",
  hero: {
    title: ["点几下就上线，\n跑在", "你自己的服务器", "上。"],
    lead: "Zeabur 开源版是开源的部署平台。推上代码，或从模板里挑一个 n8n，它就变成一个有网址的服务。之后的部署、排查问题、升级，也能交给 Claude Code 或 Codex。你只付服务器的钱。",
    install: "自己动手安装",
    source: "GitHub",
    prompt: `按照 ${docsMarkdown("zh-CN", "install/one-command")} 把 Zeabur 开源版装到我的服务器上。
如果我还没有服务器，先问我预算和想用的云服务商，再比较 2 vCPU、4 GiB 内存以上的方案。列出方案、地域和月费，等我同意后，再用服务商自己的 CLI 创建服务器。付款方式我自己在服务商网站设置。
如果服务器上已经在运行 Kubernetes，改按 ${docsMarkdown("zh-CN", "install/existing-cluster")} 安装。
每次改动服务器之前，先告诉我要做什么，等我同意。创建管理员账号的链接交给我，不要自己打开。`,
  },
  stage: {
    main: { id: "project-services", alt: "shop 项目的服务列表，右侧是域名、存储、数据库和备份" },
    templates: { id: "template-list", alt: "应用模板：搜索 n8n，列出可以直接部署的版本" },
    tagTemplates: "模板：搜索 n8n，选一个部署",
    tagProject: "项目页：域名、数据库、备份",
  },
  intro: {
    title: "在自己的服务器上\n部署应用、绑定域名、备份数据库。",
    body: "SSH 进去更新、配置 HTTPS、写备份脚本、翻日志找原因，自己建站的这些杂事，Zeabur 开源版都在你的服务器上替你做。",
    cells: [
      {
        id: "git-github",
        alt: "从 GitHub 部署：搜索选择仓库",
        before: "SSH 进去 git pull",
        title: "推上 GitHub 就上线",
        body: "不用再 SSH 进服务器拉代码、重启服务。推送新的提交，自动构建、上线。",
      },
      {
        id: "template-list",
        alt: "模板列表：搜索 n8n，列出每个模板需要的 CPU 和内存",
        before: "自己写 docker-compose.yml",
        title: "n8n 选了就能用",
        body: "模板写好配置和需要的资源，不用自己研究 Docker Compose。",
      },
      {
        id: "domain-cert",
        alt: "域名旁边显示证书状态",
        before: "certbot renew",
        title: "域名绑上就有 HTTPS",
        body: "不用配置 nginx 和 certbot，证书自动申请、自动续期。",
      },
      {
        id: "backup-schedule-form",
        alt: "备份计划：每天 03:00 UTC",
        scene: { every: "每天 03:00", keep: "保留 7 天", today: "今天", yesterday: "昨天" },
        before: "自己写备份脚本",
        title: "数据库每天备份到 S3",
        body: "配好 S3，PostgreSQL、MySQL 这些数据库每天自动备份，出事从备份还原。",
      },
      {
        id: "service-problem",
        alt: "服务概览写出 worker 反复崩溃，并附上怎么处理",
        before: "翻日志猜原因",
        title: "出错时，不用翻日志",
        body: "服务页用一句话写出哪里出错、怎么处理。",
      },
      {
        id: "rollback-review",
        alt: "回滚到 #2 之前，先列出会撤销哪些变更",
        before: "git revert 再部署一次",
        title: "新版有问题，回到上一版",
        body: "从部署记录挑一版回滚，应用前先看会改什么。",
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
        body: "服务页写出的原因，点“复制诊断”就能整段交给 AI，它从这里接手修。同一个原因弄坏好几个服务，首页会合成一组，一起交给它。它改了什么，面板上也看得到。",
        link: "看懂状态与诊断",
        slug: "cluster/diagnosis",
        main: {
          id: "service-problem",
          alt: "服务概览的出了什么问题：worker 反复崩溃，附有怎么处理以及打开日志、终端按钮",
        },
        detail: {
          id: "home-problems",
          alt: "首页的需要你处理，按原因分组",
          label: "同一个原因，合成一组",
        },
      },
      {
        title: "三台服务器，宕机一台服务不中断。",
        body: "一台服务器就能开始；之后加到三台组成集群，一台坏了，网站、API 这类服务转移到另外两台继续运行。数据库有自己的备份，整个集群也能用 Velero 备份到 S3。",
        link: "三台服务器，宕机一台服务不中断",
        slug: "cluster/nodes",
        page: "high-availability",
        main: { id: "cluster-nodes", alt: "集群的节点列表：每台服务器的状态、内存和磁盘用量" },
        detail: {
          id: "backup-list",
          alt: "备份记录列出每次备份的状态、条目数和保留期限",
          label: "整个集群备份到 S3",
        },
      },
    ],
  },
  more: [
    {
      tab: "以前的 Zeabur 年底关闭",
      title: "从以前的 Zeabur 迁过来。",
      body: "以前的 Zeabur 在 2026 年 12 月 31 日关闭。把迁移指南交给 Claude Code 或 Codex：它会列出你的服务、变量、数据库和域名，在新服务器上重建，连数据库和磁盘的数据一起恢复，再用临时网址测试。等你同意才切换，域名的 DNS 由你自己到域名服务商那里改。旧的服务会保留到你删除，或以前的 Zeabur 套餐到期为止。",
      link: "迁移指南",
      kind: "migrate",
      prompt: `读 ${docsMarkdown("zh-CN", "get-started/from-zeabur-com")}，把我在以前的 Zeabur 上的服务迁到我自己服务器上的 Zeabur 开源版。`,
      slug: "get-started/from-zeabur-com",
      main: { id: "project-services", alt: "shop 项目的服务列表" },
      detail: { id: "template-list", alt: "模板列表", label: "常用的模板都有对照" },
    },
    {
      title: "把 VPS 上的 Docker Compose 迁移过来。",
      body: "交给 Claude Code 或 Codex，它会照文档把 Docker Compose 的服务和数据库迁到一台新服务器，动手前先列出要创建的服务和要迁的数据，等你确认。原来的 VPS 照常运行，确认没问题再切换。迁完之后，继续用你习惯的 AI 管理。",
      prompt: `把这台 VPS 上用 Docker Compose 运行的服务，按照 ${docsMarkdown("zh-CN", "deploy/compose")} 迁到装了 Zeabur 开源版的新服务器，数据库的数据也一起迁。切换之前不要停掉原来的服务。动手前先列出要创建的服务和要迁的数据，等我确认。`,
      link: "想自己迁：导入 Docker Compose",
      slug: "deploy/compose",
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
      title: "用 Helm Chart 部署到现有集群。",
      body: "部署配置就是集群里的普通 Kubernetes 资源，面板没有自己的数据库。已经有集群，用一个 Helm chart 装进去，原有的 Namespace 会直接出现在项目页。成员用自己的账号登录，权限按 Kubernetes 的 RBAC。",
      link: "装进已有集群",
      prompt: `按照 ${docsMarkdown("zh-CN", "install/existing-cluster")} 把 Zeabur 开源版装进我现在的 Kubernetes 集群。动手前先告诉我会用哪个 kubeconfig context、会在集群里创建或修改什么，等我同意。`,
      slug: "install/existing-cluster",
      kind: "install",
      main: { id: "existing-namespaces", alt: "已有的 Namespace 出现在项目页" },
      detail: {
        id: "members-invite-review",
        alt: "邀请成员前的确认",
        label: "每个人只拿到分配给他的项目",
      },
    },
  ],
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
    title: "用 Claude Code 或 Codex\n安装。",
    install: "安装指南",
  },
  copy: { label: "复制", done: "已复制", failed: "无法复制" },
  ai: {
    title: "用 AI 安装 Zeabur",
    line: "Claude Code 或 Codex 会先确认你的环境，列出安装计划，等你同意后才动手。",
    full: "查看完整指令",
    claude: "在 Claude Code 中打开",
    codex: "在 Codex 中打开",
    install: { label: "用 AI 安装", copy: "复制安装指令" },
    migrate: { label: "用 AI 迁移", copy: "复制迁移指令" },
    hand: { label: "交给 AI", copy: "复制指令" },
  },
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
  title: "Zeabur Open Source",
  description:
    "Deploy in a few clicks on servers you own. Zeabur OSS is an open-source deployment platform: push code or pick a template and it's live, with domains, HTTPS, databases and backups in one dashboard. Hand later work to Claude Code or Codex. Pay only for the servers. Apache-2.0 licensed.",
  hero: {
    title: ["Deploy in a few clicks\non ", "servers you own", "."],
    lead: "Zeabur OSS is an open-source deployment platform. Push your code, or pick n8n from the templates, and it becomes a service with its own URL. Later deploys, debugging and upgrades can go to Claude Code or Codex. You pay only for the servers.",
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
      alt: "The shop project's services. Domains, storage, databases and backups are on the right",
    },
    templates: {
      id: "template-list",
      alt: "App templates: a search for n8n lists versions ready to deploy",
    },
    tagTemplates: "Templates: search n8n and deploy one",
    tagProject: "Project page: domains, databases, backups",
  },
  intro: {
    title: "Deploy, add domains, and back up databases\non your own servers.",
    body: "Zeabur OSS runs on your own server and takes over the chores of self-hosting: updating over SSH, setting up HTTPS, writing backup scripts and digging through logs.",
    cells: [
      {
        id: "git-github",
        alt: "Deploy from GitHub: pick a repository by search",
        before: "ssh in, git pull",
        title: "Push to GitHub, it's live",
        body: "No more SSH-ing in to pull code and restart. Push a commit and it builds and goes live.",
      },
      {
        id: "template-list",
        alt: "The template list for n8n, with the CPU and memory each one needs",
        before: "Writing docker-compose.yml",
        title: "n8n, ready when you pick it",
        body: "Templates come with the settings and resources filled in. No Docker Compose to work out.",
      },
      {
        id: "domain-cert",
        alt: "A domain with its certificate status",
        before: "certbot renew",
        title: "Add a domain, get HTTPS",
        body: "No nginx or certbot to set up. Certificates are issued and renewed for you.",
      },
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
        body: "Point it at S3 and PostgreSQL, MySQL and the rest back up every day. Restore from a backup when something goes wrong.",
      },
      {
        id: "service-problem",
        alt: "The service overview says worker keeps crashing and what to do",
        before: "Guessing from the logs",
        title: "Errors, without digging through logs",
        body: "The service page says what went wrong and how to fix it in one sentence.",
      },
      {
        id: "rollback-review",
        alt: "Before the rollback to #2, a list of the changes it undoes",
        before: "git revert, deploy again",
        title: "Bad release? Go back",
        body: "Pick an earlier release from the deploy history and see what changes before you apply it.",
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
        body: "Copy the diagnosis from the service page and paste it to AI, and it takes over the fix from there. When one cause breaks several services, Home groups them, so you hand them over together. Whatever it changes shows in the dashboard too.",
        link: "Statuses and diagnosis",
        slug: "cluster/diagnosis",
        main: {
          id: "service-problem",
          alt: "What's wrong on the service Overview: worker keeps crashing, with What to do and buttons for logs and the terminal",
        },
        detail: {
          id: "home-problems",
          alt: "Needs you on Home, grouped by cause",
          label: "One cause, one group",
        },
      },
      {
        title: "Run three servers so one can fail.",
        body: "One server is enough to start. Grow to three servers in a cluster, and if one dies, web apps and APIs move to the other two. Databases have their own backups, and Velero backs up the whole cluster to S3.",
        link: "Run three servers so one can fail",
        slug: "cluster/nodes",
        page: "high-availability",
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
    ],
  },
  more: [
    {
      tab: "The old Zeabur shuts down this year",
      title: "Move over from the old Zeabur.",
      body: "The old Zeabur shuts down on December 31, 2026. Hand the migration guide to Claude Code or Codex: it lists your services, variables, databases and domains, rebuilds them on a new server, restores the database and disk data, and tests them on a temporary URL. It switches over only when you agree, and you change your domain's DNS at your registrar yourself. Your old services stay until you delete them or your old Zeabur plan ends.",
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
    {
      title: "Move over from Docker Compose on a VPS.",
      body: "Hand it to Claude Code or Codex. It follows the docs to move your Docker Compose services and databases to a new server, and lists the services and data before it starts, then waits for your OK. Your old VPS keeps running until you're ready to switch. After the move, keep running things with the AI you already use.",
      prompt: `Move the services this VPS runs with Docker Compose to the new server running Zeabur OSS, following ${docsMarkdown("en", "deploy/compose")}. Move the database data too. Don't stop the old services before we switch. Before you start, list the services you will create and the data you will move, and wait for my OK.`,
      link: "Do it yourself: import Docker Compose",
      slug: "deploy/compose",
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
      title: "Install into your cluster with a Helm chart.",
      body: "Deployments are ordinary Kubernetes resources in your cluster; the dashboard has no database of its own. Install one Helm chart, and your existing namespaces show up as projects. Teammates sign in with their own accounts, with Kubernetes RBAC deciding what they can do.",
      link: "Install into a cluster",
      prompt: `Follow ${docsMarkdown("en", "install/existing-cluster")} to install Zeabur OSS into my Kubernetes cluster. Before you start, tell me which kubeconfig context you will use and what you will create or change in the cluster, and wait for my OK.`,
      slug: "install/existing-cluster",
      kind: "install",
      main: { id: "existing-namespaces", alt: "Existing namespaces shown as projects" },
      detail: {
        id: "members-invite-review",
        alt: "Review before inviting a member",
        label: "Each person gets only their projects",
      },
    },
  ],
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
    title: "Install with\nClaude Code or Codex.",
    install: "Install guide",
  },
  copy: { label: "Copy", done: "Copied", failed: "Couldn't copy" },
  ai: {
    title: "Install Zeabur with AI",
    line: "Claude Code or Codex checks your environment first, lists an install plan, and waits for your OK before it changes anything.",
    full: "View full prompt",
    claude: "Open in Claude Code",
    codex: "Open in Codex",
    install: { label: "Install with AI", copy: "Copy install prompt" },
    migrate: { label: "Move with AI", copy: "Copy migration prompt" },
    hand: { label: "Hand it to AI", copy: "Copy prompt" },
  },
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
