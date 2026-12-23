---
title: Zeabur 迁移提醒｜建议今天（11/30）完成，用开源版把服务迁到自有服务器
date: 2026-11-30
---

迁移指南

## **建议今天（11/30）完成，用开源版把服务迁到自有服务器**

Dear Builder，

你目前在 Zeabur 上仍有服务在运行，以下是接下来的时间安排：

- **12 月 1 日起，共享集群**：服务会暂停。你仍然可以手动重新启动，把数据备份下来。
- **12 月 1 日起，独立服务器**：不能再续费，到了各自的到期时间就会停机。
- **12 月 31 日**：Zeabur 全面停止运营。

12 月 31 日 Zeabur 将会停止服务，但你的机器或服务可能在此之前就会停止服务，详细信息请参阅[停止运营公告](/zh-CN/archive/blog/zeabur-is-shutting-down)。很推荐你把服务迁到 Zeabur 开源版，迁移时如果需要帮忙，Zeabur 团队都会协助你。

Zeabur 开源版是可免费安装在自有服务器上的 Zeabur。从 Git 部署、上传文件夹、一键部署模板、添加域名与设置环境变量，操作方式均与 Zeabur 相同，服务与数据则保存在你自己的服务器上。

![Zeabur 开源版的项目页，架构图列出 chat、grafana、wiki 和 cadvisor 四个服务，全部正常运行](/archive/images/8b5434b3fec6306b.avif)

建议在今天（11 月 30 日）完成迁移。越晚开始，可用于迁移数据的时间就越少。请立即打开迁移说明页，查看完整步骤。

[立刻查看迁移方式 →](/zh-CN/archive/blog/migrate-to-zeabur-oss)

[开源版迁移指南](/zh-CN/docs/zeabur/get-started/from-zeabur-com)

共享集群的服务将于 12 月 1 日暂停，独立服务器也可能在 12 月 31 日前到期。建议尽早开始迁移，预留时间在新服务器上完成测试，再安排切换时间。

Keep building,

Zeabur Team
