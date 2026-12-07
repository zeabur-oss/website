import { promptUrl, type SiteLocale } from "../../lib/urls.ts"
import type { PageBase } from "../page-copy.ts"

export type HostsCopy = PageBase & {
  /** The hero prompt. */
  prompt: string
  /** How much memory each server needs, by what the reader will do. */
  sizes: { title: string; items: { size: string; use: string }[]; disk: string }
  plan: {
    label: string
    title: string
    accent: string
    steps: { title: string; body: string }[]
    you: string
  }
  cluster: {
    label: string
    title: string
    accent: string
    body: string
    link: string
    prompt: string
  }
  remote: {
    label: string
    title: string
    /** The line under the title in the header's use-case menu. */
    line: string
    accent: string
    body: string
    sites: [string, string][]
    via: string
    traffic: string
    prompt: string
  }
  others: { label: string; title: string; accent: string; body: string }
}

export const hostsCopy: Record<SiteLocale, HostsCopy> = {
  "zh-TW": {
    meta: {
      title: "一台 4 GB 的主機，架好自己的部署面板：用 Claude Code 建立 Zeabur 開源版",
      description:
        "把 prompt 貼給 Claude Code 或 Codex。Agent 先報價，你同意後才在你的雲端帳號建立主機、裝好 Zeabur 開源版。",
    },
    title: "一台 4 GB 的主機，",
    accent: "就能架好自己的部署面板。",
    lead: "把 prompt 貼給 Claude Code 或 Codex，告訴它主機商、台數和每月預算。Agent 會先列出方案、地區和月費，你同意後才在你的帳號建立主機、裝好 Zeabur 開源版，最後給你面板的網址。Zeabur 開源版不收費，你只要付主機費給主機商。",
    prompt: `讀 ${promptUrl("zh-TW", "create-hosts")}，在我的雲端帳號建立主機、裝好 Zeabur 開源版。`,
    sizes: {
      title: "每台主機要多大",
      items: [
        { size: "2 GB", use: "只部署範本和現成的 Docker 映像檔" },
        { size: "4 GB", use: "從 Git 建置" },
        { size: "8 GB", use: "常常建置，或跑自動測試和部署" },
      ],
      disk: "磁碟都至少 30 GB。",
    },
    plan: {
      label: "它會停下來等你",
      title: "怎麼做",
      accent: "",
      steps: [
        {
          title: "先報價",
          body: "列出主機商、地區、方案、台數和每月總價，等你回覆 OK。",
        },
        {
          title: "你同意才建立",
          body: "你回 OK 才建立主機。中途失敗，它會列出已經在計費的主機，問你要刪除還是重試。",
        },
        {
          title: "安裝",
          body: "在主機上裝好 Zeabur 開源版。",
        },
        {
          title: "交給你",
          body: "給你面板的網址、每台主機的月費，以及之後去哪裡看帳單、刪除主機。",
        },
      ],
      you: "帳號和付款方式在主機商自己的網站設定，付款也在那裡完成。Zeabur 開源版不收費。",
    },
    cluster: {
      label: "不只一台",
      title: "用三台主機組叢集。",
      accent: "",
      body: "其中一台壞了，服務會移到另外兩台。重要的環境，建議選大廠的主機。",
      link: "三台主機的做法",
      prompt: `讀 ${promptUrl("zh-TW", "vps-cluster")}，在我的三台 VPS 上裝好 Zeabur 開源版，用 RKE2。`,
    },
    remote: {
      label: "也有人這樣用",
      title: "把閒置的 Mac mini 組成一個叢集。",
      line: "其中一台有公網 IP，其他台放在哪個城市都行，用 Tailscale 連成同一個私人網路。",
      accent: "",
      body: "家裡、辦公室閒著的 Mac mini，可以組成一個叢集，不用另外租雲端主機。只要其中一台有公網 IP，讓流量從這台進來，其他台放在哪個城市都行，用 Tailscale 連成同一個私人網路。Mac mini 是 Arm 架構，只有 x86 映像檔的範本無法部署。",
      sites: [
        ["台北", "有公網 IP，流量從這台進來"],
        ["高雄", "不用公網 IP"],
      ],
      via: "Tailscale",
      traffic: "訪客",
      prompt: `讀 ${promptUrl("zh-TW", "mac-mini")}，在我的 Mac mini 上裝好 Zeabur 開源版。已經有叢集的話，把這台加入叢集。`,
    },
    others: {
      label: "設定存在哪裡",
      title: "不用面板，網站也能正常運作。",
      accent: "",
      body: "Zeabur 開源版沒有自己的資料庫，畫面上的一切都從叢集讀取；拿掉 Zeabur 開源版，服務和資料都留著。",
    },
  },
  "zh-CN": {
    meta: {
      title: "一台 4 GB 的服务器，搭好自己的部署面板：用 Claude Code 创建 Zeabur 开源版",
      description:
        "把 prompt 粘贴给 Claude Code 或 Codex。Agent 先报价，你同意后才在你的云账号创建服务器、装好 Zeabur 开源版。",
    },
    title: "一台 4 GB 的服务器，",
    accent: "就能搭好自己的部署面板。",
    lead: "把 prompt 粘贴给 Claude Code 或 Codex，告诉它服务商、台数和每月预算。Agent 会先列出套餐、地域和月费，你同意后才在你的账号创建服务器、装好 Zeabur 开源版，最后给你面板的地址。Zeabur 开源版不收费，你只需向服务商支付服务器费用。",
    prompt: `读 ${promptUrl("zh-CN", "create-hosts")}，在我的云账号创建服务器、装好 Zeabur 开源版。`,
    sizes: {
      title: "每台服务器要多大",
      items: [
        { size: "2 GB", use: "只部署模板和现成的 Docker 镜像" },
        { size: "4 GB", use: "从 Git 构建" },
        { size: "8 GB", use: "经常构建，或跑自动化测试和部署" },
      ],
      disk: "硬盘都至少 30 GB。",
    },
    plan: {
      label: "它会停下来等你",
      title: "怎么做",
      accent: "",
      steps: [
        {
          title: "先报价",
          body: "列出服务商、地域、套餐、台数和每月总价，等你回复 OK。",
        },
        {
          title: "你同意才创建",
          body: "你回复 OK 才创建服务器。中途失败，它会列出已经在计费的服务器，问你要删除还是重试。",
        },
        {
          title: "安装",
          body: "在服务器上装好 Zeabur 开源版。",
        },
        {
          title: "交给你",
          body: "给你面板的地址、每台服务器的月费，以及之后去哪里看账单、删除服务器。",
        },
      ],
      you: "账号和付款方式在服务商自己的网站设置，付款也在那里完成。Zeabur 开源版不收费。",
    },
    cluster: {
      label: "不止一台",
      title: "用三台服务器组成集群。",
      accent: "",
      body: "其中一台出故障，服务会迁移到另外两台。重要的环境，建议选大厂的服务器。",
      link: "三台服务器的做法",
      prompt: `读 ${promptUrl("zh-CN", "vps-cluster")}，在我的三台 VPS 上装好 Zeabur 开源版，用 RKE2。`,
    },
    remote: {
      label: "也有人这样用",
      title: "把闲置的 Mac mini 组成一个集群。",
      line: "其中一台有公网 IP，其他的放在哪个城市都行，用 Tailscale 连成同一个私有网络。",
      accent: "",
      body: "家里、办公室闲置的 Mac mini，可以组成一个集群，不用另外租云服务器。只要其中一台有公网 IP，让流量从这台进来，其他的放在哪个城市都行，用 Tailscale 连成同一个私有网络。Mac mini 是 Arm 架构，只有 x86 镜像的模板无法部署。",
      sites: [
        ["台北", "有公网 IP，流量从这台进来"],
        ["高雄", "不用公网 IP"],
      ],
      via: "Tailscale",
      traffic: "访客",
      prompt: `读 ${promptUrl("zh-CN", "mac-mini")}，在我的 Mac mini 上装好 Zeabur 开源版。已经有集群的话，把这台加入集群。`,
    },
    others: {
      label: "配置存在哪里",
      title: "不用面板，网站也能正常运行。",
      accent: "",
      body: "Zeabur 开源版没有自己的数据库，界面上的一切都从集群读取；卸载 Zeabur 开源版，服务和数据都留着。",
    },
  },
  en: {
    meta: {
      title:
        "One 4 GB server runs your own deployment panel: build it with Claude Code and Zeabur OSS",
      description:
        "Paste the prompt into Claude Code or Codex. The agent quotes first, and creates servers in your cloud account and installs Zeabur OSS only after you approve.",
    },
    title: "One 4 GB server",
    accent: "runs your own deployment panel.",
    lead: "Paste the prompt into Claude Code or Codex and tell it the provider, number of servers and monthly budget. The agent first lists the plan, region and monthly price. Only after you approve does it create servers in your account, install Zeabur OSS and give you the panel's address. Zeabur OSS is free; you pay only the provider for the servers.",
    prompt: `Read ${promptUrl("en", "create-hosts")}, create servers in my cloud account and install Zeabur OSS.`,
    sizes: {
      title: "How big each server should be",
      items: [
        { size: "2 GB", use: "Templates and ready-made Docker images only" },
        { size: "4 GB", use: "Build from Git" },
        { size: "8 GB", use: "Frequent builds, or automated tests and deploys" },
      ],
      disk: "Each needs at least 30 GB of disk.",
    },
    plan: {
      label: "It stops and waits for you",
      title: "How it works",
      accent: "",
      steps: [
        {
          title: "Quote first",
          body: "It lists the provider, region, plan, number of servers and monthly total, and waits for your OK.",
        },
        {
          title: "Create only after you agree",
          body: "It creates servers only after you reply OK. If something fails partway, it lists the servers that already cost money and asks whether to delete them or try again.",
        },
        {
          title: "Install",
          body: "It installs Zeabur OSS on the servers.",
        },
        {
          title: "Hand it over",
          body: "It gives you the panel's address, each server's monthly price, and where to see the bill and delete servers later.",
        },
      ],
      you: "You set up the account and payment method on the provider's own site, and pay there. Zeabur OSS is free.",
    },
    cluster: {
      label: "More than one",
      title: "Build a cluster from three servers.",
      accent: "",
      body: "If one fails, its services move to the other two. For an environment that matters, use servers from a major provider.",
      link: "How to run three servers",
      prompt: `Read ${promptUrl("en", "vps-cluster")} and set up Zeabur OSS across my three VPSes with RKE2.`,
    },
    remote: {
      label: "Another way to use it",
      title: "Put spare Mac minis to work as one cluster.",
      line: "One has a public IP; the rest can sit in any city and join one private network over Tailscale.",
      accent: "",
      body: "Idle Mac minis at home or in the office can form one cluster, so you rent no cloud servers. Traffic comes in through the one with a public IP; the rest can sit in any city and join one private network over Tailscale. Mac minis are Arm machines, so templates with x86-only images can't be deployed.",
      sites: [
        ["Taipei", "Public IP; traffic comes in here"],
        ["Kaohsiung", "No public IP needed"],
      ],
      via: "Tailscale",
      traffic: "Visitors",
      prompt: `Read ${promptUrl("en", "mac-mini")} and install Zeabur OSS on my Mac mini. If I already have a cluster, add this Mac mini to it.`,
    },
    others: {
      label: "Where settings live",
      title: "Your sites run without the dashboard.",
      accent: "",
      body: "Zeabur OSS has no database of its own: everything on screen is read from the cluster, and if you remove Zeabur OSS, your services and data stay.",
    },
  },
}
