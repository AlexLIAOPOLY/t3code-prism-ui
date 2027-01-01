(() => {
  const I18N = {
    zh: {
      navThemes: "主题", themeTitle: "同一个工作台，十一种 T3 主题",
      themePlay: "自动轮播", themePause: "暂停轮播",
      navCompare: "对比演示",
      navFeatures: "核心特性",
      navGallery: "完整界面",
      navDemos: "动态演示",
      navInstall: "快速安装",
      navDocs: "安装指南",
      eyebrow: "T3 Code 0.1.18 · Prism UI 增强套件",
      heroLine1: "T3Code Prism UI",
      heroLine2: "现在，一目了然",
      heroSub: "查看上下文、速度与额度，让输入框、桌宠和工具面板跟随你的 T3 主题。",
      ctaGithub: "查看 GitHub",
      ctaRelease: "最新 Release",
      ctaCompare: "拖动对比效果",
      ctaInstall: "快速安装",
      tabOverview: "总览",
      tabDock: "液态玻璃 Dock",
      tabSettings: "液态玻璃设置",
      tabContext: "上下文与额度",
      modeDark: "深色",
      modeLight: "浅色",
      attrPre: "主要功能参考并移植自 ",
      attrMid: "，基于 ",
      attrPost: " 构建。",
      cmpTitle: "左右拖动，一眼看清差异",
      cmpSub: "支持鼠标拖动、触控滑动、点击定位与方向键微调。",
      cmpTabHome: "原生 vs Prism 主页",
      cmpTabTheme: "深色 vs 浅色主题",
      cmpTabChat: "原生 vs Prism 对话",
      cmpTabSettings: "液态玻璃设置 深/浅",
      cmpTabDock: "Dock 深/浅",
      cmpTabStudio: "主题商店 深/浅",
      cmpTabExtras: "扩展面板 深/浅",
      cmpTabUsage: "用量页 深/浅",
      cmpTabStage: "3D 舞台 深/浅",
      cmpHint: "拖动中线 · 点击跳转 · ← → 微调",
      cmpGridTitle: "更多滑动对比",
      cmpGridSub: "独立拖动每张图的分割线，比较两种界面。",
      sec1Title: "能力不断拓展，工作由你掌控",
      b1Title: "实测上下文与多池额度环",
      b1Desc: "按模型上报的分项为上下文着色，分别查看不同额度池的剩余量。",
      b2Title: "Canvas 棱镜边框与 WebGL2 字符波纹",
      b2Desc: "光标靠近时，棱镜边框映出主题色。回复时，流光沿输入框外沿移动。",
      b3Title: "液态玻璃设置栏",
      b3Desc: "在悬浮工具栏里搜索选项，切换分类，随时调整光效强度。",
      b4Title: "跟随主题的玻璃 Dock",
      b4Desc: "拖动调整宽度，固定常用面板。按 Alt+Shift+P 打开 Dock，用数字键 1–8 切换分类。",
      e1Title: "框选截图批注工作台",
      e1Desc: "按 Alt+S 唤起，支持画笔、方框、箭头、文字、撤销，一键将批注 PNG 插入当前对话输入框。",
      e2Title: "主题商店与实时切换",
      e2Desc: "经典与 Borealis 陶瓷配色一应俱全，点击浅色或深色预设立即全局联动，保留雪帽与彩灯装饰。",
      e3Title: "全部默认关闭 · 异常隔离",
      e3Desc: "极光背景、强弱调节、占位符样式、侧栏折叠、上下文保护、AI 增强预设与撤销全部按模块隔离。",
      galTitle: "完整窗口 UI 实拍",
      galSub: "点击任意截图放大浏览完整细节。",
      gifTitle: "动态实录",
      gifSub: "6 组真实录屏动图，完整呈现光影、波纹、设置交互、模型键盘、桌宠与 3D 像素舞台。",
      d1Title: "棱镜边框 & WebGL2 字符波纹",
      d1Desc: "高清 Canvas 虹彩边框随光标泛光，点击触发真实矩阵字符波场扩散。",
      d2Title: "液态玻璃吸顶设置与搜索",
      d2Desc: "毛玻璃胶囊栏随滑动高亮分类，输入关键词实时筛选，切换零闪烁。",
      d3Title: "模型键盘快速切换",
      d3Desc: "按 Alt+M 唤起扁平或 3D 键帽网格，直连 T3 原生选择器无损切换模型。",
      d4Title: "WebGL2 光影世界 & 纯享壁纸",
      d4Desc: "原版黑曜焦散与液态云母着色器随本地主题色联动，按 Alt+Shift+V 进入纯享模式。",
      d5Title: "实测上下文分解卡片",
      d5Desc: "点击分类就地展开活动明细与精确令牌计数，锁定上限不跳动。",
      d6Title: "HD-2D 3D 星辰酒馆舞台",
      d6Desc: "原版 WebGL2 八方旅人风格立体酒馆，实时火焰光柱、五角色联动与雪帽纹样融合，支持本地导入 Wallpaper Engine 场景。",
      devTitle: "开发者体验",
      devSub: "两种零门槛安装方式，均在补丁前自动备份原应用，随时一键回滚。",
      term1Title: "AI 助手自动安装（推荐）",
      term2Title: "命令行一键安装",
      copy: "复制",
      copied: "已复制",
      copyFail: "复制失败，请手动选中",
      toastCopied: "已复制到剪贴板",
      term1Foot: "把上面提示词发给 Codex / Claude Code / Cursor / Antigravity 即可自动完成安装与校验。",
      term1Link: "查看完整 AI 安装指引 →",
      term2Foot: "依赖 Node.js ≥ 18 与 Python ≥ 3.9，支持 macOS、Linux 与 Windows。",
      term2Link: "查看源码与回滚命令 →",
      botTitle: "加入 Prism UI 开源生态",
      botSub: "基于 GPL-3.0-only 协议开放源码（与 Obsidian Prism 一致）。欢迎提交 Issue、主题预设或功能 PR，一起把 T3 Code 打磨得更顺手。",
      botDocs: "安装文档",
      botIssues: "提交反馈",
      botLicense: "开源协议",
      footerMid: "开源 · GPL-3.0-only · 主要视觉与动效移植自 RMvdesi/obsidian-prism",
      footerRepo: "GitHub 仓库",
      footerGuide: "AI 安装指南",
    },
    en: {
      navThemes: "Themes", themeTitle: "One workspace, eleven T3 themes",
      themePlay: "Auto-play", themePause: "Pause",
      navCompare: "Compare",
      navFeatures: "Features",
      navGallery: "Full UI",
      navDemos: "Motion",
      navInstall: "Install",
      navDocs: "Guide",
      eyebrow: "T3 Code 0.1.18 · Prism UI Enhancement Suite",
      heroLine1: "T3Code Prism UI",
      heroLine2: "Every token, quota, and detail in sight",
      heroSub: "Track context, speed and quotas while your composer, companions and panels pick up the colors of your T3 theme.",
      ctaGithub: "View on GitHub",
      ctaRelease: "Latest Release",
      ctaCompare: "Drag to Compare",
      ctaInstall: "Quick Install",
      tabOverview: "Overview",
      tabDock: "Liquid Glass Dock",
      tabSettings: "Liquid Glass Settings",
      tabContext: "Context & Quota",
      modeDark: "Dark",
      modeLight: "Light",
      attrPre: "Core features adapted and ported from ",
      attrMid: ", built on ",
      attrPost: ".",
      cmpTitle: "Drag to compare every detail",
      cmpSub: "Supports mouse drag, touch swipe, click-to-jump, and arrow keys.",
      cmpTabHome: "Stock vs Prism Home",
      cmpTabTheme: "Dark vs Light Theme",
      cmpTabChat: "Stock vs Prism Chat",
      cmpTabSettings: "Liquid Glass Settings",
      cmpTabDock: "Dock Dark vs Light",
      cmpTabStudio: "Theme Store Dark vs Light",
      cmpTabExtras: "Extras Panel Dark vs Light",
      cmpTabUsage: "Usage Page Dark vs Light",
      cmpTabStage: "3D Stage Dark vs Light",
      cmpHint: "Drag handle · Click anywhere · ← → keys",
      cmpGridTitle: "More Drag Comparisons",
      cmpGridSub: "Drag each divider independently to compare the two views.",
      sec1Title: "More capability, fully in your hands",
      b1Title: "Measured Context & Multi-Pool Quota Rings",
      b1Desc: "See reported context components in color and check the balance of each quota pool.",
      b2Title: "Canvas Prism Rim & WebGL2 Glyph Wave Ripple",
      b2Desc: "Move over the rim to catch a reflection in your theme color. During replies, light travels around the composer.",
      b3Title: "Liquid Glass settings",
      b3Desc: "Search settings, browse categories and adjust light intensity from a floating toolbar.",
      b4Title: "A glass Dock in your theme",
      b4Desc: "Resize and pin the Dock. Press Alt+Shift+P to open it and 1–8 to switch tabs.",
      e1Title: "Screenshot Annotation Studio",
      e1Desc: "Press Alt+S to draw, box, arrow, label, undo, and insert the annotated PNG straight back into your chat input.",
      e2Title: "Theme Store & Instant Switching",
      e2Desc: "Classic and Borealis ceramic palettes switch global light or dark mode instantly while preserving snow caps and garland trim.",
      e3Title: "Off by Default · Fault Isolated",
      e3Desc: "Aurora ambience, placeholder styles, sidebar folding, context guard, AI enhance presets, and undo are all cleanly isolated.",
      galTitle: "Full-Window UI Captures",
      galSub: "Click any screenshot to zoom in.",
      gifTitle: "Live Motion",
      gifSub: "Six real recordings showcasing the rim glow, WebGL2 ripple, Liquid Glass settings, model keyboard, companions, and 3D stage.",
      d1Title: "Prism Rim & WebGL2 Glyph Ripple",
      d1Desc: "High-DPI Canvas iridescent border follows your cursor while clicks emit a live matrix wave field.",
      d2Title: "Liquid Glass Settings & Search",
      d2Desc: "Frosted capsule toolbar tracks scroll position with instant keyword filtering and zero-flicker toggles.",
      d3Title: "Model Keyboard Switcher",
      d3Desc: "Press Alt+M for flat or 3D keycaps wired directly to T3’s native model picker.",
      d4Title: "WebGL2 Optical Worlds & Admire Mode",
      d4Desc: "Obsidian Caustics & Liquid Mica shaders tinted by your live T3 theme; press Alt+Shift+V to admire.",
      d5Title: "Measured Context Breakdown",
      d5Desc: "Expand categories inline for activity details and exact token counts with a locked native ceiling.",
      d6Title: "HD-2D 3D Star Tavern Stage",
      d6Desc: "Original WebGL2 Octopath-style tavern with volumetric light shafts, 5 interactive companions, snow-cap trim, and local Wallpaper Engine import.",
      devTitle: "Developer Experience",
      devSub: "Two effortless ways to install — automatic backup of your original app before patching, one command to roll back.",
      term1Title: "AI Assistant Install (Recommended)",
      term2Title: "One-Command Install",
      copy: "Copy",
      copied: "Copied",
      copyFail: "Copy failed — select manually",
      toastCopied: "Copied to clipboard",
      term1Foot: "Paste into Codex, Claude Code, Cursor, or Antigravity to install and verify automatically.",
      term1Link: "Read full AI install guide →",
      term2Foot: "Requires Node.js ≥ 18 and Python ≥ 3.9 on macOS, Linux, or Windows.",
      term2Link: "Browse source & rollback →",
      botTitle: "Join the Prism UI Open-Source Ecosystem",
      botSub: "Licensed under GPL-3.0-only, the same license as Obsidian Prism. Issues, theme palettes, and pull requests are welcome.",
      botDocs: "Install Docs",
      botIssues: "Feedback",
      botLicense: "License",
      footerMid: "Open source · GPL-3.0-only · Core visuals & motion ported from RMvdesi/obsidian-prism",
      footerRepo: "GitHub Repository",
      footerGuide: "AI Install Guide",
    },
  };

  const GALLERY_CAPS = {
    zh: {
      g1Cap: ["深色对话 + 液态玻璃 Dock", " · Canvas 棱镜边框、WebGL2 字符波纹与 Prism 消息气泡"],
      g2Cap: ["浅色对话 + 液态玻璃 Dock", " · 自动继承主题雪帽装饰与圆体中文字体"],
      g3Cap: ["Apple 液态玻璃设置 · 深色", " · 悬浮胶囊栏、零废话分组与吸顶联动"],
      g4Cap: ["Apple 液态玻璃设置 · 浅色", " · 实时搜索过滤、零闪烁淡化控制"],
      g5Cap: ["多配额池用量页 · 深色", " · 按账号分组、重置倒计时与推荐切换"],
      g6Cap: ["多配额池用量页 · 浅色", " · 每日/积分池实时圆环与响应式排布"],
      g7Cap: ["桌宠羁绊与图鉴 · 原版直装", " · 4 只伙伴等级经验条与 18 项互动图鉴"],
      g8Cap: ["分享卡片工坊 · 2× 高清", " · 黑曜深色/瓷白浅色切换，一键导出 PNG 或 Markdown"],
    },
    en: {
      g1Cap: ["Dark Chat + Liquid Glass Dock", " · Canvas Prism Rim, WebGL2 glyph ripple, and Prism message bubble"],
      g2Cap: ["Light Chat + Liquid Glass Dock", " · Inherits theme snow-cap trim and rounded CJK font stack"],
      g3Cap: ["Apple Liquid Glass Settings · Dark", " · Floating capsule bar, zero-fluff groups, and scroll-spy"],
      g4Cap: ["Apple Liquid Glass Settings · Light", " · Instant search filtering and zero-flicker dimming controls"],
      g5Cap: ["Multi-Pool Usage Page · Dark", " · Grouped by account with reset timers and best-account hints"],
      g6Cap: ["Multi-Pool Usage Page · Light", " · Live rings for daily/credit pools with responsive layout"],
      g7Cap: ["Companion Bond & Codex · Vendored", " · 4 companion XP cards and 18 interactive encounter entries"],
      g8Cap: ["Share Card Studio · 2× HiDPI", " · Obsidian/Porcelain toggle with PNG & Markdown export"],
    },
  };

  const SHOWCASE = {
    overview: {
      dark: "./assets/hero-dark.png",
      light: "./assets/hero-light.png",
      zhTitle: "新会话统计总览",
      enTitle: "New-Chat Stats Overview",
      zhCap: "桌面、网页与手机端自适应显示，实时继承当前主题配色、雪帽纹样与桌宠伙伴。",
      enCap: "Adapts cleanly across Desktop, web, and mobile viewports with live theme colors, snow-cap trim, and companions.",
      chipsZh: ["主题原生", "热力图", "多池配额"],
      chipsEn: ["Theme-Native", "Heatmap", "Multi-Pool Quota"],
    },
    dock: {
      dark: "./assets/full-dock-dark.png",
      light: "./assets/full-dock-light.png",
      zhTitle: "主题原生液态玻璃 Dock & 棱镜边框",
      enTitle: "Theme-Native Liquid Glass Dock & Prism Rim",
      zhCap: "右侧毛玻璃 Dock 继承雪帽装饰并支持拖拽改宽、图钉常驻与 8 分类切换，画布同步呈现棱镜边框与字符波纹。",
      enCap: "Frosted glass Dock inherits snow-cap trim with drag-resize, pin toggle, and 8 tabs alongside Canvas Prism Rim & WebGL2 ripple.",
      chipsZh: ["Alt+Shift+P", "WebGL2 波纹", "Canvas 棱镜"],
      chipsEn: ["Alt+Shift+P", "WebGL2 Ripple", "Canvas Rim"],
    },
    settings: {
      dark: "./assets/full-settings-dark.png",
      light: "./assets/full-settings-light.png",
      zhTitle: "Apple 液态玻璃设置面板",
      enTitle: "Apple Liquid Glass Settings Panel",
      zhCap: "单行悬浮毛玻璃胶囊栏配紧凑搜索与 × 清除，吸顶滚动联动，淡化行与选项切换零闪烁。",
      enCap: "Single-row floating frosted pill toolbar with compact search, scroll-spy categories, and zero-flicker updates.",
      chipsZh: ["blur(28px)", "11 种语言", "零闪烁"],
      chipsEn: ["blur(28px)", "11 Languages", "Zero Flicker"],
    },
    context: {
      dark: "./assets/context-dark.png",
      light: "./assets/context-light.png",
      zhTitle: "实测上下文与多配额池",
      enTitle: "Measured Context & Multi-Pool Quota",
      zhCap: "精准显示 token 分类占用、输出吞吐与各配额池剩余比例，锁定原生上限不跳动。",
      enCap: "Shows measured category usage, throughput, and pooled quota windows with a locked ceiling.",
      chipsZh: ["锁定 512K", "多池同心环", "分类明细"],
      chipsEn: ["Locked Ceiling", "Dual Rings", "Category Detail"],
    },
  };

  const COMPARISONS = {
    home: {
      before: "./assets/compare-home-before.png",
      after: "./assets/compare-home-after.png",
      zhLeft: "原生 T3",
      enLeft: "Stock T3",
      zhRight: "Prism UI",
      enRight: "Prism UI",
      zhTitle: "主页完整窗口对比",
      enTitle: "Full-Window Home Comparison",
      zhCap: "统计卡片、雪帽装饰、桌宠伙伴与高清 Canvas 棱镜边框无缝融入原生布局。",
      enCap: "Stats card, snow-cap trim, desk companions, and high-DPI Canvas Prism Rim integrate natively.",
    },
    theme: {
      before: "./assets/compare-theme-dark.png",
      after: "./assets/compare-theme-light.png",
      zhLeft: "深色主题",
      enLeft: "Dark Theme",
      zhRight: "浅色主题",
      enRight: "Light Theme",
      zhTitle: "深色 / 浅色完整主题对比",
      enTitle: "Dark / Light Theme Comparison",
      zhCap: "同一工作区在深浅模式下自动切换卡片背景、描边对比度与棱镜配色。",
      enCap: "Stats cards, borders, and Prism palettes adapt automatically between dark and light modes.",
    },
    chat: {
      before: "./assets/compare-chat-before.png",
      after: "./assets/compare-chat-after.png",
      zhLeft: "原生对话",
      enLeft: "Stock Chat",
      zhRight: "Prism 座舱",
      enRight: "Prism Cockpit",
      zhTitle: "对话工作区完整对比",
      enTitle: "Chat Workspace Comparison",
      zhCap: "一键叠加 Prism 消息气泡、圆体中文字体、实时上下文/配额环与输入框棱镜边框。",
      enCap: "Adds Prism message bubbles, CJK typography, live context/quota rings, and composer Prism Rim.",
    },
    settings: {
      before: "./assets/full-settings-dark.png",
      after: "./assets/full-settings-light.png",
      zhLeft: "深色液态玻璃",
      enLeft: "Dark Glass",
      zhRight: "浅色液态玻璃",
      enRight: "Light Glass",
      zhTitle: "液态玻璃设置页深浅对比",
      enTitle: "Liquid Glass Settings Comparison",
      zhCap: "双色模式下均保持通透毛玻璃折射、高对比度文字与整齐单行搜索栏。",
      enCap: "Preserves frosted translucency, crisp legibility, and a compact pill search bar in both modes.",
    },
    dock: {
      before: "./assets/full-dock-dark.png",
      after: "./assets/full-dock-light.png",
      ratio: "16 / 10",
      zhLeft: "深色 Dock",
      enLeft: "Dark Dock",
      zhRight: "浅色 Dock",
      enRight: "Light Dock",
      zhTitle: "完整对话 + 液态玻璃 Dock 深浅对比",
      enTitle: "Full Chat + Liquid Glass Dock",
      zhCap: "右侧 Dock、Canvas 棱镜边框、WebGL2 字符波纹与 Prism 消息气泡同步切换深浅配色和雪帽装饰。",
      enCap: "The right-hand Dock, Canvas Prism Rim, WebGL2 ripple, and Prism bubbles all follow dark/light polarity and snow-cap trim.",
    },
    studio: {
      before: "./assets/settings-dark.png",
      after: "./assets/settings-light.png",
      ratio: "1437 / 1077",
      zhLeft: "深色主题商店",
      enLeft: "Dark Theme Store",
      zhRight: "浅色主题商店",
      enRight: "Light Theme Store",
      zhTitle: "主题商店与 Prism 设置面板",
      enTitle: "Theme Store & Prism Settings",
      zhCap: "16 套经典与 Borealis 陶瓷配色卡片，点击浅色或深色预设立即联动全局主题；面板与文字实时继承主题变量。",
      enCap: "Sixteen Classic and Borealis ceramic presets switch the whole app instantly while the panel inherits live theme tokens.",
    },
    extras: {
      before: "./assets/extras-dark.png",
      after: "./assets/extras-light.png",
      ratio: "1437 / 1077",
      zhLeft: "深色扩展面板",
      enLeft: "Dark Extras",
      zhRight: "浅色扩展面板",
      enRight: "Light Extras",
      zhTitle: "Prism 扩展设置面板",
      enTitle: "Prism Extras Panel",
      zhCap: "思维链翻译、模型键盘、Dock、上下文守卫与 AI 增强等全部开关默认关闭、异常隔离，深浅主题下保持原生质感。",
      enCap: "Thought translation, model keyboard, Dock, context guard, and AI presets stay off by default and fault-isolated in both themes.",
    },
    usage: {
      before: "./assets/usage-dark.png",
      after: "./assets/usage-light.png",
      ratio: "64 / 43",
      zhLeft: "深色用量页",
      enLeft: "Dark Usage Page",
      zhRight: "浅色用量页",
      enRight: "Light Usage Page",
      zhTitle: "多配额池用量页深浅对比",
      enTitle: "Multi-Pool Usage Page",
      zhCap: "按账号分组展示 Codex、Antigravity、Kiro 与自定义积分池的实时配额、重置倒计时与推荐账号。",
      enCap: "Grouped by account: live pools, reset countdowns, and best-account hints for Codex, Antigravity, Kiro, and custom credit pools.",
    },
    stage: {
      before: "./assets/pixel-stage-dark.png",
      after: "./assets/pixel-stage-light.png",
      ratio: "1020 / 691",
      zhLeft: "深色舞台",
      enLeft: "Dark Stage",
      zhRight: "浅色舞台",
      enRight: "Light Stage",
      zhTitle: "HD-2D 3D 星辰酒馆舞台",
      enTitle: "HD-2D 3D Star Tavern Stage",
      zhCap: "原版 WebGL2 八方旅人风格立体酒馆与雪帽纹样融合，色彩深度自动继承主题明暗，失焦静默暂停。",
      enCap: "Original WebGL2 Octopath-style diorama with snow-cap fusion, theme-aware depth, and silent pause when unfocused.",
    },
  };

  const COMPARE_CARDS = ["dock", "studio", "extras", "usage", "stage", "theme"];

  let lang = (() => {
    try {
      const saved = localStorage.getItem("prism-site-lang");
      if (saved === "zh" || saved === "en") return saved;
    } catch {}
    return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";
  })();

  let activeTab = "overview";
  let activeMode = "dark";
  let activeCmp = "home";
  let splitPct = 50;
  let toastTimer = 0;

  const showToast = (msg) => {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 1900);
  };

  const setSplit = (pct) => {
    const clamped = Math.max(2, Math.min(98, Math.round(pct)));
    splitPct = clamped;
    const stage = document.getElementById("compare-stage");
    const knob = document.getElementById("cmp-knob");
    const pill = document.getElementById("cmp-pct");
    if (stage) stage.style.setProperty("--split", `${clamped}%`);
    if (knob) knob.setAttribute("aria-valuenow", String(clamped));
    if (pill) pill.textContent = `${clamped}%`;
  };

  const renderCompare = () => {
    const item = COMPARISONS[activeCmp];
    const beforeImg = document.getElementById("cmp-before");
    const afterImg = document.getElementById("cmp-after");
    const leftLbl = document.getElementById("cmp-label-left");
    const rightLbl = document.getElementById("cmp-label-right");
    const cap = document.getElementById("cmp-cap");
    if (!item || !beforeImg || !afterImg) return;
    const stage = document.getElementById("compare-stage");
    if (stage) stage.style.aspectRatio = item.ratio || "16 / 10";

    if (beforeImg.getAttribute("src") !== item.before) beforeImg.src = item.before;
    if (afterImg.getAttribute("src") !== item.after) afterImg.src = item.after;
    beforeImg.alt = lang === "zh" ? item.zhLeft : item.enLeft;
    afterImg.alt = lang === "zh" ? item.zhRight : item.enRight;

    if (leftLbl) leftLbl.textContent = lang === "zh" ? item.zhLeft : item.enLeft;
    if (rightLbl) rightLbl.textContent = lang === "zh" ? item.zhRight : item.enRight;
    if (cap) {
      cap.innerHTML = `<strong>${lang === "zh" ? item.zhTitle : item.enTitle}</strong>${lang === "zh" ? item.zhCap : item.enCap}`;
    }
    document.querySelectorAll("[data-cmp]").forEach((btn) => {
      btn.setAttribute("aria-selected", String(btn.dataset.cmp === activeCmp));
    });
    setSplit(splitPct);
  };

  const compareCardRefs = [];
  const initCompareCards = () => {
    const gallery = document.getElementById("cmp-gallery");
    if (!gallery) return;
    const h = (tag, cls, text) => {
      const node = document.createElement(tag);
      if (cls) node.className = cls;
      if (text !== undefined) node.textContent = text;
      return node;
    };
    COMPARE_CARDS.forEach((key) => {
      const item = COMPARISONS[key];
      if (!item) return;
      const card = h("article", "cmp-card");
      const head = h("div", "cmp-card-head");
      const title = h("strong", "cmp-card-title");
      const pct = h("span", "cmp-pct-pill", "50%");
      head.append(title, pct);

      const stage = h("div", "cmp-card-stage compare-stage");
      stage.dataset.cmpCard = key;
      stage.style.setProperty("--split", "50%");
      stage.style.setProperty("--cmp-after-bg", `url("${item.after}")`);
      const afterImg = h("img", "cmp-img cmp-img-after");
      afterImg.src = item.after;
      afterImg.draggable = false;
      afterImg.loading = "lazy";
      afterImg.alt = "";
      const beforeWrap = h("div", "cmp-before-wrap");
      beforeWrap.style.setProperty("--cmp-before-bg", `url("${item.before}")`);
      const beforeImg = h("img", "cmp-img cmp-img-before");
      beforeImg.src = item.before;
      beforeImg.draggable = false;
      beforeImg.loading = "lazy";
      beforeImg.alt = "";
      beforeWrap.append(beforeImg);
      const left = h("span", "cmp-badge cmp-badge-left");
      const right = h("span", "cmp-badge cmp-badge-right");
      const line = h("div", "cmp-line");
      const knob = h("div", "cmp-knob");
      knob.tabIndex = 0;
      knob.setAttribute("role", "slider");
      knob.setAttribute("aria-label", "Comparison divider position");
      knob.setAttribute("aria-valuemin", "2");
      knob.setAttribute("aria-valuemax", "98");
      knob.setAttribute("aria-valuenow", "50");
      knob.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 6 3 12 9 18"></polyline><polyline points="15 6 21 12 15 18"></polyline></svg>';
      line.append(knob);
      stage.append(afterImg, beforeWrap, left, right, line);
      const cap = h("p", "cmp-card-cap");
      card.append(head, stage, cap);
      gallery.append(card);

      let split = 50;
      const apply = (pctVal) => {
        const v = Math.max(2, Math.min(98, Math.round(pctVal)));
        split = v;
        stage.style.setProperty("--split", `${v}%`);
        knob.setAttribute("aria-valuenow", String(v));
        pct.textContent = `${v}%`;
      };
      let dragging = false;
      const update = (clientX) => {
        const r = stage.getBoundingClientRect();
        if (!r.width) return;
        apply(((clientX - r.left) / r.width) * 100);
      };
      stage.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        dragging = true;
        stage.classList.add("is-dragging");
        try { stage.setPointerCapture(e.pointerId); } catch {}
        update(e.clientX);
      });
      stage.addEventListener("pointermove", (e) => {
        if (dragging) update(e.clientX);
      });
      const endDrag = (e) => {
        if (!dragging) return;
        dragging = false;
        stage.classList.remove("is-dragging");
        try { stage.releasePointerCapture(e.pointerId); } catch {}
      };
      stage.addEventListener("pointerup", endDrag);
      stage.addEventListener("pointercancel", endDrag);
      knob.addEventListener("keydown", (e) => {
        const step = e.shiftKey ? 10 : 2;
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          apply(split - step);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          apply(split + step);
        } else if (e.key === "Home") {
          e.preventDefault();
          apply(2);
        } else if (e.key === "End") {
          e.preventDefault();
          apply(98);
        }
      });
      compareCardRefs.push({ key, title, pct, left, right, cap, beforeImg, afterImg });
    });
  };

  const renderCompareCards = () => {
    compareCardRefs.forEach((ref) => {
      const item = COMPARISONS[ref.key];
      if (!item) return;
      const leftLabel = lang === "zh" ? item.zhLeft : item.enLeft;
      const rightLabel = lang === "zh" ? item.zhRight : item.enRight;
      ref.title.textContent = lang === "zh" ? item.zhTitle : item.enTitle;
      ref.cap.textContent = lang === "zh" ? item.zhCap : item.enCap;
      ref.left.textContent = leftLabel;
      ref.right.textContent = rightLabel;
      ref.beforeImg.alt = leftLabel;
      ref.afterImg.alt = rightLabel;
    });
  };

  const renderGalleryCaps = () => {
    const map = GALLERY_CAPS[lang] || GALLERY_CAPS.zh;
    Object.entries(map).forEach(([key, pair]) => {
      const el = document.querySelector(`[data-i18n="${key}"]`);
      if (!el) return;
      el.replaceChildren();
      const strong = document.createElement("strong");
      strong.textContent = pair[0];
      el.appendChild(strong);
      el.appendChild(document.createTextNode(pair[1]));
    });
  };

  const renderShowcase = () => {
    const item = SHOWCASE[activeTab];
    const img = document.getElementById("showcase-img");
    const wrap = document.getElementById("showcase-wrap");
    const cap = document.getElementById("showcase-cap");
    const chips = document.getElementById("showcase-chips");
    if (!item || !img) return;

    const targetSrc = item[activeMode];
    if (img.getAttribute("src") !== targetSrc) {
      img.classList.add("is-swapping");
      const loader = new Image();
      loader.onload = () => {
        img.src = targetSrc;
        img.alt = lang === "zh" ? item.zhTitle : item.enTitle;
        requestAnimationFrame(() => img.classList.remove("is-swapping"));
      };
      loader.onerror = () => {
        img.src = targetSrc;
        img.classList.remove("is-swapping");
      };
      loader.src = targetSrc;
    } else {
      img.alt = lang === "zh" ? item.zhTitle : item.enTitle;
    }

    wrap?.classList.toggle("is-light", activeMode === "light");
    if (cap) {
      cap.innerHTML = `<strong>${lang === "zh" ? item.zhTitle : item.enTitle}</strong>${lang === "zh" ? item.zhCap : item.enCap}`;
    }
    if (chips) {
      const list = lang === "zh" ? item.chipsZh : item.chipsEn;
      chips.replaceChildren(...list.map((label) => {
        const span = document.createElement("span");
        span.className = "chip";
        span.textContent = label;
        return span;
      }));
    }

    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.setAttribute("aria-selected", String(btn.dataset.tab === activeTab));
    });
    document.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.mode === activeMode));
    });
  };

  const themes = [
    ["van-gogh-starry-night", "Van Gogh Starry Night", "#578bff"],
    ["nyxmas", "Nyxmas", "#9269fd"],
    ["catppuccin-mocha", "Catppuccin Mocha", "#b796ff"],
    ["t3-caustic", "T3 Caustic", "#68e3c0"],
    ["pixel-horizons-aurora-watch", "Pixel Horizons Aurora Watch", "#4bd7e4"],
    ["cloudbreaker", "Cloudbreaker", "#aac9d7"],
    ["nyx", "Nyx", "#6f89ff"],
    ["t3-clawd", "T3 Clawd", "#e8815e"],
    ["chatgpt-app", "ChatGPT App", "#76cbb1"],
    ["nyx-plus", "Nyx Plus", "#ba88f7"],
    ["miku-afterglow", "Miku Afterglow", "#64dada"],
  ];
  const themeRail = document.querySelector(".theme-rail");
  const themeView = document.querySelector(".theme-view");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let themeIndex = 0;
  const selectTheme = (index, scroll = true) => {
    themeIndex = (index + themes.length) % themes.length;
    const [slug, title, tint] = themes[themeIndex];
    const src = "./assets/themes/" + slug + ".webp";
    themeView.dataset.zoom = src;
    const img = themeView.querySelector("img");
    img.alt = title + " · T3 Code";
    img.src = src;
    img.decode().then(() => {
      if (!reduced.matches && themeView.dataset.zoom === src)
        img.animate([{opacity:0.45, transform:"scale(1.012)"},{opacity:1, transform:"none"}],{duration:360,easing:"ease-out"});
    }).catch(() => {});
    document.querySelector(".theme-player").style.setProperty("--tint",tint);
    document.querySelector("#theme-name").textContent = title;
    document.querySelector("#theme-count").textContent = String(themeIndex+1).padStart(2,"0")+" / "+themes.length;
    Array.from(themeRail.children).forEach((button,i) => {
      button.setAttribute("aria-pressed",String(themeIndex === i));
      if (scroll && themeIndex === i) themeRail.scrollTo({left:button.offsetLeft+(button.offsetWidth-themeRail.clientWidth)/2,behavior:reduced.matches?"instant":"smooth"});
    });
  };
  themes.forEach(([slug,title],i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const thumb = document.createElement("img");
    thumb.loading = "lazy";
    thumb.alt = "";
    thumb.src = "./assets/themes/"+slug+"-thumb.webp";
    btn.append(thumb,document.createTextNode(title));
    btn.addEventListener("click",() => selectTheme(i));
    themeRail.append(btn);
  });
  document.querySelectorAll("[data-theme-step]").forEach(b=>b.addEventListener("click",()=>selectTheme(themeIndex + Number(b.dataset.themeStep))));
  themeRail.addEventListener("keydown",e=>{
    if (!["ArrowRight","ArrowLeft","Home","End"].includes(e.key)) return;
    e.preventDefault();
    selectTheme(e.key==="Home"?0:e.key==="End"?themes.length-1:themeIndex+(e.key==="ArrowRight"?1:-1));
    themeRail.children[themeIndex].focus({preventScroll:true});
  });
  selectTheme(0,false);
  if (!reduced.matches && "IntersectionObserver" in window) {
    const reveal = new IntersectionObserver(entries=>{
      entries.forEach(({target,isIntersecting})=>{
        if (!isIntersecting) return;
        reveal.unobserve(target);
        const delay = Number(target.dataset.stagger || 0);
        if (!reduced.matches) target.animate([{opacity:0.15,translate:"0 22px",scale:"0.985"},{opacity:1,translate:"0 0",scale:"1"}],
          {duration:640,delay,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"});
      });
    },{threshold:0.06});
    document.querySelectorAll(".section-head,.compare-shell,.theme-player,.cmp-card,.bento-card,.mini-card,.ui-shot,.gif-card,.term-card").forEach((el,i)=>{
      el.dataset.stagger = String((i % 3) * 70);
      reveal.observe(el);
    });
  }

  // Theme player auto-cycle play/pause
  const themePlayBtn = document.getElementById("theme-play");
  let themeTimer = 0;
  const syncThemePlayLabel = () => {
    if (!themePlayBtn) return;
    const on = Boolean(themeTimer);
    themePlayBtn.setAttribute("aria-pressed", String(on));
    const dict = I18N[lang] || I18N.zh;
    themePlayBtn.textContent = on ? dict.themePause : dict.themePlay;
  };
  const stopThemeCycle = () => {
    if (themeTimer) { clearInterval(themeTimer); themeTimer = 0; }
    syncThemePlayLabel();
  };
  themePlayBtn?.addEventListener("click", () => {
    if (themeTimer) { stopThemeCycle(); return; }
    themeTimer = setInterval(() => {
      if (!document.hidden) selectTheme(themeIndex + 1, false);
    }, 3400);
    syncThemePlayLabel();
  });
  document.querySelectorAll("[data-theme-step]").forEach(b => b.addEventListener("click", stopThemeCycle));
  themeRail?.addEventListener("click", (e) => { if (e.target.closest?.("button")) stopThemeCycle(); });

  const applyLang = (next) => {
    lang = next === "en" ? "en" : "zh";
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    try { localStorage.setItem("prism-site-lang", lang); } catch {}
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.langBtn === lang));
    });
    document.querySelectorAll("[data-theme-step]").forEach(b => {
      b.setAttribute("aria-label",Number(b.dataset.themeStep)>0 ? (lang==="zh"?"下一个主题":"Next theme") : (lang==="zh"?"上一个主题":"Previous theme"));
    });
    document.querySelectorAll(".cmp-knob").forEach(k=>k.setAttribute("aria-label",lang==="zh"?"对比分割线":"Comparison divider"));
    syncThemePlayLabel();
    renderGalleryCaps();
    renderShowcase();
    renderCompare();
    renderCompareCards();
  };

  // Language switcher buttons
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.langBtn));
  });

  // Showcase tab & dark/light switchers
  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTab = btn.dataset.tab;
      renderShowcase();
    });
  });

  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMode = btn.dataset.mode;
      renderShowcase();
    });
  });

  // Comparison tab switchers
  document.querySelectorAll("[data-cmp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCmp = btn.dataset.cmp;
      renderCompare();
    });
  });

  // Interactive drag-divider logic (mouse, touch, click-to-jump, keyboard)
  const cmpStage = document.getElementById("compare-stage");
  const cmpKnob = document.getElementById("cmp-knob");
  if (cmpStage) {
    let dragging = false;
    const updateFromClientX = (clientX) => {
      const rect = cmpStage.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setSplit(pct);
    };

    cmpStage.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragging = true;
      cmpStage.classList.add("is-dragging");
      try { cmpStage.setPointerCapture(e.pointerId); } catch {}
      updateFromClientX(e.clientX);
    });

    cmpStage.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      cmpStage.classList.remove("is-dragging");
      try { cmpStage.releasePointerCapture(e.pointerId); } catch {}
    };

    cmpStage.addEventListener("pointerup", endDrag);
    cmpStage.addEventListener("pointercancel", endDrag);
  }

  if (cmpKnob) {
    cmpKnob.addEventListener("keydown", (e) => {
      const step = e.shiftKey ? 10 : 2;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSplit(splitPct - step);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setSplit(splitPct + step);
      } else if (e.key === "Home") {
        e.preventDefault();
        setSplit(2);
      } else if (e.key === "End") {
        e.preventDefault();
        setSplit(98);
      }
    });
  }

  // Click-to-zoom lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (lightboxImg) lightboxImg.removeAttribute("src");
  };
  const openLightbox = (src, alt) => {
    if (!lightbox || !lightboxImg || !src) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.hidden = false;
  };
  document.querySelectorAll("[data-zoom]").forEach((el) => {
    const trigger = () => {
      const img = el.querySelector("img");
      openLightbox(el.dataset.zoom, img?.alt || "");
    };
    el.addEventListener("click", trigger);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        trigger();
      }
    });
  });
  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
  });

  // Floating capsule navbar, scroll progress bar & active section indicator
  const floatNav = document.getElementById("float-nav");
  const scrollBar = document.getElementById("scroll-progress");
  const navLinks = [...document.querySelectorAll(".float-nav-links a[href^='#']")];
  const navTargets = navLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const syncFloatNav = () => {
    const y = window.scrollY;
    if (floatNav) floatNav.classList.toggle("is-visible", y > 360);
    if (scrollBar) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollBar.style.transform = `scaleX(${Math.max(0, Math.min(1, y / max)).toFixed(4)})`;
    }
    if (navTargets.length) {
      let activeId = navTargets[0].id;
      const mark = y + Math.min(260, window.innerHeight * 0.32);
      for (const sec of navTargets) {
        if (sec.offsetTop <= mark) activeId = sec.id;
      }
      navLinks.forEach(a => {
        const isOn = a.getAttribute("href") === "#" + activeId;
        if (isOn) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }
  };
  window.addEventListener("scroll", syncFloatNav, { passive: true });
  window.addEventListener("resize", syncFloatNav, { passive: true });
  syncFloatNav();

  // One-shot hero compare intro sweep (cancels on first user gesture)
  if (cmpStage && !reduced.matches && "IntersectionObserver" in window) {
    let sweepRaf = 0, swept = false, userTouched = false;
    const cancelSweep = () => { userTouched = true; if (sweepRaf) { cancelAnimationFrame(sweepRaf); sweepRaf = 0; } };
    cmpStage.addEventListener("pointerdown", cancelSweep, { once: true });
    cmpKnob?.addEventListener("keydown", cancelSweep, { once: true });
    const sweepObs = new IntersectionObserver(entries => {
      if (swept || userTouched || !entries.some(e => e.isIntersecting)) return;
      swept = true;
      sweepObs.disconnect();
      const t0 = performance.now(), dur = 1350;
      const ease = p => 0.5 - 0.5 * Math.cos(Math.PI * p);
      const step = now => {
        if (userTouched || reduced.matches) return;
        const p = Math.min(1, (now - t0) / dur);
        const pct = p < 0.33 ? 50 - 15 * ease(p / 0.33)
          : p < 0.68 ? 35 + 28 * ease((p - 0.33) / 0.35)
          : 63 - 13 * ease((p - 0.68) / 0.32);
        setSplit(pct);
        if (p < 1) sweepRaf = requestAnimationFrame(step);
        else sweepRaf = 0;
      };
      sweepRaf = requestAnimationFrame(step);
    }, { threshold: 0.45 });
    sweepObs.observe(cmpStage);
  }

  // Pointer-tracking prismatic spotlight & gentle 3D tilt (fine pointers only)
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const spotCards = document.querySelectorAll(".bento-card,.mini-card,.cmp-card,.ui-shot,.gif-card,.term-card,.theme-player,.showcase");
    spotCards.forEach(card => {
      const tiltOk = !reduced.matches && card.matches(".bento-card,.mini-card,.gif-card,.term-card");
      let raf = 0, lastE = null;
      card.addEventListener("pointermove", e => {
        lastE = e;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          if (!lastE) return;
          const r = card.getBoundingClientRect();
          if (!r.width || !r.height) return;
          const lx = lastE.clientX - r.left, ly = lastE.clientY - r.top;
          card.style.setProperty("--mx", Math.round(lx) + "px");
          card.style.setProperty("--my", Math.round(ly) + "px");
          card.style.setProperty("--spot", "1");
          if (tiltOk) {
            const nx = (lx / r.width) - 0.5, ny = (ly / r.height) - 0.5;
            card.style.setProperty("--ry", (nx * 4.2).toFixed(2) + "deg");
            card.style.setProperty("--rx", (-ny * 4.2).toFixed(2) + "deg");
          }
        });
      }, { passive: true });
      card.addEventListener("pointerleave", () => {
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        card.style.setProperty("--spot", "0");
        if (tiltOk) {
          card.style.setProperty("--rx", "0deg");
          card.style.setProperty("--ry", "0deg");
        }
      }, { passive: true });
    });
  }

  // Interactive Hero Optical Prism Ribbon & Stardust Canvas
  const heroCv = document.getElementById("hero-prism-canvas");
  const heroWrap = document.querySelector(".hero-wrap");
  if (heroCv && heroWrap) {
    const ctx = heroCv.getContext("2d");
    const dust = Array.from({ length: 32 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      r: 0.9 + (i % 4) * 0.55,
      s: 0.008 + (i % 5) * 0.004,
      p: i * 0.618 * Math.PI * 2,
      hue: [212, 198, 258, 326][i % 4],
    }));
    let ptrX = 0.5, ptrY = 0.35, inView = true, raf = 0, frames = 0, cw = 0, ch = 0;
    const resize = () => {
      const r = heroWrap.getBoundingClientRect();
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      cw = Math.max(320, Math.round(r.width));
      ch = Math.max(260, Math.round(r.height));
      heroCv.width = Math.round(cw * dpr);
      heroCv.height = Math.round(ch * dpr);
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = now => {
      raf = 0;
      if (!ctx || !inView || document.hidden) return;
      const t = now * 0.00045;
      ctx.clearRect(0, 0, cw, ch);
      ctx.globalCompositeOperation = "lighter";
      const ribbons = [
        [214, 0.085, 0.28, 0.14, 0.9],
        [195, 0.075, 0.52, 0.16, 1.25],
        [262, 0.07, 0.72, 0.13, 0.75],
      ];
      for (let i = 0; i < ribbons.length; i++) {
        const [hue, alpha, baseY, amp, freq] = ribbons[i];
        const pxShift = (ptrX - 0.5) * 64 * (i % 2 === 0 ? 1 : -0.7);
        const pyShift = (ptrY - 0.35) * 34;
        const grad = ctx.createLinearGradient(0, 0, cw, ch * 0.75);
        grad.addColorStop(0, `hsla(${hue}, 88%, 68%, 0)`);
        grad.addColorStop(0.35, `hsla(${hue}, 92%, 70%, ${alpha})`);
        grad.addColorStop(0.68, `hsla(${(hue + 28) % 360}, 86%, 72%, ${alpha * 0.85})`);
        grad.addColorStop(1, `hsla(${hue}, 88%, 68%, 0)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(46, ch * 0.11);
        ctx.lineCap = "round";
        ctx.beginPath();
        for (let x = -80; x <= cw + 80; x += 48) {
          const u = x / cw;
          const y = ch * baseY + pyShift + Math.sin(u * Math.PI * 2 * freq + t * (1 + i * 0.25) + i) * ch * amp + Math.cos(u * 3 - t) * 18;
          if (x === -80) ctx.moveTo(x + pxShift, y);
          else ctx.lineTo(x + pxShift, y);
        }
        ctx.stroke();
      }
      for (const d of dust) {
        const x = ((d.x + Math.sin(t * 1.1 + d.p) * 0.025 + (ptrX - 0.5) * 0.03 + 1) % 1) * cw;
        const y = ((d.y - t * d.s + 10) % 1) * ch;
        const a = 0.22 + 0.3 * (0.5 + 0.5 * Math.sin(t * 3 + d.p));
        ctx.fillStyle = `hsla(${d.hue}, 90%, 82%, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      heroCv.dataset.frames = String(++frames);
      if (!reduced.matches) raf = requestAnimationFrame(draw);
    };
    resize();
    heroWrap.addEventListener("pointermove", e => {
      const r = heroWrap.getBoundingClientRect();
      if (!r.width || !r.height) return;
      ptrX = (e.clientX - r.left) / r.width;
      ptrY = (e.clientY - r.top) / r.height;
    }, { passive: true });
    window.addEventListener("resize", () => { resize(); if (!raf && inView) raf = requestAnimationFrame(draw); }, { passive: true });
    document.addEventListener("visibilitychange", () => { if (!document.hidden && inView && !raf && !reduced.matches) raf = requestAnimationFrame(draw); });
    if ("IntersectionObserver" in window) {
      const ho = new IntersectionObserver(entries => {
        inView = entries.some(e => e.isIntersecting);
        if (inView && !raf && !reduced.matches) raf = requestAnimationFrame(draw);
        else if (!inView && raf) { cancelAnimationFrame(raf); raf = 0; }
      }, { threshold: 0.02 });
      ho.observe(heroWrap);
    }
    raf = requestAnimationFrame(draw);
  }

  // Copy buttons for terminal cards
  const fallbackCopy = (text) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch {}
    ta.remove();
    return ok;
  };
  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;
      const text = target.dataset.raw || target.textContent.trim();
      const dict = I18N[lang];
      let copied = false;
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = fallbackCopy(text);
      }
      if (copied) {
        btn.classList.add("is-copied");
        btn.textContent = dict.copied;
        showToast(dict.toastCopied);
        setTimeout(() => {
          btn.classList.remove("is-copied");
          btn.textContent = dict.copy;
        }, 1800);
      } else {
        showToast(dict.copyFail);
      }
    });
  });

  // Silently keep the release badge pointed at the latest stable GitHub Release.
  (() => {
    const verEl = document.getElementById("site-release-ver");
    const relLink = document.getElementById("cta-release");
    if (!verEl && !relLink) return;
    fetch("https://api.github.com/repos/AlexLIAOPOLY/t3code-prism-ui/releases/latest", {
      headers: { Accept: "application/vnd.github+json" },
    }).then((r) => (r.ok ? r.json() : null)).then((rel) => {
      if (!rel || rel.draft || rel.prerelease) return;
      const tag = String(rel.tag_name || "").trim();
      if (!/^v\d+\.\d+\.\d+$/.test(tag)) return;
      if (verEl) verEl.textContent = tag;
      const url = String(rel.html_url || "");
      if (relLink && url.startsWith("https://github.com/AlexLIAOPOLY/t3code-prism-ui/releases/")) {
        relLink.href = url;
      }
    }).catch(() => {});
  })();

  initCompareCards();
  applyLang(lang);
})();
