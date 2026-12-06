import { promptUrl, type SiteLocale } from "../../lib/urls.ts"
import type { PageBase } from "../page-copy.ts"

export type HostsCopy = PageBase & {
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
    accent: string
    body: string
    sites: [string, string][]
    via: string
    traffic: string
    prompt: string
    workerPrompt: string
    workerNote: string
  }
  others: { label: string; title: string; accent: string; body: string }
}

export const hostsCopy: Record<SiteLocale, HostsCopy> = {
  "zh-TW": {
    meta: {
      title: "先看方案和月費，再開主機：用 Claude Code 建立 Zeabur 開源版叢集",
      description:
        "AWS、DigitalOcean、Linode、阿里雲、騰訊雲，或你自己的機器。AI 工具先列出方案、地區和月費，你同意後才建立主機、裝好 Zeabur 開源版。",
    },
    title: "先看方案和月費，",
    accent: "再開主機。",
    lead: "AWS、DigitalOcean、Linode、阿里雲、騰訊雲，或你自己的機器。Claude Code 或 Codex 先列出方案、地區和月費，你同意後才用服務商的 CLI 建立主機、裝好 Zeabur 開源版，最後交給你登入網址。",
    plan: {
      label: "它會停下來等你",
      title: "怎麼做",
      accent: "",
      steps: [
        { title: "列出方案", body: "建議主機的方案、地區和每月價格，等你確認。" },
        {
          title: "建立主機",
          body: "只用服務商自己的 CLI 或 MCP 伺服器建立，例如 aws、doctl、linode-cli、aliyun、tccli。",
        },
        {
          title: "安裝",
          body: "用 Zeatend 裝好 Kubernetes，再用一個 helm install 裝好 Zeabur 開源版。",
        },
        { title: "交給你", body: "給你 Zeabur 開源版的網址，說明之後怎麼部署和備份。" },
      ],
      you: "帳號和付款方式在服務商自己的網站設定，付款也在那裡完成。Zeabur 開源版不收費。",
    },
    cluster: {
      label: "不只一台",
      title: "用三台主機組叢集。",
      accent: "",
      body: "用 RKE2 時，其中一台壞了，服務會移到另外兩台。重要的環境，建議選大廠的主機。",
      link: "三台主機的做法",
      prompt: `讀 ${promptUrl("zh-TW", "vps-cluster")}，在我的三台 VPS 上裝好 Zeabur 開源版，用 RKE2。`,
    },
    remote: {
      label: "也有人這樣用",
      title: "把閒置的 Mac mini 組成一個叢集。",
      accent: "",
      body: "家裡、辦公室閒著的 Mac mini，可以組成一個叢集，不用另外租雲端主機。只要其中一台有公網 IP，讓流量從這台進來，其他台放在哪個城市都行，用 Tailscale 串起來。",
      sites: [
        ["台北", "有公網 IP，流量從這台進來"],
        ["高雄", "不用公網 IP"],
      ],
      via: "Tailscale",
      traffic: "訪客",
      prompt: `讀 ${promptUrl("zh-TW", "mac-mini")}，在我的 Mac mini 上裝好 Zeabur 開源版。`,
      workerPrompt: `讀 ${promptUrl("zh-TW", "mac-mini-worker")}，把這台 Mac mini 加入現有的叢集。`,
      workerNote: "其他台 Mac mini 加入時，在那一台上貼這段。",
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
      title: "先确认配置和月费，再开通服务器：用 Claude Code 创建 Zeabur 开源版集群",
      description:
        "AWS、DigitalOcean、Linode、阿里云、腾讯云，或你自己的机器。AI 工具先列出套餐、地域和月费，你同意后才创建服务器、装好 Zeabur 开源版。",
    },
    title: "先确认配置和月费，",
    accent: "再开通服务器。",
    lead: "AWS、DigitalOcean、Linode、阿里云、腾讯云，或你自己的机器。Claude Code 或 Codex 先列出套餐、地域和月费，你同意后才用服务商的 CLI 创建服务器、装好 Zeabur 开源版，最后把登录地址交给你。",
    plan: {
      label: "它会停下来等你",
      title: "怎么做",
      accent: "",
      steps: [
        { title: "列出套餐", body: "建议服务器的套餐、地域和每月价格，等你确认。" },
        {
          title: "创建服务器",
          body: "只用服务商自己的 CLI 或 MCP 服务器创建，例如 aws、doctl、linode-cli、aliyun、tccli。",
        },
        {
          title: "安装",
          body: "用 Zeatend 装好 Kubernetes，再用一个 helm install 装好 Zeabur 开源版。",
        },
        { title: "交给你", body: "给你 Zeabur 开源版的地址，说明之后怎么部署和备份。" },
      ],
      you: "账号和付款方式在服务商自己的网站设置，付款也在那里完成。Zeabur 开源版不收费。",
    },
    cluster: {
      label: "不止一台",
      title: "用三台服务器组成集群。",
      accent: "",
      body: "用 RKE2 时，其中一台出故障，服务会迁移到另外两台。重要的环境，建议选大厂的服务器。",
      link: "三台服务器的做法",
      prompt: `读 ${promptUrl("zh-CN", "vps-cluster")}，在我的三台 VPS 上装好 Zeabur 开源版，用 RKE2。`,
    },
    remote: {
      label: "也有人这样用",
      title: "把闲置的 Mac mini 组成一个集群。",
      accent: "",
      body: "家里、办公室闲置的 Mac mini，可以组成一个集群，不用另外租云服务器。只要其中一台有公网 IP，让流量从这台进来，其他的放在哪个城市都行，用 Tailscale 串起来。",
      sites: [
        ["台北", "有公网 IP，流量从这台进来"],
        ["高雄", "不用公网 IP"],
      ],
      via: "Tailscale",
      traffic: "访客",
      prompt: `读 ${promptUrl("zh-CN", "mac-mini")}，在我的 Mac mini 上装好 Zeabur 开源版。`,
      workerPrompt: `读 ${promptUrl("zh-CN", "mac-mini-worker")}，把这台 Mac mini 加入现有的集群。`,
      workerNote: "其他 Mac mini 加入时，在那一台上粘贴这段。",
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
        "Check the plan and price before any server is created: build a Zeabur OSS cluster with Claude Code",
      description:
        "AWS, DigitalOcean, Linode, Alibaba Cloud, Tencent Cloud, or your own machines. AI tools list the plan, region and monthly price first, and create servers and install Zeabur OSS only after you approve.",
    },
    title: "Check the plan and price",
    accent: "before any server is created.",
    lead: "AWS, DigitalOcean, Linode, Alibaba Cloud, Tencent Cloud, or your own machines. Claude Code or Codex lists the plan, region and monthly price first. Only after you approve does it create servers with the provider's CLI, install Zeabur OSS and give you the address to sign in.",
    plan: {
      label: "It stops and waits for you",
      title: "How it works",
      accent: "",
      steps: [
        {
          title: "List the plan",
          body: "It suggests a server plan, region and monthly price, and waits for you.",
        },
        {
          title: "Create servers",
          body: "Only through the provider's own CLI or MCP server, such as aws, doctl, linode-cli, aliyun or tccli.",
        },
        {
          title: "Install",
          body: "Zeatend installs Kubernetes, and one helm install adds Zeabur OSS.",
        },
        {
          title: "Hand it over",
          body: "It gives you the Zeabur OSS address and explains how to deploy and back up from there.",
        },
      ],
      you: "You set up the account and payment method on the provider's own site, and pay there. Zeabur OSS is free.",
    },
    cluster: {
      label: "More than one",
      title: "Build a cluster from three servers.",
      accent: "",
      body: "With RKE2, if one fails, its services move to the other two. For an environment that matters, use servers from a major provider.",
      link: "How to run three servers",
      prompt: `Read ${promptUrl("en", "vps-cluster")} and set up Zeabur OSS across my three VPSes with RKE2.`,
    },
    remote: {
      label: "Another way to use it",
      title: "Put spare Mac minis to work as one cluster.",
      accent: "",
      body: "Idle Mac minis at home or in the office can form one cluster, so you rent no cloud servers. Traffic comes in through the one with a public IP; the rest can sit in any city and join over Tailscale.",
      sites: [
        ["Taipei", "Public IP; traffic comes in here"],
        ["Kaohsiung", "No public IP needed"],
      ],
      via: "Tailscale",
      traffic: "Visitors",
      prompt: `Read ${promptUrl("en", "mac-mini")} and install Zeabur OSS on my Mac mini.`,
      workerPrompt: `Read ${promptUrl("en", "mac-mini-worker")} and add this Mac mini to my existing cluster.`,
      workerNote: "To add another Mac mini, paste this on that Mac mini.",
    },
    others: {
      label: "Where settings live",
      title: "Your sites run without the dashboard.",
      accent: "",
      body: "Zeabur OSS has no database of its own: everything on screen is read from the cluster, and if you remove Zeabur OSS, your services and data stay.",
    },
  },
}
