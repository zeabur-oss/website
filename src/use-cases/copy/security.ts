import type { SiteLocale } from "../../lib/urls.ts"
import { docsMarkdown, type PageBase } from "../page-copy.ts"

type Stat = { value: string; text: string; source: string; href: string }
type Step = { title: string; them: string; us: string }

export type SecurityCopy = PageBase & {
  stats: Stat[]
  attack: {
    label: string
    title: string
    accent: string
    body: string
    them: string
    us: string
    themMark: string
    usMarks: [string, string]
    steps: Step[]
    themVerdict: string
    usVerdict: string
    issue: string
  }
  table: {
    label: string
    title: string
    accent: string
    head: [string, string, string]
    rows: [string, string, string][]
    note: string
  }
  check: { label: string; title: string; accent: string; body: string; prompt: string }
  tips: { label: string; title: string; accent: string; items: [string, string][]; more: string }
}

const microsoft =
  "https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/"
const crowdstrike =
  "https://www.crowdstrike.com/en-us/blog/vapor-panda-uses-artex-to-scale-global-campaign/"
export const dokployIssue = "https://github.com/Dokploy/dokploy/issues/5156"

export const securityCopy: Record<SiteLocale, SecurityCopy> = {
  "zh-TW": {
    meta: {
      title: "擋下 AI 攻擊工具：Zeabur 開源版的預設安全設定",
      description:
        "ARTEX 這類工具把找目標、試漏洞、猜密碼自動化。Zeabur 開源版的預設設定先擋下其中幾招，其餘用可選元件和你的設定補上。",
    },
    label: "使用情境 · 擋下 AI 攻擊工具",
    title: "AI 攻擊工具，",
    accent: "一分鐘試 2,900 次密碼。",
    lead: "ARTEX 這類工具把找目標、試漏洞、猜密碼全部自動化。它沒有發明新招，只是讓老招跑得更快、更多。所以重點是：讓那些老招在你的主機上沒用。",
    stats: [
      {
        value: "2,900",
        text: "Storm-0940 用 ARTEX 時，每分鐘登入失敗次數的高峰。",
        source: "Microsoft · 2026-11-25",
        href: microsoft,
      },
      {
        value: "< 3 小時",
        text: "從鎖定目標到拿到特權存取。",
        source: "Microsoft · 2026-11-25",
        href: microsoft,
      },
      {
        value: "200+",
        text: "一個團體用它在 11 天內鎖定的組織數，橫跨 14 國。",
        source: "CrowdStrike · 2026-10-29",
        href: crowdstrike,
      },
    ],
    attack: {
      label: "真實案例 · 2026 年",
      title: "剛裝好的面板，",
      accent: "被搶先註冊。",
      body: "有一隻自動化程式專門找剛裝好的 Dokploy：趁擁有者還沒註冊，搶先註冊，接著拿下整台主機挖礦。使用者在 GitHub 回報了這件事，議題到現在還開著。",
      them: "在 Dokploy 上",
      us: "在 Zeabur 開源版上",
      themMark: "得手",
      usMarks: ["擋下", "不會走到這步"],
      steps: [
        {
          title: "剛裝好，搶先註冊",
          them: "機器人連上剛裝好的面板，把自己註冊成擁有者。",
          us: "沒有開放註冊。第一個管理員要用安裝時交給你的連結建立，而且只能用通行密鑰。",
        },
        {
          title: "部署特權容器",
          them: "用擁有者身分部署特權容器，把主機的根目錄掛進去。",
          us: "專案預設套用 Pod Security baseline，不能跑特權容器，也碰不到主機。",
        },
        {
          title: "塞進 root 的 SSH 金鑰",
          them: "透過掛進來的根目錄，把自己的金鑰寫進 root，再用 SSH 登入主機。",
          us: "上一步已經被擋，碰不到主機的檔案。",
        },
        {
          title: "挖礦，掃描下一台",
          them: "跑挖礦程式，同時掃描網路上其他剛裝好的面板。",
          us: "裝了 Falco，可疑的程式一跑就通知你。這是可選元件，預設沒有裝。",
        },
      ],
      themVerdict: "從裝好到整台主機被拿走，不需要任何漏洞編號。",
      usVerdict: "第一步就進不來。就算有人拿到一般帳號，第 2、3 步也會被擋下。",
      issue: "Dokploy #5156",
    },
    table: {
      label: "逐項對照",
      title: "ARTEX 會用的招，",
      accent: "在這裡卡在哪。",
      head: ["攻擊", "Zeabur 開源版", "狀態"],
      rows: [
        [
          "猜密碼、撞密碼",
          "管理員只能用通行密鑰登入，沒有密碼可以猜。管理員的存取權杖 5 分鐘就過期。",
          "預設",
        ],
        [
          "攻破面板，拿它的權限",
          "每個請求都帶你自己的權杖，由 Kubernetes 決定你能做什麼。Zeabur 的 ServiceAccount 沒有綁任何角色，面板被攻破，也拿不到你沒有的權限。",
          "設計如此",
        ],
        [
          "從容器碰主機",
          "專案預設套用 Pod Security baseline：不能跑特權容器，也碰不到主機。",
          "預設",
        ],
        ["拿下一個服務後到處跑", "每個專案有網路政策；預設的 ServiceAccount 不掛權杖。", "預設"],
        [
          "偷看設定裡的密鑰",
          "Zeatend 裝的 K3s 和 RKE2 會加密存放 Secret，讀取寫進稽核紀錄，最長保留 30 天。",
          "預設",
        ],
        ["大量掃描、暴力請求", "CrowdSec 把惡意 IP 擋在外面。", "可選元件"],
        [
          "入侵後挖礦、跑可疑程式",
          "Falco 監看容器和主機上執行的程式，有異常就通知你。",
          "可選元件",
        ],
        ["映像檔裡的已知漏洞", "Trivy Operator 掃描叢集裡的映像檔，列出有漏洞的套件。", "可選元件"],
        [
          "管理介面放在網路上",
          "照文件把面板放到 Tailscale 或 Cloudflare Zero Trust 後面，6443 只開給節點和管理員。",
          "要自己設定",
        ],
      ],
      note: "用 KubeSolo 時，沒有稽核紀錄、Secret 加密和專案之間的網路政策。可選元件在「叢集 → 元件」安裝。",
    },
    check: {
      label: "用 AI 工具做檢查",
      title: "叫你的 AI",
      accent: "先巡一遍。",
      body: "攻擊者用 AI 找破綻，你也可以。把這段貼給 Claude Code 或 Codex，它會照安全文件檢查叢集，只列出問題，不做任何修改。",
      prompt:
        "讀 {doc}，檢查我的 Zeabur 開源版叢集：\n面板和 6443 有沒有對整個網路開放、CrowdSec 和 Falco 裝了沒、有沒有專案在跑特權容器。\n列出要改的地方和原因，先不要改。",
    },
    tips: {
      label: "安全小技巧",
      title: "裝好之後，",
      accent: "再做這五件事。",
      items: [
        ["平常用一般帳號", "管理員帳號有整個叢集的權限。日常部署改用只有專案權限的一般帳號。"],
        [
          "面板不要直接對外",
          "照文件把面板放到 Tailscale 或 Cloudflare Zero Trust 後面，6443 只開給節點和管理員。",
        ],
        ["裝上 CrowdSec、Falco、Trivy", "這三個預設沒有裝，在「叢集 → 元件」安裝。"],
        [
          "應用程式的漏洞照樣要修",
          "你部署的程式被攻破時，Pod Security 和網路政策限制它能碰到的範圍；裝了 Falco 會馬上收到通知。",
        ],
        [
          "多人共用，不要用 KubeSolo",
          "KubeSolo 的專案之間網路不隔離，也沒有稽核紀錄和 Secret 加密。",
        ],
      ],
      more: "完整的安全說明",
    },
  },
  "zh-CN": {
    meta: {
      title: "挡住 AI 攻击工具：Zeabur 开源版的默认安全设置",
      description:
        "ARTEX 这类工具把找目标、试漏洞、猜密码自动化。Zeabur 开源版的默认设置先挡住其中几招，其余用可选组件和你的设置补上。",
    },
    label: "使用场景 · 挡住 AI 攻击工具",
    title: "AI 攻击工具，",
    accent: "一分钟试 2,900 次密码。",
    lead: "ARTEX 这类工具把找目标、试漏洞、猜密码全部自动化。它没有发明新招，只是让老招跑得更快、更多。所以关键是：让这些老招在你的服务器上没用。",
    stats: [
      {
        value: "2,900",
        text: "Storm-0940 使用 ARTEX 时，每分钟登录失败次数的峰值。",
        source: "Microsoft · 2026-11-25",
        href: microsoft,
      },
      {
        value: "< 3 小时",
        text: "从锁定目标到拿到特权访问。",
        source: "Microsoft · 2026-11-25",
        href: microsoft,
      },
      {
        value: "200+",
        text: "一个团伙用它在 11 天内锁定的组织数，横跨 14 个国家。",
        source: "CrowdStrike · 2026-10-29",
        href: crowdstrike,
      },
    ],
    attack: {
      label: "真实案例 · 2026 年",
      title: "刚装好的面板，",
      accent: "被抢先注册。",
      body: "有一个自动化程序专门找刚装好的 Dokploy：趁所有者还没注册，抢先注册，接着拿下整台服务器挖矿。用户在 GitHub 报告了这件事，议题至今还开着。",
      them: "在 Dokploy 上",
      us: "在 Zeabur 开源版上",
      themMark: "得手",
      usMarks: ["挡住", "不会走到这一步"],
      steps: [
        {
          title: "刚装好，抢先注册",
          them: "机器人连上刚装好的面板，把自己注册成所有者。",
          us: "没有开放注册。第一个管理员要用安装时交给你的链接创建，而且只能用通行密钥。",
        },
        {
          title: "部署特权容器",
          them: "以所有者身份部署特权容器，把服务器的根目录挂载进去。",
          us: "项目默认应用 Pod Security baseline，不能运行特权容器，也碰不到宿主机。",
        },
        {
          title: "写入 root 的 SSH 密钥",
          them: "通过挂载的根目录，把自己的密钥写进 root，再用 SSH 登录服务器。",
          us: "上一步已经被挡住，碰不到服务器的文件。",
        },
        {
          title: "挖矿，扫描下一台",
          them: "运行挖矿程序，同时扫描网络上其他刚装好的面板。",
          us: "装了 Falco，可疑程序一运行就通知你。这是可选组件，默认没有装。",
        },
      ],
      themVerdict: "从装好到整台服务器被拿走，不需要任何漏洞编号。",
      usVerdict: "第一步就进不来。就算有人拿到普通账号，第 2、3 步也会被挡住。",
      issue: "Dokploy #5156",
    },
    table: {
      label: "逐项对照",
      title: "ARTEX 会用的招，",
      accent: "在这里卡在哪。",
      head: ["攻击", "Zeabur 开源版", "状态"],
      rows: [
        [
          "猜密码、撞库",
          "管理员只能用通行密钥登录，没有密码可猜。管理员的访问令牌 5 分钟就过期。",
          "默认",
        ],
        [
          "攻破面板，拿它的权限",
          "每个请求都带着你自己的令牌，由 Kubernetes 决定你能做什么。Zeabur 的 ServiceAccount 没有绑定任何角色，面板被攻破，也拿不到你没有的权限。",
          "设计如此",
        ],
        [
          "从容器碰宿主机",
          "项目默认应用 Pod Security baseline：不能运行特权容器，也碰不到宿主机。",
          "默认",
        ],
        [
          "拿下一个服务后横向移动",
          "每个项目有网络策略；默认的 ServiceAccount 不挂载令牌。",
          "默认",
        ],
        [
          "偷看配置里的密钥",
          "Zeatend 安装的 K3s 和 RKE2 会加密存储 Secret，读取写进审计日志，最长保留 30 天。",
          "默认",
        ],
        ["大量扫描、暴力请求", "CrowdSec 把恶意 IP 挡在外面。", "可选组件"],
        [
          "入侵后挖矿、运行可疑程序",
          "Falco 监控容器和宿主机上运行的程序，有异常就通知你。",
          "可选组件",
        ],
        ["镜像里的已知漏洞", "Trivy Operator 扫描集群里的镜像，列出有漏洞的软件包。", "可选组件"],
        [
          "管理界面暴露在网上",
          "按文档把面板放到 Tailscale 或 Cloudflare Zero Trust 后面，6443 只开放给节点和管理员。",
          "需自己设置",
        ],
      ],
      note: "使用 KubeSolo 时，没有审计日志、Secret 加密和项目之间的网络策略。可选组件在“集群 → 组件”安装。",
    },
    check: {
      label: "用 AI 工具做检查",
      title: "让你的 AI",
      accent: "先巡检一遍。",
      body: "攻击者用 AI 找漏洞，你也可以。把这段粘贴给 Claude Code 或 Codex，它会按安全文档检查集群，只列出问题，不做任何修改。",
      prompt:
        "读 {doc}，检查我的 Zeabur 开源版集群：\n面板和 6443 有没有对整个网络开放、CrowdSec 和 Falco 装了没有、有没有项目在运行特权容器。\n列出要改的地方和原因，先不要改。",
    },
    tips: {
      label: "安全小技巧",
      title: "装好之后，",
      accent: "再做这五件事。",
      items: [
        ["平时用普通账号", "管理员账号有整个集群的权限。日常部署改用只有项目权限的普通账号。"],
        [
          "面板不要直接对外",
          "按文档把面板放到 Tailscale 或 Cloudflare Zero Trust 后面，6443 只开放给节点和管理员。",
        ],
        ["装上 CrowdSec、Falco、Trivy", "这三个默认没有装，在“集群 → 组件”安装。"],
        [
          "应用的漏洞照样要修",
          "你部署的程序被攻破时，Pod Security 和网络策略限制它能碰到的范围；装了 Falco 会马上收到通知。",
        ],
        [
          "多人共用，不要用 KubeSolo",
          "KubeSolo 的项目之间网络不隔离，也没有审计日志和 Secret 加密。",
        ],
      ],
      more: "完整的安全说明",
    },
  },
  en: {
    meta: {
      title: "Stop AI attack tools: the default security settings of Zeabur OSS",
      description:
        "Tools like ARTEX automate finding targets, trying exploits and guessing passwords. Zeabur OSS stops several of those tricks by default; optional components and your own settings cover the rest.",
    },
    label: "Use case · Stop AI attack tools",
    title: "AI attack tools",
    accent: "try 2,900 passwords a minute.",
    lead: "Tools like ARTEX automate finding targets, trying exploits and guessing passwords. They invent no new tricks; they run the old ones faster and more often. So the point is to make those old tricks useless on your servers.",
    stats: [
      {
        value: "2,900",
        text: "Peak failed sign-ins per minute when Storm-0940 used ARTEX.",
        source: "Microsoft · 2026-11-25",
        href: microsoft,
      },
      {
        value: "< 3 hours",
        text: "From first targeting to privileged access.",
        source: "Microsoft · 2026-11-25",
        href: microsoft,
      },
      {
        value: "200+",
        text: "Organisations one group targeted with it in 11 days, across 14 countries.",
        source: "CrowdStrike · 2026-10-29",
        href: crowdstrike,
      },
    ],
    attack: {
      label: "A real case · 2026",
      title: "A fresh panel,",
      accent: "registered by someone else first.",
      body: "An automated program looks for freshly installed Dokploy panels, registers as the owner before the real one does, then takes the whole server to mine crypto. Users reported it on GitHub, and the issue is still open.",
      them: "On Dokploy",
      us: "On Zeabur OSS",
      themMark: "Done",
      usMarks: ["Stopped", "Never gets here"],
      steps: [
        {
          title: "Register first on a fresh install",
          them: "A bot reaches the freshly installed panel and registers itself as the owner.",
          us: "There is no open sign-up. The first admin is created from the link the install gives you, with a passkey only.",
        },
        {
          title: "Deploy a privileged container",
          them: "As the owner, it deploys a privileged container with the host's root directory mounted.",
          us: "Projects get Pod Security baseline by default: no privileged containers and no access to the host.",
        },
        {
          title: "Add an SSH key for root",
          them: "Through the mounted root directory, it adds its key for root and signs in over SSH.",
          us: "The previous step was stopped, so it cannot reach the host's files.",
        },
        {
          title: "Mine crypto, scan for the next host",
          them: "It runs a miner and scans the network for other fresh panels.",
          us: "With Falco installed, you are notified as soon as a suspicious program runs. Falco is optional and not installed by default.",
        },
      ],
      themVerdict: "From install to losing the whole server, without a single CVE.",
      usVerdict:
        "It cannot get past step 1. Even someone with a regular account is stopped at steps 2 and 3.",
      issue: "Dokploy #5156",
    },
    table: {
      label: "Trick by trick",
      title: "What ARTEX tries,",
      accent: "and where it stops here.",
      head: ["Attack", "Zeabur OSS", "Status"],
      rows: [
        [
          "Guessing and stuffing passwords",
          "Admins sign in with passkeys only, so there is no password to guess. An admin's access token expires after 5 minutes.",
          "Default",
        ],
        [
          "Breaking into the panel for its rights",
          "Each request carries your own token, and Kubernetes decides what you can do. Zeabur's ServiceAccount has no role bound, so a broken panel grants no rights you lack.",
          "By design",
        ],
        [
          "Reaching the host from a container",
          "Projects get Pod Security baseline by default: no privileged containers and no access to the host.",
          "Default",
        ],
        [
          "Moving on after taking one service",
          "Each project has a network policy, and the default ServiceAccount mounts no token.",
          "Default",
        ],
        [
          "Reading secrets in the settings",
          "K3s and RKE2 installed by Zeatend encrypt Secrets at rest and write each read to an audit log kept up to 30 days.",
          "Default",
        ],
        ["Mass scanning and brute-force requests", "CrowdSec keeps malicious IPs out.", "Optional"],
        [
          "Mining or odd programs after a break-in",
          "Falco watches the programs that run in containers and on hosts, and notifies you of anything odd.",
          "Optional",
        ],
        [
          "Known flaws in images",
          "Trivy Operator scans the images in the cluster and lists packages with known flaws.",
          "Optional",
        ],
        [
          "An admin interface open to the internet",
          "Put the panel behind Tailscale or Cloudflare Zero Trust as the docs show, and open 6443 only to nodes and admins.",
          "Your setup",
        ],
      ],
      note: "With KubeSolo there is no audit log, no Secret encryption and no network policy between projects. Install the optional components from Cluster → Components.",
    },
    check: {
      label: "Check with AI",
      title: "Have your AI",
      accent: "look around first.",
      body: "Attackers use AI to find weak spots, and so can you. Paste this into Claude Code or Codex: it checks the cluster against the security docs and lists the problems without changing anything.",
      prompt:
        "Read {doc} and check my Zeabur OSS cluster:\nis the panel or port 6443 open to the whole internet, are CrowdSec and Falco installed, and does any project run a privileged container?\nList what to change and why. Don't change anything yet.",
    },
    tips: {
      label: "Tips",
      title: "Once it is installed,",
      accent: "do these five things.",
      items: [
        [
          "Use a regular account day to day",
          "The admin account controls the whole cluster. Deploy with a regular account that has only project rights.",
        ],
        [
          "Keep the panel off the open internet",
          "Put it behind Tailscale or Cloudflare Zero Trust as the docs show, and open 6443 only to nodes and admins.",
        ],
        [
          "Install CrowdSec, Falco and Trivy",
          "None of the three is installed by default. Install them from Cluster → Components.",
        ],
        [
          "Still fix your apps' flaws",
          "When an app you deploy is broken into, Pod Security and network policies limit what it can reach, and Falco tells you right away.",
        ],
        [
          "Don't share a KubeSolo cluster",
          "KubeSolo does not isolate projects on the network, and has no audit log or Secret encryption.",
        ],
      ],
      more: "The full security docs",
    },
  },
}

for (const locale of Object.keys(securityCopy) as SiteLocale[]) {
  const check = securityCopy[locale].check
  check.prompt = check.prompt.replace("{doc}", docsMarkdown(locale, "reference/security"))
}
