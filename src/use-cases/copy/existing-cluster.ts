import type { SiteLocale } from "../../lib/urls.ts"
import { docsMarkdown, type PageBase } from "../page-copy.ts"

type Block = { label: string; title: string; accent: string; body: string; alt: string }

export type ExistingClusterCopy = PageBase & {
  prompt: string
  promptNote: string
  desktopLink: string
  namespacesAlt: string
  tools: {
    label: string
    title: string
    accent: string
    body: string
    zeabur: string
    cluster: [string, string]
  }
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
        "裝一個 Helm chart，叢集就有部署面板：從 Git 或範本部署、加網域、設環境變數。不搬任何東西，同事用通行密鑰登入，只看得到你給他的專案。",
    },
    title: "替自己的叢集加上面板，",
    accent: "同事也能自己部署。",
    lead: "裝一個 Helm chart，叢集就有部署面板：從 Git 或範本部署、加網域、設環境變數。不搬任何東西，原本的 Namespace 直接出現在專案頁。同事用通行密鑰登入，只看得到你給他的專案。",
    prompt: "",
    promptNote:
      "現有的叢集也可以用 Zeabur Desktop 打開。在自己的電腦選一個 kubeconfig context，叢集裡不用裝任何東西，EKS、GKE、AKS 都行。",
    desktopLink: "Zeabur Desktop",
    namespacesAlt: "專案頁：下方列出還不是專案的 Namespace",
    tools: {
      label: "不會換掉你的工具",
      title: "Argo CD、Helm、kubectl 都能繼續用。",
      accent: "",
      body: "面板上的內容都從叢集讀取，用 kubectl 或 Argo CD 改的，面板也看得到。同一個 Helm chart 裝的服務，依 app.kubernetes.io/part-of 標籤排在同一組。刪除服務時，用 kubectl 建立的物件也會列出來，由你決定要不要一起刪。移除 Zeabur 開源版，服務和資料都留在叢集裡。",
      zeabur: "Zeabur 開源版",
      cluster: ["你的叢集", "Kubernetes"],
    },
    team: {
      label: "給團隊用",
      title: "邀請同事，只給他需要的專案。",
      accent: "",
      body: "傳一個設定連結，同事用通行密鑰登入。送出前，畫面列出要新增的帳號和每個專案的權限，你確認了才套用。",
      alt: "檢查邀請的視窗，列出新帳號和專案權限",
    },
    attention: {
      label: "出事時",
      title: "磁碟快滿、版本快過期，都會先提醒你。",
      accent: "",
      body: "Kubernetes 版本快要停止支援、主機的記憶體或磁碟快滿、節點未就緒，都列在叢集概覽的「需要處理」。",
      alt: "叢集概覽的「需要處理」",
    },
    needs: {
      title: "安裝需求",
      items: [
        "Kubernetes 1.30 以上，以及叢集預設的 Ingress controller。80 和 443 埠要能從網際網路連進來。",
        "能用 HTTPS 開啟的網址。沒有網域時，可以用 sslip.io 的網址。",
        "登入靠 Zeabur Identity，kube-apiserver 要設定成信任它簽發的權杖。Helm 指令會一起裝好 Identity。",
        "在面板安裝元件：K3s、RKE2 要 1.33 以上，才能裝需要填設定的元件。EKS、GKE、AKS、KubeSolo 沒有 helm-controller，安裝 chart 時加上 --set helmController.enabled=true。",
      ],
      link: "安裝到現有叢集",
    },
  },
  "zh-CN": {
    meta: {
      title: "让现有的 Kubernetes 集群更好用：装一个 Helm chart",
      description:
        "装一个 Helm chart，集群就有部署面板：从 Git 或模板部署、绑定域名、设置环境变量。不迁移任何东西，同事用通行密钥登录，只看得到你给他的项目。",
    },
    title: "给现有集群加一个控制台，",
    accent: "同事也能自助部署。",
    lead: "装一个 Helm chart，集群就有部署面板：从 Git 或模板部署、绑定域名、设置环境变量。不迁移任何东西，原有的 Namespace 直接出现在项目页。同事用通行密钥登录，只看得到你给他的项目。",
    prompt: "",
    promptNote:
      "现有的集群也可以用 Zeabur Desktop 打开。在自己的电脑上选一个 kubeconfig context，集群里不用装任何东西，EKS、GKE、AKS 都可以。",
    desktopLink: "Zeabur Desktop",
    namespacesAlt: "项目页：下方列出还不是项目的 Namespace",
    tools: {
      label: "不会换掉你的工具",
      title: "Argo CD、Helm、kubectl 都能继续用。",
      accent: "",
      body: "面板上的内容都从集群读取，用 kubectl 或 Argo CD 改的，面板也能看到。同一个 Helm chart 装的服务，按 app.kubernetes.io/part-of 标签归在同一组。删除服务时，用 kubectl 创建的对象也会列出来，由你决定要不要一起删除。卸载 Zeabur 开源版，服务和数据都留在集群里。",
      zeabur: "Zeabur 开源版",
      cluster: ["你的集群", "Kubernetes"],
    },
    team: {
      label: "给团队用",
      title: "邀请同事，只给他需要的项目。",
      accent: "",
      body: "发一个设置链接，同事用通行密钥登录。提交前，界面列出要新增的账号和每个项目的权限，你确认后才应用。",
      alt: "检查邀请的窗口，列出新账号和项目权限",
    },
    attention: {
      label: "出问题时",
      title: "磁盘快满、版本快过期，都会先提醒你。",
      accent: "",
      body: "Kubernetes 版本快要停止支持、服务器的内存或磁盘快满、节点未就绪，都列在集群概览的“需要处理”。",
      alt: "集群概览的“需要处理”",
    },
    needs: {
      title: "安装要求",
      items: [
        "Kubernetes 1.30 及以上，以及集群默认的 Ingress controller。80 和 443 端口要能从互联网访问。",
        "能用 HTTPS 打开的地址。没有域名时，可以用 sslip.io 的地址。",
        "登录靠 Zeabur Identity，kube-apiserver 要配置为信任它签发的令牌。Helm 命令会一起装好 Identity。",
        "在面板安装组件：K3s、RKE2 要 1.33 及以上，才能装需要填写配置的组件。EKS、GKE、AKS、KubeSolo 没有 helm-controller，安装 chart 时加上 --set helmController.enabled=true。",
      ],
      link: "安装到现有集群",
    },
  },
  en: {
    meta: {
      title: "Make your Kubernetes cluster easy to use: install one Helm chart",
      description:
        "Install one Helm chart and your cluster gets a deployment panel: deploy from Git or a template, add domains, set environment variables. Nothing moves. Teammates sign in with a passkey and see only the projects you give them.",
    },
    title: "Put a dashboard on your cluster",
    accent: "so your team can deploy.",
    lead: "Install one Helm chart and your cluster gets a deployment panel: deploy from Git or a template, add domains, set environment variables. Nothing moves: your Namespaces show up on the projects page. Teammates sign in with a passkey and see only the projects you give them.",
    prompt: "",
    promptNote:
      "You can also open an existing cluster with Zeabur Desktop. Pick a kubeconfig context on your own computer, and nothing gets installed in the cluster. EKS, GKE and AKS work too.",
    desktopLink: "Zeabur Desktop",
    namespacesAlt: "The projects page: Namespaces that are not projects yet are listed below",
    tools: {
      label: "Your tools stay",
      title: "Keep using Argo CD, Helm, and kubectl.",
      accent: "",
      body: "The panel reads everything from the cluster, so changes made with kubectl or Argo CD show up there too. Services from one Helm chart are grouped by their app.kubernetes.io/part-of label. When you delete a service, objects made with kubectl are listed too, and you choose which ones go with it. Remove Zeabur OSS, and your services and data stay in the cluster.",
      zeabur: "Zeabur OSS",
      cluster: ["Your cluster", "Kubernetes"],
    },
    team: {
      label: "For your team",
      title: "Invite teammates to only the projects they need.",
      accent: "",
      body: "Send a setup link, and your teammate signs in with a passkey. Before it is sent, the screen lists the account to add and its rights in each project, and nothing applies until you confirm.",
      alt: "The invite review lists the new account and its project rights",
    },
    attention: {
      label: "When something is wrong",
      title: "Get a warning before a disk fills up or a version reaches end of life.",
      accent: "",
      body: "A Kubernetes version near end of support, a server running out of memory or disk, a node that is not ready: Needs attention on the cluster overview lists them all.",
      alt: "Needs attention on the cluster overview",
    },
    needs: {
      title: "Requirements",
      items: [
        "Kubernetes 1.30 or later with a default Ingress controller. Ports 80 and 443 must be reachable from the internet.",
        "An address that opens over HTTPS. Without a domain, an sslip.io address works.",
        "Sign-in goes through Zeabur Identity, so kube-apiserver must trust the tokens it issues. The Helm command installs Identity too.",
        "To install components from the panel: components that take settings need K3s or RKE2 1.33 or later. EKS, GKE, AKS and KubeSolo have no helm-controller, so install the chart with --set helmController.enabled=true.",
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
