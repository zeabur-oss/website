import type { SiteLocale } from "../lib/urls.ts"

// Excerpts of real Claude Code runs against a Zeabur OSS cluster, with a token scoped to shop.
export type Chat = {
  you: string
  prompt: string
  agent: string
  ran: string
  commands: string[]
  reply: { h?: string; p?: string; li?: string[]; code?: string }[]
}

export const chats: Record<SiteLocale, Chat> = {
  "zh-TW": {
    you: "你",
    prompt:
      "我的 Zeabur 開源版 kubeconfig 已經設好了。shop 專案的 n8n 一直重開，幫我看一下。要改之前先給我看會改哪些地方。",
    agent: "Claude Code",
    ran: "只用唯讀指令查看",
    commands: [
      "kubectl -n shop get pods,deploy,sts,pvc -o wide",
      "kubectl -n shop get deploy n8n -o yaml",
      "kubectl -n shop get svc,ingress,cm,secret",
    ],
    reply: [
      { p: "我查到兩個原因，目前還沒改任何東西。" },
      {
        li: [
          "**環境變數衝突**：日誌是 `Invalid number value for N8N_PORT: tcp://10.43.64.27:5678`，所以它一啟動就退出。",
          "**記憶體上限太低**：上一次終止原因是 `OOMKilled`（exit 137），而 memory limit 只有 `96Mi`。",
        ],
      },
      { h: "打算做的修改" },
      { p: "只改 `deployment/n8n`，共三處：" },
      {
        code: "enableServiceLinks: false\nrequests: { cpu: 100m, memory: 256Mi }\nlimits:   { memory: 512Mi }",
      },
      { p: "要我照上面套用嗎？" },
    ],
  },
  "zh-CN": {
    you: "你",
    prompt:
      "我的 Zeabur 开源版 kubeconfig 已经配好了。shop 项目的 n8n 一直重启，帮我看一下。要改之前先给我看会改哪些地方。",
    agent: "Claude Code",
    ran: "只读取了集群信息",
    commands: [
      "kubectl -n shop get pods,deploy,statefulset -o wide",
      "kubectl -n shop logs deploy/n8n --previous --tail=40",
      "kubectl -n shop get deploy n8n -o yaml",
    ],
    reply: [
      { p: "我已经查清原因了，到目前为止只读取了集群信息，没有改动任何东西。" },
      {
        li: [
          "**环境变量冲突**：解析失败后报错退出：`Invalid number value for N8N_PORT: tcp://10.43.64.27:5678`。",
          "**内存限制太小**：上一次终止的原因是 `OOMKilled`（退出码 137）。",
        ],
      },
      { h: "我打算改的地方" },
      { p: "只改 `shop` 命名空间里的 `deployment/n8n` 一个对象，Service 和其他资源都不动：" },
      {
        code: "enableServiceLinks: false\nlimits.memory:   96Mi → 768Mi\nrequests.memory: 96Mi → 384Mi",
      },
      { p: "你确认的话，我就执行上面的 patch。" },
    ],
  },
  en: {
    you: "You",
    prompt:
      "My Zeabur OSS kubeconfig is set up. The n8n service in the shop project keeps restarting. Take a look. Show me what you'd change before you change anything.",
    agent: "Claude Code",
    ran: "Read-only checks",
    commands: [
      "kubectl config get-contexts; kubectl get ns",
      "kubectl get pods,deploy,svc,pvc -n shop -o wide",
    ],
    reply: [
      { p: "I found two separate problems in the `n8n` deployment. I haven't changed anything." },
      {
        li: [
          "**The memory limit is too low.** The last termination was `OOMKilled` (exit 137).",
          "**The service name breaks n8n's config.** n8n fails with `Invalid number value for N8N_PORT: tcp://10.43.64.27:5678`.",
        ],
      },
      { h: "Proposed change" },
      { p: "Patch `deployment/n8n`:" },
      {
        code: "enableServiceLinks: false\nrequests: { cpu: 100m, memory: 256Mi }\nlimits:   { memory: 512Mi }",
      },
    ],
  },
}
