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
  asks: { label: string; title: string; rows: [string, string][] }
  alerts: { label: string; title: string; accent: string; body: string; alt: string; link: string }
}

const zhTW: AiCopy = {
  meta: {
    title: "用 AI 工具操作叢集：Claude Code、Codex 管 Zeabur 開源版",
    description:
      "Zeabur 開源版的服務都存成標準的 Kubernetes 設定。Claude Code、Codex 連上主機就能部署、查問題、改設定；要分權限，用只能動一個專案的 API 權杖。",
  },
  title: "Claude Code 會用 Kubernetes，",
  accent: "就會管理 Zeabur 開源版。",
  lead: "Zeabur 開源版的服務都存成標準的 Kubernetes 設定。Claude Code、Codex 本來就會 Kubernetes 的指令，連上主機就能部署、查問題、改設定。",
  prompt: "",
  promptNote: "貼到 Claude Code 或 Codex，把位址換成你的主機。",
  paths: {
    title: "兩種連線方式。",
    accent: "",
    computer: ["你的電腦", "Claude Code"],
    projects: ["shop", "blog", "billing"],
    simple: {
      via: "SSH",
      caption: "整個叢集",
      title: "用 SSH 連進主機",
      body: "Claude Code 從你的電腦用 SSH 連進主機，在上面執行 Kubernetes 指令。它能操作整個叢集，適合你一個人管的主機。不想交出 SSH，也可以照文件讓它寫好 kubeconfig，用你的帳號透過 Zeabur Identity 登入，權限和你一樣。",
    },
    careful: {
      via: "API 權杖",
      caption: "只有 shop",
      title: "用 API 權杖",
      body: "在「成員」→「API 權杖」建立只能用 shop 的權杖，把附上的 kubeconfig 交給 Claude Code。它只能動 shop，權杖到期就不能再用。適合多人共用的叢集。",
      prompt: "",
    },
  },
  same: {
    title: "面板和 Claude Code 改的是同一份設定。",
    body: "在面板改了環境變數，Claude Code 查得到；Claude Code 改了副本數，面板也會顯示。Claude Code 不用事先學習 Zeabur 是什麼。",
    left: "Zeabur 面板",
    center: ["Kubernetes", "同一份設定"],
    right: "Claude Code",
  },
  asks: {
    label: "實際用起來",
    title: "例如這樣說。",
    rows: [
      ["部署", "「把這個 repo 部署到 shop 專案，網域用 shop.example.com。」"],
      ["查問題", "「worker 一直重開，幫我看 log 和事件，告訴我原因，先不要改。」"],
      ["調設定", "「api 記憶體快滿了，建議一個新的上限，先給我看會改哪裡。」"],
      ["升級", "「照升級說明把 Zeabur 開源版升到最新版，每一步先問我。」"],
    ],
  },
  alerts: {
    label: "AI 不會主動找你",
    title: "節點、服務或備份出錯時，通知你。",
    accent: "",
    body: "平常都是你想到什麼才問 AI。裝好 VictoriaMetrics 元件後，節點未就緒、服務反覆當機、備份失敗，Zeabur 開源版會送到 Slack、Telegram 或信箱。",
    alt: "新增通知管道：送到 Slack，勾選三種事件",
    link: "設定通知",
  },
}

const zhCN: AiCopy = {
  meta: {
    title: "用 AI 工具操作集群：Claude Code、Codex 管理 Zeabur 开源版",
    description:
      "Zeabur 开源版的服务都存成标准的 Kubernetes 配置。Claude Code、Codex 连上服务器就能部署、排查问题、改配置；要分权限，用只能操作一个项目的 API 令牌。",
  },
  title: "Claude Code 会用 Kubernetes，",
  accent: "就会管理 Zeabur 开源版。",
  lead: "Zeabur 开源版的服务都存成标准的 Kubernetes 配置。Claude Code、Codex 本来就会 Kubernetes 的命令，连上服务器就能部署、排查问题、改配置。",
  prompt: "",
  promptNote: "粘贴到 Claude Code 或 Codex，把地址换成你的服务器。",
  paths: {
    title: "两种连接方式。",
    accent: "",
    computer: ["你的电脑", "Claude Code"],
    projects: ["shop", "blog", "billing"],
    simple: {
      via: "SSH",
      caption: "整个集群",
      title: "用 SSH 连进服务器",
      body: "Claude Code 从你的电脑用 SSH 连进服务器，在上面执行 Kubernetes 命令。它能操作整个集群，适合你一个人管理的服务器。不想交出 SSH，也可以按文档让它写好 kubeconfig，用你的账号通过 Zeabur Identity 登录，权限和你一样。",
    },
    careful: {
      via: "API 令牌",
      caption: "只有 shop",
      title: "用 API 令牌",
      body: "在“成员”→“API 令牌”创建只能用 shop 的令牌，把附带的 kubeconfig 交给 Claude Code。它只能操作 shop，令牌到期就不能再用。适合多人共用的集群。",
      prompt: "",
    },
  },
  same: {
    title: "面板和 Claude Code 改的是同一份配置。",
    body: "在面板改了环境变量，Claude Code 查得到；Claude Code 改了副本数，面板也会显示。Claude Code 不用事先学习 Zeabur 是什么。",
    left: "Zeabur 面板",
    center: ["Kubernetes", "同一份配置"],
    right: "Claude Code",
  },
  asks: {
    label: "实际用起来",
    title: "比如这样说。",
    rows: [
      ["部署", "“把这个 repo 部署到 shop 项目，域名用 shop.example.com。”"],
      ["排查问题", "“worker 一直重启，帮我看日志和事件，告诉我原因，先不要改。”"],
      ["调配置", "“api 内存快满了，建议一个新的上限，先给我看会改哪里。”"],
      ["升级", "“按升级说明把 Zeabur 开源版升到最新版，每一步先问我。”"],
    ],
  },
  alerts: {
    label: "AI 不会主动找你",
    title: "节点、服务或备份出错时，发告警通知。",
    accent: "",
    body: "平时都是你想到什么才问 AI。装好 VictoriaMetrics 组件后，节点未就绪、服务反复崩溃、备份失败，Zeabur 开源版会发到 Slack、Telegram 或邮箱。",
    alt: "添加通知渠道：发到 Slack，勾选三种事件",
    link: "设置通知",
  },
}

const en: AiCopy = {
  meta: {
    title: "Let AI tools run your cluster: Claude Code and Codex manage Zeabur OSS",
    description:
      "Zeabur OSS stores every service as standard Kubernetes configuration. Claude Code and Codex deploy, debug and change settings once they reach your server. To limit access, give them an API token for one project.",
  },
  title: "If Claude Code knows Kubernetes,",
  accent: "it can manage Zeabur OSS.",
  lead: "Zeabur OSS stores every service as standard Kubernetes configuration. Claude Code and Codex already know Kubernetes commands, so once they reach your server they can deploy, debug and change settings.",
  prompt: "",
  promptNote: "Paste this into Claude Code or Codex, with your server's address.",
  paths: {
    title: "Two ways to connect.",
    accent: "",
    computer: ["Your computer", "Claude Code"],
    projects: ["shop", "blog", "billing"],
    simple: {
      via: "SSH",
      caption: "The whole cluster",
      title: "Connect to the server over SSH",
      body: "Claude Code connects from your computer to the server over SSH and runs Kubernetes commands there. It can work on the whole cluster, which suits a server you manage alone. If you'd rather not hand over SSH, have it write a kubeconfig from the docs and sign in with your own account through Zeabur Identity, with the same rights as you.",
    },
    careful: {
      via: "API token",
      caption: "Only shop",
      title: "Use an API token",
      body: "Under Members → API tokens, create a token for shop only and give Claude Code the kubeconfig that comes with it. It can work only on shop, and the token stops working when it expires. This suits a cluster that several people share.",
      prompt: "",
    },
  },
  same: {
    title: "The panel and Claude Code edit the same configuration.",
    body: "Change an environment variable in the panel and Claude Code sees it. Change the replica count with Claude Code and the panel shows it. Claude Code does not need to learn what Zeabur is first.",
    left: "Zeabur panel",
    center: ["Kubernetes", "Same configuration"],
    right: "Claude Code",
  },
  asks: {
    label: "In practice",
    title: "Try asking",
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
        "“Upgrade Zeabur OSS to the latest version by the upgrade guide. Ask me before each step.”",
      ],
    ],
  },
  alerts: {
    label: "AI won't come to you",
    title: "Get notified when a node, service, or backup fails.",
    accent: "",
    body: "You ask AI only when something comes to mind. Once the VictoriaMetrics component is installed, Zeabur OSS sends a node that is not ready, a crash-looping service or a failed backup to Slack, Telegram or email.",
    alt: "Add a notification channel: send three ticked events to Slack",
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
