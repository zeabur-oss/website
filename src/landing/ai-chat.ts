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
    prompt: "shop 專案的 n8n 一直重開，幫我看一下。要改之前，先用白話告訴我會改哪些地方。",
    agent: "Claude Code",
    ran: "只用唯讀指令查看",
    commands: [
      "kubectl config get-contexts",
      "kubectl -n shop get pods,deploy,sts,svc,pvc -o wide",
      "kubectl -n shop logs deploy/n8n --previous --tail=30",
    ],
    reply: [
      { h: "原因" },
      { p: "n8n 一直重開，是因為**記憶體上限設得太小**。" },
      {
        li: [
          "n8n 的容器只被允許用 **96 MiB** 記憶體（`limits.memory: 96Mi`）。n8n 啟動時就要用到數百 MiB，所以每次才啟動約 1 秒就被系統砍掉。",
          "狀態是 `OOMKilled`，結束碼是 137，已經重開 25 次。",
        ],
      },
      { h: "我打算改的地方" },
      { p: "只改一處：shop 這個 namespace 裡 **n8n 這個 deployment 的記憶體設定**。" },
      { code: "記憶體保底（requests）  96 MiB → 512 MiB\n記憶體上限（limits）    96 MiB → 1 GiB" },
      {
        li: [
          "改完 Kubernetes 會自動用新設定重建 n8n 的 pod，n8n 會中斷幾十秒。",
          "我不會動 db、api 或其他服務。",
        ],
      },
      { p: "要照上面的方案改嗎？記憶體數字想調整的話也請告訴我。" },
    ],
  },
  "zh-CN": {
    you: "你",
    prompt: "shop 项目的 n8n 一直重启，帮我看一下。要改之前，先用大白话告诉我会改哪些地方。",
    agent: "Claude Code",
    ran: "只读查看，不做任何修改",
    commands: [
      "kubectl config get-contexts",
      "kubectl -n shop get pods,deploy,sts,svc,pvc",
      "kubectl -n shop get deploy n8n -o yaml",
    ],
    reply: [
      { p: "**原因找到了：n8n 的内存上限设得太小，所以一直被系统杀掉重启。**" },
      {
        li: [
          "n8n 现在是 `OOMKilled`（内存超限被杀），已经重启 25 次，起不来。",
          "它的 Deployment 把内存限制和请求都设成了 `96Mi`。n8n 启动时一般要几百 MB，所以一启动就被杀。",
        ],
      },
      { h: "我打算改的地方（只有一处）" },
      { p: "改集群里 `shop` 命名空间下 `n8n` 这个 Deployment 的资源设置：" },
      { code: "内存请求  96Mi → 512Mi\n内存上限  96Mi → 1Gi" },
      {
        li: [
          "改完后 Kubernetes 会自动用新设置重建 n8n 的 Pod。",
          "不动其他东西，包括 `db`、Service、存储和镜像版本。",
        ],
      },
      { p: "你回复“可以”，我就按上面改 n8n 的内存，再观察它能不能稳定运行。" },
    ],
  },
  en: {
    you: "You",
    prompt:
      "The n8n service in my shop project keeps restarting. Take a look. Show me what you'd change before you change anything.",
    agent: "Claude Code",
    ran: "Read-only checks",
    commands: [
      "kubectl get pods -n shop",
      "kubectl describe pod -n shop n8n-65fb47c88-zk8z5",
      "kubectl get deploy n8n -n shop -o yaml",
    ],
    reply: [
      { p: "The n8n pod is being OOM-killed. I haven't changed anything." },
      {
        li: [
          "The `n8n` pod has restarted 24 times over 99 minutes. It's in CrashLoopBackOff.",
          "Every crash is `OOMKilled` with exit code 137, so it runs for about one second.",
          "The Deployment sets a memory limit of **96Mi**. n8n 1.123.4 needs several hundred MiB just to boot.",
        ],
      },
      { h: "Proposed change" },
      { p: "`deployment/n8n`, `resources`:" },
      { code: "limits.memory:   96Mi → 768Mi\nrequests.memory: 96Mi → 384Mi" },
      { p: "Do you want me to apply the memory change?" },
    ],
  },
}
