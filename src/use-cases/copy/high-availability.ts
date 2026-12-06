import { promptUrl, type SiteLocale } from "../../lib/urls.ts"
import type { NodesCopy, PageBase } from "../page-copy.ts"

export type HighAvailabilityCopy = PageBase & {
  nodes: NodesCopy
  how: { label: string; title: string; steps: { title: string; body: string }[] }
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
      title: "壞一台主機，不用半夜起來搬服務：三台主機組成 Zeabur 開源版叢集",
      description:
        "用 RKE2 把三台主機組成一個叢集。其中一台斷網或當機，Kubernetes 約 6 分鐘後把它上面的服務移到另外兩台。",
    },
    title: "壞一台主機，",
    accent: "不用半夜起來搬服務。",
    lead: "用 RKE2 把三台主機組成一個叢集。其中一台斷網或當機，Kubernetes 約 6 分鐘後把服務移到另外兩台。",
    nodes: {
      up: "三台伺服器，五個服務，分散在不同節點。",
      down: "節點 2 斷網。約 6 分鐘後，api 和 worker 換到另外兩台。",
      breakIt: "讓節點 2 斷網",
      fixIt: "修好節點 2",
      node: "節點",
      roles: ["伺服器", "伺服器", "伺服器"],
      isolated: "網路斷了 · 已隔離",
    },
    how: {
      label: "怎麼做",
      title: "怎麼做",
      steps: [
        { title: "準備三台主機", body: "放在同一家主機商的同一個區域。跨區域的延遲會拖慢叢集。" },
        {
          title: "交給 AI 安裝",
          body: "三台都當伺服器。少一台，剩下兩台還過半數，叢集照常運作。",
        },
        {
          title: "壞了一台，等它自動移走",
          body: "約 6 分鐘後，Kubernetes 把上面的服務移到另外兩台。在「叢集」→「通知」勾選「節點沒有就緒」，即可收到通知。",
        },
        {
          title: "要維修，先停止排程",
          body: "在節點清單選「停止排程」，再選「移走副本」。修好之後恢復排程，它就回來分擔工作。",
        },
      ],
    },
    prompt: "",
    shot: "節點清單：每台主機的狀態、記憶體和磁碟用量",
    notifyShot: "新增通知管道：送到 Slack，勾選三種事件",
    backup: {
      title: "資料庫可以開好幾台，也可以備份還原。",
      body: "資料庫也能開多個執行個體，分在不同主機。一台壞了，其他執行個體接手。另外設定定期備份到 S3，資料被改錯時可以還原。",
      alt: "還原的檢查畫面：列出新專案，和要改寫的服務位址",
      link: "備份與還原",
    },
    rules: {
      notes: [
        "至少要三台伺服器。只有兩台時，任何一台停機，整個叢集可能就會下線。",
        "重要的環境，建議用大廠的主機。便宜主機適合練習和個人專案。",
      ],
    },
    nodesDoc: "加入和維護節點",
  },
  "zh-CN": {
    meta: {
      title: "坏一台服务器，不用半夜起来迁移服务：三台服务器组成 Zeabur 开源版集群",
      description:
        "用 RKE2 把三台服务器组成一个集群。其中一台断网或宕机，Kubernetes 约 6 分钟后把它上面的服务迁移到另外两台。",
    },
    title: "坏一台服务器，",
    accent: "不用半夜起来迁移服务。",
    lead: "用 RKE2 把三台服务器组成一个集群。其中一台断网或宕机，Kubernetes 约 6 分钟后把服务迁移到另外两台。",
    nodes: {
      up: "三台服务器，五个服务，分布在不同节点。",
      down: "节点 2 断网。约 6 分钟后，api 和 worker 转移到另外两台。",
      breakIt: "让节点 2 断网",
      fixIt: "修好节点 2",
      node: "节点",
      roles: ["服务器", "服务器", "服务器"],
      isolated: "网络断了 · 已隔离",
    },
    how: {
      label: "怎么做",
      title: "怎么做",
      steps: [
        {
          title: "准备三台服务器",
          body: "放在同一家云服务商的同一个地域。跨地域的延迟会拖慢集群。",
        },
        {
          title: "交给 AI 安装",
          body: "三台都作为服务器节点。少一台，剩下两台仍超过半数，集群照常运行。",
        },
        {
          title: "坏了一台，等它自动迁移",
          body: "约 6 分钟后，Kubernetes 把上面的服务迁移到另外两台。在“集群”→“通知”勾选“节点未就绪”，即可收到通知。",
        },
        {
          title: "要维护，先停止调度",
          body: "在节点列表选“停止调度”，再选“迁移副本”。修好后恢复调度，它就回来分担工作。",
        },
      ],
    },
    prompt: "",
    shot: "节点列表：每台服务器的状态、内存和磁盘用量",
    notifyShot: "添加通知渠道：发到 Slack，勾选三种事件",
    backup: {
      title: "数据库可以开好几台，也可以备份恢复。",
      body: "数据库也能开多个实例，分布在不同服务器。一台坏了，其他实例接手。另外配置定期备份到 S3，数据被改错时可以恢复。",
      alt: "还原的检查界面：列出新项目，以及要改写的服务地址",
      link: "备份与还原",
    },
    rules: {
      notes: [
        "至少要三台服务器。只有两台时，任何一台停机，整个集群可能就会下线。",
        "重要的环境，建议用大厂的服务器。便宜服务器适合练习和个人项目。",
      ],
    },
    nodesDoc: "添加和维护节点",
  },
  en: {
    meta: {
      title:
        "When a server fails at night, you don't get up to move services: a Zeabur OSS cluster on three servers",
      description:
        "Run three servers as one RKE2 cluster. When one loses its network or crashes, Kubernetes moves its services to the other two after about 6 minutes.",
    },
    title: "When a server fails at night,",
    accent: "you don't get up to move services.",
    lead: "Run three servers as one RKE2 cluster. When one loses its network or crashes, Kubernetes moves its services to the other two after about 6 minutes.",
    nodes: {
      up: "Five services run across three servers.",
      down: "Node 2 is offline. After about 6 minutes, api and worker move to the other two.",
      breakIt: "Take node 2 offline",
      fixIt: "Fix node 2",
      node: "Node",
      roles: ["server", "server", "server"],
      isolated: "offline · isolated",
    },
    how: {
      label: "How",
      title: "How it works",
      steps: [
        {
          title: "Get three servers",
          body: "Rent them from one provider in one region. Latency between regions slows the cluster down.",
        },
        {
          title: "Let AI install it",
          body: "All three run as servers. If one is lost, the other two are still a majority and the cluster keeps running.",
        },
        {
          title: "When one fails, wait",
          body: "After about 6 minutes, Kubernetes moves its services to the other two. Select Node not ready under Cluster → Notifications to get notified.",
        },
        {
          title: "For maintenance, stop scheduling",
          body: "In the node list, choose Stop scheduling, then Move replicas off. Once it is fixed, resume scheduling and it takes work again.",
        },
      ],
    },
    prompt: "",
    shot: "The node list: each server's state, memory and disk use",
    notifyShot: "Add a notification channel: send to Slack, with three events selected",
    backup: {
      title: "Run databases on several servers, and back them up.",
      body: "A database can run several instances on different servers. When one fails, another takes over. Also set up scheduled backups to S3, so you can restore data that was changed by mistake.",
      alt: "The restore review: the new project, and service addresses to rewrite",
      link: "Back up and restore",
    },
    rules: {
      notes: [
        "You need at least three servers. With two, the whole cluster can go offline when either one stops.",
        "For an environment that matters, use servers from a major provider. Cheap servers suit practice and personal projects.",
      ],
    },
    nodesDoc: "Add and maintain nodes",
  },
}

const prompts: Record<SiteLocale, string[]> = {
  "zh-TW": [
    "讀 {prompt}，在我的三台 VPS 上裝好 Zeabur 開源版。",
    "三台在同一家主機商的同一個區域，用 RKE2，三台都當伺服器。",
  ],
  "zh-CN": [
    "读 {prompt}，在我的三台 VPS 上装好 Zeabur 开源版。",
    "三台在同一家云服务商的同一个地域，用 RKE2，三台都作为服务器节点。",
  ],
  en: [
    "Read {prompt} and install Zeabur OSS on my three VPSes.",
    "They are with one provider in one region. Use RKE2 and make all three servers.",
  ],
}
for (const locale of Object.keys(prompts) as SiteLocale[])
  highAvailabilityCopy[locale].prompt = prompt(locale, prompts[locale])
