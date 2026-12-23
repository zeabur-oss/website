import type { SiteLocale } from "../lib/urls.ts"

type Translation = Record<SiteLocale, string>
type Chapter = {
  photo: string
  taken: string
  caption: Translation
  events: { date: string; source?: string; text: Translation }[]
}

// Dashboard snapshots use sample data. Dates on the pictures identify the
// reconstructed version, not the release dates of nearby milestones.
export const timeline: Chapter[] = [
  {
    photo: "decCanvas",
    taken: "2022-12",
    caption: {
      "zh-TW": "專案畫布",
      "zh-CN": "项目画布",
      en: "Project canvas",
    },
    events: [
      {
        date: "2022-06",
        text: {
          "zh-TW": "Razzo 的第一個登入頁，只有標誌和 GitHub 登入按鈕。",
          "zh-CN": "Razzo 的第一个登录页，只有标志和 GitHub 登录按钮。",
          en: "Razzo began with a logo and a GitHub sign-in button.",
        },
      },
      {
        date: "2022-09",
        text: {
          "zh-TW": "Razzo 更名為 Zeabur。",
          "zh-CN": "Razzo 更名为 Zeabur。",
          en: "Razzo became Zeabur.",
        },
      },
      {
        date: "2022-12",
        text: {
          "zh-TW": "前端、API 和資料庫出現在同一張專案畫布上。",
          "zh-CN": "前端、API 和数据库出现在同一张项目画布上。",
          en: "The frontend, API and database shared one project canvas.",
        },
      },
    ],
  },
  {
    photo: "junShare",
    taken: "2023-06",
    caption: {
      "zh-TW": "分享範本",
      "zh-CN": "分享模板",
      en: "Sharing a template",
    },
    events: [
      {
        date: "2023-03",
        source: "/archive/changelog/announcing-zeabur-v1",
        text: {
          "zh-TW": "Zeabur v1.0 正式發布。",
          "zh-CN": "Zeabur v1.0 正式发布。",
          en: "Zeabur v1.0 launched.",
        },
      },
      {
        date: "2023-06",
        source: "/archive/changelog/deploy-template",
        text: {
          "zh-TW": "把整個專案做成範本，讓別人按一下就能部署。",
          "zh-CN": "把整个项目做成模板，让别人点一下就能部署。",
          en: "A template could deploy an entire project in one click.",
        },
      },
      {
        date: "2023-12",
        source: "/archive/changelog/deploy-local-project",
        text: {
          "zh-TW": "透過 Zeabur CLI，直接從電腦部署本機專案。",
          "zh-CN": "通过 Zeabur CLI 直接部署本地项目。",
          en: "The Zeabur CLI could deploy projects straight from your computer.",
        },
      },
    ],
  },
  {
    photo: "multiProgress",
    taken: "2024-07",
    caption: {
      "zh-TW": "多服務部署進度",
      "zh-CN": "多服务部署进度",
      en: "Deploying multiple services",
    },
    events: [
      {
        date: "2024-06",
        source: "/archive/changelog/auto-database-backup",
        text: {
          "zh-TW": "資料庫支援自動備份。",
          "zh-CN": "数据库支持自动备份。",
          en: "Automatic database backups arrived.",
        },
      },
      {
        date: "2024-07",
        text: {
          "zh-TW": "從控制台部署範本時，可以逐一查看每個服務的啟動進度。",
          "zh-CN": "从控制台部署模板时，可以逐一查看每个服务的启动进度。",
          en: "The dashboard showed the progress of each service in a template deployment.",
        },
      },
      {
        date: "2024-09",
        source: "/archive/changelog/export-project-as-template",
        text: {
          "zh-TW": "控制台可以把已經在跑的專案匯出成範本。",
          "zh-CN": "控制台可以把运行中的项目导出为模板。",
          en: "You could export a running project as a template.",
        },
      },
      {
        date: "2024-10",
        source: "/archive/changelog/dedicated-server",
        text: {
          "zh-TW": "第一次可以帶著自己的伺服器來 Zeabur 部署。",
          "zh-CN": "第一次可以用自己的服务器在 Zeabur 上部署。",
          en: "You could bring your own server to Zeabur.",
        },
      },
    ],
  },
  {
    photo: "betaReady",
    taken: "2025-06",
    caption: {
      "zh-TW": "Agent Beta 首頁",
      "zh-CN": "Agent Beta 首页",
      en: "Agent beta home screen",
    },
    events: [
      {
        date: "2025-06",
        text: {
          "zh-TW": "Agent Beta 在首頁問你「想部署什麼？」",
          "zh-CN": "Agent Beta 在首页问你「想部署什么？」",
          en: "The Agent beta asked, “What can I help you deploy?”",
        },
      },
      {
        date: "2025-08",
        source: "/archive/changelog/project-migration",
        text: {
          "zh-TW": "專案可以跨區域複製。",
          "zh-CN": "项目可以跨区域复制。",
          en: "Project copies could cross regions.",
        },
      },
      {
        date: "2025-09",
        source: "/archive/changelog/agent-v2",
        text: {
          "zh-TW": "Agent V2 發布，打開服務就能向 Agent 提問。",
          "zh-CN": "Agent V2 发布，打开服务就能向 Agent 提问。",
          en: "Agent V2 put the conversation alongside your service.",
        },
      },
      {
        date: "2025-11",
        source: "/archive/changelog/aihub",
        text: {
          "zh-TW": "AI Hub 上線，開發者能用一把 API 金鑰串接多個模型。",
          "zh-CN": "AI Hub 上线，开发者能用一个 API 密钥接入多个模型。",
          en: "AI Hub launched with one API key for multiple models.",
        },
      },
    ],
  },
  {
    photo: "z-send",
    taken: "2026-03",
    caption: {
      "zh-TW": "Zeabur Email 寄件紀錄",
      "zh-CN": "Zeabur Email 发件记录",
      en: "Zeabur Email delivery history",
    },
    events: [
      {
        date: "2026-03",
        source: "/archive/changelog/zeabur-email-public-test",
        text: {
          "zh-TW": "Zeabur Email 開放公測。",
          "zh-CN": "Zeabur Email 开放公测。",
          en: "Zeabur Email entered public beta.",
        },
      },
      {
        date: "2026-03",
        source: "/archive/changelog/wonder-mesh",
        text: {
          "zh-TW": "Wonder Mesh 讓沒有公網 IP 的裝置也能部署服務。",
          "zh-CN": "Wonder Mesh 让没有公网 IP 的设备也能部署服务。",
          en: "Wonder Mesh brought devices without a public IP into Zeabur.",
        },
      },
      {
        date: "2026-04",
        source: "/archive/changelog/dedicated-cluster",
        text: {
          "zh-TW": "從單台主機擴展到多節點 Kubernetes 叢集。",
          "zh-CN": "从单台服务器扩展到多节点 Kubernetes 集群。",
          en: "Zeabur expanded from individual servers to multi-node Kubernetes clusters.",
        },
      },
      {
        date: "2026-05",
        source: "/archive/changelog/app-gateway",
        text: {
          "zh-TW": "Gateway 讓同一個專案的服務共用一個入口。",
          "zh-CN": "Gateway 让同一个项目的服务共用一个入口。",
          en: "Gateway gave services in a project a shared entry point.",
        },
      },
      {
        date: "2026-06",
        source: "/archive/changelog/high-availability",
        text: {
          "zh-TW": "高可用部署上線，同一個服務能同時運行多個副本。",
          "zh-CN": "高可用部署上线，同一个服务能同时运行多个副本。",
          en: "High availability let a service run multiple replicas.",
        },
      },
      {
        date: "2026-07",
        source: "/archive/changelog/zeabur-os",
        text: {
          "zh-TW": "購買或重裝伺服器時，可以自己選擇作業系統。",
          "zh-CN": "购买或重装服务器时，可以自己选择操作系统。",
          en: "You could choose the operating system when buying or reinstalling a server.",
        },
      },
    ],
  },
  {
    photo: "guideBanner26",
    taken: "2026-10",
    caption: {
      "zh-TW": "專案列表上的遷移指南",
      "zh-CN": "项目列表上的迁移指南",
      en: "Migration guide above the project list",
    },
    events: [
      {
        date: "2026-08",
        source: "/archive/blog/august-2026-security-incident",
        text: {
          "zh-TW": "資安事件導致部分帳號資料和專案環境變數外洩。",
          "zh-CN": "安全事件导致部分账号数据和项目环境变量泄露。",
          en: "A security breach exposed account data and project environment variables.",
        },
      },
      {
        date: "2026-09",
        source: "/archive/changelog/aihub-shutdown",
        text: {
          "zh-TW": "Zeabur 宣布 AI Hub 永久停服，並退還餘額。",
          "zh-CN": "Zeabur 宣布 AI Hub 永久停止服务，并退还余额。",
          en: "Zeabur confirmed the permanent closure of AI Hub and refunded balances.",
        },
      },
      {
        date: "2026-10",
        source: "/archive/blog/zeabur-is-shutting-down",
        text: {
          "zh-TW": "第二次資安事件後，Zeabur 於 10 月 17 日宣布將結束託管服務。",
          "zh-CN": "第二次安全事件后，Zeabur 于 10 月 17 日宣布将停止托管服务。",
          en: "After a second breach, Zeabur announced on October 17 that hosting would end.",
        },
      },
      {
        date: "2026-10",
        source: "/blog/rebuilding-zeabur",
        text: {
          "zh-TW":
            "10 月 28 日，團隊公開介紹 Zeabur 開源版。你可以在自己的伺服器或 Kubernetes 叢集上架設 Zeabur。",
          "zh-CN":
            "10 月 28 日，团队公开介绍 Zeabur 开源版。你可以在自己的服务器或 Kubernetes 集群上自建 Zeabur。",
          en: "On October 28, the team introduced Zeabur OSS, a self-hosted edition for your own server or Kubernetes cluster.",
        },
      },
      {
        date: "2026-11",
        source: "/archive/blog/migrate-to-zeabur-oss",
        text: {
          "zh-TW": "團隊發布遷移指南，協助使用者在自己的伺服器上運行 Zeabur 開源版。",
          "zh-CN": "团队发布迁移指南，帮助用户在自己的服务器上运行 Zeabur 开源版。",
          en: "The team published a guide to moving services to Zeabur OSS on your own server.",
        },
      },
      {
        date: "2026-12",
        source: "/archive/blog/zeabur-is-shutting-down",
        text: {
          "zh-TW": "依停運公告，所有專用伺服器和共享叢集將於 12 月 31 日停止服務。",
          "zh-CN": "按停运公告，所有专用服务器和共享集群将于 12 月 31 日停止服务。",
          en: "The shutdown notice set December 31 as the final day for dedicated servers and shared clusters.",
        },
      },
    ],
  },
]

export const stories: Record<string, { language: string; thanks: string; note: string }> = {
  "zh-TW": {
    language: "繁體中文",
    thanks: "謝謝你曾把專案交給 Zeabur。",
    note: "這是 Zeabur 託管版的封存文章，已停止更新。文中的操作方式可能不適用於開源版。",
  },
  "zh-CN": {
    language: "简体中文",
    thanks: "谢谢你曾把项目交给 Zeabur。",
    note: "这是 Zeabur 托管版的历史文章，已停止更新。文中的操作方式可能不适用于开源版。",
  },
  en: {
    language: "English",
    thanks: "Thank you for giving your projects a home here.",
    note: "Archived from the hosted version of Zeabur. This article is no longer maintained and may not apply to Zeabur OSS.",
  },
}
