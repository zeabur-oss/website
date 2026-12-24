import type { SiteLocale } from "../../lib/urls.ts"
import type { PageBase } from "../page-copy.ts"

export type AiPath = { via: string; caption: string; title: string; body: string }

export type AiCopy = PageBase & {
  prompt: string
  promptNote: string
  paths: {
    title: string
    accent: string
    computer: [string, string]
    projects: string[]
    simple: AiPath
    careful: AiPath & { prompt: string }
  }
  same: { title: string; body: string; left: string; center: [string, string]; right: string }
  asks: { title: string; rows: [string, string][] }
  alerts: { title: string; accent: string; body: string; alt: string; link: string }
}

const zhTW: AiCopy = {
  meta: {
    title: "用 AI 工具操作叢集：Claude Code、Codex 管 Zeabur 開源版",
    description:
      "Zeabur 開源版的服務都存成標準的 Kubernetes 設定，Claude Code 和 Codex 連上主機就能部署、查問題和改設定，要分權限時也能用只限單一專案的 API 權杖。",
  },
  title: "Claude Code 會用 Kubernetes，",
  accent: "就會管理 Zeabur 開源版",
  lead: "Zeabur 開源版的服務都存成標準的 Kubernetes 設定，Claude Code 和 Codex 本來就懂，連上主機就能部署、查問題和改設定。",
  prompt: "",
  promptNote: "貼到 Claude Code 或 Codex，把位址換成你的主機。",
  paths: {
    title: "可以開放整個叢集，也可以只開放一個專案",
    accent: "",
    computer: ["你的電腦", "Claude Code"],
    projects: ["shop", "blog", "billing"],
    simple: {
      via: "SSH",
      caption: "整個叢集",
      title: "用 SSH 連進主機",
      body: "如果主機只有你一個人管，可以讓 Claude Code 直接用 SSH 連進主機執行 Kubernetes 指令，操作整個叢集；不想交出 SSH 的話，也能照文件設定 kubeconfig，透過 Zeabur Identity 用你的帳號登入，權限和你一樣。",
    },
    careful: {
      via: "API 權杖",
      caption: "只有 shop",
      title: "用 API 權杖",
      body: "如果是多人共用的叢集，可以在「成員」→「API 權杖」建立只限 shop 使用的權杖，把附上的 kubeconfig 交給 Claude Code，這樣它就只能動 shop，權杖到期後就不能再用。",
      prompt: "",
    },
  },
  same: {
    title: "面板和 Claude Code 改的是同一份設定",
    body: "在面板改了環境變數，Claude Code 查得到；Claude Code 改了副本數，面板也會顯示，不用另外教它 Zeabur 怎麼用。",
    left: "Zeabur 面板",
    center: ["Kubernetes", "同一份設定"],
    right: "Claude Code",
  },
  asks: {
    title: "部署、查錯和升級，用講的就可以",
    rows: [
      ["部署", "「把這個 repo 部署到 shop 專案，網域用 shop.example.com。」"],
      ["查問題", "「worker 一直重開，幫我看 log 和事件，告訴我原因，先不要改。」"],
      ["調設定", "「api 記憶體快滿了，建議一個新的上限，先給我看會改哪裡。」"],
      ["升級", "「照升級說明把 Zeabur 開源版升到最新版，每一步先問我。」"],
    ],
  },
  alerts: {
    title: "節點、服務或備份出錯時，主動通知你",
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
      "Zeabur 开源版的服务都存成标准的 Kubernetes 配置，Claude Code 和 Codex 连上服务器就能部署、排查问题和改配置，要分权限时也能用只限单个项目的 API 令牌。",
  },
  title: "Claude Code 会用 Kubernetes，",
  accent: "就会管理 Zeabur 开源版",
  lead: "Zeabur 开源版的服务都存成标准的 Kubernetes 配置，Claude Code 和 Codex 本来就懂，连上服务器就能部署、排查问题和改配置。",
  prompt: "",
  promptNote: "粘贴到 Claude Code 或 Codex，把地址换成你的服务器。",
  paths: {
    title: "可以开放整个集群，也可以只开放一个项目",
    accent: "",
    computer: ["你的电脑", "Claude Code"],
    projects: ["shop", "blog", "billing"],
    simple: {
      via: "SSH",
      caption: "整个集群",
      title: "用 SSH 连进服务器",
      body: "如果服务器只有你一个人管，可以让 Claude Code 直接用 SSH 连进服务器执行 Kubernetes 命令，操作整个集群；不想交出 SSH 的话，也能按文档配置 kubeconfig，通过 Zeabur Identity 用你的账号登录，权限和你一样。",
    },
    careful: {
      via: "API 令牌",
      caption: "只有 shop",
      title: "用 API 令牌",
      body: "如果是多人共用的集群，可以在“成员”→“API 令牌”创建只限 shop 使用的令牌，把附带的 kubeconfig 交给 Claude Code，这样它就只能动 shop，令牌到期后就不能再用。",
      prompt: "",
    },
  },
  same: {
    title: "面板和 Claude Code 改的是同一份配置",
    body: "在面板改了环境变量，Claude Code 能查到；Claude Code 改了副本数，面板也会显示，不用另外教它 Zeabur 怎么用。",
    left: "Zeabur 面板",
    center: ["Kubernetes", "同一份配置"],
    right: "Claude Code",
  },
  asks: {
    title: "部署、排查和升级，直接说就可以",
    rows: [
      ["部署", "“把这个 repo 部署到 shop 项目，域名用 shop.example.com。”"],
      ["排查问题", "“worker 一直重启，帮我看日志和事件，告诉我原因，先不要改。”"],
      ["调配置", "“api 内存快满了，建议一个新的上限，先给我看看要改哪里。”"],
      ["升级", "“按升级说明把 Zeabur 开源版升到最新版，每一步先问我。”"],
    ],
  },
  alerts: {
    title: "节点、服务或备份出错时，主动通知你",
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
      "Zeabur OSS stores every service as standard Kubernetes configuration, so Claude Code and Codex can deploy, debug, and change settings on your server or through a single-project API token.",
  },
  title: "Claude Code already knows",
  accent: "how to manage Zeabur OSS",
  lead: "Because Zeabur OSS stores every service as standard Kubernetes configuration, Claude Code and Codex can connect to your server to deploy, debug, and change settings right away.",
  prompt: "",
  promptNote: "Paste into Claude Code or Codex with your server address.",
  paths: {
    title: "Two ways to connect",
    accent: "",
    computer: ["Your computer", "Claude Code"],
    projects: ["shop", "blog", "billing"],
    simple: {
      via: "SSH",
      caption: "The whole cluster",
      title: "Connect over SSH",
      body: "Runs Kubernetes commands across the whole cluster, best for a server you manage alone. To skip SSH, have Claude Code create a kubeconfig from the docs and sign in through Zeabur Identity with your own permissions.",
    },
    careful: {
      via: "API token",
      caption: "Only shop",
      title: "Scope access with an API token",
      body: "Under Members → API tokens, create an expiring token that can only manage shop, then give its kubeconfig to Claude Code. This suits a shared cluster.",
      prompt: "",
    },
  },
  same: {
    title: "The dashboard and Claude Code edit the same config",
    body: "Change an environment variable in the dashboard and Claude Code sees it; change the replica count with Claude Code and the dashboard shows it.",
    left: "Zeabur dashboard",
    center: ["Kubernetes", "Same configuration"],
    right: "Claude Code",
  },
  asks: {
    title: "Ask in plain language",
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

const prompts: Record<SiteLocale, { simple: string[]; careful: string[] }> = {
  "zh-TW": {
    simple: [
      "我的 Zeabur 開源版裝在 203.0.113.10，用 ssh root@203.0.113.10 連得上。",
      "連上去看 shop 專案的服務和最近的事件，告訴我有沒有問題。",
      "要改任何東西之前，先告訴我會改哪些地方，等我同意。",
    ],
    careful: [
      "用 ~/shop.yaml 這份 kubeconfig 操作我的 Zeabur 開源版。",
      "看 shop 專案的服務和最近的事件，告訴我有沒有問題。",
      "要改任何東西之前，先告訴我會改哪些地方，等我同意。",
    ],
  },
  "zh-CN": {
    simple: [
      "我的 Zeabur 开源版装在 203.0.113.10，用 ssh root@203.0.113.10 连得上。",
      "连上去看 shop 项目的服务和最近的事件，告诉我有没有问题。",
      "要改任何东西之前，先告诉我会改哪些地方，等我同意。",
    ],
    careful: [
      "用 ~/shop.yaml 这份 kubeconfig 操作我的 Zeabur 开源版。",
      "看 shop 项目的服务和最近的事件，告诉我有没有问题。",
      "要改任何东西之前，先告诉我会改哪些地方，等我同意。",
    ],
  },
  en: {
    simple: [
      "My Zeabur OSS runs on 203.0.113.10, and I can reach it with ssh root@203.0.113.10.",
      "Connect and look at the shop project's services and recent events, and tell me if anything is wrong.",
      "Before you change anything, tell me what you will change and wait for my approval.",
    ],
    careful: [
      "Use the kubeconfig at ~/shop.yaml to work on my Zeabur OSS.",
      "Look at the shop project's services and recent events, and tell me if anything is wrong.",
      "Before you change anything, tell me what you will change and wait for my approval.",
    ],
  },
}
for (const locale of Object.keys(prompts) as SiteLocale[]) {
  aiCopy[locale].prompt = prompts[locale].simple.join("\n")
  aiCopy[locale].paths.careful.prompt = prompts[locale].careful.join("\n")
}
