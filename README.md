# 江西非遗数字专题网页

**赣韵风华** — 第八届全国大学生数字编辑创新大赛参赛作品，展示江西非物质文化遗产（美食、技艺、表演艺术三大类）的纯静态数字专题网页。

## 页面一览

| 页面 | 文件 | 内容 |
|------|------|------|
| 首页 · 赣韵风华 | `index.html` | 轮播 Banner、非遗概览与数据统计、三大类入口卡片、精选推荐 |
| 美食 · 赣味人间 | `html/food.html` | 6 项重点展示 + 5 项简要列表，数据驱动渲染 |
| 技艺 · 匠心赣造 | `html/craft.html` | 同美食页结构，内容为技艺类非遗 |
| 表演 · 赣风舞韵 | `html/perform.html` | 同美食页结构，额外支持音频播放 |

## 技术栈

- **HTML5** + **CSS3** + **JavaScript**（原生，无框架）
- **Bootstrap 5.3**（CDN：`cdn.jsdelivr.net/npm/bootstrap@5.3.0`）
- 纯静态架构，无后端、无数据库、无构建工具

## 目录结构

```
D:\AIGC\JiangXi\
├── index.html              # 首页 — 赣韵风华
├── html/
│   ├── food.html           # 子页 — 赣味人间
│   ├── craft.html          # 子页 — 匠心赣造
│   └── perform.html        # 子页 — 赣风舞韵
├── css/
│   ├── style.css           # 全局样式（CSS 变量 + 模块化组织）
│   └── responsive.css      # 响应式断点覆盖
├── js/
│   ├── main.js             # 数据定义 + 渲染函数 + 交互功能
│   └── form.js             # 表单校验
├── images/                 # 轮播图 / 美食非遗 / 技艺非遗 / 表演非遗
├── video/                  # 视频素材（待补充）
├── audio/                  # 音频素材（待补充）
├── doc/                    # 需求 / 设计文档
└── 文字素材/               # 非遗项目文字描述（.md 文件）
```

## 快速开始

本项目为纯静态页面，直接在浏览器打开即可：

```bash
# 方式一：双击 HTML 文件
# 首页
index.html

# 子页
html/food.html
html/craft.html
html/perform.html

# 方式二：本地服务器（推荐，避免路径问题）
python -m http.server 8080 -d "D:/AIGC/JiangXi"
# 然后访问 http://localhost:8080
```

## 模块架构

7 个功能模块，4 个页面共享 CSS 和 JS：

| 模块 | 位置 | 说明 |
|------|------|------|
| M1 导航与页脚 | 全部页面 | Bootstrap 响应式导航栏 + 页脚，`data-page` 驱动高亮 |
| M2 轮播展示 | 首页 | Bootstrap Carousel，5 张 banner 淡入淡出自动轮播 |
| M3 内容概览 | 首页 | 非遗介绍 + 数据统计 + 三大类入口卡片 + 精选推荐 |
| M4 美食专题 | `food.html` | JS 数据驱动渲染，6 项重点 + 5 项简要展示 |
| M5 技艺专题 | `craft.html` | 同 M4 结构，技艺类非遗内容 |
| M6 表演专题 | `perform.html` | 同 M4 结构，额外支持 `<audio>` 音频播放 |
| M7 交互功能 | 全部页面 | 9 项功能：导航高亮、毛玻璃、轮播、表单、滚动渐显、卡片悬停、返回顶部、背景音乐、懒加载 |

## 视觉设计规范

- **主色** `#2D6A6A`（青瓷绿） | **辅色** `#8B6F47`（陶土棕） | **底色** `#F5F0E8`（宣纸米白） | **点缀** `#C9A96E`（金色）
- **标题字体** `"Noto Serif SC", Georgia, serif` | **正文字体** `"Noto Sans SC", "Microsoft YaHei", sans-serif`
- CSS 变量集中定义在 `:root` 中（`--primary`, `--secondary`, `--bg`, `--accent` 等）

## 响应式断点

| 设备 | 断点 | 布局 |
|------|------|------|
| 手机 | `<768px` | 单列，轮播 60vh，导航折叠 |
| 平板 | `768–991px` | 两列布局 |
| 桌面 | `>=992px` | 完整三/四列布局 |

## 开发说明

- **数据驱动渲染**：非遗数据定义在 `main.js` 顶部数组中，通过 `renderFeaturedItems()` / `renderCompactItems()` 动态生成 DOM
- **页面判断**：三个子页共享 `main.js`，通过 `typeof featuredFoodItems !== 'undefined'` 判断当前页面
- **路径差异**：首页引用资源用 `css/style.css`，子页在 `html/` 目录下需用 `../css/style.css`
- **渐进增强**：M7 交互功能通过 `init*()` 函数在 `DOMContentLoaded` 中注册，各函数独立可拆

## 已知限制

- `video/` 和 `audio/` 目录当前为空，对应字段留空字符串时 JS 自动隐藏播放区域
- 背景音乐 `audio/background.mp3` 不存在，静默失败
- Logo 图片 `images/logo.png` 不存在，使用文字 Logo 替代
