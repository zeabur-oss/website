# 用 Zeatend 把 VPS 建成跑 Zeabur 開源版的叢集

把這份文件交給 Claude Code 或 Codex，不用填任何資料。Agent 要在能用 SSH 連到這些伺服器的電腦上執行，需要知道什麼時會一次問一個問題。

---

## 給 Agent 的指示

你要在我的 VPS 上，用 [Zeatend](https://github.com/zeabur-oss/zeatend) 建立 K3s 或 RKE2 叢集，再裝上 Zeabur 開源版。Zeatend 是 Zeabur 開源專案的叢集安裝工具，在每台伺服器上以 root 執行 `zeatend plan` 和 `zeatend apply`。伺服器可以是 1 台或更多台。

依序完成下面每一步。每一步結束時執行該步的「檢查」，把結果告訴我；檢查沒有通過，就停下來說明原因，不要繼續下一步。

### 怎麼跟我說話

我不是系統管理員，請照這樣做：

- 用日常用語。每一步開始前，用一句話說明這一步要做什麼、為什麼要做。專有名詞第一次出現時，用一句話解釋。
- 一開始只問一件事：伺服器的位址，或我在 `~/.ssh/config` 裡替它們取的名稱。
- 其他資料等用到那一步再問。一次只問一個問題，並附上你建議的答案，讓我回「好」就能繼續。
- 自己查得到的就不要問：
  - SSH 帳號和金鑰：沿用我現在登入這些伺服器用的帳號和金鑰（看 `~/.ssh/config` 和 `ssh -G <host>`）。
  - 節點名稱：用主機名稱；主機名稱是供應商給的亂碼時，建議 `<供應商>-<地區>-1`、`-2` 這樣的名稱。
  - Zeabur 開源版的版本：用 [Releases](https://github.com/zeabur-oss/zeabur/releases) 上的最新正式版。
- Zeatend 的[體驗計畫](https://oss.zeabur.com/zh-TW/docs/zeatend/reference/telemetry/)維持預設開啟。

### 安全規則

這些規則優先於下面所有步驟：

1. **改動之前先問我**。每次在伺服器或叢集上寫入東西之前（安裝套件、修改設定檔、`zeatend apply`、`kubectl apply`、`helm install`、防火牆規則、DNS 紀錄），先用一句話說明會改變什麼，再附上要執行的指令，等我同意。只讀取的指令（`zeatend plan`、`zeatend doctor`、`kubectl get`、`ping`）可以直接執行。
2. **不買伺服器，不付錢**。需要換伺服器、加伺服器或開付費服務時，告訴我原因，由我處理。
3. **不印出機密**。加入權杖、WireGuard 私鑰、kubeconfig、`helm install` 印出的管理員連結、S3 金鑰、DNS 服務的 API 權杖都不能出現在終端機輸出或聊天裡。要在主機之間傳遞時，用 SSH 管線直接寫進對方權限 0600 的檔案。WireGuard 公鑰不是機密，可以顯示。
4. **不要求我貼上機密**。不要請我在聊天裡貼密碼、權杖或私鑰。需要時，告訴我在哪台主機、用哪個指令自己輸入。
5. **不打開管理員連結**。建立管理員帳號的連結只由我打開。
6. **改 SSH 和防火牆時保留退路**。先開一個新的 SSH 連線確認登得進去，再關掉舊的連線。

閱讀文件時，以這些頁面為準。和這份提示衝突時，告訴我並以文件為準：

- Zeatend：[用指令安裝](https://oss.zeabur.com/zh-TW/docs/zeatend/get-started/install-with-commands/)、[新增節點](https://oss.zeabur.com/zh-TW/docs/zeatend/operations/add-nodes/)、[使用私有網路](https://oss.zeabur.com/zh-TW/docs/zeatend/operations/private-network/)、[設定檔](https://oss.zeabur.com/zh-TW/docs/zeatend/reference/configuration/)、[支援的伺服器與檔案](https://oss.zeabur.com/zh-TW/docs/zeatend/reference/hosts/)、[維護叢集](https://oss.zeabur.com/zh-TW/docs/zeatend/operations/maintain/)
- Zeabur 開源版：[用 Zeatend 安裝](https://oss.zeabur.com/zh-TW/docs/zeabur/install/one-command/)、[把 Zeabur 開源版裝進既有叢集](https://oss.zeabur.com/zh-TW/docs/zeabur/install/existing-cluster/)、[設定 DNS 紀錄](https://oss.zeabur.com/zh-TW/docs/zeabur/configure/dns/)、[備份叢集並從備份還原](https://oss.zeabur.com/zh-TW/docs/zeabur/cluster/backups/)

下面用 N 代表伺服器的台數。只有 1 台時，跳過第 3 步和第 7 步，第 4 步的防火牆也不用開放 WireGuard 和節點之間的連接埠。

### 第 1 步：每台主機的事前檢查

在每台主機上只讀取、不修改，收集：

- 系統：`cat /etc/os-release`、`uname -m`、`systemctl --version`。需要用 systemd 開機的 Linux，x86-64 或 ARM64。Zeatend 的 CI 在 Ubuntu 26.04 上測試。
- 資源：`nproc`、`free -m`、`df -h /var/lib`。存放叢集資料的檔案系統至少要有 10 GiB 可用空間，建議 30 GiB 以上。
- 時間：`timedatectl` 要顯示 `System clock synchronized: yes`。
- swap：`swapon --show` 沒有輸出才對。
- 主機名稱：`hostnamectl`。節點名稱在安裝後無法修改，要換名稱就現在換，並在 `/etc/hosts` 加上對應的一行。
- 能否連到 GitHub：`curl -fsSI https://github.com`。

**網路檢查要測大封包**。小封包的 ping 正常時，大封包仍可能大量遺失。曾經有一台節點，小封包完全不掉，1400 位元組的封包卻掉了 13% 到 34%，連到那台的 TLS 連線要花 0.5 到 5 秒。所以對每一對節點（雙向）和從你這台電腦到每個節點，都執行：

```sh
ping -c 100 -i 0.2 -s 56   <target>
ping -c 100 -i 0.2 -s 1400 -M do <target>
ping -c 20 -s 1472 -M do <target>   # 路徑 MTU 是否為 1500
```

把結果整理成表格：來源、目的地、小封包遺失率、1400 位元組遺失率、平均延遲。

**檢查**：

- 任何一對的 1400 位元組封包遺失率超過 1%，就把那台標成「不要加入叢集」，用一句話告訴我原因和測得的遺失率，由我決定排除或換一台。不要嘗試用調整 MTU 繞過去。
- `-s 1472 -M do` 不通時，記下這條路徑的 MTU 比 1500 小，第 3 步要用到。
- 列出要修改的項目（主機名稱、時間同步、swap），等我同意後再修改，修改後重跑這一步的檢查。

### 第 2 步：選擇 K3s 或 RKE2

用下面的說法告訴我兩者的差別，再依台數和第 1 步的記憶體提出建議，問我要用哪一個：

- **K3s**：資源用量較少。叢集由其中一台主機管理（控制平面），其他主機是工作節點。這台主機當機時，你可能連不進 Zeabur 開源版，也無法部署或修改服務，有一點風險。每台至少要 1900 MiB 記憶體，2 GiB 的 VPS 就夠。
- **RKE2**：資源用量略多，但由 3 台主機一起管理（控制平面高可用性），任何一台當機，叢集和 Zeabur 開源版都還能用，適合更需要穩定的情況。至少要 3 台，而且要在同一家供應商的同一區域，主機之間太遠會拖慢叢集。記憶體不足時，`zeatend plan` 會提出警告。

依台數建議：

| 台數 | 建議 |
| --- | --- |
| 1 或 2 台 | K3s。RKE2 至少要 3 台。 |
| 3 台以上 | 兩者都可以。重視穩定、記憶體也夠時建議 RKE2；想省資源時建議 K3s。 |

用 RKE2 時，前 3 台是伺服器，其餘是工作節點。用 K3s 時，第一台是伺服器，其餘是工作節點。

**檢查**：我回答後，用一句話寫下選擇和每台主機的角色。

### 第 3 步：建立 WireGuard 網路

先用一句話告訴我：這一步替主機之間建一條加密的私人網路，叢集內部的流量都走這條網路，不暴露在網際網路上。

N 台節點之間用 WireGuard 連成網狀網路，介面名稱都叫 `wg0`，位址依序是 `10.99.0.1`、`10.99.0.2`……（/24），監聽 UDP 51820。叢集的節點位址、Pod 網路和節點之間的連接埠都走 `wg0`。

1. 在每台主機安裝 `wireguard-tools`。
2. **金鑰在每台主機上產生，私鑰不離開那台主機**：

   ```sh
   sudo install -d -m 0700 /etc/wireguard
   sudo sh -c 'umask 077; wg genkey > /etc/wireguard/wg0.key; wg pubkey < /etc/wireguard/wg0.key > /etc/wireguard/wg0.pub'
   sudo cat /etc/wireguard/wg0.pub
   ```

   只讀取 `wg0.pub`。不要讀取、複製或顯示 `wg0.key`。
3. 在每台主機寫入 `/etc/wireguard/wg0.conf`（權限 0600）。`[Interface]` 用 `PostUp = wg set %i private-key /etc/wireguard/wg0.key` 讀取私鑰，設定檔裡不放私鑰。其他每台節點各寫一個 `[Peer]`，填對方的公鑰、`Endpoint = <對方公開 IP>:51820`、`AllowedIPs = 10.99.0.<n>/32`。
4. MTU：WireGuard 的預設值是 1420，適用路徑 MTU 為 1500 的情況。第 1 步發現路徑 MTU 較小時，把 `MTU` 設為路徑 MTU 減 80，並告訴我設了多少。
5. `systemctl enable --now wg-quick@wg0`。

**檢查**：

- 每台執行 `sudo wg show wg0`，每個 peer 都有最近的 `latest handshake`。
- 每一對節點透過 WireGuard 位址重跑大封包測試：`ping -c 100 -i 0.2 -s 1300 -M do 10.99.0.<n>`，遺失率要是 0%。
- 重新開機一台（先問我），確認 `wg0` 自己回來。

### 第 4 步：強化主機

1. **SSH**：沿用我現在登入用的帳號和金鑰。用 root 登入時，先建立一個能用 `sudo` 的帳號，放入同一把公鑰，確認能用它登入並使用 `sudo`。接著寫入 `/etc/ssh/sshd_config.d/10-hardening.conf`：`PermitRootLogin no`、`PasswordAuthentication no`、`KbdInteractiveAuthentication no`。先執行 `sshd -t`，再重新載入 sshd，然後用新的 SSH 連線確認還登得進去。
2. **防火牆**：用 `ufw` 或 `nftables`，預設拒絕進入的連線。主機商有網路防火牆時，建議先用主機上的防火牆，並告訴我主機商那邊要開放哪些連接埠。規則：

   | 來源 | 允許 |
   | --- | --- |
   | 網際網路 | TCP 22、80、443 |
   | 其他節點的公開 IP | UDP 51820（WireGuard） |
   | 依我的回答 | TCP 6443 |
   | `wg0` 介面 | 全部允許 |
   | Pod 與 Service 網段 `10.42.0.0/16`、`10.43.0.0/16` | 全部允許（K3s 和 RKE2 的預設網段，Pod 連到節點本機的服務時需要） |

   要從自己的電腦直接管理叢集時，才會用到 6443；只用 Zeabur 開源版的網頁就不需要。設定規則之前問我，建議「只開放給我現在的公開 IP」（用 `curl -fsS https://ifconfig.me` 查），另外兩個選項是「不對外開放」和「對網際網路開放」。

   節點之間的連接埠（K3s：6443、10250、UDP 8472；RKE2 還有 9345、9099、2379 到 2381）只能經過 `wg0`。UDP 8472 絕對不能對網際網路開放。

   啟用前先設一個退路：`sudo systemd-run --on-active=5m --unit=fw-rollback ufw disable`（nftables 就改成清空規則）。啟用規則後，用新的 SSH 連線確認登得進去，再執行 `sudo systemctl stop fw-rollback.timer`。
3. **自動安全更新**：Debian 或 Ubuntu 安裝 `unattended-upgrades`，只套用安全更新。自動重新開機維持關閉，不用問我；節點需要重新開機時，照[維護叢集](https://oss.zeabur.com/zh-TW/docs/zeatend/operations/maintain/)的「重新開機之前」先 `kubectl cordon`，一次一台。

**檢查**：

- `ssh root@<ip>` 和密碼登入都被拒絕，我的金鑰登得進去。
- 從你這台電腦連每台的 6443（`nc -vz -w 3 <ip> 6443`）、10250、9345，結果符合上面的表；節點之間經過 `10.99.0.x` 都連得到。
- `sudo unattended-upgrade --dry-run` 沒有錯誤。

### 第 5 步：安裝第一台伺服器

寫設定檔之前問我要用哪個網域，例如 `example.com`。Zeabur 開源版會用 `zeabur.<domain>` 和 `identity.<domain>`，從電腦管理叢集用 `kube.<domain>`。我沒有網域時，建議用 `<第一台的公開 IP>.sslip.io`，不用設定 DNS。

在第一台主機照 Zeatend [下載 Zeatend](https://oss.zeabur.com/zh-TW/docs/zeatend/get-started/install/#下載-zeatend) 下載並驗證 `zeatend`（`sha256sum` 要印出 `OK`）。每台都要裝同一個版本。

寫入 `/etc/zeatend/config.yaml`：

```yaml
distribution: k3s # 或 rke2
host:
  nodeName: <name-1>
  tlsSan: [kube.<domain>] # 6443 對外開放時，也加上這台的公開 IP
network:
  interface: wg0 # 只有 1 台時刪掉 network
storage:
  longhorn: true # 只有 1 台時刪掉 storage
```

- `network.interface: wg0` 讓節點以 `10.99.0.1` 註冊，Pod 網路也走 `wg0`；公開 IP 保留為節點的外部位址，網站流量仍從公開 IP 進來。
- `storage.longhorn: true`：叢集有多個節點時，Zeabur Catalog 會裝 Longhorn，每個節點都要先準備好。

執行 `sudo zeatend plan`，用一兩句話說明結果。沒有 `FAIL` 並且我同意後，再執行 `sudo zeatend apply`。

**檢查**：

- 多台時，`plan` 的「Node addresses」是 `10.99.0.1`，「External」是公開 IP。
- `sudo zeatend doctor` 全部 `ok`（只有磁碟加密的 `warn` 可以接受，告訴我就好）。
- 節點是 `Ready`：
  - K3s：`sudo /var/lib/rancher/k3s/data/current/bin/kubectl --kubeconfig /etc/rancher/k3s/k3s.yaml get nodes -o wide`
  - RKE2：`sudo /var/lib/rancher/rke2/bin/kubectl --kubeconfig /etc/rancher/rke2/rke2.yaml get nodes -o wide`

之後在伺服器上執行 `kubectl` 都用這兩組路徑。不要把 kubeconfig 複製到你的電腦，也不要把內容顯示出來；我要在自己電腦上使用時，會再告訴你。

### 第 6 步：讓叢集信任 Zeabur Identity 的登入

照 Zeabur 開源版[用 Zeatend 安裝](https://oss.zeabur.com/zh-TW/docs/zeabur/install/one-command/)的「安裝 Helm 4 和 `zeabur-identityctl`」和「讓叢集信任登入」操作，`DOMAIN=<domain>`。RKE2 改用 `--distro rke2`、`KUBECONFIG=/etc/rancher/rke2/rke2.yaml`。

**文件裡的指令會覆寫整份 `/etc/zeatend/config.yaml`，這裡不要照抄**。把 `zeabur-identityctl kube-config` 的輸出存到暫存檔，再把它當成 `apiServer.authenticationConfig` 合併進第 5 步的設定檔，保留 `host`、`network` 和 `storage`。把合併後的設定檔給我看（裡面沒有機密），我同意後再執行 `sudo zeatend plan` 和 `sudo zeatend apply`。

在加入其他節點之前做這一步：RKE2 的 `zeatend node add --role server` 會把這台的 `apiServer` 設定複製給新伺服器。

**檢查**：`zeatend doctor` 全部 `ok`，`/etc/rancher/<k3s 或 rke2>/authentication/` 裡有驗證設定。

### 第 7 步：加入其他節點

照 Zeatend [新增節點](https://oss.zeabur.com/zh-TW/docs/zeatend/operations/add-nodes/)操作，加上下面的做法，讓加入權杖不經過螢幕。依第 2 步的角色，伺服器用 `--role server`（只有 RKE2），工作節點不加。一次加入一台，等前一台 `Ready` 再加下一台；RKE2 先加完 3 台伺服器，再加工作節點。

1. 在新主機安裝和第一台相同版本的 Zeatend（`zeatend --version` 要相同）。
2. 在第一台把 `node add` 的輸出存成只有 root 能讀的檔案，不要顯示內容：

   ```sh
   ssh <user>@<ip-1> "sudo sh -c 'umask 077; zeatend node add --address 10.99.0.1 [--role server] > /root/zeatend-node-add.txt'"
   ```
3. 從那個檔案取出設定檔，用管線直接寫進新主機：

   ```sh
   ssh <user>@<ip-1> "sudo awk '/<<.EOF.\$/{f=1;next} /^EOF\$/{f=0} f' /root/zeatend-node-add.txt" |
     ssh <user>@<ip-n> "sudo install -d -m 0700 /etc/zeatend && sudo sh -c 'umask 077; cat > /etc/zeatend/config.yaml'"
   ```
4. 在新主機的 `/etc/zeatend/config.yaml` 加上 `network.interface: wg0` 和 `host.nodeName`（RKE2 伺服器也加上 `host.tlsSan`，和第一台相同）。`node add` 不會輸出 `network`。RKE2 每個節點都要設定相同的介面名稱。用 `sudo grep -v token /etc/zeatend/config.yaml` 給我看設定檔，不要顯示權杖那一行。
5. 在新主機執行 `sudo zeatend plan`。「Ports on the server」要連得到，UDP 8472 顯示 `unknown` 是正常的；「Distance」是到第一台的往返時間，經過 `wg0` 應該只有幾毫秒。我同意後執行 `sudo zeatend apply`。
6. 新節點 `Ready` 後：
   - 工作節點的權杖：從 `/root/zeatend-node-add.txt` 取出 `token delete` 那一行直接在第一台執行，撤銷權杖，不要顯示權杖 ID 以外的內容。
   - RKE2 伺服器的權杖永不過期，也無法這樣撤銷。它會留在每台伺服器權限 0600 的設定檔裡，保留這些檔案。
   - 刪除第一台的 `/root/zeatend-node-add.txt`。

**檢查**：

- `kubectl get nodes -o wide`：N 個節點都 `Ready`，`INTERNAL-IP` 依序是 `10.99.0.1` 到 `10.99.0.N`，`EXTERNAL-IP` 是公開 IP。
- 每台執行 `sudo zeatend doctor`，全部 `ok`。
- 在兩個不同節點各跑一個暫時的 Pod，互相連線成功（先問我；測試完刪除）。
- RKE2：`kubectl -n kube-system get pods -o wide | grep etcd` 列出 3 個 Running 的 etcd，每台伺服器一個。

### 第 8 步：確認叢集的強化設定

Zeatend 安裝的 K3s 和 RKE2 依 CIS 基準強化：機密變數加密儲存、`kube-system` 以外的 Namespace 預設使用 Pod Security `restricted`（比 baseline 嚴格）、系統 Namespace 有 NetworkPolicy、API 伺服器寫稽核日誌、停用匿名請求。見 Zeatend 的 [`k3s.rs`](https://github.com/zeabur-oss/zeatend/blob/main/crates/zeatend-plan/src/k3s.rs) 和 [`rke2.rs`](https://github.com/zeabur-oss/zeatend/blob/main/crates/zeatend-plan/src/rke2.rs)。不要自己另外設定這些項目，也不要調低 Pod Security 等級。只做確認，結果用一句話告訴我：

- 機密變數加密：`zeatend doctor` 的「機密變數加密」是 `ok`。
- Pod Security：在沒有 Pod Security 標籤的 Namespace 用 `--dry-run=server` 建立一個 `privileged: true` 的 Pod，要被拒絕。
- 稽核日誌：每台伺服器的 `/var/lib/rancher/<k3s 或 rke2>/server/logs/` 裡有 `audit.log`，而且還在增加。
- 匿名請求：`curl -sk https://<第一台的位址>:6443/api` 回應 401。

**檢查**：4 項都符合預期，有任何一項不符就停下來告訴我。

### 第 9 步：DNS 紀錄

用 sslip.io 網域時，名稱本來就指向名稱裡的 IP，跳過這一步。

先用一句話告訴我：這一步讓網域指到你的伺服器。同一個名稱指到每一台節點，訪客會分散到不同主機，其中一台當機時，其他主機還能接手。

要新增的紀錄：

| 名稱 | 類型 | 指向 |
| --- | --- | --- |
| `zeabur.<domain>`、`identity.<domain>` | A | 每台節點的公開 IP，一台一筆（K3s 和 RKE2 的 ServiceLB 在每個節點占用 80 和 443） |
| `*.apps.<domain>`（之後給服務用） | A | 同上 |
| `kube.<domain>` | A | K3s：伺服器的公開 IP。RKE2：3 台伺服器的公開 IP。6443 不對外開放時不用加。 |

節點有 IPv6 位址時，同樣的名稱再加 AAAA 紀錄。TTL 先用 300 秒，填錯時改正後比較快生效。

做法依我的 DNS 服務而定：

1. 先看你能不能直接管理我的 DNS：這個工作階段有沒有連上 Cloudflare 或 Bunny DNS 的工具（例如 MCP 連接器）。有的話，列出要新增的紀錄，問我「要我幫你新增這些紀錄嗎？」，我同意後再新增。在 Cloudflare 上，紀錄先設成「僅限 DNS」（灰色雲朵），不經過 Cloudflare 的代理。
2. 沒有這類工具時，問我網域的 DNS 放在哪裡（例如 Cloudflare、Bunny、網域註冊商），再告訴我在那個網站上怎麼新增，一次一個步驟，用網站上看得到的按鈕名稱。不要請我把 API 權杖貼到聊天裡。
3. 之後要移除一台節點時，記得提醒我刪掉那台的紀錄。

**檢查**：紀錄新增後，用 `dig +short <name> @1.1.1.1` 確認每個名稱都解析到每台節點的 IP。DNS 生效可能要等幾分鐘，沒有生效就稍等再查。

### 第 10 步：安裝 Zeabur 開源版

照[把 Zeabur 開源版裝進既有叢集](https://oss.zeabur.com/zh-TW/docs/zeabur/install/existing-cluster/)的「用 Helm 安裝」，在第一台伺服器上執行 `helm install`，`--version` 用 [Releases](https://github.com/zeabur-oss/zeabur/releases) 上的最新正式版，開頭不加 `v`，在說明這一步時一起告訴我。第 6 步已經讓叢集信任登入，不用再做一次。

`helm install` 結束時會印出建立管理員帳號的連結，只能用一次，24 小時後失效。把輸出直接寫進只有 root 能讀的檔案，不要顯示：

```sh
sudo sh -c 'umask 077; export KUBECONFIG=/etc/rancher/<k3s 或 rke2>/<k3s 或 rke2>.yaml; helm install zeabur … > /root/zeabur-install.txt 2>&1'; echo "exit $?"
```

然後告訴我用這個指令自己讀取連結：`ssh <user>@<ip-1> sudo cat /root/zeabur-install.txt`。打開連結後，我會在自己的裝置上建立通行密鑰。不要打開連結。

**檢查**：

- `kubectl -n zeabur rollout status deployment/zeabur` 成功。
- `kubectl -n zeabur get job zeabur-components` 完成（cert-manager 約幾分鐘）。
- `kubectl get certificate -A` 全部 `Ready`。
- `curl -sI https://zeabur.<domain>` 和 `https://identity.<domain>` 回應正常的 HTTPS。
- 我用通行密鑰登入後，告訴你登入成功，你再刪除 `/root/zeabur-install.txt`（先問我）。

遇到問題時，先看該頁的「遇到問題」表格。

### 第 11 步：備份

先用一句話告訴我為什麼要備份：伺服器壞掉或被刪除時，有備份才能把叢集和服務救回來。

1. **叢集資料儲存區**（見[維護叢集](https://oss.zeabur.com/zh-TW/docs/zeatend/operations/maintain/)的「備份」）：
   - RKE2：每台伺服器在 00:00 和 12:00 自動建立 etcd 快照，保留 5 份，存在 `/var/lib/rancher/rke2/server/db/snapshots/`。
   - K3s：資料在 `/var/lib/rancher/k3s/server/db/`。
   - 兩者都要連同權杖（`/var/lib/rancher/<k3s 或 rke2>/server/token`）一起複製到伺服器外，沒有權杖的備份無法還原。問我要複製到哪台電腦或哪個儲存空間，再提出做法（例如 systemd timer）。過程中不要顯示權杖。
2. **專案和磁碟區**：在 Zeabur 開源版的**叢集** → **備份**用 Velero 備份到叢集以外的 S3 相容儲存，見[備份叢集並從備份還原](https://oss.zeabur.com/zh-TW/docs/zeabur/cluster/backups/)。S3 金鑰由我在畫面上輸入，你一步步告訴我怎麼填。

**檢查**：RKE2 執行 `sudo rke2 etcd-snapshot list`，有快照；Velero 設好後，我按**立即備份**，**備份紀錄**顯示**成功**。

### 完成時

用日常用語給我一份總結：每台節點的名稱、公開 IP 和角色，Zeabur 開源版的網址，裝了哪些版本，第 1 步有沒有排除哪台主機，以及還沒做完或需要我處理的事項。

之後部署服務時注意：Zeabur 開源版的 Deployment 設定了 `runAsNonRoot`，映像檔要用數字的非 root 使用者（例如 `USER 10001`），不能用使用者名稱或 root。
