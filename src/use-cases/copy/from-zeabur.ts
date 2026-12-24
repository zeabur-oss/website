import type { SiteLocale } from "../../lib/urls.ts"
import { docsMarkdown, type PageBase } from "../page-copy.ts"

type Item = { title: string; body: string }

/** The same three situations on each option. */
export type ThreeWaysCopy = {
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
        "以前的 Zeabur 將於 2026 年 12 月 31 日停止營運，這裡比較 Zeabur 開源版、Coolify、Render、Railway 和 Fly.io，並說明如何用 Claude Code 或 Codex 把服務和資料搬到自己的主機。",
    },
    title: "Zeabur 停止營運，",
    accent: "把服務搬到自己的主機",
    lead: "以前的 Zeabur 在 2026 年 12 月 31 日關閉後，你可以改用裝在自己主機上的 Zeabur 開源版，專案、服務、網域、變數和範本的用法都和以前一樣。",
    prompt: prompt(
      "zh-TW",
      "讀 {doc}，把我在以前的 Zeabur 上的服務搬到我自己伺服器上的 Zeabur 開源版。",
    ),
    why: {
      title: "操作和以前一樣，主機和資料歸你管",
      items: [
        {
          title: "資料在你自己的主機上",
          body: "服務和資料庫都跑在你租的主機上，備份要存到哪裡也由你決定。",
        },
        {
          title: "不收平台費，也不照用量計費",
          body: "Zeabur 開源版免費使用，你只需要直接付主機和備份儲存空間的費用給選好的服務商。",
        },
        {
          title: "用法和以前一樣",
          body: "一樣用專案管理服務，搬家時會在新主機上把服務重建起來。",
        },
        {
          title: "交給 AI 搬家，動手前都會先問你",
          body: "把上面那段話貼給 Claude Code 或 Codex，它會照搬家指南一步步處理，主機付款由你在服務商頁面親自完成，每次改動新主機前也會先問你。",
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
      note: "Zeabur 開源版不另外存一份平台資料，面板、kubectl 和 AI 工具改的都是你主機上同一份設定，所以不用面板了，網站照樣開得起來。",
      ways: {
        cols: [
          {
            name: "Zeabur 開源版",
            how: "服務用業界通用的 Kubernetes 格式存在你的主機上，不綁在面板裡",
            rows: [
              { what: "不用面板了", state: "yes", text: "網站照樣開得起來" },
              {
                what: "出問題時",
                state: "yes",
                text: "底層是 Kubernetes，用的人多，網路上找得到解法",
              },
              {
                what: "交給 AI",
                state: "yes",
                text: "Claude Code、Codex 和 Nuphos 都懂 Kubernetes，直接就能接手",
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
          body: "如果已經有空主機就直接用，需要新租的話，AI 會列出方案、地區和每月價格，等你確認後再到服務商頁面付款。",
        },
        {
          title: "重建服務",
          body: "裝好 Zeabur 開源版後，AI 會重建你選的服務並還原資料庫和磁碟資料，網頁服務也會先用臨時網址測試，再請你確認。",
        },
        {
          title: "切換",
          body: "等你確認後，先停掉舊的應用程式服務、讓資料庫繼續運作並做最後一次資料同步，再由你把網域的 DNS 指到新主機。",
        },
      ],
      you: "只要舊服務還沒刪、方案還沒到期，隨時都能把 DNS 改回去並重開舊服務切回原本的環境，但切換後寫進新主機的資料要先複製回去。",
    },
    nuphos: {
      title: "不想自己維護主機？",
      body: "Nuphos 原生支援 Zeabur 開源版，綁定雲端帳號後會由 AI SRE 處理主機問題並回報經過；每次改動主機前都會先等你核准，團隊成員也能加入共用同一個 AI SRE。",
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
          q: "Zeabur 開源版只能用來搬以前的 Zeabur 專案嗎？",
          a: "不只如此，Zeabur 開源版是一般的部署面板，新專案可以直接從 Git、映像檔或範本部署，從其他平台搬來的服務也一樣適用。",
        },
        {
          q: "不會 Kubernetes，可以用 Zeabur 開源版嗎？",
          a: "可以，平常部署、設網域和改變數都在面板上操作，和以前的 Zeabur 一樣，遇到問題時再請 Claude Code 或 Codex 用 kubectl 幫你查就好。",
        },
        {
          q: "自架和雲端平台，長期用哪個划算？",
          a: "因為 Zeabur 開源版不收平台費也沒有用量計費，自架的花費主要是主機、備份儲存空間和你自己維護主機的時間，雲端平台則是把主機維護一起算進費用裡。",
        },
        {
          q: "Zeabur 開源版可以裝在哪些主機商？",
          a: "只要是有公開 IP、且 80 和 443 埠能從外部連進來的 Linux 主機都可以，例如 AWS、GCP、阿里雲、騰訊雲、Hetzner、DigitalOcean、Vultr、Linode、Lazco Cloud 或 NCSE；如果已經有 Kubernetes 叢集，也能直接裝進去。",
        },
        {
          q: "主機要多大？",
          a: "新主機的記憶體要夠放服務在以前的 Zeabur 上的用量，再多留一些給 K3s 和 Zeabur 開源版，如果要從 Git 建置則至少要 4 GiB；磁碟空間除了要搬過來的資料外，至少再空出 30 GiB 並留些餘裕。",
        },
        {
          q: "自架要自己負責哪些維護？",
          a: "主要有新版本升級和在面板上設定備份這兩件事，升級可以交給 Claude Code 或 Codex 照文件做，遇到像硬碟快滿這類主機問題也能交給 Nuphos，而且它處理前都會先問你。",
        },
        {
          q: "搬家時網站會暫停嗎？",
          a: "會暫停一下，但要等新主機上的服務都測試好才開始切換，實際暫停的時間就是停掉舊服務後做最後一次資料同步，再加上 DNS 生效的時間。",
        },
        {
          q: "資料庫和磁碟的資料會一起搬嗎？",
          a: "會，你選好要搬的服務後，AI 就會匯出這些服務的資料庫和磁碟資料並在新主機上還原，等測試過、你也確認後才切換。",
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
    accent: "把服务迁到自己的服务器",
    lead: "以前的 Zeabur 在 2026 年 12 月 31 日关闭后，你可以改用装在自己服务器上的 Zeabur 开源版，项目、服务、域名、变量和模板的用法都和以前一样。",
    prompt: prompt(
      "zh-CN",
      "读 {doc}，把我在以前的 Zeabur 上的服务迁到我自己服务器上的 Zeabur 开源版。",
    ),
    why: {
      title: "操作和以前一样，服务器和数据归你管",
      items: [
        {
          title: "数据在你自己的服务器上",
          body: "服务和数据库都在你租的服务器上运行，备份存到哪里也由你决定。",
        },
        {
          title: "不收平台费，也不按用量计费",
          body: "Zeabur 开源版免费使用，你只需直接向所选的云服务商支付服务器和备份存储费用。",
        },
        {
          title: "用法和以前一样",
          body: "一样用项目管理服务，迁移时会在新服务器上把服务重建起来。",
        },
        {
          title: "交给 AI 迁移，动手前都会先问你",
          body: "把上面那段话粘贴给 Claude Code 或 Codex，它会按迁移指南一步步处理，服务器付款由你在云服务商页面亲自完成，每次改动新服务器前也会先问你。",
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
      note: "Zeabur 开源版不另外存一份平台数据，面板、kubectl 和 AI 工具改的都是你服务器上同一份配置，所以不用面板了，网站照样打得开。",
      ways: {
        cols: [
          {
            name: "Zeabur 开源版",
            how: "服务用业界通用的 Kubernetes 格式存在你的服务器上，不绑在面板里",
            rows: [
              { what: "不用面板了", state: "yes", text: "网站照样打得开" },
              { what: "出问题时", state: "yes", text: "用的人多，网上能找到解决办法" },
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
          body: "如果已经有空服务器就直接用，需要新买的话，AI 会列出套餐、地域和每月价格，等你确认后再到云服务商页面付款。",
        },
        {
          title: "重建服务",
          body: "装好 Zeabur 开源版后，AI 会重建你选的服务并恢复数据库和磁盘数据，Web 服务也会先用临时地址测试，再请你确认。",
        },
        {
          title: "切换",
          body: "等你确认后，先停掉旧的应用服务、让数据库继续运行并最后同步一次数据，再由你把域名的 DNS 指向新服务器。",
        },
      ],
      you: "只要旧服务还没删、套餐还没到期，随时可以把 DNS 改回原处并重启旧服务完成回切，但切换后写入新服务器的数据需要先同步回去。",
    },
    nuphos: {
      title: "不想自己维护服务器？",
      body: "Nuphos 原生支持 Zeabur 开源版。绑定云账号后，由 AI SRE 处理服务器问题并汇报经过，改动服务器前都会先等你批准，团队成员也能共用同一个 AI SRE。",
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
          q: "Zeabur 开源版只能用来迁移以前的 Zeabur 项目吗？",
          a: "不只如此，Zeabur 开源版是通用的部署面板，新项目可以直接从 Git、镜像或模板部署，从其他平台迁来的服务也一样适用。",
        },
        {
          q: "不会 Kubernetes，可以用 Zeabur 开源版吗？",
          a: "可以，平常部署、设置域名和改变量都在面板上操作，和以前的 Zeabur 一样，遇到问题时再让 Claude Code 或 Codex 用 kubectl 帮你排查就好。",
        },
        {
          q: "自建和云平台，长期用哪个更划算？",
          a: "因为 Zeabur 开源版不收平台费也不按用量计费，自建的花费主要是服务器、备份存储和你自己维护服务器的时间，云平台则是把服务器维护一起算进费用里。",
        },
        {
          q: "Zeabur 开源版可以装在哪些云服务商？",
          a: "只要是有公网 IP、且 80 和 443 端口能从公网访问的 Linux 服务器都可以，例如 AWS、GCP、阿里云、腾讯云、Hetzner、DigitalOcean、Vultr、Linode、Lazco Cloud 或 NCSE；如果已经有 Kubernetes 集群，也能直接装进去。",
        },
        {
          q: "服务器需要什么配置？",
          a: "新服务器的内存要满足服务在以前的 Zeabur 上的用量，再给 K3s 和 Zeabur 开源版留出余量，如果要从 Git 构建则至少要 4 GiB；磁盘空间除了要迁过来的数据外，至少再空出 30 GiB 并留些余量。",
        },
        {
          q: "自建要自己负责哪些运维？",
          a: "主要有新版本升级和在面板上配置备份这两件事，升级可以交给 Claude Code 或 Codex 按文档做，遇到像硬盘快满这类服务器问题也能交给 Nuphos，而且它处理前都会先问你。",
        },
        {
          q: "迁移时网站会中断吗？",
          a: "会中断一会儿，但要等新服务器上的服务都测试好才开始切换，实际中断的时间就是停掉旧服务后做最后一次数据同步，再加上 DNS 生效的时间。",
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
        "Compare Zeabur alternatives: Zeabur OSS, Coolify, Render, Railway, and Fly.io. The old Zeabur shuts down on December 31, 2026; move your services and data to your own server with Claude Code or Codex.",
    },
    title: "Zeabur is shutting down",
    accent: "Move your services to your own server",
    lead: "The old Zeabur closes on December 31, 2026. Keep the same projects, services, domains, variables, and templates on your own server with Zeabur OSS.",
    prompt: prompt(
      "en",
      "Read {doc} and move my services from the old Zeabur to Zeabur OSS on my own server.",
    ),
    why: {
      title: "Same workflow, your own server",
      items: [
        {
          title: "Your data stays on your server",
          body: "Run services and databases on a server you rent, and choose where backups go.",
        },
        {
          title: "No platform fee or usage billing",
          body: "Pay only your provider for the server and backup storage.",
        },
        {
          title: "Keep the workflow you know",
          body: "Use the same projects and services as before. The move rebuilds them on your new server.",
        },
        {
          title: "Migrate with Claude Code or Codex",
          body: "Paste the prompt above into Claude Code or Codex to follow the migration guide step by step. You pay on your provider's page and approve every change to the new server.",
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
      title: "Compare Zeabur alternatives",
      head: ["Option", "Runs on", "Where service settings live", "Tools you can use"],
      rows: [
        [
          "Zeabur OSS",
          "Kubernetes (K3s), with room to add servers",
          "On your server, in the standard Kubernetes format",
          "kubectl, helm, and any Kubernetes tool",
        ],
        [
          "Coolify, Dokploy",
          "Docker",
          "The platform's own storage",
          "The platform's panel and API",
        ],
        [
          "Render, Railway, Fly.io",
          "The platform's servers",
          "On the platform",
          "The platform's panel and CLI",
        ],
      ],
      note: "Zeabur OSS keeps no separate platform data. The dashboard, kubectl, and AI tools all edit the same settings on your server, so your site stays online even without the dashboard.",
      ways: {
        cols: [
          {
            name: "Zeabur OSS",
            how: "Your services sit on your server in Kubernetes, a format the whole industry uses, not inside the dashboard",
            rows: [
              { what: "Without the dashboard", state: "yes", text: "Your site stays online" },
              {
                what: "Troubleshooting",
                state: "yes",
                text: "Widely used standard, so answers are easy to find",
              },
              {
                what: "AI tooling",
                state: "yes",
                text: "Claude Code, Codex, and Nuphos already know Kubernetes and can step in",
              },
            ],
          },
          {
            name: "Coolify, Dokploy",
            how: "Service settings live in the platform's own storage",
            rows: [
              {
                what: "Without the panel",
                state: "also",
                text: "Domains need to be set up again",
              },
              {
                what: "Troubleshooting",
                state: "yes",
                text: "Check the platform's docs and community",
              },
              {
                what: "AI tooling",
                state: "also",
                text: "AI tools need context on how the platform works first",
              },
            ],
          },
          {
            name: "Render, Railway, Fly.io",
            how: "Your services sit on the platform's servers",
            rows: [
              { what: "If the platform closes", state: "no", text: "Move everything and redeploy" },
              { what: "Troubleshooting", state: "yes", text: "The platform handles server issues" },
              { what: "AI tooling", state: "also", text: "Limited to what the platform allows" },
            ],
          },
        ],
      },
    },
    steps: {
      title: "How the migration works",
      items: [
        {
          title: "Inventory your services",
          body: "Lists projects, services, variables, databases, and domains, then exports the data.",
        },
        {
          title: "Prepare a server",
          body: "Uses an empty server if you have one, or lists the plan, region, and monthly price so you can approve and pay on your provider's page.",
        },
        {
          title: "Rebuild and test",
          body: "Installs Zeabur OSS, rebuilds your selected services, restores databases and disks, and tests web services on a temporary address for your review.",
        },
        {
          title: "Switch over",
          body: "With your approval, it stops the old app services while keeping databases running, runs a final data sync, and has you point DNS to the new server.",
        },
      ],
      you: "While your old services and plan remain active, you can switch back: copy back any data written to the new server, restore DNS records, and restart the old services.",
    },
    nuphos: {
      title: "Don't want to manage a server?",
      body: "Nuphos supports Zeabur OSS out of the box. Connect your cloud account and invite your team to share an AI SRE that resolves server issues, waits for your approval before making changes, and reports what it did.",
      link: "Learn about Nuphos",
      mock: {
        bot: "Server Manager",
        cluster: "Zeabur OSS",
        you: "The site is slow, can you check?",
        found:
          "The server disk is nearly full. Old logs take up 18 GB, so I recommend deleting logs older than 7 days.",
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
          q: "Is Zeabur OSS only for migrating from the old Zeabur?",
          a: "No. It is a general-purpose deployment platform for new projects from Git, images, or templates, as well as services moved from other platforms.",
        },
        {
          q: "Do I need to know Kubernetes?",
          a: "No. You deploy, add domains, and set variables in the dashboard, just like on the old Zeabur. When something breaks, Claude Code or Codex can investigate with kubectl for you.",
        },
        {
          q: "Is self-hosting cheaper than a cloud platform in the long run?",
          a: "Zeabur OSS is free with no usage billing. Self-hosting costs the server and backup storage you pay your provider for, plus the time spent maintaining the server. A cloud platform's price already includes server maintenance.",
        },
        {
          q: "Which providers can run Zeabur OSS?",
          a: "Any Linux server with a public IP address and reachable ports 80 and 443, such as one from AWS, GCP, Alibaba Cloud, Tencent Cloud, Hetzner, DigitalOcean, Vultr, Linode, Lazco Cloud, or NCSE. You can also install it on an existing Kubernetes cluster.",
        },
        {
          q: "How big a server do I need?",
          a: "Match the memory your services used on the old Zeabur, plus room for K3s and Zeabur OSS. Building from Git needs at least 4 GiB. Keep at least 30 GiB of free disk space on top of your migrated data.",
        },
        {
          q: "What maintenance does self-hosting require?",
          a: "Two main tasks: upgrading when new versions come out and setting up backups in the dashboard. Claude Code or Codex can run upgrades using the docs, and Nuphos can handle server issues like a nearly full disk after asking for your approval.",
        },
        {
          q: "Will my site have downtime during the migration?",
          a: "Briefly. You cut over only after the new services pass tests: stop the old services, run one final data sync, and update DNS. Downtime lasts for that final sync plus DNS propagation.",
        },
        {
          q: "Do databases and disks move too?",
          a: "Yes. The AI exports database and disk data for your selected services, restores it on the new server, and switches over only after tests pass and you approve.",
        },
      ],
    },
    guide: "Read the migration guide",
  },
}
