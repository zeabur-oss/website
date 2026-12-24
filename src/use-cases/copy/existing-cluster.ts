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
    title: "幫現有叢集加上面板，",
    accent: "原本的工具照樣用",
    lead: "用 Zeabur Desktop 選一個 kubeconfig context，就能看服務、查問題和改設定，叢集裡什麼都不用裝，EKS、GKE、AKS 和自架叢集都適用。",
    desktop: {
      link: "下載 Zeabur Desktop",
      note: "支援 Apple 晶片的 Mac、x64 的 Windows 和 Linux。",
      alt: "Zeabur Desktop 列出 kubeconfig 裡的 context，選一個開啟",
    },
    tools: {
      title: "Helm、Argo CD 和 Flux 管的服務，還是歸它們管",
      body: "用 kubectl 或 Git 改的設定在面板上馬上看得到，因為面板沒有自己的資料庫，直接讀寫 Kubernetes 物件。遇到 Helm、Argo CD 或 Flux 管理的服務，面板會標出來，也不讓你改到下次同步就會被蓋掉的設定。",
      zeabur: "Zeabur 開源版",
      cluster: ["你的叢集", "Kubernetes"],
    },
    review: {
      title: "套用之前，先看會改哪幾行 YAML",
      body: "每次寫入都會先用伺服器端 dry-run 檢查，再列出會動到的物件和前後差異。檢查完之後如果同事用 kubectl 改了同一個物件，面板會請你重新檢查，不會蓋掉同事的修改。",
      alt: "儲存 web 的變更：YAML 差異裡，NODE_ENV 從 production 改成 staging",
    },
    problem: {
      title: "Pod 起不來，不用從 controller 日誌找起",
      body: "碰到映像檔拉不下來、Secret 缺了某個鍵、targetPort 對不上或沒有節點放得下，畫面都會寫出原因和處理方式，展開「依據」還看得到判斷用的欄位和值。",
      alt: "worker 反覆崩潰：畫面寫出原因、怎麼處理，也能複製診斷",
      link: "看每項診斷的判斷依據",
    },
    team: {
      title: "要給團隊用，再裝 Helm chart",
      body: "成員用自己的通行密鑰登入，權限就是 Kubernetes 的 RoleBinding。面板用每個人自己的身分讀寫叢集，chart 的 ServiceAccount 沒有綁任何叢集角色。",
      alt: "檢查邀請的視窗，列出要新增的 User、ClusterRoleBinding 和 RoleBinding",
      prompt: "",
      promptNote: "貼給 Claude Code 或 Codex，或照著下面的安裝需求自己裝。",
    },
    attention: {
      title: "磁碟快滿、版本快過期，都會先提醒你",
      body: "叢集概覽會列出快要停止支援的 Kubernetes 版本、快滿的磁碟和未就緒節點，專案頁也會標出缺少就緒檢查、記憶體上限、備份或連線規則的服務。",
      alt: "叢集概覽的「需要處理」",
    },
    leave: {
      title: "不想用了可以直接移除",
      stays: "留在叢集裡",
      goes: "會一起移除",
      stay: [
        "Deployment、Service、Ingress 和磁碟區",
        "環境變數和 Secret",
        "cert-manager、Ingress controller 和資料庫 operator",
      ],
      go: ["Zeabur 開源版的面板", "Zeabur Identity 和成員登入功能", "chart 提供的成員角色"],
      link: "移除步驟",
    },
    needs: {
      title: "安裝 Helm chart 的前置需求",
      items: [
        "Kubernetes 1.30 以上，叢集要有預設的 Ingress controller，而且 80 和 443 埠能從網際網路連進來。",
        "一個能用 HTTPS 開啟的網址，沒有網域時可以先用 sslip.io。",
        "登入靠 Zeabur Identity（安裝 chart 時會一併裝好），kube-apiserver 要設定成信任它簽發的權杖。",
        "如果要在面板安裝需要填設定的元件，K3s 和 RKE2 需要 1.33 以上；EKS、GKE、AKS、KubeSolo 沒有 helm-controller，安裝 chart 時要加上 --set helmController.enabled=true。",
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
    title: "给现有集群加上面板，",
    accent: "原来的工具照样用",
    lead: "用 Zeabur Desktop 选一个 kubeconfig context，就能看服务、排查问题和改配置，集群里什么都不用装，EKS、GKE、AKS 和自建集群都适用。",
    desktop: {
      link: "下载 Zeabur Desktop",
      note: "支持 Apple 芯片的 Mac、x64 的 Windows 和 Linux。",
      alt: "Zeabur Desktop 列出 kubeconfig 里的 context，选一个打开",
    },
    tools: {
      title: "Helm、Argo CD 和 Flux 管的服务，还是归它们管",
      body: "用 kubectl 或 Git 改的配置在面板上马上就能看到，因为面板没有自己的数据库，直接读写 Kubernetes 对象。遇到 Helm、Argo CD 或 Flux 管理的服务，面板会标出来，也不会让你修改下次同步就会被覆盖的配置。",
      zeabur: "Zeabur 开源版",
      cluster: ["你的集群", "Kubernetes"],
    },
    review: {
      title: "应用之前，先看会改哪几行 YAML",
      body: "每次写入都会先用服务端 dry-run 检查，再列出涉及的对象和前后差异。检查完之后如果同事用 kubectl 改了同一个对象，面板会请你重新检查，不会覆盖同事的修改。",
      alt: "保存 web 的变更：YAML 差异里，NODE_ENV 从 production 改成 staging",
    },
    problem: {
      title: "Pod 起不来，不用从 controller 日志找起",
      body: "碰到镜像拉不下来、Secret 缺了某个键、targetPort 对不上或没有节点放得下，界面都会提示原因和处理办法，展开“依据”还能看到判断所用的字段和值。",
      alt: "worker 反复崩溃：界面提示原因和处理办法，也能复制诊断",
      link: "查看各项诊断的判断依据",
    },
    team: {
      title: "要给团队用，再装 Helm chart",
      body: "成员用自己的通行密钥登录，权限就是 Kubernetes 的 RoleBinding。面板用每个人自己的身份读写集群，chart 的 ServiceAccount 没有绑定任何集群角色。",
      alt: "检查邀请的窗口，列出要新增的 User、ClusterRoleBinding 和 RoleBinding",
      prompt: "",
      promptNote: "发给 Claude Code 或 Codex，或按下面的安装要求自己装。",
    },
    attention: {
      title: "磁盘快满、版本快过期，都会先提醒你",
      body: "集群概览会列出快要停止支持的 Kubernetes 版本、快满的磁盘和未就绪的节点，项目页也会标出缺少就绪检查、内存上限、备份或连接规则的服务。",
      alt: "集群概览的“需要处理”",
    },
    leave: {
      title: "不想用了可以直接卸载",
      stays: "留在集群里",
      goes: "会一起移除",
      stay: [
        "Deployment、Service、Ingress 和存储卷",
        "环境变量和 Secret",
        "cert-manager、Ingress controller 和数据库 operator",
      ],
      go: ["Zeabur 开源版的面板", "Zeabur Identity 和成员登录功能", "chart 提供的成员角色"],
      link: "卸载步骤",
    },
    needs: {
      title: "安装 Helm chart 的前提条件",
      items: [
        "Kubernetes 1.30 及以上，集群要有默认的 Ingress controller，而且 80 和 443 端口能从互联网访问。",
        "一个能用 HTTPS 打开的地址，没有域名时可以先用 sslip.io。",
        "登录靠 Zeabur Identity（安装 Helm chart 时会一起装好），kube-apiserver 要配置成信任它签发的令牌。",
        "如果要在面板安装需要填写配置的组件，K3s 和 RKE2 需要 1.33 及以上；EKS、GKE、AKS、KubeSolo 没有 helm-controller，安装 chart 时要加上 --set helmController.enabled=true。",
      ],
      link: "安装到现有集群",
    },
  },
  en: {
    meta: {
      title: "Connect your existing Kubernetes cluster and keep Helm, Argo CD, and kubectl",
      description:
        "Open your kubeconfig in Zeabur Desktop with nothing installed in the cluster. Inspect services, see why a Pod won't start, review YAML diffs, and install the Helm chart when your team needs it.",
    },
    title: "A dashboard for your cluster",
    accent: "without replacing your tools",
    lead: "View services, debug problems, and change settings from your kubeconfig in Zeabur Desktop, with nothing installed in the cluster. Works with EKS, GKE, AKS, and self-hosted clusters.",
    desktop: {
      link: "Get Zeabur Desktop",
      note: "macOS (Apple silicon), Windows (x64), and Linux.",
      alt: "Zeabur Desktop lists the contexts in your kubeconfig files, ready to open",
    },
    tools: {
      title: "Helm, Argo CD, and Flux stay in charge",
      body: "Changes from kubectl and Git show up immediately because Zeabur OSS reads and writes Kubernetes objects directly, with no separate database. For services managed by Helm, Argo CD, or Flux, it labels the owner and blocks edits the next sync would overwrite.",
      zeabur: "Zeabur OSS",
      cluster: ["Your cluster", "Kubernetes"],
    },
    review: {
      title: "Review the YAML diff before applying",
      body: "Every write runs a server-side dry run and shows the affected objects and diff. If a teammate edits the same object with kubectl after your review, the dashboard prompts you to review again instead of overwriting their change.",
      alt: "Saving changes to web: the YAML diff changes NODE_ENV from production to staging",
    },
    problem: {
      title: "See why a Pod won't start",
      body: "Skip controller logs for image pull errors, missing Secret keys, mismatched targetPorts, or insufficient node capacity. Each diagnosis states the cause, suggests the fix, and expands to show the fields and values it read.",
      alt: "worker keeps crashing: the page states the cause and next step, and offers to copy the diagnosis",
      link: "See what each check reads",
    },
    team: {
      title: "Add the Helm chart for team access",
      body: "Members sign in with passkeys, backed by Kubernetes RoleBindings. Every request runs as the signed-in user, and the chart's ServiceAccount isn't bound to any cluster role.",
      alt: "The invite review lists the User, ClusterRoleBinding and RoleBinding to add",
      prompt: "",
      promptNote:
        "Paste into Claude Code or Codex, or install manually with the requirements below.",
    },
    attention: {
      title: "Catch full disks and expiring versions early",
      body: "Cluster overview flags Kubernetes versions near end of support, filling disks, and nodes that aren't ready. Project pages flag services missing readiness checks, memory limits, backups, or connection rules.",
      alt: "Needs attention on the cluster overview",
    },
    leave: {
      title: "Remove it anytime",
      stays: "Stays in the cluster",
      goes: "Removed from the cluster",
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
      link: "Read the removal guide",
    },
    needs: {
      title: "Requirements",
      items: [
        "Kubernetes 1.30 or later with a default Ingress controller. Ports 80 and 443 must be reachable from the internet.",
        "An HTTPS-reachable address. Without a domain, an sslip.io address works.",
        "kube-apiserver must trust tokens from Zeabur Identity, which the Helm command also installs.",
        "Installing and configuring components from the dashboard requires K3s or RKE2 1.33 or later. On EKS, GKE, AKS, and KubeSolo (which lack helm-controller), install the chart with --set helmController.enabled=true.",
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
