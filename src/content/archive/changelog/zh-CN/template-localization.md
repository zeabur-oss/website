---
title: 模板本地化
date: 2024-07-07
---

在 Zeabur，我们致力于通过提供满足多样化需求的工具来增强用户体验。在我们最新的更新中，我们很高兴地宣布在我们的模板中支持本地化，这使用户能够用多种语言创建和定制模板，从而更容易地接触和吸引全球受众。

![](/archive/images/f83ff3a120287ba9.avif)

## 模板本地化的好处

- **增强的用户体验：** 本地化确保用户以其偏好的语言与内容互动，改善理解和满意度。这带来了一种更加个性化和吸引人的体验。

- **更广泛的观众覆盖：** 通过支持多种语言，您可以将触角扩展到国际市场。这为与更广泛的受众连接打开了机会，增加了潜在的用户群体。

- **改善的 SEO：** 本地化内容在针对本地查询的搜索引擎中表现往往更好。这意味着您的模板页面可以在搜索结果中获得更高的排名，从不同地区吸引更多的自然流量。

- **竞争优势：** 提供本地化内容使您与只提供单一语言内容的竞争者区分开来。这可以成为一个关键的差异化因素，特别是在语言多样性显著的市场中。

## Zeabur 模板中本地化的使用

目前，Zeabur 模板的本地化只能通过 Template Resource YAML 实现。您可以在模板 URL 的末尾加上 `.yaml` 来下载模板的 Resource YAML，例如：

```bash
https://zeabur.com/templates/VZGGTI.yaml
```

下载资源 YAML 后，您可以使用本地化键添加本地化信息。

```yaml
apiVersion: zeabur.com/v1
kind: Template
metadata:
    name: RSSHub
spec:
    # 已省略
localization:
  zh-TW:
    description: RSSHub 是一个开源、易于使用且可扩展的 RSS 信息聚合器，能够从几乎所有来源生成 RSS 信息。
    variables:
      - key: PUBLIC_DOMAIN
        type: DOMAIN
        name: 网域
        description: 你想将 RSSHub 绑定在哪个网域上？
    readme: |-
        # RSSHub
        RSSHub 是一个开源、易于使用且可扩展的 RSS 信息聚合器，能够从几乎所有来源生成 RSS 信息。

        RSSHub 提供来自各种来源的数百万内容，我们充满活力的开源社区确保提供 RSSHub 的新路线、新功能和错误修复。
```

然后，您可以使用 Zeabur CLI 更新您的模板：

```bash
npx zeabur template update -c <template-code> -f <path-to-your-resource-yaml>
```

欲了解更多信息，您可以查看从 YAML 创建模板的本地化章节。

## 结论

在 Zeabur 模板中增加本地化支持继续实现我们提供多功能和用户友好工具的使命。通过让您轻松创建多语言内容，您可以在数字化努力中达到新的高度。今天就探索新的本地化功能，体验轻松吸引全球受众的好处。

请继续关注 Zeabur 的更多更新和改进，因为我们将继续创新和改进我们的平台，以满足您不断变化的需求。
