import { docsUrl, markdownPath, promptUrl, siteOrigin, type SiteLocale } from "../lib/urls.ts"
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
  /** A prompt to copy, behind a button beside the link. */
  prompt?: string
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
    pillars: { name: string; cells: IntroCell[] }[]
  }
  /** A leading `*` marks a feature violet, `!` orange. */
  features: { title: string; rows: [string[], string[], string[]] }
  cases: { title: string; lead: string; list: Case[] }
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
  /** The heading and line above the install prompt. */
  ai: {
    title: string
    line: string
    install: string
    show: string
  }
  /** The tooltip on the Nuphos tile among the AI tools. */
  nuphos: string
  members: { title: string; lead: string; community: string }
  discord: { link: string }
}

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
    "用 Claude Code 或 Codex 把服務部署到自己的主機，再從面板看它改了什麼、服務為什麼出錯，網域、資料庫和備份也在同一個面板上處理。Zeabur 開源版的原始碼採 Apache-2.0 授權。",
  hero: {
    title: ["沒有 DevOps，\n", "也能放心讓 AI 部署", ""],
    lead: "用 Claude Code 或 Codex 把服務部署到你的主機，它改了什麼，在 Zeabur 開源版的面板上都看得到。服務出錯時，面板會寫出原因和處理方式，也能回滾到先前的部署。一台主機就能開始，也不用先學 Kubernetes。",
    install: "自己動手安裝",
    source: "GitHub",
    prompt: `讀 ${promptUrl("zh-TW", "vps-cluster")}，把 Zeabur 開源版裝到我的主機上。
如果我還沒有主機，先照 ${promptUrl("zh-TW", "create-hosts")} 報價給我；如果主機已經裝好 Kubernetes，改照 ${docsMarkdown("zh-TW", "install/existing-cluster")} 安裝。
每次改動之前先告訴我要做什麼，等我同意。建立管理員帳號的連結交給我，不要自己開啟。`,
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
            id: "template-list",
            alt: "範本清單：搜尋 n8n，列出每個範本需要的 CPU 和記憶體",
            title: "從範本部署 n8n",
            body: "範本已經寫好設定和需要的資源，不用自己研究 Docker Compose。",
          },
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
            title: "查看服務出錯的原因",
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
    title: "其他功能",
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
    title: "讓 AI 部署，\n不用交出密碼",
    lead: "Claude Code 或 Codex 用你的帳號登入後，就能部署服務、檢查狀態和日誌。Zeabur 開源版提供的 skill 會要求它先列出要改的地方，等你同意再動手。",
    list: [
      {
        title: "在瀏覽器核准 AI 登入",
        body: "AI 會給你一個網址，你登入並核准後，它就有和你帳號一樣的權限。想限制範圍，可以改用只能進一個專案的帳號核准。部署服務也不用讓它 SSH 進主機。",
        link: "讓 AI 用你的身分登入",
        slug: "deploy/from-outside",
        page: "ai",
        detail: {
          id: "release-compare",
          alt: "部署紀錄比較兩個版本，映像檔從 1.3.9 換成 1.4.2",
        },
      },
      {
        title: "把出錯的原因複製給 AI",
        body: "服務出錯時按「複製診斷」，原因、最近的事件和當掉前的日誌會一起複製，貼進 AI 對話就能接著問。設定裡的變數值會隱藏，但日誌會照原樣複製，貼上前先看一遍。",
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
  who: { title: "常見的使用情境" },
  more: [
    {
      title: "沒有專職維運的團隊",
      body: "部署、查問題、成員權限和備份都在同一個面板上處理，先從一台主機開始就好，不用另外請人顧叢集。",
      link: "小團隊怎麼管",
      slug: "cluster/members",
      page: "small-team",
      main: { id: "project-services", alt: "shop 專案的服務清單：狀態、副本、用量和網域" },
      detail: { id: "backup-list", alt: "備份紀錄列出每次備份的狀態、項目數和保留期限" },
    },
    {
      title: "更新時網站不中斷",
      body: "更新時會等新版本準備好接流量，才停掉舊版本。如果你現在用 Coolify 或 Dokploy，也可以看看兩邊差在哪裡。",
      link: "看更新怎麼不中斷",
      slug: "configure/service-settings",
      page: "coolify-dokploy",
      main: { id: "service-compute", alt: "web 的運算資源設定：副本數是 2" },
      detail: {
        id: "restart-review",
        alt: "重新啟動 web 的檢查畫面：2 個副本會逐一替換，服務不會中斷",
      },
    },
    {
      title: "主機故障後服務會自動恢復",
      body: "把三台主機組成叢集後，其中一台斷網或當機約 6 分鐘，上面的服務就會移到另外兩台，資料存在那台主機上的則要等主機恢復。節點離線時也會通知你。",
      link: "三台主機怎麼組",
      slug: "cluster/nodes",
      page: "high-availability",
      main: { id: "cluster-nodes", alt: "叢集的節點清單：每台主機的狀態、記憶體和磁碟用量" },
      detail: { id: "notify-channel-add", alt: "新增通知管道：送到 Slack，勾選三種事件" },
    },
    {
      title: "找出現有叢集的 Pod 為什麼起不來",
      body: "用 Zeabur Desktop 接上現有的 Kubernetes 叢集，不用在叢集裡裝任何東西，就能直接看到原因和處理方式，Helm、Argo CD 和 kubectl 也都照常使用。",
      link: "接上現有叢集",
      prompt: `照著 ${docsMarkdown("zh-TW", "install/existing-cluster")} 把 Zeabur 開源版裝進我現在的 Kubernetes 叢集。動手前先告訴我會用哪個 kubeconfig context、會在叢集裡建立或修改什麼，等我同意。`,
      slug: "install/existing-cluster",
      page: "existing-cluster",
      main: { id: "service-problem", alt: "worker 反覆崩潰，服務概覽寫出原因和處理方式" },
      detail: { id: "change-review", alt: "儲存 web 的變更：列出 YAML 的前後差異" },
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
        a: "面板不存主機的 SSH 金鑰，面板自己的帳號也不能讀寫專案，每個請求都用登入者自己的權限，由 Kubernetes 決定准不准。如果有人控制了面板，就能用當時登入者的身分操作，所以平常請用一般帳號。",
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
        q: "Zeabur 團隊看得到我的程式碼和資料嗎？",
        a: "看不到，程式碼、資料庫內容、日誌和機密變數都不會傳給 Zeabur 團隊，專案名稱和網域也不會。Zeabur 開源版預設只傳自己的版本、每天的使用人數和用過哪些功能這類統計，用來了解該先改進哪裡。",
        link: { text: "傳送的項目和關閉方式", slug: "reference/telemetry" },
      },
    ],
  },
  compare: {
    title: "面板停掉或移除後\n服務照常執行",
    body: "Zeabur 開源版採 Apache-2.0 授權，不收授權費也不照用量計費，主機直接向你選的主機商租。主機和 Zeabur 開源版什麼時候升級也由你決定，可以照文件自己做，或交給 AI 處理。之後請了 DevOps，對方用熟悉的 kubectl 和 Helm 就能直接接手。",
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
    line: "把提示詞貼到 Claude Code 或 Codex，AI 會先列出安裝計畫，等你同意才動手。",
    install: "用 AI 安裝",
    show: "顯示提示詞",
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
    "用 Claude Code 或 Codex 把服务部署到自己的服务器，再从面板看它改了什么、服务为什么出错，域名、数据库和备份也在同一个面板上处理。Zeabur 开源版的源代码采用 Apache-2.0 许可。",
  hero: {
    title: ["没有 DevOps，\n", "也能放心让 AI 部署", ""],
    lead: "用 Claude Code 或 Codex 把服务部署到你的服务器，它改了什么，在 Zeabur 开源版的面板上都能看到。服务出错时，面板会写出原因和处理方式，也能回滚到之前的部署。一台服务器就能开始，也不用先学 Kubernetes。",
    install: "自己动手安装",
    source: "GitHub",
    prompt: `读 ${promptUrl("zh-CN", "vps-cluster")}，把 Zeabur 开源版装到我的服务器上。
如果我还没有服务器，先按 ${promptUrl("zh-CN", "create-hosts")} 给我报价；如果服务器上已经有 Kubernetes，改按 ${docsMarkdown("zh-CN", "install/existing-cluster")} 安装。
每次改动之前先告诉我要做什么，等我同意。创建管理员账号的链接交给我，不要自己打开。`,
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
            id: "template-list",
            alt: "模板列表：搜索 n8n，列出每个模板需要的 CPU 和内存",
            title: "从模板部署 n8n",
            body: "模板已经写好配置和需要的资源，不用自己研究 Docker Compose。",
          },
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
            title: "查看服务出错的原因",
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
    title: "其他功能",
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
    title: "让 AI 部署，\n不用交出密码",
    lead: "Claude Code 或 Codex 用你的账号登录后，就能部署服务、检查状态和日志。Zeabur 开源版提供的 skill 会要求它先列出要改的地方，等你同意再动手。",
    list: [
      {
        title: "在浏览器批准 AI 登录",
        body: "AI 会给你一个网址，你登录并批准后，它就有和你账号一样的权限。想限制范围，可以改用只能进一个项目的账号批准。部署服务也不用让它 SSH 进服务器。",
        link: "让 AI 用你的身份登录",
        slug: "deploy/from-outside",
        page: "ai",
        detail: {
          id: "release-compare",
          alt: "部署记录比较两个版本，镜像从 1.3.9 换成 1.4.2",
        },
      },
      {
        title: "把出错的原因复制给 AI",
        body: "服务出错时点“复制诊断”，原因、最近的事件和崩溃前的日志会一起复制，粘贴到 AI 对话里就能接着问。设置里的变量值会隐藏，但日志会原样复制，粘贴前先看一遍。",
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
  who: { title: "常见的使用场景" },
  more: [
    {
      title: "没有专职运维的团队",
      body: "部署、排错、成员权限和备份都在同一个面板上处理，先从一台服务器开始就好，不用另外请人管集群。",
      link: "小团队怎么管",
      slug: "cluster/members",
      page: "small-team",
      main: { id: "project-services", alt: "shop 项目的服务列表：状态、副本、用量和域名" },
      detail: { id: "backup-list", alt: "备份记录列出每次备份的状态、条目数和保留期限" },
    },
    {
      title: "更新时网站不中断",
      body: "更新时会等新版本准备好接流量，才停掉旧版本。如果你现在用 Coolify 或 Dokploy，也可以看看有什么区别。",
      link: "看更新怎么不中断",
      slug: "configure/service-settings",
      page: "coolify-dokploy",
      main: { id: "service-compute", alt: "web 的计算资源设置：副本数是 2" },
      detail: {
        id: "restart-review",
        alt: "重新启动 web 的检查画面：2 个副本会逐一替换，服务不会中断",
      },
    },
    {
      title: "服务器故障后服务会自动恢复",
      body: "把三台服务器组成集群后，其中一台断网或宕机约 6 分钟，上面的服务就会迁移到另外两台，数据存在那台服务器上的则要等服务器恢复。节点离线时也会通知你。",
      link: "三台服务器怎么组",
      slug: "cluster/nodes",
      page: "high-availability",
      main: { id: "cluster-nodes", alt: "集群的节点列表：每台服务器的状态、内存和磁盘用量" },
      detail: { id: "notify-channel-add", alt: "添加通知渠道：发到 Slack，勾选三种事件" },
    },
    {
      title: "找出现有集群的 Pod 为什么起不来",
      body: "用 Zeabur Desktop 连接现有的 Kubernetes 集群，不用在集群里装任何东西，就能直接看到原因和处理方式，Helm、Argo CD 和 kubectl 也都照常使用。",
      link: "连接现有集群",
      prompt: `按照 ${docsMarkdown("zh-CN", "install/existing-cluster")} 把 Zeabur 开源版装进我现在的 Kubernetes 集群。动手前先告诉我会用哪个 kubeconfig context、会在集群里创建或修改什么，等我同意。`,
      slug: "install/existing-cluster",
      page: "existing-cluster",
      main: { id: "service-problem", alt: "worker 反复崩溃，服务概览写出原因和处理方式" },
      detail: { id: "change-review", alt: "保存 web 的更改：列出 YAML 的前后差异" },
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
        a: "面板不保存服务器的 SSH 密钥，面板自己的账号也不能读写项目，每个请求都用登录者自己的权限，由 Kubernetes 决定是否允许。如果有人控制了面板，就能以当时登录者的身份操作，所以平时请用普通账号。",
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
        q: "Zeabur 团队能看到我的代码和数据吗？",
        a: "看不到，代码、数据库内容、日志和机密变量都不会发给 Zeabur 团队，项目名称和域名也不会。Zeabur 开源版默认只发送自身的版本、每天的使用人数和用过哪些功能这类统计，用来了解该先改进哪里。",
        link: { text: "发送的内容和关闭方式", slug: "reference/telemetry" },
      },
    ],
  },
  compare: {
    title: "面板停掉或卸载后\n服务照常运行",
    body: "Zeabur 开源版采用 Apache-2.0 许可，不收许可费也不按用量计费，服务器直接向你选的云服务商租。服务器和 Zeabur 开源版什么时候升级也由你决定，可以按文档自己做，或交给 AI 处理。以后请了 DevOps，对方用熟悉的 kubectl 和 Helm 就能直接接手。",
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
    line: "把提示词粘贴到 Claude Code 或 Codex，AI 会先列出安装计划，等你同意才动手。",
    install: "用 AI 安装",
    show: "显示提示词",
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
    "Deploy to your own servers with Claude Code or Codex, then see what changed and why a service failed. Domains, databases, and backups sit in the same dashboard. Zeabur OSS is Apache-2.0 licensed.",
  hero: {
    title: ["Let AI deploy.\n", "No DevOps team required.", ""],
    lead: "Deploy to your own server with Claude Code or Codex, and see every change in the Zeabur OSS dashboard. When a service fails, the dashboard shows the cause and the fix, and you can roll back to an earlier deployment. Start with one server, no Kubernetes experience needed.",
    install: "Read the install guide",
    source: "View on GitHub",
    prompt: `Read ${promptUrl("en", "vps-cluster")} and install Zeabur OSS on my server.
If I don't have a server yet, follow ${promptUrl("en", "create-hosts")} and quote me a price first. If the server already runs Kubernetes, follow ${docsMarkdown("en", "install/existing-cluster")} instead.
Before each change, tell me what you will do and wait for my OK. Give me the link that creates the admin account, and don't open it yourself.`,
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
            id: "template-list",
            alt: "The template list for n8n, with the CPU and memory each one needs",
            title: "Deploy n8n from a template",
            body: "Settings and resources come filled in, with no Docker Compose file to figure out.",
          },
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
    title: "Other features",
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
    title: "Deploy with AI,\nkeep your password",
    lead: "Claude Code or Codex signs in with your account, deploys, and checks the status and logs. The Zeabur OSS skill tells it to list each change and wait for your approval.",
    list: [
      {
        title: "Approve AI in your browser",
        body: "AI gives you a link. Once you sign in and approve it, AI has the same access as your account. To limit it, approve with an account that has only one project. Deploying needs no SSH access.",
        link: "Let AI sign in as you",
        slug: "deploy/from-outside",
        page: "ai",
        detail: {
          id: "release-compare",
          alt: "Two releases compared in the deploy history: the image changes from 1.3.9 to 1.4.2",
        },
      },
      {
        title: "Share failure context with AI",
        body: "Copy diagnosis bundles the cause, recent events, and pre-crash logs, ready to paste into your AI chat. Variable values in the settings are hidden, but log lines are copied as they are, so read them before you share.",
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
  who: { title: "Common use cases" },
  more: [
    {
      title: "Teams without a DevOps engineer",
      body: "Deploy, debug, manage access, and run backups from one dashboard. Start on a single server, with no DevOps hire.",
      link: "How small teams run it",
      slug: "cluster/members",
      page: "small-team",
      main: {
        id: "project-services",
        alt: "Services in the shop project with their status, replicas, usage and domains",
      },
      detail: {
        id: "backup-list",
        alt: "Backup history with each backup's status, item count and retention date",
      },
    },
    {
      title: "Updates without downtime",
      body: "The old version stops only after the new one is ready for traffic. If you use Coolify or Dokploy today, see how this compares.",
      link: "How updates stay online",
      slug: "configure/service-settings",
      page: "coolify-dokploy",
      main: { id: "service-compute", alt: "Compute settings for web, with 2 replicas" },
      detail: {
        id: "restart-review",
        alt: "Review before restarting web: its two replicas are replaced one at a time and the service stays available",
      },
    },
    {
      title: "Automatic recovery when a server fails",
      body: "Run three servers as one cluster. If one loses its network or crashes, its services move to the other two in about 6 minutes, except those that store data on that server, which wait for it to return. You also get an alert.",
      link: "Build a three-server cluster",
      slug: "cluster/nodes",
      page: "high-availability",
      main: {
        id: "cluster-nodes",
        alt: "The cluster's nodes: each server's status, memory and disk use",
      },
      detail: {
        id: "notify-channel-add",
        alt: "Add a notification channel: send three selected events to Slack",
      },
    },
    {
      title: "Find out why Pods won't start",
      body: "Open your Kubernetes cluster in Zeabur Desktop to see the cause and the fix, with nothing to install in the cluster. Helm, Argo CD, and kubectl keep working.",
      link: "Open an existing cluster",
      prompt: `Follow ${docsMarkdown("en", "install/existing-cluster")} to install Zeabur OSS into my Kubernetes cluster. Before you start, tell me which kubeconfig context you will use and what you will create or change in the cluster, and wait for my OK.`,
      slug: "install/existing-cluster",
      page: "existing-cluster",
      main: {
        id: "service-problem",
        alt: "worker is crash-looping; the overview shows the cause and the fix",
      },
      detail: { id: "change-review", alt: "Saving changes to web, with the YAML diff" },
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
        a: "The dashboard stores no server SSH keys, and its own account can't read or change projects. Every request runs with the signed-in user's own permissions, and Kubernetes decides whether to allow it. Someone who takes over the dashboard can act as anyone signed in at the time, so use a regular account for daily work.",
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
        q: "Can the Zeabur team see my code and data?",
        a: "No. Your code, database contents, logs, secrets, project names, and domains are never sent to the Zeabur team. By default, Zeabur OSS sends only usage statistics such as its version, daily active users, and features used, to help decide what to improve first.",
        link: { text: "What it sends and how to turn it off", slug: "reference/telemetry" },
      },
    ],
  },
  compare: {
    title: "Your services keep running\neven if the dashboard breaks",
    body: "Zeabur OSS is Apache-2.0 licensed with no license fee or usage billing. You pay your server provider directly and upgrade servers or Zeabur OSS on your own schedule, manually or with AI. When you hire a DevOps engineer, they can take over with kubectl and Helm.",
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
    line: "Paste the prompt into Claude Code or Codex. It shows the install plan first and waits for your approval.",
    install: "Install with AI",
    show: "Show prompt",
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
