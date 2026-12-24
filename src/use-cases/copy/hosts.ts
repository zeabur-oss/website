import { promptUrl, type SiteLocale } from "../../lib/urls.ts"
import type { PageBase } from "../page-copy.ts"

export type HostsCopy = PageBase & {
  /** The hero prompt. */
  prompt: string
  /** How much memory each server needs, by what the reader will do. */
  sizes: { title: string; items: { size: string; use: string }[]; disk: string }
  plan: {
    title: string
    accent: string
    steps: { title: string; body: string }[]
    you: string
  }
  cluster: {
    title: string
    accent: string
    body: string
    link: string
    prompt: string
  }
  remote: {
    title: string
    accent: string
    body: string
    sites: [string, string][]
    via: string
    traffic: string
    prompt: string
  }
  others: { title: string; accent: string; body: string }
}

export const hostsCopy: Record<SiteLocale, HostsCopy> = {
  "zh-TW": {
    meta: {
      title: "一台 4 GB 的主機，架好自己的部署面板：用 Claude Code 建立 Zeabur 開源版",
      description:
        "把指令貼給 Claude Code 或 Codex 後，它會先報價，等你同意才在你的雲端帳號建立主機並裝好 Zeabur 開源版。",
    },
    title: "一台 4 GB 的主機，",
    accent: "就能架好自己的部署面板",
    lead: "告訴 Claude Code 或 Codex 主機商、台數和每月預算，它會先列出方案、地區和月費，等你同意才建立主機並裝好 Zeabur 開源版。Zeabur 開源版不收費，你只要付主機費給主機商。",
    prompt: `讀 ${promptUrl("zh-TW", "create-hosts")}，在我的雲端帳號建立主機、裝好 Zeabur 開源版。`,
    sizes: {
      title: "依部署方式選主機大小",
      items: [
        { size: "2 GB", use: "只部署範本和現成的 Docker 映像檔" },
        { size: "4 GB", use: "從 Git 建置" },
        { size: "8 GB", use: "常常建置，或跑自動測試和部署" },
      ],
      disk: "磁碟都至少 30 GB。",
    },
    plan: {
      title: "先報價，等你同意才建立主機",
      accent: "",
      steps: [
        {
          title: "先報價",
          body: "列出主機商、地區、方案、台數和每月總價，等你回覆 OK。",
        },
        {
          title: "你同意才建立主機",
          body: "確認後才會建立主機並裝好 Zeabur 開源版；如果中途失敗，會列出已經在計費的主機，問你要刪除還是重試。",
        },
        {
          title: "交給你",
          body: "提供面板網址、每台主機的月費，並告訴你之後去哪裡看帳單和刪除主機。",
        },
      ],
      you: "帳號、付款方式和付款都在主機商自己的網站完成。",
    },
    cluster: {
      title: "用三台主機組成叢集",
      accent: "",
      body: "其中一台壞掉時，上面的服務會移到另外兩台；如果是重要的環境，建議選大廠的主機。",
      link: "三台主機的做法",
      prompt: `讀 ${promptUrl("zh-TW", "vps-cluster")}，在我的三台 VPS 上裝好 Zeabur 開源版，用 RKE2。`,
    },
    remote: {
      title: "把閒置的 Mac mini 組成叢集",
      accent: "",
      body: "只要家裡或辦公室有一台 Mac mini 有公開 IP，讓流量從那台進來，其他台放在哪個城市都可以，用 Tailscale 連成同一個私人網路就能組成叢集。不過 Mac mini 是 Arm 架構，只有 x86 映像檔的範本不能部署。",
      sites: [
        ["台北", "有公開 IP，流量從這台進來"],
        ["高雄", "不用公開 IP"],
      ],
      via: "Tailscale",
      traffic: "訪客",
      prompt: `讀 ${promptUrl("zh-TW", "mac-mini")}，在我的 Mac mini 上裝好 Zeabur 開源版。已經有叢集的話，把這台加入叢集。`,
    },
    others: {
      title: "沒有面板，服務也照常執行",
      accent: "",
      body: "Zeabur 開源版沒有自己的資料庫，畫面上的一切都從叢集讀取；拿掉 Zeabur 開源版，服務和資料都留著。",
    },
  },
  "zh-CN": {
    meta: {
      title: "一台 4 GB 的服务器，搭好自己的部署面板：用 Claude Code 创建 Zeabur 开源版",
      description:
        "把提示词粘贴给 Claude Code 或 Codex 后，Agent 会先报价，等你同意才在你的云账号创建服务器、装好 Zeabur 开源版。",
    },
    title: "一台 4 GB 的服务器，",
    accent: "就能搭好自己的部署面板",
    lead: "告诉 Claude Code 或 Codex 云服务商、台数和每月预算，它会先列出套餐、地域和月费，等你同意才创建服务器并装好 Zeabur 开源版。Zeabur 开源版不收费，你只需向云服务商支付服务器费用。",
    prompt: `读 ${promptUrl("zh-CN", "create-hosts")}，在我的云账号创建服务器、装好 Zeabur 开源版。`,
    sizes: {
      title: "按部署方式选服务器大小",
      items: [
        { size: "2 GB", use: "只部署模板和现成的 Docker 镜像" },
        { size: "4 GB", use: "从 Git 构建" },
        { size: "8 GB", use: "经常构建，或跑自动化测试和部署" },
      ],
      disk: "硬盘都至少 30 GB。",
    },
    plan: {
      title: "先报价，等你同意才创建服务器",
      accent: "",
      steps: [
        {
          title: "先报价",
          body: "列出服务商、地域、套餐、台数和每月总价，等你回复 OK。",
        },
        {
          title: "你同意才创建服务器",
          body: "等你回复 OK 才创建服务器并装好 Zeabur 开源版，如果中途失败，它会列出已经在计费的服务器，问你要删除还是重试。",
        },
        {
          title: "交给你",
          body: "给你面板的地址、每台服务器的月费，以及之后去哪里看账单、删除服务器。",
        },
      ],
      you: "账号、付款方式和付款都在云服务商自己的网站完成。",
    },
    cluster: {
      title: "用三台服务器组成集群",
      accent: "",
      body: "其中一台坏掉时，上面的服务会迁移到另外两台。重要的环境建议选大厂的服务器。",
      link: "三台服务器的做法",
      prompt: `读 ${promptUrl("zh-CN", "vps-cluster")}，在我的三台 VPS 上装好 Zeabur 开源版，用 RKE2。`,
    },
    remote: {
      title: "把闲置的 Mac mini 组成集群",
      accent: "",
      body: "只要家里或办公室有一台 Mac mini 有公网 IP，让流量从那台进来，其他几台放在哪个城市都可以，用 Tailscale 连成同一个私有网络就能组成集群。Mac mini 是 Arm 架构，只有 x86 镜像的模板不能部署。",
      sites: [
        ["台北", "有公网 IP，流量从这台进来"],
        ["高雄", "不用公网 IP"],
      ],
      via: "Tailscale",
      traffic: "访客",
      prompt: `读 ${promptUrl("zh-CN", "mac-mini")}，在我的 Mac mini 上装好 Zeabur 开源版。已经有集群的话，把这台加入集群。`,
    },
    others: {
      title: "没有面板，服务也照常运行",
      accent: "",
      body: "Zeabur 开源版没有自己的数据库，界面上的一切都从集群读取；卸载 Zeabur 开源版，服务和数据都留着。",
    },
  },
  en: {
    meta: {
      title: "Run Zeabur OSS on a 4 GB server with Claude Code",
      description:
        "Paste the prompt into Claude Code or Codex. The agent quotes monthly costs first and only creates servers and installs Zeabur OSS after you approve.",
    },
    title: "One 4 GB server",
    accent: "runs your own deployment dashboard",
    lead: "Give Claude Code or Codex your provider, server count, and monthly budget. It quotes the price first and sets up Zeabur OSS only after you approve. Zeabur OSS is free, so you pay only your provider for the servers.",
    prompt: `Read ${promptUrl("en", "create-hosts")}, create servers in my cloud account and install Zeabur OSS.`,
    sizes: {
      title: "Choose your server size",
      items: [
        { size: "2 GB", use: "Templates and ready-made Docker images only" },
        { size: "4 GB", use: "Build from Git" },
        { size: "8 GB", use: "Frequent builds, or automated tests and deploys" },
      ],
      disk: "Each needs at least 30 GB of disk space.",
    },
    plan: {
      title: "Nothing gets created without your approval",
      accent: "",
      steps: [
        {
          title: "Quote first",
          body: "The agent lists the provider, region, plan, server count, and monthly total, then waits for your approval.",
        },
        {
          title: "Approve",
          body: "Servers are created and Zeabur OSS is installed only after you confirm. If setup fails partway through, the agent lists any servers already costing money and asks whether to delete them or retry.",
        },
        {
          title: "Hand off access",
          body: "You get the dashboard URL, each server's monthly price, and instructions to view billing or delete servers later.",
        },
      ],
      you: "You set up your account and payment method directly on the provider's site.",
    },
    cluster: {
      title: "Build a three-server cluster",
      accent: "",
      body: "If one server fails, its services move to the other two. Use servers from a major provider for production workloads.",
      link: "Set up a three-server cluster",
      prompt: `Read ${promptUrl("en", "vps-cluster")} and set up Zeabur OSS across my three VPSes with RKE2.`,
    },
    remote: {
      title: "Turn spare Mac minis into a cluster",
      accent: "",
      body: "Cluster idle Mac minis at home or in the office instead of renting cloud servers. One machine with a public IP takes incoming traffic, while the rest join from any city over a private Tailscale network. Mac minis run Arm, so templates with x86-only images won't deploy.",
      sites: [
        ["Taipei", "Public IP · incoming traffic"],
        ["Kaohsiung", "No public IP needed"],
      ],
      via: "Tailscale",
      traffic: "Visitors",
      prompt: `Read ${promptUrl("en", "mac-mini")} and install Zeabur OSS on my Mac mini. If I already have a cluster, add this Mac mini to it.`,
    },
    others: {
      title: "Your services run without the dashboard",
      accent: "",
      body: "Zeabur OSS has no database of its own. The dashboard reads everything from the cluster, so removing Zeabur OSS leaves your services and data intact.",
    },
  },
}
