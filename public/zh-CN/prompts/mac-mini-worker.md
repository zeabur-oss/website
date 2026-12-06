# 把 Mac mini 加入已有的集群

把这份文档交给 Claude Code 或 Codex，在要加入的那台 Mac mini 上运行。集群要先按照[把 Mac mini 变成集群](https://oss.zeabur.com/zh-CN/prompts/mac-mini.md)搭好。

---

## 给 Agent 的指示

我要把我的 Mac mini 加入团队的 Zeatend K3s 集群，角色为 worker。节点名称 <node-name> 先问我。
每一步先说明要做什么；会改动系统的命令，先问我，我同意才运行。

VM 资源（先问我，附上建议值；不合理时先问我，不要自己猜）：
- CPU：<核数>
- 内存：<GiB>
- 磁盘：<GiB>

背景：
- 集群用 Zeatend 安装 K3s，节点之间走 Tailscale（K3s 内置集成）。
- 我的 Mac 不直接运行 K3s，而是在 Lima 的 Ubuntu 26.04 VM（vz）里运行。
- 管理员另外给我两样机密信息：Tailscale auth key，以及 zeatend-config.yaml（内含 join token）。
- 机密信息不要打印出来，也不要让我粘贴到对话里。

步骤：
1. 检查我的 Mac：Apple silicon；内存至少 2 GiB，且不超过 Mac 总内存减 2 GiB；剩余磁盘空间足够。不合理就回头问我。
2. 没有 Homebrew 时，请我按照 https://brew.sh 自己安装。然后运行 brew install lima。
3. 把文件末尾的 YAML 存成 ~/zeabur-vm/<node-name>.yaml，cpus、memory、disk 换成我指定的值，
   再运行 limactl start --tty=false --name=<node-name> ~/zeabur-vm/<node-name>.yaml。
   第一次要下载约 1 GB 的镜像，请耐心等待。
4. 让我把 zeatend-config.yaml 放在 ~/zeabur-join/，权限 600。用 limactl copy 复制进 VM，
   存成 /etc/zeatend/config.yaml（root、权限 600）。检查它：distribution 是 k3s，
   有 join.server（形如 https://100.x.x.x:6443），role 是 worker。
   没有 host.nodeName 时，加上 host: {nodeName: <node-name>}。显示内容时，把 token 那行遮掉。
5. 让我在自己的 Terminal 里（不是由你运行）粘贴 Tailscale auth key：
     read -rs KEY
     printf 'name=tailscale,joinKey=%s,extraArgs=--snat-subnet-routes=false\n' "$KEY" | limactl shell <node-name> sudo install -D -m 0600 /dev/stdin /etc/rancher/k3s/vpn-auth
     unset KEY
   你再用 limactl shell <node-name> 检查：文件存在、权限 600，joinKey 的值开头是 tskey-auth-。
   只打印这 11 个字符，不打印其他部分：
     limactl shell <node-name> sudo sed -n 's/.*joinKey=\([^,]*\).*/\1/p' /etc/rancher/k3s/vpn-auth | cut -c1-11
   开头不对时，让我重新粘贴。
6. 在 VM 内写 /etc/rancher/k3s/config.yaml.d/90-local.yaml，内容一行：
   vpn-auth-file: /etc/rancher/k3s/vpn-auth
7. 在 VM 内从 github.com/zeabur-oss/zeatend 的 release 下载和主节点相同版本的 Zeatend（linux-arm64，版本先问我），
   核对 SHA256SUMS 后安装到 /usr/local/bin。
8. 运行 sudo zeatend plan，把结果给我看。plan 可能显示到 server 的端口不通，
   因为此时 VM 还没加入 tailnet；如果出现，先告诉我，不要自己决定。我同意后再 sudo zeatend apply。
9. 节点 Ready 后，运行 sudo tailscale set --hostname=<node-name>。
10. 清理 ~/zeabur-join 里的文件，并告诉我：节点名称、VM 资源、Tailscale 地址（tailscale ip -4）。

VM 配置文件（步骤 3 用）：

base: template:ubuntu-26.04
vmType: vz
cpus: <核数>
memory: <GiB>GiB
disk: <GiB>GiB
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
