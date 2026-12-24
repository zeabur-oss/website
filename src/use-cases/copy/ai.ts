import type { SiteLocale } from "../../lib/urls.ts"
import type { PageBase } from "../page-copy.ts"

export type AiPath = { title: string; body: string; prompt: string }

export type AiCopy = PageBase & {
  start: string
  paths: {
    title: string
    accent: string
    /** Sign in as the person, for apps. */
    account: AiPath
    /** Reach the server, for upgrades. */
    ssh: AiPath
  }
  same: { title: string; body: string; alt: string }
  asks: { title: string; rows: [string, string][] }
  alerts: { title: string; accent: string; body: string; alt: string; link: string }
}

const zhTW: AiCopy = {
  meta: {
    title: "用 AI 工具操作叢集：Claude Code、Codex 管 Zeabur 開源版",
    description:
      "Claude Code 和 Codex 用你的身分登入 Zeabur 開源版，就能部署服務、查問題和改設定。從頭到尾不用交出密碼或權杖。",
  },
  title: "用 Claude Code 和 Codex",
  accent: "管理 Zeabur 開源版",
  lead: "Claude Code 和 Codex 用你的身分登入後，就能部署服務、查問題和改設定，從頭到尾不用交出密碼或權杖。",
  start: "讓 AI 登入",
  paths: {
    title: "AI 怎麼連上 Zeabur 開源版",
    accent: "",
    account: {
      title: "用你的身分登入",
      body: "AI 會給你一個網址，你在瀏覽器登入並核准後，它就有和你帳號一樣的權限。想限制範圍，就用只在一個專案當開發者的帳號核准，不要用管理員帳號。",
      prompt: [
        "在 https://zeabur.example.com 的 Zeabur 開源版、「shop」專案裡，用我的身分操作。先執行 `npx skills add zeabur-oss/zeabur`，再照它加入的 zeabur-oss skill 做。",
        "沒有它的 kubeconfig 的話，照 https://oss.zeabur.com/zh-TW/docs/zeabur/deploy/from-outside.md 的「交給 Agent 用你的身分登入」寫一個。把 kubelogin 印出的網址給我，等我核准。",
        "每次改動後，自己等部署完成，再檢查狀態和日誌。",
      ].join("\n"),
    },
    ssh: {
      title: "升級時用 SSH",
      body: "升級 Zeabur 開源版會改到主機，這時才需要讓 AI 用 SSH 連進去。它會先讀過升級須知，列出要改動的內容，快照由你自己建立。",
      prompt: [
        "照著 https://oss.zeabur.com/zh-TW/docs/zeabur/upgrade/steps.md 把我伺服器上的 Zeabur 開源版升級到最新版。",
        "伺服器在 203.0.113.10，用 ssh root@203.0.113.10 連得上。",
      ].join("\n"),
    },
  },
  same: {
    title: "面板和 Claude Code 改的是同一份設定",
    body: "在面板改了環境變數，Claude Code 查得到；Claude Code 改了副本數，面板也會顯示。",
    alt: "web 的運算資源設定：副本數是 2",
  },
  asks: {
    title: "可以請 AI 做的事",
    rows: [
      ["部署", "「把這個 repo 部署到 shop 專案，網域用 shop.example.com。」"],
      ["查問題", "「worker 一直重開，幫我看 log 和事件，告訴我原因，先不要改。」"],
      ["調設定", "「api 記憶體快滿了，建議一個新的上限，先給我看會改哪裡。」"],
      ["升級", "「照升級說明把 Zeabur 開源版升到最新版，每一步先問我。」"],
    ],
  },
  alerts: {
    title: "節點、服務或備份出錯時的通知",
    accent: "",
    body: "裝好 VictoriaMetrics 元件後，節點未就緒、服務反覆當機或備份失敗時，Zeabur 開源版會把通知送到 Slack、Telegram 或信箱。",
    alt: "新增通知管道：送到 Slack，勾選三種事件",
    link: "設定通知",
  },
}

const zhCN: AiCopy = {
  meta: {
    title: "用 AI 工具操作集群：Claude Code、Codex 管理 Zeabur 开源版",
    description:
      "Claude Code 和 Codex 用你的身份登录 Zeabur 开源版，就能部署服务、排查问题和改配置。从头到尾不用交出密码或令牌。",
  },
  title: "用 Claude Code 和 Codex",
  accent: "管理 Zeabur 开源版",
  lead: "Claude Code 和 Codex 用你的身份登录后，就能部署服务、排查问题和改配置，从头到尾不用交出密码或令牌。",
  start: "让 AI 登录",
  paths: {
    title: "AI 怎么连上 Zeabur 开源版",
    accent: "",
    account: {
      title: "用你的身份登录",
      body: "AI 会给你一个网址，你在浏览器登录并批准后，它就有和你账号一样的权限。想限制范围，就用只在一个项目当开发者的账号批准，不要用管理员账号。",
      prompt: [
        "在 https://zeabur.example.com 的 Zeabur 开源版、“shop”项目中，以我的身份操作。先运行 `npx skills add zeabur-oss/zeabur`，再按照它添加的 zeabur-oss skill 操作。",
        "如果没有它的 kubeconfig，按照 https://oss.zeabur.com/zh-CN/docs/zeabur/deploy/from-outside.md 中的“交给 Agent 以你的身份登录”写一个。把 kubelogin 输出的网址发给我，等我批准。",
        "每次改动后，自己等待部署完成，再检查状态和日志。",
      ].join("\n"),
    },
    ssh: {
      title: "升级时用 SSH",
      body: "升级 Zeabur 开源版会改到服务器，这时才需要让 AI 用 SSH 连进去。它会先读过升级须知，列出要改动的内容，快照由你自己创建。",
      prompt: [
        "按照 https://oss.zeabur.com/zh-CN/docs/zeabur/upgrade/steps.md 把我服务器上的 Zeabur 开源版升级到最新版。",
        "服务器在 203.0.113.10，用 ssh root@203.0.113.10 连得上。",
      ].join("\n"),
    },
  },
  same: {
    title: "面板和 Claude Code 改的是同一份配置",
    body: "在面板改了环境变量，Claude Code 能查到；Claude Code 改了副本数，面板也会显示。",
    alt: "web 的计算资源设置：副本数是 2",
  },
  asks: {
    title: "可以让 AI 做的事",
    rows: [
      ["部署", "“把这个 repo 部署到 shop 项目，域名用 shop.example.com。”"],
      ["排查问题", "“worker 一直重启，帮我看日志和事件，告诉我原因，先不要改。”"],
      ["调配置", "“api 内存快满了，建议一个新的上限，先给我看看要改哪里。”"],
      ["升级", "“按升级说明把 Zeabur 开源版升到最新版，每一步先问我。”"],
    ],
  },
  alerts: {
    title: "节点、服务或备份出错时的通知",
    accent: "",
    body: "装好 VictoriaMetrics 组件后，节点未就绪、服务反复崩溃或备份失败时，Zeabur 开源版会把通知发到 Slack、Telegram 或邮箱。",
    alt: "添加通知渠道：发到 Slack，勾选三种事件",
    link: "设置通知",
  },
}

const en: AiCopy = {
  meta: {
    title: "Manage Zeabur OSS with Claude Code and Codex",
    description:
      "Claude Code and Codex sign in to Zeabur OSS as you to deploy, debug, and change settings. You never share a password or token.",
  },
  title: "Manage Zeabur OSS",
  accent: "with Claude Code and Codex",
  lead: "Claude Code and Codex sign in as you to deploy, debug, and change settings. You never share a password or token.",
  start: "Let AI sign in",
  paths: {
    title: "How AI connects to Zeabur OSS",
    accent: "",
    account: {
      title: "Sign in as you",
      body: "AI gives you a link. Once you sign in and approve it, AI has the same access as your account. To limit it, approve with an account that is a developer in one project, not an admin account.",
      prompt: [
        'Work in my Zeabur OSS at https://zeabur.example.com, in the project "shop", as me. First run `npx skills add zeabur-oss/zeabur` and follow the zeabur-oss skill it adds.',
        'If you have no kubeconfig for it, write one as "Let an agent sign in as you" in https://oss.zeabur.com/docs/zeabur/deploy/from-outside.md shows. Give me the address kubelogin prints and wait until I approve.',
        "After each change, wait for the deploy and check its status and logs yourself.",
      ].join("\n"),
    },
    ssh: {
      title: "Use SSH for upgrades",
      body: "Upgrading Zeabur OSS changes the server, so AI needs SSH for that. It reads the upgrade notes first and lists what it will change. You take the snapshot yourself.",
      prompt: [
        "Upgrade Zeabur OSS on my server to the latest version by following https://oss.zeabur.com/docs/zeabur/upgrade/steps.md.",
        "The server is 203.0.113.10, and I can reach it with ssh root@203.0.113.10.",
      ].join("\n"),
    },
  },
  same: {
    title: "The dashboard and Claude Code edit the same config",
    body: "Change an environment variable in the dashboard and Claude Code sees it; change the replica count with Claude Code and the dashboard shows it.",
    alt: "Compute settings for web, with 2 replicas",
  },
  asks: {
    title: "What you can ask",
    rows: [
      ["Deploy", "“Deploy this repo to the shop project and serve it at shop.example.com.”"],
      [
        "Debug",
        "“worker keeps restarting. Read its logs and events and tell me why. Don't change anything yet.”",
      ],
      [
        "Tune",
        "“api is nearly out of memory. Suggest a new limit and show me what will change first.”",
      ],
      [
        "Upgrade",
        "“Upgrade Zeabur OSS to the latest version following the upgrade guide. Ask me before each step.”",
      ],
    ],
  },
  alerts: {
    title: "Get notified when a node, service, or backup fails",
    accent: "",
    body: "AI only checks when you ask. With the VictoriaMetrics component installed, Zeabur OSS sends alerts to Slack, Telegram, or email for unready nodes, crash-looping services, and failed backups.",
    alt: "Add a notification channel: send three selected events to Slack",
    link: "Set up notifications",
  },
}

export const aiCopy: Record<SiteLocale, AiCopy> = { "zh-TW": zhTW, "zh-CN": zhCN, en }
