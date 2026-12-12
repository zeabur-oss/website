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
    accent: "自己的主機。",
    lead: "Railway、Render、Heroku 和 Fly.io 上的服務、變數和資料庫，都能搬到你自己主機上的 Zeabur 開源版。一樣從 Git 部署，主機和資料都在你手上。",
    prompt: prompt("zh-TW", "讀 {doc}，把我在 Railway 的服務搬到我自己伺服器上的 Zeabur 開源版。"),
    guide: "搬家指南",
    why: {
      title: "搬到自己的主機",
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
          title: "一樣從 Git 部署",
          body: "推送新的提交就重新建置、上線。可以用儲存庫的 Dockerfile，或讓 Railpack 判斷語言來建置。",
        },
        {
          title: "交給 AI 搬家",
          body: "把上面那句話貼給 Claude Code 或 Codex，它會照搬家指南一步步做。付款由你在服務商的頁面完成，每次改動新主機之前，它都會先問你。",
        },
      ],
    },
    map: {
      title: "原本的東西搬到哪裡",
      head: ["原本平台上的", "在 Zeabur 開源版"],
      rows: [
        ["從 Git 建置的服務", "從同一個 Git 儲存庫建置的服務"],
        ["Heroku Procfile 的 web 和 worker", "各一個服務，web 才加網域"],
        ["PostgreSQL、MySQL、Redis", "Zeabur 開源版的資料庫，資料匯出後還原"],
        ["環境變數", "環境變數，機密的值另外存放"],
        ["Volume 或磁碟", "磁碟，檔案複製過去"],
        ["定時工作", "排程工作"],
        ["自訂網域", "同一個網域，改 DNS 後自動簽發 HTTPS 憑證"],
      ],
      note: "Fly.io 的 secrets 讀不出值，要由你提供。Railway 的資料庫要暫時開放公開連線才能匯出，搬完再關掉。",
    },
    steps: {
      title: "AI 會怎麼搬",
      items: [
        {
          title: "列出要搬的東西",
          body: "用平台自己的 CLI 列出服務、變數、資料庫、磁碟和網域，並匯出資料。",
        },
        {
          title: "準備新主機",
          body: "寫出主機的方案和每月價格，你同意並付款後，裝好 Kubernetes 和 Zeabur 開源版。",
        },
        {
          title: "重建並測試",
          body: "在新主機重建每個服務、還原資料，用臨時網址逐一測試。",
        },
        {
          title: "切換",
          body: "你同意後，停掉舊的服務、最後同步一次資料，你再改 DNS。",
        },
      ],
      you: "刪掉原本平台上的服務之前，舊的服務都還在，隨時可以切回去。",
    },
    faq: {
      title: "常見問題",
      items: [
        {
          q: "可以從哪些平台搬？",
          a: "搬家指南寫了 Railway、Render、Heroku 和 Fly.io 的指令。其他平台只要能匯出程式碼、變數和資料庫，也能照同樣的步驟搬。",
        },
        {
          q: "搬家時網站會暫停嗎？",
          a: "會暫停一下。新主機上的服務測試好之後才切換：停掉舊的服務、最後同步一次資料，再改 DNS。暫停的時間是最後一次同步加上 DNS 生效的時間。",
        },
        {
          q: "資料庫會一起搬嗎？",
          a: "會。AI 用平台提供的方式匯出資料庫，例如 Heroku 的備份或 pg_dump，在新主機上還原，測試過、你也確認後才切換。",
        },
        {
          q: "主機要多大？",
          a: "記憶體要放得下服務在原本方案用的量，再留一些給 K3s 和 Zeabur 開源版。要從 Git 建置，至少 4 GiB。磁碟至少空出 30 GiB，再加上要搬的資料。",
        },
        {
          q: "不會 Kubernetes，可以用嗎？",
          a: "可以。部署、網域和變數都在面板上操作。遇到問題時，可以請 Claude Code 或 Codex 用 kubectl 幫你查。",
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
    accent: "自己的服务器。",
    lead: "Railway、Render、Heroku 和 Fly.io 上的服务、变量和数据库，都能迁到你自己服务器上的 Zeabur 开源版。一样从 Git 部署，服务器和数据都在你手里。",
    prompt: prompt("zh-CN", "读 {doc}，把我在 Railway 的服务迁到我自己服务器上的 Zeabur 开源版。"),
    guide: "迁移指南",
    why: {
      title: "迁到自己的服务器",
      items: [
        {
          title: "数据在你自己的服务器上",
          body: "服务和数据库都运行在你租的服务器上，备份存到哪里也由你决定。",
        },
        {
          title: "不收费，也没有按用量计费",
          body: "Zeabur 开源版不收费。服务器和备份存储的费用，付给你选的云服务商。",
        },
        {
          title: "一样从 Git 部署",
          body: "推送新的提交就重新构建、上线。可以用仓库里的 Dockerfile，或让 Railpack 识别语言来构建。",
        },
        {
          title: "交给 AI 迁移",
          body: "把上面那句话发给 Claude Code 或 Codex，它会按迁移指南一步步操作。付款由你在服务商的页面完成，每次改动新服务器之前，它都会先问你。",
        },
      ],
    },
    map: {
      title: "原来的东西迁到哪里",
      head: ["原来平台上的", "在 Zeabur 开源版"],
      rows: [
        ["从 Git 构建的服务", "从同一个 Git 仓库构建的服务"],
        ["Heroku Procfile 里的 web 和 worker", "各一个服务，只有 web 添加域名"],
        ["PostgreSQL、MySQL、Redis", "Zeabur 开源版的数据库，数据导出后恢复"],
        ["环境变量", "环境变量，密钥的值单独存放"],
        ["Volume 或磁盘", "磁盘，文件复制过去"],
        ["定时任务", "定时任务"],
        ["自定义域名", "同一个域名，改 DNS 后自动签发 HTTPS 证书"],
      ],
      note: "Fly.io 的 secrets 读不出值，要由你提供。Railway 的数据库要临时开启公网访问才能导出，迁完再关掉。",
    },
    steps: {
      title: "AI 会怎么迁移",
      items: [
        {
          title: "列出要迁的东西",
          body: "用平台自己的 CLI 列出服务、变量、数据库、磁盘和域名，并导出数据。",
        },
        {
          title: "准备新服务器",
          body: "写出服务器的套餐和每月价格，你同意并付款后，装好 Kubernetes 和 Zeabur 开源版。",
        },
        {
          title: "重建并测试",
          body: "在新服务器重建每个服务、恢复数据，用临时网址逐个测试。",
        },
        {
          title: "切换",
          body: "你同意后，停掉旧的服务、最后同步一次数据，你再改 DNS。",
        },
      ],
      you: "删掉原来平台上的服务之前，旧的服务都还在，随时可以切回去。",
    },
    faq: {
      title: "常见问题",
      items: [
        {
          q: "可以从哪些平台迁移？",
          a: "迁移指南写了 Railway、Render、Heroku 和 Fly.io 的命令。其他平台只要能导出代码、变量和数据库，也能按同样的步骤迁移。",
        },
        {
          q: "迁移时网站会中断吗？",
          a: "会中断一会儿。新服务器上的服务测试好之后才切换：停掉旧的服务、最后同步一次数据，再改 DNS。中断的时间是最后一次同步加上 DNS 生效的时间。",
        },
        {
          q: "数据库会一起迁移吗？",
          a: "会。AI 用平台提供的方式导出数据库，比如 Heroku 的备份或 pg_dump，在新服务器上恢复，测试通过、你也确认后才切换。",
        },
        {
          q: "服务器需要什么配置？",
          a: "内存要放得下服务在原来套餐用的量，再给 K3s 和 Zeabur 开源版留一些。要从 Git 构建，至少 4 GiB。磁盘至少空出 30 GiB，再加上要迁移的数据。",
        },
        {
          q: "不会 Kubernetes，可以用吗？",
          a: "可以。部署、域名和变量都在面板上操作。遇到问题时，可以让 Claude Code 或 Codex 用 kubectl 帮你排查。",
        },
      ],
    },
  },
  en: {
    meta: {
      title: "Move from Railway, Render, Heroku, or Fly.io to your own server",
      description:
        "Move your services, variables, and databases from Railway, Render, Heroku, or Fly.io to Zeabur OSS on your own server. Paste one line into Claude Code or Codex, and it follows the moving guide step by step.",
    },
    title: "Move from Railway or Render",
    accent: "to your own server.",
    lead: "Services, variables, and databases on Railway, Render, Heroku, and Fly.io can all move to Zeabur OSS on your own server. You still deploy from Git, and the server and the data are yours.",
    prompt: prompt(
      "en",
      "Read {doc} and move my services from Railway to Zeabur OSS on my own server.",
    ),
    guide: "Moving guide",
    why: {
      title: "Move to your own server",
      items: [
        {
          title: "Your data stays on your server",
          body: "Services and databases run on the server you rent, and you decide where the backups go.",
        },
        {
          title: "No fees and no usage billing",
          body: "Zeabur OSS is free. You pay your provider for the server and the backup storage.",
        },
        {
          title: "Still deploy from Git",
          body: "Push a new commit and it builds and goes live again. Build with the Dockerfile in your repository, or let Railpack detect the language.",
        },
        {
          title: "Let AI do the move",
          body: "Paste the line above into Claude Code or Codex, and it follows the moving guide step by step. You pay on your provider's own page, and it asks you before each change to the new server.",
        },
      ],
    },
    map: {
      title: "Where each thing goes",
      head: ["On your old platform", "In Zeabur OSS"],
      rows: [
        ["A service built from Git", "A service built from the same Git repository"],
        ["web and worker in a Heroku Procfile", "One service each; only web gets a domain"],
        ["PostgreSQL, MySQL, Redis", "A Zeabur OSS database, with the data exported and restored"],
        ["Environment variables", "Environment variables, with secret values kept apart"],
        ["A volume or disk", "A disk, with the files copied over"],
        ["Scheduled jobs", "Scheduled jobs"],
        ["Custom domains", "The same domains; HTTPS certificates are issued after you change DNS"],
      ],
      note: "Fly.io secret values cannot be read back, so you supply them. A Railway database needs public access for a while to export it; turn it off after the move.",
    },
    steps: {
      title: "How the AI moves it",
      items: [
        {
          title: "List what to move",
          body: "It uses the platform's own CLI to list services, variables, databases, disks, and domains, and exports the data.",
        },
        {
          title: "Set up a new server",
          body: "It writes out the server's plan and monthly price. After you agree and pay, it installs Kubernetes and Zeabur OSS.",
        },
        {
          title: "Rebuild and test",
          body: "It rebuilds each service on the new server, restores the data, and tests each one on a temporary address.",
        },
        {
          title: "Switch over",
          body: "When you agree, it stops the old services and syncs the data one last time, then you change DNS.",
        },
      ],
      you: "Until you delete the services on your old platform, they stay in place and you can switch back.",
    },
    faq: {
      title: "Questions",
      items: [
        {
          q: "Which platforms can I move from?",
          a: "The moving guide has the commands for Railway, Render, Heroku, and Fly.io. Any other platform that lets you export your code, variables, and databases can follow the same steps.",
        },
        {
          q: "Will my site go down while I move?",
          a: "Briefly. You switch over only after the services on the new server pass their tests: stop the old services, sync the data one last time, then change DNS. The pause lasts as long as that last sync plus the time DNS takes to update.",
        },
        {
          q: "Do databases move too?",
          a: "Yes. The AI exports each database the way the platform supports, such as a Heroku backup or pg_dump, restores it on the new server, and switches over only after the tests pass and you agree.",
        },
        {
          q: "How big a server do I need?",
          a: "Enough memory for what your services used on the old plan, plus some room for K3s and Zeabur OSS. To build from Git, use at least 4 GiB. Keep at least 30 GiB of disk free, plus the size of the data you move.",
        },
        {
          q: "Can I use it without knowing Kubernetes?",
          a: "Yes. You deploy, add domains, and set variables in the panel. When something goes wrong, Claude Code or Codex can look into it with kubectl for you.",
        },
      ],
    },
  },
}
