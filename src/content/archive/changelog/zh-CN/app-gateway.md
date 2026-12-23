---
title: 介绍 Gateway
date: 2026-05-12
---

**Gateway** 是全新的项目级 Add-on——启用后就可以用一个入口，把多个域名的流量路由到项目中不同的服务，不用自己搭反向代理，也不用每个服务都单独绑一个域名。

## 一键启用

在项目侧边栏选择 **Add-ons** → **Gateway** → **Enable**，Gateway 服务就会自动创建好，可以马上开始添加路由。

![Gateway](/archive/images/4997e4c07e713455.avif)

## 添加路由

在 **Networking** 标签页，把域名指向任意服务和端口：

- **生成域名**——立即拿到免费的 `.zeabur.app` 子域名，不用配置 DNS。
- **自定义域名**——把 CNAME 指向 Zeabur，TLS 证书会自动处理。

## 每条路由独立的访问控制

每条路由都可以单独设置 **IP 白名单**或**黑名单**——让 `api.example.com` 对外开放，同时把 `admin.example.com` 限制在团队内部。目前仅支持 IPv4。

## 开始使用

完整用法请看 Gateway 文档，或直接从任意项目的 **Add-ons** 菜单启用。

---

有任何问题或反馈？欢迎到 Zeabur Forum 聊聊。
