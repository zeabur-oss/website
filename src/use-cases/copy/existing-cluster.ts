import type { SiteLocale } from "../../lib/urls.ts"
import { docsMarkdown, type PageBase } from "../page-copy.ts"

type Block = { title: string; body: string; alt: string }

export type ExistingClusterCopy = PageBase & {
  /** The Desktop screenshot beside the hero, and the line under its button. */
  desktop: { link: string; note: string; alt: string }
  tools: {
    title: string
    body: string
    zeabur: string
    cluster: [string, string]
  }
  review: Block
  problem: Block & { link: string }
  team: Block & { prompt: string; promptNote: string }
  attention: Block
  /** What stays in the cluster after Zeabur OSS is removed, and what goes. */
  leave: { title: string; stays: string; goes: string; stay: string[]; go: string[]; link: string }
  needs: { title: string; items: string[]; link: string }
}

const prompt = (locale: SiteLocale, lines: string[]) =>
  lines.join("\n").replace("{doc}", docsMarkdown(locale, "install/existing-cluster"))

export const existingClusterCopy: Record<SiteLocale, ExistingClusterCopy> = {
  "zh-TW": {
    meta: {
      title: "接上現有的 Kubernetes 叢集：Helm、Argo CD、kubectl 照樣用",
      description:
        "用 Zeabur Desktop 讀 kubeconfig，不用在叢集裡裝任何東西，就能看服務、查 Pod 起不來的原因、檢查每一行 YAML 變更。要給團隊用，再裝 Helm chart。",
    },
    title: "面板配合你的叢集，",
    accent: "原本的工具照樣用。",
    lead: "用 Zeabur Desktop 選一個 kubeconfig context，就能看服務、查問題、改設定，叢集裡不用裝任何東西。EKS、GKE、AKS 和自己架的叢集都能用。",
    desktop: {
      link: "下載 Zeabur Desktop",
      note: "支援 Apple 晶片的 Mac、x64 的 Windows 和 Linux。",
      alt: "Zeabur Desktop 列出 kubeconfig 裡的 context，選一個開啟",
    },
    tools: {
      title: "Helm、Argo CD、Flux 管的服務，還是歸它們管。",
      body: "面板直接讀寫 Kubernetes 物件，沒有自己的資料庫。用 kubectl 或 Git 改的設定，面板上馬上看得到。服務歸 Helm、Argo CD 或 Flux 管時，面板會標出來，也不讓你改到下次同步就被蓋掉的設定。",
      zeabur: "Zeabur 開源版",
      cluster: ["你的叢集", "Kubernetes"],
    },
    review: {
      title: "套用之前，先看會改哪幾行 YAML。",
      body: "每次寫入都先用伺服器端 dry-run 檢查，再列出會動到的物件和前後差異。檢查完之後，如果同事用 kubectl 改了同一個物件，面板會請你重新檢查，不會蓋掉同事的修改。",
      alt: "儲存 web 的變更：YAML 差異裡，NODE_ENV 從 production 改成 staging",
    },
    problem: {
      title: "Pod 起不來，不用從 controller 日誌找起。",
      body: "映像檔拉不下來、少了 Secret 的某個鍵、targetPort 對不上、沒有節點放得下，畫面都會寫出原因和怎麼處理。展開「依據」，看得到判斷用的欄位和值。",
      alt: "worker 反覆崩潰：畫面寫出原因、怎麼處理，也能複製診斷",
      link: "每項診斷讀了什麼",
    },
    team: {
      title: "要給團隊用，再裝 Helm chart。",
      body: "成員用自己的通行密鑰登入，權限就是 Kubernetes 的 RoleBinding。面板用每個人自己的身分讀寫叢集，chart 的 ServiceAccount 沒有綁任何叢集角色。",
      alt: "檢查邀請的視窗，列出要新增的 User、ClusterRoleBinding 和 RoleBinding",
      prompt: "",
      promptNote: "貼給 Claude Code 或 Codex，或照著下面的安裝需求自己裝。",
    },
    attention: {
      title: "磁碟快滿、版本快過期，都會先提醒你。",
      body: "叢集概覽會列出快要停止支援的 Kubernetes 版本、快滿的磁碟和未就緒的節點。專案頁另外列出少了就緒檢查、記憶體上限、備份或連線規則的服務。",
      alt: "叢集概覽的「需要處理」",
    },
    leave: {
      title: "不想用了，直接移除。",
      stays: "留在叢集裡",
      goes: "會一起移除",
      stay: [
        "Deployment、Service、Ingress 和磁碟區",
        "環境變數和 Secret",
        "cert-manager、Ingress controller 和資料庫 operator",
      ],
      go: ["Zeabur 開源版的面板", "Zeabur Identity 和成員的登入", "chart 提供的成員角色"],
      link: "移除步驟",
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
      title: "接入现有的 Kubernetes 集群：Helm、Argo CD、kubectl 照样用",
      description:
        "用 Zeabur Desktop 读取 kubeconfig，不用在集群里装任何东西，就能看服务、查 Pod 起不来的原因、检查每一行 YAML 变更。要给团队用，再装 Helm chart。",
    },
    title: "面板配合你的集群，",
    accent: "原来的工具照样用。",
    lead: "用 Zeabur Desktop 选一个 kubeconfig context，就能看服务、查问题、改配置，集群里不用装任何东西。EKS、GKE、AKS 和自建集群都能用。",
    desktop: {
      link: "下载 Zeabur Desktop",
      note: "支持 Apple 芯片的 Mac、x64 的 Windows 和 Linux。",
      alt: "Zeabur Desktop 列出 kubeconfig 里的 context，选一个打开",
    },
    tools: {
      title: "Helm、Argo CD、Flux 管的服务，还是归它们管。",
      body: "面板直接读写 Kubernetes 对象，没有自己的数据库。用 kubectl 或 Git 改的配置，面板上马上看得到。服务归 Helm、Argo CD 或 Flux 管时，面板会标出来，也不让你改到下次同步就被覆盖的配置。",
      zeabur: "Zeabur 开源版",
      cluster: ["你的集群", "Kubernetes"],
    },
    review: {
      title: "应用之前，先看会改哪几行 YAML。",
      body: "每次写入都先用服务端 dry-run 检查，再列出会动到的对象和前后差异。检查完之后，如果同事用 kubectl 改了同一个对象，面板会请你重新检查，不会覆盖同事的修改。",
      alt: "保存 web 的变更：YAML 差异里，NODE_ENV 从 production 改成 staging",
    },
    problem: {
      title: "Pod 起不来，不用从 controller 日志找起。",
      body: "镜像拉不下来、少了 Secret 的某个键、targetPort 对不上、没有节点放得下，界面都会写出原因和处理办法。展开“依据”，看得到判断用的字段和值。",
      alt: "worker 反复崩溃：界面写出原因、处理办法，也能复制诊断",
      link: "每项诊断读了什么",
    },
    team: {
      title: "要给团队用，再装 Helm chart。",
      body: "成员用自己的通行密钥登录，权限就是 Kubernetes 的 RoleBinding。面板用每个人自己的身份读写集群，chart 的 ServiceAccount 没有绑定任何集群角色。",
      alt: "检查邀请的窗口，列出要新增的 User、ClusterRoleBinding 和 RoleBinding",
      prompt: "",
      promptNote: "发给 Claude Code 或 Codex，或按下面的安装要求自己装。",
    },
    attention: {
      title: "磁盘快满、版本快过期，都会先提醒你。",
      body: "集群概览会列出快要停止支持的 Kubernetes 版本、快满的磁盘和未就绪的节点。项目页另外列出少了就绪检查、内存上限、备份或连接规则的服务。",
      alt: "集群概览的“需要处理”",
    },
    leave: {
      title: "不想用了，直接卸载。",
      stays: "留在集群里",
      goes: "会一起移除",
      stay: [
        "Deployment、Service、Ingress 和存储卷",
        "环境变量和 Secret",
        "cert-manager、Ingress controller 和数据库 operator",
      ],
      go: ["Zeabur 开源版的面板", "Zeabur Identity 和成员的登录", "chart 提供的成员角色"],
      link: "卸载步骤",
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
      title: "Open your existing Kubernetes cluster and keep Helm, Argo CD, and kubectl",
      description:
        "Zeabur Desktop reads your kubeconfig and installs nothing in the cluster. See your services, find out why a Pod won't start, and review every YAML change. Install the Helm chart when your team needs it.",
    },
    title: "A dashboard that fits your cluster",
    accent: "and the tools you already use.",
    lead: "Pick a kubeconfig context in Zeabur Desktop to see services, debug problems and change settings. Nothing gets installed in the cluster. It works with EKS, GKE, AKS, and clusters you run yourself.",
    desktop: {
      link: "Get Zeabur Desktop",
      note: "For Macs with Apple silicon, Windows on x64, and Linux.",
      alt: "Zeabur Desktop lists the contexts in your kubeconfig files, ready to open",
    },
    tools: {
      title: "Helm, Argo CD, and Flux stay in charge of what they deploy.",
      body: "The dashboard reads and writes Kubernetes objects directly and has no database of its own. Changes made with kubectl or Git show up right away. When Helm, Argo CD, or Flux manages a service, the dashboard says so and blocks edits that the next sync would overwrite.",
      zeabur: "Zeabur OSS",
      cluster: ["Your cluster", "Kubernetes"],
    },
    review: {
      title: "See which lines of YAML change before you apply.",
      body: "Every write goes through a server-side dry run, then you see the objects it touches and the diff. If a teammate edits the same object with kubectl after your review, the dashboard asks you to review again instead of overwriting their change.",
      alt: "Saving changes to web: the YAML diff changes NODE_ENV from production to staging",
    },
    problem: {
      title: "Find out why a Pod won't start without reading controller logs.",
      body: "An image that won't pull, a missing key in a Secret, a targetPort that doesn't match, no node with enough room: the page states the cause and what to do. Expand the evidence to see the fields and values it used.",
      alt: "worker keeps crashing: the page states the cause, what to do, and offers to copy the diagnosis",
      link: "What each check reads",
    },
    team: {
      title: "Install the Helm chart when your team needs it.",
      body: "Members sign in with their own passkeys, and their permissions are Kubernetes RoleBindings. The dashboard reads and writes the cluster as the person who is signed in. The chart's ServiceAccount isn't bound to any cluster role.",
      alt: "The invite review lists the User, ClusterRoleBinding and RoleBinding to add",
      prompt: "",
      promptNote:
        "Paste this into Claude Code or Codex, or install it yourself with the requirements below.",
    },
    attention: {
      title: "Get a warning before a disk fills up or a version reaches end of life.",
      body: "The cluster overview lists Kubernetes versions near end of support, disks filling up and nodes that aren't ready. Project pages list services without readiness checks, memory limits, backups or connection rules.",
      alt: "Needs attention on the cluster overview",
    },
    leave: {
      title: "Remove it whenever you like.",
      stays: "Stays in the cluster",
      goes: "Goes away",
      stay: [
        "Deployments, Services, Ingresses and volumes",
        "Environment variables and Secrets",
        "cert-manager, the Ingress controller and database operators",
      ],
      go: [
        "The Zeabur OSS dashboard",
        "Zeabur Identity and member sign-in",
        "The member roles from the chart",
      ],
      link: "How to remove it",
    },
    needs: {
      title: "Requirements",
      items: [
        "Kubernetes 1.30 or later with a default Ingress controller. Ports 80 and 443 must be reachable from the internet.",
        "An address that opens over HTTPS. Without a domain, an sslip.io address works.",
        "Sign-in goes through Zeabur Identity, so kube-apiserver must trust the tokens it issues. The Helm command installs Identity too.",
        "To install components from the dashboard: components with settings need K3s or RKE2 1.33 or later. EKS, GKE, AKS, and KubeSolo have no helm-controller, so install the chart with --set helmController.enabled=true.",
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
  existingClusterCopy[locale].team.prompt = prompt(locale, prompts[locale])
