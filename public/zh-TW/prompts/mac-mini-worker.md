# 把 Mac mini 加入現有的叢集

把這份文件交給 Claude Code 或 Codex，在要加入的那台 Mac mini 上執行。叢集要先照[把 Mac mini 變成叢集](https://oss.zeabur.com/zh-TW/prompts/mac-mini.md)建好。

---

## 給 Agent 的指示

我要把我的 Mac mini 加入團隊的 Zeatend K3s 叢集，角色 worker。節點名稱 <node-name> 先問我。
每一步先說明要做什麼；會改動系統的指令，先問我，我同意才執行。

VM 資源（先問我，附上建議值；不合理時先問我，不要自己猜）：
- CPU：<核數>
- 記憶體：<GiB>
- 磁碟：<GiB>

背景：
- 叢集用 Zeatend 裝 K3s，節點之間走 Tailscale（K3s 內建整合）。
- 我的 Mac 不直接跑 K3s，而是在 Lima 的 Ubuntu 26.04 VM（vz）裡跑。
- 管理員另外給我兩樣機密：Tailscale auth key，和 zeatend-config.yaml（內含 join token）。
- 機密不要印出來，也不要要我貼進對話。

步驟：
1. 檢查我的 Mac：Apple silicon；記憶體至少 2 GiB，且不超過 Mac 總記憶體減 2 GiB；磁碟剩餘夠用。不合理就回頭問我。
2. 沒有 Homebrew 時，請我照 https://brew.sh 自己安裝。然後執行 brew install lima。
3. 把檔案最後的 YAML 存成 ~/zeabur-vm/<node-name>.yaml，cpus、memory、disk 換成我指定的值，
   再執行 limactl start --tty=false --name=<node-name> ~/zeabur-vm/<node-name>.yaml。
   第一次要下載約 1 GB 的映像，請耐心等。
4. 叫我把 zeatend-config.yaml 放在 ~/zeabur-join/，權限 600。用 limactl copy 複製進 VM，
   存成 /etc/zeatend/config.yaml（root、權限 600）。檢查它：distribution 是 k3s，
   有 join.server（形如 https://100.x.x.x:6443），role 是 worker。
   沒有 host.nodeName 時，加上 host: {nodeName: <node-name>}。顯示內容時，把 token 那行遮掉。
5. 叫我在自己的 Terminal（不是你執行）貼 Tailscale auth key：
     read -rs KEY
     printf 'name=tailscale,joinKey=%s,extraArgs=--snat-subnet-routes=false\n' "$KEY" | limactl shell <node-name> sudo install -D -m 0600 /dev/stdin /etc/rancher/k3s/vpn-auth
     unset KEY
   你再用 limactl shell <node-name> 檢查：檔案存在、權限 600，joinKey 的值開頭是 tskey-auth-。
   只印出這 11 個字元，不印其他部分：
     limactl shell <node-name> sudo sed -n 's/.*joinKey=\([^,]*\).*/\1/p' /etc/rancher/k3s/vpn-auth | cut -c1-11
   開頭不對時，叫我重貼。
6. 在 VM 內寫 /etc/rancher/k3s/config.yaml.d/90-local.yaml，內容一行：
   vpn-auth-file: /etc/rancher/k3s/vpn-auth
7. 在 VM 內從 github.com/zeabur-oss/zeatend 的 release 下載和主節點相同版本的 Zeatend（linux-arm64，版本先問我），
   核對 SHA256SUMS 後安裝到 /usr/local/bin。
8. 執行 sudo zeatend plan，把結果給我看。plan 可能顯示到 server 的埠不通，
   因為此時 VM 還沒進 tailnet；若出現，先告訴我，不要自己決定。我同意後再 sudo zeatend apply。
9. 節點 Ready 後，執行 sudo tailscale set --hostname=<node-name>。
10. 清理 ~/zeabur-join 裡的檔案，並告訴我：節點名稱、VM 資源、Tailscale 位址（tailscale ip -4）。

VM 設定檔（步驟 3 用）：

base: template:ubuntu-26.04
vmType: vz
cpus: <核數>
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
