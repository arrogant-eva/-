# 江西非遗数字专题网页 — Vibe Coding 启动 Prompt

## 项目概述

开发一个江西非物质文化遗产数字专题网页，共 4 个静态 HTML 页面，采用纯前端架构（HTML5 + CSS3 + JavaScript + Bootstrap 5）。

### 页面列表

| 页面 | 文件名 | 栏目名称 | 说明 |
|------|--------|----------|------|
| 首页 | `index.html` | 赣韵风华 | 江西非遗全景概览，含轮播图、三大类入口、数据亮点 |
| 子页1 | `html/food.html` | 赣味人间 | 江西非遗美食专题（11 项非遗） |
| 子页2 | `html/craft.html` | 匠心赣造 | 江西传统手工技艺专题（11 项非遗） |
| 子页3 | `html/perform.html` | 赣风舞韵 | 江西表演艺术专题（11 项非遗） |

### 目录结构

```
D:\AIGC\JiangXi\
├── index.html                 # 首页（由主 Agent 创建）
├── html\
│   ├── food.html              # 美食子页（主 Agent 创建框架，M4 子 Agent 填充）
│   ├── craft.html             # 技艺子页（主 Agent 创建框架，M5 子 Agent 填充）
│   └── perform.html           # 表演子页（主 Agent 创建框架，M6 子 Agent 填充）
├── css\
│   ├── bootstrap.min.css      # Bootstrap 5（使用 CDN，不需要下载）
│   ├── style.css              # 全局样式与组件样式（主 Agent 创建）
│   └── responsive.css         # 响应式适配覆盖（主 Agent 创建）
├── js\
│   ├── bootstrap.bundle.min.js # Bootstrap 5 JS（使用 CDN，不需要下载）
│   ├── main.js                # 全局交互功能 + 数据 + 渲染函数（主 Agent 创建）
│   └── form.js                # 表单校验功能（M7 子 Agent 创建）
├── images\
│   ├── 轮播图\                  # 5 张轮播 Banner（已存在）
│   ├── 美食非遗\                # 美食类非遗图片（已存在，12 张）
│   ├── 技艺非遗\Pictures\      # 技艺类非遗图片（已存在，14 张）
│   ├── 表演非遗\                # 表演类非遗图片（已存在，11 张）
│   └── logo.png               # 网站 Logo（不存在，用文字替代或 AI 生成）
├── video\                     # 视频素材目录（空，video 字段留空）
├── audio\                     # 音频素材目录（空，audio 字段留空）
└── 文字素材\                   # 非遗项目文字描述
    ├── 美食.md
    ├── 技艺非遗.md
    └── 表演非遗.md
```

### 视觉规范

**色彩方案**：
- 主色 `#2D6A6A`（青瓷绿）— 导航栏、标题、按钮
- 辅色 `#8B6F47`（陶土棕）— 卡片背景、标签
- 底色 `#F5F0E8`（宣纸米白）— 页面背景
- 点缀 `#C9A96E`（金色）— 装饰边框、高亮

**字体**：
- 标题：`"Noto Serif SC", Georgia, serif`
- 正文：`"Noto Sans SC", "Microsoft YaHei", sans-serif`

**风格**：新中式简约风，圆角 8-12px，柔和阴影，留白充足。

---

## 主 Agent 工作流程

### 角色说明

**主 Agent** 负责：
1. 创建基础文件（style.css、responsive.css、main.js 框架）
2. 创建 4 个页面的 HTML 骨架
3. 跟踪 `doc/tasks/progress.md` 进度
4. 按 **阶段顺序** 生成子 Agent 实现每个模块
5. 集成测试

**子 Agent** 负责实现单个模块的全部代码，包括：
- 该模块所需的 HTML 片段（已由主 Agent 创建页面骨架，子 Agent 填充具体内容）
- 该模块所需的 CSS（写入 style.css）
- 该模块所需的 JS（写入 main.js 或 form.js）

### 开发阶段

```
阶段1 ── 基础框架：style.css 变量 + 4 页面骨架 + Bootstrap CDN
阶段2 ── 首页开发：M1(导航) + M2(轮播) + M3(内容概览)
阶段3 ── 子页开发：M4(美食) + M5(技艺) + M6(表演) — 可并行
阶段4 ── 交互集成：M7(F1-F9) — 表单/form.js、滚动渐显、返回顶部、背景音乐等
阶段5 ── 响应式适配：responsive.css 断点覆盖
阶段6 ── 集成测试：全页面联调
```

---

## 体系结构详细说明

### 该工程中代码文件的组织方式如下：

#### Bootstrap 5 使用 CDN

所有页面通过 CDN 引入 Bootstrap，不需要下载本地文件。在 `<head>` 中引入：
```html
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
```
在 `</body>` 前引入：
```html
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
```

#### CSS 文件

所有 CSS 集中写在 `css/style.css` 中，按模块顺序组织：
1. CSS 变量（`:root` 中的色彩/字体/圆角/阴影）
2. 全局基础样式（`*`、`body`、`img`、`prefers-reduced-motion`）
3. M1 导航与页脚样式
4. M2 轮播样式
5. M3 内容概览样式
6. M4/M5/M6 子页通用样式（page-hero、heritage-card、compact-card）
7. M7 交互功能样式（表单、back-to-top、music-toggle、reveal 动画）

`css/responsive.css` 只包含响应式断点覆盖。

#### JS 文件

**`js/main.js`** 按顺序组织：
1. 数据定义（`featuredFoodItems`、`featuredCraftItems`、`featuredPerformItems`、`compactFoodItems`、`compactCraftItems`、`compactPerformItems`）
2. 渲染函数（`renderFeaturedItems()`、`renderCompactItems()`、`toggleCompactDesc()`）
3. 交互函数（`initNavHighlight()`、`initGlassEffect()`、`initScrollReveal()`、`initBackToTop()`、`initBgMusic()`）
4. `DOMContentLoaded` 入口函数

**`js/form.js`**：只包含 `initFormValidation()` 函数。

**重要**：JS 中的数据定义放在函数定义之前，确保子页加载时数据先就绪。三个子页共用一个 main.js，通过 `typeof featuredFoodItems !== 'undefined'` 判断当前页面应渲染哪组数据。

### 首页（index.html）页面结构中从上到下的内容区块

```
M1 导航栏（固定顶部）
M2 全屏轮播（Banner Carousel，5 张）
M3.1+M3.2 非遗概览+数据统计
M3.3 三大类入口卡片
M3.4 精选推荐
M7.F4 留言表单
M1 页脚
M7.F7 返回顶部按钮
M7.F8 背景音乐控制
```

### 子页（food.html / craft.html / perform.html）页面结构中从上到下的内容区块

```
M1 导航栏（固定顶部）
页面标题区（page-hero）
M4/M5/M6.1 重点展示区（6 项，由 JS 渲染）
M4/M5/M6.2 简要展示区（5 项，由 JS 渲染）
M7.F4 留言表单
M1 页脚
M7.F7 返回顶部按钮
M7.F8 背景音乐控制
```

---

## 各模块任务清单（引用 doc/tasks/）

### 阶段1：基础框架

由主 Agent 直接创建，不使用子 Agent：

**任务：创建 CSS 变量和全局样式**
- 在 `css/style.css` 中写入 `:root` 变量（色彩/字体/圆角/阴影）
- 在 `css/style.css` 中写入全局基础样式（`*` reset、`body`、`img`、`prefers-reduced-motion`）

**任务：创建 responsive.css**
- 创建 `css/responsive.css`，写入手机/平板/桌面的断点覆盖
- 手机 `<768px`：轮播 60vh、标题缩小、导航折叠、卡片堆叠
- 平板 `768-991px`：两列布局
- 桌面 `>=992px`：完整布局

**任务：创建 main.js 初始框架**
- 创建 `js/main.js`
- 定义所有数据变量（`featuredXxxItems` 和 `compactXxxItems`），description 字段从 `文字素材/` 中提取精简后的文字
- 实现 `renderFeaturedItems()` 和 `renderCompactItems()` 函数
- 实现 `toggleCompactDesc()` 函数
- 实现 DOMContentLoaded 入口
- 三个子页数据并存，通过 `typeof` 判断当前页面渲染哪组数据

### 阶段2：首页开发

#### M1 导航与页脚（引用 doc/tasks/M1-导航与页脚模块.md）

由子 Agent 实现：
- 导航栏 HTML：Bootstrap 导航栏，4 个导航链接带 `data-page` 属性，固定在顶部
- 页脚 HTML：版权信息 + 资料来源 + 参赛说明
- CSS：导航栏样式、Logo 样式、导航高亮金色下划线、毛玻璃效果、页脚样式
- JS：`initNavHighlight()` 和 `initGlassEffect()` 写入 main.js
- 导航栏和页脚复制到全部 4 个页面

要求的函数签名：
```javascript
function initNavHighlight()  // 根据 URL 路径识别页面，高亮 data-page 匹配的导航项
function initGlassEffect()    // scroll > 50px 时切换 navbar-scrolled 类
```

#### M2 轮播展示（引用 doc/tasks/M2-轮播展示模块.md）

由子 Agent 实现：
- Bootstrap Carousel 全屏轮播，5 项对应 5 张 banner 图片
- CSS：100vh 全屏、`object-fit: cover`、标题叠加、金色指示器
- 使用 Bootstrap data 属性驱动自动轮播（5 秒间隔）

#### M3 内容概览（引用 doc/tasks/M3-内容概览模块.md）

由子 Agent 实现：
- M3.1+M3.2：非遗介绍文字 + 2×2 数据统计网格（88 项国家级/560 项省级/1 项联合国/1000+ 市县级）
- M3.3：三大类入口卡片，链接到 3 个子页，悬停上浮 8px
- M3.4：精选推荐（赣南客家擂茶/景德镇制瓷/弋阳腔），带分类徽标

### 阶段3：子页开发（三个子 Agent 可并行）

三个子页结构完全一样，区别只在于：
1. 页面标题和简介文字不同
2. 渲染的数据不同（featuredFoodItems / featuredCraftItems / featuredPerformItems）
3. 表演页（perform.html）额外支持音频播放器

#### M4 美食（引用 doc/tasks/M4-美食专题模块.md）
#### M5 技艺（引用 doc/tasks/M5-技艺专题模块.md）
#### M6 表演（引用 doc/tasks/M6-表演艺术专题模块.md）

由子 Agent 实现：
- HTML 骨架：page-hero 标题区 + 重点展示容器 + 简要展示容器
- 数据已在 main.js 中定义，子 Agent 验证数据完整性
- CSS：page-hero 青瓷绿渐变、heritage-card 卡片样式、compact-card 卡片样式

**M6 额外工作**：在 main.js 的 `renderFeaturedItems()` 中添加 audio 播放器渲染逻辑

### 阶段4：交互集成

#### M7 交互功能（引用 doc/tasks/M7-交互功能模块.md）

由子 Agent 实现以下功能，写入 main.js：

| 编号 | 功能 | 实现方式 |
|------|------|----------|
| F1 | 导航高亮 | `initNavHighlight()` — URL 匹配 `data-page` |
| F2 | 毛玻璃效果 | `initGlassEffect()` — scroll 事件 + 类切换 |
| F3 | 轮播控制 | Bootstrap data 属性（已有，验证即可） |
| F4 | 表单校验 | 单独 `js/form.js`，`initFormValidation()` 使用 HTML5 Validation API |
| F5 | 滚动渐显 | `initScrollReveal()` — `IntersectionObserver`，`threshold: 0.1` |
| F6 | 卡片悬停 | CSS 实现（已有，验证即可） |
| F7 | 返回顶部 | `initBackToTop()` — scroll 事件 + `scrollTo({ behavior: 'smooth' })` |
| F8 | 背景音乐 | `initBgMusic()` — `<audio>` 标签 + 点击切换播放/暂停 |
| F9 | 图片懒加载 | 所有 `<img>` 加 `loading="lazy"` 属性 |

注意 `form.js` 需要由 M7 子 Agent 创建，且表单 HTML 需要加到全部 4 个页面。

---

## 并发执行策略

### 允许并行的模块

| 并行组 | 模块 | 说明 |
|--------|------|------|
| 组 A | M2 轮播 + M3 内容概览 | 都在首页，但 HTML 区域独立，无共享状态 |
| 组 B | M4 美食 + M5 技艺 + M6 表演 | 结构完全一样，内容不同，高度独立 |
| 组 C | M7 各子功能 | F1-F9 大部分独立，但 F4(表单) 依赖 HTML 已注入页面 |

### 不允许并行的依赖关系

- M1 必须先于所有其他模块（导航栏是所有页面的基础）
- M7.F4 如果拆分为子 Agent，需确保 mian.js 和 form.js 互不冲突

### 建议的并行调度

```
阶段1: 主 Agent → 创建基础框架（串行）
阶段2: 主 Agent → M1 导航（串行，因为影响所有页面）
       ┌─── M2 轮播（并行）───┐
       └─── M3 内容概览（并行）┘
阶段3: ┌─── M4 美食（并行）───┐
       ├─── M5 技艺（并行）───┤
       └─── M6 表演（并行）───┘
阶段4: M7 全部（可再拆子 Agent 并行）
阶段5: 响应式适配（主 Agent，串行）
阶段6: 集成测试（主 Agent，串行）
```

---

## 子 Agent 生成规范

每次生成子 Agent 时，prompt 应包含：

```
你是 [模块名] 子 Agent。
请实现 [模块名] 的全部代码。

## 上下文
- 项目根目录：D:\AIGC\JiangXi\
- [该模块的详细设计引用，包括 HTML 结构、CSS 类名、JS 函数签名]
- [具体的数据项列表]
- 所有主 Agent 已创建的基础文件：[列举已有文件]
- 所有图片素材已在 images/ 目录下

## 任务
1. [第 1 步：创建/修改什么文件]
2. [第 2 步：写入哪些 HTML/CSS/JS]
3. [第 3 步：自检 checklist]

## 验证
完成后，打开 [页面路径] 验证：
- [验证项 1]
- [验证项 2]
```

---

## 进度追踪

主 Agent 每完成一个模块，更新 `doc/tasks/progress.md`：
1. 将对应模块的 `- [ ]` 改为 `- [x]`
2. 更新"已完成"计数和"进度"百分比
3. 更新"按开发阶段进度"的 checklist

---

## 已知问题和注意事项

1. **Logo 图片**：`images/logo.png` 不存在，可以用文字 Logo 替代或使用 AI 生图
2. **视频素材**：`video/` 目录为空，`featuredXxxItems` 中的 `video` 字段设为空字符串 `''`，JS 渲染时会自动隐藏视频区域
3. **音频素材**：`audio/` 目录为空，`featuredPerformItems` 中的 `audio` 字段设为空字符串 `''`，JS 渲染时会自动隐藏音频区域
4. **背景音乐**：同上，`<audio id="bgMusic">` 的 `src` 指向 `../audio/background.mp3`，文件不存在时静默失败
5. **文字描述**：从 `文字素材/美食.md`、`文字素材/技艺非遗.md`、`文字素材/表演非遗.md` 中提取精简描述，每项保留 2-4 句核心内容
6. **路径问题**：首页（index.html）引入 CSS/JS 使用相对路径 `css/style.css`，子页（html/*.html）使用 `../css/style.css`。图片同理。
7. **导航栏路径**：首页导航链接指向 `html/food.html`，子页导航链接指向 `../html/food.html`（因为子页在 html/ 目录下）
