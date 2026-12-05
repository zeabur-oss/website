import type { SiteLocale } from "../../lib/urls.ts"
import { docsMarkdown, type NodesCopy, type PageBase } from "../page-copy.ts"

type Issue = { product: string; text: string; links: [string, string][] }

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
  cluster: { label: string; title: string; accent: string; body: string; link: string }
  remote: {
    label: string
    title: string
    accent: string
    body: string
    sites: [string, string][]
    via: string
  }
  others: { label: string; title: string; accent: string; body: string; issues: Issue[] }
  self: { title: string; body: string; link: string }
}

const issue = (repo: string, n: number): [string, string] => [
  `#${n}`,
  `https://github.com/${repo}/issues/${n}`,
]
const dokploy = (n: number) => issue("Dokploy/dokploy", n)
const coolify = (n: number) => issue("coollabsio/coolify", n)

export const hostsCopy: Record<SiteLocale, HostsCopy> = {
  "zh-TW": {
    meta: {
      title: "主機商自己選，確認後才開：用 Claude Code 建立 Zeabur 開源版叢集",
      description:
        "Hetzner、DigitalOcean、Vultr、阿里雲、騰訊雲，或你自己的機器。AI 工具先列出方案、地區和月費，你同意後才建立主機、裝好 Zeabur 開源版。",
    },
    label: "使用情境 · 主機商自己選",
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
    },
    remote: {
      label: "也有人這樣用",
      title: "台北一台，",
      accent: "高雄一台。",
      body: "我們和同事用幾台 Mac mini 組了一個叢集。只要一台有公網 IP 當控制節點，其他的用 Tailscale 連起來就好。",
      sites: [
        ["台北", "有公網 IP · 控制節點"],
        ["高雄", "在 VPN 後面 · 一般節點"],
      ],
      via: "Tailscale · 約 300 公里",
    },
    others: {
      label: "和 Coolify、Dokploy 的差別",
      title: "設定存在你的叢集，",
      accent: "不在面板裡。",
      body: "Coolify、Dokploy 把設定存在面板自己的資料庫。Zeabur 開源版沒有資料庫，畫面上的一切都從叢集讀取；拿掉 Zeabur 開源版，服務和資料都留著。",
      issues: [
        {
          product: "Dokploy",
          text: "面板反覆自己重開，它的 PostgreSQL 資料損毀，要刪掉資料再還原，面板才起得來。",
          links: [dokploy(2436)],
        },
        {
          product: "Dokploy",
          text: "升級到 v0.7.0 後，打開頁面要重新註冊，所有專案都不見了。",
          links: [dokploy(366)],
        },
        {
          product: "Coolify",
          text: "更新套件、重開主機後，內建的 Traefik 起不來，所有應用程式都連不到。面板本身還能用。",
          links: [coolify(7193)],
        },
        {
          product: "Dokploy",
          text: "沒辦法把應用程式移到另一台主機，只能在那台重建，再手動複製檔案。",
          links: [dokploy(812)],
        },
      ],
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
    label: "使用场景 · 云服务商自己选",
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
    },
    remote: {
      label: "也有人这样用",
      title: "台北一台，",
      accent: "高雄一台。",
      body: "我们和同事用几台 Mac mini 组了一个集群。只要一台有公网 IP 作为控制节点，其他的用 Tailscale 连起来就行。",
      sites: [
        ["台北", "有公网 IP · 控制节点"],
        ["高雄", "在 VPN 后面 · 普通节点"],
      ],
      via: "Tailscale · 约 300 公里",
    },
    others: {
      label: "和 Coolify、Dokploy 的区别",
      title: "配置存在你的集群，",
      accent: "不在面板里。",
      body: "Coolify、Dokploy 把配置存在面板自己的数据库。Zeabur 开源版没有数据库，界面上的一切都从集群读取；卸载 Zeabur 开源版，服务和数据都留着。",
      issues: [
        {
          product: "Dokploy",
          text: "面板反复自行重启，它的 PostgreSQL 数据损坏，要删掉数据再还原，面板才能启动。",
          links: [dokploy(2436)],
        },
        {
          product: "Dokploy",
          text: "升级到 v0.7.0 后，打开页面要重新注册，所有项目都不见了。",
          links: [dokploy(366)],
        },
        {
          product: "Coolify",
          text: "更新软件包、重启服务器后，内置的 Traefik 起不来，所有应用都访问不了。面板本身还能用。",
          links: [coolify(7193)],
        },
        {
          product: "Dokploy",
          text: "没办法把应用迁移到另一台服务器，只能在那台重建，再手动复制文件。",
          links: [dokploy(812)],
        },
      ],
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
    label: "Use case · Pick your provider",
    title: "Pick your provider.",
    accent: "Approve before it buys.",
    lead: "Hetzner, DigitalOcean, Vultr, Alibaba Cloud, Tencent Cloud, or your own machines. Claude Code or Codex lists the plan, region and monthly price first. Only after you approve does it create servers with the provider's CLI, install Zeabur OSS and give you the address to sign in.",
    prompt: "",
    promptNote:
      "Paste it into Claude Code or Codex, on your own computer. Coming from the old Zeabur, it moves your services too.",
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
      up: "Three servers, five services, spread across the nodes.",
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
    },
    remote: {
      label: "Another way to use it",
      title: "One in Taipei,",
      accent: "one in Kaohsiung.",
      body: "Our colleagues and we built a cluster from a few Mac minis. One with a public IP runs the control plane, and Tailscale connects the rest.",
      sites: [
        ["Taipei", "Public IP · control plane"],
        ["Kaohsiung", "Behind the VPN · worker"],
      ],
      via: "Tailscale · about 300 km",
    },
    others: {
      label: "How it differs from Coolify and Dokploy",
      title: "Your settings live in your cluster,",
      accent: "not in a panel.",
      body: "Coolify and Dokploy keep settings in the panel's own database. Zeabur OSS has no database: everything on screen is read from the cluster, and if you remove Zeabur OSS, your services and data stay.",
      issues: [
        {
          product: "Dokploy",
          text: "The panel kept restarting itself until its PostgreSQL data was corrupted. It would not start until the data was dropped and restored.",
          links: [dokploy(2436)],
        },
        {
          product: "Dokploy",
          text: "After the upgrade to v0.7.0, the page asked to sign up again, and every project was gone.",
          links: [dokploy(366)],
        },
        {
          product: "Coolify",
          text: "After a package update and a reboot, the bundled Traefik would not start, and no app could be reached. The panel itself still worked.",
          links: [coolify(7193)],
        },
        {
          product: "Dokploy",
          text: "There was no way to move an app to another server: rebuild it there and copy the files by hand.",
          links: [dokploy(812)],
        },
      ],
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
