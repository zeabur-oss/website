import { promptUrl, type SiteLocale } from "../../lib/urls.ts"
import { docsMarkdown, type NodesCopy, type PageBase } from "../page-copy.ts"

export type HostsCopy = PageBase & {
  prompt: string
  promptNote: string
  plan: {
    label: string
    title: string
    accent: string
    steps: { title: string; body: string }[]
    you: string
  }
  nodes: NodesCopy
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
  }
  others: { label: string; title: string; accent: string; body: string }
  self: { title: string; body: string; link: string }
}

export const hostsCopy: Record<SiteLocale, HostsCopy> = {
  "zh-TW": {
    meta: {
      title: "主機商自己選，確認後才開：用 Claude Code 建立 Zeabur 開源版叢集",
      description:
        "Hetzner、DigitalOcean、Vultr、阿里雲、騰訊雲，或你自己的機器。AI 工具先列出方案、地區和月費，你同意後才建立主機、裝好 Zeabur 開源版。",
    },
    title: "主機商自己選，",
    accent: "確認才開。",
    lead: "Hetzner、DigitalOcean、Vultr、阿里雲、騰訊雲，或你自己的機器。Claude Code 或 Codex 先列出方案、地區和月費，你同意後才用服務商的 CLI 建立主機、裝好 Zeabur 開源版，最後交給你登入網址。",
    prompt: "",
    promptNote:
      "貼到 Claude Code 或 Codex，在你自己的電腦上執行。從以前的 Zeabur 搬過來時，它也會一起搬服務。",
    plan: {
      label: "它會停下來等你",
      title: "花錢和改動之前，",
      accent: "都先問你。",
      steps: [
        { title: "列出方案", body: "建議主機的方案、地區和每月價格，等你確認。" },
        {
          title: "建立主機",
          body: "只用服務商自己的 CLI 或 MCP 伺服器建立，例如 hcloud、doctl、vultr-cli、aliyun、tccli。",
        },
        {
          title: "安裝",
          body: "用 Zeatend 裝好 Kubernetes，再用一個 helm install 裝好 Zeabur 開源版。",
        },
        { title: "交給你", body: "給你 Zeabur 開源版的網址，說明之後怎麼部署和備份。" },
      ],
      you: "帳號和付款方式在服務商自己的網站設定，付款也在那裡完成。Zeabur 開源版不收費。",
    },
    nodes: {
      up: "三台主機，五個服務，分散在不同節點。",
      down: "節點 2 斷網。api 和 worker 換到另外兩台，網站照常。",
      breakIt: "讓節點 2 斷網",
      fixIt: "修好節點 2",
      node: "節點",
      roles: ["控制節點", "一般節點", "一般節點"],
      isolated: "網路斷了 · 已隔離",
    },
    cluster: {
      label: "不只一台",
      title: "一台主機壞了，",
      accent: "網站換到別台跑。",
      body: "真的發生過：三台主機裡，有一台網路壞了。把它隔離掉，網站在另外兩台繼續跑。重要的環境，建議選大廠的主機。",
      link: "三台主機的做法",
      prompt: `讀 ${promptUrl("zh-TW", "vps-cluster")}，用我的 VPS 建立叢集，裝好 Zeabur 開源版。`,
    },
    remote: {
      label: "也有人這樣用",
      title: "把 Mac mini",
      accent: "變成高可用部署平台。",
      body: "家裡、辦公室閒著的 Mac mini，可以組成一個叢集，不用另外租雲端主機。只要其中一台有公網 IP，讓流量從這台進來，其他台放在哪個城市都行，用 Tailscale 串起來。",
      sites: [
        ["台北", "有公網 IP，流量從這台進來"],
        ["高雄", "不用公網 IP"],
      ],
      via: "Tailscale",
      traffic: "訪客",
      prompt: `讀 ${promptUrl("zh-TW", "mac-mini")}，把我的 Mac mini 變成叢集，裝好 Zeabur 開源版。`,
    },
    others: {
      label: "設定存在哪裡",
      title: "設定存在你的叢集，",
      accent: "不在面板裡。",
      body: "Zeabur 開源版沒有自己的資料庫，畫面上的一切都從叢集讀取；拿掉 Zeabur 開源版，服務和資料都留著。",
    },
    self: {
      title: "想自己裝？",
      body: "一行指令裝好 K3s 和 Zeabur 開源版，主機商的設定步驟都在文件裡。",
      link: "一行指令安裝",
    },
  },
  "zh-CN": {
    meta: {
      title: "云服务商自己选，确认后才开：用 Claude Code 创建 Zeabur 开源版集群",
      description:
        "Hetzner、DigitalOcean、Vultr、阿里云、腾讯云，或你自己的机器。AI 工具先列出套餐、地域和月费，你同意后才创建服务器、装好 Zeabur 开源版。",
    },
    title: "云服务商自己选，",
    accent: "确认才开。",
    lead: "Hetzner、DigitalOcean、Vultr、阿里云、腾讯云，或你自己的机器。Claude Code 或 Codex 先列出套餐、地域和月费，你同意后才用服务商的 CLI 创建服务器、装好 Zeabur 开源版，最后把登录地址交给你。",
    prompt: "",
    promptNote:
      "粘贴到 Claude Code 或 Codex，在你自己的电脑上运行。从以前的 Zeabur 迁移时，它也会一起迁移服务。",
    plan: {
      label: "它会停下来等你",
      title: "花钱和改动之前，",
      accent: "都先问你。",
      steps: [
        { title: "列出套餐", body: "建议服务器的套餐、地域和每月价格，等你确认。" },
        {
          title: "创建服务器",
          body: "只用服务商自己的 CLI 或 MCP 服务器创建，例如 hcloud、doctl、vultr-cli、aliyun、tccli。",
        },
        {
          title: "安装",
          body: "用 Zeatend 装好 Kubernetes，再用一个 helm install 装好 Zeabur 开源版。",
        },
        { title: "交给你", body: "给你 Zeabur 开源版的地址，说明之后怎么部署和备份。" },
      ],
      you: "账号和付款方式在服务商自己的网站设置，付款也在那里完成。Zeabur 开源版不收费。",
    },
    nodes: {
      up: "三台服务器，五个服务，分布在不同节点。",
      down: "节点 2 断网。api 和 worker 转移到另外两台，网站照常。",
      breakIt: "让节点 2 断网",
      fixIt: "修好节点 2",
      node: "节点",
      roles: ["控制节点", "普通节点", "普通节点"],
      isolated: "网络断了 · 已隔离",
    },
    cluster: {
      label: "不止一台",
      title: "一台服务器坏了，",
      accent: "网站转到别台运行。",
      body: "真实发生过：三台服务器里，有一台网络坏了。把它隔离掉，网站在另外两台继续运行。重要的环境，建议选大厂的服务器。",
      link: "三台服务器的做法",
      prompt: `读 ${promptUrl("zh-CN", "vps-cluster")}，用我的 VPS 创建集群，装好 Zeabur 开源版。`,
    },
    remote: {
      label: "也有人这样用",
      title: "把 Mac mini",
      accent: "变成高可用部署平台。",
      body: "家里、办公室闲置的 Mac mini，可以组成一个集群，不用另外租云服务器。只要其中一台有公网 IP，让流量从这台进来，其他的放在哪个城市都行，用 Tailscale 串起来。",
      sites: [
        ["台北", "有公网 IP，流量从这台进来"],
        ["高雄", "不用公网 IP"],
      ],
      via: "Tailscale",
      traffic: "访客",
      prompt: `读 ${promptUrl("zh-CN", "mac-mini")}，把我的 Mac mini 变成集群，装好 Zeabur 开源版。`,
    },
    others: {
      label: "配置存在哪里",
      title: "配置存在你的集群，",
      accent: "不在面板里。",
      body: "Zeabur 开源版没有自己的数据库，界面上的一切都从集群读取；卸载 Zeabur 开源版，服务和数据都留着。",
    },
    self: {
      title: "想自己装？",
      body: "一行命令装好 K3s 和 Zeabur 开源版，云服务商的设置步骤都在文档里。",
      link: "一行命令安装",
    },
  },
  en: {
    meta: {
      title:
        "Pick your provider, approve before it buys: build a Zeabur OSS cluster with Claude Code",
      description:
        "Hetzner, DigitalOcean, Vultr, Alibaba Cloud, Tencent Cloud, or your own machines. AI tools list the plan, region and monthly price first, and create servers and install Zeabur OSS only after you approve.",
    },
    title: "Pick your provider.",
    accent: "Approve before it buys.",
    lead: "Hetzner, DigitalOcean, Vultr, Alibaba Cloud, Tencent Cloud, or your own machines. Claude Code or Codex lists the plan, region and monthly price first. Only after you approve does it create servers with the provider's CLI, install Zeabur OSS and give you the address to sign in.",
    prompt: "",
    promptNote:
      "Paste it into Claude Code or Codex running on your own computer. Coming from the old Zeabur, it moves your services too.",
    plan: {
      label: "It stops and waits for you",
      title: "Before it spends or changes anything,",
      accent: "it asks.",
      steps: [
        {
          title: "List the plan",
          body: "It suggests a server plan, region and monthly price, and waits for you.",
        },
        {
          title: "Create servers",
          body: "Only through the provider's own CLI or MCP server, such as hcloud, doctl, vultr-cli, aliyun or tccli.",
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
    nodes: {
      up: "Five services run across three servers.",
      down: "Node 2 is offline. api and worker moved to the other two, and the site still works.",
      breakIt: "Take node 2 offline",
      fixIt: "Fix node 2",
      node: "Node",
      roles: ["control plane", "worker", "worker"],
      isolated: "offline · isolated",
    },
    cluster: {
      label: "More than one",
      title: "One server fails,",
      accent: "the site moves to another.",
      body: "It happened to us: one of three servers lost its network. We isolated it, and the site kept running on the other two. For an environment that matters, use servers from a major provider.",
      link: "How to run three servers",
      prompt: `Read ${promptUrl("en", "vps-cluster")} and build a cluster on my VPSes with Zeabur OSS installed.`,
    },
    remote: {
      label: "Another way to use it",
      title: "Turn Mac minis",
      accent: "into a highly available platform.",
      body: "Idle Mac minis at home or in the office can form one cluster, so you rent no cloud servers. Traffic comes in through the one with a public IP; the rest can sit in any city and join over Tailscale.",
      sites: [
        ["Taipei", "Public IP; traffic comes in here"],
        ["Kaohsiung", "No public IP needed"],
      ],
      via: "Tailscale",
      traffic: "Visitors",
      prompt: `Read ${promptUrl("en", "mac-mini")} and turn my Mac mini into a cluster with Zeabur OSS installed.`,
    },
    others: {
      label: "Where settings live",
      title: "Your settings live in your cluster,",
      accent: "not in a panel.",
      body: "Zeabur OSS has no database of its own: everything on screen is read from the cluster, and if you remove Zeabur OSS, your services and data stay.",
    },
    self: {
      title: "Rather install it yourself?",
      body: "One command installs K3s and Zeabur OSS. The docs have the steps for each provider.",
      link: "Install with one command",
    },
  },
}

for (const locale of Object.keys(hostsCopy) as SiteLocale[])
  hostsCopy[locale].prompt = (
    {
      "zh-TW": "讀 {doc}，把我在 Zeabur 的服務搬到我自己的伺服器上，用 Zeabur 開源版管理。",
      "zh-CN": "读 {doc}，把我在 Zeabur 的服务迁到我自己的服务器上，用 Zeabur 开源版管理。",
      en: "Read {doc} and move my services off Zeabur onto my own server, managed by Zeabur OSS.",
    } satisfies Record<SiteLocale, string>
  )[locale].replace("{doc}", docsMarkdown(locale, "get-started/from-zeabur-com"))
