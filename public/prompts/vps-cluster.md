# Turn your VPSes into a cluster that runs Zeabur OSS with Zeatend

Give this file to Claude Code or Codex. You don't need to fill anything in. Run the agent on a computer that can reach these servers over SSH. It asks one question at a time when it needs to know something.

---

## Instructions for the agent

On my VPSes, use [Zeatend](https://github.com/zeabur-oss/zeatend) to set up a K3s or RKE2 cluster, then install Zeabur OSS. Zeatend is the Zeabur open source project's cluster installer. It runs `zeatend plan` and `zeatend apply` as root on each server. There can be one server or more.

Do each step below in order. At the end of each step, run that step's "Check" and tell me the result. If a check fails, stop and explain why. Don't go on to the next step.

### How to talk to me

I'm not a system administrator. Work like this:

- Use everyday words. Before each step, say in one sentence what the step does and why. The first time a technical term comes up, explain it in one sentence.
- At the start, ask only one thing: the servers' addresses, or the names I gave them in `~/.ssh/config`.
- Ask for everything else when the step that needs it comes up. Ask one question at a time, with the answer you suggest, so I can reply "OK" to go on.
- Don't ask what you can find out yourself:
  - SSH user and key: use the user and key I sign in to these servers with now (see `~/.ssh/config` and `ssh -G <host>`).
  - Node names: use the hostnames. If a hostname is a random string from the provider, suggest names like `<provider>-<region>-1`, `-2`.
  - Zeabur OSS version: use the latest stable release on [Releases](https://github.com/zeabur-oss/zeabur/releases).
- Leave Zeatend's [experience program](https://oss.zeabur.com/docs/zeatend/reference/telemetry/) on, as it is by default.

### Safety rules

These rules come before every step below:

1. **Ask me before you change anything.** Each time before you write anything to a server or the cluster (installing packages, editing config files, `zeatend apply`, `kubectl apply`, `helm install`, firewall rules, DNS records), say in one sentence what will change, show the command you'll run, and wait for my OK. Read-only commands (`zeatend plan`, `zeatend doctor`, `kubectl get`, `ping`) can run right away.
2. **Don't buy servers or pay for anything.** If a server needs to be replaced or added, or a paid service turned on, tell me why and I'll handle it.
3. **Don't print secrets.** Join tokens, WireGuard private keys, kubeconfigs, the admin link that `helm install` prints, S3 keys, and DNS service API tokens must never show up in terminal output or in the chat. To pass one between hosts, pipe it over SSH straight into a file with mode 0600 on the other host. WireGuard public keys aren't secret and can be shown.
4. **Don't ask me to paste secrets.** Don't ask me to paste a password, token, or private key into the chat. When one is needed, tell me which host to type it on and with which command.
5. **Don't open the admin link.** Only I open the link that creates the admin account.
6. **Keep a way back when you change SSH or the firewall.** Open a new SSH connection and confirm you can sign in before you close the old one.

When you read the docs, these pages are the authority. If they conflict with this prompt, tell me and follow the docs:

- Zeatend: [Install with commands](https://oss.zeabur.com/docs/zeatend/get-started/install-with-commands/), [Add nodes](https://oss.zeabur.com/docs/zeatend/operations/add-nodes/), [Use a private network](https://oss.zeabur.com/docs/zeatend/operations/private-network/), [Configuration file](https://oss.zeabur.com/docs/zeatend/reference/configuration/), [Supported servers and files](https://oss.zeabur.com/docs/zeatend/reference/hosts/), [Maintain the cluster](https://oss.zeabur.com/docs/zeatend/operations/maintain/)
- Zeabur OSS: [Install with Zeatend](https://oss.zeabur.com/docs/zeabur/install/one-command/), [Install Zeabur OSS in an existing cluster](https://oss.zeabur.com/docs/zeabur/install/existing-cluster/), [Configure DNS records](https://oss.zeabur.com/docs/zeabur/configure/dns/), [Back up a cluster and restore from a backup](https://oss.zeabur.com/docs/zeabur/cluster/backups/)

Below, N is the number of servers. With only one server, skip steps 3 and 7, and in step 4 the firewall doesn't need to open WireGuard or the ports between nodes.

### Step 1: Pre-flight check on each host

On each host, only read, don't change anything. Collect:

- System: `cat /etc/os-release`, `uname -m`, `systemctl --version`. It needs Linux that boots with systemd, on x86-64 or ARM64. Zeatend's CI tests on Ubuntu 26.04.
- Resources: `nproc`, `free -m`, `df -h /var/lib`. The file system that holds the cluster data needs at least 10 GiB free; 30 GiB or more is recommended.
- Time: `timedatectl` must show `System clock synchronized: yes`.
- Swap: `swapon --show` should print nothing.
- Hostname: `hostnamectl`. A node's name can't change after the install. If you want a different name, change it now and add a matching line to `/etc/hosts`.
- GitHub reachable: `curl -fsSI https://github.com`.

**Test the network with large packets.** Small-packet pings can look fine while large packets get lost in bulk. One node once lost no small packets at all but lost 13% to 34% of 1400-byte packets, and TLS connections to it took 0.5 to 5 seconds. So for every pair of nodes (both directions) and from your computer to each node, run:

```sh
ping -c 100 -i 0.2 -s 56   <target>
ping -c 100 -i 0.2 -s 1400 -M do <target>
ping -c 20 -s 1472 -M do <target>   # is the path MTU 1500?
```

Put the results in a table: source, destination, small-packet loss, 1400-byte loss, average latency.

**Check**:

- If any pair loses more than 1% of 1400-byte packets, mark that host "don't add to the cluster", tell me in one sentence why and the loss you measured, and let me decide whether to leave it out or replace it. Don't try to work around it by tuning the MTU.
- If `-s 1472 -M do` fails, note that this path's MTU is smaller than 1500. Step 3 needs it.
- List what needs to change (hostname, time sync, swap), wait for my OK before you change it, then run this step's check again.

### Step 2: Choose K3s or RKE2

Explain the difference to me as below, then make a recommendation from the number of servers and the memory you found in step 1, and ask me which one to use:

- **K3s**: uses fewer resources. One host runs the cluster (the control plane) and the others are workers. If that host goes down, you may not be able to reach Zeabur OSS or deploy or change services, so there's some risk. Each host needs at least 1900 MiB of memory; a 2 GiB VPS is enough.
- **RKE2**: uses a bit more resources, but 3 hosts run the cluster together (a highly available control plane). If any one of them goes down, the cluster and Zeabur OSS keep working. It suits cases where stability matters more. It needs at least 3 hosts, all with the same provider in the same region; hosts far apart slow the cluster down. `zeatend plan` warns when memory is short.

Recommendation by number of servers:

| Servers | Recommendation |
| --- | --- |
| 1 or 2 | K3s. RKE2 needs at least 3. |
| 3 or more | Either. RKE2 if stability matters and there's enough memory; K3s to save resources. |

With RKE2, the first 3 hosts are servers and the rest are workers. With K3s, the first host is the server and the rest are workers.

**Check**: After I answer, write down the choice and each host's role in one sentence.

### Step 3: Set up the WireGuard network

First tell me in one sentence: this step builds an encrypted private network between the hosts. All traffic inside the cluster goes over it instead of the open internet.

Connect the N nodes in a WireGuard mesh. The interface on each is named `wg0`, the addresses are `10.99.0.1`, `10.99.0.2`, and so on (/24), and it listens on UDP 51820. The cluster's node addresses, the Pod network, and the ports between nodes all go over `wg0`.

1. Install `wireguard-tools` on each host.
2. **Generate the keys on each host. A private key never leaves its host**:

   ```sh
   sudo install -d -m 0700 /etc/wireguard
   sudo sh -c 'umask 077; wg genkey > /etc/wireguard/wg0.key; wg pubkey < /etc/wireguard/wg0.key > /etc/wireguard/wg0.pub'
   sudo cat /etc/wireguard/wg0.pub
   ```

   Read only `wg0.pub`. Don't read, copy, or show `wg0.key`.
3. On each host, write `/etc/wireguard/wg0.conf` (mode 0600). In `[Interface]`, load the private key with `PostUp = wg set %i private-key /etc/wireguard/wg0.key`; the config file holds no private key. Add one `[Peer]` for each other node, with its public key, `Endpoint = <its public IP>:51820`, and `AllowedIPs = 10.99.0.<n>/32`.
4. MTU: WireGuard's default is 1420, which fits a path MTU of 1500. If step 1 found a smaller path MTU, set `MTU` to the path MTU minus 80 and tell me the value.
5. `systemctl enable --now wg-quick@wg0`.

**Check**:

- Run `sudo wg show wg0` on each host. Every peer has a recent `latest handshake`.
- For every pair of nodes, rerun the large-packet test over the WireGuard addresses: `ping -c 100 -i 0.2 -s 1300 -M do 10.99.0.<n>`. Loss must be 0%.
- Reboot one host (ask me first) and confirm `wg0` comes back by itself.

### Step 4: Harden the hosts

1. **SSH**: keep the user and key I sign in with now. If that's root, first create a user that can use `sudo`, add the same public key, and confirm you can sign in as that user and use `sudo`. Then write `/etc/ssh/sshd_config.d/10-hardening.conf`: `PermitRootLogin no`, `PasswordAuthentication no`, `KbdInteractiveAuthentication no`. Run `sshd -t` first, then reload sshd, then confirm with a new SSH connection that you can still sign in.
2. **Firewall**: use `ufw` or `nftables` and deny incoming connections by default. If the provider has a network firewall, I recommend using the host firewall first; tell me which ports to open in the provider's firewall. Rules:

   | Source | Allow |
   | --- | --- |
   | Internet | TCP 22, 80, 443 |
   | Other nodes' public IPs | UDP 51820 (WireGuard) |
   | Depends on my answer | TCP 6443 |
   | `wg0` interface | Everything |
   | Pod and Service ranges `10.42.0.0/16`, `10.43.0.0/16` | Everything (the K3s and RKE2 default ranges; Pods need this to reach services on their own node) |

   6443 is only needed to manage the cluster directly from my own computer; the Zeabur OSS web interface alone doesn't need it. Ask me before you set the rule. Suggest "open only to my current public IP" (look it up with `curl -fsS https://ifconfig.me`); the other two options are "not open from outside" and "open to the internet".

   The ports between nodes (K3s: 6443, 10250, UDP 8472; RKE2 also 9345, 9099, 2379 to 2381) must go only over `wg0`. UDP 8472 must never be open to the internet.

   Before you turn the firewall on, set up a way back: `sudo systemd-run --on-active=5m --unit=fw-rollback ufw disable` (with nftables, flush the rules instead). After the rules are on, confirm with a new SSH connection that you can sign in, then run `sudo systemctl stop fw-rollback.timer`.
3. **Automatic security updates**: on Debian or Ubuntu, install `unattended-upgrades` and apply security updates only. Leave automatic reboots off; you don't need to ask me. When a node needs a reboot, follow "Before a reboot" in [Maintain the cluster](https://oss.zeabur.com/docs/zeatend/operations/maintain/): `kubectl cordon` first, one host at a time.

**Check**:

- `ssh root@<ip>` and password sign-in are both refused, and my key still signs in.
- From your computer, test 6443 (`nc -vz -w 3 <ip> 6443`), 10250, and 9345 on each host. The results match the table above, and nodes reach each other over `10.99.0.x`.
- `sudo unattended-upgrade --dry-run` shows no errors.

### Step 5: Install the first server

Before you write the config file, ask me which domain to use, such as `example.com`. Zeabur OSS uses `zeabur.<domain>` and `identity.<domain>`, and managing the cluster from a computer uses `kube.<domain>`. If I don't have a domain, suggest `<first host's public IP>.sslip.io`, which needs no DNS setup.

On the first host, download and verify `zeatend` as in Zeatend's [Download Zeatend](https://oss.zeabur.com/docs/zeatend/get-started/install/#download-zeatend) (`sha256sum` must print `OK`). Every host must run the same version.

Write `/etc/zeatend/config.yaml`:

```yaml
distribution: k3s # or rke2
host:
  nodeName: <name-1>
  tlsSan: [kube.<domain>] # if 6443 is open from outside, also add this host's public IP
network:
  interface: wg0 # remove network with only one host
storage:
  longhorn: true # remove storage with only one host
```

- `network.interface: wg0` makes the node register as `10.99.0.1` and puts the Pod network on `wg0`. The public IP stays as the node's external address, and website traffic still comes in on the public IP.
- `storage.longhorn: true`: when the cluster has more than one node, the Zeabur Catalog installs Longhorn, and every node must be ready for it first.

Run `sudo zeatend plan` and explain the result in a sentence or two. Run `sudo zeatend apply` only when there's no `FAIL` and I've said OK.

**Check**:

- With more than one host, `plan` shows `10.99.0.1` under "Node addresses" and the public IP under "External".
- `sudo zeatend doctor` is all `ok` (a `warn` for disk encryption alone is acceptable; just tell me).
- The node is `Ready`:
  - K3s: `sudo /var/lib/rancher/k3s/data/current/bin/kubectl --kubeconfig /etc/rancher/k3s/k3s.yaml get nodes -o wide`
  - RKE2: `sudo /var/lib/rancher/rke2/bin/kubectl --kubeconfig /etc/rancher/rke2/rke2.yaml get nodes -o wide`

From here on, run `kubectl` on the server with these paths. Don't copy the kubeconfig to your computer or show its contents. If I want to use it on my own computer, I'll tell you.

### Step 6: Make the cluster trust sign-in from Zeabur Identity

Follow "Get Helm 4 and `zeabur-identityctl`" and "Let the cluster trust sign-in" in Zeabur OSS's [Install with Zeatend](https://oss.zeabur.com/docs/zeabur/install/one-command/), with `DOMAIN=<domain>`. For RKE2, use `--distro rke2` and `KUBECONFIG=/etc/rancher/rke2/rke2.yaml` instead.

**The commands in the docs overwrite the whole `/etc/zeatend/config.yaml`. Don't copy them as they are here.** Save the output of `zeabur-identityctl kube-config` to a temporary file, then merge it into the config file from step 5 as `apiServer.authenticationConfig`, keeping `host`, `network`, and `storage`. Show me the merged config file (it holds no secrets). After my OK, run `sudo zeatend plan` and `sudo zeatend apply`.

Do this step before you add the other nodes: on RKE2, `zeatend node add --role server` copies this host's `apiServer` settings to each new server.

**Check**: `zeatend doctor` is all `ok`, and `/etc/rancher/<k3s or rke2>/authentication/` holds the authentication config.

### Step 7: Add the other nodes

Follow Zeatend's [Add nodes](https://oss.zeabur.com/docs/zeatend/operations/add-nodes/), plus the steps below, which keep the join token off the screen. Use the roles from step 2: servers get `--role server` (RKE2 only); workers get no flag. Add one host at a time and wait until it's `Ready` before you add the next. With RKE2, add all 3 servers before any worker.

1. On the new host, install the same Zeatend version as on the first host (`zeatend --version` must match).
2. On the first host, save the output of `node add` to a file only root can read. Don't show its contents:

   ```sh
   ssh <user>@<ip-1> "sudo sh -c 'umask 077; zeatend node add --address 10.99.0.1 [--role server] > /root/zeatend-node-add.txt'"
   ```
3. Take the config file out of that file and pipe it straight to the new host:

   ```sh
   ssh <user>@<ip-1> "sudo awk '/<<.EOF.\$/{f=1;next} /^EOF\$/{f=0} f' /root/zeatend-node-add.txt" |
     ssh <user>@<ip-n> "sudo install -d -m 0700 /etc/zeatend && sudo sh -c 'umask 077; cat > /etc/zeatend/config.yaml'"
   ```
4. In `/etc/zeatend/config.yaml` on the new host, add `network.interface: wg0` and `host.nodeName` (RKE2 servers also get `host.tlsSan`, the same as the first host). `node add` doesn't output `network`. On RKE2, every node must use the same interface name. Show me the config file with `sudo grep -v token /etc/zeatend/config.yaml`, without the token line.
5. Run `sudo zeatend plan` on the new host. "Ports on the server" must be reachable; UDP 8472 showing `unknown` is normal. "Distance" is the round trip to the first host, which over `wg0` should be only a few milliseconds. After my OK, run `sudo zeatend apply`.
6. Once the new node is `Ready`:
   - Worker token: take the `token delete` line from `/root/zeatend-node-add.txt` and run it directly on the first host to revoke the token. Don't show anything but the token ID.
   - RKE2 server tokens never expire and can't be revoked this way. The token stays in each server's config file with mode 0600. Keep those files.
   - Delete `/root/zeatend-node-add.txt` on the first host.

**Check**:

- `kubectl get nodes -o wide`: all N nodes are `Ready`, `INTERNAL-IP` runs from `10.99.0.1` to `10.99.0.N`, and `EXTERNAL-IP` is the public IP.
- `sudo zeatend doctor` on each host is all `ok`.
- Run a temporary Pod on each of two different nodes and connect them to each other (ask me first; delete them after the test).
- RKE2: `kubectl -n kube-system get pods -o wide | grep etcd` lists 3 Running etcd Pods, one per server.

### Step 8: Confirm the cluster's hardening

The K3s and RKE2 that Zeatend installs are hardened to the CIS Benchmark: Secrets are encrypted at rest, namespaces other than `kube-system` use Pod Security `restricted` by default (stricter than baseline), system namespaces have NetworkPolicies, the API server writes an audit log, and anonymous requests are turned off. See Zeatend's [`k3s.rs`](https://github.com/zeabur-oss/zeatend/blob/main/crates/zeatend-plan/src/k3s.rs) and [`rke2.rs`](https://github.com/zeabur-oss/zeatend/blob/main/crates/zeatend-plan/src/rke2.rs). Don't set any of these up again yourself, and don't lower the Pod Security level. Only confirm them, and tell me the result in one sentence:

- Secret encryption: "Secret encryption" in `zeatend doctor` is `ok`.
- Pod Security: in a namespace without Pod Security labels, create a Pod with `privileged: true` using `--dry-run=server`. It must be rejected.
- Audit log: `/var/lib/rancher/<k3s or rke2>/server/logs/` on each server holds `audit.log`, and it keeps growing.
- Anonymous requests: `curl -sk https://<first host's address>:6443/api` returns 401.

**Check**: All 4 match what's expected. If any one doesn't, stop and tell me.

### Step 9: DNS records

With an sslip.io domain, the name already points to the IP in it. Skip this step.

First tell me in one sentence: this step points the domain at your servers. With the same name pointing at every node, visitors spread across the hosts, and if one goes down, the others take over.

Records to add:

| Name | Type | Points to |
| --- | --- | --- |
| `zeabur.<domain>`, `identity.<domain>` | A | Each node's public IP, one record per node (the K3s and RKE2 ServiceLB takes 80 and 443 on every node) |
| `*.apps.<domain>` (for services later) | A | Same as above |
| `kube.<domain>` | A | K3s: the server's public IP. RKE2: the 3 servers' public IPs. Not needed if 6443 isn't open from outside. |

If the nodes have IPv6 addresses, add AAAA records for the same names. Start with a TTL of 300 seconds so a wrong value takes effect sooner once you fix it.

How to add them depends on my DNS service:

1. First check whether you can manage my DNS directly: does this session have a tool connected to Cloudflare or Bunny DNS (such as an MCP connector)? If it does, list the records to add, ask me "Do you want me to add these records?", and add them after my OK. On Cloudflare, set the records to "DNS only" (gray cloud) first, so they don't go through Cloudflare's proxy.
2. Without such a tool, ask me where the domain's DNS is hosted (for example Cloudflare, Bunny, or the registrar), then tell me how to add the records on that site, one step at a time, using the button names shown on the site. Don't ask me to paste an API token into the chat.
3. When I later remove a node, remind me to delete its records.

**Check**: After the records are added, use `dig +short <name> @1.1.1.1` to confirm each name resolves to every node's IP. DNS can take a few minutes to take effect; if it hasn't, wait and check again.

### Step 10: Install Zeabur OSS

Follow "Install with Helm" in [Install Zeabur OSS in an existing cluster](https://oss.zeabur.com/docs/zeabur/install/existing-cluster/) and run `helm install` on the first server. For `--version`, use the latest stable release on [Releases](https://github.com/zeabur-oss/zeabur/releases), without the leading `v`, and tell me the version when you explain this step. Step 6 already made the cluster trust sign-in; don't do it again.

When `helm install` finishes, it prints a link that creates the admin account. The link works once and expires after 24 hours. Write the output straight to a file only root can read, and don't show it:

```sh
sudo sh -c 'umask 077; export KUBECONFIG=/etc/rancher/<k3s or rke2>/<k3s or rke2>.yaml; helm install zeabur … > /root/zeabur-install.txt 2>&1'; echo "exit $?"
```

Then tell me to read the link myself with this command: `ssh <user>@<ip-1> sudo cat /root/zeabur-install.txt`. After I open the link, I'll create a passkey on my own device. Don't open the link.

**Check**:

- `kubectl -n zeabur rollout status deployment/zeabur` succeeds.
- `kubectl -n zeabur get job zeabur-components` completes (cert-manager takes a few minutes).
- `kubectl get certificate -A` is all `Ready`.
- `curl -sI https://zeabur.<domain>` and `https://identity.<domain>` return normal HTTPS responses.
- After I sign in with my passkey, I'll tell you it worked. Then delete `/root/zeabur-install.txt` (ask me first).

If something goes wrong, check the "If something goes wrong" table on that page first.

### Step 11: Backups

First tell me in one sentence why backups matter: if a server breaks or gets deleted, a backup is the only way to get the cluster and services back.

1. **The cluster's datastore** (see "Back up" in [Maintain the cluster](https://oss.zeabur.com/docs/zeatend/operations/maintain/)):
   - RKE2: each server takes an etcd snapshot automatically at 00:00 and 12:00, keeps 5, and stores them in `/var/lib/rancher/rke2/server/db/snapshots/`.
   - K3s: the data is in `/var/lib/rancher/k3s/server/db/`.
   - For both, copy the data off the server together with the token (`/var/lib/rancher/<k3s or rke2>/server/token`). A backup without the token can't be restored. Ask me which computer or storage to copy it to, then propose how (for example a systemd timer). Don't show the token at any point.
2. **Projects and volumes**: in Zeabur OSS, under **Cluster** → **Backups**, use Velero to back up to S3-compatible storage outside the cluster. See [Back up a cluster and restore from a backup](https://oss.zeabur.com/docs/zeabur/cluster/backups/). I enter the S3 keys on the screen myself; walk me through the fields one step at a time.

**Check**: On RKE2, `sudo rke2 etcd-snapshot list` shows snapshots. Once Velero is set up, I click **Back up now**, and **Backups** shows **Succeeded**.

### When you're done

Give me a summary in everyday words: each node's name, public IP, and role; the Zeabur OSS URL; the versions installed; whether step 1 left out any host; and anything not finished yet or that I need to handle.

For deploying services later: Zeabur OSS Deployments set `runAsNonRoot`, so images must run as a numeric non-root user (such as `USER 10001`), not a user name or root.
