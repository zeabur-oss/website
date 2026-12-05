import type { SiteLocale } from "../../lib/urls.ts"
import { docsMarkdown, type NodesCopy, type PageBase } from "../page-copy.ts"

export type HighAvailabilityCopy = PageBase & {
  nodes: NodesCopy
  story: { label: string; title: string; accent: string; body: string }
  how: { label: string; title: string; steps: { title: string; body: string }[] }
  prompt: string
  shot: string
  rules: { title: string; accent: string; notes: string[] }
  nodesDoc: string
}

const prompt = (locale: SiteLocale, lines: string[]) =>
  lines.join("\n").replace("{doc}", docsMarkdown(locale, "install/one-command"))

export const highAvailabilityCopy: Record<SiteLocale, HighAvailabilityCopy> = {
  "zh-TW": {
    meta: {
      title: "一台主機掛了，網站還在：三台主機組成 Zeabur 開源版叢集",
      description: "把三台主機組成一個叢集。其中一台斷網、當機或要維修，服務會換到另外兩台繼續跑。",
    },
    label: "使用情境 · 主機下線也不怕",
    title: "一台主機掛了，",
    accent: "網站還在。",
    lead: "把三台主機組成一個叢集。其中一台斷網、當機或要維修，服務會換到另外兩台繼續跑。",
    nodes: {
      up: "三台伺服器，五個服務，分散在不同節點。",
      down: "節點 2 斷網。api 和 worker 換到另外兩台，網站照常。",
      breakIt: "讓節點 2 斷網",
      fixIt: "修好節點 2",
      node: "節點",
      roles: ["伺服器", "伺服器", "伺服器"],
      isolated: "網路斷了 · 已隔離",
    },
    story: {
      label: "真的發生過",
      title: "便宜主機壞了一台，",
      accent: "網站照常。",
      body: "我們用三台黑五特價主機組了叢集，其中一台網路壞了。把它隔離掉，網站在另外兩台繼續跑。只有一台主機的平台，這時候就是整站離線。",
    },
    how: {
      label: "怎麼做",
      title: "三個步驟。",
      steps: [
        { title: "準備三台主機", body: "放在同一家主機商的同一個區域。跨區域的延遲會拖慢叢集。" },
        {
          title: "交給 AI 安裝",
          body: "三台都當伺服器。少一台，剩下兩台還過半數，叢集照常運作。",
        },
        {
          title: "壞了一台，隔離它",
          body: "在節點清單選「停止排程」，再選「移走副本」。修好之後恢復排程，它就回來分擔工作。",
        },
      ],
    },
    prompt: "",
    shot: "節點清單：每台主機的狀態、記憶體和磁碟用量",
    rules: {
      title: "三台以上，",
      accent: "才撐得住一台故障。",
      notes: [
        "至少要三台伺服器。只有兩台時，任何一台停機，整個叢集就停了。",
        "會自動換主機的是網站、API 這類服務。資料庫的資料放在某一台的硬碟上，要另外設定複製和備份。",
        "重要的環境，建議用大廠的主機。便宜主機適合練習和個人專案。",
      ],
    },
    nodesDoc: "加入和維護節點",
  },
  "zh-CN": {
    meta: {
      title: "一台服务器挂了，网站还在：三台服务器组成 Zeabur 开源版集群",
      description:
        "把三台服务器组成一个集群。其中一台断网、宕机或要维护，服务会转移到另外两台继续运行。",
    },
    label: "使用场景 · 服务器下线也不怕",
    title: "一台服务器挂了，",
    accent: "网站还在。",
    lead: "把三台服务器组成一个集群。其中一台断网、宕机或要维护，服务会转移到另外两台继续运行。",
    nodes: {
      up: "三台服务器，五个服务，分布在不同节点。",
      down: "节点 2 断网。api 和 worker 转移到另外两台，网站照常。",
      breakIt: "让节点 2 断网",
      fixIt: "修好节点 2",
      node: "节点",
      roles: ["服务器", "服务器", "服务器"],
      isolated: "网络断了 · 已隔离",
    },
    story: {
      label: "真实发生过",
      title: "便宜服务器坏了一台，",
      accent: "网站照常。",
      body: "我们用三台黑五特价服务器组了集群，其中一台网络坏了。把它隔离掉，网站在另外两台继续运行。只有一台服务器的平台，这时就是整站离线。",
    },
    how: {
      label: "怎么做",
      title: "三个步骤。",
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
          title: "坏了一台，隔离它",
          body: "在节点列表选“停止调度”，再选“迁走副本”。修好后恢复调度，它就回来分担工作。",
        },
      ],
    },
    prompt: "",
    shot: "节点列表：每台服务器的状态、内存和磁盘用量",
    rules: {
      title: "三台以上，",
      accent: "才扛得住一台故障。",
      notes: [
        "至少要三台服务器。只有两台时，任何一台停机，整个集群就停了。",
        "会自动转移的是网站、API 这类服务。数据库的数据放在某一台的硬盘上，要另外设置复制和备份。",
        "重要的环境，建议用大厂的服务器。便宜服务器适合练习和个人项目。",
      ],
    },
    nodesDoc: "添加和维护节点",
  },
  en: {
    meta: {
      title: "One server goes down, the site stays up: three servers as one Zeabur OSS cluster",
      description:
        "Run three servers as one cluster. When one loses its network, crashes or needs maintenance, its services move to the other two.",
    },
    label: "Use case · Survive a server going down",
    title: "One server goes down.",
    accent: "The site stays up.",
    lead: "Run three servers as one cluster. When one loses its network, crashes or needs maintenance, its services move to the other two.",
    nodes: {
      up: "Three servers, five services, spread across the nodes.",
      down: "Node 2 is offline. api and worker moved to the other two, and the site still works.",
      breakIt: "Take node 2 offline",
      fixIt: "Fix node 2",
      node: "Node",
      roles: ["server", "server", "server"],
      isolated: "offline · isolated",
    },
    story: {
      label: "It happened to us",
      title: "A cheap server failed,",
      accent: "and the site stayed up.",
      body: "We built a cluster from three Black Friday servers, and one of them lost its network. We isolated it, and the site kept running on the other two. On a one-server platform, the whole site would have gone offline.",
    },
    how: {
      label: "How",
      title: "Three steps.",
      steps: [
        {
          title: "Get three servers",
          body: "From one provider, in one region. Latency between regions slows the cluster down.",
        },
        {
          title: "Let AI install it",
          body: "All three run as servers. Lose one, and the other two are still a majority, so the cluster keeps working.",
        },
        {
          title: "Isolate the one that fails",
          body: "In the node list, choose Cordon, then Drain. Once it is fixed, uncordon it and it takes work again.",
        },
      ],
    },
    prompt: "",
    shot: "The node list: each server's state, memory and disk use",
    rules: {
      title: "It takes three servers",
      accent: "to survive one failing.",
      notes: [
        "You need at least three servers. With two, the cluster stops when either one stops.",
        "Services such as websites and APIs move on their own. A database keeps its data on one server's disk, so set up replication and backups for it.",
        "For an environment that matters, use servers from a major provider. Cheap servers suit practice and personal projects.",
      ],
    },
    nodesDoc: "Add and maintain nodes",
  },
}

const prompts: Record<SiteLocale, string[]> = {
  "zh-TW": [
    "照著 {doc} 把 Zeabur 開源版裝到我的三台伺服器上。",
    "三台在同一家主機商的同一個區域，用 RKE2，三台都當伺服器，少一台也能繼續跑。",
    "每次改動伺服器之前，先告訴我要做什麼，等我同意。",
  ],
  "zh-CN": [
    "按照 {doc} 把 Zeabur 开源版装到我的三台服务器上。",
    "三台在同一家云服务商的同一个地域，用 RKE2，三台都作为服务器节点，少一台也能继续运行。",
    "每次改动服务器之前，先告诉我要做什么，等我同意。",
  ],
  en: [
    "Follow {doc} to install Zeabur OSS on my three servers.",
    "They are with one provider in one region. Use RKE2 and make all three servers, so the cluster keeps running without one of them.",
    "Before each change to a server, tell me what you will do and wait for my approval.",
  ],
}
for (const locale of Object.keys(prompts) as SiteLocale[])
  highAvailabilityCopy[locale].prompt = prompt(locale, prompts[locale])
