# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

江西非遗数字专题网页 — 4 个静态 HTML 页面的纯前端项目，展示江西非物质文化遗产（美食、技艺、表演艺术三大类）。作品结构参见 `doc/high-level-design.md`，详细设计见 `doc/detailed-design.md`。

## 技术栈

- **HTML5** + **CSS3** + **JavaScript**（无框架、无构建工具）
- **Bootstrap 5.3**（CDN 引入：`cdn.jsdelivr.net/npm/bootstrap@5.3.0`）
- 纯静态架构，无后端、无数据库、无 npm

## 目录结构

```
D:\AIGC\JiangXi\
├── index.html              # 首页 — 赣韵风华
├── html/
│   ├── food.html           # 子页 — 赣味人间
│   ├── craft.html          # 子页 — 匠心赣造
│   └── perform.html        # 子页 — 赣风舞韵
├── css/
│   ├── style.css           # 全部样式（CSS 变量 + 模块化组织）
│   └── responsive.css      # 响应式断点覆盖
├── js/
│   ├── main.js             # 数据定义 + 渲染函数 + 交互功能
│   └── form.js             # 表单校验（M7.F4）
├── images/                 # 轮播图/美食非遗/技艺非遗/表演非遗
├── video/                  # 视频素材（当前为空）
├── audio/                  # 音频素材（当前为空）
├── doc/                    # 需求/设计/任务文档
└── 文字素材/               # 非遗项目文字描述（.md 文件）
```

## 模块架构（7 个模块）

| 模块 | 位置 | 内容 |
|------|------|------|
| M1 导航与页脚 | 全部 4 页面 | Bootstrap 导航栏 + 页脚，`data-page` 属性驱动高亮 |
| M2 轮播展示 | 首页 | Bootstrap Carousel，5 张 banner 淡入淡出 |
| M3 内容概览 | 首页 | 非遗介绍 + 数据统计 + 三大类入口卡片 + 精选推荐 |
| M4 美食专题 | food.html | JS 数据驱动渲染：6 项重点 + 5 项简要展示 |
| M5 技艺专题 | craft.html | 同 M4 结构，内容为技艺类非遗 |
| M6 表演专题 | perform.html | 同 M4 结构，额外支持 audio 播放器 |
| M7 交互功能 | 全部页面 | F1-F9（导航高亮、毛玻璃、轮播、表单、滚动渐显、卡片悬停、返回顶部、背景音乐、懒加载）|

## 关键开发模式

- **数据驱动渲染**：非遗数据定义在 `main.js` 顶部的数组中，通过 `renderFeaturedItems()` / `renderCompactItems()` 动态生成 DOM
- **页面判断**：三个子页共享 `main.js`，通过 `typeof featuredFoodItems !== 'undefined'` 判断当前页面渲染哪组数据
- **路径差异**：首页引用资源用 `css/style.css`，子页在 `html/` 目录下需用 `../css/style.css`
- **渐进增强**：M7 交互功能通过 `init*()` 函数在 `DOMContentLoaded` 中注册，各函数独立可拆

## 视觉设计规范

- **主色** `#2D6A6A`（青瓷绿） | **辅色** `#8B6F47`（陶土棕） | **底色** `#F5F0E8`（宣纸米白） | **点缀** `#C9A96E`（金色）
- **标题字体** `"Noto Serif SC", Georgia, serif` | **正文字体** `"Noto Sans SC", "Microsoft YaHei", sans-serif`
- CSS 变量集中定义在 `:root` 中（`--primary`, `--secondary`, `--bg`, `--accent`, `--font-title`, `--font-body` 等）

## 响应式断点

- `<768px`：单列，轮播 60vh，导航折叠
- `768-991px`：两列布局
- `>=992px`：完整三/四列布局

## 常用开发命令

本项目为纯静态文件，无需构建。直接在浏览器打开 HTML 文件即可预览：
- 首页：双击 `index.html`
- 子页：双击 `html/food.html`（或 craft/perform）

如需本地服务器，可用：
```bash
# Python
python -m http.server 8080 -d "D:/AIGC/JiangXi"

# Node (如果安装了 serve)
npx serve "D:/AIGC/JiangXi"
```

## 已知限制

- `video/` 和 `audio/` 目录当前为空，项目中 video/audio 字段留空字符串，JS 渲染时自动隐藏对应区域
- 背景音乐 `audio/background.mp3` 不存在，静默失败
- Logo 图片 `images/logo.png` 不存在，使用文字 Logo 替代
- 不使用本地 Bootstrap 文件，全部依赖 CDN
