import type { SiteLocale } from "../../lib/urls.ts"
import { docsMarkdown, type PageBase } from "../page-copy.ts"

type Item = { title: string; body: string }

export type FromZeaburCopy = PageBase & {
  prompt: string
  why: {
    title: string
    /** In the order of the drawings: your data, no fees, the same way of working, AI moves it. */
    items: [Item, Item, Item, Item]
    /** What works the same way, as tags under the third item. */
    same: string[]
  }
  compare: {
    title: string
    /** Column headings: the option, where services run, who looks after the servers, what you pay. */
    head: [string, string, string, string]
    rows: [string, string, string, string][]
    note: string
  }
  steps: { title: string; items: Item[]; you: string }
  faq: { title: string; items: { q: string; a: string }[] }
  guide: string
}

const prompt = (locale: SiteLocale, text: string) =>
  text.replace("{doc}", docsMarkdown(locale, "get-started/from-zeabur-com"))

export const fromZeaburCopy: Record<SiteLocale, FromZeaburCopy> = {
  "zh-TW": {
    meta: {
      title: "Zeabur 停止營運後搬去哪？替代方案比較與搬家方式",
      description:
        "Zeabur 在 2026 年 12 月 31 日停止營運。比較 Zeabur 開源版、Coolify、Render、Railway 和 Fly.io，再用 Claude Code 或 Codex 把服務和資料搬到自己的主機。",
    },
    title: "Zeabur 停止營運，",
    accent: "把服務搬到自己的主機。",
    lead: "以前的 Zeabur 在 2026 年 12 月 31 日關閉。Zeabur 開源版的專案、服務、網域、變數和範本，用法和以前一樣，只是改在你自己的主機上執行。",
    prompt: prompt(
      "zh-TW",
      "讀 {doc}，把我在以前的 Zeabur 上的服務搬到我自己伺服器上的 Zeabur 開源版。",
    ),
    why: {
      title: "為什麼搬到 Zeabur 開源版",
      items: [
        {
          title: "資料在你自己的主機上",
          body: "服務和資料庫都在你租的主機上執行，備份要存到哪裡也由你決定。",
        },
        {
          title: "不收費，也沒有用量計費",
          body: "Zeabur 開源版不收費。主機和備份儲存空間的費用，付給你選的服務商。",
        },
        {
          title: "用法和以前一樣",
          body: "一樣用專案、服務和範本，從 Git、映像檔或範本部署。搬家時服務會在新主機上重建。",
        },
        {
          title: "交給 AI 搬家",
          body: "把上面那句話貼給 Claude Code 或 Codex，它會照搬家指南一步步做。付款由你在服務商的頁面完成，每次改動新主機之前，它都會先問你。",
        },
      ],
      same: [
        "專案",
        "從 Git 部署",
        "Docker 映像檔",
        "Docker Compose",
        "範本",
        "資料庫備份與還原",
        "網域與 HTTPS",
        "環境變數",
        "日誌",
        "回到上一版",
      ],
    },
    compare: {
      title: "Zeabur 替代方案比較",
      head: ["方案", "服務在哪裡執行", "誰維護主機", "費用"],
      rows: [
        [
          "Zeabur 開源版",
          "你自己的主機",
          "你或你的團隊",
          "Zeabur 開源版不收費。主機等基礎設施的費用付給服務商",
        ],
        [
          "Coolify",
          "你自己的主機",
          "你或你的團隊",
          "自架不收費，只付主機費用。另有付費的 Coolify Cloud 代管控制台，執行服務的主機仍由你維護",
        ],
        ["Render、Railway、Fly.io", "平台的主機", "平台", "依方案或用量付費給平台，部分有免費額度"],
      ],
      note: "不想自己維護主機，選由平台提供主機的服務。想沿用 Zeabur 的專案和範本，又要資料在自己手上，選 Zeabur 開源版：專案、服務和範本的用法一樣，還有一份給 AI 照著做的搬家指南。",
    },
    steps: {
      title: "AI 怎麼幫你搬",
      items: [
        { title: "列出服務", body: "列出專案、服務、變數、資料庫和網域，並匯出資料。" },
        {
          title: "準備主機",
          body: "已有空的主機就用那台。要新租的話，它列出方案、地區和每月價格，你同意後在服務商的頁面付款。",
        },
        {
          title: "重建服務",
          body: "裝好 Zeabur 開源版，重建你選的服務，還原資料庫和磁碟的資料。網頁服務用臨時網址測試，再請你確認。",
        },
        {
          title: "切換",
          body: "你同意後停掉舊的應用程式服務，資料庫保持執行，最後同步一次資料。網域的 DNS 由你指到新主機。",
        },
      ],
      you: "舊服務還沒刪、方案也還沒到期，就能把 DNS 改回去、重新啟動舊服務來切回去。切換後寫進新主機的資料，要先複製回去。",
    },
    faq: {
      title: "常見問題",
      items: [
        {
          q: "Zeabur 什麼時候停止營運？",
          a: "以前的 Zeabur 在 2026 年 12 月 31 日關閉。你的方案可能更早到期，以自己的到期日安排搬家。",
        },
        {
          q: "有和 Zeabur 用法一樣的替代方案嗎？",
          a: "Zeabur 開源版。專案、服務、網域、變數和範本的用法一樣，差別是在你自己的主機上執行，由你維護。",
        },
        {
          q: "Zeabur 開源版要錢嗎？",
          a: "不收費，也沒有用量計費。主機和 S3 備份等基礎設施的費用，付給你選的服務商。",
        },
        {
          q: "主機要多大？",
          a: "服務在以前的 Zeabur 上用掉多少記憶體，新主機就要放得下。另外 K3s 約需 1900 MiB，也要留一些給 Zeabur 開源版。要從 Git 建置，至少 4 GiB。磁碟至少空出 30 GiB，再加上要搬的資料，並留些餘裕。",
        },
        {
          q: "資料庫和磁碟的資料會一起搬嗎？",
          a: "會。你選好要搬的服務，AI 就匯出這些服務的資料庫和磁碟資料，在新主機上還原，測試過、你也確認後才切換。",
        },
        {
          q: "不想自己維護主機怎麼辦？",
          a: "選 Render、Railway 或 Fly.io 這類由平台提供主機的服務。用 Zeabur 開源版，升級、備份和主機都由你或你的團隊負責。",
        },
      ],
    },
    guide: "搬家指南",
  },
  "zh-CN": {
    meta: {
      title: "Zeabur 停止运营后迁到哪？替代方案对比与迁移方法",
      description:
        "Zeabur 在 2026 年 12 月 31 日停止运营。对比 Zeabur 开源版、Coolify、Render、Railway 和 Fly.io，再用 Claude Code 或 Codex 把服务和数据迁到自己的服务器。",
    },
    title: "Zeabur 停止运营，",
    accent: "把服务迁到自己的服务器。",
    lead: "以前的 Zeabur 在 2026 年 12 月 31 日关闭。Zeabur 开源版的项目、服务、域名、变量和模板，用法和以前一样，只是运行在你自己的服务器上。",
    prompt: prompt(
      "zh-CN",
      "读 {doc}，把我在以前的 Zeabur 上的服务迁到我自己服务器上的 Zeabur 开源版。",
    ),
    why: {
      title: "为什么迁到 Zeabur 开源版",
      items: [
        {
          title: "数据在你自己的服务器上",
          body: "服务和数据库都在你租的服务器上运行，备份存到哪里也由你决定。",
        },
        {
          title: "不收费，也没有按用量计费",
          body: "Zeabur 开源版不收费。服务器和备份存储的费用，付给你选的云服务商。",
        },
        {
          title: "用法和以前一样",
          body: "一样用项目、服务和模板，从 Git、镜像或模板部署。迁移时服务会在新服务器上重建。",
        },
        {
          title: "交给 AI 迁移",
          body: "把上面那句话贴给 Claude Code 或 Codex，它会照着迁移指南一步步做。付款由你在云服务商的页面完成，每次改动新服务器之前，它都会先问你。",
        },
      ],
      same: [
        "项目",
        "从 Git 部署",
        "Docker 镜像",
        "Docker Compose",
        "模板",
        "数据库备份与恢复",
        "域名与 HTTPS",
        "环境变量",
        "日志",
        "回到上一个版本",
      ],
    },
    compare: {
      title: "Zeabur 替代方案对比",
      head: ["方案", "服务运行在哪里", "谁维护服务器", "费用"],
      rows: [
        [
          "Zeabur 开源版",
          "你自己的服务器",
          "你或你的团队",
          "Zeabur 开源版不收费。服务器等基础设施的费用付给云服务商",
        ],
        [
          "Coolify",
          "你自己的服务器",
          "你或你的团队",
          "自托管不收费，只付服务器费用。另有付费的 Coolify Cloud 托管控制台，运行服务的服务器仍由你维护",
        ],
        [
          "Render、Railway、Fly.io",
          "平台的服务器",
          "平台",
          "按套餐或用量向平台付费，部分有免费额度",
        ],
      ],
      note: "不想自己维护服务器，选由平台提供服务器的服务。想沿用 Zeabur 的项目和模板，又要数据在自己手上，选 Zeabur 开源版：项目、服务和模板的用法一样，还有一份给 AI 照着做的迁移指南。",
    },
    steps: {
      title: "AI 怎么帮你迁移",
      items: [
        { title: "列出服务", body: "列出项目、服务、变量、数据库和域名，并导出数据。" },
        {
          title: "准备服务器",
          body: "已有空的服务器就用那台。要新买的话，它列出套餐、地区和月费，你同意后在云服务商的页面付款。",
        },
        {
          title: "重建服务",
          body: "装好 Zeabur 开源版，重建你选的服务，恢复数据库和磁盘的数据。Web 服务用临时地址测试，再请你确认。",
        },
        {
          title: "切换",
          body: "你同意后停掉旧的应用服务，数据库保持运行，最后同步一次数据。域名的 DNS 由你指向新服务器。",
        },
      ],
      you: "旧服务还没删、套餐也还没到期，就能把 DNS 改回去、重启旧服务来切回去。切换后写进新服务器的数据，要先复制回去。",
    },
    faq: {
      title: "常见问题",
      items: [
        {
          q: "Zeabur 什么时候停止运营？",
          a: "以前的 Zeabur 在 2026 年 12 月 31 日关闭。你的套餐可能更早到期，按自己的到期日安排迁移。",
        },
        {
          q: "有和 Zeabur 用法一样的替代方案吗？",
          a: "Zeabur 开源版。项目、服务、域名、变量和模板的用法一样，区别是运行在你自己的服务器上，由你维护。",
        },
        {
          q: "Zeabur 开源版要钱吗？",
          a: "不收费，也没有按用量计费。服务器和 S3 备份等基础设施的费用，付给你选的云服务商。",
        },
        {
          q: "服务器需要什么配置？",
          a: "服务在以前的 Zeabur 上用掉多少内存，新服务器就要放得下。另外 K3s 约需 1900 MiB，也要给 Zeabur 开源版留一些。要从 Git 构建，至少 4 GiB。磁盘至少空出 30 GiB，再加上要迁移的数据，并留些余量。",
        },
        {
          q: "数据库和磁盘的数据会一起迁移吗？",
          a: "会。你选好要迁移的服务，AI 就导出这些服务的数据库和磁盘数据，在新服务器上恢复，测试通过、你也确认后才切换。",
        },
        {
          q: "不想自己维护服务器怎么办？",
          a: "选 Render、Railway 或 Fly.io 这类由平台提供服务器的服务。用 Zeabur 开源版，升级、备份和服务器都由你或你的团队负责。",
        },
      ],
    },
    guide: "迁移指南",
  },
  en: {
    meta: {
      title: "Zeabur is shutting down: alternatives and how to move",
      description:
        "Zeabur shuts down on December 31, 2026. Compare Zeabur OSS, Coolify, Render, Railway, and Fly.io, then move your services and data to your own server with Claude Code or Codex.",
    },
    title: "Zeabur is shutting down.",
    accent: "Move your services to your own server.",
    lead: "The old Zeabur closes on December 31, 2026. Zeabur OSS works the same way for projects, services, domains, variables, and templates, but runs on your own server.",
    prompt: prompt(
      "en",
      "Read {doc} and move my services from the old Zeabur to Zeabur OSS on my own server.",
    ),
    why: {
      title: "Why move to Zeabur OSS",
      items: [
        {
          title: "Your data stays on your server",
          body: "Services and databases run on the server you rent, and you choose where backups go.",
        },
        {
          title: "No fees and no usage billing",
          body: "Zeabur OSS is free. You pay your provider for the server and backup storage.",
        },
        {
          title: "It works the way you know",
          body: "You still work with projects, services, and templates, and deploy from Git, images, or templates. The move rebuilds your services on the new server.",
        },
        {
          title: "Let AI do the move",
          body: "Paste the line above into Claude Code or Codex, and it follows the migration guide step by step. You pay on the provider's own page, and it asks you before each change to the new server.",
        },
      ],
      same: [
        "Projects",
        "Deploy from Git",
        "Docker images",
        "Docker Compose",
        "Templates",
        "Database backup and restore",
        "Domains and HTTPS",
        "Environment variables",
        "Logs",
        "Rollback",
      ],
    },
    compare: {
      title: "Zeabur alternatives compared",
      head: ["Option", "Where services run", "Who looks after the servers", "What you pay"],
      rows: [
        [
          "Zeabur OSS",
          "Your own server",
          "You or your team",
          "No Zeabur OSS fee. You pay your provider for the infrastructure",
        ],
        [
          "Coolify",
          "Your own server",
          "You or your team",
          "Nothing when self-hosted; you pay for the server. Coolify Cloud runs the panel for a fee, and you still look after the servers your apps run on",
        ],
        [
          "Render, Railway, Fly.io",
          "The platform's servers",
          "The platform",
          "The platform charges by plan or usage; some have a free allowance",
        ],
      ],
      note: "If you do not want to look after a server, pick a platform that runs your services on its own servers. If you want to keep Zeabur's projects and templates and keep your data on your own server, pick Zeabur OSS: projects, services, and templates work the same way, and a migration guide tells an AI agent each step.",
    },
    steps: {
      title: "How the AI moves your services",
      items: [
        {
          title: "List your services",
          body: "It lists projects, services, variables, databases, and domains, and exports the data.",
        },
        {
          title: "Prepare a server",
          body: "It uses an empty server if you have one. For a new one, it lists the plan, region, and monthly price, and you pay on the provider's page after you agree.",
        },
        {
          title: "Rebuild your services",
          body: "It installs Zeabur OSS, rebuilds the services you chose, and restores their database and disk data. It tests web services on a temporary address, then asks you to check.",
        },
        {
          title: "Switch over",
          body: "When you agree, it stops the old app services, keeps the databases running, and syncs the data one last time. You point your domain's DNS at the new server.",
        },
      ],
      you: "While the old services exist and your plan is active, you can switch back: restore the DNS records and restart the old services. Copy back any data written to the new server first.",
    },
    faq: {
      title: "Questions",
      items: [
        {
          q: "When does Zeabur shut down?",
          a: "The old Zeabur closes on December 31, 2026. Your plan may end earlier, so plan the move around your own end date.",
        },
        {
          q: "Is there an alternative that works like Zeabur?",
          a: "Zeabur OSS. Projects, services, domains, variables, and templates work the same way. The difference is that it runs on your own server and you look after it.",
        },
        {
          q: "Does Zeabur OSS cost anything?",
          a: "No, and there is no usage billing. You pay your provider for the infrastructure, such as the server and S3 backup storage.",
        },
        {
          q: "How big a server do I need?",
          a: "Enough memory for what your services used on the old Zeabur, plus about 1900 MiB for K3s and some room for Zeabur OSS. To build from Git, use at least 4 GiB. Keep at least 30 GiB of disk free, plus the size of the data you move and some spare room.",
        },
        {
          q: "Do database and disk data move too?",
          a: "Yes. The AI exports the database and disk data of the services you chose, restores it on the new server, and switches over only after the tests pass and you agree.",
        },
        {
          q: "What if I do not want to look after a server?",
          a: "Pick a platform that runs your services on its own servers, such as Render, Railway, or Fly.io. With Zeabur OSS, you or your team handle upgrades, backups and the server.",
        },
      ],
    },
    guide: "Migration guide",
  },
}
