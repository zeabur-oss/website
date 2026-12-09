import type { SiteLocale } from "../../lib/urls.ts"
import { docsMarkdown, type PageBase } from "../page-copy.ts"

type Item = { title: string; body: string }

export type FromZeaburCopy = PageBase & {
  prompt: string
  same: { title: string; items: string[] }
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
    accent: "服務搬到自己的主機。",
    lead: "以前的 Zeabur 在 2026 年 12 月 31 日關閉。Zeabur 開源版的專案、服務、網域、變數和範本，用法和以前一樣，只是跑在你自己的主機上。",
    prompt: prompt(
      "zh-TW",
      "讀 {doc}，把我在以前的 Zeabur 上的服務搬到我自己伺服器上的 Zeabur 開源版。",
    ),
    same: {
      title: "用法和以前一樣的地方",
      items: [
        "建立專案，把相關的服務放在一起",
        "從 Git 儲存庫、Docker 映像檔或 Docker Compose 部署",
        "從範本一鍵部署",
        "建立、備份和還原資料庫",
        "加上網域，自動申請 HTTPS 憑證",
        "設定環境變數、看日誌、回到上一版",
      ],
    },
    compare: {
      title: "Zeabur 替代方案比較",
      head: ["方案", "服務跑在哪裡", "誰維護主機", "費用"],
      rows: [
        ["Zeabur 開源版", "你自己的主機", "你或你的團隊", "不收費。只付主機費用給你選的服務商"],
        [
          "Coolify",
          "你自己的主機",
          "你或你的團隊",
          "自架不收費，只付主機費用。也有付費的代管控制台",
        ],
        ["Render、Railway、Fly.io", "平台的主機", "平台", "依服務規格或用量付費給平台"],
      ],
      note: "不想自己維護主機，選代管平台。想留在 Zeabur 的專案和範本，又要資料在自己手上，選 Zeabur 開源版：專案、服務和範本對得上，有一份給 AI 照著做的搬家指南。",
    },
    steps: {
      title: "AI 怎麼幫你搬",
      items: [
        { title: "列出服務", body: "列出專案、服務、變數、資料庫和網域，並匯出資料。" },
        { title: "準備主機", body: "寫出主機的方案、地區和每月價格，你同意並付款後才建立。" },
        {
          title: "重建服務",
          body: "裝好 Zeabur 開源版，重建每個服務，還原資料庫和磁碟的資料，再用臨時網址測試。",
        },
        { title: "切換", body: "你同意後停掉舊服務，最後同步一次資料。網域的 DNS 由你修改。" },
      ],
      you: "你刪除舊服務之前，舊服務都還在，可以切回去。",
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
          a: "Zeabur 開源版。專案、服務、網域、變數和範本的用法一樣，差別是跑在你自己的主機上，由你維護。",
        },
        {
          q: "Zeabur 開源版要錢嗎？",
          a: "不收費，也沒有用量計費。你只付主機費用給你選的服務商。",
        },
        {
          q: "主機要多大？",
          a: "服務在以前的 Zeabur 上用掉多少記憶體，新主機就要放得下。另外 K3s 約需 1.9 GB，也要留一些給 Zeabur 開源版。要從 Git 建置，至少用 4 GB。磁碟至少空出 30 GB，再加上要搬的資料。",
        },
        {
          q: "資料庫和磁碟的資料會一起搬嗎？",
          a: "會。AI 匯出資料庫和磁碟的資料，在新主機上還原，測試過才切換。",
        },
        {
          q: "不想自己維護主機怎麼辦？",
          a: "選 Render、Railway 或 Fly.io 這類代管平台。用 Zeabur 開源版，升級、備份和主機都由你或你的團隊負責。",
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
    accent: "服务迁到自己的服务器。",
    lead: "以前的 Zeabur 在 2026 年 12 月 31 日关闭。Zeabur 开源版的项目、服务、域名、变量和模板，用法和以前一样，只是运行在你自己的服务器上。",
    prompt: prompt(
      "zh-CN",
      "读 {doc}，把我在以前的 Zeabur 上的服务迁到我自己服务器上的 Zeabur 开源版。",
    ),
    same: {
      title: "用法和以前一样的地方",
      items: [
        "创建项目，把相关的服务放在一起",
        "从 Git 仓库、Docker 镜像或 Docker Compose 部署",
        "从模板一键部署",
        "创建、备份和恢复数据库",
        "绑定域名，自动申请 HTTPS 证书",
        "配置环境变量、查看日志、回到上一个版本",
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
          "不收费。只向你选的云服务商支付服务器费用",
        ],
        [
          "Coolify",
          "你自己的服务器",
          "你或你的团队",
          "自建不收费，只付服务器费用。也有付费的托管控制台",
        ],
        ["Render、Railway、Fly.io", "平台的服务器", "平台", "按服务规格或用量向平台付费"],
      ],
      note: "不想自己维护服务器，选托管平台。想沿用 Zeabur 的项目和模板，又要数据在自己手上，选 Zeabur 开源版：项目、服务和模板对得上，还有一份给 AI 照着做的迁移指南。",
    },
    steps: {
      title: "AI 怎么帮你迁移",
      items: [
        { title: "列出服务", body: "列出项目、服务、变量、数据库和域名，并导出数据。" },
        {
          title: "准备服务器",
          body: "写出服务器的套餐、地域和每月价格，你同意并付款后才创建。",
        },
        {
          title: "重建服务",
          body: "装好 Zeabur 开源版，重建每个服务，恢复数据库和磁盘的数据，再用临时地址测试。",
        },
        { title: "切换", body: "你同意后停掉旧服务，最后同步一次数据。域名的 DNS 由你修改。" },
      ],
      you: "你删除旧服务之前，旧服务都还在，可以切回去。",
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
          a: "不收费，也没有按用量计费。你只向你选的云服务商支付服务器费用。",
        },
        {
          q: "服务器要多大？",
          a: "服务在以前的 Zeabur 上用掉多少内存，新服务器就要放得下。另外 K3s 约需 1.9 GB，也要给 Zeabur 开源版留一些。要从 Git 构建，至少用 4 GB。磁盘至少空出 30 GB，再加上要迁移的数据。",
        },
        {
          q: "数据库和磁盘的数据会一起迁移吗？",
          a: "会。AI 导出数据库和磁盘的数据，在新服务器上恢复，测试通过才切换。",
        },
        {
          q: "不想自己维护服务器怎么办？",
          a: "选 Render、Railway 或 Fly.io 这类托管平台。用 Zeabur 开源版，升级、备份和服务器都由你或你的团队负责。",
        },
      ],
    },
    guide: "迁移指南",
  },
  en: {
    meta: {
      title: "Zeabur is shutting down: alternatives and how to move",
      description:
        "Zeabur shuts down on December 31, 2026. Compare Zeabur OSS, Coolify, Render, Railway and Fly.io, then move your services and data to your own server with Claude Code or Codex.",
    },
    title: "Zeabur is shutting down.",
    accent: "Move your services to your own server.",
    lead: "The old Zeabur closes on December 31, 2026. Zeabur OSS works the same way for projects, services, domains, variables and templates, but runs on a server you own.",
    prompt: prompt(
      "en",
      "Read {doc} and move my services from the old Zeabur to Zeabur OSS on my own server.",
    ),
    same: {
      title: "What works the same way",
      items: [
        "Group related services in a project",
        "Deploy from a Git repository, a Docker image or Docker Compose",
        "Deploy a template in one click",
        "Create, back up and restore databases",
        "Add a domain and get an HTTPS certificate automatically",
        "Set environment variables, read logs, go back to the previous version",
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
          "Nothing. You pay your provider for the server",
        ],
        [
          "Coolify",
          "Your own server",
          "You or your team",
          "Nothing when self-hosted; you pay for the server. A paid hosted panel is also offered",
        ],
        [
          "Render, Railway, Fly.io",
          "The platform's servers",
          "The platform",
          "The platform charges by service size or usage",
        ],
      ],
      note: "If you do not want to look after a server, pick a hosted platform. If you want to keep Zeabur's projects and templates and keep your data on your own server, pick Zeabur OSS: projects, services and templates map across, and a moving guide tells an AI agent each step.",
    },
    steps: {
      title: "How the AI moves your services",
      items: [
        {
          title: "List your services",
          body: "It lists projects, services, variables, databases and domains, and exports the data.",
        },
        {
          title: "Prepare a server",
          body: "It writes down the plan, region and monthly price. It creates the server only after you agree and pay.",
        },
        {
          title: "Rebuild your services",
          body: "It installs Zeabur OSS, rebuilds each service, restores the database and disk data, and tests on a temporary address.",
        },
        {
          title: "Switch over",
          body: "When you agree, it stops the old services and syncs the data one last time. You change the DNS records yourself.",
        },
      ],
      you: "Until you delete the old services, they are still there and you can switch back.",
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
          a: "Zeabur OSS. Projects, services, domains, variables and templates work the same way. The difference is that it runs on your own server and you look after it.",
        },
        {
          q: "Does Zeabur OSS cost anything?",
          a: "No, and there is no usage billing. You pay only your provider for the server.",
        },
        {
          q: "How big a server do I need?",
          a: "Enough memory for what your services used on the old Zeabur, plus about 1.9 GB for K3s and some room for Zeabur OSS. To build from Git, use at least 4 GB. Keep at least 30 GB of disk free, plus the size of the data you move.",
        },
        {
          q: "Do database and disk data move too?",
          a: "Yes. The AI exports database and disk data, restores it on the new server, and switches over only after the tests pass.",
        },
        {
          q: "What if I do not want to look after a server?",
          a: "Pick a hosted platform such as Render, Railway or Fly.io. With Zeabur OSS, you or your team handle upgrades, backups and the server.",
        },
      ],
    },
    guide: "Moving guide",
  },
}
