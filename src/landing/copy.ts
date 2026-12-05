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
  tab: string
  title: string
  body: string
  link: string
  /** The docs page the link opens, unless `page` names a use-case page. */
  slug: string
  page?: UseCasePage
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
    /** Three facts beside the lead. */
    points: [string, string, string]
    install: string
    source: string
    prompt: string
    promptNote: string
  }
  stage: { main: Shot; templates: Shot; tagTemplates: string; tagProject: string }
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
  members: { label: string; title: string; lead: string; community: string }
  discord: { label: string; title: string; body: string; link: string }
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
  title: "Zeabur 開源版",
  description:
    "推上去就上線，跑在你自己的伺服器上。從 Git、Docker 映像檔、compose 檔或範本部署，有網址和 HTTPS，只付伺服器的錢。原始碼採 Apache-2.0 授權。",
  hero: {
    title: ["推上去就上線，\n跑在", "你自己的伺服器", "上。"],
    lead: "Git 儲存庫、Docker 映像檔、compose 檔或範本，幾分鐘就有網址和 HTTPS。你只付伺服器的錢。",
    points: [
      "從 Git、映像檔、compose.yaml（最多 50 個服務）或 n8n、Ollama、Open WebUI 等範本部署。",
      "服務出問題時，畫面直接寫出原因和下一步。",
      "三台主機組成叢集，一台壞了，服務換到另外兩台繼續跑。",
    ],
    install: "安裝指南",
    source: "GitHub",
    prompt: `照著 ${docsMarkdown("zh-TW", "install/one-command")} 把 Zeabur 開源版裝到我的伺服器上。
如果我還沒有伺服器，先問我預算和想用的主機商，再比較方案。列出方案、地區和月費，等我同意後，再用主機商自己的 CLI 建立伺服器。付款方式我自己在主機商網站設定。
如果伺服器已經裝好 Kubernetes，改照 ${docsMarkdown("zh-TW", "install/existing-cluster")} 安裝。
每次改動伺服器之前，先告訴我要做什麼，等我同意。建立管理員帳號的連結交給我，不要自己開啟。`,
    promptNote:
      "複製後貼到 Claude Code 或 Codex。如果還沒有主機，會先列出方案、地區和月費，你同意後才建立。",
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
    label: "用起來",
    title: "裝之前，你大概想知道這三件事。",
    list: [
      {
        tab: "帶你已經有的東西來",
        title: "已經有 compose 檔，\n直接匯入。",
        body: "貼上 compose.yaml，最多 50 個服務一次匯入。裡面的 PostgreSQL、MySQL、Redis 可以換成有備份的資料庫，畫面會先列出換掉之後哪裡不一樣。也可以從 Git 儲存庫建置、部署現成的映像檔，或從 n8n、Ollama、Open WebUI、Dify 這些範本開始。",
        link: "匯入 Docker Compose",
        slug: "deploy/compose",
        main: {
          id: "compose-services",
          alt: "讀取 compose 檔後的服務清單：db 換成 operator 管理的 PostgreSQL，下方列出和原本不同的地方",
        },
        detail: {
          id: "git-builds",
          alt: "服務的建置分頁，列出最新映像檔和建置紀錄",
          label: "推上 Git 就建置",
        },
      },
      {
        tab: "壞掉的時候",
        title: "多一層面板，\n反而先告訴你原因。",
        body: "記憶體不夠、映像檔拉不下來、少了環境變數、健康檢查沒過、沒有主機放得下：服務頁用一句話寫出原因，附上怎麼處理。同一個原因弄壞好幾個服務，首頁會合成一組。按「複製診斷」，可以整段貼進 AI 對話。",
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
        tab: "之後一定會需要的",
        title: "多一台主機、\n回到上一版、\n找人一起管。",
        body: "三台主機組成叢集，一台壞了，網站、API 這類服務換到另外兩台繼續跑。新版本有問題，從部署紀錄回滾。資料庫有自己的備份，整個叢集也能用 Velero 備份到 S3。成員用通行密鑰登入，只看得到你給的專案。",
        link: "一台主機掛了，網站還在",
        slug: "cluster/nodes",
        page: "high-availability",
        main: { id: "cluster-nodes", alt: "叢集的節點清單：每台主機的狀態、記憶體和磁碟用量" },
        detail: {
          id: "rollback-review",
          alt: "把 web 回滾到 #2 的檢查畫面",
          label: "回滾前先看會改什麼",
        },
      },
    ],
  },
  more: [
    {
      tab: "從以前的 Zeabur 搬過來",
      title: "以前的 Zeabur\n年底關閉。",
      body: "以前的 Zeabur 在 2026 年 12 月 31 日關閉。把搬家指南交給 Claude Code 或 Codex：它列出你的服務、變數、資料庫和網域，匯出資料，在新主機上重建，再用 sslip.io 網址逐一測試。開主機、寫入新叢集、改 DNS 之前，都會停下來等你。舊服務刪掉之前，隨時可以切回去。",
      link: "搬家指南",
      slug: "get-started/from-zeabur-com",
      main: { id: "project-services", alt: "shop 專案的服務清單" },
      detail: { id: "template-list", alt: "範本清單", label: "常用的範本都有對照" },
    },
    {
      tab: "給懂 Kubernetes 的人",
      title: "底下是\n標準的 Kubernetes。",
      body: "部署設定就是叢集裡的一般 Kubernetes 資源，面板沒有自己的資料庫。已經有叢集，用一個 Helm chart 裝進去，原本的 Namespace 會直接出現在專案頁。AI 工具直接用 kubectl，只授權一個專案，它就只能動那個專案。",
      link: "裝進既有叢集",
      slug: "install/existing-cluster",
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
    title: "只付主機的錢，\n想走隨時走。",
    body: "Zeabur 開源版採 Apache-2.0 授權，不收授權費，也不照用量計費。主機向你選的主機商租，帳單直接從主機商來。升級、備份和照顧主機由你負責，每一步都有文件。不想用了，移除面板，服務照常執行。",
    hosts: "沒有主機？AI 可以幫你在這些主機商開",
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
  },
  final: {
    title: "複製提示詞，\n開始安裝。",
    install: "安裝指南",
  },
  copy: { label: "複製", done: "已複製", failed: "無法複製" },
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
    "推上去就上线，跑在你自己的服务器上。从 Git、Docker 镜像、compose 文件或模板部署，有网址和 HTTPS，只付服务器的钱。源代码采用 Apache-2.0 许可。",
  hero: {
    title: ["推上去就上线，\n跑在", "你自己的服务器", "上。"],
    lead: "Git 仓库、Docker 镜像、compose 文件或模板，几分钟就有网址和 HTTPS。你只付服务器的钱。",
    points: [
      "从 Git、镜像、compose.yaml（最多 50 个服务）或 n8n、Ollama、Open WebUI 等模板部署。",
      "服务出问题时，页面直接写出原因和下一步。",
      "三台服务器组成集群，一台坏了，服务转移到另外两台继续运行。",
    ],
    install: "安装指南",
    source: "GitHub",
    prompt: `按照 ${docsMarkdown("zh-CN", "install/one-command")} 把 Zeabur 开源版装到我的服务器上。
如果我还没有服务器，先问我预算和想用的云服务商，再比较方案。列出方案、地域和月费，等我同意后，再用服务商自己的 CLI 创建服务器。付款方式我自己在服务商网站设置。
如果服务器上已经在运行 Kubernetes，改按 ${docsMarkdown("zh-CN", "install/existing-cluster")} 安装。
每次改动服务器之前，先告诉我要做什么，等我同意。创建管理员账号的链接交给我，不要自己打开。`,
    promptNote:
      "复制后粘贴到 Claude Code 或 Codex。如果还没有主机，会先列出方案、地域和月费，你同意后才创建。",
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
    label: "用起来",
    title: "装之前，你大概想知道这三件事。",
    list: [
      {
        tab: "带上你已有的东西",
        title: "已经有 compose 文件，\n直接导入。",
        body: "粘贴 compose.yaml，最多 50 个服务一次导入。里面的 PostgreSQL、MySQL、Redis 可以换成带备份的数据库，页面会先列出换掉之后哪里不一样。也可以从 Git 仓库构建、部署现成的镜像，或从 n8n、Ollama、Open WebUI、Dify 这些模板开始。",
        link: "导入 Docker Compose",
        slug: "deploy/compose",
        main: {
          id: "compose-services",
          alt: "读取 compose 文件后的服务列表：db 换成 operator 管理的 PostgreSQL，下方列出与原来不同的地方",
        },
        detail: {
          id: "git-builds",
          alt: "服务的构建标签页，列出最新镜像和构建记录",
          label: "推送到 Git 就构建",
        },
      },
      {
        tab: "出问题的时候",
        title: "多一层面板，\n反而先告诉你原因。",
        body: "内存不够、镜像拉不下来、少了环境变量、健康检查没通过、没有服务器放得下：服务页用一句话写出原因，附上怎么处理。同一个原因弄坏好几个服务，首页会合成一组。点“复制诊断”，可以整段粘贴到 AI 对话里。",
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
        tab: "以后一定会用到的",
        title: "多一台服务器、\n回到上一版、\n找人一起管。",
        body: "三台服务器组成集群，一台坏了，网站、API 这类服务转移到另外两台继续运行。新版本有问题，从部署记录回滚。数据库有自己的备份，整个集群也能用 Velero 备份到 S3。成员用通行密钥登录，只看得到你分配的项目。",
        link: "一台服务器挂了，网站还在",
        slug: "cluster/nodes",
        page: "high-availability",
        main: { id: "cluster-nodes", alt: "集群的节点列表：每台服务器的状态、内存和磁盘用量" },
        detail: {
          id: "rollback-review",
          alt: "将 web 回滚到 #2 的检查页面",
          label: "回滚前先看会改什么",
        },
      },
    ],
  },
  more: [
    {
      tab: "从以前的 Zeabur 迁过来",
      title: "以前的 Zeabur\n年底关闭。",
      body: "以前的 Zeabur 在 2026 年 12 月 31 日关闭。把迁移指南交给 Claude Code 或 Codex：它列出你的服务、变量、数据库和域名，导出数据，在新服务器上重建，再用 sslip.io 网址逐个测试。创建服务器、写入新集群、修改 DNS 之前，都会停下来等你。旧服务删除之前，随时可以切回去。",
      link: "迁移指南",
      slug: "get-started/from-zeabur-com",
      main: { id: "project-services", alt: "shop 项目的服务列表" },
      detail: { id: "template-list", alt: "模板列表", label: "常用的模板都有对照" },
    },
    {
      tab: "给懂 Kubernetes 的人",
      title: "底下是\n标准的 Kubernetes。",
      body: "部署配置就是集群里的普通 Kubernetes 资源，面板没有自己的数据库。已经有集群，用一个 Helm chart 装进去，原有的 Namespace 会直接出现在项目页。AI 工具直接用 kubectl，只授权一个项目，它就只能动那个项目。",
      link: "装进已有集群",
      slug: "install/existing-cluster",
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
    title: "只付服务器的钱，\n想走随时走。",
    body: "Zeabur 开源版采用 Apache-2.0 许可，不收许可费，也不按用量计费。服务器向你选的云服务商租，账单直接来自服务商。升级、备份和维护服务器由你负责，每一步都有文档。不想用了，移除面板，服务照常运行。",
    hosts: "没有服务器？AI 可以帮你在这些服务商创建",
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
  },
  final: {
    title: "复制提示词，\n开始安装。",
    install: "安装指南",
  },
  copy: { label: "复制", done: "已复制", failed: "无法复制" },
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
    "Push it, it's live, on servers you own. Deploy from Git, a Docker image, a compose file or a template, with a URL and HTTPS, and pay only for the servers. Apache-2.0 licensed.",
  hero: {
    title: ["Push it, it's live,\non ", "servers you own", "."],
    lead: "A Git repo, a Docker image, a compose file or a template gets a URL with HTTPS in minutes. You pay only for the servers.",
    points: [
      "Deploy from Git, an image, a compose.yaml (up to 50 services), or templates such as n8n, Ollama and Open WebUI.",
      "When a service fails, the screen says why and what to do next.",
      "Join three servers into a cluster. If one dies, services move to the other two.",
    ],
    install: "Install guide",
    source: "GitHub",
    prompt: `Follow ${docsMarkdown("en", "install/one-command")} to install Zeabur Open Source on my server.
If I don't have a server yet, ask me for my budget and preferred provider, then compare plans. List the plan, region and monthly price, and wait for my OK before you create it with the provider's own CLI. I set up payment on the provider's site myself.
If the server already runs Kubernetes, follow ${docsMarkdown("en", "install/existing-cluster")} instead.
Before each change to the server, tell me what you will do and wait for my OK. Give me the link for setting up the admin account; don't open it yourself.`,
    promptNote:
      "Paste it into Claude Code or Codex. If you don't have a server, the agent lists plans, regions and monthly prices first, and creates one only after you agree.",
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
    label: "Using it",
    title: "Three things you'll want to know first.",
    list: [
      {
        tab: "Bring what you have",
        title: "Already have a compose file?\nImport it.",
        body: "Paste a compose.yaml with up to 50 services. Swap its PostgreSQL, MySQL or Redis for a database with backups; the screen lists what changes first. Or build from a Git repo, deploy an existing image, or start from a template such as n8n, Ollama, Open WebUI or Dify.",
        link: "Import Docker Compose",
        slug: "deploy/compose",
        main: {
          id: "compose-services",
          alt: "Service list after reading a compose file: db uses operator-managed PostgreSQL, with differences listed below",
        },
        detail: {
          id: "git-builds",
          alt: "The service's Builds tab, showing the latest image and build history",
          label: "Push to Git, it builds",
        },
      },
      {
        tab: "When it breaks",
        title: "One more layer,\nand it tells you why.",
        body: "Out of memory, image pull failed, missing variable, failing health check, no server with room: the service page says the cause in one sentence, with what to do. When one cause breaks several services, Home groups them. Copy the diagnosis and paste it into an AI chat.",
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
        tab: "What you'll need later",
        title: "Another server,\nthe last version,\na teammate.",
        body: "Join three servers into a cluster; if one dies, web apps and APIs move to the other two. If a release breaks, roll back from the deploy history. Databases have their own backups, and Velero backs up the whole cluster to S3. Teammates sign in with passkeys and see only the projects you give them.",
        link: "One server down, site still up",
        slug: "cluster/nodes",
        page: "high-availability",
        main: {
          id: "cluster-nodes",
          alt: "The cluster's nodes: each server's status, memory and disk use",
        },
        detail: {
          id: "rollback-review",
          alt: "Review screen for rolling web back to #2",
          label: "See what a rollback changes",
        },
      },
    ],
  },
  more: [
    {
      tab: "Moving off the old Zeabur",
      title: "The old Zeabur\nshuts down this year.",
      body: "The old Zeabur shuts down on December 31, 2026. Hand the migration guide to Claude Code or Codex: it lists your services, variables, databases and domains, exports the data, rebuilds everything on a new server, and tests each service on an sslip.io URL. It stops for your OK before it creates a server, writes to the new cluster or changes DNS. Until you delete the old services, you can switch back.",
      link: "Migration guide",
      slug: "get-started/from-zeabur-com",
      main: { id: "project-services", alt: "The shop project's services" },
      detail: {
        id: "template-list",
        alt: "Template list",
        label: "Common templates, mapped",
      },
    },
    {
      tab: "If you know Kubernetes",
      title: "Underneath,\nplain Kubernetes.",
      body: "Deployments are ordinary Kubernetes resources in your cluster; the dashboard has no database of its own. Already have a cluster? Install one Helm chart, and your existing namespaces show up as projects. AI tools use kubectl directly: grant one project, and that's all they can change.",
      link: "Install into a cluster",
      slug: "install/existing-cluster",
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
    title: "Pay for servers.\nLeave any time.",
    body: "Zeabur Open Source is Apache-2.0 licensed: no license fee and no usage billing. You rent servers from the provider you choose, and the bill comes from them. Upgrades, backups and server care are yours, with docs for each step. To stop using it, remove the dashboard; your services keep running.",
    hosts: "No server yet? AI can create one on any of these",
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
  },
  final: {
    title: "Copy the prompt\nand start installing.",
    install: "Install guide",
  },
  copy: { label: "Copy", done: "Copied", failed: "Couldn't copy" },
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
