(() => {
  const I18N = {
    zh: {
      navCompare: "对比演示",
      navFeatures: "核心特性",
      navGallery: "完整界面",
      navDemos: "动态演示",
      navInstall: "快速安装",
      navDocs: "安装指南",
      eyebrow: "T3 Code 0.1.18 · 24 个原版 Obsidian Prism 引擎 · 本地主题深度融合",
      heroLine1: "T3Code Prism UI",
      heroLine2: "现在，一目了然",
      heroSub: "类 Claude Desktop 的上下文分解条、多配额池同心环、Apple 液态玻璃设置栏与主题原生 Dock；主要光学特效、WebGL2 着色器、3D 星辰酒馆与桌宠羁绊均参考并直接移植自 Obsidian Prism（GPL-3.0），与本地 T3 主题无缝融合。",
      ctaGithub: "查看 GitHub",
      ctaCompare: "拖动对比效果",
      ctaInstall: "快速安装",
      tabOverview: "总览",
      tabDock: "液态玻璃 Dock",
      tabSettings: "液态玻璃设置",
      tabContext: "上下文与额度",
      modeDark: "深色",
      modeLight: "浅色",
      m1Val: "24 个原版引擎",
      m1Lbl: "直装 Obsidian Prism",
      m2Val: "23 项全绿",
      m2Lbl: "自动化单元测试",
      m3Val: "11 + 自动",
      m3Lbl: "内置界面语言",
      m4Val: "仅本机",
      m4Lbl: "无遥测 · 零正文上传",
      attrPre: "致谢与溯源：主要光学特效、WebGL2 着色器、3D 星辰酒馆、桌宠羁绊、分享卡片与动效交互均参考并直接移植自 ",
      attrMid: "，深度融合本地 T3 Code 主题（--app-theme-* 变量与雪帽纹样），并叠加构建于 ",
      attrPost: " 之上。",
      cmpTitle: "左右拖动，一眼看清差异",
      cmpSub: "完整窗口实拍、模型名称无打码。支持鼠标拖动、触控滑动、点击定位与方向键微调。",
      cmpTabHome: "原生 vs Prism 主页",
      cmpTabTheme: "深色 vs 浅色主题",
      cmpTabChat: "原生 vs Prism 对话",
      cmpTabSettings: "液态玻璃设置 深/浅",
      cmpHint: "拖动中线 · 点击跳转 · ← → 微调",
      sec1Title: "能力不断拓展，工作由你掌控",
      sec1Sub: "只展示真正测得的数值，原生融入每一个深浅主题，不改写 React 状态，弹窗不遮隐卡片与桌宠。",
      b1Title: "实测上下文与多池额度环",
      b1Desc: "精准展示消息、工具、规则、技能与 MCP 占用分解，锁定原生上下文上限防止 512K / 1M 跳动；多配额池同心环实时更新，无数据留空，绝不估算或拿旧值冒充。",
      b2Title: "Canvas 棱镜边框与 WebGL2 字符波纹",
      b2Desc: "直装 24 个原版 Obsidian Prism 引擎：高分屏 Canvas 虹彩棱镜边框与鼠标追光、OKLCH 本地主题光谱联动（--ag-wp-prism-0..3 / --ag-prism-* 弹窗融合）、WebGL2 矩阵字符波场，打开小弹窗绝不隐藏卡片与桌宠。",
      b3Title: "Apple 液态玻璃设置栏与零闪烁体验",
      b3Desc: "单行胶囊悬浮工具栏配毛玻璃折射、分类横滑与紧凑搜索；彻底修复淡化滑块闪烁，补齐 macOS 中文字体栈（圆体、宋体、楷体、SF Mono）与自定义字体输入。",
      b4Title: "主题原生液态玻璃 Dock 与全量对齐",
      b4Desc: "右侧 Prism Dock 继承当前主题色与雪帽纹样，支持拖拽改宽、图钉常驻、8 分类切换（数字键 1–8 / Alt+Shift+P）；完整移植 Obsidian Prism 气泡、极光、分享卡片与右键菜单。",
      e1Title: "框选截图批注工作台",
      e1Desc: "按 Alt+S 唤起，支持画笔、方框、箭头、文字、撤销，一键将批注 PNG 插入当前对话输入框。",
      e2Title: "主题商店与实时切换",
      e2Desc: "经典与 Borealis 陶瓷配色一应俱全，点击浅色或深色预设立即全局联动，保留雪帽与彩灯装饰。",
      e3Title: "全部默认关闭 · 异常隔离",
      e3Desc: "极光背景、强弱调节、占位符样式、侧栏折叠、上下文保护、AI 增强预设与撤销全部按模块隔离。",
      galTitle: "完整窗口 UI 实拍",
      galSub: "点击任意截图放大浏览完整细节，深浅双色主题全覆盖，模型名称完整保留。",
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
      botSub: "基于 MIT + GPL-3.0 协议开放源码，无遥测、无强制联网。欢迎提交 Issue、主题预设或功能 PR，一起把 T3 Code 打磨得更顺手。",
      botDocs: "安装文档",
      botIssues: "提交反馈",
      botLicense: "开源协议",
      footerMid: "开源 · MIT + GPL-3.0 · 主要视觉与动效移植自 RMvdesi/obsidian-prism",
      footerRepo: "GitHub 仓库",
      footerGuide: "AI 安装指南",
    },
    en: {
      navCompare: "Compare",
      navFeatures: "Features",
      navGallery: "Full UI",
      navDemos: "Motion",
      navInstall: "Install",
      navDocs: "Guide",
      eyebrow: "T3 Code 0.1.18 · 24 Vendored Obsidian Prism Engines · Native Theme Fusion",
      heroLine1: "T3Code Prism UI",
      heroLine2: "Every token, quota, and detail in sight",
      heroSub: "Claude Desktop–style context breakdown, multi-pool concentric quota rings, Apple Liquid Glass Settings & theme-native Dock — with core optics, WebGL2 shaders, 3D Star Tavern, and companion bond systems referenced and ported from Obsidian Prism (GPL-3.0), fused natively with local T3 themes.",
      ctaGithub: "View on GitHub",
      ctaCompare: "Drag to Compare",
      ctaInstall: "Quick Install",
      tabOverview: "Overview",
      tabDock: "Liquid Glass Dock",
      tabSettings: "Liquid Glass Settings",
      tabContext: "Context & Quota",
      modeDark: "Dark",
      modeLight: "Light",
      m1Val: "24 Real Engines",
      m1Lbl: "Vendored Obsidian Prism",
      m2Val: "23 Passing",
      m2Lbl: "Automated Unit Tests",
      m3Val: "11 + Auto",
      m3Lbl: "Built-in Languages",
      m4Val: "Local-Only",
      m4Lbl: "No Telemetry · No Prompt Uploads",
      attrPre: "Credits & Attribution: The core optical effects, WebGL2 shaders, 3D Star Tavern, companion bond/codex, share card studio, and motion physics are referenced from and directly ported from ",
      attrMid: ", fused natively with local T3 Code themes (--app-theme-* tokens & snow-cap trim), and layered onto ",
      attrPost: ".",
      cmpTitle: "Drag to compare every detail",
      cmpSub: "Full-window real captures with unblurred model names. Supports mouse drag, touch swipe, click-to-jump, and arrow keys.",
      cmpTabHome: "Stock vs Prism Home",
      cmpTabTheme: "Dark vs Light Theme",
      cmpTabChat: "Stock vs Prism Chat",
      cmpTabSettings: "Liquid Glass Settings",
      cmpHint: "Drag handle · Click anywhere · ← → keys",
      sec1Title: "More capability, fully in your hands",
      sec1Sub: "Measured numbers only, native to every dark and light theme, zero React state mutation, and popovers never hide your cards or pets.",
      b1Title: "Measured Context & Multi-Pool Quota Rings",
      b1Desc: "Breaks down messages, tools, rules, skills, and MCP usage with a locked native ceiling (no 512K ↔ 1M jumping). Real-time concentric rings never fabricate estimates or disguise stale values.",
      b2Title: "Canvas Prism Rim & WebGL2 Glyph Wave Ripple",
      b2Desc: "24 unmodified Obsidian Prism engines directly bundled: high-DPI Canvas iridescent rim, live OKLCH local T3 theme spectrum sync (--ag-wp-prism-0..3 & --ag-prism-* modal tokens), WebGL2 glyph wave field, and non-blocking popovers.",
      b3Title: "Apple Liquid Glass Settings & Zero Flicker",
      b3Desc: "Single-row floating frosted pill toolbar with scrollable categories and compact search. Fixes dimming-row flicker and adds macOS CJK font stacks (Maru Gothic, Songti, Kaiti, SF Mono) plus custom inputs.",
      b4Title: "Theme-Native Liquid Glass Dock & Full Parity",
      b4Desc: "The right-hand Prism Dock inherits active theme colors and snow-cap trim, with drag-resize, pin toggle, and 8 tabs (keys 1–8 / Alt+Shift+P). Full Obsidian Prism bubbles, aura, share card, and menus.",
      e1Title: "Screenshot Annotation Studio",
      e1Desc: "Press Alt+S to draw, box, arrow, label, undo, and insert the annotated PNG straight back into your chat input.",
      e2Title: "Theme Store & Instant Switching",
      e2Desc: "Classic and Borealis ceramic palettes switch global light or dark mode instantly while preserving snow caps and garland trim.",
      e3Title: "Off by Default · Fault Isolated",
      e3Desc: "Aurora ambience, placeholder styles, sidebar folding, context guard, AI enhance presets, and undo are all cleanly isolated.",
      galTitle: "Full-Window UI Captures",
      galSub: "Click any screenshot to zoom in — both dark and light themes with unblurred model names.",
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
      botSub: "Licensed under MIT + GPL-3.0 with zero telemetry or forced cloud connections. Issues, theme palettes, and pull requests are welcome.",
      botDocs: "Install Docs",
      botIssues: "Feedback",
      botLicense: "License",
      footerMid: "Open source · MIT + GPL-3.0 · Core visuals & motion ported from RMvdesi/obsidian-prism",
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
      chipsZh: ["主题原生", "热力图", "无打码模型"],
      chipsEn: ["Theme-Native", "Heatmap", "Unblurred Models"],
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
      chipsZh: ["锁定 512K", "零估算", "多池同心环"],
      chipsEn: ["Locked Ceiling", "Zero Guesses", "Dual Rings"],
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
  };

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
    renderGalleryCaps();
    renderShowcase();
    renderCompare();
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
    if (lightboxImg) lightboxImg.src = "";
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

  // Floating capsule navbar on scroll
  const floatNav = document.getElementById("float-nav");
  const syncFloatNav = () => {
    if (!floatNav) return;
    floatNav.classList.toggle("is-visible", window.scrollY > 360);
  };
  window.addEventListener("scroll", syncFloatNav, { passive: true });
  syncFloatNav();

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

  applyLang(lang);
})();
