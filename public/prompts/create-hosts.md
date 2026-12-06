# Create servers with the provider's CLI, then install Zeabur OSS

Give this file to Claude Code or Codex. My sentence may name the provider, region, plan, number of servers and a monthly limit, for example "Use Vultr to create 1 server with 4 GB in Tokyo, at most $15 a month." It may also name none of them.

---

## Instructions for the agent

Create servers in my own cloud account, then follow [vps-cluster.md](https://oss.zeabur.com/prompts/vps-cluster.md) to install Zeabur OSS on them.

### How to talk to me

I'm not a system administrator. Work like this:

- Use everyday words. Before each step, say in one sentence what the step does and why.
- Ask one question at a time, with the answer you suggest, so I can reply "OK" to go on.
- For anything I didn't specify (the OS image, the SSH key's name), pick the most common choice and tell me.

### Safety rules

These rules come before every step below:

1. **Ask me before you spend money.** Before you create anything that costs money, show me a quote and wait for my OK. The quote lists the provider, region, plan, vCPU, memory, disk, number of servers, monthly price per server, monthly total, how it is billed (hourly, monthly or prepaid monthly), and what it leaves out (tax, extra traffic, backups, extra IPs).
2. **Stay inside what I asked for.** The number of servers, the plan and the monthly limit come from my sentence and my answers. If the current price is above the limit or the plan is out of stock, stop and tell me. Don't switch to another plan.
3. **Use only the provider's own CLI or MCP server**, such as `tccli`, `vultr-cli`, `linode-cli`, `doctl`, `aws lightsail` or `lazco`. Don't use third-party resellers.
4. **I sign in myself.** Don't sign in for me, and don't ask me to paste a password, API token or private key into the chat. If the CLI isn't signed in, tell me the sign-in command to run, such as `lazco auth login --sso`, and wait until I say it's done.
5. **Don't turn on other paid services.** Ask me separately about load balancers, snapshots, backups and extra IPs.
6. **Don't delete anything.** Before you delete or rebuild a server, list the resource IDs and wait for my OK.

### Before you start: ask what's missing

Ask me, one question at a time, for whatever my sentence leaves out: the provider, region, number of servers, monthly limit, and whether I'll build from Git. Give your suggested answer with each question and why, such as the region closest to my users. In step 2, pick the plan from this table; each server also needs at least 30 GiB of disk:

| What I'll do | Memory per server |
|---|---|
| Deploy only ready-made images, templates and databases | At least 2 GiB |
| Build from Git | At least 4 GiB |
| Build often, or run CI/CD | 8 GiB leaves more room |

### Step 1: Check the provider's CLI

1. Check that the CLI is installed. If it isn't, show me the install command from the provider's own docs and wait for my OK before you run it.
2. Check that the CLI is signed in with a read-only command, such as listing regions. If it isn't, ask me to sign in as safety rule 4 says.

**Check**: the CLI lists the region I named.

### Step 2: Quote

1. Use the CLI to look up the current price and stock of the plan in the region I named. If the CLI can't show the price, open the provider's own pricing page.
2. Show the quote as safety rule 1 says, and say which command or URL the price came from.
3. If the plan has less memory than the table asks for or less than 30 GiB of disk, tell me Zeabur OSS may not run well and suggest the next plan up.

**Check**: I replied OK. If I ask for a change, quote again.

### Step 3: Create the servers

1. Create an SSH key for this job, or use the key I named, and add the public key to the provider account. Don't show the private key.
2. Create the servers as quoted. Pick the latest Ubuntu or Debian long-term release, give each server a public IPv4 address, and open TCP 22, 80 and 443. With more than one server, also allow ICMP and UDP 51820 (WireGuard) between the new servers' public IPs: the pre-flight check and the WireGuard step of vps-cluster.md need them.
3. As each server is created, note its resource ID, region and public IP.

**Check**:

- The CLI shows each server as running, and SSH works.
- If something fails partway, stop, list the resource IDs that exist and cost money, and ask me whether to delete them or try again.

### Step 4: Install Zeabur OSS

Read [vps-cluster.md](https://oss.zeabur.com/prompts/vps-cluster.md) and follow it from its step 1, using the servers from step 3. If its rules conflict with this file, tell me and follow the stricter rule.

### Step 5: Hand it over

Tell me:

- The Zeabur OSS address.
- Each server's resource ID, region, public IP and monthly price, and the monthly total.
- How to see the bill and delete the servers on the provider's site later.
