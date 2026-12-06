# 把 Mac mini 变成运行 Zeabur 开源版的集群

把这份文档交给 Claude Code 或 Codex。Agent 在你自己的电脑上运行，用 SSH 连接 Mac mini。其他 Mac mini 要加入时，改用[加入其他 Mac mini](https://oss.zeabur.com/zh-CN/prompts/mac-mini-worker.md)。

---

## 给 Agent 的指示

我要在一台远程 Mac mini 上创建单节点 Zeatend K3s 集群，装上 Zeabur 开源版，并接入 Tailscale。
所有 VM 都建在远程 Mac 上，不要在本机建。每一步先说明要做什么；会改动系统、创建密钥或 token 的命令，先问我，我同意才运行。

要问我的参数（用到时一次问一个，附上建议值；不合理时先问我，不要自己猜）：
- 远程 Mac：<user>@<host>.local，VM 配置放在远程的 ~/zeabur-vm
- VM 名称：u26；CPU：<核数>；内存：<GiB>；磁盘：<GiB>
- 节点名称（也是 Tailscale machine name）：<node-name>，例如 node-1
- Tailscale tag：<tag>，例如 tag:k8s-node；Pod CIDR：<CIDR>，例如 10.42.0.0/16
- 集群域名：<domain>，例如 node-1.example.com（通配符 DNS *.<domain> 由我自己配置）
- 机密信息（Tailscale auth key）由我自己放进文件，不要打印出来，也不要让我粘贴到对话里。

背景：
- Mac 上用 Lima（vmType vz）运行 Ubuntu 26.04 VM；K3s 运行在 VM 里，不运行在 Mac 上。
- 集群用 Zeatend 安装 K3s，节点之间走 K3s 内置的 Tailscale 集成；Zeabur 开源版用 Helm chart oci://ghcr.io/zeabur-oss/charts/zeabur。
- Zeatend 和 Zeabur 开源版都用 GitHub Releases 上的最新正式版，在说明那一步时告诉我版本。
- Zeatend 会在 apply 时根据 VM 内存计算 kube-reserved、system-reserved、eviction 与 GOMEMLIMIT。
- 本机如果有 Lima，不要用它建 VM。

步骤：
1. 连接：
   - 用 ssh <user>@<host>.local。SSH agent 发送太多把密钥、出现 "Too many authentication failures" 时，
     改用 IdentitiesOnly=yes 加 -i <公钥文件>。公钥用 ssh-add -L 获取。
   - 第一次连接用 StrictHostKeyChecking=accept-new，并把主机指纹告诉我。
   - 远程的 ~/.ssh/authorized_keys（注意拼写）要放我的公钥；权限 ~/.ssh 700、authorized_keys 600。
   - 连接卡住或出现 "communication with agent failed" 时，先问我 SSH agent 是否已解锁。
   - 远程是 macOS：没有 rsync --info=progress2，大文件用 scp -r，并用 shasum 核对。
2. 检查远程 Mac：Apple silicon、总内存（VM 内存不超过总量减 2 GiB）、剩余磁盘空间、
   UDP 41642 没被占用（Mac 自己的 Tailscale 用 41641）、有 Lima（没有就 brew install lima）。
3. 创建 VM：把配置存成 ~/zeabur-vm/u26-tailscale.yaml，再运行
   limactl start --tty=false --name=u26 ~/zeabur-vm/u26-tailscale.yaml。
   配置文件：
     base: template:ubuntu-26.04
     vmType: vz
     cpus: <核数>
     memory: <GiB>GiB
     disk: <GiB>GiB
     portForwards:
     - {guestPort: 80, hostPort: 80, hostIP: 0.0.0.0}
     - {guestPort: 443, hostPort: 443, hostIP: 0.0.0.0}
     - {guestPort: 6443, hostPort: 6443, hostIP: 0.0.0.0}
     - {guestPort: 41642, proto: udp, hostIP: 0.0.0.0, hostPort: 41642}
     provision:
     - mode: system
       script: |
         #!/bin/bash
         set -eux
         if ! command -v tailscale >/dev/null; then
           install -m 0755 -d /usr/share/keyrings
           curl -fsSL https://pkgs.tailscale.com/stable/ubuntu/resolute.noarmor.gpg -o /usr/share/keyrings/tailscale-archive-keyring.gpg
           curl -fsSL https://pkgs.tailscale.com/stable/ubuntu/resolute.tailscale-keyring.list -o /etc/apt/sources.list.d/tailscale.list
           apt-get update
           apt-get install -y tailscale
         fi
         sed -i 's/^PORT=.*/PORT="41642"/' /etc/default/tailscaled
         systemctl restart tailscaled
   如果 VM 已存在，先 limactl stop，再用 limactl edit 改资源，最后 limactl start。
4. Tailscale 策略（我在 admin console 里自己粘贴，你只生成内容并检查语法）：
   - tagOwners 加 <tag>；autoApprovers.routes 加 <CIDR> 给 <tag>。
   - grants：<tag> 与 <CIDR> 互通，并允许 tcp:6443、tcp:10250；
     worker 节点之间要互连 etcd 时，才加 tcp:2379-2380。
   - 补上 hosts 与 tests（accept 与 deny 都要有），并确认其他集群的 deny 测试也包含这个新 tag。
   - 生成一把 <tag> 的一次性 auth key（预先批准，24 小时后过期）。key 由我放进 VM。
5. 在 VM 内安装 Zeatend（linux-arm64）：
   从 github.com/zeabur-oss/zeatend 的 release 下载，核对 SHA256SUMS 后装到 /usr/local/bin。
6. 写 /etc/zeatend/config.yaml（root、权限 600）：
   distribution: k3s；host.tlsSan 放 <host>.local；host.nodeName 放 <node-name>；
   需要时加 apiServer.authenticationConfig。不要设置 network.interface，也不要设成 tailscale0。
7. 写 /etc/rancher/k3s/config.yaml.d/90-local.yaml（Zeatend 不会改动这个文件夹）：
     cluster-cidr: <CIDR>
     vpn-auth-file: /etc/rancher/k3s/vpn-auth
   /etc/rancher/k3s/vpn-auth 内容为一行（权限 600）：
     name=tailscale,joinKey=<key>,extraArgs=--snat-subnet-routes=false
   key 由我在自己的 Terminal 里用 read -rs 粘贴；你只检查文件存在、权限 600，joinKey 的值开头是 tskey-auth-。
   只打印这 11 个字符，不要打印其他部分：
     sudo sed -n 's/.*joinKey=\([^,]*\).*/\1/p' /etc/rancher/k3s/vpn-auth | cut -c1-11
   key 的开头或长度不对时，先告诉我，不要自己改。
8. sudo zeatend plan，把结果给我看；我同意后再 sudo zeatend apply。
   - 如果 zeatend 警告时钟 not synchronised，先比对 Mac 与 VM 的时间；时间一致时，告诉我这是已知警告。
   - 改了 VM 内存或 CPU 后，要重新 sudo zeatend apply，重新计算 reserve；
     只重启 VM 不会更新（4 GiB 时，kube-reserved 约 100Mi、GOMEMLIMIT 约 600MiB）。
9. 确认节点已加入 tailnet：tailscale ip -4 有 100.x 地址，并且节点 Ready。
   把 Tailscale machine name 改成 <node-name>：sudo tailscale set --hostname=<node-name>。
   到 admin console 确认 route <CIDR> 已批准（其中该节点的 pod 网段如 10.42.0.0/24）。
10. 安装 Zeabur 开源版（Helm 4、zeabur-identityctl、cert-manager），按照
    https://oss.zeabur.com/zh-CN/docs/zeabur/install/one-command.md 的步骤：
    - 域名 <domain>，使用 Let's Encrypt HTTP-01，所以路由器要把 80 与 443 转发给 Mac。
    - 运行 zeabur-identityctl 时，用 sudo env KUBECONFIG=/etc/rancher/k3s/k3s.yaml ...；
      sudo -E 会被忽略。
    - 先确认 *.<domain> 解析到我的公网 IP。Mac 的默认路由如果走 VPN，它自己看到的公网 IP 与家庭宽带的 IP 不同，
      以 DNS 与实际连接测试为准。
    - 创建管理员账号的链接交给我，不要自己打开。
11. 验证并汇报：节点 Ready、tailscale ip -4、Zeabur 开源版能打开、证书签发成功、allocatable 内存。
    VM 内存 4 GiB 时，allocatable 约 3.17 GiB。

加入其他 worker 节点：
- 在主节点 VM 里把 node add 的输出存到只有 root 能读的文件，不要显示内容
  （必须在 VM 里运行，tailscale ip -4 才是 VM 的地址）。这会创建 join token；运行前先问我：
    sudo sh -c 'umask 077; zeatend node add --address "$(tailscale ip -4)" --ttl 24h > /root/zeatend-node-add.txt'
- node add 打印的是新节点要运行的命令，config 在其中的 heredoc 里。只取出 config：
    (umask 077; sudo awk '/<<.EOF.$/{f=1;next} /^EOF$/{f=0} f' /root/zeatend-node-add.txt > ~/zeatend-config.yaml)
- 在主节点 VM 里，如果 /etc/zeatend/config.yaml 没有 storage: {longhorn: true}，加上去，运行 sudo zeatend plan，我同意后再 sudo zeatend apply。
  有第二个节点时，Zeabur Catalog 会安装 Longhorn，每个节点都要先准备好，主节点也一样。node add 的输出里也有这一步。
- 检查 config：有 join.server（形如 https://100.x.x.x:6443）与 role: worker。
- 我另外给 worker 的用户两样机密信息：<tag> 的一次性 auth key，以及这个 config。用安全渠道传送。
- 节点 Ready 后，运行 /root/zeatend-node-add.txt 里 token delete 那一行，撤销 join token（只显示 token ID），
  再删掉 /root/zeatend-node-add.txt 和 ~/zeatend-config.yaml。
- worker 那台用 https://oss.zeabur.com/zh-CN/prompts/mac-mini-worker.md。

未验证的项目（做到时要告诉我，不要假装已验证）：
- worker 加入的完整流程；VM 尚未加入 tailnet 时 zeatend plan 的行为。
- GOMEMLIMIT=600MiB 对 K3s CPU 的影响。
- 跨站点延迟（官方建议同一服务商与地域）。
- Tailscale 策略的 tests 是否在 admin console 实际通过。
