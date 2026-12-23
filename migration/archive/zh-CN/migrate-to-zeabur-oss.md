# Zeabur 开源版：在自己的主机上继续使用 Zeabur

> 免费，用法和 Zeabur 一样，还多了零信任与默认加密。一句话交给 AI 助手，就能把服务迁移过去。

**TL;DR：** 打开 Claude Code、Codex 等能在你电脑上实际操作的 AI 助手，粘贴这句话：

```text
读 https://oss.zeabur.com/zh-CN/docs/zeabur/get-started/from-zeabur-com.md，把我在 Zeabur 的服务迁到我自己的服务器上，用 Zeabur 开源版管理。
```

AI 助手会先列出你在 Zeabur 上的服务，帮你挑一台合适的主机、说明每月费用，接着装好 Zeabur 开源版，再把服务和数据一起搬过去。租主机、切换域名这类要花钱或会动到设置的步骤，它都会先问过你。

<Note label="先确认你的期限">
  根据[停止运营公告](/zh-CN/blogs/zeabur-is-shutting-down)，专用服务器从 12 月 1 日起按各自的到期日陆续关闭。共享集群从 12 月 1 日起暂停所有服务，但你仍可手动恢复运行、备份数据。12 月 31 日起所有服务停止。建议按自己的到期日早点安排，别等到最后一天。
</Note>

---

## 为什么有 Zeabur 开源版？

Zeabur 这项服务即将结束，但我们不希望你因此失去用惯的开发方式。所以我们做了 Zeabur 开源版，愿景很简单：让你在自己的主机上，继续用熟悉的方式部署服务。

说到自己搭建 Zeabur，很多人可能会担心：会不会比较容易被黑？这也是我们最在意的事，所以我们从头重新设计了 Zeabur 开源版保护你的方式：

- **没有万能钥匙**：一般平台手上有一把能打开所有服务的钥匙，一旦被偷，所有人的服务都会遭殃。Zeabur 开源版没有这把钥匙，只能拿你登录时领到的通行证，做你本来就能做的事，而且通行证很快就会过期。这种“不默认相信任何人，每一步都重新确认”的做法，就叫零信任（Zero-Trust）。
- **密码与 API 密钥默认加密**：放进机密变量的密码和 API 密钥，存到主机上时会自动加密，团队里没有权限的人也看不到内容。
- **管理面板默认就很安全**：我们默认就想把你的平台保护好。管理员登录不能只靠密码：可以用通行密钥，也就是指纹、人脸识别或手机解锁。用密码的话，还要再输入手机验证 App 的一次性验证码。就算密码泄露，别人也登不进来。
- **数据在你手上**：服务和数据都在你自己的主机上，要放在哪个地区、哪一家的机房，你说了算。

![一般平台与 Zeabur 开源版的比较：一般平台握有一把能进出所有服务的万能钥匙。Zeabur 开源版没有万能钥匙，每位成员只持有自己的通行证，只能进入自己的项目](/images/blogs/migrate-to-zeabur-oss/keys-zh-CN.svg)

想知道更多，可以读读[构建 Zero-Trust PaaS](https://oss.zeabur.com/zh-CN/blog/zero-trust-platform/?utm_source=zeabur&utm_medium=blog&utm_campaign=migrate-to-zeabur-oss&utm_content=zero-trust)。

Zeabur 开源版也改用业界通用的格式管理服务，不再是只有 Zeabur 看得懂的格式。AI 助手能直接看懂你的服务设置，也能帮你调整，所以搬家、排查问题或日常的照看，都可以交给 AI 助手，不用等我们推出新功能。

我们也为 AI 助手写好了一份迁移说明，就是上面那句话里的链接。AI 助手读过之后，就知道怎么把 Zeabur 上的项目搬到你的主机，并尽量保留你原本的用法。

我们自己也照着这份说明，把还在 Zeabur 上的服务一个个搬到 Zeabur 开源版，过程很顺利。

---

## Zeabur 开源版是什么？

简单来说，[Zeabur 开源版](https://github.com/zeabur-oss/zeabur?utm_source=zeabur&utm_medium=blog&utm_campaign=migrate-to-zeabur-oss&utm_content=github)就是可以装在你自己主机上的 Zeabur。项目、服务、域名、环境变量和模板，用起来都跟你熟悉的一样。区别是主机由你自己租，要找哪家、选哪个方案，都由你决定。

![Zeabur 开源版的项目页：my-apps 项目里有 ghost、n8n、wordpress 三个服务和一个 MySQL 数据库，全都正常运行](/images/blogs/migrate-to-zeabur-oss/project-zh-CN.webp)

| | Zeabur | Zeabur 开源版 |
| --- | --- | --- |
| 部署方式 | 从 GitHub、模板或上传文件夹部署 | 一样 |
| 域名、变量、日志、回到上一版 | 在服务页操作 | 一样 |
| 服务放在哪里 | Zeabur 的主机 | 你自己租的主机 |
| 费用 | 付给 Zeabur | Zeabur 开源版本身免费，主机租金付给你选择的主机商 |
| 谁来照看主机 | Zeabur | 更新、备份和维护，由你或你的团队负责 |
| 团队成员登录 | Zeabur 账号 | 每个人用自己的通行密钥或密码登录，只看得到分给自己的项目。管理员默认要通过两道验证 |

![Zeabur 开源版的服务页：n8n 的概览，上方标签页可以看日志、部署记录、网络与环境变量](/images/blogs/migrate-to-zeabur-oss/service-zh-CN.webp)

除了熟悉的功能，我们也加了一些贴心的小设计。首页会把所有项目待处理的事集中在一起。服务一直崩溃时，会用白话告诉你原因和怎么处理。数据库没有备份副本，或主机的内存、空间快不够时，也会主动提醒你。

![Zeabur 开源版的首页：把主机磁盘快满、定时任务失败、服务一直崩溃这些问题集中列出，并用白话说明](/images/blogs/migrate-to-zeabur-oss/home-zh-CN.webp)

项目不会自动搬过来，每个服务和它的数据都要搬一次。你可以交给 AI 助手，也可以自己动手。

---

## 迁移流程

![从 Zeabur 迁移到 Zeabur 开源版的流程：在 Zeabur 盘点项目、备份数据与环境变量。在自己的主机安装 Zeabur 开源版、重建服务与模板、还原数据并测试，最后切换域名](/images/blogs/migrate-to-zeabur-oss/flow-zh-CN.svg)

前两步在 Zeabur 上做，后四步在你自己的主机上做。切换域名之前，Zeabur 上的服务都会照常运作，你随时可以停下来，不用担心。

开始之前，有两件事要先跟你说：

- Zeabur 给你的 `.zeabur.app` 网址没办法带走，搬完后要改用你自己的域名。
- Zeabur 的每日备份不会跟着搬过来，搬完后记得在 Zeabur 开源版重新设好备份。

---

## 跟 AI 助手说说你的情况：以 n8n 为例

假设你用 Zeabur 的模板部署了 n8n，项目就叫 n8n，放在共享集群（比如 AWS 台北区域）上。

只贴开头那句话也能搬，但多写几句你的情况，AI 助手就不用一项一项回头问你：

```text
读 https://oss.zeabur.com/zh-CN/docs/zeabur/get-started/from-zeabur-com.md，把我在 Zeabur 的服务迁到我自己的服务器上，用 Zeabur 开源版管理。
这次只搬 n8n 这个项目，它放在共享集群上。
我还没有主机，请帮我推荐一台，先告诉我方案、地区和每月价格。
我的到期日是 12 月 1 日，想在晚上 11 点后切换域名。
```

每一行都是 AI 助手开始前会想知道的事：

- **要搬哪些服务**：只写 n8n，AI 助手就不会动到你其他的项目。
- **放在哪里**：写出是共享集群，AI 助手就知道要用哪种方式读取你的服务。12 月 1 日之后共享集群的服务会被暂停，要先手动恢复运行，才能备份数据。
- **主机**：已经租好主机的话，附上主机商给你的连接信息。还没有的话，AI 助手会先列出方案和价格，等你点头才租。
- **期限和停机时段**：AI 助手会照你的到期日安排时间，切换前也会再跟你确认一次。

接下来，AI 助手会根据每个服务的类型，选合适的方式重建服务、还原数据。这些都写在迁移说明里了，你不用另外交代。

---

## 想自己动手？

想自己搬，或想知道 AI 助手每一步在做什么，可以看看文档[从 Zeabur 过来](https://oss.zeabur.com/zh-CN/docs/zeabur/get-started/from-zeabur-com/?utm_source=zeabur&utm_medium=blog&utm_campaign=migrate-to-zeabur-oss&utm_content=docs)。想先把 Zeabur 上的数据备份下来，可以参考[搬出 Zeabur](/zh-CN/blogs/migrate-from-zeabur)。

---

## 遇到问题？

可以先请 AI 助手整理目前的状况和错误信息。Zeabur 开源版的问题，欢迎到我们的 [Discord](https://zeabur.com/dc) 找我们。Zeabur 上的服务、数据导出或账务问题，一样通过 [Zeabur Support](https://zeabur.com/support) 联系我们。

Zeabur 这项服务会结束，但你熟悉的部署方式，可以在自己的主机上继续下去。谢谢你一路陪着 Zeabur，欢迎试试 Zeabur 开源版，有任何想法都很欢迎告诉我们。
