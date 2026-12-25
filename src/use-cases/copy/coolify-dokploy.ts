import type { SiteLocale } from "../../lib/urls.ts"
import type { PageBase } from "../page-copy.ts"

type Fact = { text: string; href?: string }
type Pain = { title: string; body: string; alt: string; link: string }

export type CoolifyDokployCopy = PageBase & {
  start: string
  /** The picture of an update, replica by replica. */
  rollout: { old: string; next: string; check: string; serving: string; result: string }
  /** Updates, a failed server, a breached panel, a failed deploy; the page pairs each with a shot. */
  pains: [Pain, Pain, Pain, Pain]
  /** Coolify, Dokploy and Zeabur OSS side by side; each fact links to the page it came from. */
  compare: { title: string; rows: { what: string; facts: [Fact, Fact, Fact] }[]; checked: string }
  faq: { title: string; items: { q: string; a: string }[] }
}

const coolify = {
  servers: "https://coolify.io/docs/knowledge-base/server/multiple-servers",
  rolling: "https://coolify.io/docs/applications/deployments/rolling-updates",
  scaling: "https://coolify.io/docs/core/infrastructure/scaling/overview",
  user: "https://coolify.io/docs/core/infrastructure/servers/non-root-user",
  install: "https://coolify.io/docs/get-started/installation",
}
const dokploy = {
  cluster: "https://docs.dokploy.com/docs/core/cluster",
  zeroDowntime: "https://docs.dokploy.com/docs/core/applications/zero-downtime",
  ha: "https://docs.dokploy.com/docs/core/applications/high-availability",
  manual: "https://docs.dokploy.com/docs/core/manual-installation",
  install: "https://docs.dokploy.com/docs/core/installation",
}

export const coolifyDokployCopy: Record<SiteLocale, CoolifyDokployCopy> = {
  "zh-TW": {
    meta: {
      title: "Coolify、Dokploy 和 Zeabur 開源版：更新不中斷，主機壞了也能恢復",
      description:
        "用 Coolify 或 Dokploy 跑正式環境時，更新會斷線、主機壞掉服務就停、面板握有主機權限，這些問題 Zeabur 開源版怎麼解決，附三個平台的對照。",
    },
    title: "更新時網站不中斷，",
    accent: "主機故障後會自己恢復",
    lead: "Zeabur 開源版操作起來和 Coolify、Dokploy 一樣直覺，但底層跑在 Kubernetes 上，所以更新、故障恢復和權限控管都能交給叢集。",
    start: "用 AI 安裝",
    rollout: {
      old: "舊版",
      next: "新版",
      check: "檢查中",
      serving: "接流量",
      result: "新版通過檢查並接上流量後，才逐一停掉舊版。",
    },
    pains: [
      {
        title: "兩個副本逐一更新",
        body: "把副本數設成 2，更新時就會等新版本準備好接流量，才停掉舊版本。用 Compose 匯入的網站和 API 也是這樣更新，而且套用之前就會告訴你服務會不會中斷。",
        alt: "重新啟動 web 的檢查畫面：2 個副本會逐一替換，服務不會中斷",
        link: "設定副本和健康檢查",
      },
      {
        title: "主機故障時，服務會移到另外兩台",
        body: "用三台主機組成叢集，任何一台斷網或當機，約 6 分鐘後服務就會移到另外兩台，但資料存在那台主機上的服務要等主機恢復。資料庫也能在不同主機各放一個副本，一個壞了就由其他副本接手。",
        alt: "叢集的節點清單：三台主機的狀態、記憶體和磁碟用量",
        link: "三台主機怎麼組成叢集",
      },
      {
        title: "面板不存主機的 SSH 金鑰",
        body: "Zeabur 開源版自己的帳號不能讀寫專案，每個請求都用登入者自己的權限執行，成員也只碰得到你給的專案。如果有人控制了面板，就能用當時登入者的身分操作，所以平常請用一般帳號。",
        alt: "成員清單：每個人在各專案的角色，以及會到期的 API 權杖",
        link: "看安全設計",
      },
      {
        title: "部署失敗時直接看到原因",
        body: "服務頁會直接寫出哪裡出錯、該怎麼處理，旁邊就有按鈕能打開日誌或調整設定。想讓 AI 接著查，按「複製診斷」貼過去就好。設定裡的變數值會隱藏，但日誌會照原樣複製，貼上前先看一遍。",
        alt: "worker 反覆崩潰，服務概覽寫出原因和處理方式",
        link: "看能診斷哪些問題",
      },
    ],
    compare: {
      title: "Coolify、Dokploy 和 Zeabur 開源版的差別",
      rows: [
        {
          what: "執行環境",
          facts: [
            { text: "每台主機的 Docker", href: coolify.servers },
            { text: "Docker，多台主機用 Docker Swarm", href: dokploy.cluster },
            { text: "Kubernetes：K3s、RKE2 或現有的叢集" },
          ],
        },
        {
          what: "更新不中斷",
          facts: [
            {
              text: "支援滾動更新，但 Docker Compose 部署的應用程式不支援。",
              href: coolify.rolling,
            },
            { text: "Application 設定健康檢查後支援。", href: dokploy.zeroDowntime },
            { text: "兩個以上的副本就會輪流更新，從 Compose 匯入的服務也一樣。" },
          ],
        },
        {
          what: "一台主機壞掉",
          facts: [
            {
              text: "同一個應用程式要先部署到多台主機，再自己準備負載平衡器來切換流量。",
              href: coolify.scaling,
            },
            {
              text: "worker 節點壞掉時，副本會在其他節點重新啟動；manager 節點壞掉就沒有保護。",
              href: dokploy.ha,
            },
            {
              text: "三台都是控制節點，壞任何一台，服務會移到另外兩台，資料存在那台主機上的除外。",
            },
          ],
        },
        {
          what: "面板的主機權限",
          facts: [
            {
              text: "用 SSH 管理主機，帳號要有 root 或免密碼 sudo 權限。",
              href: coolify.user,
            },
            { text: "面板的容器掛載主機的 Docker socket。", href: dokploy.manual },
            { text: "不存主機的 SSH 金鑰，面板自己的帳號也不能讀寫專案。" },
          ],
        },
        {
          what: "最低記憶體",
          facts: [
            { text: "2 GB", href: coolify.install },
            { text: "2 GB", href: dokploy.install },
            { text: "2 GiB；從 Git 建置要 4 GiB" },
          ],
        },
      ],
      checked: "Coolify 和 Dokploy 的內容來自各自的官方文件，2026 年 12 月 24 日查閱。",
    },
    faq: {
      title: "開始前的常見問題",
      items: [
        {
          q: "原本的服務要全部換過來嗎？",
          a: "不用，可以先把最怕中斷的服務或下一個新專案放在 Zeabur 開源版，其他的繼續留在原本的面板。兩邊都要用 80 和 443 埠，所以要裝在不同的主機。",
        },
        {
          q: "要先學會 Kubernetes 嗎？",
          a: "不用，部署、網域、變數和備份都能在面板上操作，服務出錯時畫面也會直接寫出原因。",
        },
        {
          q: "只有一台主機也能用嗎？",
          a: "可以，更新不中斷、權限控管和錯誤診斷在一台主機上就能用，想在主機壞掉時自動恢復，再加到三台。",
        },
        {
          q: "哪天不想用了怎麼辦？",
          a: "服務是標準的 Kubernetes 物件，移除 Zeabur 開源版之後會繼續執行，用 kubectl 或 Helm 就能接著管理。",
        },
      ],
    },
  },
  "zh-CN": {
    meta: {
      title: "Coolify、Dokploy 和 Zeabur 开源版：更新不中断，服务器坏了也能恢复",
      description:
        "用 Coolify 或 Dokploy 跑生产环境时，更新会断线、服务器坏掉服务就停、面板握有服务器权限，这些问题 Zeabur 开源版怎么解决，附三个平台的对比。",
    },
    title: "更新时网站不中断，",
    accent: "服务器故障后会自己恢复",
    lead: "Zeabur 开源版操作起来和 Coolify、Dokploy 一样直观，但底层跑在 Kubernetes 上，所以更新、故障恢复和权限控制都能交给集群。",
    start: "用 AI 安装",
    rollout: {
      old: "旧版",
      next: "新版",
      check: "检查中",
      serving: "接流量",
      result: "新版通过检查并接上流量后，再逐个停掉旧版。",
    },
    pains: [
      {
        title: "两个副本逐一更新",
        body: "把副本数设成 2，更新时就会等新版本准备好接收流量，才停掉旧版本。用 Compose 导入的网站和 API 也是这样更新，而且应用之前就会告诉你服务会不会中断。",
        alt: "重启 web 的检查界面：2 个副本会逐一替换，服务不会中断",
        link: "设置副本和健康检查",
      },
      {
        title: "服务器故障时，服务会移到另外两台",
        body: "用三台服务器组成集群，任何一台断网或宕机，约 6 分钟后服务就会移到另外两台，但数据存在那台服务器上的服务要等服务器恢复。数据库也能在不同服务器各放一个副本，一个坏了就由其他副本接手。",
        alt: "集群的节点列表：三台服务器的状态、内存和磁盘用量",
        link: "三台服务器怎么组成集群",
      },
      {
        title: "面板不保存服务器的 SSH 密钥",
        body: "Zeabur 开源版自己的账号不能读写项目，每个请求都用登录者自己的权限执行，成员也只能访问你授权的项目。如果有人控制了面板，就能以当时登录者的身份操作，所以平时请用普通账号。",
        alt: "成员列表：每个人在各项目的角色，以及会到期的 API 令牌",
        link: "看安全设计",
      },
      {
        title: "部署失败时直接看到原因",
        body: "服务页会直接说明哪里出错、该怎么处理，旁边就有按钮可打开日志或调整设置。想让 AI 接着查，点“复制诊断”粘贴过去就行。设置里的变量值会隐藏，但日志会原样复制，粘贴前先看一遍。",
        alt: "worker 反复崩溃，服务概览写出原因和处理方式",
        link: "看能诊断哪些问题",
      },
    ],
    compare: {
      title: "Coolify、Dokploy 和 Zeabur 开源版的区别",
      rows: [
        {
          what: "运行环境",
          facts: [
            { text: "每台服务器的 Docker", href: coolify.servers },
            { text: "Docker，多台服务器用 Docker Swarm", href: dokploy.cluster },
            { text: "Kubernetes：K3s、RKE2 或现有的集群" },
          ],
        },
        {
          what: "更新不中断",
          facts: [
            {
              text: "支持滚动更新，但 Docker Compose 部署的应用不支持。",
              href: coolify.rolling,
            },
            { text: "Application 设置健康检查后支持。", href: dokploy.zeroDowntime },
            { text: "两个以上的副本就会轮流更新，从 Compose 导入的服务也一样。" },
          ],
        },
        {
          what: "一台服务器坏掉",
          facts: [
            {
              text: "同一个应用要先部署到多台服务器，再自己准备负载均衡器来切换流量。",
              href: coolify.scaling,
            },
            {
              text: "worker 节点坏掉时，副本会在其他节点重新启动；manager 节点坏掉就没有保护。",
              href: dokploy.ha,
            },
            {
              text: "三台都是控制节点，坏任何一台，服务会移到另外两台，数据存在那台服务器上的除外。",
            },
          ],
        },
        {
          what: "面板的服务器权限",
          facts: [
            {
              text: "用 SSH 管理服务器，账号要有 root 或免密码 sudo 权限。",
              href: coolify.user,
            },
            { text: "面板的容器挂载服务器的 Docker socket。", href: dokploy.manual },
            { text: "不保存服务器的 SSH 密钥，面板自己的账号也不能读写项目。" },
          ],
        },
        {
          what: "最低内存",
          facts: [
            { text: "2 GB", href: coolify.install },
            { text: "2 GB", href: dokploy.install },
            { text: "2 GiB；从 Git 构建要 4 GiB" },
          ],
        },
      ],
      checked: "Coolify 和 Dokploy 的内容来自各自的官方文档，2026 年 12 月 24 日查阅。",
    },
    faq: {
      title: "开始前的常见问题",
      items: [
        {
          q: "原来的服务要全部换过来吗？",
          a: "不用，可以先把最怕中断的服务或下一个新项目放在 Zeabur 开源版，其他的继续留在原来的面板。两边都要用 80 和 443 端口，所以要装在不同的服务器。",
        },
        {
          q: "要先学会 Kubernetes 吗？",
          a: "不用，部署、域名、变量和备份都能在面板上操作，服务出错时界面也会直接写出原因。",
        },
        {
          q: "只有一台服务器也能用吗？",
          a: "可以，更新不中断、权限控制和错误诊断在一台服务器上就能用，想在服务器坏掉时自动恢复，再加到三台。",
        },
        {
          q: "哪天不想用了怎么办？",
          a: "服务是标准的 Kubernetes 对象，卸载 Zeabur 开源版之后会继续运行，用 kubectl 或 Helm 就能接着管理。",
        },
      ],
    },
  },
  en: {
    meta: {
      title: "Coolify vs Dokploy vs Zeabur OSS for production",
      description:
        "Update without downtime, recover from a failed server, and keep root keys out of the dashboard. See how Zeabur OSS compares with Coolify and Dokploy.",
    },
    title: "Update without downtime",
    accent: "and recover from server failures",
    lead: "Zeabur OSS keeps the simplicity of Coolify and Dokploy, with Kubernetes underneath for rolling updates, failover, and permissions.",
    start: "Install with AI",
    rollout: {
      old: "Old",
      next: "New",
      check: "Check",
      serving: "Serving",
      result: "New replicas pass checks and take traffic before old ones stop.",
    },
    pains: [
      {
        title: "Replicas update one at a time",
        body: "With two replicas, the new version takes traffic before the old one stops, including sites and APIs imported from Compose. You see whether a change interrupts the service before you apply it.",
        alt: "Review before restarting web: its two replicas are replaced one at a time and the service stays available",
        link: "Set replicas and health checks",
      },
      {
        title: "Services move when a server fails",
        body: "Join three servers into a cluster. If one crashes or loses its network, its services move to the other two in about 6 minutes, except those that store data on that server, which wait for it to return. Keep a database replica on each server so another takes over.",
        alt: "The cluster's nodes: status, memory, and disk use of three servers",
        link: "Set up three servers",
      },
      {
        title: "No server SSH keys in the dashboard",
        body: "Zeabur OSS's own account can't read or change projects. Every request runs with the signed-in user's permissions, and teammates reach only the projects you give them. Someone who takes over the dashboard can act as anyone signed in at the time, so use a regular account for daily work.",
        alt: "Members list: each person's role per project, and API tokens that expire",
        link: "See the security design",
      },
      {
        title: "See why a deploy failed",
        body: "The service page shows what went wrong and how to fix it, with buttons to open the logs or the right setting. To dig deeper, copy the diagnosis into your AI chat. Variable values in the settings are hidden, but log lines are copied as they are, so read them before you share.",
        alt: "The worker service keeps crashing, and its overview states the cause and what to do",
        link: "See what it can diagnose",
      },
    ],
    compare: {
      title: "Coolify, Dokploy, and Zeabur OSS",
      rows: [
        {
          what: "Services run on",
          facts: [
            { text: "Docker on each server", href: coolify.servers },
            { text: "Docker, with Docker Swarm across servers", href: dokploy.cluster },
            { text: "Kubernetes: K3s, RKE2, or your own cluster" },
          ],
        },
        {
          what: "Updates without downtime",
          facts: [
            {
              text: "Rolling updates, except for apps deployed with Docker Compose.",
              href: coolify.rolling,
            },
            {
              text: "Applications, once you configure a health check.",
              href: dokploy.zeroDowntime,
            },
            { text: "Any service with two or more replicas, including those from Compose." },
          ],
        },
        {
          what: "When a server fails",
          facts: [
            {
              text: "Deploy the app to several servers and bring your own load balancer to redirect traffic.",
              href: coolify.scaling,
            },
            {
              text: "Replicas on a worker restart on other nodes. Losing the manager isn't covered.",
              href: dokploy.ha,
            },
            {
              text: "All three servers are control nodes. Lose any one, and its services move to the other two, except those that store data on it.",
            },
          ],
        },
        {
          what: "Panel access to servers",
          facts: [
            {
              text: "Manages servers over SSH as root or a user with passwordless sudo.",
              href: coolify.user,
            },
            {
              text: "Its container mounts the server's Docker socket.",
              href: dokploy.manual,
            },
            {
              text: "Stores no server SSH keys, and its own account can't read or change projects.",
            },
          ],
        },
        {
          what: "Minimum memory",
          facts: [
            { text: "2 GB", href: coolify.install },
            { text: "2 GB", href: dokploy.install },
            { text: "2 GiB, or 4 GiB to build from Git" },
          ],
        },
      ],
      checked:
        "Coolify and Dokploy facts come from their official docs, read on December 24, 2026.",
    },
    faq: {
      title: "Before you start",
      items: [
        {
          q: "Do I have to move everything?",
          a: "No. Start with the service that can't go down, or your next project, and leave the rest where it is. Both need ports 80 and 443, so use a separate server.",
        },
        {
          q: "Do I have to learn Kubernetes first?",
          a: "No. You handle deploys, domains, variables, and backups in the dashboard, and it states the cause when a service fails.",
        },
        {
          q: "Does it work on a single server?",
          a: "Yes. Updates without downtime, permissions, and diagnosis all work on one server. Add two more servers for automatic failover.",
        },
        {
          q: "What if I stop using it?",
          a: "Your services are standard Kubernetes objects. They keep running after you remove Zeabur OSS, and you can manage them with kubectl or Helm.",
        },
      ],
    },
  },
}
