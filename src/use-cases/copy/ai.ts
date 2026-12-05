import type { SiteLocale } from "../../lib/urls.ts"
import { docsMarkdown, type PageBase } from "../page-copy.ts"

export type AiCopy = PageBase & {
  prompt: string
  promptNote: string
  why: { label: string; title: string; accent: string; body: string[]; alt: string }
  asks: { label: string; title: string; rows: [string, string][] }
  guards: { label: string; title: string; accent: string; cards: [string, string][]; admin: string }
  alerts: { label: string; title: string; accent: string; body: string; alt: string; link: string }
}

const prompt = (locale: SiteLocale, lines: string[]) =>
  lines
    .join("\n")
    .replace("{install}", docsMarkdown(locale, "install/one-command"))
    .replace("{existing}", docsMarkdown(locale, "install/existing-cluster"))

export const aiCopy: Record<SiteLocale, AiCopy> = {
  "zh-TW": {
    meta: {
      title: "用 AI 工具操作叢集：Claude Code、Codex 用 kubectl 管 Zeabur 開源版",
      description:
        "Zeabur 開源版的部署設定是標準的 Kubernetes 資源。Claude Code、Codex 用 kubectl 就能部署、查問題、改設定，只授權需要的專案。",
    },
    label: "使用情境 · 用 AI 管理叢集",
    title: "不是 Zeabur 裡有 AI，",
    accent: "是你的 AI 會管 Zeabur。",
    lead: "Zeabur 開源版的部署設定是標準的 Kubernetes 資源。Claude Code、Codex 用 kubectl 就能部署、查問題、改設定，不需要另外接 Zeabur 的 API。",
    prompt: "",
    promptNote: "貼到 Claude Code 或 Codex。提示詞要求每次變更前先列出內容，經你同意才套用。",
    why: {
      label: "為什麼不用另外接",
      title: "我們沒有替 AI",
      accent: "另做一套介面。",
      body: [
        "AI 工具直接用 kubectl 讀寫標準的 Kubernetes YAML。不用 MCP，也不用讀 Zeabur 的 API 文件。",
        "面板的 YAML 和 kubectl 讀到的是同一份設定。在面板改，kubectl 查得到；用 kubectl 改，面板也會更新。",
      ],
      alt: "在 shop 建立物件的編輯器，貼上三份 YAML",
    },
    asks: {
      label: "實際用起來",
      title: "平常就這樣跟它說。",
      rows: [
        ["部署", "「把這個 repo 部署到 shop 專案，網域用 shop.example.com。」"],
        ["查問題", "「worker 一直重開，幫我看 log 和事件，告訴我原因，先不要改。」"],
        ["調設定", "「api 記憶體快滿了，建議一個新的上限，跑 kubectl diff 給我看。」"],
        ["升級", "「照升級說明把 Zeabur 開源版升到最新版，每一步先問我。」"],
      ],
    },
    guards: {
      label: "護欄",
      title: "給 AI 一把",
      accent: "只開一扇門的鑰匙。",
      cards: [
        ["只給一個專案", "用 API 權杖授權一個專案的角色。AI 工具只能改 shop，碰不到 billing。"],
        ["時間到就失效", "每個權杖都有到期時間。忘了收回，也不會一直有效。"],
        [
          "先看再改",
          "kubectl 直接寫進 Kubernetes，不會經過面板的檢查畫面。想先看差異，在提示詞裡要求先跑 kubectl diff。",
        ],
      ],
      admin: "管理員帳號有整個叢集的權限，不要交給 AI。日常工作用一般帳號或專案權杖。",
    },
    alerts: {
      label: "AI 不會主動找你",
      title: "伺服器出事，",
      accent: "讓通知告訴你。",
      body: "平常都是你想到什麼才問 AI。裝好指標元件後，節點沒有就緒、服務反覆當機、備份失敗，Zeabur 開源版會送到 Slack、Telegram 或信箱。",
      alt: "新增通知管道：送到 Slack，勾選三種事件",
      link: "設定通知",
    },
  },
  "zh-CN": {
    meta: {
      title: "用 AI 工具操作集群：Claude Code、Codex 用 kubectl 管理 Zeabur 开源版",
      description:
        "Zeabur 开源版的部署配置是标准的 Kubernetes 资源。Claude Code、Codex 用 kubectl 就能部署、排查问题、改配置，只授权需要的项目。",
    },
    label: "使用场景 · 用 AI 管理集群",
    title: "不是 Zeabur 里有 AI，",
    accent: "是你的 AI 会管 Zeabur。",
    lead: "Zeabur 开源版的部署配置是标准的 Kubernetes 资源。Claude Code、Codex 用 kubectl 就能部署、排查问题、改配置，不需要另外对接 Zeabur 的 API。",
    prompt: "",
    promptNote: "粘贴到 Claude Code 或 Codex。提示词要求每次变更前先列出内容，经你同意才应用。",
    why: {
      label: "为什么不用另外对接",
      title: "我们没有为 AI",
      accent: "另做一套接口。",
      body: [
        "AI 工具直接用 kubectl 读写标准的 Kubernetes YAML。不用 MCP，也不用读 Zeabur 的 API 文档。",
        "面板的 YAML 和 kubectl 读到的是同一份配置。在面板改，kubectl 查得到；用 kubectl 改，面板也会更新。",
      ],
      alt: "在 shop 创建对象的编辑器，粘贴了三份 YAML",
    },
    asks: {
      label: "实际用起来",
      title: "平时就这样跟它说。",
      rows: [
        ["部署", "“把这个 repo 部署到 shop 项目，域名用 shop.example.com。”"],
        ["排查问题", "“worker 一直重启，帮我看日志和事件，告诉我原因，先不要改。”"],
        ["调配置", "“api 内存快满了，建议一个新的上限，跑 kubectl diff 给我看。”"],
        ["升级", "“按升级说明把 Zeabur 开源版升到最新版，每一步先问我。”"],
      ],
    },
    guards: {
      label: "护栏",
      title: "给 AI 一把",
      accent: "只开一扇门的钥匙。",
      cards: [
        ["只给一个项目", "用 API 令牌授权一个项目的角色。AI 工具只能改 shop，碰不到 billing。"],
        ["到期自动失效", "每个令牌都有到期时间。忘了收回，也不会一直有效。"],
        [
          "先看再改",
          "kubectl 直接写入 Kubernetes，不会经过面板的检查界面。想先看差异，在提示词里要求先跑 kubectl diff。",
        ],
      ],
      admin: "管理员账号有整个集群的权限，不要交给 AI。日常工作用普通账号或项目令牌。",
    },
    alerts: {
      label: "AI 不会主动找你",
      title: "服务器出问题，",
      accent: "让通知告诉你。",
      body: "平时都是你想到什么才问 AI。装好指标组件后，节点未就绪、服务反复崩溃、备份失败，Zeabur 开源版会发到 Slack、Telegram 或邮箱。",
      alt: "添加通知渠道：发到 Slack，勾选三种事件",
      link: "设置通知",
    },
  },
  en: {
    meta: {
      title: "Let AI tools run your cluster: Claude Code and Codex use kubectl on Zeabur OSS",
      description:
        "Zeabur OSS stores deployments as standard Kubernetes resources. Claude Code and Codex deploy, debug and change settings with kubectl, with access to only the projects they need.",
    },
    label: "Use case · Run the cluster with AI",
    title: "Zeabur has no AI inside.",
    accent: "Your AI runs Zeabur.",
    lead: "Zeabur OSS stores deployments as standard Kubernetes resources. Claude Code and Codex deploy, debug and change settings with kubectl, with no Zeabur API to wire up.",
    prompt: "",
    promptNote:
      "Paste it into Claude Code or Codex. The prompt asks it to list each change and wait for your approval.",
    why: {
      label: "Why there is nothing to wire up",
      title: "We built no separate",
      accent: "interface for AI.",
      body: [
        "AI tools read and write standard Kubernetes YAML with kubectl. No MCP, and no Zeabur API docs to read.",
        "The panel's YAML and what kubectl reads are the same settings. Change it in the panel and kubectl sees it; change it with kubectl and the panel updates.",
      ],
      alt: "The object editor in shop, with three YAML documents pasted in",
    },
    asks: {
      label: "In practice",
      title: "Just ask it like this.",
      rows: [
        ["Deploy", "“Deploy this repo to the shop project, on the domain shop.example.com.”"],
        [
          "Debug",
          "“worker keeps restarting. Read its logs and events and tell me why. Don't change anything yet.”",
        ],
        ["Tune", "“api is nearly out of memory. Suggest a new limit and show me kubectl diff.”"],
        [
          "Upgrade",
          "“Upgrade Zeabur OSS to the latest version by the upgrade guide. Ask me before each step.”",
        ],
      ],
    },
    guards: {
      label: "Guardrails",
      title: "Give AI a key",
      accent: "that opens one door.",
      cards: [
        [
          "One project only",
          "An API token grants the role of one project. The AI tool can change shop and cannot reach billing.",
        ],
        [
          "It expires",
          "Every token has an expiry time. If you forget to revoke it, it still stops working.",
        ],
        [
          "Look before it changes",
          "kubectl writes straight to Kubernetes and skips the panel's review screen. To see the diff first, ask for kubectl diff in the prompt.",
        ],
      ],
      admin:
        "The admin account controls the whole cluster, so keep it away from AI. Use a regular account or a project token for daily work.",
    },
    alerts: {
      label: "AI won't come to you",
      title: "When a server breaks,",
      accent: "let a notification tell you.",
      body: "You ask AI only when something comes to mind. Once the metrics component is installed, Zeabur OSS sends a node that is not ready, a crash-looping service or a failed backup to Slack, Telegram or email.",
      alt: "Add a notification channel: send to Slack, with three events ticked",
      link: "Set up notifications",
    },
  },
}

const prompts: Record<SiteLocale, string[]> = {
  "zh-TW": [
    "照著 {install} 把 Zeabur 開源版裝到我的伺服器上。",
    "如果伺服器已經在跑 Kubernetes，改照 {existing} 安裝。",
    "每次改動伺服器之前，先告訴我要做什麼，等我同意。建立管理員帳號的連結交給我，不要自己打開。",
  ],
  "zh-CN": [
    "按照 {install} 把 Zeabur 开源版装到我的服务器上。",
    "如果服务器已经在运行 Kubernetes，改按 {existing} 安装。",
    "每次改动服务器之前，先告诉我要做什么，等我同意。创建管理员账号的链接交给我，不要自己打开。",
  ],
  en: [
    "Follow {install} to install Zeabur OSS on my server.",
    "If the server already runs Kubernetes, follow {existing} instead.",
    "Before each change to the server, tell me what you will do and wait for my approval. Give me the link that creates the admin account; don't open it yourself.",
  ],
}
for (const locale of Object.keys(prompts) as SiteLocale[])
  aiCopy[locale].prompt = prompt(locale, prompts[locale])
