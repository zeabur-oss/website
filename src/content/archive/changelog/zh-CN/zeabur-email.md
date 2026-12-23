---
title: 全新推出 Zeabur Email
date: 2026-02-05
---

我们很高兴推出 **Zeabur Email** — 一个专为开发者打造的企业级邮件发送 API 服务，让你无需处理复杂的邮件基础设施，即可实现可靠的邮件投递。

## 为什么选择 Zeabur Email？

从应用中发送邮件不应该需要你去配置 SMTP 服务器、管理投递信誉，或从头搭建队列系统。Zeabur Email 提供简洁的 REST API，让你专注于产品本身。

## 核心功能

### 简洁的 REST API

只需几行代码即可集成邮件发送功能。无需安装 SDK，一个 HTTP 请求搞定一切。

```bash
curl -X POST https://api.zeabur.com/v1/zsend/emails \
  -H "Authorization: Bearer zs_your_api_key" \
  -H "Content-Type: application/json" \
  -d '{
    "from": "hello@yourdomain.com",
    "to": ["user@example.com"],
    "subject": "欢迎！",
    "html": "<h1>欢迎使用我们的服务</h1>"
  }'
```

### 定时发送与批量发送

- **定时发送**：设定指定时间发送邮件，适合跨时区通知或营销活动。
- **批量发送**：向数千名收件人发送邮件，内置自动队列管理和速率控制。

### 附件支持

通过 API 上传附件，我们自动处理 MIME 编码，让发送带附件的邮件变得简单。

### 实时 Webhook 通知

精确掌握每封邮件的投递状态。配置 Webhook 接收实时状态更新：

- **已送达** — 邮件已到达收件人邮箱
- **已退信** — 地址无效或邮箱已满
- **被投诉** — 收件人将邮件标记为垃圾邮件

### 自定义域名管理

使用你自己的域名发送邮件，支持完整的 DKIM 和 SPF 验证。

### 灵活的 API Key 权限

创建多个 API Key，支持细粒度的权限控制：

- **完全访问** — 发送邮件、管理域名、配置 Webhook
- **仅发送** — 仅限发送邮件
- **只读** — 查询邮件状态

## 内置安全保障

- **HMAC-SHA256 Webhook 签名验证**，确保通知的真实性
- **DKIM/SPF 域名验证**，保障邮件可投递性和防伪
- **API Key 权限隔离**，降低密钥泄露时的影响范围

## 开始使用

Zeabur Email 目前处于 **Beta 测试** 阶段，本次招募名额有限。申请加入 Beta 测试：

1. 前往 Zeabur Email 页面 申请 Beta 测试资格
2. 通过审核后，添加并验证你的发送域名
3. 创建 API Key
4. 通过 REST API 发送第一封邮件

查看文档了解完整的 API 参考和使用指南。

---

有问题或反馈？欢迎访问我们的论坛与我们交流。
