# Add a Mac mini to an existing cluster

Give this file to Claude Code or Codex and run it on the Mac mini you're adding. The cluster must already be set up with [Turn a Mac mini into a cluster](https://oss.zeabur.com/prompts/mac-mini.md).

---

## Instructions for the agent

I want to add my Mac mini to my team's Zeatend K3s cluster as a worker. Ask me for the node name <node-name> first.
Before each step, explain what it does. For any command that changes the system, ask me first and run it only after my OK.

VM resources (ask me first, with a suggested value; if something doesn't make sense, ask me instead of guessing):
- CPU: <cores>
- Memory: <GiB>
- Disk: <GiB>

Background:
- The cluster's K3s is installed with Zeatend, and nodes talk to each other over Tailscale (K3s's built-in integration).
- My Mac doesn't run K3s directly; it runs it in a Lima Ubuntu 26.04 VM (vz).
- The administrator gives me two secrets separately: a Tailscale auth key, and zeatend-config.yaml (which holds the join token).
- Don't print secrets, and don't ask me to paste them into the chat.

Steps:
1. Check my Mac: Apple silicon; memory at least 2 GiB and at most the Mac's total memory minus 2 GiB; enough free disk. If something doesn't make sense, go back and ask me.
2. If Homebrew isn't installed, ask me to install it myself from https://brew.sh. Then run brew install lima.
3. Save the YAML at the end of this file as ~/zeabur-vm/<node-name>.yaml, with cpus, memory, and disk set to the values I gave,
   then run limactl start --tty=false --name=<node-name> ~/zeabur-vm/<node-name>.yaml.
   The first run downloads an image of about 1 GB, so it takes a while.
4. Ask me to put zeatend-config.yaml in ~/zeabur-join/ with mode 600. Copy it into the VM with limactl copy
   and save it as /etc/zeatend/config.yaml (root, mode 600). Check it: distribution is k3s,
   it has join.server (like https://100.x.x.x:6443), and role is worker.
   If it has no host.nodeName, add host: {nodeName: <node-name>}. When you show its contents, hide the token line.
5. Ask me to paste the Tailscale auth key in my own Terminal (not run by you):
     read -rs KEY
     printf 'name=tailscale,joinKey=%s,extraArgs=--snat-subnet-routes=false\n' "$KEY" | limactl shell <node-name> sudo install -D -m 0600 /dev/stdin /etc/rancher/k3s/vpn-auth
     unset KEY
   Then use limactl shell <node-name> to check that the file exists and has mode 600, and that the joinKey value
   starts with tskey-auth-. Print only those 11 characters and nothing else:
     limactl shell <node-name> sudo sed -n 's/.*joinKey=\([^,]*\).*/\1/p' /etc/rancher/k3s/vpn-auth | cut -c1-11
   If the prefix is wrong, ask me to paste it again.
6. In the VM, write /etc/rancher/k3s/config.yaml.d/90-local.yaml with one line:
   vpn-auth-file: /etc/rancher/k3s/vpn-auth
7. In the VM, download the same Zeatend version as the main node from the releases of github.com/zeabur-oss/zeatend (linux-arm64; ask me for the version first),
   check it against SHA256SUMS, and install it to /usr/local/bin.
8. Run sudo zeatend plan and show me the result. plan may show the ports on the server as unreachable,
   because the VM hasn't joined the tailnet yet; if it does, tell me first and don't decide on your own. After my OK, run sudo zeatend apply.
9. Once the node is Ready, run sudo tailscale set --hostname=<node-name>.
10. Clean up the files in ~/zeabur-join and tell me: the node name, the VM resources, and the Tailscale address (tailscale ip -4).

VM config file (for step 3):

base: template:ubuntu-26.04
vmType: vz
cpus: <cores>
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
