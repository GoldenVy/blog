# 个人博客网站 - 需求拆解文档

## 产品概述

- **产品类型**: 个人博客 / 个人主页（内容展示型网站）
- **场景类型**: <scene_type>prototype-app</scene_type>
- **目标用户**: 独立开发者 / 个人博主 / 文艺青年，用于展示个人形象、发布文章、展示项目作品
- **核心价值**: 以极简清新的视觉风格，集中展示个人品牌、技术文章与项目作品，打造个人数字名片
- **界面语言**: 中文
- **主题偏好**: user_specified（主色调青绿色系 #4CAF50 / #00BCD4，支持深色模式切换）
- **导航模式**: 锚点导航
- **导航布局**: Topbar（顶部固定导航栏）

> **参考说明**: 参考网站 idealclover.top 为极简风格个人主页+博客，整体清新简洁，单页滚动式布局。用户提供的 URL 返回 404 页面，无法直接抓取首页内容，以下基于用户描述的风格特点与功能需求进行规划。用户附带 1 张头像风格参考图（URL: https://aka.doubaocdn.com/s/6LHW1wpMPG），待 design-agent 阶段处理。

---

## 页面结构总览

> **说明**: 单页滚动式布局，所有内容区块在同一页面内依次排列，通过顶部导航锚点跳转

**页面文件**: `HomePage.tsx`（主页面，含所有区块）
**二级页面**: `ArticleDetailPage.tsx`（文章详情页，点击文章卡片后进入）

### 主页面区块结构

| 区块名称 | 锚点 | 区块说明 |
|---------|------|---------|
| 导航栏 | - | 顶部固定导航，含 Logo + 各区块锚点链接 + 深色模式切换 |
| 个人介绍区 (Hero) | `#about` | 头像、昵称、一句话简介、身份标签、教育/工作背景 |
| 社交媒体区 | `#social` | GitHub、知乎、B站、微博等平台图标 + 粉丝数 |
| 博客文章区 | `#articles` | 分类标签切换 + 文章卡片列表 |
| 个人项目区 | `#projects` | 项目卡片网格展示 |
| 底部联系区 | `#contact` | 邮箱、其他联系方式、版权信息 |

### 二级页面

| 页面名称 | 文件名 | 路由 | 页面类型 | 入口来源 |
|---------|-------|------|---------|---------|
| 文章详情页 | `ArticleDetailPage.tsx` | `/article/:id` | 二级 | 博客文章区 → 点击文章卡片 |

---

## 页面布局建议

### 主页面 (HomePage)

- **布局模式**: 单栏垂直流式布局 —— 单页滚动式博客的经典形态，各区块从上到下依次排列，内容居中对齐，最大宽度约束保证阅读舒适度
- **视觉重心**: 个人介绍区（首屏 Hero）为视觉重心，头像+名字是第一印象；文章区为内容重心
- **结果承载区**: 文章列表区根据当前选中的分类标签动态过滤展示；初始态为「最新」分类下的全部文章
- **响应式**: 桌面端内容最大宽度 ~960px~1200px 居中；移动端自适应全宽，卡片单列堆叠

### 文章详情页 (ArticleDetailPage)

- **布局模式**: 单栏阅读布局 —— 文章正文居中，最大宽度约束保证行宽舒适（约 65-75 字符/行）
- **视觉重心**: 文章正文内容
- **结果承载区**: 文章正文区展示标题、日期、分类标签、正文内容；初始态根据 URL 参数 `:id` 加载对应文章

---

## 导航配置

- **导航布局**: Topbar（顶部固定，滚动时背景变化）
- **导航项**:

| 导航文字 | 锚点/路由 |
|---------|----------|
| 首页 | `#about` |
| 文章 | `#articles` |
| 项目 | `#projects` |
| 联系 | `#contact` |

> **补充**: 导航栏右侧含深色模式切换按钮（月亮/太阳图标）。移动端导航折叠为汉堡菜单。

---

## 数据来源声明

| 数据/操作 | 来源类型 | 实现要求 | mock 兜底 |
|---|---|---|---|
| 个人信息（头像、昵称、简介、身份标签、背景） | demo-mock | `src/data/profile.ts` 中定义个人信息常量 | ✅ 本身就是 mock，使用文艺风格名字 |
| 社交媒体数据（平台、图标、粉丝数、链接） | demo-mock | `src/data/social.ts` 中定义社交平台数组 | ✅ 本身就是 mock，含 GitHub/知乎/B站/微博等 |
| 博客文章数据（标题、日期、分类、摘要、正文） | demo-mock | `src/data/articles.ts` 中定义 10-15 篇文章，含分类字段 | ✅ 本身就是 mock，分布在技术/生活/随想/测评分类下 |
| 个人项目数据（项目名、描述、标签、数据统计） | demo-mock | `src/data/projects.ts` 中定义 5-6 个项目 | ✅ 本身就是 mock |
| 深色模式偏好 | local-persist | `localStorage` key=`__blog_theme_preference`，值为 `light`/`dark`，首次访问跟随系统偏好 | 无 |
| 文章详情阅读 | demo-mock | 根据文章 id 从 articles 数组中查找对应文章展示 | ✅ 本身就是 mock |

---

## 功能列表

### 导航栏 (Navbar)

- **页面目标**: 提供全局导航入口和主题切换
- **功能点**:
  - **锚点跳转**: 点击导航项平滑滚动到对应区块，滚动时高亮当前所在区块
  - **深色模式切换**: 点击月亮/太阳图标切换明暗主题，偏好保存到 localStorage，刷新后保持
  - **滚动响应**: 页面向下滚动时导航栏背景由透明变为实色（增加阴影和背景色），提升可读性
  - **移动端折叠**: 小屏幕下导航项折叠为汉堡菜单，点击展开

### 个人介绍区 (Hero / #about)

- **页面目标**: 展示个人形象与核心信息，建立第一印象
- **功能点**:
  - **头像展示**: 圆形头像，带轻微边框/阴影效果（参考用户提供的头像风格）
  - **个人信息展示**: 昵称、一句话简介（Stay simple, stay naive.）、身份标签（前端开发者 / 独立开发者 / 个人博主）
  - **背景信息展示**: 教育/工作背景文字描述
  - **入场动画**: 页面加载时头像和文字有淡入上移动画

### 社交媒体区 (Social / #social)

- **页面目标**: 展示各社交平台入口和影响力数据
- **功能点**:
  - **社交卡片展示**: 以卡片/图标形式展示 GitHub、知乎、B站、微博等平台，含平台图标、名称、粉丝数
  - **跳转链接**: 点击卡片跳转到对应社交平台（新窗口打开）
  - **hover 动效**: 鼠标悬停时卡片轻微上浮 + 阴影加深

### 博客文章区 (Articles / #articles)

- **页面目标**: 展示博客文章列表，支持分类浏览
- **功能点**:
  - **分类标签切换**: 顶部标签栏（最新 / 技术 / 生活 / 随想 / 测评），点击切换当前分类，文章列表平滑过渡
  - **文章卡片列表**: 卡片式布局，每篇文章展示标题、日期、摘要、分类标签，hover 有轻微动效
  - **文章点击跳转**: 点击文章卡片跳转到文章详情页（`/article/:id`）
  - **响应式网格**: 桌面端 2 列或单列宽卡片，移动端单列

### 个人项目区 (Projects / #projects)

- **页面目标**: 展示个人开发的项目作品
- **功能点**:
  - **项目卡片网格**: 每个项目卡片展示项目名、描述、技术标签、数据统计（如 Star 数、访问量）
  - **项目链接**: 点击卡片或项目名跳转到项目地址（GitHub 或 Demo 页，新窗口）
  - **标签着色**: 技术标签使用青绿色系，不同标签有区分度

### 底部联系区 (Contact / #contact)

- **页面目标**: 提供联系方式和版权信息
- **功能点**:
  - **联系方式展示**: 邮箱、其他联系方式（如微信公众号、Telegram 等）
  - **版权声明**: 版权年份、作者署名、可选协议声明
  - **回到顶部按钮**: 页面滚动超过一屏后显示，点击平滑滚动到顶部

### 文章详情页 (ArticleDetailPage)

- **页面目标**: 展示单篇文章完整内容
- **功能点**:
  - **文章元信息**: 标题、发布日期、分类标签、阅读时长
  - **正文渲染**: 文章正文内容（支持段落、标题、代码块等基础排版）
  - **返回列表**: 顶部或底部有返回文章列表的按钮/链接
  - **上下篇导航**: 底部显示上一篇/下一篇文章快捷入口

---

## 数据共享配置

| 存储键名 | 数据说明 | 使用页面 |
|---------|---------|---------|
| `__blog_theme_preference` | 主题偏好，类型为 `'light' | 'dark'` | 所有页面 |
| `__blog_articles` | 博客文章列表，类型为 `IArticle[]`（来自 data 层） | 主页面、文章详情页 |
| `__blog_profile` | 个人信息，类型为 `IProfile` | 主页面 |

```ts
interface IProfile {
  /** 昵称 */
  name: string;
  /** 头像 URL */
  avatar: string;
  /** 一句话简介 */
  bio: string;
  /** 身份标签数组 */
  tags: string[];
  /** 教育/工作背景 */
  background: string;
}

interface ISocial {
  /** 平台名称 */
  platform: string;
  /** 图标标识（用于匹配 icon 组件） */
  icon: string;
  /** 粉丝数 */
  followers: number;
  /** 链接地址 */
  url: string;
}

interface IArticle {
  /** 文章唯一 id */
  id: string;
  /** 标题 */
  title: string;
  /** 发布日期（ISO 字符串） */
  date: string;
  /** 分类：tech / life / thinking / review */
  category: 'tech' | 'life' | 'thinking' | 'review';
  /** 摘要 */
  summary: string;
  /** 正文内容（纯文本或简单 HTML） */
  content: string;
  /** 阅读时长（分钟） */
  readingTime: number;
}

interface IProject {
  /** 项目 id */
  id: string;
  /** 项目名称 */
  name: string;
  /** 项目描述 */
  description: string;
  /** 技术标签数组 */
  tags: string[];
  /** 数据统计（如 Star 数） */
  stats: { label: string; value: number }[];
  /** 项目链接 */
  url: string;
}
```

---

## 设计规范补充

### 配色方案

| 用途 | 亮色模式 | 暗色模式 |
|-----|---------|---------|
| 主色调（青绿） | `#4CAF50` 或 `#00BCD4` | `#4CAF50` 或 `#26C6DA` |
| 背景色 | `#FFFFFF` | `#1a1a2e` 或 `#121212` |
| 卡片背景 | `#FFFFFF` | `#1e1e2f` |
| 正文文字 | `#333333` | `#e0e0e0` |
| 次要文字 | `#666666` | `#a0a0a0` |
| 边框/分割线 | `#eeeeee` | `#2a2a3a` |

### 字体

- 优先使用系统无衬线字体栈：`-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`
- 标题字重稍大，正文轻盈舒适
- 行高：正文 1.7，标题 1.3

### 动效原则

- 所有过渡动画时长 200ms-300ms，缓动函数使用 `ease-out`
- 卡片 hover：轻微上浮（translateY -4px）+ 阴影加深
- 页面滚动：平滑滚动（`scroll-behavior: smooth`）
- 分类切换：文章列表淡入淡出过渡

-------

<scene_type>prototype-app</scene_type>

# UI 设计指南

## 1. 设计推导依据

- **参考意图**: Mood Reference —— 参考 idealclover 极简清新的个人博客气质与单页滚动结构，不做像素级复刻；青绿色主色、卡片圆角、轻阴影、分类 tab、社交粉丝数等特征迁移到本设计。
- **核心情绪 / 应用类型**: 文艺、安静、克制的个人博客 + 作品集，以阅读舒适和个人表达为主。
- **独特记忆点**: 首屏头像周围一圈极细的青绿光晕 + 分类 tab 使用下划线式青绿激活指示，整体像"一页翻开的手账"。

## 2. Art Direction

- **方向名**: 青绿手账极简风
- **Design Style**: Muji 极简 + Soft Blocks 柔色块 —— 适合个人博客的文艺气质，信息清晰又有温度。
- **DNA 参数**: 圆角 `rounded-lg`（卡片）/ `rounded-full`（头像、tag pill）；阴影 `shadow-sm` 为主，hover 时 `shadow-md`；间距 `gap-6` / `p-6` 标准宽松；字体方向为优雅无衬线；装饰手法为细线分隔 + 极轻渐变点缀。
- **应用类型**: Content / Landing —— 单页滚动，纵向叙事，内容区居中收窄。

## 3. Color System

**色彩关系**: 青绿主色 + 同色系极浅反馈底 + 米白纸张背景 + 深墨灰文字，整体清新不刺眼。
**配色设计理由**: primary 青绿承担品牌识别、CTA、tab 激活与链接 hover；bg 采用偏暖的米白营造纸张阅读感；accent 用极浅青绿承载 hover / 选中浅底，保持低干扰。
**主色推导**: 从用户指定的青绿色系（#4CAF50 / #00BCD4 之间）取偏青的薄荷青绿，色相 172°，饱和度中等偏低避免刺眼，明度 45% 保证文字可读性。
**使用比例**: 65% 中性 / 25% 辅助浅青绿 / 10% primary；primary 只用于主按钮、tab 激活下划线、链接、少量图标，不铺满卡片或导航栏。

| 角色 | CSS 变量 | Tailwind Class | HSL 值 | 设计说明 |
|---|---|---|---|---|
| bg | `--background` | `bg-background` | hsl(150 20% 98%) | 页面背景，偏暖米白 |
| card | `--card` | `bg-card` | hsl(0 0% 100%) | 卡片纯白，与背景微差 |
| text | `--foreground` | `text-foreground` | hsl(215 25% 20%) | 深墨灰，正文标题 |
| textMuted | `--muted-foreground` | `text-muted-foreground` | hsl(215 15% 45%) | 辅助文字、日期、元信息 |
| primary | `--primary` | `bg-primary` / `text-primary` | hsl(172 55% 42%) | 青绿色主色，品牌与交互 |
| primaryForeground | `--primary-foreground` | `text-primary-foreground` | hsl(0 0% 100%) | 主色上的纯白文字 |
| accent | `--accent` | `bg-accent` | hsl(172 60% 95%) | 极浅青绿，hover / 选中底 |
| accentForeground | `--accent-foreground` | `text-accent-foreground` | hsl(172 55% 32%) | accent 上的深青绿文字 |
| border | `--border` | `border-border` | hsl(215 15% 90%) | 浅灰边界，低存在感 |

**语义色提示**: 成功 hsl(145 50% 45%)，三态 bg hsl(145 60% 95%) / border hsl(145 45% 80%) / text hsl(145 50% 35%)；警告 hsl(38 80% 55%)，三态 bg hsl(45 85% 95%) / border hsl(38 75% 75%) / text hsl(30 75% 35%)；错误 hsl(0 65% 55%)，三态 bg hsl(0 70% 96%) / border hsl(0 60% 82%) / text hsl(0 60% 40%)。所有语义色饱和度与 primary 对齐 ±10%，保持清新克制。

## 4. 字体与节奏

- **font-display**: Noto Sans SC —— 中文标题清晰现代，700 字重有存在感但不粗笨。
- **font-body**: Noto Sans SC —— 正文 400/500，长文阅读舒适，与标题同家族保持统一文艺感。
- **字号**: H1 text-4xl md:text-5xl；H2 text-2xl md:text-3xl；H3 text-xl；body text-base；muted text-sm。
- **圆角**: 中 —— 卡片 `rounded-lg`，按钮 `rounded-md`，头像和标签 `rounded-full`，整体柔和不幼稚。

## 5. 全局布局契约

- **Reference Layout Use**: 按需求结构推导，借鉴 idealclover 的单页滚动、顶部导航、个人介绍 + 社交 + 文章 + 项目 + 联系的区块顺序。
- **Page / Section Order**: 导航 → Hero（个人介绍）→ 社交链接 → 博客文章（分类 tab + 卡片列表）→ 个人项目 → 联系方式 → 页脚。
- **Standard Content Zone**: `max-w-3xl`（移动端）/ `max-w-4xl`（桌面）+ `mx-auto`，适合博客阅读行长。
- **Shell / Frame Alignment**: 顶部固定导航与内容区同宽对齐，导航背景半透明毛玻璃，滚动时加深。
- **Padding & Rhythm**: `px-4 md:px-6 py-16 md:py-20`，区块间距 `space-y-20 md:space-y-28`，8px 倍数节奏。
- **Full-bleed Zones**: 导航栏、页脚背景全宽；Hero 头像区可轻微突破内容区宽度营造呼吸感。
- **Local Narrowing**: 文章详情页正文 `max-w-2xl mx-auto`，保证阅读行长。
- **Overflow Strategy**: 项目标签、社交图标在移动端横向滚动或换行，不放大全局 max-w。
- **Flexibility Boundary**: 允许移动端卡片 padding、社交图标数量、文章摘要字数微调；全局 max-w、主色、圆角、阴影语言保持一致。

## 6. 视觉与动效

- **装饰**: 极细 1px 分隔线 + 头像外圈青绿光晕 + 卡片 hover 时轻微上浮。
- **阴影/边界**: 轻 —— 默认 `shadow-sm`，hover `shadow-md translate-y-[-2px]`，边界 `border border-border`。
- **动效**: 精致克制 —— 平滑滚动 `scroll-behavior: smooth`；卡片 hover 过渡 200ms；tab 切换下划线滑动 250ms；文章列表淡入入场 300ms；深色模式切换 300ms 颜色过渡。

## 7. 组件原则

- 按钮、tab、卡片、链接必须有 Default / Hover / Active / Focus-visible / Disabled 状态。
- Primary 只用于主 CTA 和当前 tab 指示；次级操作用 outline 或 ghost 样式。
- 分类 tab 使用底部下划线激活，不用实心背景，保持轻盈。
- 文章卡片 hover 时标题变 primary 色 + 卡片轻微上浮，双重反馈。
- 深色模式下 bg 转为深墨灰 hsl(215 25% 10%)，card 为 hsl(215 20% 14%)，primary 保持青绿但明度提升至 55%。
- 加载与空状态使用同色系浅灰骨架屏，不引入额外颜色。

## 8. Image Direction

- **Image Role**: 头像（Hero 核心视觉）+ 可选文章封面缩略图。
- **Image Art Direction**: 头像参考理想草风格——扁平化卡通插画，圆润线条，青绿色系点缀，人物面带温和微笑，背景纯白或极浅渐变；整体清新治愈，像手绘的个人图标。文章封面统一为低饱和度的抽象几何 + 青绿渐变，不抢文字注意力。
- **Image Prompt Keywords**: 扁平化卡通头像、圆润线条、青绿色调、温和微笑、极简背景、手绘质感、清新治愈、低饱和度、个人博客头像、插画风格。
- **Image Avoidance**: 避免真实照片感、避免高饱和撞色、避免复杂背景、避免商务正装素材感、避免 3D 渲染塑料感。

## 9. Anti-patterns

- **Split personality**: 文章页和首页用两套配色或圆角；全站共享同一视觉系统。
- **Primary everywhere**: 主色同时用在导航背景、按钮、tab、icon、边框、链接；按 65-25-10 把 primary 收回到 CTA、激活态、品牌锚点。
- **Heavy shadows**: 卡片用大阴影追求"质感"；保持 `shadow-sm` 为主，hover 才加强。
- **Invisible focus**: hover 做了渐变，focus-visible 丢了；每个可交互元素都要有清晰的键盘焦点环（outline 2px primary）。
- **Long line length**: 文章详情铺满全宽导致阅读疲劳；正文收窄到 `max-w-2xl`。
- **Dark mode afterthought**: 深色模式只反色不调饱和度；深色模式下 primary 明度提升，border 减弱，确保对比度达标。