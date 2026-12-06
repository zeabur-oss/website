# Turn a Mac mini into a cluster that runs Zeabur OSS

Give this file to Claude Code or Codex. The agent runs on your own computer and connects to the Mac mini over SSH. To add more Mac minis, use [Add another Mac mini](https://oss.zeabur.com/prompts/mac-mini-worker.md) instead.

---

## Instructions for the agent

I want to set up a single-node Zeatend K3s cluster on a remote Mac mini, install Zeabur OSS, and connect it to Tailscale.
Create every VM on the remote Mac, not on this machine. Before each step, explain what it does. For any command that changes the system or creates a key or token, ask me first and run it only after my OK.

Parameters to ask me for (one at a time, when needed, with a suggested value; if something doesn't make sense, ask me instead of guessing):
- Remote Mac: <user>@<host>.local, with the VM config in ~/zeabur-vm on the remote Mac
- VM name: u26; CPU: <cores>; memory: <GiB>; disk: <GiB>
- Node name (also the Tailscale machine name): <node-name>, such as node-1
- Tailscale tag: <tag>, such as tag:k8s-node; Pod CIDR: <CIDR>, such as 10.42.0.0/16
- Cluster domain: <domain>, such as node-1.example.com (I set up the wildcard DNS *.<domain> myself)
- I put the secret (the Tailscale auth key) in a file myself. Don't print it, and don't ask me to paste it into the chat.

Background:
- The Mac runs an Ubuntu 26.04 VM with Lima (vmType vz). K3s runs in the VM, not on the Mac.
- The cluster's K3s is installed with Zeatend, and nodes talk to each other through K3s's built-in Tailscale integration. Zeabur OSS uses the Helm chart oci://ghcr.io/zeabur-oss/charts/zeabur.
- Use the latest stable release on GitHub Releases for both Zeatend and Zeabur OSS, and tell me the version when you explain that step.
- During apply, Zeatend calculates kube-reserved, system-reserved, eviction, and GOMEMLIMIT from the VM's memory.
- If Lima exists on this machine, don't use it to create the VM.

Steps:
1. Connect:
   - Use ssh <user>@<host>.local. If the SSH agent offers too many keys and you see "Too many authentication failures",
     use IdentitiesOnly=yes with -i <public key file>. Get the public key with ssh-add -L.
   - For the first connection, use StrictHostKeyChecking=accept-new and tell me the host fingerprint.
   - The remote ~/.ssh/authorized_keys (watch the spelling) must hold my public key; permissions are 700 for ~/.ssh and 600 for authorized_keys.
   - If the connection hangs or you see "communication with agent failed", ask me first whether the SSH agent is unlocked.
   - The remote is macOS: there's no rsync --info=progress2. Use scp -r for large files and check them with shasum.
2. Check the remote Mac: Apple silicon, total memory (VM memory at most the total minus 2 GiB), free disk,
   UDP 41642 not in use (the Mac's own Tailscale uses 41641), and Lima installed (if not, brew install lima).
3. Create the VM: save the config as ~/zeabur-vm/u26-tailscale.yaml, then run
   limactl start --tty=false --name=u26 ~/zeabur-vm/u26-tailscale.yaml.
   Config file:
     base: template:ubuntu-26.04
     vmType: vz
     cpus: <cores>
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
   If the VM already exists, run limactl stop first, change the resources with limactl edit, then run limactl start.
4. Tailscale policy (I paste it in the admin console myself; you only generate it and check the syntax):
   - Add <tag> to tagOwners; add <CIDR> for <tag> to autoApprovers.routes.
   - grants: <tag> and <CIDR> can reach each other, and allow tcp:6443 and tcp:10250;
     add tcp:2379-2380 only if worker nodes need to reach each other's etcd.
   - Add hosts and tests (with both accept and deny), and make sure the deny tests of other clusters also include this new tag.
   - Generate a one-time auth key for <tag> (pre-approved, expires in 24 hours). I put the key in the VM.
5. Install Zeatend (linux-arm64) in the VM:
   download it from the releases of github.com/zeabur-oss/zeatend, check it against SHA256SUMS, and install it to /usr/local/bin.
6. Write /etc/zeatend/config.yaml (root, mode 600):
   distribution: k3s; <host>.local in host.tlsSan; <node-name> in host.nodeName;
   add apiServer.authenticationConfig when needed. Don't set network.interface, and don't set it to tailscale0.
7. Write /etc/rancher/k3s/config.yaml.d/90-local.yaml (Zeatend doesn't touch this folder):
     cluster-cidr: <CIDR>
     vpn-auth-file: /etc/rancher/k3s/vpn-auth
   /etc/rancher/k3s/vpn-auth holds one line (mode 600):
     name=tailscale,joinKey=<key>,extraArgs=--snat-subnet-routes=false
   I paste the key in my own Terminal with read -rs. You only check that the file exists and has mode 600, and that the joinKey value
   starts with tskey-auth-. Print only those 11 characters and nothing else:
     sudo sed -n 's/.*joinKey=\([^,]*\).*/\1/p' /etc/rancher/k3s/vpn-auth | cut -c1-11
   If the key's prefix or length is wrong, tell me first; don't fix it yourself.
8. Run sudo zeatend plan and show me the result; after my OK, run sudo zeatend apply.
   - If zeatend warns that the clock is not synchronised, compare the time on the Mac and in the VM first; if they match, tell me this is a known warning.
   - After changing the VM's memory or CPU, run sudo zeatend apply again to recalculate the reserves;
     restarting the VM alone doesn't update them (at 4 GiB, kube-reserved is about 100Mi and GOMEMLIMIT about 600MiB).
9. Confirm the node joined the tailnet: tailscale ip -4 shows a 100.x address, and the node is Ready.
   Change the Tailscale machine name to <node-name>: sudo tailscale set --hostname=<node-name>.
   In the admin console, confirm the route <CIDR> is approved (with this node's Pod range inside it, such as 10.42.0.0/24).
10. Install Zeabur OSS (Helm 4, zeabur-identityctl, cert-manager) following the steps in
    https://oss.zeabur.com/docs/zeabur/install/one-command.md:
    - Domain <domain>, using Let's Encrypt HTTP-01, so the router must forward 80 and 443 to the Mac.
    - Run zeabur-identityctl with sudo env KUBECONFIG=/etc/rancher/k3s/k3s.yaml ...;
      sudo -E is ignored.
    - First confirm *.<domain> resolves to my public IP. If the Mac's default route goes through a VPN, the public IP it sees differs from the home IP;
      trust DNS and a real connection test instead.
    - Give me the link that creates the admin account. Don't open it yourself.
11. Verify and report: node Ready, tailscale ip -4, Zeabur OSS opens, certificates issued, allocatable memory.
    With 4 GiB of VM memory, allocatable is about 3.17 GiB.

Adding other worker nodes:
- In the main node's VM, save the output of node add to a file only root can read, and don't show its contents
  (it must run in the VM so that tailscale ip -4 is the VM's address). This creates a join token; ask me before you run it:
    sudo sh -c 'umask 077; zeatend node add --address "$(tailscale ip -4)" --ttl 24h > /root/zeatend-node-add.txt'
- node add prints commands for the new node, with the config inside a heredoc. Take only the config out:
    (umask 077; sudo awk '/<<.EOF.$/{f=1;next} /^EOF$/{f=0} f' /root/zeatend-node-add.txt > ~/zeatend-config.yaml)
- In the main node's VM, if /etc/zeatend/config.yaml has no storage: {longhorn: true}, add it, run sudo zeatend plan, and after my OK run sudo zeatend apply.
  With a second node Zeabur Catalog installs Longhorn, so every node must be prepared for it, this one too. node add prints the same step.
- Check the config: it has join.server (like https://100.x.x.x:6443) and role: worker.
- I give the worker's user two secrets separately: a one-time auth key for <tag>, and this config. Send them over a secure channel.
- Once the node is Ready, run the token delete line from /root/zeatend-node-add.txt to revoke the join token (show only the token ID),
  then delete /root/zeatend-node-add.txt and ~/zeatend-config.yaml.
- The worker uses https://oss.zeabur.com/prompts/mac-mini-worker.md.

Not yet verified (tell me when you reach these; don't pretend they're verified):
- The full path for a worker to join; how zeatend plan behaves before the VM joins the tailnet.
- How GOMEMLIMIT=600MiB affects K3s CPU use.
- Latency across sites (the official advice is the same provider and region).
- Whether the Tailscale policy tests actually pass in the admin console.
