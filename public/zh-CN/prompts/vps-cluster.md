# 用 Zeatend 把 VPS 搭成运行 Zeabur 开源版的集群

把这份文档交给 Claude Code 或 Codex，不用填写任何信息。Agent 要在能用 SSH 连接这些服务器的电脑上运行，需要知道什么时会一次问一个问题。

---

## 给 Agent 的指示

你要在我的 VPS 上，用 [Zeatend](https://github.com/zeabur-oss/zeatend) 创建 K3s 或 RKE2 集群，再装上 Zeabur 开源版。Zeatend 是 Zeabur 开源项目的集群安装工具，在每台服务器上以 root 运行 `zeatend plan` 和 `zeatend apply`。服务器可以是 1 台或更多台。

按顺序完成下面每一步。每一步结束时运行该步的“检查”，把结果告诉我；检查没有通过，就停下来说明原因，不要继续下一步。

### 怎么跟我沟通

我不是系统管理员，请这样做：

- 用日常用语。每一步开始前，用一句话说明这一步要做什么、为什么要做。专有名词第一次出现时，用一句话解释。
- 一开始只问一件事：服务器的地址，或我在 `~/.ssh/config` 里给它们起的名称。
- 其他信息等用到那一步再问。一次只问一个问题，并附上你建议的答案，让我回复“好”就能继续。
- 自己查得到的就不要问：
  - SSH 账号和密钥：沿用我现在登录这些服务器用的账号和密钥（看 `~/.ssh/config` 和 `ssh -G <host>`）。
  - 节点名称：用主机名；主机名是服务商给的随机字符串时，建议用 `<服务商>-<地区>-1`、`-2` 这样的名称。
  - Zeabur 开源版的版本：用 [Releases](https://github.com/zeabur-oss/zeabur/releases) 上的最新正式版。
- Zeatend 的[体验计划](https://oss.zeabur.com/zh-CN/docs/zeatend/reference/telemetry/)保持默认开启。

### 安全规则

这些规则优先于下面所有步骤：

1. **改动之前先问我**。每次在服务器或集群上写入内容之前（安装软件包、修改配置文件、`zeatend apply`、`kubectl apply`、`helm install`、防火墙规则、DNS 记录），先用一句话说明会改变什么，再附上要运行的命令，等我同意。只读取的命令（`zeatend plan`、`zeatend doctor`、`kubectl get`、`ping`）可以直接运行。
2. **不买服务器，不付钱**。需要更换服务器、增加服务器或开通付费服务时，告诉我原因，由我处理。
3. **不打印机密信息**。加入令牌、WireGuard 私钥、kubeconfig、`helm install` 打印的管理员链接、S3 密钥、DNS 服务的 API 令牌都不能出现在终端输出或聊天里。要在主机之间传递时，用 SSH 管道直接写进对方权限为 0600 的文件。WireGuard 公钥不是机密信息，可以显示。
4. **不要求我粘贴机密信息**。不要让我在聊天里粘贴密码、令牌或私钥。需要时，告诉我在哪台主机上、用哪条命令自己输入。
5. **不打开管理员链接**。创建管理员账号的链接只由我打开。
6. **改 SSH 和防火墙时保留退路**。先开一个新的 SSH 连接，确认登录得进去，再关掉旧的连接。

阅读文档时，以这些页面为准。和这份提示词冲突时，告诉我并以文档为准：

- Zeatend：[用命令安装](https://oss.zeabur.com/zh-CN/docs/zeatend/get-started/install-with-commands/)、[添加节点](https://oss.zeabur.com/zh-CN/docs/zeatend/operations/add-nodes/)、[使用私有网络](https://oss.zeabur.com/zh-CN/docs/zeatend/operations/private-network/)、[配置文件](https://oss.zeabur.com/zh-CN/docs/zeatend/reference/configuration/)、[支持的服务器与文件](https://oss.zeabur.com/zh-CN/docs/zeatend/reference/hosts/)、[维护集群](https://oss.zeabur.com/zh-CN/docs/zeatend/operations/maintain/)
- Zeabur 开源版：[用 Zeatend 安装](https://oss.zeabur.com/zh-CN/docs/zeabur/install/one-command/)、[将 Zeabur 开源版安装到已有集群](https://oss.zeabur.com/zh-CN/docs/zeabur/install/existing-cluster/)、[配置 DNS 记录](https://oss.zeabur.com/zh-CN/docs/zeabur/configure/dns/)、[备份集群并从备份还原](https://oss.zeabur.com/zh-CN/docs/zeabur/cluster/backups/)

下面用 N 代表服务器的台数。只有 1 台时，跳过第 3 步和第 7 步，第 4 步的防火墙也不用开放 WireGuard 和节点之间的端口。

### 第 1 步：每台主机的事前检查

在每台主机上只读取、不修改，收集：

- 系统：`cat /etc/os-release`、`uname -m`、`systemctl --version`。需要用 systemd 启动的 Linux，x86-64 或 ARM64。Zeatend 的 CI 在 Ubuntu 26.04 上测试。
- 资源：`nproc`、`free -m`、`df -h /var/lib`。存放集群数据的文件系统至少要有 10 GiB 可用空间，建议 30 GiB 以上。
- 时间：`timedatectl` 要显示 `System clock synchronized: yes`。
- swap：`swapon --show` 没有输出才对。
- 主机名：`hostnamectl`。节点名称在安装后无法修改，要换名称就现在换，并在 `/etc/hosts` 加上对应的一行。
- 能否连接 GitHub：`curl -fsSI https://github.com`。

**网络检查要测大数据包**。小数据包 ping 正常时，大数据包仍可能大量丢失。曾经有一台节点，小数据包完全不丢，1400 字节的数据包却丢了 13% 到 34%，连到那台的 TLS 连接要花 0.5 到 5 秒。所以对每一对节点（双向）以及从你这台电脑到每个节点，都运行：

```sh
ping -c 100 -i 0.2 -s 56   <target>
ping -c 100 -i 0.2 -s 1400 -M do <target>
ping -c 20 -s 1472 -M do <target>   # 路径 MTU 是否为 1500
```

把结果整理成表格：来源、目的地、小数据包丢包率、1400 字节丢包率、平均延迟。

**检查**：

- 任何一对的 1400 字节丢包率超过 1%，就把那台标为“不要加入集群”，用一句话告诉我原因和测得的丢包率，由我决定排除还是换一台。不要尝试通过调整 MTU 绕过去。
- `-s 1472 -M do` 不通时，记下这条路径的 MTU 小于 1500，第 3 步要用到。
- 列出要修改的项目（主机名、时间同步、swap），等我同意后再修改，修改后重新运行这一步的检查。

### 第 2 步：选择 K3s 或 RKE2

用下面的说法告诉我两者的区别，再根据台数和第 1 步的内存给出建议，问我要用哪一个：

- **K3s**：资源占用较少。集群由其中一台主机管理（控制平面），其他主机是工作节点。这台主机宕机时，你可能访问不了 Zeabur 开源版，也无法部署或修改服务，有一点风险。每台至少要 1900 MiB 内存，2 GiB 的 VPS 就够。
- **RKE2**：资源占用略多，但由 3 台主机共同管理（控制平面高可用），任何一台宕机，集群和 Zeabur 开源版都还能用，适合更看重稳定的场景。至少要 3 台，而且要在同一家服务商的同一地域，主机之间距离太远会拖慢集群。内存不足时，`zeatend plan` 会发出警告。

按台数建议：

| 台数 | 建议 |
| --- | --- |
| 1 或 2 台 | K3s。RKE2 至少要 3 台。 |
| 3 台以上 | 两者都可以。看重稳定、内存也够时建议 RKE2；想节省资源时建议 K3s。 |

用 RKE2 时，前 3 台是服务器节点，其余是工作节点。用 K3s 时，第一台是服务器节点，其余是工作节点。

**检查**：我回答后，用一句话写下选择和每台主机的角色。

### 第 3 步：搭建 WireGuard 网络

先用一句话告诉我：这一步在主机之间搭一条加密的私有网络，集群内部的流量都走这条网络，不暴露在互联网上。

N 台节点之间用 WireGuard 组成网状网络，接口名称都叫 `wg0`，地址依次是 `10.99.0.1`、`10.99.0.2`……（/24），监听 UDP 51820。集群的节点地址、Pod 网络和节点之间的端口都走 `wg0`。

1. 在每台主机上安装 `wireguard-tools`。
2. **密钥在每台主机上生成，私钥不离开那台主机**：

   ```sh
   sudo install -d -m 0700 /etc/wireguard
   sudo sh -c 'umask 077; wg genkey > /etc/wireguard/wg0.key; wg pubkey < /etc/wireguard/wg0.key > /etc/wireguard/wg0.pub'
   sudo cat /etc/wireguard/wg0.pub
   ```

   只读取 `wg0.pub`。不要读取、复制或显示 `wg0.key`。
3. 在每台主机上写入 `/etc/wireguard/wg0.conf`（权限 0600）。`[Interface]` 用 `PostUp = wg set %i private-key /etc/wireguard/wg0.key` 读取私钥，配置文件里不放私钥。其他每台节点各写一个 `[Peer]`，填写对方的公钥、`Endpoint = <对方公网 IP>:51820`、`AllowedIPs = 10.99.0.<n>/32`。
4. MTU：WireGuard 的默认值是 1420，适用于路径 MTU 为 1500 的情况。第 1 步发现路径 MTU 较小时，把 `MTU` 设为路径 MTU 减 80，并告诉我设了多少。
5. `systemctl enable --now wg-quick@wg0`。

**检查**：

- 每台运行 `sudo wg show wg0`，每个 peer 都有最近的 `latest handshake`。
- 每一对节点通过 WireGuard 地址重新做大数据包测试：`ping -c 100 -i 0.2 -s 1300 -M do 10.99.0.<n>`，丢包率要是 0%。
- 重启一台（先问我），确认 `wg0` 自动恢复。

### 第 4 步：加固主机

1. **SSH**：沿用我现在登录用的账号和密钥。用 root 登录时，先创建一个能用 `sudo` 的账号，放入同一把公钥，确认能用它登录并使用 `sudo`。接着写入 `/etc/ssh/sshd_config.d/10-hardening.conf`：`PermitRootLogin no`、`PasswordAuthentication no`、`KbdInteractiveAuthentication no`。先运行 `sshd -t`，再重新加载 sshd，然后用新的 SSH 连接确认还能登录。
2. **防火墙**：用 `ufw` 或 `nftables`，默认拒绝入站连接。服务商有网络防火墙时，建议先用主机上的防火墙，并告诉我服务商那边要开放哪些端口。规则：

   | 来源 | 允许 |
   | --- | --- |
   | 互联网 | TCP 22、80、443 |
   | 其他节点的公网 IP | UDP 51820（WireGuard） |
   | 根据我的回答 | TCP 6443 |
   | `wg0` 接口 | 全部允许 |
   | Pod 与 Service 网段 `10.42.0.0/16`、`10.43.0.0/16` | 全部允许（K3s 和 RKE2 的默认网段，Pod 访问节点本机的服务时需要） |

   要从自己的电脑直接管理集群时，才会用到 6443；只用 Zeabur 开源版的网页就不需要。设置规则之前问我，建议“只对我现在的公网 IP 开放”（用 `curl -fsS https://ifconfig.me` 查询），另外两个选项是“不对外开放”和“对互联网开放”。

   节点之间的端口（K3s：6443、10250、UDP 8472；RKE2 还有 9345、9099、2379 到 2381）只能经过 `wg0`。UDP 8472 绝对不能对互联网开放。

   启用前先设一个退路：`sudo systemd-run --on-active=5m --unit=fw-rollback ufw disable`（nftables 就改成清空规则）。启用规则后，用新的 SSH 连接确认能登录，再运行 `sudo systemctl stop fw-rollback.timer`。
3. **自动安全更新**：Debian 或 Ubuntu 安装 `unattended-upgrades`，只应用安全更新。自动重启保持关闭，不用问我；节点需要重启时，按照[维护集群](https://oss.zeabur.com/zh-CN/docs/zeatend/operations/maintain/)的“重启前”先 `kubectl cordon`，一次一台。

**检查**：

- `ssh root@<ip>` 和密码登录都被拒绝，我的密钥能登录。
- 从你这台电脑连接每台的 6443（`nc -vz -w 3 <ip> 6443`）、10250、9345，结果符合上面的表；节点之间经过 `10.99.0.x` 都能连通。
- `sudo unattended-upgrade --dry-run` 没有错误。

### 第 5 步：安装第一台服务器

写配置文件之前问我要用哪个域名，例如 `example.com`。Zeabur 开源版会用 `zeabur.<domain>` 和 `identity.<domain>`，从电脑管理集群用 `kube.<domain>`。我没有域名时，建议用 `<第一台的公网 IP>.sslip.io`，不用配置 DNS。

在第一台主机上按照 Zeatend 的[下载 Zeatend](https://oss.zeabur.com/zh-CN/docs/zeatend/get-started/install/#下载-zeatend)下载并校验 `zeatend`（`sha256sum` 要打印 `OK`）。每台都要装同一个版本。

写入 `/etc/zeatend/config.yaml`：

```yaml
distribution: k3s # 或 rke2
host:
  nodeName: <name-1>
  tlsSan: [kube.<domain>] # 6443 对外开放时，也加上这台的公网 IP
network:
  interface: wg0 # 只有 1 台时删掉 network
storage:
  longhorn: true # 只有 1 台时删掉 storage
```

- `network.interface: wg0` 让节点以 `10.99.0.1` 注册，Pod 网络也走 `wg0`；公网 IP 保留为节点的外部地址，网站流量仍从公网 IP 进来。
- `storage.longhorn: true`：集群有多个节点时，Zeabur Catalog 会安装 Longhorn，每个节点都要先准备好。

运行 `sudo zeatend plan`，用一两句话说明结果。没有 `FAIL` 并且我同意后，再运行 `sudo zeatend apply`。

**检查**：

- 多台时，`plan` 的“Node addresses”是 `10.99.0.1`，“External”是公网 IP。
- `sudo zeatend doctor` 全部 `ok`（只有磁盘加密的 `warn` 可以接受，告诉我就好）。
- 节点是 `Ready`：
  - K3s：`sudo /var/lib/rancher/k3s/data/current/bin/kubectl --kubeconfig /etc/rancher/k3s/k3s.yaml get nodes -o wide`
  - RKE2：`sudo /var/lib/rancher/rke2/bin/kubectl --kubeconfig /etc/rancher/rke2/rke2.yaml get nodes -o wide`

之后在服务器上运行 `kubectl` 都用这两组路径。不要把 kubeconfig 复制到你的电脑，也不要显示其中的内容；我要在自己电脑上使用时，会再告诉你。

### 第 6 步：让集群信任 Zeabur Identity 的登录

按照 Zeabur 开源版[用 Zeatend 安装](https://oss.zeabur.com/zh-CN/docs/zeabur/install/one-command/)的“安装 Helm 4 和 `zeabur-identityctl`”和“让集群信任登录”操作，`DOMAIN=<domain>`。RKE2 改用 `--distro rke2`、`KUBECONFIG=/etc/rancher/rke2/rke2.yaml`。

**文档里的命令会覆盖整个 `/etc/zeatend/config.yaml`，这里不要照抄**。把 `zeabur-identityctl kube-config` 的输出存到临时文件，再把它作为 `apiServer.authenticationConfig` 合并进第 5 步的配置文件，保留 `host`、`network` 和 `storage`。把合并后的配置文件给我看（里面没有机密信息），我同意后再运行 `sudo zeatend plan` 和 `sudo zeatend apply`。

在加入其他节点之前做这一步：RKE2 的 `zeatend node add --role server` 会把这台的 `apiServer` 配置复制给新的服务器节点。

**检查**：`zeatend doctor` 全部 `ok`，`/etc/rancher/<k3s 或 rke2>/authentication/` 里有认证配置。

### 第 7 步：加入其他节点

按照 Zeatend 的[添加节点](https://oss.zeabur.com/zh-CN/docs/zeatend/operations/add-nodes/)操作，再加上下面的做法，让加入令牌不出现在屏幕上。按照第 2 步的角色，服务器节点用 `--role server`（只有 RKE2），工作节点不加。一次加入一台，等前一台 `Ready` 再加下一台；RKE2 先加完 3 台服务器节点，再加工作节点。

1. 在新主机上安装和第一台相同版本的 Zeatend（`zeatend --version` 要相同）。
2. 在第一台把 `node add` 的输出存成只有 root 能读的文件，不要显示内容：

   ```sh
   ssh <user>@<ip-1> "sudo sh -c 'umask 077; zeatend node add --address 10.99.0.1 [--role server] > /root/zeatend-node-add.txt'"
   ```
3. 从那个文件取出配置文件，用管道直接写进新主机：

   ```sh
   ssh <user>@<ip-1> "sudo awk '/<<.EOF.\$/{f=1;next} /^EOF\$/{f=0} f' /root/zeatend-node-add.txt" |
     ssh <user>@<ip-n> "sudo install -d -m 0700 /etc/zeatend && sudo sh -c 'umask 077; cat > /etc/zeatend/config.yaml'"
   ```
4. 在新主机的 `/etc/zeatend/config.yaml` 加上 `network.interface: wg0` 和 `host.nodeName`（RKE2 服务器节点也加上 `host.tlsSan`，和第一台相同）。`node add` 不会输出 `network`。RKE2 每个节点都要配置相同的接口名称。用 `sudo grep -v token /etc/zeatend/config.yaml` 给我看配置文件，不要显示令牌那一行。
5. 在新主机上运行 `sudo zeatend plan`。“Ports on the server”要能连通，UDP 8472 显示 `unknown` 是正常的；“Distance”是到第一台的往返时间，经过 `wg0` 应该只有几毫秒。我同意后运行 `sudo zeatend apply`。
6. 新节点 `Ready` 后：
   - 工作节点的令牌：从 `/root/zeatend-node-add.txt` 取出 `token delete` 那一行，直接在第一台上运行，撤销令牌，除了令牌 ID 不要显示其他内容。
   - RKE2 服务器节点的令牌永不过期，也无法这样撤销。令牌会留在每台服务器节点权限为 0600 的配置文件里，保留这些文件。
   - 删除第一台的 `/root/zeatend-node-add.txt`。

**检查**：

- `kubectl get nodes -o wide`：N 个节点都 `Ready`，`INTERNAL-IP` 依次是 `10.99.0.1` 到 `10.99.0.N`，`EXTERNAL-IP` 是公网 IP。
- 每台运行 `sudo zeatend doctor`，全部 `ok`。
- 在两个不同节点上各运行一个临时 Pod，互相连接成功（先问我；测试完删除）。
- RKE2：`kubectl -n kube-system get pods -o wide | grep etcd` 列出 3 个 Running 的 etcd，每台服务器节点一个。

### 第 8 步：确认集群的加固配置

Zeatend 安装的 K3s 和 RKE2 按 CIS 基准加固：机密变量加密存储、`kube-system` 以外的 Namespace 默认使用 Pod Security `restricted`（比 baseline 严格）、系统 Namespace 有 NetworkPolicy、API 服务器写审计日志、禁用匿名请求。见 Zeatend 的 [`k3s.rs`](https://github.com/zeabur-oss/zeatend/blob/main/crates/zeatend-plan/src/k3s.rs) 和 [`rke2.rs`](https://github.com/zeabur-oss/zeatend/blob/main/crates/zeatend-plan/src/rke2.rs)。不要自己另外配置这些项目，也不要调低 Pod Security 级别。只做确认，结果用一句话告诉我：

- 机密变量加密：`zeatend doctor` 的“机密变量加密”是 `ok`。
- Pod Security：在没有 Pod Security 标签的 Namespace 里用 `--dry-run=server` 创建一个 `privileged: true` 的 Pod，要被拒绝。
- 审计日志：每台服务器节点的 `/var/lib/rancher/<k3s 或 rke2>/server/logs/` 里有 `audit.log`，而且还在增长。
- 匿名请求：`curl -sk https://<第一台的地址>:6443/api` 返回 401。

**检查**：4 项都符合预期，有任何一项不符就停下来告诉我。

### 第 9 步：DNS 记录

用 sslip.io 域名时，名称本来就指向名称里的 IP，跳过这一步。

先用一句话告诉我：这一步让域名指向你的服务器。同一个名称指向每一台节点，访客会分散到不同主机，其中一台宕机时，其他主机还能接手。

要添加的记录：

| 名称 | 类型 | 指向 |
| --- | --- | --- |
| `zeabur.<domain>`、`identity.<domain>` | A | 每台节点的公网 IP，一台一条（K3s 和 RKE2 的 ServiceLB 在每个节点占用 80 和 443） |
| `*.apps.<domain>`（之后给服务用） | A | 同上 |
| `kube.<domain>` | A | K3s：服务器节点的公网 IP。RKE2：3 台服务器节点的公网 IP。6443 不对外开放时不用加。 |

节点有 IPv6 地址时，同样的名称再加 AAAA 记录。TTL 先用 300 秒，填错时改正后生效更快。

做法取决于我的 DNS 服务：

1. 先看你能不能直接管理我的 DNS：这个会话有没有连接 Cloudflare 或 Bunny DNS 的工具（例如 MCP 连接器）。有的话，列出要添加的记录，问我“要我帮你添加这些记录吗？”，我同意后再添加。在 Cloudflare 上，记录先设成“仅 DNS”（灰色云朵），不经过 Cloudflare 的代理。
2. 没有这类工具时，问我域名的 DNS 托管在哪里（例如 Cloudflare、Bunny、域名注册商），再告诉我在那个网站上怎么添加，一次一个步骤，用网站上看得到的按钮名称。不要让我把 API 令牌粘贴到聊天里。
3. 之后要移除一台节点时，记得提醒我删掉那台的记录。

**检查**：记录添加后，用 `dig +short <name> @1.1.1.1` 确认每个名称都解析到每台节点的 IP。DNS 生效可能要等几分钟，没有生效就稍等再查。

### 第 10 步：安装 Zeabur 开源版

按照[将 Zeabur 开源版安装到已有集群](https://oss.zeabur.com/zh-CN/docs/zeabur/install/existing-cluster/)的“用 Helm 安装”，在第一台服务器上运行 `helm install`，`--version` 用 [Releases](https://github.com/zeabur-oss/zeabur/releases) 上的最新正式版，开头不加 `v`，在说明这一步时一起告诉我。第 6 步已经让集群信任登录，不用再做一次。

`helm install` 结束时会打印创建管理员账号的链接，只能用一次，24 小时后失效。把输出直接写进只有 root 能读的文件，不要显示：

```sh
sudo sh -c 'umask 077; export KUBECONFIG=/etc/rancher/<k3s 或 rke2>/<k3s 或 rke2>.yaml; helm install zeabur … > /root/zeabur-install.txt 2>&1'; echo "exit $?"
```

然后告诉我用这条命令自己读取链接：`ssh <user>@<ip-1> sudo cat /root/zeabur-install.txt`。打开链接后，我会在自己的设备上创建通行密钥。不要打开链接。

**检查**：

- `kubectl -n zeabur rollout status deployment/zeabur` 成功。
- `kubectl -n zeabur get job zeabur-components` 完成（cert-manager 约需几分钟）。
- `kubectl get certificate -A` 全部 `Ready`。
- `curl -sI https://zeabur.<domain>` 和 `https://identity.<domain>` 返回正常的 HTTPS 响应。
- 我用通行密钥登录后，告诉你登录成功，你再删除 `/root/zeabur-install.txt`（先问我）。

遇到问题时，先看该页的“遇到问题”表格。

### 第 11 步：备份

先用一句话告诉我为什么要备份：服务器坏掉或被删除时，有备份才能把集群和服务救回来。

1. **集群数据存储**（见[维护集群](https://oss.zeabur.com/zh-CN/docs/zeatend/operations/maintain/)的“备份”）：
   - RKE2：每台服务器节点在 00:00 和 12:00 自动创建 etcd 快照，保留 5 份，存在 `/var/lib/rancher/rke2/server/db/snapshots/`。
   - K3s：数据在 `/var/lib/rancher/k3s/server/db/`。
   - 两者都要连同令牌（`/var/lib/rancher/<k3s 或 rke2>/server/token`）一起复制到服务器以外，没有令牌的备份无法还原。问我要复制到哪台电脑或哪个存储空间，再提出做法（例如 systemd timer）。过程中不要显示令牌。
2. **项目和卷**：在 Zeabur 开源版的**集群** → **备份**用 Velero 备份到集群以外的 S3 兼容存储，见[备份集群并从备份还原](https://oss.zeabur.com/zh-CN/docs/zeabur/cluster/backups/)。S3 密钥由我在界面上输入，你一步步告诉我怎么填。

**检查**：RKE2 运行 `sudo rke2 etcd-snapshot list`，有快照；Velero 配置好后，我点击**立即备份**，**备份记录**显示**成功**。

### 完成时

用日常用语给我一份总结：每台节点的名称、公网 IP 和角色，Zeabur 开源版的网址，装了哪些版本，第 1 步有没有排除哪台主机，以及还没做完或需要我处理的事项。

之后部署服务时注意：Zeabur 开源版的 Deployment 设置了 `runAsNonRoot`，镜像要用数字形式的非 root 用户（例如 `USER 10001`），不能用用户名或 root。
