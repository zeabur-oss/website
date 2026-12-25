import { promptUrl, type SiteLocale } from "../../lib/urls.ts"
import type { NodesCopy, PageBase } from "../page-copy.ts"

export type HighAvailabilityCopy = PageBase & {
  nodes: NodesCopy
  how: { title: string; steps: { title: string; body: string }[] }
  prompt: string
  shot: string
  notifyShot: string
  backup: { title: string; body: string; alt: string; link: string }
  rules: { notes: string[] }
  nodesDoc: string
}

const prompt = (locale: SiteLocale, lines: string[]) =>
  lines.join("\n").replace("{prompt}", promptUrl(locale, "vps-cluster"))

export const highAvailabilityCopy: Record<SiteLocale, HighAvailabilityCopy> = {
  "zh-TW": {
    meta: {
      title: "主機故障時服務會移到其他主機：三台主機組成 Zeabur 開源版叢集",
      description:
        "把三台主機組成一個叢集後，只要其中一台斷網或當機，上面的服務約 6 分鐘後就會移到另外兩台，資料存在那台主機上的除外。",
    },
    title: "一台主機故障時，",
    accent: "服務會移到另外兩台",
    lead: "把三台主機組成一個叢集後，只要其中一台斷網或當機，它上面的服務約 6 分鐘後就會移到另外兩台，但資料存在那台主機上的服務要等主機恢復。",
    nodes: {
      up: "五個服務分散跑在三台主機上。",
      down: "節點 2 斷網約 6 分鐘後，api 和 worker 會換到另外兩台。",
      breakIt: "讓節點 2 斷網",
      fixIt: "修好節點 2",
      node: "節點",
      roles: ["控制節點", "控制節點", "控制節點"],
      isolated: "網路斷了 · 已隔離",
    },
    how: {
      title: "用三台主機組成叢集",
      steps: [
        {
          title: "準備三台主機",
          body: "三台主機要放在同一家主機商的同一個區域，避免跨區域延遲拖慢叢集。",
        },
        {
          title: "交給 AI 安裝",
          body: "用 RKE2 安裝，並把三台都設為控制節點，少了一台時剩下的兩台仍過半數，叢集就能照常運作。",
        },
        {
          title: "主機故障時，服務會自動移走",
          body: "在「叢集」→「通知」勾選「節點未就緒」，主機出問題時就會收到通知，上面的服務會自動移到另外兩台。",
        },
        {
          title: "維修前先停止排程",
          body: "要維修前先在節點清單對該節點選「停止排程」再「移走副本」，修好之後恢復排程，這台主機就會回來分擔工作。",
        },
      ],
    },
    prompt: "",
    shot: "節點清單：每台主機的狀態、記憶體和磁碟用量",
    notifyShot: "新增通知管道：送到 Slack，勾選三種事件",
    backup: {
      title: "資料庫的副本和備份",
      body: "資料庫可以同時開好幾個副本分散在不同主機，一個壞了就由其他副本接手，再搭配定期備份到 S3，資料被改錯時也能還原。",
      alt: "還原的檢查畫面：列出新專案和要改寫的服務位址",
      link: "備份與還原",
    },
    rules: {
      notes: [
        "叢集至少要三台主機，只有兩台的話，任何一台停機都可能讓整個叢集下線。",
        "重要的環境建議用大廠的主機，便宜主機比較適合練習和個人專案。",
      ],
    },
    nodesDoc: "加入和維護節點",
  },
  "zh-CN": {
    meta: {
      title: "服务器故障时服务会迁移到其他服务器：三台服务器组成 Zeabur 开源版集群",
      description:
        "把三台服务器组成一个集群后，只要其中一台断网或宕机，上面的服务约 6 分钟后就会迁移到另外两台，数据存在那台服务器上的除外。",
    },
    title: "一台服务器故障时，",
    accent: "服务会迁移到另外两台",
    lead: "把三台服务器组成一个集群后，只要其中一台断网或宕机，它上面的服务约 6 分钟后就会迁移到另外两台，但数据存在那台服务器上的服务要等服务器恢复。",
    nodes: {
      up: "五个服务分散运行在三台服务器上。",
      down: "节点 2 断网约 6 分钟后，api 和 worker 会换到另外两台。",
      breakIt: "让节点 2 断网",
      fixIt: "修好节点 2",
      node: "节点",
      roles: ["控制节点", "控制节点", "控制节点"],
      isolated: "网络断了 · 已隔离",
    },
    how: {
      title: "用三台服务器组成集群",
      steps: [
        {
          title: "准备三台服务器",
          body: "三台服务器要放在同一家云服务商的同一个地域，避免跨地域延迟拖慢集群。",
        },
        {
          title: "交给 AI 安装",
          body: "让 AI 用 RKE2 安装并把三台都设为控制节点，少了一台时剩下两台仍占多数，集群就能照常运行。",
        },
        {
          title: "服务器故障时，服务会自动迁移",
          body: "在“集群”→“通知”勾选“节点未就绪”，服务器出问题时就会收到通知，上面的服务会自动迁移到另外两台。",
        },
        {
          title: "维护前先停止调度",
          body: "在节点列表选“停止调度”再“迁移副本”，修好后恢复调度，这台服务器就会重新分担负载。",
        },
      ],
    },
    prompt: "",
    shot: "节点列表：每台服务器的状态、内存和磁盘用量",
    notifyShot: "添加通知渠道：发到 Slack，勾选三种事件",
    backup: {
      title: "数据库的副本和备份",
      body: "数据库可以同时开好几个副本分布在不同服务器，一个坏了就由其他副本接手，再搭配定期备份到 S3，数据被改错时也能恢复。",
      alt: "恢复的检查界面：列出新项目，以及要改写的服务地址",
      link: "备份与恢复",
    },
    rules: {
      notes: [
        "集群至少要三台服务器，只有两台的话，任何一台停机都可能让整个集群下线。",
        "重要的环境建议用大厂的服务器，便宜服务器比较适合练习和个人项目。",
      ],
    },
    nodesDoc: "添加和维护节点",
  },
  en: {
    meta: {
      title: "Automatic failover on a three-server Zeabur OSS cluster",
      description:
        "Run three servers as one cluster. If one crashes or loses network access, its services move to the other two in about 6 minutes, except those that store data on that server.",
    },
    title: "When a server fails,",
    accent: "the other two take over",
    lead: "Run three servers as one Zeabur OSS cluster. If one crashes or drops offline, its services move to the remaining two in about 6 minutes, except those that store data on that server, which wait for it to return.",
    nodes: {
      up: "Five services run across three servers.",
      down: "Node 2 is offline. After about 6 minutes, api and worker move to the other two.",
      breakIt: "Take node 2 offline",
      fixIt: "Restore node 2",
      node: "Node",
      roles: ["control plane", "control plane", "control plane"],
      isolated: "offline · isolated",
    },
    how: {
      title: "Set up a three-server cluster",
      steps: [
        {
          title: "Get three servers",
          body: "Rent them from one provider in the same region so cross-region latency doesn't slow the cluster.",
        },
        {
          title: "Install RKE2 with AI",
          body: "The AI sets up all three servers as control-plane nodes. If one drops out, the other two hold a majority and keep the cluster running.",
        },
        {
          title: "Let the cluster fail over",
          body: "Enable Node not ready under Cluster → Notifications to get an alert when a server fails. Its services move to the other two on their own.",
        },
        {
          title: "Pause scheduling for maintenance",
          body: "In the node list, select Stop scheduling, then Move replicas off. Resume scheduling once the server is fixed so it takes workloads again.",
        },
      ],
    },
    prompt: "",
    shot: "The node list: each server's state, memory and disk use",
    notifyShot: "Add a notification channel: send to Slack, with three events selected",
    backup: {
      title: "Replicate and back up your databases",
      body: "Run database replicas across servers so another replica takes over if a server fails. Add scheduled S3 backups to recover from accidental data changes.",
      alt: "The restore review: the new project, and service addresses to rewrite",
      link: "Read the backup and restore docs",
    },
    rules: {
      notes: [
        "Three servers is the minimum. With only two, losing either one can take down the entire cluster.",
        "Use servers from a major provider for production workloads. Cheap servers are fine for practice and personal projects.",
      ],
    },
    nodesDoc: "Read the node management docs",
  },
}

const prompts: Record<SiteLocale, string[]> = {
  "zh-TW": [
    "讀 {prompt}，在我的三台 VPS 上裝好 Zeabur 開源版。",
    "三台在同一家主機商的同一個區域，用 RKE2，三台都當控制節點。",
  ],
  "zh-CN": [
    "读 {prompt}，在我的三台 VPS 上装好 Zeabur 开源版。",
    "三台在同一家云服务商的同一个地域，用 RKE2，三台都作为控制节点。",
  ],
  en: [
    "Read {prompt} and install Zeabur OSS on my three VPSes.",
    "They are with one provider in one region. Use RKE2 and run all three as control-plane nodes.",
  ],
}
for (const locale of Object.keys(prompts) as SiteLocale[])
  highAvailabilityCopy[locale].prompt = prompt(locale, prompts[locale])
