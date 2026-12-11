import type { SiteLocale } from "../../lib/urls.ts"
import { docsMarkdown, type PageBase } from "../page-copy.ts"

type Item = { title: string; body: string }

/** The same three situations on each option. */
export type ThreeWaysCopy = {
  task: string
  cols: {
    name: string
    how: string
    rows: { what: string; state: "yes" | "no" | "also"; text: string }[]
  }[]
}

/** The words inside the picture of a Nuphos chat. */
export type NuphosMockCopy = {
  bot: string
  you: string
  cluster: string
  found: string
  ask: string
  approve: string
  wait: string
  done: string
  team: string
  invite: string
}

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
    /** Column headings: the option, what services run on, where service settings live, which tools work. */
    head: [string, string, string, string]
    rows: [string, string, string, string][]
    note: string
    ways: ThreeWaysCopy
  }
  steps: { title: string; items: Item[]; you: string }
  nuphos: { title: string; body: string; link: string; mock: NuphosMockCopy }
  faq: { title: string; items: { q: string; a: string }[] }
  guide: string
}

const prompt = (locale: SiteLocale, text: string) =>
  text.replace("{doc}", docsMarkdown(locale, "get-started/from-zeabur-com"))

export const fromZeaburCopy: Record<SiteLocale, FromZeaburCopy> = {
  "zh-TW": {
    meta: {
      title: "Zeabur 停止營運後搬去哪？替代品比較與搬家方式",
      description:
        "Zeabur 的替代品比較：Zeabur 開源版、Coolify、Render、Railway 和 Fly.io。Zeabur 在 2026 年 12 月 31 日停止營運，可以用 Claude Code 或 Codex 把服務和資料搬到自己的主機。",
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
      title: "Zeabur 替代品比較",
      head: ["方案", "底層", "服務設定存在哪裡", "能用哪些工具"],
      rows: [
        [
          "Zeabur 開源版",
          "Kubernetes（K3s），可以加主機",
          "你的主機上，Kubernetes 通用格式",
          "kubectl、helm 和任何 Kubernetes 工具",
        ],
        ["Coolify、Dokploy", "Docker", "平台自己的資料", "平台的面板和 API"],
        ["Render、Railway、Fly.io", "平台的主機", "平台", "平台的面板和 CLI"],
      ],
      note: "Zeabur 開源版不另外存一份平台資料。面板、kubectl 和 AI 工具改的都是你主機上同一份設定，不用面板了，網站照樣開得起來。",
      ways: {
        task: "用了一段時間之後",
        cols: [
          {
            name: "Zeabur 開源版",
            how: "服務用業界通用的 Kubernetes 格式存在你的主機上，不綁在面板裡",
            rows: [
              { what: "不用面板了", state: "yes", text: "網站照樣開得起來" },
              { what: "出問題時", state: "yes", text: "用的人多，網路上找得到解法" },
              {
                what: "交給 AI",
                state: "yes",
                text: "Claude Code、Codex 和 Nuphos 都懂，直接就能接手",
              },
            ],
          },
          {
            name: "Coolify、Dokploy",
            how: "服務的設定存在平台自己的資料裡",
            rows: [
              { what: "不用面板了", state: "also", text: "網址要另外設定才連得到" },
              { what: "出問題時", state: "yes", text: "查平台的文件和社群" },
              { what: "交給 AI", state: "also", text: "AI 要先弄懂這個平台怎麼操作" },
            ],
          },
          {
            name: "Render、Railway、Fly.io",
            how: "服務放在平台的主機上",
            rows: [
              { what: "不用平台了", state: "no", text: "要整個搬家，重新部署" },
              { what: "出問題時", state: "yes", text: "主機的問題由平台處理" },
              { what: "交給 AI", state: "also", text: "只能做平台開放的事" },
            ],
          },
        ],
      },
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
    nuphos: {
      title: "不想自己維護主機？",
      body: "Nuphos 原生支援 Zeabur 開源版。綁定雲端帳號後，它的 AI SRE 會自動處理主機的問題，再把經過回報給你。要改動主機之前，它會先等你核准。團隊成員也能加進來，一起使用同一個 AI SRE。",
      link: "認識 Nuphos",
      mock: {
        bot: "Server Manager",
        cluster: "Zeabur 開源版",
        you: "網站好慢，幫我看一下",
        found: "主機的硬碟快滿了，舊的日誌占了 18 GB。我想刪掉 7 天前的日誌。",
        ask: "要刪掉 7 天前的日誌嗎？",
        approve: "核准",
        wait: "先不要",
        done: "刪好了，網站恢復正常。報告已貼到團隊群組。",
        team: "團隊",
        invite: "邀請",
      },
    },
    faq: {
      title: "常見問題",
      items: [
        {
          q: "Zeabur 有哪些替代品？",
          a: "想照以前的方式用專案、服務和範本，選 Zeabur 開源版，裝在你自己的主機上。其他選擇有 Coolify、Dokploy 這類自架面板，以及 Render、Railway、Fly.io 這類雲端平台，差別見上面的比較。",
        },
        {
          q: "Zeabur 開源版只能用來搬以前的 Zeabur 專案嗎？",
          a: "不是。它是一般的部署面板，新的專案也能從 Git、映像檔或範本部署。從其他平台搬來的服務也一樣。",
        },
        {
          q: "不會 Kubernetes，可以用 Zeabur 開源版嗎？",
          a: "可以。部署、網域和變數都在面板上操作，和以前的 Zeabur 一樣。遇到問題時，可以請 Claude Code 或 Codex 用 kubectl 幫你查。",
        },
        {
          q: "自架和雲端平台，長期用哪個划算？",
          a: "Zeabur 開源版不收費，也沒有用量計費。自架的費用是主機和備份儲存空間，付給你選的服務商，另外加上你維護主機的時間。雲端平台的費用裡已經包含主機的維護。",
        },
        {
          q: "Zeabur 開源版可以裝在哪些主機商？",
          a: "任何有公開 IP 的 Linux 主機都可以，例如 AWS、GCP、阿里雲、騰訊雲、Hetzner、DigitalOcean、Vultr、Linode、Lazco Cloud 或 NCSE，80 和 443 埠要能從網路連進來。已經有 Kubernetes 叢集，也可以直接裝進去。",
        },
        {
          q: "主機要多大？",
          a: "服務在以前的 Zeabur 上用掉多少記憶體，新主機就要放得下。另外要留一些給 K3s 和 Zeabur 開源版。要從 Git 建置，至少 4 GiB。磁碟至少空出 30 GiB，再加上要搬的資料，並留些餘裕。",
        },
        {
          q: "自架要自己負責哪些維護？",
          a: "主要是兩件事：有新版本時升級，以及在面板上設定備份。升級可以交給 Claude Code 或 Codex 照文件做。主機出問題，例如硬碟快滿了，可以交給 Nuphos，它處理之前會先問你。",
        },
        {
          q: "搬家時網站會暫停嗎？",
          a: "會暫停一下。新主機上的服務測試好之後才切換：停掉舊的服務、最後同步一次資料，再改 DNS。暫停的時間是最後一次同步加上 DNS 生效的時間。",
        },
        {
          q: "資料庫和磁碟的資料會一起搬嗎？",
          a: "會。你選好要搬的服務，AI 就匯出這些服務的資料庫和磁碟資料，在新主機上還原，測試過、你也確認後才切換。",
        },
      ],
    },
    guide: "搬家指南",
  },
  "zh-CN": {
    meta: {
      title: "Zeabur 停止运营后迁到哪？替代品对比与迁移方法",
      description:
        "Zeabur 的替代品对比：Zeabur 开源版、Coolify、Render、Railway 和 Fly.io。Zeabur 在 2026 年 12 月 31 日停止运营，可以用 Claude Code 或 Codex 把服务和数据迁到自己的服务器。",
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
      title: "Zeabur 替代品对比",
      head: ["方案", "底层", "服务配置存在哪里", "能用哪些工具"],
      rows: [
        [
          "Zeabur 开源版",
          "Kubernetes（K3s），可以加服务器",
          "你的服务器上，Kubernetes 通用格式",
          "kubectl、helm 和任何 Kubernetes 工具",
        ],
        ["Coolify、Dokploy", "Docker", "平台自己的数据", "平台的面板和 API"],
        ["Render、Railway、Fly.io", "平台的服务器", "平台", "平台的面板和 CLI"],
      ],
      note: "Zeabur 开源版不另外存一份平台数据。面板、kubectl 和 AI 工具改的都是你服务器上同一份配置，不用面板了，网站照样打得开。",
      ways: {
        task: "用了一段时间之后",
        cols: [
          {
            name: "Zeabur 开源版",
            how: "服务用业界通用的 Kubernetes 格式存在你的服务器上，不绑在面板里",
            rows: [
              { what: "不用面板了", state: "yes", text: "网站照样打得开" },
              { what: "出问题时", state: "yes", text: "用的人多，网上找得到解法" },
              {
                what: "交给 AI",
                state: "yes",
                text: "Claude Code、Codex 和 Nuphos 都懂，直接就能接手",
              },
            ],
          },
          {
            name: "Coolify、Dokploy",
            how: "服务的配置存在平台自己的数据里",
            rows: [
              { what: "不用面板了", state: "also", text: "网址要另外配置才能访问" },
              { what: "出问题时", state: "yes", text: "查平台的文档和社区" },
              { what: "交给 AI", state: "also", text: "AI 要先搞懂这个平台怎么操作" },
            ],
          },
          {
            name: "Render、Railway、Fly.io",
            how: "服务放在平台的服务器上",
            rows: [
              { what: "不用平台了", state: "no", text: "要整个迁走，重新部署" },
              { what: "出问题时", state: "yes", text: "服务器的问题由平台处理" },
              { what: "交给 AI", state: "also", text: "只能做平台开放的事" },
            ],
          },
        ],
      },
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
    nuphos: {
      title: "不想自己维护服务器？",
      body: "Nuphos 原生支持 Zeabur 开源版。绑定云账号后，它的 AI SRE 会自动处理服务器的问题，再把经过汇报给你。要改动服务器之前，它会先等你批准。团队成员也能加进来，一起使用同一个 AI SRE。",
      link: "了解 Nuphos",
      mock: {
        bot: "Server Manager",
        cluster: "Zeabur 开源版",
        you: "网站好慢，帮我看一下",
        found: "服务器的硬盘快满了，旧的日志占了 18 GB。我想删掉 7 天前的日志。",
        ask: "要删掉 7 天前的日志吗？",
        approve: "批准",
        wait: "先不要",
        done: "删好了，网站恢复正常。报告已发到团队群聊。",
        team: "团队",
        invite: "邀请",
      },
    },
    faq: {
      title: "常见问题",
      items: [
        {
          q: "Zeabur 有哪些替代品？",
          a: "想按以前的方式用项目、服务和模板，选 Zeabur 开源版，装在你自己的服务器上。其他选择有 Coolify、Dokploy 这类自建面板，以及 Render、Railway、Fly.io 这类云平台，区别见上面的对比。",
        },
        {
          q: "Zeabur 开源版只能用来迁移以前的 Zeabur 项目吗？",
          a: "不是。它是通用的部署面板，新项目也能从 Git、镜像或模板部署。从其他平台迁过来的服务也一样。",
        },
        {
          q: "不会 Kubernetes，可以用 Zeabur 开源版吗？",
          a: "可以。部署、域名和变量都在面板上操作，和以前的 Zeabur 一样。遇到问题时，可以让 Claude Code 或 Codex 用 kubectl 帮你排查。",
        },
        {
          q: "自建和云平台，长期用哪个更划算？",
          a: "Zeabur 开源版不收费，也没有按用量计费。自建的费用是服务器和备份存储，付给你选的云服务商，另外加上你维护服务器的时间。云平台的费用里已经包含服务器的维护。",
        },
        {
          q: "Zeabur 开源版可以装在哪些云服务商？",
          a: "任何有公网 IP 的 Linux 服务器都可以，例如 AWS、GCP、阿里云、腾讯云、Hetzner、DigitalOcean、Vultr、Linode、Lazco Cloud 或 NCSE，80 和 443 端口要能从公网访问。已经有 Kubernetes 集群，也可以直接装进去。",
        },
        {
          q: "服务器需要什么配置？",
          a: "服务在以前的 Zeabur 上用掉多少内存，新服务器就要放得下。另外要给 K3s 和 Zeabur 开源版留一些。要从 Git 构建，至少 4 GiB。磁盘至少空出 30 GiB，再加上要迁移的数据，并留些余量。",
        },
        {
          q: "自建要自己负责哪些运维？",
          a: "主要是两件事：有新版本时升级，以及在面板上配置备份。升级可以交给 Claude Code 或 Codex 按文档操作。服务器出问题，比如磁盘快满了，可以交给 Nuphos，它处理之前会先问你。",
        },
        {
          q: "迁移时网站会中断吗？",
          a: "会中断一会儿。新服务器上的服务测试好之后才切换：停掉旧的服务、最后同步一次数据，再改 DNS。中断的时间是最后一次同步加上 DNS 生效的时间。",
        },
        {
          q: "数据库和磁盘的数据会一起迁移吗？",
          a: "会。你选好要迁移的服务，AI 就导出这些服务的数据库和磁盘数据，在新服务器上恢复，测试通过、你也确认后才切换。",
        },
      ],
    },
    guide: "迁移指南",
  },
  en: {
    meta: {
      title: "Zeabur is shutting down: alternatives and how to move",
      description:
        "Zeabur alternatives compared: Zeabur OSS, Coolify, Render, Railway, and Fly.io. Zeabur shuts down on December 31, 2026, and Claude Code or Codex can move your services and data to your own server.",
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
      head: ["Option", "Runs on", "Where service settings live", "Tools you can use"],
      rows: [
        [
          "Zeabur OSS",
          "Kubernetes (K3s), with room to add servers",
          "On your server, in the standard Kubernetes format",
          "kubectl, helm, and any Kubernetes tool",
        ],
        ["Coolify, Dokploy", "Docker", "The platform's own data", "The platform's panel and API"],
        [
          "Render, Railway, Fly.io",
          "The platform's servers",
          "The platform",
          "The platform's panel and CLI",
        ],
      ],
      note: "Zeabur OSS keeps no separate platform data. The panel, kubectl, and AI tools all change the same settings on your server, so your site still opens without the panel.",
      ways: {
        task: "After a while",
        cols: [
          {
            name: "Zeabur OSS",
            how: "Your services sit on your server in Kubernetes, a format the whole industry uses, not inside the panel",
            rows: [
              { what: "Panel gone", state: "yes", text: "Your site still opens" },
              {
                what: "Trouble",
                state: "yes",
                text: "Lots of people use it, so answers are easy to find",
              },
              {
                what: "Hand to AI",
                state: "yes",
                text: "Claude Code, Codex, and Nuphos already know it and can take over",
              },
            ],
          },
          {
            name: "Coolify, Dokploy",
            how: "Service settings live in the platform's own data",
            rows: [
              {
                what: "Panel gone",
                state: "also",
                text: "Your web address needs setting up again",
              },
              { what: "Trouble", state: "yes", text: "Check the platform's docs and community" },
              {
                what: "Hand to AI",
                state: "also",
                text: "The AI first has to learn how the platform works",
              },
            ],
          },
          {
            name: "Render, Railway, Fly.io",
            how: "Your services sit on the platform's servers",
            rows: [
              { what: "Platform gone", state: "no", text: "You move everything and deploy again" },
              { what: "Trouble", state: "yes", text: "The platform handles server problems" },
              { what: "Hand to AI", state: "also", text: "Only what the platform allows" },
            ],
          },
        ],
      },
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
    nuphos: {
      title: "Rather not look after a server?",
      body: "Nuphos supports Zeabur OSS out of the box. Connect your cloud account, and its AI SRE handles problems on your servers and reports what it did. It waits for your approval before it changes a server. Invite your team, and everyone works with the same AI SRE.",
      link: "Meet Nuphos",
      mock: {
        bot: "Server Manager",
        cluster: "Zeabur OSS",
        you: "The site is slow, can you check?",
        found:
          "The server's disk is almost full. Old logs take up 18 GB, so I want to delete the logs older than 7 days.",
        ask: "Delete the logs older than 7 days?",
        approve: "Approve",
        wait: "Not now",
        done: "Done. The site is back to normal, and the report is in the team chat.",
        team: "Team",
        invite: "Invite",
      },
    },
    faq: {
      title: "Questions",
      items: [
        {
          q: "What are the alternatives to Zeabur?",
          a: "To keep using projects, services, and templates the way you did, choose Zeabur OSS and run it on your own server. Other options are self-hosted panels such as Coolify and Dokploy, and cloud platforms such as Render, Railway, and Fly.io. The comparison above shows how they differ.",
        },
        {
          q: "Is Zeabur OSS only for moving old Zeabur projects?",
          a: "No. It is a general deploy panel, and new projects deploy from Git, an image, or a template. Services you move from other platforms work the same way.",
        },
        {
          q: "Can I use Zeabur OSS without knowing Kubernetes?",
          a: "Yes. You deploy, add domains, and set variables in the panel, as on the old Zeabur. When something goes wrong, Claude Code or Codex can look into it with kubectl for you.",
        },
        {
          q: "Is self-hosting cheaper than a cloud platform in the long run?",
          a: "Zeabur OSS is free, with no usage billing. Self-hosting costs the server and backup storage, paid to your provider, plus the time you spend looking after the server. A cloud platform's price already includes looking after its servers.",
        },
        {
          q: "Which providers can I install Zeabur OSS on?",
          a: "Any Linux server with a public IP address, such as AWS, GCP, Alibaba Cloud, Tencent Cloud, Hetzner, DigitalOcean, Vultr, Linode, Lazco Cloud, or NCSE. Ports 80 and 443 must be reachable from the internet. If you already have a Kubernetes cluster, you can install it there.",
        },
        {
          q: "How big a server do I need?",
          a: "Enough memory for what your services used on the old Zeabur, plus some room for K3s and Zeabur OSS. To build from Git, use at least 4 GiB. Keep at least 30 GiB of disk free, plus the size of the data you move and some spare room.",
        },
        {
          q: "What do I have to maintain when I self-host?",
          a: "Mainly two things: upgrade when a new version comes out, and set up backups in the panel. Claude Code or Codex can do the upgrade by following the docs. When the server has a problem, such as a nearly full disk, Nuphos can handle it and asks you before it changes anything.",
        },
        {
          q: "Will my site go down while I move?",
          a: "Briefly. You switch over only after the services on the new server pass their tests: stop the old services, sync the data one last time, then change DNS. The pause lasts as long as that last sync plus the time DNS takes to update.",
        },
        {
          q: "Do database and disk data move too?",
          a: "Yes. The AI exports the database and disk data of the services you chose, restores it on the new server, and switches over only after the tests pass and you agree.",
        },
      ],
    },
    guide: "Migration guide",
  },
}
