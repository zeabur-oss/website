import type { SiteLocale } from "../../lib/urls.ts"
import { docsMarkdown, type PageBase } from "../page-copy.ts"

type Stat = { value: string; text: string; source: string; href: string }
type Lane = { title: string; source: string; href: string; stop: number; why: string }

export type SecurityCopy = PageBase & {
  stats: Stat[]
  cheese: {
    title: string
    accent: string
    body: string
    layers: string[]
    stopped: string
    lanes: Lane[]
  }
  table: {
    label: string
    title: string
    accent: string
    rows: [string, string, string][]
    note: string
  }
  check: { label: string; title: string; accent: string; body: string; prompt: string }
  tips: { label: string; title: string; accent: string; items: [string, string][]; more: string }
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
        "ARTEX 這類工具把找目標、試漏洞、猜密碼自動化。Zeabur 開源版的預設設定先擋下其中幾招，其餘用可選元件和你的設定補上。",
    },
    title: "AI 攻擊工具，",
    accent: "一分鐘試 2,900 次密碼。",
    lead: "ARTEX 是 2026 年 7 月在 GitHub 公開的滲透測試工具。它讓語言模型看著已經找到的主機和漏洞決定下一步，再用 nmap、curl、hydra、sqlmap 這些現成工具去做：掃連接埠、從網頁的 JavaScript 找出 API、試 SQL 注入和登入繞過、猜密碼、讀 .env 和私鑰。招式都不新，只是不用人盯著，從掃描到拿到權限可能只要幾分鐘。",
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
      title: "自架面板出過的五次入侵，",
      accent: "在 Zeabur 開源版會停在哪裡。",
      body: "資安常用瑞士起司模型解釋防護：每一層都有漏洞，但疊上幾層，攻擊就很難每層都剛好穿過。",
      layers: ["登入", "權限", "容器", "警示"],
      stopped: "停在{layer}",
      lanes: [
        {
          title: "剛裝好的面板，幾分鐘內被機器人註冊成擁有者",
          source: "GitHub issue · 2026-08",
          href: botOwner,
          stop: 0,
          why: "沒有開放註冊。第一個管理員要用安裝時交給你的連結建立，連結只能用一次，24 小時後失效。",
        },
        {
          title: "一般成員從網頁終端機拿到 root",
          source: "CVE-2026-34048",
          href: memberShell,
          stop: 1,
          why: "每個請求都帶你自己的權杖，面板本身沒有任何權限。只有管理員能開節點的終端機，開發者只能進自己專案的容器。",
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
          why: "部署是開發者本來就能做的事，登入和權限擋不到。但專案預設套用 Pod Security baseline，不能跑特權容器、不能掛主機目錄，開發者也改不了這個設定。",
        },
        {
          title: "你部署的 App 被打進去，翻找 SSH 金鑰和 Git 帳密",
          source: "umami#3829",
          href: umami,
          stop: 3,
          why: "App 本來就對外公開，容器裡的檔案也本來就讀得到，前三層都擋不到。裝了 Falco，讀取敏感檔案會留下警示，並送到 Slack 或 Email。Falco 是可選元件。",
        },
      ],
    },
    table: {
      label: "逐項對照",
      title: "常見的攻擊手法，",
      accent: "Zeabur 如何保護你。",
      rows: [
        [
          "猜密碼、撞密碼",
          "密碼至少 15 個字元，常見的密碼直接拒絕；陌生的瀏覽器一小時猜錯 10 次，就一小時不收密碼。管理員預設還要驗證器 App 的代碼，存取權杖 5 分鐘就過期。",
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
      body: "攻擊者用 AI 找破綻，你也可以。把這段貼給 Claude Code 或 Codex，它會照安全文件檢查主機和叢集，先列出要改的地方，你說好才動手。",
      prompt:
        "讀 {doc}，幫我加固我的主機和 Zeabur 開源版。\n先列出要改的地方和原因，等我說好再改。",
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
    title: "AI 攻击工具，",
    accent: "一分钟试 2,900 次密码。",
    lead: "ARTEX 是 2026 年 7 月在 GitHub 开源的渗透测试工具。它让大模型根据已经找到的服务器和漏洞决定下一步，再用 nmap、curl、hydra、sqlmap 这些现成工具去执行：扫描端口、从网页的 JavaScript 里找出 API、试 SQL 注入和登录绕过、猜密码、读取 .env 和私钥。招数都不新，只是不用人盯着，从扫描到拿到权限可能只要几分钟。",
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
      title: "自建面板出过的五次入侵，",
      accent: "在 Zeabur 开源版会停在哪里。",
      body: "安全领域常用瑞士奶酪模型解释防护：每一层都有漏洞，但叠上几层，攻击就很难每层都刚好穿过。",
      layers: ["登录", "权限", "容器", "告警"],
      stopped: "停在{layer}",
      lanes: [
        {
          title: "刚装好的面板，几分钟内被机器人注册成所有者",
          source: "GitHub issue · 2026-08",
          href: botOwner,
          stop: 0,
          why: "没有开放注册。第一个管理员要用安装时交给你的链接创建，链接只能用一次，24 小时后失效。",
        },
        {
          title: "普通成员从网页终端拿到 root",
          source: "CVE-2026-34048",
          href: memberShell,
          stop: 1,
          why: "每个请求都带你自己的令牌，面板本身没有任何权限。只有管理员能打开节点的终端，开发者只能进入自己项目的容器。",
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
          why: "部署是开发者本来就能做的事，登录和权限挡不住。但项目默认启用 Pod Security baseline，不能运行特权容器、不能挂载主机目录，开发者也改不了这个设置。",
        },
        {
          title: "你部署的应用被攻破，翻找 SSH 密钥和 Git 凭据",
          source: "umami#3829",
          href: umami,
          stop: 3,
          why: "应用本来就对外公开，容器里的文件也本来就读得到，前三层都挡不住。装了 Falco，读取敏感文件会留下告警，并发送到 Slack 或邮件。Falco 是可选组件。",
        },
      ],
    },
    table: {
      label: "逐项对照",
      title: "常见的攻击手法，",
      accent: "Zeabur 如何保护你。",
      rows: [
        [
          "猜密码、撞库",
          "密码至少 15 个字符，常见密码直接拒绝；陌生的浏览器一小时猜错 10 次，就一小时不接受密码。管理员默认还要身份验证器应用的验证码，访问令牌 5 分钟就过期。",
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
      body: "攻击者用 AI 找漏洞，你也可以。把这段粘贴给 Claude Code 或 Codex，它会按安全文档检查服务器和集群，先列出要改的地方，你同意了才动手。",
      prompt:
        "读 {doc}，帮我加固我的服务器和 Zeabur 开源版。\n先列出要改的地方和原因，等我同意再改。",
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
    title: "AI attack tools",
    accent: "try 2,900 passwords a minute.",
    lead: "ARTEX is a penetration testing tool published on GitHub in July 2026. A language model looks at the hosts and flaws found so far, picks the next step, and runs it with ordinary tools such as nmap, curl, hydra and sqlmap: scanning ports, pulling API routes out of a site's JavaScript, trying SQL injection and sign-in bypasses, guessing passwords, reading .env files and private keys. None of these tricks is new. But nobody has to watch it, and it can go from a scan to privileged access in minutes.",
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
        text: "Organizations in 14 countries that one group targeted with it in 11 days.",
        source: "CrowdStrike · 2026-10-29",
        href: crowdstrike,
      },
    ],
    cheese: {
      title: "Five break-ins on self-hosted panels,",
      accent: "and where Zeabur OSS stops each one.",
      body: "Security people call it the Swiss cheese model: every layer of defence has gaps, but with several layers an attack rarely finds a hole in each one.",
      layers: ["Sign-in", "Permissions", "Container", "Alerts"],
      stopped: "Stops at {layer}",
      lanes: [
        {
          title: "Bots register as owner minutes after a panel is installed",
          source: "GitHub issue · 2026-08",
          href: botOwner,
          stop: 0,
          why: "There is no open sign-up. The first admin is created from the link the installer gives you. It works once and expires after 24 hours.",
        },
        {
          title: "A regular member gets a root shell from the web terminal",
          source: "CVE-2026-34048",
          href: memberShell,
          stop: 1,
          why: "Every request carries your own token, and the panel has no permissions of its own. Only admins can open a node terminal; developers can only enter their own project's containers.",
        },
        {
          title: "Members can read the root SSH key the panel stores",
          source: "CVE-2025-64420",
          href: memberKey,
          stop: 1,
          why: "The panel stores only the OAuth client secret for sign-in and the key for change tokens. It holds no SSH key for your servers.",
        },
        {
          title: "A member deploys a container that mounts the host's root",
          source: "CVE-2026-59737",
          href: hostMount,
          stop: 2,
          why: "Deploying is something developers may do, so sign-in and permissions don't stop it. But projects enforce Pod Security baseline by default: no privileged containers and no host folders, and developers can't change that.",
        },
        {
          title: "An app you deployed is broken into and searched for SSH keys and Git credentials",
          source: "umami#3829",
          href: umami,
          stop: 3,
          why: "The app is public and files in its container are readable from inside, so the first three layers can't stop this. With Falco installed, reading sensitive files raises an alert sent to Slack or email. Falco is optional.",
        },
      ],
    },
    table: {
      label: "Trick by trick",
      title: "Common attacks,",
      accent: "and how Zeabur protects you.",
      rows: [
        [
          "Guessing and stuffing passwords",
          "Passwords need at least 15 characters, and common ones are refused. After 10 wrong guesses in an hour from unknown browsers, passwords are refused for an hour. By default admins also need an authenticator code, and their access tokens expire after 5 minutes.",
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
      body: "Attackers use AI to find weak spots, and so can you. Paste this into Claude Code or Codex: it checks your servers and cluster against the security docs, lists what to change, and waits for your OK.",
      prompt:
        "Read {doc} and help me harden my servers and Zeabur OSS.\nList what to change and why first. Wait for my OK before you change anything.",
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
