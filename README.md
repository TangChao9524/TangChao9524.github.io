# 郑俊潮 / Tang Chao · 个人作品集网站

基于作品集项目内容重新搭建的多页面个人作品集。React 19 + Vite 7 + React Router，PC 优先，版心 1700px。

当前只维护深色主题。

## 本地运行

```bash
pnpm install
pnpm dev
```

打开 `http://127.0.0.1:5173`。

生产构建与本地预览：

```bash
pnpm build
pnpm preview
```

> 部署到静态服务器时，需要将未知路径回退到 `index.html`（SPA rewrite），否则直接刷新 `/work/...` 或 `/about` 会 404。

## 页面结构

首页顺序：

1. **Hero**：React Bits Prism WebGL 背景 + 星野、WarpText 超大「郑俊潮」与「MAKE BRANDS」、VISIBLE 荧光高亮、合作品牌、数据、FlexCarousel 液态玻璃图像长排（8 个项目封面，React Bits FlexCarousel）
2. **关于 `#about`**：WarpText 液态玻璃 `ABOUT ME`、3D 月牙、个人简介与「更多资料」入口
3. **精选项目 `#work`**：WarpText 液态玻璃 `SELECTED WORK`、四大类入口、8 个案例
4. **联系 `#contact`**：WarpText 液态玻璃 `CONTACT`、小头像、大微信二维码、微信 / 电话 / 邮箱

主导航：**首页 / 关于 / 作品 / 联系**。关于、作品进入独立页面，联系跳转首页联系区；`/about` 是完整个人资料页。

- **关于页 `/about`**：WarpText 液态玻璃 `ABOUT ME`、3D 月牙、SERVICES 编号列表、NUMBERS 与工具
- **作品总览 `/work`**：四大类完整案例入口 + 24 个项目卡片
- **分类页 `/work/:category`**：分类介绍、项目列表、切换下一分类
- **项目详情 `/work/:category/:project`**：项目背景、挑战 / 方法、过程图、结果数据、下一项目

### 路由与项目

| 页面 | 路由 | 内容 |
| --- | --- | --- |
| 首页 | `/` | Hero、关于、精选项目、联系 |
| 关于 | `/about` | 个人资料、SERVICES、NUMBERS |
| 产品视觉 | `/work/ecommerce` | 车载冰箱、SPOWER E-BIKE、宠物用品、家具、SFUN、居家照明（6） |
| 包装视觉 | `/work/packaging` | 得物 8 周年中秋礼盒、小米新春套装、盒马上海限定麻将、得物端午礼盒等（8） |
| 品牌IP | `/work/branding` | AOAO、绘有趣、NEW BIKE、URUÉE、anlovie ×2、BLOOMIX（7） |
| 识别系统 | `/work/vis` | 广州公交、深圳中院、URUÉE VIS（3） |

## 目录

```
public/
  assets/img/       项目图、分类图、星野纹理、联系头像、微信二维码、品牌 logo
  fonts/            Archivo / Space Grotesk / 标小智无界黑（子集，OFL）
  media/            hero-poster.webp（首屏静态底图）与 hero-poster.jpg（OG 分享图）
src/
  App.jsx           路由、全局状态、Toast、滚动管理
  data/site.js      个人资料、品牌、统计、优势
  data/projects.js  分类定义、数据装配与下一作品顺序
  data/projects-data.json  24 个作品文案、事实与图片顺序
  data/projectMeta.js  项目性质等元数据（商业项目 / 概念提案）
  pages/            Home / About / Work / Category / Project
  components/       Nav / Hero / HomeAbout / AboutOrnaments / WorkCategories / CategoryBlock / CategoryFolders / FolderFloat / ProjectCard / SiteFooter / WarpTitle / WarpText / FlexCarousel
  context/          Toast / 复制反馈
  styles/
    globals.css     基础设计系统、字体、旧基础样式
    pages.css       Hero、About、PageHeader、作品分类 / 详情页、导航、页脚
work/               Playwright 视觉 QA 脚本（不参与构建）
```

## 修改内容

- 个人资料、合作品牌、优势：`src/data/site.js`
- 分类、项目文案、项目图片、挑战 / 方法、结果：`src/data/projects.js` + `src/data/projects-data.json`
- 项目性质（商业项目 / 概念提案）：`src/data/projectMeta.js`；沿用原有标注，新增 slug 未配置时回退显示「项目展示」，可在确认后逐项调整
- 设计变量、字体、版心：`src/styles/globals.css` 顶部 `:root`
- 首页 Hero：`src/components/Hero.jsx` + `src/styles/pages.css` 的 `.hero--landing`
- 首页关于：`src/components/HomeAbout.jsx`
- 关于页：`src/pages/AboutPage.jsx` + `src/styles/pages.css` 的 `.about-page`
- 关于页与首页的 3D 月牙：`src/components/AboutOrnaments.jsx`（内联 SVG，可直接替换成真实 3D 渲染）
- 页面大标题：`src/components/PageHeader.jsx`（Work / Category）与 `src/pages/ProjectPage.jsx`（项目详情）；标题统一由 `WarpTitle.jsx` 调用 `WarpText.jsx` 渲染
- 项目图片：替换 `src/data/projects-data.json` 中引用的 `public/assets/img/cases/...`；故事 / 过程图按原图比例显示，宽度 2000px；项目详情封面使用 1440px 宽 WebP
- Hero 背景：使用 `public/media/hero-poster.webp`（1600×900）；原 `hero.mp4` 已归档到 `work/archive/hero.mp4`，页面不再加载视频
- 首屏图像长排：使用 `public/assets/img/home-covers/` 的 8 张首页专用封面（由 `heroCover` 字段指定），统一为 720×540 WebP（质量 82，按 1440 屏幕浏览优化），交给 FlexCarousel 液态玻璃转盘
- 项目封面：详情页封面（`cover`）为 1440px 宽 WebP，作品卡片 / 下一作品缩略图（`cardCover`）为 720px 宽 WebP，质量均为 82；4 张分类入口封面为 720×540 WebP
- 联系头像：`public/assets/img/contact-portrait.webp`（小圆形头像，不抢二维码）
- 微信二维码：`public/assets/img/wechat-qr.webp`（二维码为联系区主视觉）

## 素材与字体

- 项目图片按 2026-12 提供的「网页用资料库」逐项校对后选取，故事 / 过程图按原图比例转为 2000px WebP；项目封面另做 1440px 详情图与 720px 卡片缩略图，节省列表页与下一作品模块流量；未使用含个人信息、错标或标明不使用的图片。
- Hero 背景改为轻量 WebP 静态底图，叠加 Prism WebGL、星野、光晕与旋转徽章；视频不再参与首屏加载。
- 首屏和关于页均不使用人物大图；联系页使用你提供的新头像。
- 关于页 / 首页关于的 3D 月牙为内联 SVG 风格化绘制，不是真实 3D 渲染。
- 微信二维码处理为荧光绿码 + 黑底，放在深色荧光描边卡片中；已用 ZXing 验证可解码。
- 个人与业绩数据（多年消费品品牌与产品视觉经验、2019–2025 年销售额按 2025 年年平均汇率折算，2019 年约 1,800 万元、2025 年超亿元、六年复合增长约 33%、2025 年订单量约 21 万单等）取自新版简历；项目结果取自作品集，未提供的项目结果使用定性描述。
- 字体：Archivo + Space Grotesk + 标小智无界黑（子集 WOFF2，SIL Open Font License 1.1，授权文件 `public/fonts/OFL-WujieHei.txt`）。大标题和大数字使用无界黑，正文使用 Archivo / 中文系统字体。
- 动效：GSAP 3 + ScrollTrigger，全部走 transform / opacity / clip-path，卡片用 `ScrollTrigger.batch` 分批触发，项目图片才开轻微 parallax；开启 `prefers-reduced-motion` 时静止展示。

## 已实现体验

- 磨砂玻璃导航、关于 / 作品独立页、联系锚点、TANG唐潮站酷外链
- 联系方式统一以微信为主、手机为辅，邮箱作为弱入口；导航/首屏/关于 CTA 统一为胶囊按钮，关于入口文案改为「更多资料」
- 首屏 React Bits Prism（JS + CSS / WebGL2）光棱背景，延迟到首屏文字绘制后加载，降低分辨率 / DPR 并限制 30fps；可交互、尊重 reduced-motion；源文件在 src/components/Prism.jsx / Prism.css
- 性能：首屏移除 1.49MB 视频，底图 WebP 48KB；Prism、FlexCarousel 延后加载；WarpText 标题按可见区域懒挂载并保留静态文字回退；首屏 WebGL 画布从 8 个降到 4 个；matter-js / FolderFloat 走懒加载分包；导航滚动监听合并为 rAF 节流，自定义光标静止即停；GSAP 图片视差仅在桌面启用
- BorderGlow 用于首页 SELECTED WORK 的四个分类小卡外框，以及作品总览/分类/项目详情/关于页的内容板块；通过 `GlowPanel` 统一圆角 26px、玻璃底色与指针光边
- 首屏图像长排：React Bits FlexCarousel（JS + CSS，依赖 ogl），液态玻璃边缘、无限循环、可拖拽/滚动，采用新版 `cardHeight=0.63`、`gap=30`、`radius=28`、`lensWidth=1.06`、`lensHeight=0.99`、`tilt=-180`、`roundness=0.72`、`bend=0.29`、`reach=0.23`、`dispersion=2`、`liquid=0.27`、`interval=2`、`focusOnClick`；转盘高度 52svh（360–560px），位于旋转徽章与跑马灯之间；文件在 `src/components/FlexCarousel.jsx` / `FlexCarousel.css`
- 查看全部作品 / 更多资料 / 查看精选项目 / 联系我统一为同一胶囊按钮样式
- WarpText 液态玻璃大标题：首屏「郑俊潮」「MAKE BRANDS」、ABOUT ME / SELECTED WORK / CONTACT、Work / Category / Project 页标题、About 内容区标题、首页 SERVICES 与四个分类标题全部改为 React Bits WarpText（JS + CSS，依赖 ogl），支持指针透镜、涟漪与点击波纹；文件在 `src/components/WarpText.jsx` / `WarpText.css`，站点封装在 `src/components/WarpTitle.jsx`
- 字号：首屏「郑俊潮 / MAKE BRANDS VISIBLE」超大中英文保持原尺寸；其余全站字号 +2px（CSS 统一 calc 增量）
- GSAP + ScrollTrigger 动效：首屏名称 / 标题遮罩揭开、位移与压缩归位，卡片 stagger，图片 clip reveal 与项目图轻微 parallax
- 首页关于 02、精选项目 03、联系 04 顺序
- 圆角渐变项目卡、项目卡片 / 封面 / 过程图圆角
- 关于页完整的 SERVICES / NUMBERS
- 联系页小头像 + 大微信二维码、复制微信号、微信 / 电话先行、邮箱弱化
- 关于页不公开工作经历、学校或学历信息；网站不提供可下载的 PDF 简历（旧简历地址重定向到 `/about`）
- 项目详情页新增 `TYPE` 项目性质字段、30 秒速览（挑战 / 方法 / 结果）与粘性快速导航（30 秒速览 / 过程 / 结果 / 下一组）
- 作品总览直接展示全部 24 个项目，不提供「精选 / 全部」查看范围切换
- 全站滚动 reveal、滚动进度、路由切换回顶、锚点平滑滚动
- 作品分类 → 分类页 → 项目详情页 → 下一项目的完整链路；分类入口使用 React Bits FolderFloat（依赖 matter-js），悬停展开项目名称并跳转项目详情
- 作品页分类区块的「进入分类」与「联系我」统一为胶囊 CTA；项目详情支持竖向满宽图组、圆角图片与定制下一项目横幅
- 2026-12 作品资料库重组为 24 组：产品视觉 6 / 包装视觉 8 / 品牌IP 7 / 识别系统 3；所有文案按资料图重写，逐项配图为 266 张精选素材
- 项目卡片与详情页不展示年份，项目中已无 `year` 字段；品牌、品类与概念按图中文字校正（例如得物 8 周年、小米新春套装、沐瞳「瞳心共赏」、URUÉE 包装与 VIS 分列、Bloomix 彩妆、anlovie 两种视觉拆开）
- 个人业绩数字改为人民币口径，按 2025 年年平均汇率折算；「约」「超」以小字号前缀呈现
- 下一作品链接按分类顺序首尾相接，24 个项目的跳转目标逐一校验
- 每个项目详情页增加「更多类型作品与完整案例，欢迎联系获取」的引导；关于页与作品总览底部新增页面切换按钮
- 移动端折叠菜单、分类入口、单列项目卡片
- 图片 lazy load、视频 poster、`prefers-reduced-motion` 降级

## 部署到 GitHub Pages

- 当前仓库：`TangChao9524/TangChao9524.github.io`，访问地址：`https://tangchao9524.github.io/`
- `main` 保存源码；`gh-pages` 保存构建产物；GitHub Pages 的 **Source** 设置为 `gh-pages / (root)`
- 每次更新：`pnpm build` 后，把 `dist/` 推送到 `gh-pages` 分支
- 如果改用项目仓库（例如 `portfolio-site`），构建时设置 `VITE_BASE=/portfolio-site/`，访问地址会变成 `https://<用户名>.github.io/portfolio-site/`
- `pnpm build` 的 postbuild 会生成 `dist/404.html` 作为 SPA deep-link 回退；未知路径与无效分类 / 项目链接会由前端重定向回首页或作品总览，不再展示独立 404 页面
- 本地验证命令：`pnpm build && pnpm preview`

## Cloudflare Pages 镜像

- 访问地址：`https://tangchao9524-portfolio.pages.dev/`
- 项目名：`tangchao9524-portfolio`，Production Branch：`main`
- Direct Upload；同一个 `dist` 目录同时部署到 GitHub Pages 与 Cloudflare Pages
- `public/_headers` 为 `/assets/*`、`/fonts/*` 设置长缓存
- 更新后执行：`wrangler pages deploy dist --project-name=tangchao9524-portfolio --branch=main`

## 下一步可继续优化

- 将项目详情页扩成更完整的 case study（更多过程稿、动效、英文版）
- 把关于页的 SVG 物件替换成真实 3D 渲染
- 为每个项目增加独立 Open Graph 图
- 增加作品筛选、项目密码保护、PDF 作品集在线预览
- 接入 CDN、AVIF 图片、WebM 视频与访问统计

---

© 2026 郑俊潮 / Tang唐潮。作品版权归原作者所有，未经授权请勿转载。
