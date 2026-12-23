---
title: 域名注册
date: 2026-03-30
---

我们很高兴宣布推出**域名注册**功能 — 你现在可以直接在 Zeabur 上搜索、购买和管理域名，不再需要额外的域名注册商。

过去在 Zeabur 上部署项目并绑定自定义域名，你需要在域名注册商、DNS 提供商和 Zeabur Dashboard 之间来回切换。现在，整个流程都在同一个地方完成：找到域名、购买、绑定到你的服务 — 全部只需几秒钟。

## 新功能

### 搜索与购买域名

支持 9 种热门顶级域名 — `.com`、`.net`、`.org`、`.io`、`.dev`、`.app`、`.co`、`.me`、`.xyz` — 即搜即买。域名通过 OpenSRS 注册，并自动配置 Cloudflare DNS，确保全球快速稳定的解析。

价格在购买前清楚显示，无隐藏费用、无额外加价。

### 一键绑定，自动配置 DNS

购买的域名只需一键即可绑定到你的服务。Zeabur 会自动创建正确的 DNS 记录 — 不需要手动配置 CNAME 或 A 记录，你的服务会立即在自定义域名上线。

这也与 Zeabur 的自动 SSL 证书配置无缝集成，你的域名从一开始就通过 HTTPS 提供服务。

### 完整 DNS 管理

完整的 DNS 记录管理功能内置于 Dashboard 和 CLI 中，支持以下记录类型的新增、修改和删除：

- `A` / `AAAA` — IPv4 和 IPv6 地址记录
- `CNAME` — 别名记录
- `MX` — 邮件交换记录
- `TXT` — 文本记录（SPF、DKIM、验证等）
- `SRV` — 服务定位记录
- `CAA` — 证书颁发机构授权
- `NS` — 名称服务器委派

这让 Zeabur 成为完整的 DNS 管理方案 — 你可以将子域名指向外部服务、设置邮件路由，或进行任何高级 DNS 配置，无需离开平台。

### 自动续费

不再因为忘记续费而失去域名。启用自动续费功能，无需手动操作即可保持域名有效。你也可以随时手动续费或调整续费期限。

### 注册人验证

ICANN 要求所有新域名注册都必须进行注册人邮箱验证。Zeabur 会引导你完成这个流程，如果你错过了验证邮件，可以直接从 CLI 重新发送或更新联系信息：

```bash
npx zeabur@latest domain verification resend --id <domain-id>
```

### 完整 CLI 支持

完整的域名生命周期都可以通过 Zeabur CLI 操作，方便自动化和脚本化域名管理：

- `zeabur domain search` — 查询所有支持 TLD 的可用性和价格
- `zeabur domain purchase` — 购买域名
- `zeabur domain list` — 查看所有已注册的域名
- `zeabur domain dns list/create/update/delete` — 管理 DNS 记录
- `zeabur domain renew` / `auto-renew` — 续费和自动续费管理
- `zeabur domain verification status/resend/update-contact` — ICANN 验证流程

## 常见问题

### 我可以把外面买的域名转入 Zeabur 吗？

目前还不行 — 但这已经在我们的 roadmap 上了。域名转移功能（转入和转出）预计在 2026 年第三季度完成。届时你可以把在其他注册商购买的域名转入 Zeabur，也可以把在 Zeabur 注册的域名转出到其他注册商。

## 开始使用

1. **创建注册人资料** — 前往 **Settings** → **Registrant Profiles**，填写你的联系信息（ICANN 域名注册必填）
2. **搜索域名** — 前往 **Domains** → **Register Domain**，输入你想要的名称，浏览可用的 TLD 和价格
3. **购买并绑定** — 购买域名后一键绑定到你项目中的任何服务

详细指南请参考文档。
