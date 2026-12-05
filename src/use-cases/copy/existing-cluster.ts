import type { SiteLocale } from "../../lib/urls.ts"
import { docsMarkdown, type PageBase } from "../page-copy.ts"

type Block = { label: string; title: string; accent: string; body: string; alt: string }

export type ExistingClusterCopy = PageBase & {
  prompt: string
  namespacesAlt: string
  tools: { label: string; title: string; accent: string; rows: [string, string][] }
  team: Block
  attention: Block
  needs: { title: string; items: string[]; link: string }
}

const prompt = (locale: SiteLocale, lines: string[]) =>
  lines.join("\n").replace("{doc}", docsMarkdown(locale, "install/existing-cluster"))

export const existingClusterCopy: Record<SiteLocale, ExistingClusterCopy> = {
  "zh-TW": {
    meta: {
      title: "讓現有的 Kubernetes 叢集變好用：裝一個 Helm chart",
      description:
        "裝一個 Helm chart，叢集就有一個像以前的 Zeabur 的介面。不搬任何東西，同事用通行密鑰登入，只看得到你給他的專案。",
    },
    label: "使用情境 · 讓現有叢集變好用",
    title: "你的叢集很好。",
    accent: "只是只有你會用。",
    lead: "裝一個 Helm chart，叢集就有一個像以前的 Zeabur 的介面。不搬任何東西，原本的 Namespace 直接出現在專案頁。同事用通行密鑰登入，只看得到你給他的專案。",
    prompt: "",
    namespacesAlt: "專案頁：下方列出還不是專案的 Namespace",
    tools: {
      label: "不會換掉你的工具",
      title: "Argo CD、Helm、kubectl",
      accent: "照用。",
      rows: [
        [
          "不存自己的資料",
          "Zeabur 開源版沒有資料庫，畫面上的一切都是從叢集讀的。你用 kubectl 改，畫面跟著變。",
        ],
        [
          "不搬你的服務",
          "把 Namespace 加成專案，只是加一個標籤。裡面的 Deployment、Service 和資料都不動。",
        ],
        [
          "用登入者的權限",
          "每個請求都帶登入者自己的權杖，權限由你現有的 RBAC 決定。Zeabur 自己的 ServiceAccount 沒有綁任何角色。",
        ],
        ["隨時可以拿掉", "移除 Zeabur 開源版，服務、資料和元件都留著。"],
      ],
    },
    team: {
      label: "給團隊用",
      title: "邀請一個人，",
      accent: "只給一個專案。",
      body: "傳一個設定連結，同事用通行密鑰登入。送出前，畫面列出要新增的帳號和每個專案的權限，你確認了才套用。",
      alt: "檢查邀請的視窗，列出新帳號和專案權限",
    },
    attention: {
      label: "出事時",
      title: "叢集哪裡不對，",
      accent: "列在同一個地方。",
      body: "Kubernetes 版本快要停止支援、主機的記憶體或磁碟快滿、節點未就緒，都列在叢集概覽的「需要處理」。",
      alt: "叢集概覽的「需要處理」",
    },
    needs: {
      title: "安裝需求",
      items: [
        "Kubernetes 1.30 以上，以及叢集預設的 Ingress controller。80 和 443 埠要能從網際網路連進來。",
        "能用 HTTPS 開啟的網址。沒有網域時，可以用 sslip.io 的網址。",
        "登入靠 Zeabur Identity，kube-apiserver 要設定成信任它簽發的權杖。Helm 指令會一起裝好 Identity。",
      ],
      link: "安裝到現有叢集",
    },
  },
  "zh-CN": {
    meta: {
      title: "让现有的 Kubernetes 集群更好用：装一个 Helm chart",
      description:
        "装一个 Helm chart，集群就有一个像以前的 Zeabur 的界面。不迁移任何东西，同事用通行密钥登录，只看得到你给他的项目。",
    },
    label: "使用场景 · 让现有集群更好用",
    title: "你的集群很好。",
    accent: "只是只有你会用。",
    lead: "装一个 Helm chart，集群就有一个像以前的 Zeabur 的界面。不迁移任何东西，原有的 Namespace 直接出现在项目页。同事用通行密钥登录，只看得到你给他的项目。",
    prompt: "",
    namespacesAlt: "项目页：下方列出还不是项目的 Namespace",
    tools: {
      label: "不会换掉你的工具",
      title: "Argo CD、Helm、kubectl",
      accent: "照用。",
      rows: [
        [
          "不存自己的数据",
          "Zeabur 开源版没有数据库，界面上的一切都从集群读取。你用 kubectl 改，界面跟着变。",
        ],
        [
          "不迁移你的服务",
          "把 Namespace 添加为项目，只是加一个标签。里面的 Deployment、Service 和数据都不动。",
        ],
        [
          "用登录者的权限",
          "每个请求都带着登录者自己的令牌，权限由你现有的 RBAC 决定。Zeabur 自己的 ServiceAccount 没有绑定任何角色。",
        ],
        ["随时可以卸载", "卸载 Zeabur 开源版，服务、数据和组件都留着。"],
      ],
    },
    team: {
      label: "给团队用",
      title: "邀请一个人，",
      accent: "只给一个项目。",
      body: "发一个设置链接，同事用通行密钥登录。提交前，界面列出要新增的账号和每个项目的权限，你确认后才应用。",
      alt: "检查邀请的窗口，列出新账号和项目权限",
    },
    attention: {
      label: "出问题时",
      title: "集群哪里不对，",
      accent: "列在同一个地方。",
      body: "Kubernetes 版本快要停止支持、服务器的内存或磁盘快满、节点未就绪，都列在集群概览的“需要处理”。",
      alt: "集群概览的“需要处理”",
    },
    needs: {
      title: "安装要求",
      items: [
        "Kubernetes 1.30 及以上，以及集群默认的 Ingress controller。80 和 443 端口要能从互联网访问。",
        "能用 HTTPS 打开的地址。没有域名时，可以用 sslip.io 的地址。",
        "登录靠 Zeabur Identity，kube-apiserver 要配置为信任它签发的令牌。Helm 命令会一起装好 Identity。",
      ],
      link: "安装到现有集群",
    },
  },
  en: {
    meta: {
      title: "Make your Kubernetes cluster easy to use: install one Helm chart",
      description:
        "Install one Helm chart and your cluster gets an interface like the old Zeabur. Nothing moves. Teammates sign in with a passkey and see only the projects you give them.",
    },
    label: "Use case · Make your cluster easy to use",
    title: "Your cluster works well.",
    accent: "Only you can use it.",
    lead: "Install one Helm chart and your cluster gets an interface like the old Zeabur. Nothing moves: your Namespaces show up on the projects page. Teammates sign in with a passkey and see only the projects you give them.",
    prompt: "",
    namespacesAlt: "The projects page, with the Namespaces that are not projects yet listed below",
    tools: {
      label: "Your tools stay",
      title: "Argo CD, Helm, kubectl:",
      accent: "keep using them.",
      rows: [
        [
          "No data of its own",
          "Zeabur OSS has no database. Everything on screen is read from the cluster, so a change you make with kubectl shows up right away.",
        ],
        [
          "Your services stay put",
          "Adding a Namespace as a project only adds a label. The Deployments, Services and data inside stay as they are.",
        ],
        [
          "The signed-in user's rights",
          "Each request carries the signed-in user's own token, so your RBAC decides what they can do. Zeabur's own ServiceAccount has no role bound.",
        ],
        ["Remove it any time", "Uninstall Zeabur OSS and your services, data and components stay."],
      ],
    },
    team: {
      label: "For your team",
      title: "Invite one person",
      accent: "to one project.",
      body: "Send a setup link, and your teammate signs in with a passkey. Before it is sent, the screen lists the account to add and its rights in each project, and nothing applies until you confirm.",
      alt: "The invite review lists the new account and its project rights",
    },
    attention: {
      label: "When something is wrong",
      title: "Cluster problems,",
      accent: "in one place.",
      body: "A Kubernetes version near end of support, a server running out of memory or disk, a node that is not ready: Needs attention on the cluster overview lists them all.",
      alt: "Needs attention on the cluster overview",
    },
    needs: {
      title: "Requirements",
      items: [
        "Kubernetes 1.30 or later with a default Ingress controller. Ports 80 and 443 must be reachable from the internet.",
        "An address that opens over HTTPS. Without a domain, an sslip.io address works.",
        "Sign-in goes through Zeabur Identity, so kube-apiserver must trust the tokens it issues. The Helm command installs Identity too.",
      ],
      link: "Install on an existing cluster",
    },
  },
}

const prompts: Record<SiteLocale, string[]> = {
  "zh-TW": [
    "照著 {doc}，把 Zeabur 開源版裝進我現在的 Kubernetes 叢集。",
    "不要動任何現有的 Namespace 和服務。每次改動叢集之前，先告訴我要做什麼，等我同意。",
  ],
  "zh-CN": [
    "按照 {doc}，把 Zeabur 开源版装进我现在的 Kubernetes 集群。",
    "不要动任何现有的 Namespace 和服务。每次改动集群之前，先告诉我要做什么，等我同意。",
  ],
  en: [
    "Follow {doc} to install Zeabur OSS into my current Kubernetes cluster.",
    "Do not touch any existing Namespace or service. Before each change to the cluster, tell me what you will do and wait for my approval.",
  ],
}
for (const locale of Object.keys(prompts) as SiteLocale[])
  existingClusterCopy[locale].prompt = prompt(locale, prompts[locale])
