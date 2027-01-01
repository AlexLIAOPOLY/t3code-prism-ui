(() => {
  const I18N = {
    zh: {
      navFeatures: "核心特性",
      navExtras: "扩展能力",
      navInstall: "快速安装",
      navDocs: "安装指南",
      eyebrow: "T3 Code 0.1.18 · 开源免费 · 零侵入增强层",
      heroLine1: "T3Code Prism UI",
      heroLine2: "现在，一目了然",
      heroSub: "类 Claude Desktop 的上下文分解条、多配额池同心环、实时输出吞吐与主题自适应新会话面板，辅以全套 Obsidian Prism 扩展。",
      ctaGithub: "查看 GitHub",
      ctaInstall: "快速安装",
      tabOverview: "总览",
      tabContext: "上下文与额度",
      tabSettings: "设置与主题",
      tabExtras: "扩展与舞台",
      modeDark: "深色",
      modeLight: "浅色",
      m1Val: "11 + 自动",
      m1Lbl: "内置界面语言",
      m2Val: "20 项全绿",
      m2Lbl: "自动化单元测试",
      m3Val: "0 侵入",
      m3Lbl: "默认全关 · 异常隔离",
      m4Val: "仅本机",
      m4Lbl: "无遥测 · 零正文上传",
      sec1Title: "能力不断拓展，工作由你掌控",
      sec1Sub: "只展示真正测得的数值，原生融入每一个深浅主题，不改写 React 状态，升级 T3 Code 依然稳如磐石。",
      b1Title: "实测上下文与多池额度环",
      b1Desc: "精准展示消息、工具、规则、技能与 MCP 占用分解，锁定原生上下文上限防止 512K / 1M 跳动；多配额池同心环实时更新，无数据留空，绝不估算或拿旧值冒充。",
      b2Title: "主题自适应新会话卡片与伙伴",
      b2Desc: "自动读取当前主题变量与装饰纹样（如雪帽、花环），桌面端、网页端与手机端都能完整显示用量统计卡片；输入框上方伙伴随流式输出实时互动，支持拖拽定位。",
      b3Title: "零废话吸顶设置与 11 种语言",
      b3Desc: "设置页移除冗余解释文字，顶部工具栏吸顶并随滚动自动高亮当前分类；切换开关零闪烁、不跳回顶部，主题商店点击浅色或深色预设立即同步全局。",
      b4Title: "全套 Obsidian Prism 扩展",
      b4Desc: "所有扩展默认关闭并单独异常隔离：极光背景光晕、Codex 工作流精简、推理强度记忆、右键菜单、上下快跳按钮、省电模式、终端字体、模型键盘与代码头吸顶。",
      e1Title: "3D 像素舞台 & 创意工坊",
      e1Desc: "本地导入 Wallpaper Engine 项目并解析常见场景纹理，支持鼠标视差；独立 3D 体素小岛可旋转、跟随深浅色与减少动态效果。",
      e2Title: "框选截图批注工作台",
      e2Desc: "按 Alt+S 或点击输入框旁按钮唤起，支持画笔、方框、箭头、文字、撤销，一键将批注 PNG 插入当前对话输入框。",
      e3Title: "流畅交互演示",
      e3Desc: "实录“设置 → Prism”吸顶滚动联动、实时搜索筛选与主题切换，切换任意选项页面静止不闪烁。",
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
      footerMid: "开源 · MIT + GPL-3.0 · 面向 T3 Code 的非官方社区增强层",
      footerRepo: "GitHub 仓库",
      footerGuide: "AI 安装指南",
    },
    en: {
      navFeatures: "Features",
      navExtras: "Extras",
      navInstall: "Install",
      navDocs: "Guide",
      eyebrow: "T3 Code 0.1.18 · Open Source · Zero-Intrusion Overlay",
      heroLine1: "T3Code Prism UI",
      heroLine2: "Every token, quota, and detail in sight",
      heroSub: "Claude Desktop–style context breakdown, multi-pool concentric quota rings, live throughput, theme-native new-chat dashboard, and full Obsidian Prism extensions — built cleanly for T3 Code.",
      ctaGithub: "View on GitHub",
      ctaInstall: "Quick Install",
      tabOverview: "Overview",
      tabContext: "Context & Quota",
      tabSettings: "Settings & Themes",
      tabExtras: "Extras & Stage",
      modeDark: "Dark",
      modeLight: "Light",
      m1Val: "11 + Auto",
      m1Lbl: "Built-in Languages",
      m2Val: "20 Passing",
      m2Lbl: "Automated Unit Tests",
      m3Val: "0 Intrusion",
      m3Lbl: "Off by Default · Isolated",
      m4Val: "Local-Only",
      m4Lbl: "No Telemetry · No Prompt Uploads",
      sec1Title: "More capability, fully in your hands",
      sec1Sub: "Measured numbers only, native to every dark and light theme, zero React state mutation, and safe across T3 Code upgrades.",
      b1Title: "Measured Context & Multi-Pool Quota Rings",
      b1Desc: "Breaks down messages, tools, rules, skills, and MCP usage with a locked native ceiling (no 512K ↔ 1M jumping). Real-time concentric rings never fabricate estimates or disguise stale values.",
      b2Title: "Theme-Native Stats Card & Companions",
      b2Desc: "Inherits live theme colors and ornaments (snow caps, garlands) automatically. Works across Desktop, web, and mobile viewports with animated desk companions above the composer.",
      b3Title: "Fluff-Free Sticky Settings & 11 Languages",
      b3Desc: "Redundant hints removed, toolbar pinned with live scroll-spy category tracking, zero DOM teardown flicker, and Theme Store presets that immediately switch global light or dark mode.",
      b4Title: "Full Obsidian Prism Parity",
      b4Desc: "All extras start disabled and crash-isolated: aurora orb, streamlined work timeline, effort memory, context menu, quick scroll buttons, battery saver, terminal font, model keyboard, and sticky code headers.",
      e1Title: "3D Pixel Stage & Workshop Scenes",
      e1Desc: "Import local Wallpaper Engine projects with parallax image layers and TEX support, plus a rotatable 3D voxel island synced with theme mode and reduced motion.",
      e2Title: "Screenshot Annotation Studio",
      e2Desc: "Press Alt+S or click the composer button to draw, box, arrow, label, undo, and insert the annotated PNG straight back into your chat input.",
      e3Title: "Smooth Live Walkthrough",
      e3Desc: "Real capture of Settings → Prism sticky scroll-spy, instant keyword filtering, and zero-flicker toggling without jumping back to the top.",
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
      footerMid: "Open source · MIT + GPL-3.0 · Unofficial community overlay for T3 Code",
      footerRepo: "GitHub Repository",
      footerGuide: "AI Install Guide",
    },
  };

  const SHOWCASE = {
    overview: {
      dark: "./assets/hero-dark.png",
      light: "./assets/hero-light.png",
      zhTitle: "新会话统计总览",
      enTitle: "New-Chat Stats Overview",
      zhCap: "桌面、网页与手机端自适应显示，实时继承当前主题配色与边框装饰。",
      enCap: "Adapts cleanly across Desktop, web, and mobile viewports with live theme colors and trim.",
      chipsZh: ["主题原生", "热力图", "桌宠伙伴"],
      chipsEn: ["Theme-Native", "Heatmap", "Companions"],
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
    settings: {
      dark: "./assets/settings-dark.png",
      light: "./assets/settings-light.png",
      zhTitle: "设置 → Prism（吸顶滚动联动）",
      enTitle: "Settings → Prism (Sticky Scroll-Spy)",
      zhCap: "零废话精简面板，分类栏吸顶跟随滚动自动切换，点选任意开关零闪烁不回顶。",
      enCap: "Fluff-free panel with sticky scroll-spy toolbar and zero-flicker in-place updates.",
      chipsZh: ["吸顶导航", "11 种语言", "主题商店"],
      chipsEn: ["Sticky Nav", "11 Languages", "Theme Store"],
    },
    extras: {
      dark: "./assets/extras-dark.png",
      light: "./assets/extras-light.png",
      zhTitle: "Obsidian Prism 扩展与舞台",
      enTitle: "Obsidian Prism Extras & Stage",
      zhCap: "默认全关、异常隔离：极光光晕、右键菜单、快跳按钮、代码头吸顶与 3D 像素舞台。",
      enCap: "Off by default and isolated: aurora orb, context menu, scroll buttons, sticky headers, and 3D stage.",
      chipsZh: ["极光光晕", "3D 像素舞台", "截图批注"],
      chipsEn: ["Aurora Orb", "3D Stage", "Annotate"],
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
  let toastTimer = 0;

  const showToast = (msg) => {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 1900);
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
    renderShowcase();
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
