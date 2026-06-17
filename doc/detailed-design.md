# 江西非遗数字专题网页 — 详细设计文档

## 一、文档概述

### 1.1 编写目的
本文档基于概要设计文档（`doc/high-level-design.md`），对每个模块进行详细设计，明确具体的 HTML 结构、CSS 类名、JavaScript 函数签名、数据结构和事件处理逻辑，为开发实施提供精确的技术规范。

### 1.2 适用范围
本文档适用于本项目的开发人员。每个模块的描述足够独立，可据此进行独立的开发与测试。

### 1.3 参考文档
- 《江西非遗数字专题网页 — 需求文档》（`doc/proposal.md`）
- 《江西非遗数字专题网页 — 概要设计文档》（`doc/high-level-design.md`）

---

## 二、文件目录结构

```
D:\AIGC\JiangXi\
├── index.html                    # 首页 — 赣韵风华
├── html\
│   ├── food.html                 # 子页 — 赣味人间
│   ├── craft.html                # 子页 — 匠心赣造
│   └── perform.html              # 子页 — 赣风舞韵
├── css\
│   ├── bootstrap.min.css         # Bootstrap 5 框架（CDN 或本地）
│   ├── style.css                 # 全局样式与组件样式
│   └── responsive.css            # 响应式适配覆盖
├── js\
│   ├── bootstrap.bundle.min.js   # Bootstrap 5 JS（CDN 或本地）
│   ├── main.js                   # 全局交互功能（M7）
│   └── form.js                   # 表单校验功能（M7.F4）
├── images\
│   ├── 轮播图\                    # 5 张轮播 Banner
│   ├── 美食非遗\                  # 美食类非遗图片
│   ├── 技艺非遗\                  # 技艺类非遗图片
│   ├── 表演非遗\                  # 表演类非遗图片
│   └── logo.png                  # 网站 Logo
├── video\                        # 视频素材
├── audio\                        # 音频素材（背景音乐 + 表演唱段）
├── doc\                          # 文档
└── 文字素材\                      # 非遗项目文字描述
```

---

## 三、模块 M1 — 导航与页脚模块

### 3.1 HTML 结构

#### 3.1.1 导航栏结构（全部 4 个页面共享）

```html
<header>
  <nav class="navbar navbar-expand-lg navbar-dark fixed-top" id="mainNavbar">
    <div class="container">
      <!-- Logo -->
      <a class="navbar-brand" href="../index.html">
        <img src="../images/logo.png" alt="江西非遗" height="36">
        <span>江西非遗</span>
      </a>
      <!-- 汉堡菜单按钮（移动端） -->
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
              data-bs-target="#navbarNav" aria-controls="navbarNav"
              aria-expanded="false" aria-label="切换导航">
        <span class="navbar-toggler-icon"></span>
      </button>
      <!-- 导航链接 -->
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <a class="nav-link" href="../index.html" data-page="index">赣韵风华</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="../html/food.html" data-page="food">赣味人间</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="../html/craft.html" data-page="craft">匠心赣造</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="../html/perform.html" data-page="perform">赣风舞韵</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</header>
```

**设计要点**：
- `data-page` 属性用于 JS 识别当前页面，值分别为 `index` / `food` / `craft` / `perform`
- 固定顶部使用 `fixed-top` 类
- 响应式折叠通过 `navbar-expand-lg` 实现，`lg` 断点（992px）以上展开，以下折叠

#### 3.1.2 页脚结构（全部 4 个页面共享）

```html
<footer class="footer section">
  <div class="container">
    <div class="row">
      <div class="col-12 text-center">
        <p class="footer-copyright">© 2026 江西非遗数字专题网页</p>
        <p class="footer-source">
          资料来源：江西省非物质文化遗产网、江西省文化和旅游厅
        </p>
        <p class="footer-memo">
          本网页为第八届全国大学生数字编辑创新大赛参赛作品
        </p>
      </div>
    </div>
  </div>
</footer>
```

### 3.2 CSS 规范

```css
/* 导航栏基础样式 */
#mainNavbar {
  background-color: rgba(45, 106, 106, 0.95); /* 青瓷绿主色 */
  backdrop-filter: blur(0px);
  transition: background-color 0.3s ease, backdrop-filter 0.3s ease;
  padding: 0.5rem 0;
}

/* 导航栏滚动后毛玻璃效果 */
#mainNavbar.navbar-scrolled {
  background-color: rgba(45, 106, 106, 0.85);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
}

/* 导航链接样式 */
#mainNavbar .nav-link {
  color: rgba(255, 255, 255, 0.85);
  font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
  font-size: 1rem;
  padding: 0.5rem 1rem;
  transition: color 0.3s ease;
  position: relative;
}

#mainNavbar .nav-link:hover,
#mainNavbar .nav-link:focus {
  color: #ffffff;
}

/* 当前页面高亮 */
#mainNavbar .nav-link.active {
  color: #ffffff;
  font-weight: 600;
}

#mainNavbar .nav-link.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 1rem;
  right: 1rem;
  height: 2px;
  background-color: #C9A96E; /* 金色下划线 */
}

/* Logo 样式 */
#mainNavbar .navbar-brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: "Noto Serif SC", Georgia, serif;
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff;
}

/* 页脚样式 */
.footer {
  background-color: #2D6A6A;
  color: rgba(255, 255, 255, 0.85);
  padding: 2rem 0;
  margin-top: 3rem;
}

.footer-copyright {
  font-size: 0.875rem;
  margin-bottom: 0.25rem;
}

.footer-source,
.footer-memo {
  font-size: 0.75rem;
  opacity: 0.7;
  margin-bottom: 0.25rem;
}
```

### 3.3 JS 逻辑

**文件**：`js/main.js`

```javascript
/**
 * F1: 导航栏高亮切换
 * 根据当前页面 URL 识别所在页面，高亮对应导航项
 */
function initNavHighlight() {
  // 从当前 URL 中提取页面标识
  const path = window.location.pathname;
  let pageId = 'index';

  if (path.includes('food.html')) pageId = 'food';
  else if (path.includes('craft.html')) pageId = 'craft';
  else if (path.includes('perform.html')) pageId = 'perform';

  // 高亮匹配的导航链接
  document.querySelectorAll('#mainNavbar .nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });
}
```

**测试要点**：
- 在 4 个页面中分别验证正确的导航项被高亮
- 验证高亮项有金色下划线
- 验证移动端汉堡菜单展开/收起正常

---

## 四、模块 M2 — 轮播展示模块

### 4.1 HTML 结构

**位置**：`index.html` 的 `<main>` 区域首部

```html
<section id="heroCarousel" class="carousel slide carousel-fade" data-bs-ride="carousel"
         data-bs-interval="5000">
  <!-- 指示器 -->
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" class="active"
            aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1"
            aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2"
            aria-label="Slide 3"></button>
    <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="3"
            aria-label="Slide 4"></button>
    <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="4"
            aria-label="Slide 5"></button>
  </div>

  <!-- 轮播项 -->
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="../images/轮播图/banner-01.jpg" class="d-block w-100" alt="江西非遗全景">
      <div class="carousel-caption">
        <h2>江西非遗</h2>
        <p>千年赣鄱，匠心传承</p>
      </div>
    </div>
    <div class="carousel-item">
      <img src="../images/轮播图/banner-02.jpg" class="d-block w-100" alt="景德镇制瓷">
      <div class="carousel-caption">
        <h2>景德镇手工制瓷</h2>
        <p>一抔土，一窑火，一座城的千年坚守</p>
      </div>
    </div>
    <div class="carousel-item">
      <img src="../images/轮播图/banner-03.jpg" class="d-block w-100" alt="赣南采茶戏">
      <div class="carousel-caption">
        <h2>赣南采茶戏</h2>
        <p>田埂上长出来的戏班子</p>
      </div>
    </div>
    <div class="carousel-item">
      <img src="../images/轮播图/banner-04.jpg" class="d-block w-100" alt="南丰跳傩">
      <div class="carousel-caption">
        <h2>南丰跳傩</h2>
        <p>两千年未曾中断的神的面孔</p>
      </div>
    </div>
    <div class="carousel-item">
      <img src="../images/轮播图/banner-05.jpg" class="d-block w-100" alt="江西美食集锦">
      <div class="carousel-caption">
        <h2>赣味人间</h2>
        <p>舌尖上的江西非遗</p>
      </div>
    </div>
  </div>

  <!-- 左右切换箭头 -->
  <button class="carousel-control-prev" type="button" data-bs-target="#heroCarousel"
          data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">上一张</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#heroCarousel"
          data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">下一张</span>
  </button>
</section>
```

### 4.2 CSS 规范

```css
/* 轮播全屏样式 */
#heroCarousel {
  height: 100vh;           /* 全屏高度 */
  min-height: 400px;       /* 最小高度限制 */
  margin-top: -56px;       /* 抵消固定导航栏高度（若导航栏高56px） */
}

#heroCarousel .carousel-item,
#heroCarousel .carousel-item img {
  height: 100vh;           /* 图片撑满视口高度 */
  min-height: 400px;
  object-fit: cover;       /* 裁剪填充避免变形 */
}

/* 轮播标题叠加层 */
#heroCarousel .carousel-caption {
  bottom: 20%;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
}

#heroCarousel .carousel-caption h2 {
  font-family: "Noto Serif SC", Georgia, serif;
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

#heroCarousel .carousel-caption p {
  font-size: 1.125rem;
  opacity: 0.9;
}

/* 淡入淡出过渡 */
#heroCarousel.carousel-fade .carousel-item {
  transition: opacity 0.8s ease-in-out;
}

/* 指示器样式 */
#heroCarousel .carousel-indicators button {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.6);
  background-color: transparent;
  margin: 0 6px;
}

#heroCarousel .carousel-indicators button.active {
  background-color: #C9A96E; /* 金色 */
  border-color: #C9A96E;
}
```

### 4.3 JS 逻辑（使用 Bootstrap 原生轮播）

无需额外 JS，通过 Bootstrap data 属性配置：
- `data-bs-ride="carousel"` — 自动轮播
- `data-bs-interval="5000"` — 5 秒间隔
- `class="carousel-fade"` — 淡入淡出效果

**测试要点**：
- 5 张轮播图自动切换，间隔约 5 秒
- 左右箭头点击切换正常
- 底部指示器点击跳转到对应项
- 图片自适应不同屏幕比例
- 标题文字叠加显示清晰

---

## 五、模块 M3 — 内容概览模块

### 5.1 M3.1 + M3.2 非遗概览与数据统计

#### HTML 结构

```html
<section class="section intro-section">
  <div class="container">
    <div class="row align-items-center">
      <!-- 非遗概览文字 -->
      <div class="col-lg-7 col-md-12">
        <h2 class="section-title reveal">江西非物质文化遗产</h2>
        <p class="intro-text reveal">
          江西，古称"吴头楚尾，粤户闽庭"，是中华文明的重要发源地之一。
          在这片16.69万平方公里的赣鄱大地上，孕育了丰富璀璨的非物质文化遗产……
        </p>
        <p class="intro-text reveal">
          截至目前，江西省共有国家级非遗代表性项目……项，省级非遗……项，
          其中赣南客家擂茶入选联合国人类非物质文化遗产代表作名录。
        </p>
      </div>
      <!-- 数据统计 -->
      <div class="col-lg-5 col-md-12">
        <div class="stats-grid reveal">
          <div class="stat-item">
            <span class="stat-number">88</span>
            <span class="stat-label">国家级非遗项目</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">560</span>
            <span class="stat-label">省级非遗项目</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">1</span>
            <span class="stat-label">联合国人类非遗</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">1000+</span>
            <span class="stat-label">市县级非遗项目</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

#### CSS 规范

```css
.section {
  padding: 4rem 0;
}

.section-title {
  font-family: "Noto Serif SC", Georgia, serif;
  font-size: 2rem;
  font-weight: 700;
  color: #2D6A6A;
  margin-bottom: 1.5rem;
  position: relative;
  padding-bottom: 0.75rem;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 60px;
  height: 3px;
  background-color: #C9A96E;
}

.intro-text {
  font-size: 1rem;
  line-height: 1.8;
  color: #2C2C2C;
  margin-bottom: 1rem;
}

/* 数据统计网格 */
.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  padding: 1rem;
}

.stat-item {
  text-align: center;
  padding: 1.5rem 1rem;
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.stat-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}

.stat-number {
  display: block;
  font-family: "Noto Serif SC", Georgia, serif;
  font-size: 2.5rem;
  font-weight: 700;
  color: #2D6A6A;
  line-height: 1.2;
}

.stat-label {
  display: block;
  font-size: 0.875rem;
  color: #666666;
  margin-top: 0.25rem;
}
```

### 5.2 M3.3 三大类入口卡片

#### HTML 结构

```html
<section class="section category-section">
  <div class="container">
    <h2 class="section-title text-center reveal">三大非遗类别</h2>
    <p class="section-subtitle text-center reveal">点击进入探索江西非遗的独特魅力</p>
    <div class="row g-4">
      <!-- 美食卡片 -->
      <div class="col-lg-4 col-md-6 col-12">
        <a href="../html/food.html" class="category-card card food-card reveal">
          <div class="category-card-img">
            <img src="../images/美食非遗/南昌瓦罐汤.png" class="card-img-top" alt="赣味人间">
            <div class="category-card-overlay">
              <span class="category-count">11 项非遗美食</span>
            </div>
          </div>
          <div class="card-body">
            <h3 class="card-title">赣味人间</h3>
            <p class="card-text">南昌瓦罐汤、赣南客家擂茶、莲花血鸭等，品味舌尖上的江西非遗。</p>
            <span class="card-link">探索美食 →</span>
          </div>
        </a>
      </div>
      <!-- 技艺卡片 -->
      <div class="col-lg-4 col-md-6 col-12">
        <a href="../html/craft.html" class="category-card card craft-card reveal">
          <div class="category-card-img">
            <img src="../images/技艺非遗/Pictures/景德镇陶瓷.png" class="card-img-top" alt="匠心赣造">
            <div class="category-card-overlay">
              <span class="category-count">11 项非遗技艺</span>
            </div>
          </div>
          <div class="card-body">
            <h3 class="card-title">匠心赣造</h3>
            <p class="card-text">景德镇制瓷、铅山连四纸、贵溪錾铜等，感受千年匠心传承。</p>
            <span class="card-link">探索技艺 →</span>
          </div>
        </a>
      </div>
      <!-- 表演卡片 -->
      <div class="col-lg-4 col-md-6 col-12">
        <a href="../html/perform.html" class="category-card card perform-card reveal">
          <div class="category-card-img">
            <img src="../images/表演非遗/弋阳腔.png" class="card-img-top" alt="赣风舞韵">
            <div class="category-card-overlay">
              <span class="category-count">11 项表演艺术</span>
            </div>
          </div>
          <div class="card-body">
            <h3 class="card-title">赣风舞韵</h3>
            <p class="card-text">弋阳腔、南丰跳傩、赣南采茶戏等，聆听赣鄱大地的千年回响。</p>
            <span class="card-link">探索表演 →</span>
          </div>
        </a>
      </div>
    </div>
  </div>
</section>
```

#### CSS 规范

```css
/* 入口卡片 */
.category-card {
  text-decoration: none;
  color: #2C2C2C;
  border: none;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
}

.category-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15);
}

.category-card-img {
  position: relative;
  overflow: hidden;
  height: 220px;
}

.category-card-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.category-card:hover .category-card-img img {
  transform: scale(1.05);
}

.category-card-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 0.75rem 1rem;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
}

.category-count {
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 500;
}

.category-card .card-body {
  padding: 1.25rem;
  background-color: #ffffff;
}

.category-card .card-title {
  font-family: "Noto Serif SC", Georgia, serif;
  font-size: 1.25rem;
  font-weight: 700;
  color: #2D6A6A;
  margin-bottom: 0.5rem;
}

.category-card .card-text {
  font-size: 0.875rem;
  color: #666666;
  line-height: 1.6;
}

.category-card .card-link {
  color: #8B6F47;
  font-weight: 600;
  font-size: 0.875rem;
  transition: color 0.3s ease;
}

.category-card:hover .card-link {
  color: #2D6A6A;
}
```

### 5.3 M3.4 精选推荐

#### HTML 结构

```html
<section class="section featured-section">
  <div class="container">
    <h2 class="section-title text-center reveal">精选推荐</h2>
    <p class="section-subtitle text-center reveal">三大类别各选一项，带您领略江西非遗的精华</p>
    <div class="row g-4">
      <!-- 推荐 1：赣南客家擂茶 -->
      <div class="col-lg-4 col-md-6 col-12">
        <div class="featured-card reveal">
          <div class="featured-badge">美食</div>
          <img src="../images/美食非遗/赣南客家擂茶1.png" alt="赣南客家擂茶">
          <div class="featured-body">
            <h3>赣南客家擂茶</h3>
            <p>联合国人类非物质文化遗产，中国茶文化的"活化石"。</p>
            <a href="../html/food.html" class="featured-link">了解更多 →</a>
          </div>
        </div>
      </div>
      <!-- 推荐 2：景德镇手工制瓷 -->
      <div class="col-lg-4 col-md-6 col-12">
        <div class="featured-card reveal">
          <div class="featured-badge">技艺</div>
          <img src="../images/技艺非遗/Pictures/景德镇陶瓷.png" alt="景德镇手工制瓷">
          <div class="featured-body">
            <h3>景德镇手工制瓷</h3>
            <p>联合国人类非物质文化遗产，千年瓷都的匠心传奇。</p>
            <a href="../html/craft.html" class="featured-link">了解更多 →</a>
          </div>
        </div>
      </div>
      <!-- 推荐 3：弋阳腔 -->
      <div class="col-lg-4 col-md-6 col-12">
        <div class="featured-card reveal">
          <div class="featured-badge">表演</div>
          <img src="../images/表演非遗/弋阳腔.png" alt="弋阳腔">
          <div class="featured-body">
            <h3>弋阳腔</h3>
            <p>中国"高腔鼻祖"，六百年戏曲活化石，第一批国家级非遗。</p>
            <a href="../html/perform.html" class="featured-link">了解更多 →</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

#### CSS 规范

```css
.featured-card {
  background-color: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative;
  height: 100%;
}

.featured-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15);
}

.featured-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background-color: #C9A96E;
  color: #ffffff;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  z-index: 2;
}

.featured-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.featured-body {
  padding: 1.25rem;
}

.featured-body h3 {
  font-family: "Noto Serif SC", Georgia, serif;
  font-size: 1.125rem;
  font-weight: 700;
  color: #2D6A6A;
  margin-bottom: 0.5rem;
}

.featured-body p {
  font-size: 0.875rem;
  color: #666666;
  line-height: 1.6;
  margin-bottom: 0.75rem;
}

.featured-link {
  color: #8B6F47;
  font-weight: 600;
  font-size: 0.875rem;
  text-decoration: none;
}
```

**测试要点**（M3 整体）：
- 三张入口卡片点击分别跳转到正确的子页
- 卡片悬停时上浮 + 阴影加深效果
- 统计数字显示正确
- 精选推荐的分类徽标显示正确
- 滚动渐显效果（依赖 M7.F5）

---

## 六、模块 M4/M5/M6 — 子页专题模块

三个子页结构完全一致，采用同一套模板。以 M4（美食）为例详细说明。

### 6.1 通用模板结构

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>赣味人间 — 江西非遗</title>
  <!-- Bootstrap CSS -->
  <link rel="stylesheet" href="../css/bootstrap.min.css">
  <!-- 全局样式 -->
  <link rel="stylesheet" href="../css/style.css">
  <!-- 响应式适配 -->
  <link rel="stylesheet" href="../css/responsive.css">
</head>
<body>
  <!-- M1 导航栏（与首页相同，复制共享） -->
  <header>
    <!-- 同 3.1.1 结构，注意链接路径调整为 ../index.html -->
  </header>

  <main>
    <!-- 页面标题区 -->
    <section class="page-hero section">
      <div class="container">
        <h1 class="page-hero-title">赣味人间</h1>
        <p class="page-hero-desc">
          江西美食非遗，是赣鄱大地最温暖的烟火气。从南昌瓦罐煨汤到赣南客家擂茶，
          每一道美食都承载着一方水土的记忆与情感。
        </p>
      </div>
    </section>

    <!-- M4.1 重点展示区（6 项） -->
    <section class="section featured-items-section">
      <div class="container">
        <h2 class="section-title reveal">重点非遗项目</h2>
        <div class="row g-4" id="featuredItems">
          <!-- 每个项目由 JS 动态生成，结构见 6.2 -->
        </div>
      </div>
    </section>

    <!-- M4.2 简要展示区（5 项） -->
    <section class="section compact-items-section">
      <div class="container">
        <h2 class="section-title reveal">更多非遗项目</h2>
        <div class="row g-3" id="compactItems">
          <!-- 每个项目由 JS 动态生成，结构见 6.3 -->
        </div>
      </div>
    </section>
  </main>

  <!-- M1 页脚 -->
  <footer class="footer section">
    <!-- 同 3.1.2 结构 -->
  </footer>

  <!-- Bootstrap JS -->
  <script src="../js/bootstrap.bundle.min.js"></script>
  <!-- main.js -->
  <script src="../js/main.js"></script>
</body>
</html>
```

### 6.2 重点展示区数据规范与 HTML 结构

#### 数据规范（JS 数据对象）

每个非遗项目的数据结构如下，存储在 `js/main.js` 中对应页面的数据数组中：

```javascript
/**
 * 非遗项目数据接口
 * @typedef {Object} HeritageItem
 * @property {number} id - 唯一标识
 * @property {string} name - 项目名称
 * @property {string} subtitle - 副标题/一句话描述
 * @property {string} description - 详细描述（来自 文字素材/ 目录）
 * @property {string} image - 图片路径
 * @property {string} video - 视频路径（可选，为空时不显示视频区域）
 * @property {string} audio - 音频路径（可选，仅表演艺术页使用）
 * @property {string} location - 推荐场景/地点
 * @property {string} level - 非遗级别
 */

// food.html 数据示例（M4.1 重点展示 6 项）
const featuredFoodItems = [
  {
    id: 1,
    name: '南昌瓦罐煨汤',
    subtitle: '千年瓦罐，一汤知赣',
    description: '在南昌，叫醒这座英雄城的不是闹钟，而是清晨街头巷尾飘出的瓦罐汤香...',
    image: '../images/美食非遗/南昌瓦罐汤.png',
    video: '../video/waguan-soup.mp4',
    location: '早餐或夜宵，搭配一碗南昌拌粉',
    level: '省级非遗'
  },
  {
    id: 2,
    name: '莲花血鸭',
    subtitle: '赣西辣味，一菜双绝',
    description: '江西是"隐形的吃辣大省"，莲花血鸭就是赣西辣味的终极表达...',
    image: '../images/美食非遗/莲花血鸭.png',
    video: '',
    location: '家庭聚餐、下饭菜，建议配冰啤酒',
    level: '省级非遗'
  },
  // ... 赣南客家擂茶、吉安薄酥饼、修水哨子、赣南黄元米果
];

// craft.html 数据示例（M5.1 重点展示 6 项）
const featuredCraftItems = [
  {
    id: 1,
    name: '景德镇手工制瓷',
    subtitle: '一抔土，一窑火，一座城的千年坚守',
    description: '在景德镇，泥土是会呼吸的...',
    image: '../images/技艺非遗/Pictures/景德镇陶瓷.png',
    video: '',
    location: '陶艺体验、文化研学、收藏品鉴',
    level: '联合国人类非遗'
  },
  // ... 吉州窑木叶天目、铅山连四纸、鄱阳脱胎漆器、上饶打铁花、贵溪錾铜雕刻
];

// perform.html 数据示例（M6.1 重点展示 6 项）
const featuredPerformItems = [
  {
    id: 1,
    name: '弋阳腔',
    subtitle: '一声入耳，六百年前的戏曲心跳',
    description: '锣鼓一响，帮腔声起...',
    image: '../images/表演非遗/弋阳腔.png',
    video: '',
    audio: '../audio/yiyangqiang.mp3',  // 表演艺术特有音频字段
    location: '戏曲研学、文化讲座、古戏台采风',
    level: '国家级非遗（第一批）'
  },
  // ... 南丰跳傩、赣南采茶戏、兴国山歌、婺源甲路抬阁、永新盾牌舞
];
```

#### HTML 渲染结构（由 JS 动态生成）

每项重点展示渲染为以下 HTML：

```html
<article class="col-lg-6 col-12">
  <div class="heritage-card reveal">
    <div class="row g-0">
      <div class="col-md-6">
        <div class="heritage-image">
          <img src="{image}" alt="{name}" loading="lazy">
          <span class="heritage-level">{level}</span>
        </div>
      </div>
      <div class="col-md-6">
        <div class="heritage-body">
          <h3 class="heritage-name">{name}</h3>
          <p class="heritage-subtitle">{subtitle}</p>
          <p class="heritage-desc">{description}</p>
          <p class="heritage-location">📍 {location}</p>
          <!-- 视频区域（有 video 时显示） -->
          <div class="heritage-media {video ? '' : 'd-none'}">
            <video controls preload="metadata" width="100%">
              <source src="{video}" type="video/mp4">
              您的浏览器不支持视频播放
            </video>
          </div>
          <!-- 音频区域（有 audio 时显示，仅表演页） -->
          <div class="heritage-audio {audio ? '' : 'd-none'}">
            <audio controls preload="none">
              <source src="{audio}" type="audio/mpeg">
              您的浏览器不支持音频播放
            </audio>
          </div>
        </div>
      </div>
    </div>
  </div>
</article>
```

#### 渲染函数

```javascript
/**
 * 渲染重点展示区
 * @param {HeritageItem[]} items - 非遗项目数据数组
 * @param {string} containerId - 容器元素 ID
 */
function renderFeaturedItems(items, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = items.map(item => {
    const hasVideo = item.video && item.video.trim() !== '';
    const hasAudio = item.audio && item.audio.trim() !== '';

    return `
      <article class="col-lg-6 col-12">
        <div class="heritage-card reveal">
          <div class="row g-0">
            <div class="col-md-6">
              <div class="heritage-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="heritage-level">${item.level}</span>
              </div>
            </div>
            <div class="col-md-6">
              <div class="heritage-body">
                <h3 class="heritage-name">${item.name}</h3>
                <p class="heritage-subtitle">${item.subtitle}</p>
                <p class="heritage-desc">${item.description}</p>
                <p class="heritage-location">📍 ${item.location}</p>
                ${hasVideo ? `
                <div class="heritage-media">
                  <video controls preload="metadata" width="100%">
                    <source src="${item.video}" type="video/mp4">
                    您的浏览器不支持视频播放
                  </video>
                </div>` : ''}
                ${hasAudio ? `
                <div class="heritage-audio">
                  <audio controls preload="none">
                    <source src="${item.audio}" type="audio/mpeg">
                    您的浏览器不支持音频播放
                  </audio>
                </div>` : ''}
              </div>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}
```

### 6.3 简要展示区数据规范与 HTML 结构

#### 数据规范

```javascript
// M4.2 简要展示 5 项
const compactFoodItems = [
  { id: 7, name: '兴国鱼丝', image: '../images/美食非遗/兴国鱼丝.png', description: '一缕鱼香，寄托相思...' },
  { id: 8, name: '九江桂花茶饼', image: '../images/美食非遗/九江桂花茶饼.png', description: '四香合一，茶点之王...' },
  { id: 9, name: '永新豆腐', image: '../images/美食非遗/永新豆腐.png', description: '一碗正气，千年传承...' },
  { id: 10, name: '丰城冻米糖', image: '../images/美食非遗/丰城冻米糖.png', description: '江南小切，乾隆点赞的酥甜...' },
  { id: 11, name: '奉新黄连麻糍', image: '', description: '黄年糕里的《天工开物》...' }
];
```

#### HTML 渲染结构

```html
<div class="col-lg-4 col-md-6 col-12">
  <div class="compact-card reveal" onclick="toggleCompactDesc(this)">
    <div class="compact-card-inner">
      <img src="{image}" alt="{name}" loading="lazy"
           onerror="this.style.display='none'">
      <h4>{name}</h4>
    </div>
    <div class="compact-desc">
      <p>{description}</p>
    </div>
  </div>
</div>
```

#### 展开/收起函数

```javascript
/**
 * 切换简要展示项的展开/收起
 * @param {HTMLElement} card - 点击的卡片元素
 */
function toggleCompactDesc(card) {
  const desc = card.querySelector('.compact-desc');
  if (desc) {
    const isOpen = desc.classList.contains('show');
    // 关闭所有其他展开项
    document.querySelectorAll('.compact-desc.show').forEach(el => {
      el.classList.remove('show');
    });
    // 切换当前项
    if (!isOpen) {
      desc.classList.add('show');
    }
  }
}
```

### 6.4 CSS 规范

```css
/* 页面标题区 */
.page-hero {
  padding: 6rem 0 3rem;
  background: linear-gradient(135deg, #2D6A6A 0%, #5B9C9C 100%);
  color: #ffffff;
  text-align: center;
}

.page-hero-title {
  font-family: "Noto Serif SC", Georgia, serif;
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.page-hero-desc {
  font-size: 1.125rem;
  opacity: 0.9;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.8;
}

/* 重点展示卡片 */
.heritage-card {
  background-color: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
}

.heritage-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}

.heritage-image {
  position: relative;
  height: 100%;
  min-height: 240px;
  overflow: hidden;
}

.heritage-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.heritage-card:hover .heritage-image img {
  transform: scale(1.05);
}

.heritage-level {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  background-color: rgba(45, 106, 106, 0.9);
  color: #ffffff;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
}

.heritage-body {
  padding: 1.5rem;
}

.heritage-name {
  font-family: "Noto Serif SC", Georgia, serif;
  font-size: 1.25rem;
  font-weight: 700;
  color: #2D6A6A;
  margin-bottom: 0.25rem;
}

.heritage-subtitle {
  font-size: 0.875rem;
  color: #8B6F47;
  font-style: italic;
  margin-bottom: 0.75rem;
}

.heritage-desc {
  font-size: 0.875rem;
  color: #2C2C2C;
  line-height: 1.7;
  margin-bottom: 0.75rem;
  /* 限制最多 6 行，超出省略 */
  display: -webkit-box;
  -webkit-line-clamp: 6;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.heritage-location {
  font-size: 0.8125rem;
  color: #666666;
  margin-bottom: 0.75rem;
}

.heritage-media video {
  border-radius: 8px;
  max-width: 100%;
}

.heritage-audio {
  margin-top: 0.5rem;
}

.heritage-audio audio {
  width: 100%;
}

/* 简要展示卡片 */
.compact-card {
  background-color: #ffffff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.compact-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.compact-card-inner {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
}

.compact-card-inner img {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
  flex-shrink: 0;
}

.compact-card-inner h4 {
  font-size: 1rem;
  font-weight: 600;
  color: #2C2C2C;
  margin: 0;
}

.compact-desc {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.4s ease, padding 0.4s ease;
}

.compact-desc.show {
  max-height: 200px;
  padding: 0 1rem 1rem;
}

.compact-desc p {
  font-size: 0.8125rem;
  color: #666666;
  line-height: 1.6;
  margin: 0;
}
```

**测试要点**（M4/M5/M6）：
- 重点展示区正确渲染 6 个项目，图片/文字/级别标签显示正确
- 有视频的项目显示视频播放器，无视频的不显示
- （表演页）有音频的项目显示音频播放器
- 简要展示区渲染 5 个项目，点击展开/收起切换正常（一次只能展开一个）
- 页面标题区显示正确的标题和描述
- 悬停动效正常
- 图片懒加载生效（loading="lazy"）
- 每个子页的导航高亮对应正确

---

## 七、模块 M7 — 交互功能模块

### 7.1 F1：导航栏高亮切换

```javascript
/** 已在 3.3 节定义，各页面加载时调用 */
function initNavHighlight() { /* 见 3.3 */ }
```

### 7.2 F2：导航栏毛玻璃效果

```javascript
/**
 * 监听 scroll 事件，滚动超过 50px 时添加毛玻璃样式
 */
function initGlassEffect() {
  const navbar = document.getElementById('mainNavbar');
  if (!navbar) return;

  const checkScroll = () => {
    navbar.classList.toggle('navbar-scrolled', window.scrollY > 50);
  };

  // 初始检查
  checkScroll();

  // 使用 passive 监听器优化性能
  window.addEventListener('scroll', checkScroll, { passive: true });
}
```

### 7.3 F3：轮播控制

**实现方式**：使用 Bootstrap Carousel 的 data 属性驱动，无需自定义 JS。若需手动控制：

```javascript
/**
 * 初始化轮播（可选，替代 data 属性方式）
 */
function initCarousel() {
  const carouselElement = document.getElementById('heroCarousel');
  if (!carouselElement) return;

  const carousel = new bootstrap.Carousel(carouselElement, {
    interval: 5000,
    wrap: true,
    pause: 'hover'
  });
}
```

### 7.4 F4：表单校验

**文件**：`js/form.js`

```html
<!-- 表单 HTML 结构（置于每个页面页脚之前） -->
<section class="section contact-section">
  <div class="container">
    <h2 class="section-title text-center reveal">留言反馈</h2>
    <div class="row justify-content-center">
      <div class="col-lg-6 col-md-8 col-12">
        <form id="contactForm" class="contact-form reveal" novalidate>
          <div class="mb-3">
            <label for="name" class="form-label">姓名 <span class="required">*</span></label>
            <input type="text" class="form-control" id="name" name="name"
                   required minlength="2" maxlength="20"
                   placeholder="请输入您的姓名">
            <div class="invalid-feedback">请输入姓名（2-20 个字符）</div>
          </div>
          <div class="mb-3">
            <label for="email" class="form-label">邮箱 <span class="required">*</span></label>
            <input type="email" class="form-control" id="email" name="email"
                   required placeholder="example@email.com">
            <div class="invalid-feedback">请输入有效的邮箱地址</div>
          </div>
          <div class="mb-3">
            <label for="message" class="form-label">留言内容 <span class="required">*</span></label>
            <textarea class="form-control" id="message" name="message" rows="4"
                      required minlength="5" maxlength="500"
                      placeholder="请输入您的留言或建议（最多500字）"></textarea>
            <div class="invalid-feedback">留言内容至少 5 个字符</div>
          </div>
          <button type="submit" class="btn btn-primary submit-btn">提交留言</button>
        </form>
        <!-- 提交成功提示（默认隐藏） -->
        <div id="formSuccess" class="form-success d-none">
          <p>✓ 感谢您的留言！</p>
        </div>
      </div>
    </div>
  </div>
</section>
```

```javascript
/**
 * 初始化表单校验
 * 使用 HTML5 约束验证 API + 自定义样式
 */
function initFormValidation() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function(event) {
    event.preventDefault();
    event.stopPropagation();

    // 使用 HTML5 校验 API
    if (this.checkValidity()) {
      // 校验通过：隐藏表单，显示成功消息
      this.classList.add('d-none');
      document.getElementById('formSuccess').classList.remove('d-none');
    } else {
      // 校验失败：Bootstrap 显示错误样式
      this.classList.add('was-validated');
    }
  }, false);
}
```

```css
/* 表单样式 */
.contact-section {
  background-color: #F5F0E8;
}

.contact-form .form-label {
  font-weight: 600;
  color: #2C2C2C;
}

.contact-form .required {
  color: #c0392b;
}

.contact-form .form-control {
  border-radius: 8px;
  border: 1px solid #ddd;
  padding: 0.625rem 0.875rem;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.contact-form .form-control:focus {
  border-color: #2D6A6A;
  box-shadow: 0 0 0 3px rgba(45, 106, 106, 0.15);
}

.contact-form .was-validated .form-control:invalid {
  border-color: #dc3545;
}

.submit-btn {
  background-color: #2D6A6A;
  border: none;
  border-radius: 8px;
  padding: 0.625rem 2rem;
  font-weight: 600;
  transition: background-color 0.3s ease;
}

.submit-btn:hover {
  background-color: #5B9C9C;
}

.form-success {
  text-align: center;
  padding: 2rem;
  font-size: 1.125rem;
  color: #2D6A6A;
}
```

### 7.5 F5：滚动渐显（Scroll Reveal）

```javascript
/**
 * 初始化滚动渐显效果
 * 使用 IntersectionObserver API 检测元素进入视口
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        // 元素出现后停止观察（一次性效果）
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,      // 元素 10% 进入视口时触发
    rootMargin: '0px 0px -50px 0px'  // 提前 50px 触发
  });

  revealElements.forEach(el => observer.observe(el));
}
```

```css
/* 滚动渐显动画 */
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.reveal-visible {
  opacity: 1;
  transform: translateY(0);
}
```

### 7.6 F6：卡片悬停动效

全部通过 CSS 实现（已在各模块的 CSS 规范中定义）：
- `transition: transform 0.3s ease, box-shadow 0.3s ease`
- 悬停时 `transform: translateY(-4px~-8px)` + `box-shadow` 加深

### 7.7 F7：返回顶部按钮

#### HTML

```html
<button id="backToTop" class="back-to-top" aria-label="返回顶部" title="返回顶部">
  ↑
</button>
```

#### CSS

```css
.back-to-top {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: #2D6A6A;
  color: #ffffff;
  border: none;
  font-size: 1.25rem;
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transform: translateY(10px);
  transition: opacity 0.3s ease, visibility 0.3s ease, transform 0.3s ease;
  z-index: 1000;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.back-to-top.show {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.back-to-top:hover {
  background-color: #5B9C9C;
  transform: translateY(-2px);
}
```

#### JS

```javascript
/**
 * 初始化返回顶部按钮
 */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  // 滚动超过视口高度时显示按钮
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > window.innerHeight);
  }, { passive: true });

  // 点击平滑滚动回顶部
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
```

### 7.8 F8：背景音乐控制

#### HTML

```html
<!-- 隐藏的音频播放器 -->
<audio id="bgMusic" loop preload="none">
  <source src="../audio/background.mp3" type="audio/mpeg">
  您的浏览器不支持音频播放
</audio>

<!-- 音乐控制按钮 -->
<button id="musicToggle" class="music-toggle" aria-label="背景音乐控制" title="播放背景音乐">
  ♪
</button>
```

#### CSS

```css
.music-toggle {
  position: fixed;
  bottom: 2rem;
  left: 2rem;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: #8B6F47;
  color: #ffffff;
  border: none;
  font-size: 1.25rem;
  cursor: pointer;
  z-index: 1000;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  transition: background-color 0.3s ease;
}

.music-toggle:hover {
  background-color: #a8885e;
}

.music-toggle.playing {
  background-color: #2D6A6A;
}
```

#### JS

```javascript
/**
 * 初始化背景音乐控制
 * 注意：大多数浏览器限制自动播放，需用户交互后才能播放
 */
function initBgMusic() {
  const audio = document.getElementById('bgMusic');
  const btn = document.getElementById('musicToggle');
  if (!audio || !btn) return;

  let isPlaying = false;

  btn.addEventListener('click', () => {
    if (isPlaying) {
      audio.pause();
      btn.classList.remove('playing');
      btn.title = '播放背景音乐';
    } else {
      audio.play().then(() => {
        btn.classList.add('playing');
        btn.title = '暂停背景音乐';
      }).catch(err => {
        // 浏览器阻止自动播放，忽略
        console.log('音频播放被阻止，需要用户交互:', err.message);
      });
    }
    isPlaying = !isPlaying;
  });
}
```

### 7.9 F9：图片懒加载

使用 HTML5 原生属性实现，无需额外 JS：

```html
<img src="..." alt="..." loading="lazy">
```

**浏览器兼容性**：Chrome 76+, Firefox 75+, Safari 15.4+, Edge 79+。

---

## 八、全局 CSS 定义（style.css）

### 8.1 CSS 变量（统一主题）

```css
:root {
  /* 色彩方案 */
  --color-primary: #2D6A6A;        /* 青瓷绿（主色） */
  --color-primary-light: #5B9C9C;  /* 青瓷绿（浅） */
  --color-secondary: #8B6F47;      /* 陶土棕（辅色） */
  --color-bg: #F5F0E8;             /* 宣纸米白（底色） */
  --color-text: #2C2C2C;           /* 深灰（文字） */
  --color-text-secondary: #666666;  /* 暖灰（次要文字） */
  --color-accent: #C9A96E;         /* 金色（点缀） */
  --color-white: #ffffff;

  /* 字体 */
  --font-heading: "Noto Serif SC", Georgia, "Times New Roman", serif;
  --font-body: "Noto Sans SC", "Microsoft YaHei", sans-serif;

  /* 圆角 */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;

  /* 阴影 */
  --shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.06);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.08);
  --shadow-lg: 0 12px 28px rgba(0, 0, 0, 0.12);

  /* 过渡 */
  --transition-fast: 0.2s ease;
  --transition-normal: 0.3s ease;
  --transition-slow: 0.5s ease;
}

/* 全局基础样式 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-body);
  color: var(--color-text);
  background-color: var(--color-bg);
  line-height: 1.6;
}

img {
  max-width: 100%;
  height: auto;
}

/* 减少动画偏好（无障碍） */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 九、响应式适配（responsive.css）

```css
/* 手机端 (< 768px) */
@media (max-width: 767.98px) {
  /* 轮播图高度适配 */
  #heroCarousel,
  #heroCarousel .carousel-item,
  #heroCarousel .carousel-item img {
    height: 60vh;
    min-height: 300px;
  }

  #heroCarousel .carousel-caption h2 {
    font-size: 1.5rem;
  }

  #heroCarousel .carousel-caption p {
    font-size: 0.875rem;
  }

  /* 首页标题 */
  .section-title {
    font-size: 1.5rem;
  }

  /* 统计数据 */
  .stats-grid {
    gap: 0.75rem;
  }

  .stat-number {
    font-size: 1.75rem;
  }

  /* 子页标题区 */
  .page-hero {
    padding: 4rem 0 2rem;
  }

  .page-hero-title {
    font-size: 1.75rem;
  }

  /* 重点展示卡片在手机上堆叠 */
  .heritage-image {
    min-height: 200px;
  }

  /* 返回顶部按钮缩小 */
  .back-to-top {
    width: 36px;
    height: 36px;
    font-size: 1rem;
    bottom: 1rem;
    right: 1rem;
  }

  .music-toggle {
    width: 36px;
    height: 36px;
    font-size: 1rem;
    bottom: 1rem;
    left: 1rem;
  }
}

/* 平板端 (768px - 991px) */
@media (min-width: 768px) and (max-width: 991.98px) {
  .page-hero-title {
    font-size: 2rem;
  }

  /* 重点展示在平板上使用 1 列 */
  .heritage-card .row {
    flex-direction: column;
  }

  .heritage-image {
    min-height: 220px;
  }
}

/* 桌面端 (≥ 992px) */
@media (min-width: 992px) {
  .page-hero {
    padding: 7rem 0 3rem;
  }
}
```

---

## 十、main.js 初始化入口

```javascript
/**
 * 页面加载完成后初始化所有交互功能
 */
document.addEventListener('DOMContentLoaded', function() {
  initNavHighlight();    // F1: 导航高亮
  initGlassEffect();     // F2: 毛玻璃效果
  // initCarousel();     // F3: 轮播（使用 Bootstrap data 属性，可省略）
  initScrollReveal();    // F5: 滚动渐显
  initBackToTop();       // F7: 返回顶部
  initBgMusic();         // F8: 背景音乐
  // 渲染数据（各子页独立调用）
  if (typeof featuredFoodItems !== 'undefined') {
    renderFeaturedItems(featuredFoodItems, 'featuredItems');
    renderCompactItems(compactFoodItems, 'compactItems');
  } else if (typeof featuredCraftItems !== 'undefined') {
    renderFeaturedItems(featuredCraftItems, 'featuredItems');
    renderCompactItems(compactCraftItems, 'compactItems');
  } else if (typeof featuredPerformItems !== 'undefined') {
    renderFeaturedItems(featuredPerformItems, 'featuredItems');
    renderCompactItems(compactPerformItems, 'compactItems');
  }
});
```

**注意**：首页不调用 `renderFeaturedItems`/`renderCompactItems`，首页只有 M2 + M3。

---

## 十一、模块间依赖关系与独立测试

| 模块 | 可独立测试 | 测试方式 |
|------|-----------|----------|
| M1 导航与页脚 | 是 | 直接打开任一页面，验证导航栏渲染和高亮 |
| M2 轮播展示 | 是 | 打开 index.html，验证轮播自动播放和手动切换 |
| M3 内容概览 | 是 | 打开 index.html，验证卡片渲染和跳转链接 |
| M4 美食专题 | 是 | 打开 food.html，验证数据渲染和交互 |
| M5 技艺专题 | 是 | 打开 craft.html，验证数据渲染和交互 |
| M6 表演专题 | 是 | 打开 perform.html，验证数据渲染和交互 |
| M7.F1 导航高亮 | 依赖 M1 | 依次打开各页面，验证高亮项是否正确 |
| M7.F2 毛玻璃 | 是 | 滚动页面，观察导航栏背景变化 |
| M7.F3 轮播控制 | 依赖 M2 | 测试自动/手动切换 |
| M7.F4 表单校验 | 是 | 提交空表单/无效邮箱/有效数据，验证反馈 |
| M7.F5 滚动渐显 | 是 | 向下滚动页面，观察元素渐显动画 |
| M7.F6 卡片悬停 | 是 | 鼠标悬停在卡片上，观察上浮动效 |
| M7.F7 返回顶部 | 是 | 滚动超过一屏后点击按钮 |
| M7.F8 背景音乐 | 是 | 点击音乐按钮，验证播放/暂停切换 |
| M7.F9 图片懒加载 | 是 | 打开 DevTools Network 面板，验证图片按需加载 |

**核心原则**：每个页面是一个独立的 HTML 文件，共享 CSS 和 JS。模块间通过共享资源耦合，无运行时数据依赖。开发时可同时打开多个页面独立调试。

---

## 十二、数据文件索引

### 12.1 图片素材索引

| 图片路径 | 使用模块 | 备注 |
|----------|----------|------|
| `images/轮播图/banner-01~05.jpg` | M2 | 5 张轮播图 |
| `images/美食非遗/*.png` | M3 (首页推荐), M4 | 12 张美食图片 |
| `images/技艺非遗/Pictures/*.png` | M3 (首页推荐), M5 | 14 张技艺图片 |
| `images/表演非遗/*.png` | M3 (首页推荐), M6 | 11 张表演图片 |
| `images/logo.png` | M1 | 网站 Logo（需创建） |

### 12.2 文字素材索引

| 素材文件 | 使用模块 | 说明 |
|----------|----------|------|
| `文字素材/美食.md` | M4 | 11 项美食非遗文字描述 |
| `文字素材/技艺非遗.md` | M5 | 11 项技艺非遗文字描述 |
| `文字素材/表演非遗.md` | M6 | 11 项表演非遗文字描述 |

### 12.3 多媒体素材待补充

| 素材 | 建议路径 | 说明 |
|------|----------|------|
| 美食制作视频 | `video/food-demo.mp4` | 至少 1 个，推荐瓦罐煨汤或擂茶 |
| 技艺制作视频 | `video/craft-demo.mp4` | 至少 1 个，推荐制瓷或打铁花 |
| 表演艺术视频 | `video/perform-demo.mp4` | 至少 1 个，推荐跳傩或采茶戏 |
| 背景音乐 | `audio/background.mp3` | 江西民歌改编纯音乐 |
| 弋阳腔唱段 | `audio/yiyangqiang.mp3` | 表演页音频（可选） |
| 兴国山歌片段 | `audio/xingguo-song.mp3` | 表演页音频（可选） |
