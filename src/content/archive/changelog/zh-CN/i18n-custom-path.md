---
title: 国际化和自定义路径
date: 2023-04-06
---

## 简体和繁体中文的国际化

![](/archive/images/92bea8d5cafc3784.avif)

我们在控制台中增加了对中文的支持。

要更改语言，你可以前往设置模态框，并选择你的语言偏好。

来自 Zeabur 的电子邮件通知将与你在控制台中设置的语言保持一致！

## Node.js 服务的自定义构建和启动命令

![](/archive/images/1c59bd71d9f176fd.avif)

你现在可以覆盖 Node.js 服务的默认构建和启动命令！这对于使用单一代码库项目或有不同于默认框架配置的自定义配置非常有用。

这一功能很快也会在其他提供商（Go、Python、Java 等）中可用！

## Node.js 服务的自定义输出路径

![](/archive/images/ee477275e9e8ef7f.avif)

对于一些以静态文件为输出的项目（例如 Vite、create-react-app 或不使用 SSR 的 Astro），你可以提供输出目录，Zeabur 将其部署为静态文件。这可以帮助你减少 CPU 和内存的使用，因为你不需要任何运行时来服务这些文件。

这一功能很快也会在其他提供商（Go、Python、Java 等）中可用！

## 编辑原始变量

![](/archive/images/f5065964beabbc74.avif)

你现在可以在原始编辑器中编辑你的变量，这对于想要从 .env 文件导入或导出现有变量的情况非常有用。

## 变量引用

![](/archive/images/23276c3a81563d26.avif)

你现在可以在变量编辑器中使用模板语法引用其他变量。真实值将在部署过程中自动解析。

## 项目图标和描述

![](/archive/images/f8d6919f8e62f175.avif)

你现在可以为每个项目设置项目图标和描述。

## 其他更新

1. 我们已达到 100 个开发者计划订阅！感谢你的支持。
2. Node.js 提供商：支持 Astro SSR https\://github.com/zeabur/astro-ssr-template
3. PHP 提供商：支持 ThinkPHP <https://github.com/zeabur/thinkphp-template>
4. PHP 提供商：支持 Codeigniter <https://github.com/zeabur/codeigniter-template>
5. 服务市场：支持 SurrealDB <https://surrealdb.com/>
6. 服务市场：支持 AFFiNE <https://affine.pro/>

## 修复的错误

1. 市场服务指标
2. 避免用户删除项目的最后一个环境
3. 使用指标值加倍
4. 构建日志流到运行时日志窗口
5. 点击项目列表页面中的加号图标无法打开创建服务模态框
