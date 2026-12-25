import type { SiteLocale } from "../../lib/urls.ts"
import type { PageBase } from "../page-copy.ts"

type Item = { title: string; body: string; link: string; slug: string }
type Pillar = { title: string; body: string; alt: string; items: Item[] }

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
    title: "沒有專職維運的團隊，",
    accent: "怎麼管正式環境",
    lead: "在自己的主機裝上 Zeabur 開源版，就能用同一個面板管好部署、監控、權限和備份。",
    start: "開始安裝",
    pillars: [
      {
        title: "從 Git 部署",
        body: "接上 GitHub 或任何 Git 儲存庫後，每次推送都會重新建置並部署，套用設定前畫面也會先列出要改哪些內容。",
        alt: "建置紀錄：每次推送的 commit、狀態和時間",
        items: [
          {
            title: "填上網域就有 HTTPS",
            body: "輸入網域後，畫面會列出要加的 DNS 紀錄，接著自動申請並更新憑證。",
            link: "加上網域",
            slug: "configure/domains",
          },
          {
            title: "直接匯入既有的 Docker Compose",
            body: "貼上現有的 Compose 檔，再逐一確認要建立的服務。",
            link: "匯入 Compose",
            slug: "deploy/compose",
          },
          {
            title: "例行排程跟服務一起管",
            body: "每晚對帳、寄報表這類排程工作，可以直接跟服務放在同一個專案裡。",
            link: "設定排程",
            slug: "deploy/cron-jobs",
          },
        ],
      },
      {
        title: "查看出錯的原因和處理方式",
        body: "碰到記憶體不夠、映像檔拉不下來或健康檢查失敗，服務頁都會寫出原因和處理方式，同一個原因造成的問題也會合成一組。",
        alt: "服務概覽寫出 worker 反覆崩潰，附上怎麼處理",
        items: [
          {
            title: "節點離線或備份失敗會通知你",
            body: "異常通知可以直接送到 Slack、Discord、Telegram 或信箱。",
            link: "設定通知",
            slug: "cluster/notifications",
          },
          {
            title: "成員只碰得到自己的專案",
            body: "每個專案都能分別設定開發者或檢視者，幫客戶架站時也能讓每個客戶只看得到自己的專案。",
            link: "邀請成員",
            slug: "cluster/members",
          },
          {
            title: "隔離不同專案的服務",
            body: "開啟專案隔離後，其他專案的服務就連不進來。",
            link: "隔離專案",
            slug: "configure/projects",
          },
        ],
      },
      {
        title: "從備份還原或退回上一版",
        body: "專案的備份會還原成一個新專案，原本的專案不會變動，確認沒問題後再把網域接過去。這份備份不含資料庫的資料和磁碟裡的檔案，這兩種要另外設定備份。",
        alt: "從備份還原 analytics 之前，先列出要新增的專案和不會變動的部分",
        items: [
          {
            title: "資料庫每天備份到自己的 S3",
            body: "備份可以存到你自選的 S3，要保留幾天也由你決定。",
            link: "備份資料庫",
            slug: "deploy/databases",
          },
          {
            title: "新版有問題就退回上一版",
            body: "從部署紀錄選一個舊版本就能退回去。",
            link: "退回版本",
            slug: "configure/restart-rollback",
          },
          {
            title: "一台主機故障時，服務會移到別台",
            body: "三台主機組成叢集時，其中一台壞掉約 6 分鐘後，上面的服務就會移到另外兩台，資料存在那台主機上的除外。",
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
        "给没有专职运维的小型技术团队：从 Git 部署、自动申请 HTTPS，出错时能看到原因，成员只能访问自己的项目，数据库每天备份、可以恢复。",
    },
    title: "没有专职运维的团队，",
    accent: "怎么管理生产环境",
    lead: "在自己的服务器上装好 Zeabur 开源版，就能用同一个面板管好部署、监控、权限和备份。",
    start: "开始安装",
    pillars: [
      {
        title: "从 Git 部署",
        body: "接入 GitHub 或任何 Git 仓库后，每次推送都会重新构建并部署，应用配置前界面也会先列出要改哪些内容。",
        alt: "构建记录：每次推送的提交、状态和时间",
        items: [
          {
            title: "填上域名就有 HTTPS",
            body: "输入域名后，界面会列出要添加的 DNS 记录，接着自动申请和续期证书。",
            link: "绑定域名",
            slug: "configure/domains",
          },
          {
            title: "直接导入现有的 Docker Compose",
            body: "粘贴现有的 Compose 文件，再逐个确认要创建的服务。",
            link: "导入 Compose",
            slug: "deploy/compose",
          },
          {
            title: "定时任务跟服务一起管",
            body: "每晚对账、发送报表这类定时任务，可以直接跟服务放在同一个项目里。",
            link: "设置定时任务",
            slug: "deploy/cron-jobs",
          },
        ],
      },
      {
        title: "查看出错的原因和处理办法",
        body: "碰到内存不够、镜像拉不下来或健康检查失败，服务页都会提示原因和处理办法，同一个原因造成的问题也会归为一组。",
        alt: "服务概览提示 worker 反复崩溃，并附上处理办法",
        items: [
          {
            title: "节点离线或备份失败会通知你",
            body: "异常通知可以直接发到 Slack、Discord、Telegram 或邮箱。",
            link: "设置通知",
            slug: "cluster/notifications",
          },
          {
            title: "成员只能访问自己的项目",
            body: "每个项目都能分别设置开发者或查看者，帮客户建站时也能让每个客户只能看到自己的项目。",
            link: "邀请成员",
            slug: "cluster/members",
          },
          {
            title: "隔离不同项目的服务",
            body: "开启项目隔离后，其他项目的服务就连不进来。",
            link: "隔离项目",
            slug: "configure/projects",
          },
        ],
      },
      {
        title: "从备份恢复或退回上一版",
        body: "项目的备份会恢复成一个新项目，原来的项目不会变动，确认没问题后再把域名接过去。这份备份不含数据库的数据和磁盘里的文件，这两种要另外设置备份。",
        alt: "从备份恢复 analytics 之前，先列出要新增的项目和不会变动的部分",
        items: [
          {
            title: "数据库每天备份到自己的 S3",
            body: "备份可以存到你选的 S3，要保留几天也由你决定。",
            link: "备份数据库",
            slug: "deploy/databases",
          },
          {
            title: "新版有问题就退回上一版",
            body: "从部署记录选一个旧版本就能退回去。",
            link: "退回版本",
            slug: "configure/restart-rollback",
          },
          {
            title: "一台服务器宕机，服务会迁到其他节点",
            body: "三台服务器组成集群，其中一台宕机约 6 分钟后，上面的服务就会迁移到另外两台，数据存在那台服务器上的除外。",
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
      title: "Small-team production: deploy, operate, and recover in one dashboard",
      description:
        "Deploy from Git with automatic HTTPS, see why a service failed, limit members to their projects, and restore daily database backups without a DevOps engineer.",
    },
    title: "Run production",
    accent: "without a DevOps hire",
    lead: "Your customers already depend on your service. Deploy, monitor, manage permissions, and run backups from one dashboard on your own servers.",
    start: "Install Zeabur OSS",
    pillars: [
      {
        title: "Deploy from Git",
        body: "Build from GitHub or any Git repo and redeploy on every push. Review what will change before the dashboard applies a setting.",
        alt: "Build history with each push's commit, status and time",
        items: [
          {
            title: "Add a domain, get HTTPS",
            body: "Enter a domain to see the DNS records to add. The dashboard issues and renews certificates automatically.",
            link: "Add a domain",
            slug: "configure/domains",
          },
          {
            title: "Docker Compose files",
            body: "Paste a Compose file and confirm each service before creating it.",
            link: "Import Compose",
            slug: "deploy/compose",
          },
          {
            title: "Scheduled jobs",
            body: "Run nightly reconciliation or report emails in the same project as the service.",
            link: "Schedule a job",
            slug: "deploy/cron-jobs",
          },
        ],
      },
      {
        title: "See why a service broke",
        body: "For out-of-memory errors, failed image pulls, or failing health checks, the service page groups related issues and shows the cause and next step.",
        alt: "The service overview says worker keeps crashing and what to do",
        items: [
          {
            title: "Get alerted when a node or backup fails",
            body: "Send offline-node and failed-backup notifications to Slack, Discord, Telegram, or email.",
            link: "Set up alerts",
            slug: "cluster/notifications",
          },
          {
            title: "Limit members to their own projects",
            body: "Assign developer or viewer roles per project. If you host for clients, each client sees only their own project.",
            link: "Invite members",
            slug: "cluster/members",
          },
          {
            title: "Project isolation",
            body: "Block services in other projects from connecting to yours.",
            link: "Isolate a project",
            slug: "configure/projects",
          },
        ],
      },
      {
        title: "Restore a backup or roll back",
        body: "Restore a project backup as a new project while leaving the original untouched. Check it, then point your domain at the new one. Project backups don't include database data or files on disks, so back those up separately.",
        alt: "Before restoring analytics from a backup, a list of what will be added and what stays the same",
        items: [
          {
            title: "Back up databases to your own S3 every day",
            body: "Run daily backups to your S3 storage and choose how long to keep each copy.",
            link: "Back up a database",
            slug: "deploy/databases",
          },
          {
            title: "Roll back a bad deploy",
            body: "Pick an earlier release from deploy history to undo a bad deploy.",
            link: "Roll back a release",
            slug: "configure/restart-rollback",
          },
          {
            title: "Move services off a failed server",
            body: "In a three-server cluster, services move off a failed server to the other two in about 6 minutes, except those that store data on it.",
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
