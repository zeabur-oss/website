import type { SiteLocale } from "../../lib/urls.ts"
import type { PageBase } from "../page-copy.ts"

type Item = { title: string; body: string; link: string; slug: string }
type Pillar = { name: string; title: string; body: string; alt: string; items: Item[] }

export type SmallTeamCopy = PageBase & {
  start: string
  /** Deploy, operate and recover, each with a screenshot and links to the docs. */
  pillars: [Pillar, Pillar, Pillar]
  size: { title: string; head: [string, string, string]; rows: [string, string, string][] }
  fit: {
    title: string
    head: [string, string]
    /** The second row is Zeabur OSS. */
    rows: [[string, string], [string, string], [string, string]]
  }
}

export const smallTeamCopy: Record<SiteLocale, SmallTeamCopy> = {
  "zh-TW": {
    meta: {
      title: "小團隊怎麼管正式環境：部署、維運、復原都在一個面板",
      description:
        "給沒有專職維運的小型技術團隊：從 Git 部署、自動申請 HTTPS，出錯時看得到原因，成員只碰得到自己的專案，資料庫每天備份、可以還原。",
    },
    title: "沒有專職維運，",
    accent: "也能管好正式環境。",
    lead: "服務已經有客戶在用，團隊裡卻沒有人專門顧主機。Zeabur 開源版把部署、監控、權限和備份放在同一個面板，跑在你自己的主機上。",
    start: "開始安裝",
    pillars: [
      {
        name: "部署",
        title: "推上 Git，服務就上線。",
        body: "從 GitHub 或任何 Git 儲存庫建置，每次推送都重新部署。套用設定之前，畫面會先列出要改什麼。",
        alt: "建置紀錄：每次推送的提交、狀態和時間",
        items: [
          {
            title: "網域與 HTTPS",
            body: "填上網域，畫面列出要加的 DNS 紀錄，憑證自動申請和更新。",
            link: "加上網域",
            slug: "configure/domains",
          },
          {
            title: "既有的 Docker Compose",
            body: "貼上 Compose 檔，逐一確認要建立的服務。",
            link: "匯入 Compose",
            slug: "deploy/compose",
          },
          {
            title: "排程工作",
            body: "每晚對帳、寄報表這類工作，跟服務放在同一個專案。",
            link: "設定排程",
            slug: "deploy/cron-jobs",
          },
        ],
      },
      {
        name: "維運",
        title: "出錯時，先看到原因。",
        body: "記憶體不夠、映像檔拉不下來、健康檢查失敗，服務頁都會寫出原因和怎麼處理。同一個原因造成的問題會合成一組。",
        alt: "服務概覽寫出 worker 反覆崩潰，附上怎麼處理",
        items: [
          {
            title: "通知",
            body: "節點離線、備份失敗，送到 Slack、Discord、Telegram 或信箱。",
            link: "設定通知",
            slug: "cluster/notifications",
          },
          {
            title: "成員權限",
            body: "每個專案分別選開發者或檢視者。幫客戶架站時，讓每個客戶只看得到自己的專案。",
            link: "邀請成員",
            slug: "cluster/members",
          },
          {
            title: "專案隔離",
            body: "開啟隔離後，其他專案的服務連不進來。",
            link: "隔離專案",
            slug: "configure/projects",
          },
        ],
      },
      {
        name: "復原",
        title: "改壞了、刪錯了，都有路可以退。",
        body: "整個專案的備份會還原成另一個新專案，原本的專案不會變動。確認資料沒問題，再把網域接過去。",
        alt: "從備份還原 analytics 之前，先列出要新增的專案和不會變動的部分",
        items: [
          {
            title: "資料庫備份",
            body: "每天備份到你選的 S3，保留幾天由你決定。",
            link: "備份資料庫",
            slug: "deploy/databases",
          },
          {
            title: "退回上一版",
            body: "新版有問題，從部署紀錄選一版退回去。",
            link: "回滾版本",
            slug: "configure/restart-rollback",
          },
          {
            title: "一台主機壞掉",
            body: "三台主機組成叢集時，壞掉那台的服務約 6 分鐘後會移到另外兩台。",
            link: "加入節點",
            slug: "cluster/nodes",
          },
        ],
      },
    ],
    size: {
      title: "從一台主機開始",
      head: ["你的情況", "主機", "先裝什麼"],
      rows: [
        ["部署映像檔、範本和資料庫", "一台，2 GiB 記憶體", "K3s"],
        ["從 Git 建置", "一台，4 GiB 記憶體", "K3s"],
        ["壞一台也要繼續服務", "三台，放在同一個區域", "RKE2"],
      ],
    },
    fit: {
      title: "你需要自架平台嗎？",
      head: ["你想要的", "適合的做法"],
      rows: [
        ["程式碼上線就好，不想碰主機", "Railway、Cloudflare 這類託管平台"],
        ["主機、資料和成本都要自己掌握，但沒有專職維運", "Zeabur 開源版"],
        ["平台的每一層都要照自己的方式設計", "直接用 Kubernetes，搭配 Argo CD 或 Flux"],
      ],
    },
  },
  "zh-CN": {
    meta: {
      title: "小团队怎么管理生产环境：部署、运维、恢复都在一个面板",
      description:
        "给没有专职运维的小型技术团队：从 Git 部署、自动申请 HTTPS，出错时看得到原因，成员只能访问自己的项目，数据库每天备份、可以恢复。",
    },
    title: "没有专职运维，",
    accent: "也能管好生产环境。",
    lead: "服务已经有客户在用，团队里却没有人专门管服务器。Zeabur 开源版把部署、监控、权限和备份放在同一个面板，运行在你自己的服务器上。",
    start: "开始安装",
    pillars: [
      {
        name: "部署",
        title: "推送到 Git，服务就上线。",
        body: "从 GitHub 或任何 Git 仓库构建，每次推送都重新部署。应用配置之前，界面会先列出要改什么。",
        alt: "构建记录：每次推送的提交、状态和时间",
        items: [
          {
            title: "域名与 HTTPS",
            body: "填上域名，界面列出要添加的 DNS 记录，证书自动申请和续期。",
            link: "绑定域名",
            slug: "configure/domains",
          },
          {
            title: "现有的 Docker Compose",
            body: "粘贴 Compose 文件，逐个确认要创建的服务。",
            link: "导入 Compose",
            slug: "deploy/compose",
          },
          {
            title: "定时任务",
            body: "每晚对账、发送报表这类任务，和服务放在同一个项目。",
            link: "设置定时任务",
            slug: "deploy/cron-jobs",
          },
        ],
      },
      {
        name: "运维",
        title: "出错时，先看到原因。",
        body: "内存不够、镜像拉不下来、健康检查失败，服务页都会写出原因和处理办法。同一个原因造成的问题会合成一组。",
        alt: "服务概览写出 worker 反复崩溃，并附上怎么处理",
        items: [
          {
            title: "通知",
            body: "节点离线、备份失败，发送到 Slack、Discord、Telegram 或邮箱。",
            link: "设置通知",
            slug: "cluster/notifications",
          },
          {
            title: "成员权限",
            body: "每个项目分别选开发者或查看者。帮客户建站时，让每个客户只能看到自己的项目。",
            link: "邀请成员",
            slug: "cluster/members",
          },
          {
            title: "项目隔离",
            body: "开启隔离后，其他项目的服务连不进来。",
            link: "隔离项目",
            slug: "configure/projects",
          },
        ],
      },
      {
        name: "恢复",
        title: "改坏了、删错了，都有办法退回去。",
        body: "整个项目的备份会恢复成一个新项目，原来的项目不会变动。确认数据没问题，再把域名接过去。",
        alt: "从备份恢复 analytics 之前，先列出要新增的项目和不会变动的部分",
        items: [
          {
            title: "数据库备份",
            body: "每天备份到你选的 S3，保留几天由你决定。",
            link: "备份数据库",
            slug: "deploy/databases",
          },
          {
            title: "退回上一版",
            body: "新版有问题，从部署记录选一版退回去。",
            link: "回滚版本",
            slug: "configure/restart-rollback",
          },
          {
            title: "一台服务器坏掉",
            body: "三台服务器组成集群时，坏掉那台的服务约 6 分钟后会迁移到另外两台。",
            link: "添加节点",
            slug: "cluster/nodes",
          },
        ],
      },
    ],
    size: {
      title: "从一台服务器开始",
      head: ["你的情况", "服务器", "先装什么"],
      rows: [
        ["部署镜像、模板和数据库", "一台，2 GiB 内存", "K3s"],
        ["从 Git 构建", "一台，4 GiB 内存", "K3s"],
        ["坏一台也要继续服务", "三台，放在同一个地域", "RKE2"],
      ],
    },
    fit: {
      title: "你需要自建平台吗？",
      head: ["你想要的", "适合的做法"],
      rows: [
        ["代码上线就好，不想碰服务器", "Railway、Cloudflare 这类托管平台"],
        ["服务器、数据和成本都要自己掌握，但没有专职运维", "Zeabur 开源版"],
        ["平台的每一层都要按自己的方式设计", "直接用 Kubernetes，搭配 Argo CD 或 Flux"],
      ],
    },
  },
  en: {
    meta: {
      title: "Production for small teams: deploy, operate and recover in one dashboard",
      description:
        "For small technical teams without a dedicated DevOps engineer: deploy from Git with automatic HTTPS, see why a service failed, give each person only their projects, and restore from daily database backups.",
    },
    title: "Run production well",
    accent: "without a DevOps hire.",
    lead: "Customers already depend on your service, and nobody on the team looks after servers full time. Zeabur OSS puts deployment, monitoring, permissions, and backups in one dashboard on your own servers.",
    start: "Install Zeabur OSS",
    pillars: [
      {
        name: "Deploy",
        title: "Push to Git and it's live.",
        body: "Build from GitHub or any Git repository, and redeploy on every push. Before a setting is applied, the dashboard lists what will change.",
        alt: "Build history with each push's commit, status and time",
        items: [
          {
            title: "Domains and HTTPS",
            body: "Enter a domain and the dashboard lists the DNS records to add. Certificates are issued and renewed for you.",
            link: "Add a domain",
            slug: "configure/domains",
          },
          {
            title: "Your Docker Compose files",
            body: "Paste a Compose file and confirm each service before it is created.",
            link: "Import Compose",
            slug: "deploy/compose",
          },
          {
            title: "Scheduled jobs",
            body: "Keep nightly reconciliation or report emails in the same project as the service.",
            link: "Schedule a job",
            slug: "deploy/cron-jobs",
          },
        ],
      },
      {
        name: "Operate",
        title: "When something breaks, see why first.",
        body: "Out of memory, an image that won't pull, a failing health check: the service page states the cause and what to do. Problems with the same cause are grouped together.",
        alt: "The service overview says worker keeps crashing and what to do",
        items: [
          {
            title: "Alerts",
            body: "Alerts for offline nodes and failed backups go to Slack, Discord, Telegram, or email.",
            link: "Set up alerts",
            slug: "cluster/notifications",
          },
          {
            title: "Member permissions",
            body: "Make someone a developer or a viewer per project. If you host for clients, each client sees only their own project.",
            link: "Invite members",
            slug: "cluster/members",
          },
          {
            title: "Project isolation",
            body: "Once a project is isolated, services in other projects can't connect to it.",
            link: "Isolate a project",
            slug: "configure/projects",
          },
        ],
      },
      {
        name: "Recover",
        title: "Undo a bad change or a wrong delete.",
        body: "A project backup is restored as a new project, and the original stays as it is. Check the data, then point the domain at the new one.",
        alt: "Before restoring analytics from a backup, a list of what will be added and what stays the same",
        items: [
          {
            title: "Database backups",
            body: "Back up every day to the S3 storage you choose, and set how long to keep each copy.",
            link: "Back up a database",
            slug: "deploy/databases",
          },
          {
            title: "Go back a version",
            body: "If a release is bad, pick an earlier one from the deploy history.",
            link: "Roll back",
            slug: "configure/restart-rollback",
          },
          {
            title: "A server fails",
            body: "In a cluster of three servers, services on the failed one move to the other two after about 6 minutes.",
            link: "Add nodes",
            slug: "cluster/nodes",
          },
        ],
      },
    ],
    size: {
      title: "Start with one server",
      head: ["Your situation", "Servers", "Install"],
      rows: [
        ["Deploy images, templates and databases", "One, with 2 GiB of memory", "K3s"],
        ["Build from Git", "One, with 4 GiB of memory", "K3s"],
        ["Keep serving when one server fails", "Three, in the same region", "RKE2"],
      ],
    },
    fit: {
      title: "Do you need to self-host?",
      head: ["What you want", "What fits"],
      rows: [
        [
          "Get code online and never touch a server",
          "A hosted platform such as Railway or Cloudflare",
        ],
        ["Control servers, data and cost without a dedicated DevOps engineer", "Zeabur OSS"],
        [
          "Design every layer of the platform yourself",
          "Kubernetes directly, with Argo CD or Flux",
        ],
      ],
    },
  },
}
