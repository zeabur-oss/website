---
title: 改善Ruby的开发体验
date: 2024-05-30
---

我们很高兴地宣布，Zeabur针对Ruby应用程序推出了多项新功能，以增强部署体验。这些更新提供了更大的灵活性和控制权，从而使您的Ruby服务设置过程更加顺畅和个性化。

## 构建命令

首先，您可以通过环境变量`ZBPACK_BUILD_COMMAND`定义在构建过程中初始化Ruby服务的命令：

```bash
ZBPACK_BUILD_COMMAND="bash scripts/build-ruby-assets.sh"
```

或者在`zbpack.json`中使用`build_command`：

```json
{
  "build_command": "bash scripts/build-ruby-assets.sh"
}
```

这将在服务构建完成的最后阶段执行。

## 启动命令

我们还允许用户通过设置环境变量`ZBPACK_START_COMMAND`或在`zbpack.json`中使用`start_command`来指定启动Ruby服务的命令：

```bash
ZBPACK_START_COMMAND="bundle exec puma -C config/puma.rb"
```

或者在`zbpack.json`中：

```json
{
  "start_command": "bundle exec puma -C config/puma.rb"
}
```

请注意，此选项会覆盖`ZBPACK_RUBY_ENTRY`选项。

## 设置Ruby版本

通过设置环境变量`ZBPACK_RUBY_VERSION`或在`zbpack.json`中使用`ruby.version`，您可以自定义服务使用的Ruby版本。

```bash
ZBPACK_RUBY_VERSION="3.0.2"
```

或者在`zbpack.json`中：

```json
{
  "ruby": {
    "version": "3.0.2"
  }
}
```

## 设置Ruby项目的入口点

通过设置环境变量`ZBPACK_RUBY_ENTRY`或在`zbpack.json`中使用`ruby.entry`，您可以覆盖服务的默认入口点。

```bash
ZBPACK_RUBY_ENTRY="app.rb"
```

或者在`zbpack.json`中：

```json
{
  "ruby": {
    "version": "3.0.2"
  }
}
```

这是一个简化的`ZBPACK_START_COMMAND`选项，允许您指定运行的Ruby文件：

```bash
ruby [the-entrypoint-to-run.rb]
```

如果您设置了`ZBPACK_START_COMMAND`，我们将优先采用`ZBPACK_START_COMMAND`而不是此选项。

## zbpack.json配置示例

下面是如何在`zbpack.json`文件中配置这些设置的示例：

```json
{
  "build_command": "bash scripts/build-ruby-assets.sh",
  "start_command": "bundle exec puma -C config/puma.rb",
  "ruby": {
    "version": "3.0.2"
  }
}
```

或者使用`entry`替代`start_command`：

```json
{
  "build_command": "bash scripts/build-ruby-assets.sh",
  "ruby": {
    "version": "3.0.2"
  },
  "entry": "app.rb"
}
```

## 总结

这些新配置让您能够精确地根据需求定制Ruby应用程序的构建和运行环境。通过利用`ZBPACK_BUILD_COMMAND`、`ZBPACK_START_COMMAND`、`ZBPACK_RUBY_VERSION`和`ZBPACK_RUBY_ENTRY`，您可以确保Zeabur上更可预测和流畅的部署过程。

我们希望这些改进能够提升您的部署体验。祝您编码愉快！
