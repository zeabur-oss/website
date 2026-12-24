import type { SiteLocale } from "../../lib/urls.ts"
import { docsMarkdown, type PageBase } from "../page-copy.ts"

type Stat = { value: string; text: string; source: string; href: string }
type Lane = { title: string; source: string; href: string; stop: number; why: string }

export type SecurityCopy = PageBase & {
  stats: Stat[]
  cheese: {
    title: string
    accent: string
    layers: string[]
    stopped: string
    lanes: Lane[]
  }
  table: {
    title: string
    accent: string
    rows: [string, string, string][]
    note: string
  }
  check: { title: string; accent: string; body: string; prompt: string }
  more: string
}

const microsoft =
  "https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/"
const botOwner = "https://github.com/Dokploy/dokploy/issues/5156"
const memberShell = "https://github.com/coollabsio/coolify/security/advisories/GHSA-mw6q-2hmg-mhxv"
const memberKey = "https://github.com/coollabsio/coolify/security/advisories/GHSA-qwxj-qch7-whpc"
const hostMount = "https://github.com/coollabsio/coolify/security/advisories/GHSA-8g8g-9pv7-8jmg"
const umami = "https://github.com/umami-software/umami/issues/3829"
const crowdstrike =
  "https://www.crowdstrike.com/en-us/blog/vapor-panda-uses-artex-to-scale-global-campaign/"

export const securityCopy: Record<SiteLocale, SecurityCopy> = {
  "zh-TW": {
    meta: {
      title: "擋下 AI 攻擊工具：Zeabur 開源版的預設安全設定",
      description:
        "面對 ARTEX 這類把找目標、試漏洞、猜密碼都自動化的工具，Zeabur 開源版的預設設定先擋下其中幾招，其餘用可選元件和你的設定補上。",
    },
    title: "每個請求都用你自己的權杖，",
    accent: "面板被攻破也拿不到更多權限",
    lead: "Zeabur 開源版的面板不存主機的 SSH 金鑰，本身也沒有叢集權限，就算面板被攻破也控制不了主機，部署的容器預設同樣碰不到主機。",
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
    cheese: {
      title: "自架面板真的遇過的攻擊，會停在哪一層",
      accent: "",
      layers: ["登入", "權限", "容器", "警示"],
      stopped: "停在{layer}",
      lanes: [
        {
          title: "剛裝好的面板，幾分鐘內被機器人註冊成擁有者",
          source: "GitHub issue · 2026-08",
          href: botOwner,
          stop: 0,
          why: "面板不開放註冊，第一個管理員要用安裝時交給你的連結建立，而且這個連結只能用一次、24 小時後失效。",
        },
        {
          title: "一般成員從網頁終端機拿到 root",
          source: "CVE-2026-34048",
          href: memberShell,
          stop: 1,
          why: "因為每個請求都帶你自己的權杖，面板本身沒有任何權限，所以只有管理員能開節點的終端機，開發者只能進自己專案的容器。",
        },
        {
          title: "成員看得到面板存的 root SSH 私鑰",
          source: "CVE-2025-64420",
          href: memberKey,
          stop: 1,
          why: "面板只存登入用的 OAuth 密鑰和變更權杖的金鑰，沒有主機的 SSH 金鑰可拿。",
        },
        {
          title: "成員部署一個掛進主機根目錄的容器",
          source: "CVE-2026-59737",
          href: hostMount,
          stop: 2,
          why: "部署本來就是開發者能做的事，登入和權限層都擋不到，但專案預設會套用 Pod Security baseline，不能跑特權容器、也不能掛主機目錄，而且開發者改不了這個設定。",
        },
        {
          title: "你部署的 App 被打進去，翻找 SSH 金鑰和 Git 帳密",
          source: "umami#3829",
          href: umami,
          stop: 3,
          why: "對外公開的 App 本來就讀得到容器裡的檔案，前三層都擋不到，但如果加裝了可選元件 Falco，讀取敏感檔案時就會留下警示並送到 Slack 或信箱。",
        },
      ],
    },
    table: {
      title: "常見的攻擊手法",
      accent: "大多數裝好就會擋下",
      rows: [
        [
          "猜密碼、撞密碼",
          "密碼至少 15 個字元，常見密碼會直接拒絕；陌生瀏覽器一小時內猜錯 10 次，就會鎖定一小時不接受密碼登入。管理員預設還需要驗證器 App 的驗證碼，存取權杖 5 分鐘就會過期。",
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
        [
          "拿下一個服務後到處跑",
          "每個專案都有網路政策，預設的 ServiceAccount 也不會掛載權杖。",
          "預設",
        ],
        [
          "偷看設定裡的密鑰",
          "Zeatend 安裝的 K3s 和 RKE2 會加密存放 Secret，每次讀取都會寫進稽核紀錄，最長保留 30 天。",
          "預設",
        ],
        [
          "大量掃描、暴力請求",
          "CrowdSec 把惡意 IP 擋在外面。K3s、RKE2 內建的 Traefik 主要版本和 Zeabur Catalog 不同時，要先升級叢集或關掉內建的 Traefik。",
          "可選元件",
        ],
        [
          "入侵後挖礦、跑可疑程式",
          "Falco 監看容器和主機上執行的程式，有異常就通知你。",
          "可選元件",
        ],
        ["映像檔裡的已知漏洞", "Trivy Operator 掃描叢集裡的映像檔，列出有漏洞的套件。", "可選元件"],
        [
          "管理介面放在網路上",
          "照文件把面板放到 Tailscale 或 Cloudflare Zero Trust 後面，6443 埠只開給節點和管理員。",
          "要自己設定",
        ],
      ],
      note: "用 KubeSolo 時，沒有稽核紀錄、Secret 加密和專案之間的網路政策。可選元件在「叢集 → 元件」安裝。",
    },
    check: {
      title: "讓 AI 工具照安全文件檢查一遍",
      accent: "",
      body: "把這段貼給 Claude Code 或 Codex，它會先列出要改的地方，等你同意才動手。",
      prompt:
        "讀 {doc}，幫我加固我的主機和 Zeabur 開源版。\n先列出要改的地方和原因，等我說好再改。",
    },
    more: "完整的安全說明",
  },
  "zh-CN": {
    meta: {
      title: "挡住 AI 攻击工具：Zeabur 开源版的默认安全设置",
      description:
        "ARTEX 这类工具把找目标、试漏洞、猜密码自动化。Zeabur 开源版的默认设置先挡住其中几招，其余用可选组件和你的设置补上。",
    },
    title: "每个请求都用你自己的令牌，",
    accent: "面板被攻破也拿不到更多权限",
    lead: "Zeabur 开源版的面板不保存服务器的 SSH 密钥，也没有自己的权限，就算面板被攻破也拿不到服务器，部署的容器默认也碰不到服务器。",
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
    cheese: {
      title: "自建面板真的遇过的攻击，会停在哪一层",
      accent: "",
      layers: ["登录", "权限", "容器", "告警"],
      stopped: "停在{layer}",
      lanes: [
        {
          title: "刚装好的面板，几分钟内被机器人注册成所有者",
          source: "GitHub issue · 2026-08",
          href: botOwner,
          stop: 0,
          why: "面板不开放注册，第一个管理员要用安装时交给你的链接创建，而且这个链接只能用一次、24 小时后失效。",
        },
        {
          title: "普通成员从网页终端拿到 root",
          source: "CVE-2026-34048",
          href: memberShell,
          stop: 1,
          why: "因为每个请求都带你自己的令牌、面板本身没有任何权限，所以只有管理员能打开节点的终端，开发者只能进入自己项目的容器。",
        },
        {
          title: "成员能看到面板保存的 root SSH 私钥",
          source: "CVE-2025-64420",
          href: memberKey,
          stop: 1,
          why: "面板只保存登录用的 OAuth 密钥和变更令牌的密钥，没有主机的 SSH 密钥可拿。",
        },
        {
          title: "成员部署一个挂载主机根目录的容器",
          source: "CVE-2026-59737",
          href: hostMount,
          stop: 2,
          why: "部署本来就是开发者能做的事，登录和权限层都挡不住，但项目默认会应用 Pod Security baseline，不能运行特权容器、也不能挂载主机目录，而且开发者改不了这个设置。",
        },
        {
          title: "你部署的应用被攻破，翻找 SSH 密钥和 Git 凭据",
          source: "umami#3829",
          href: umami,
          stop: 3,
          why: "对外公开的应用本来就能读取容器里的文件，前三层都挡不住，但如果加装了可选组件 Falco，读取敏感文件时就会触发告警并发到 Slack 或邮箱。",
        },
      ],
    },
    table: {
      title: "常见的攻击手法",
      accent: "大多数装好就会挡下",
      rows: [
        [
          "猜密码、撞库",
          "密码至少 15 个字符，常见密码直接拒绝；陌生的浏览器一小时猜错 10 次，一小时内不再接受密码登录。管理员默认还需使用身份验证器验证码，访问令牌 5 分钟就过期。",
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
          "Zeatend 安装的 K3s 和 RKE2 会加密存储 Secret，读取操作会记入审计日志，最长保留 30 天。",
          "默认",
        ],
        [
          "大量扫描、暴力请求",
          "CrowdSec 把恶意 IP 挡在外面。K3s、RKE2 自带的 Traefik 主版本和 Zeabur Catalog 不同时，要先升级集群或关闭自带的 Traefik。",
          "可选组件",
        ],
        [
          "入侵后挖矿、运行可疑程序",
          "Falco 监控容器和宿主机上运行的程序，有异常就通知你。",
          "可选组件",
        ],
        ["镜像里的已知漏洞", "Trivy Operator 扫描集群里的镜像，列出有漏洞的软件包。", "可选组件"],
        [
          "管理界面暴露在网上",
          "按文档把面板放到 Tailscale 或 Cloudflare Zero Trust 后面，6443 端口只开放给节点和管理员。",
          "需自己设置",
        ],
      ],
      note: "使用 KubeSolo 时，没有审计日志、Secret 加密和项目之间的网络策略。可选组件在“集群 → 组件”安装。",
    },
    check: {
      title: "让 AI 工具按安全文档检查一遍",
      accent: "",
      body: "把这段粘贴给 Claude Code 或 Codex，它会先列出要改的地方，等你同意才动手。",
      prompt:
        "读 {doc}，帮我加固我的服务器和 Zeabur 开源版。\n先列出要改的地方和原因，等我同意再改。",
    },
    more: "完整的安全说明",
  },
  en: {
    meta: {
      title: "How Zeabur OSS defends against AI attack tools by default",
      description:
        "Tools like ARTEX automate finding targets, running exploits, and guessing passwords. Zeabur OSS blocks common attacks by default, with optional components and your own settings covering the rest.",
    },
    title: "A compromised dashboard",
    accent: "can't reach your servers",
    lead: "Every request uses your own token. Zeabur OSS holds no SSH keys or permissions of its own, and deployed containers can't reach your servers by default.",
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
        text: "Organizations targeted by one group across 14 countries in 11 days.",
        source: "CrowdStrike · 2026-10-29",
        href: crowdstrike,
      },
    ],
    cheese: {
      title: "Real panel exploits, and where each one stops",
      accent: "",
      layers: ["Sign-in", "Permissions", "Container", "Alerts"],
      stopped: "Stops at {layer}",
      lanes: [
        {
          title: "Bots register as owner minutes after a panel is installed",
          source: "GitHub issue · 2026-08",
          href: botOwner,
          stop: 0,
          why: "Sign-up is closed. The installer generates a single-use link to create the first admin, expiring in 24 hours.",
        },
        {
          title: "A regular member gets a root shell from the web terminal",
          source: "CVE-2026-34048",
          href: memberShell,
          stop: 1,
          why: "Requests run under your own token, so only admins can open a node terminal. Developers can only access containers in their own projects.",
        },
        {
          title: "Members read the panel's stored root SSH key",
          source: "CVE-2025-64420",
          href: memberKey,
          stop: 1,
          why: "Zeabur OSS stores no server SSH keys, only the OAuth client secret for sign-in and the change-token key.",
        },
        {
          title: "A member deploys a container that mounts the host's root filesystem",
          source: "CVE-2026-59737",
          href: hostMount,
          stop: 2,
          why: "Developers can deploy, so sign-in and permissions won't stop this. Projects enforce Pod Security baseline by default, which blocks privileged containers and host directories, and developers can't override it.",
        },
        {
          title: "A deployed app is compromised and searched for SSH keys and Git credentials",
          source: "umami#3829",
          href: umami,
          stop: 3,
          why: "Public apps can read their own container files, so earlier layers won't catch this. With the optional Falco component installed, sensitive file reads send alerts to Slack or email.",
        },
      ],
    },
    table: {
      title: "Common attacks and default defenses",
      accent: "Most are blocked on install",
      rows: [
        [
          "Guessing and stuffing passwords",
          "Passwords must be at least 15 characters, and common ones are rejected. After 10 wrong guesses in an hour from unknown browsers, password sign-in is blocked for an hour. By default, admins also need an authenticator code, and their access tokens expire after 5 minutes.",
          "Default",
        ],
        [
          "Breaking into the dashboard for its permissions",
          "Each request carries your own token, and Kubernetes decides what you can do. Zeabur OSS's ServiceAccount has no role bound, so a compromised dashboard grants no permissions you don't already have.",
          "By design",
        ],
        [
          "Reaching the host from a container",
          "Projects get Pod Security baseline by default: no privileged containers and no access to the host.",
          "Default",
        ],
        [
          "Moving laterally after compromising one service",
          "Each project has a network policy, and the default ServiceAccount mounts no token.",
          "Default",
        ],
        [
          "Reading secrets in the settings",
          "K3s and RKE2 installed by Zeatend encrypt Secrets at rest and write each read to an audit log kept for up to 30 days.",
          "Default",
        ],
        [
          "Mass scanning and brute-force requests",
          "CrowdSec blocks malicious IPs. If the Traefik bundled with K3s or RKE2 has a different major version than the one in Zeabur Catalog, upgrade the cluster or disable the bundled Traefik first.",
          "Optional",
        ],
        [
          "Mining or unexpected processes after a break-in",
          "Falco monitors processes running in containers and on hosts, and alerts you to unexpected activity.",
          "Optional",
        ],
        [
          "Known vulnerabilities in images",
          "Trivy Operator scans the images in the cluster and lists packages with known vulnerabilities.",
          "Optional",
        ],
        [
          "An admin interface open to the internet",
          "Put the dashboard behind Tailscale or Cloudflare Zero Trust as the docs show, and open port 6443 only to nodes and admins.",
          "Your setup",
        ],
      ],
      note: "KubeSolo omits audit logs, Secret encryption, and network policies between projects. Install optional components under Cluster → Components.",
    },
    check: {
      title: "Audit your setup with AI",
      accent: "",
      body: "Paste this into Claude Code or Codex to check your servers and cluster against the security docs. It lists what to change and waits for your approval.",
      prompt:
        "Read {doc} and help me harden my servers and Zeabur OSS.\nList what to change and why first. Wait for my OK before you change anything.",
    },
    more: "Read the full security docs",
  },
}

for (const locale of Object.keys(securityCopy) as SiteLocale[]) {
  const check = securityCopy[locale].check
  check.prompt = check.prompt.replace("{doc}", docsMarkdown(locale, "reference/security"))
}
