import type { SiteLocale } from "../../lib/urls.ts"
import { docsMarkdown, type PageBase } from "../page-copy.ts"

type Item = { title: string; body: string }

export type FromCloudCopy = PageBase & {
  prompt: string
  guide: string
  why: {
    title: string
    /** In the order of the drawings: your data, no fees, the same way of deploying, AI moves it. */
    items: [Item, Item, Item, Item]
  }
  /** What each thing on the old platform becomes. */
  map: { title: string; head: [string, string]; rows: [string, string][]; note: string }
  steps: { title: string; items: Item[]; you: string }
  faq: { title: string; items: { q: string; a: string }[] }
}

const prompt = (locale: SiteLocale, text: string) =>
  text.replace("{doc}", docsMarkdown(locale, "get-started/from-other-platforms"))

export const fromCloudCopy: Record<SiteLocale, FromCloudCopy> = {
  "zh-TW": {
    meta: {
      title: "從 Railway、Render、Heroku、Fly.io 搬到自己的主機",
      description:
        "把 Railway、Render、Heroku 或 Fly.io 上的服務、變數和資料庫，搬到你自己主機上的 Zeabur 開源版。貼一句話給 Claude Code 或 Codex，它會照搬家指南一步步做。",
    },
    title: "從 Railway、Render 搬到",
    accent: "自己的主機",
    lead: "Railway、Render、Heroku 和 Fly.io 上的服務、變數和資料庫，都能搬到自己主機上的 Zeabur 開源版，部署方式照舊，主機和資料改由你自己掌握。",
    prompt: prompt("zh-TW", "讀 {doc}，把我在 Railway 的服務搬到我自己伺服器上的 Zeabur 開源版。"),
    guide: "搬家指南",
    why: {
      title: "資料歸你管，部署方式照舊",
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
          title: "一樣從 Git 部署",
          body: "推上新的 commit 就會重新建置並上線，你可以沿用 repo 裡的 Dockerfile，或交給 Railpack 判斷語言來建置。",
        },
        {
          title: "交給 AI 搬家，動手前都會先問你",
          body: "把上面那段話貼給 Claude Code 或 Codex，它會照搬家指南一步步處理，主機付款由你在服務商頁面親自完成，每次改動新主機前也會先問你。",
        },
      ],
    },
    map: {
      title: "原本的東西搬到哪裡",
      head: ["原本平台上的", "在 Zeabur 開源版"],
      rows: [
        ["從 Git 建置的服務", "從同一個 Git 儲存庫建置的服務"],
        ["Heroku Procfile 的 web 和 worker", "各自建立一個服務，只有 web 需要加網域"],
        ["PostgreSQL、MySQL、Redis", "Zeabur 開源版的資料庫，資料匯出後還原"],
        ["環境變數", "環境變數，機密的值另外存放"],
        ["Volume 或磁碟", "磁碟，檔案複製過去"],
        ["定時工作", "排程工作"],
        ["自訂網域", "同一個網域，改 DNS 後自動簽發 HTTPS 憑證"],
      ],
      note: "因為 Fly.io 讀不出 secrets 的值，搬家時要由你提供；Railway 的資料庫則要先暫時開放公開連線才能匯出，搬完再關掉。",
    },
    steps: {
      title: "AI 會怎麼搬",
      items: [
        {
          title: "列出要搬的東西",
          body: "透過原本平台的 CLI 列出服務、變數、資料庫、磁碟和網域，並把資料匯出。",
        },
        {
          title: "準備新主機",
          body: "先列出主機方案和每月價格，等你確認並付款後，再裝好 Kubernetes 和 Zeabur 開源版。",
        },
        {
          title: "重建並測試",
          body: "在新主機重建每個服務、還原資料，用臨時網址逐一測試。",
        },
        {
          title: "切換",
          body: "等你確認後，才會停掉舊服務、做最後一次資料同步，再由你改 DNS。",
        },
      ],
      you: "刪掉原本平台上的服務之前，舊的服務都還在，隨時可以切回去。",
    },
    faq: {
      title: "常見問題",
      items: [
        {
          q: "可以從哪些平台搬？",
          a: "除了搬家指南裡寫好指令的 Railway、Render、Heroku 和 Fly.io，其他平台只要能匯出程式碼、變數和資料庫，也都能照同樣的步驟搬。",
        },
        {
          q: "搬家時網站會暫停嗎？",
          a: "會暫停一下，但要等新主機上的服務都測試好才開始切換，實際暫停的時間就是停掉舊服務後做最後一次資料同步，再加上 DNS 生效的時間。",
        },
        {
          q: "資料庫會一起搬嗎？",
          a: "會，AI 會用原本平台支援的方式匯出資料庫，例如 Heroku 的備份或 pg_dump，搬到新主機還原並測試過，等你確認後才切換。",
        },
        {
          q: "主機要多大？",
          a: "記憶體要夠放原本服務的用量，再留一些給 K3s 和 Zeabur 開源版，如果要從 Git 建置則至少要 4 GiB；磁碟除了要搬過來的資料外，至少再空出 30 GiB。",
        },
        {
          q: "不會 Kubernetes，可以用嗎？",
          a: "可以，平常部署、設網域和改變數都在面板上操作就好，遇到問題時再請 Claude Code 或 Codex 用 kubectl 幫你查。",
        },
      ],
    },
  },
  "zh-CN": {
    meta: {
      title: "从 Railway、Render、Heroku、Fly.io 迁到自己的服务器",
      description:
        "把 Railway、Render、Heroku 或 Fly.io 上的服务、变量和数据库，迁到你自己服务器上的 Zeabur 开源版。把一句话发给 Claude Code 或 Codex，它会按迁移指南一步步操作。",
    },
    title: "从 Railway、Render 迁到",
    accent: "自己的服务器",
    lead: "Railway、Render、Heroku 和 Fly.io 上的服务、变量和数据库，都能迁到自己服务器上的 Zeabur 开源版，部署方式照旧，服务器和数据改由你自己掌握。",
    prompt: prompt("zh-CN", "读 {doc}，把我在 Railway 的服务迁到我自己服务器上的 Zeabur 开源版。"),
    guide: "迁移指南",
    why: {
      title: "数据归你管，部署方式照旧",
      items: [
        {
          title: "数据在你自己的服务器上",
          body: "服务和数据库都运行在你租的服务器上，备份存到哪里也由你决定。",
        },
        {
          title: "不收平台费，也不按用量计费",
          body: "Zeabur 开源版免费使用，你只需直接向所选的云服务商支付服务器和备份存储费用。",
        },
        {
          title: "一样从 Git 部署",
          body: "推送新的提交就会重新构建并上线，你可以沿用仓库里的 Dockerfile，或交给 Railpack 识别语言来构建。",
        },
        {
          title: "交给 AI 迁移，动手前都会先问你",
          body: "把上面那段话粘贴给 Claude Code 或 Codex，它会按迁移指南一步步处理，服务器付款由你在云服务商页面亲自完成，每次改动新服务器前也会先问你。",
        },
      ],
    },
    map: {
      title: "原来的东西迁到哪里",
      head: ["原来平台上的", "在 Zeabur 开源版"],
      rows: [
        ["从 Git 构建的服务", "从同一个 Git 仓库构建的服务"],
        ["Heroku Procfile 里的 web 和 worker", "各建一个服务，只给 web 绑定域名"],
        ["PostgreSQL、MySQL、Redis", "Zeabur 开源版的数据库，数据导出后恢复"],
        ["环境变量", "环境变量，密钥的值单独存放"],
        ["Volume 或磁盘", "磁盘，文件复制过去"],
        ["定时任务", "定时任务"],
        ["自定义域名", "同一个域名，改 DNS 后自动签发 HTTPS 证书"],
      ],
      note: "因为 Fly.io 无法读取 secrets 的值，迁移时需要你手动提供；Railway 的数据库则要先临时开启公网访问才能导出，迁完再关掉。",
    },
    steps: {
      title: "AI 会怎么迁移",
      items: [
        {
          title: "列出要迁的东西",
          body: "通过原来平台的 CLI 列出服务、变量、数据库、磁盘和域名，并把数据导出。",
        },
        {
          title: "准备新服务器",
          body: "先列出服务器套餐和每月价格，等你确认并付款后，再装好 Kubernetes 和 Zeabur 开源版。",
        },
        {
          title: "重建并测试",
          body: "在新服务器重建每个服务、恢复数据，用临时网址逐个测试。",
        },
        {
          title: "切换",
          body: "等你确认后，才会停掉旧服务并最后同步一次数据，再由你改 DNS。",
        },
      ],
      you: "删掉原来平台上的服务之前，旧的服务都还在，随时可以切回去。",
    },
    faq: {
      title: "常见问题",
      items: [
        {
          q: "可以从哪些平台迁移？",
          a: "除了迁移指南里写好命令的 Railway、Render、Heroku 和 Fly.io，其他平台只要能导出代码、变量和数据库，也都能按同样的步骤迁移。",
        },
        {
          q: "迁移时网站会中断吗？",
          a: "会中断一会儿，但要等新服务器上的服务都测试好才开始切换，实际中断的时间就是停掉旧服务后做最后一次数据同步，再加上 DNS 生效的时间。",
        },
        {
          q: "数据库会一起迁移吗？",
          a: "会，AI 会用原来平台支持的方式导出数据库，比如 Heroku 的备份或 pg_dump，在新服务器上恢复并测试过、等你确认后才切换。",
        },
        {
          q: "服务器需要什么配置？",
          a: "内存要满足服务在原套餐中的用量，再给 K3s 和 Zeabur 开源版留出余量，如果需要从 Git 构建则至少要 4 GiB；磁盘除了要迁过来的数据外，至少再空出 30 GiB。",
        },
        {
          q: "不会 Kubernetes，可以用吗？",
          a: "可以，平常部署、设置域名和改变量都在面板上操作就好，遇到问题时再让 Claude Code 或 Codex 用 kubectl 帮你排查。",
        },
      ],
    },
  },
  en: {
    meta: {
      title: "Move from Railway, Render, Heroku, or Fly.io to your own server",
      description:
        "Move your services, variables, and databases from Railway, Render, Heroku, or Fly.io to Zeabur OSS on your own server. Paste one prompt into Claude Code or Codex to follow the migration guide step by step.",
    },
    title: "Move from Railway or Render",
    accent: "to your own server",
    lead: "Move your services, variables, and databases from Railway, Render, Heroku, or Fly.io to Zeabur OSS on your own server while keeping Git deploys and owning your data.",
    prompt: prompt(
      "en",
      "Read {doc} and move my services from Railway to Zeabur OSS on my own server.",
    ),
    guide: "Read the migration guide",
    why: {
      title: "Keep Git deploys and own your data",
      items: [
        {
          title: "Your data stays on your server",
          body: "Run services and databases on a server you rent, and send backups wherever you choose.",
        },
        {
          title: "No platform fee or usage billing",
          body: "Pay only your provider for the server and backup storage.",
        },
        {
          title: "Keep deploying from Git",
          body: "Push a commit to build and deploy with your repository's Dockerfile or Railpack language detection.",
        },
        {
          title: "Migrate with Claude Code or Codex",
          body: "Paste the prompt above into Claude Code or Codex to follow the migration guide step by step. You pay on your provider's page and approve every change to the new server.",
        },
      ],
    },
    map: {
      title: "How your setup maps to Zeabur OSS",
      head: ["On your old platform", "In Zeabur OSS"],
      rows: [
        ["A service built from Git", "A service built from the same Git repository"],
        ["web and worker in a Heroku Procfile", "One service each; only web gets a domain"],
        ["PostgreSQL, MySQL, Redis", "A Zeabur OSS database, with the data exported and restored"],
        ["Environment variables", "Environment variables, with secret values stored separately"],
        ["A volume or disk", "A disk, with the files copied over"],
        ["Scheduled jobs", "Scheduled jobs"],
        ["Custom domains", "The same domains; HTTPS certificates are issued after you change DNS"],
      ],
      note: "Fly.io secrets cannot be read back, so you will need to provide them. Railway databases need temporary public access during export; turn it off after the migration.",
    },
    steps: {
      title: "How the migration works",
      items: [
        {
          title: "Inventory your services",
          body: "Uses your current platform's CLI to list services, variables, databases, disks, and domains, then exports the data.",
        },
        {
          title: "Set up a new server",
          body: "Shows the server plan and monthly price. After you approve and pay, it installs Kubernetes and Zeabur OSS.",
        },
        {
          title: "Rebuild and test",
          body: "Rebuilds each service on the new server, restores your data, and tests each one on a temporary address.",
        },
        {
          title: "Switch over",
          body: "With your approval, it stops the old services and runs a final data sync so you can update DNS.",
        },
      ],
      you: "Your old services stay in place until you delete them, so you can switch back.",
    },
    faq: {
      title: "Questions",
      items: [
        {
          q: "Which platforms can I move from?",
          a: "The migration guide includes commands for Railway, Render, Heroku, and Fly.io. You can follow the same steps for any platform that lets you export your code, variables, and databases.",
        },
        {
          q: "Will my site have downtime during the migration?",
          a: "Briefly. You cut over only after the new services pass tests: stop the old services, run one final data sync, and update DNS. Downtime lasts for that final sync plus DNS propagation.",
        },
        {
          q: "Do databases move too?",
          a: "Yes. The AI uses each platform's supported export method, such as a Heroku backup or pg_dump, restores it on the new server, and switches over only after tests pass and you approve.",
        },
        {
          q: "How big a server do I need?",
          a: "Match the memory your services used on your old plan, plus room for K3s and Zeabur OSS. Building from Git needs at least 4 GiB. Keep at least 30 GiB of free disk space on top of your migrated data.",
        },
        {
          q: "Do I need to know Kubernetes?",
          a: "No. You deploy, add domains, and set variables in the dashboard. When something breaks, Claude Code or Codex can investigate with kubectl for you.",
        },
      ],
    },
  },
}
