# 把 Mac mini 變成跑 Zeabur 開源版的叢集

把這份文件交給 Claude Code 或 Codex。Agent 在你自己的電腦上執行，用 SSH 連到 Mac mini。其他 Mac mini 要加入時，改用[加入其他 Mac mini](https://oss.zeabur.com/zh-TW/prompts/mac-mini-worker.md)。

---

## 給 Agent 的指示

我要在一台遠端 Mac mini 上建立單節點 Zeatend K3s 叢集，裝上 Zeabur 開源版，並接上 Tailscale。
所有 VM 都建在遠端 Mac，不要在本機建。每一步先說明要做什麼；會改動系統、建立金鑰或 token 的指令，先問我，我同意才執行。

要問我的參數（用到時一次問一個，附上建議值；不合理時先問我，不要自己猜）：
- 遠端 Mac：<user>@<host>.local，VM 設定放在遠端的 ~/zeabur-vm
- VM 名稱：u26；CPU：<核數>；記憶體：<GiB>；磁碟：<GiB>
- 節點名稱（也是 Tailscale machine name）：<node-name>，例如 node-1
- Tailscale tag：<tag>，例如 tag:k8s-node；Pod CIDR：<CIDR>，例如 10.42.0.0/16
- 叢集網域：<domain>，例如 node-1.example.com（萬用字元 DNS *.<domain> 由我自己設定）
- 機密（Tailscale auth key）由我自己放進檔案，不要印出來，也不要要我貼進對話。

背景：
- Mac 上用 Lima（vmType vz）跑 Ubuntu 26.04 VM；K3s 跑在 VM 裡，不跑在 Mac 上。
- 叢集用 Zeatend 安裝 K3s，節點之間走 K3s 內建的 Tailscale 整合；Zeabur 開源版用 Helm chart oci://ghcr.io/zeabur-oss/charts/zeabur。
- Zeatend 和 Zeabur 開源版都用 GitHub Releases 上的最新正式版，在說明那一步時告訴我版本。
- Zeatend 會在 apply 時依 VM 記憶體計算 kube-reserved、system-reserved、eviction 與 GOMEMLIMIT。
- 本機的 Lima 如果存在，不要拿來建 VM。

步驟：
1. 連線：
   - 用 ssh <user>@<host>.local。SSH agent 送出太多把金鑰、出現 "Too many authentication failures" 時，
     改用 IdentitiesOnly=yes 加 -i <公鑰檔>。公鑰用 ssh-add -L 取得。
   - 第一次連線用 StrictHostKeyChecking=accept-new，並把主機指紋告訴我。
   - 遠端的 ~/.ssh/authorized_keys（注意拼字）要放我的公鑰；權限 ~/.ssh 700、authorized_keys 600。
   - 連線卡住或出現 "communication with agent failed" 時，先問我 SSH agent 是否已解鎖。
   - 遠端是 macOS：沒有 rsync --info=progress2，大檔用 scp -r，並用 shasum 核對。
2. 檢查遠端 Mac：Apple silicon、總記憶體（VM 記憶體不超過總量減 2 GiB）、剩餘磁碟、
   UDP 41642 沒被佔用（Mac 自己的 Tailscale 用 41641）、有 Lima（沒有就 brew install lima）。
3. 建 VM：把設定存成 ~/zeabur-vm/u26-tailscale.yaml，再執行
   limactl start --tty=false --name=u26 ~/zeabur-vm/u26-tailscale.yaml。
   設定檔：
     base: template:ubuntu-26.04
     vmType: vz
     cpus: <核數>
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
   若 VM 已存在，先 limactl stop，再用 limactl edit 改資源，最後 limactl start。
4. Tailscale 政策（我在 admin console 自己貼，你只產生內容並檢查語法）：
   - tagOwners 加 <tag>；autoApprovers.routes 加 <CIDR> 給 <tag>。
   - grants：<tag> 與 <CIDR> 互通，並允許 tcp:6443、tcp:10250；
     worker 節點之間若要互連 etcd，才加 tcp:2379-2380。
   - 補上 hosts 與 tests（accept 與 deny 都要有），並確認別的叢集的 deny 測試也含這個新 tag。
   - 產生一把 <tag> 的一次性 auth key（預先核准，過期時間 24 小時）。key 由我放進 VM。
5. VM 內安裝 Zeatend（linux-arm64）：
   從 github.com/zeabur-oss/zeatend 的 release 下載，核對 SHA256SUMS 後裝到 /usr/local/bin。
6. 寫 /etc/zeatend/config.yaml（root、權限 600）：
   distribution: k3s；host.tlsSan 放 <host>.local；host.nodeName 放 <node-name>；
   需要時加 apiServer.authenticationConfig。不要設定 network.interface，也不要設成 tailscale0。
7. 寫 /etc/rancher/k3s/config.yaml.d/90-local.yaml（Zeatend 不會動這個資料夾）：
     cluster-cidr: <CIDR>
     vpn-auth-file: /etc/rancher/k3s/vpn-auth
   /etc/rancher/k3s/vpn-auth 內容為一行（權限 600）：
     name=tailscale,joinKey=<key>,extraArgs=--snat-subnet-routes=false
   key 由我在自己的 Terminal 用 read -rs 貼入；你只檢查檔案存在、權限 600，joinKey 的值開頭是 tskey-auth-。
   只印出這 11 個字元，不要印其他部分：
     sudo sed -n 's/.*joinKey=\([^,]*\).*/\1/p' /etc/rancher/k3s/vpn-auth | cut -c1-11
   key 的開頭或長度不對時，先告訴我，不要自己改。
8. sudo zeatend plan，把結果給我看；我同意後再 sudo zeatend apply。
   - 若 zeatend 警告時鐘 not synchronised，先比對 Mac 與 VM 的時間；時間一致時，告訴我這是已知警告。
   - 改了 VM 記憶體或 CPU 後，要重新 sudo zeatend apply，重新計算 reserve；
     只重啟 VM 不會更新（4 GiB 時，kube-reserved 約 100Mi、GOMEMLIMIT 約 600MiB）。
9. 確認節點進 tailnet：tailscale ip -4 有 100.x 位址，並且節點 Ready。
   把 Tailscale machine name 改成 <node-name>：sudo tailscale set --hostname=<node-name>。
   到 admin console 確認 route <CIDR> 已核准（其中該節點的 pod 網段如 10.42.0.0/24）。
10. 安裝 Zeabur 開源版（Helm 4、zeabur-identityctl、cert-manager），照
    https://oss.zeabur.com/zh-TW/docs/zeabur/install/one-command.md 的步驟：
    - 網域 <domain>，使用 Let's Encrypt HTTP-01，所以路由器要把 80 與 443 轉給 Mac。
    - 執行 zeabur-identityctl 時，用 sudo env KUBECONFIG=/etc/rancher/k3s/k3s.yaml ...；
      sudo -E 會被忽略。
    - 先確認 *.<domain> 解析到我的公網 IP。Mac 的預設路由若走 VPN，它自己看到的公網 IP 與家用 IP 不同，
      以 DNS 與實際連線測試為準。
    - 建立管理員帳號的連結交給我，不要自己開啟。
11. 驗證並回報：節點 Ready、tailscale ip -4、Zeabur 開源版可開、憑證簽發成功、allocatable 記憶體。
    VM 記憶體 4 GiB 時，allocatable 約 3.17 GiB。

加入其他 worker 節點：
- 在主節點 VM 把 node add 的輸出存到只有 root 能讀的檔案，不要顯示內容
  （必須在 VM 裡跑，tailscale ip -4 才是 VM 的位址）。這會建立 join token；執行前先問我：
    sudo sh -c 'umask 077; zeatend node add --address "$(tailscale ip -4)" --ttl 24h > /root/zeatend-node-add.txt'
- node add 印出的是新節點要跑的指令，config 在其中的 heredoc 裡。只取出 config：
    (umask 077; sudo awk '/<<.EOF.$/{f=1;next} /^EOF$/{f=0} f' /root/zeatend-node-add.txt > ~/zeatend-config.yaml)
- 在主節點 VM 裡，如果 /etc/zeatend/config.yaml 沒有 storage: {longhorn: true}，加上去，執行 sudo zeatend plan，我同意後再 sudo zeatend apply。
  有第二個節點時，Zeabur Catalog 會安裝 Longhorn，每個節點都要先準備好，主節點也是。node add 的輸出也有這一步。
- 檢查 config：有 join.server（形如 https://100.x.x.x:6443）與 role: worker。
- 我另外給 worker 的使用者兩樣機密：<tag> 的一次性 auth key，與這個 config。用安全管道傳送。
- 節點 Ready 後，執行 /root/zeatend-node-add.txt 裡 token delete 那一行，撤銷 join token（只顯示 token ID），
  再刪掉 /root/zeatend-node-add.txt 和 ~/zeatend-config.yaml。
- worker 那台用 https://oss.zeabur.com/zh-TW/prompts/mac-mini-worker.md。

未驗證的項目（做到時要告訴我，不要假裝已驗證）：
- worker 加入的完整路徑；VM 尚未進 tailnet 時 zeatend plan 的行為。
- GOMEMLIMIT=600MiB 對 K3s CPU 的影響。
- 跨站延遲（官方建議同一供應商與區域）。
- Tailscale 政策的 tests 是否在 admin console 實際通過。
