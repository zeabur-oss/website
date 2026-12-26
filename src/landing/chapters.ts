import type { SiteLocale } from "../lib/urls.ts"

type Chapter = {
  icon: string
  /** A screenshot id for `anyShot` in shots.ts. */
  shot: string
  /** The page of Zeabur's docs that the link opens. */
  doc: string
  words: Record<SiteLocale, { title: string; body: string; alt: string; link: string }>
}

export const chapters: Chapter[] = [
  {
    icon: "rocket",
    shot: "change-review",
    doc: "deploy/image",
    words: {
      "zh-TW": {
        title: "改之前，先看會發生什麼",
        body: "映像檔、Compose、Git 或 YAML 都能部署。每次修改先列出會寫入的欄位、哪些服務會重新啟動、會不會掉資料，確認後才套用。",
        alt: "儲存 web 的變更前，先看 YAML 差異：NODE_ENV 從 production 改成 staging",
        link: "部署容器映像檔",
      },
      "zh-CN": {
        title: "改之前，先看会发生什么",
        body: "镜像、Compose、Git 或 YAML 都能部署。每次修改先列出会写入的字段、哪些服务会重启、会不会丢数据，确认后才应用。",
        alt: "保存 web 的变更前，先看 YAML 差异：NODE_ENV 从 production 改成 staging",
        link: "部署容器镜像",
      },
      en: {
        title: "See what a change does first",
        body: "Deploy an image, a Compose file, a Git repository or plain YAML. Every change lists the fields it writes, the services that restart and any data at risk before it applies.",
        alt: "The YAML diff before a change to web is saved: NODE_ENV goes from production to staging",
        link: "Deploy an image",
      },
    },
  },
  {
    icon: "globe",
    shot: "service-networking",
    doc: "configure/domains",
    words: {
      "zh-TW": {
        title: "網域、憑證和連線規則",
        body: "加網域時列出要設的 DNS 紀錄，憑證自動續期。網址打不開時，連線檢查會指出卡在 DNS、入口還是服務。",
        alt: "web 的公開網域：www.shop.example.com 找不到 DNS 紀錄，畫面直接寫出要新增哪一筆",
        link: "設定網域和憑證",
      },
      "zh-CN": {
        title: "域名、证书和连接规则",
        body: "加域名时列出要配置的 DNS 记录，证书自动续期。网址打不开时，连接检查会指出卡在 DNS、入口还是服务。",
        alt: "web 的公开域名：www.shop.example.com 找不到 DNS 记录，页面直接写出要新增哪一条",
        link: "配置域名和证书",
      },
      en: {
        title: "Domains and certificates",
        body: "Adding a domain shows the DNS records to set, and certificates renew on their own. When a URL fails, the connection check says whether DNS, the ingress or the service is at fault.",
        alt: "Public domains of web: www.shop.example.com has no DNS record, and the page shows the record to add",
        link: "Set up a domain and certificate",
      },
    },
  },
  {
    icon: "storage",
    shot: "database",
    doc: "deploy/databases",
    words: {
      "zh-TW": {
        title: "資料庫定期備份，也能還原",
        body: "建立 PostgreSQL、MySQL 這類資料庫，畫面附上連線資訊。定期備份到 S3，需要時還原成一個新的資料庫，確認沒問題再讓服務改連過去。",
        alt: "資料庫 orders 的連線資訊：主機、連接埠、帳號和連線字串",
        link: "建立和備份資料庫",
      },
      "zh-CN": {
        title: "数据库定时备份，也能恢复",
        body: "创建 PostgreSQL、MySQL 这类数据库，页面附上连接信息。定时备份到 S3，需要时恢复成一个新的数据库，确认没问题再让服务改连过去。",
        alt: "数据库 orders 的连接信息：主机、端口、账号和连接字符串",
        link: "创建和备份数据库",
      },
      en: {
        title: "Back up and restore databases",
        body: "Create a database such as PostgreSQL or MySQL, and the page shows its connection details. Back it up to S3 on a schedule, restore into a new database when you need to, and switch your services over once it looks right.",
        alt: "Connection details of the orders database: host, port, user and connection string",
        link: "Create and back up a database",
      },
    },
  },
  {
    icon: "first_aid_kit",
    shot: "diagnosis",
    doc: "cluster/diagnosis",
    words: {
      "zh-TW": {
        title: "服務出問題，直接告訴你原因",
        body: "服務一直當機、記憶體用完，或映像檔拉不下來時，概覽最上方會寫出原因和怎麼處理，旁邊就有開啟日誌、調整記憶體的按鈕。同一個原因影響很多服務時，首頁會把它們合成一組。",
        alt: "服務的診斷，說明它為什麼一直重新啟動",
        link: "看懂狀態與診斷",
      },
      "zh-CN": {
        title: "服务出问题，直接告诉你原因",
        body: "服务一直崩溃、内存用完，或镜像拉不下来时，概览最上方会写出原因和怎么处理，旁边就有打开日志、调整内存的按钮。同一个原因影响很多服务时，首页会把它们合成一组。",
        alt: "服务的诊断，说明它为什么一直重启",
        link: "看懂状态与诊断",
      },
      en: {
        title: "When a service breaks, it tells you why",
        body: "When a service keeps crashing, runs out of memory or cannot pull its image, the top of its overview says why and what to do, with buttons to open the logs or change its memory. When one cause hits many services, the home page groups them.",
        alt: "A service's diagnosis says why it keeps restarting",
        link: "How statuses and diagnosis work",
      },
    },
  },
  {
    icon: "group",
    shot: "members-invite-review",
    doc: "cluster/members",
    words: {
      "zh-TW": {
        title: "每個人用自己的帳號登入",
        body: "成員用通行密鑰、GitHub、Google 或密碼登入，只能用你指派給他的專案。管理員帳號預設要通行密鑰，或密碼加驗證碼，權杖 5 分鐘就到期。",
        alt: "檢查邀請的視窗，列出新帳號和專案權限",
        link: "邀請成員",
      },
      "zh-CN": {
        title: "每个人用自己的账号登录",
        body: "成员用通行密钥、GitHub、Google 或密码登录，只能用你分配给他的项目。管理员账号默认要通行密钥，或密码加验证码，令牌 5 分钟就到期。",
        alt: "检查邀请的窗口，列出新账号和项目权限",
        link: "邀请成员",
      },
      en: {
        title: "Everyone signs in with their own account",
        body: "Members sign in with a passkey, GitHub, Google or a password, and use only the projects you give them. Admin accounts need a passkey, or a password and a code, by default, and their tokens last 5 minutes.",
        alt: "Invitation review dialog showing the new account and project permissions",
        link: "Invite members",
      },
    },
  },
  {
    icon: "server",
    shot: "cluster",
    doc: "cluster/nodes",
    words: {
      "zh-TW": {
        title: "主機快出問題時會先提醒你",
        body: "Kubernetes 版本快停止支援、主機的記憶體或磁碟快用完，叢集頁都會提醒你。加主機、維護和移除主機，都有一步一步的說明。",
        alt: "叢集頁的「需要處理」：Kubernetes 1.34 即將終止支援，vps-1 的磁碟已用 88%",
        link: "新增和維護主機",
      },
      "zh-CN": {
        title: "主机快出问题时会先提醒你",
        body: "Kubernetes 版本快停止支持、主机的内存或磁盘快用完，集群页都会提醒你。添加主机、维护和移除主机，都有一步一步的说明。",
        alt: "集群页的“需要处理”：Kubernetes 1.34 即将终止支持，vps-1 的磁盘已用 88%",
        link: "添加和维护主机",
      },
      en: {
        title: "Warned before your server runs short",
        body: "The cluster page warns you when your Kubernetes version nears its end of support, or a server is running low on memory or disk. Adding, maintaining and removing servers each come with step-by-step instructions.",
        alt: "Needs attention on the cluster page: Kubernetes 1.34 nears its end of support, and the disk of vps-1 is 88% full",
        link: "Add and maintain servers",
      },
    },
  },
]

export const chaptersTitle: Record<SiteLocale, string> = {
  "zh-TW": "從安裝到日常維護",
  "zh-CN": "从安装到日常维护",
  en: "From install to everyday upkeep",
}
