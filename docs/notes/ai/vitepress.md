---
title: VitePress 博客搭建
date: 2026-10-22
description: 用 VitePress + Teek 主题搭建个人博客：选型、关键配置、GitHub Pages 部署与踩坑记录。
categories: [前端]
tags: [vitepress, 建站]
coverImg: /covers/vitepress.svg
top: true
---

# VitePress 博客搭建记录

这个博客用 VitePress + Teek 主题搭建，部署在 GitHub Pages 上。这里记录一下搭建过程和踩过的坑。

## 选型

- VitePress：用 Markdown 写文章，构建成静态站点，加载快、SEO 友好。
- Teek 主题：自带博客首页、文章列表、右侧卡片和本地搜索，几乎开箱即用。

## 关键配置

- `docs/.vitepress/config.mts`：站点名、导航、侧边栏和部署 base。
- `docs/.vitepress/teek-config.ts`：Banner、文章列表、右侧卡片等外观配置。
- 部署在 GitHub Pages 的子路径下，`base` 设为 `/my-blog/`。

## 踩坑

Windows 11 + Node 24 环境下，esbuild 压缩较大的 chunk 会随机失败（evanw/esbuild#4559），
把构建目标改为 `esnext` 并使用 terser 压缩后构建才稳定。
