(() => {
  const I18N = {
    zh: {
      navThemes: "主题", themeTitle: "同一个工作台，十一种 T3 主题",
      themePlay: "自动播放", themePause: "暂停播放",
      themeSub: "点一下缩略图就换装，点「自动播放」让它自己轮播。",
      navCompare: "前后对比",
      navFeatures: "功能亮点",
      navGallery: "界面实拍",
      navDemos: "动图演示",
      navInstall: "安装",
      navDocs: "安装指南",
      eyebrow: "T3 Code 0.1.18 · 一条命令装好 · 不满意就还原",
      heroLine1: "T3Code Prism UI",
      heroLine2: "好看，也心里有数",
      heroSub: "给 T3 Code 换上一身好看的皮，也把该看的数字摆到眼前：上下文用了多少、额度还剩多少、回复有多快，抬眼就知道。还顺手养了几只桌宠。",
      ctaGithub: "在 GitHub 查看",
      ctaRelease: "最新版本",
      ctaCompare: "拖动看看差别",
      ctaInstall: "立即安装",
      tabOverview: "概览",
      tabDock: "玻璃 Dock",
      tabSettings: "玻璃设置",
      tabContext: "上下文与额度",
      modeDark: "深色",
      modeLight: "浅色",
      attrPre: "视觉与动效灵感来自 ",
      attrMid: "，并基于 ",
      attrPost: " 构建。",
      kCmp: "01 · 前后对比",
      kThemes: "02 · 主题",
      kFeatures: "03 · 能干啥",
      kGallery: "04 · 界面实拍",
      kDemos: "05 · 动图演示",
      kInstall: "06 · 安装",
      m1: "套主题，随便换",
      m2: "项顺手的小细节",
      m3: "遥测，数据只留在本机",
      m4: "条命令，AI 助手帮你装好",
      metricsAria: "一眼看懂",
      cmpTitle: "拖动分割线，差别自己看",
      cmpSub: "左边是原版，右边是装好 Prism UI 的样子。按住中间的小圆钮左右拖；懒得拖就点一下，或者用方向键微调。",
      cmpTabHome: "整页：原版 / Prism",
      cmpTabTheme: "主题：深 / 浅",
      cmpTabChat: "对话：原版 / Prism",
      cmpTabSettings: "设置页：深 / 浅",
      cmpTabDock: "Dock：深 / 浅",
      cmpTabStudio: "主题商店",
      cmpTabExtras: "扩展面板",
      cmpTabUsage: "用量页：深 / 浅",
      cmpTabStage: "3D 舞台：深 / 浅",
      cmpHint: "按住拖动 · 点一下跳过去 · 方向键微调",
      cmpGridTitle: "还有这些地方可以比",
      cmpGridSub: "每张图都能单独拖，慢慢看，不着急。",
      sec1Title: "好看之外，这些都是天天用得上的",
      b1Title: "上下文和额度，抬眼就有数",
      b1Desc: "这一轮把上下文花在哪儿了、每个额度池还剩多少，都拆开摆在桌面上。数字只认模型自己报的，不瞎猜、不拼凑。",
      b2Title: "鼠标一靠近，输入框就发光",
      b2Desc: "光标挪到输入框边上，一圈棱镜光会跟着亮起来；回复正往外冒字时，一道流光顺着边框跑。纯装饰，但你会喜欢。",
      b3Title: "像毛玻璃一样的设置页",
      b3Desc: "一整条悬浮的磨砂玻璃工具栏：敲两个关键词就能找选项，滚动时自动高亮当前分类，切换选项不闪屏。",
      b4Title: "会跟着主题变脸的玻璃 Dock",
      b4Desc: "常用面板收在侧边一条玻璃 Dock 里，拖着就能调宽，还能钉住。按 Alt+Shift+P 叫出来，数字键 1–8 直接切分类。",
      e1Title: "截图批注：圈出来，直接发给 AI",
      e1Desc: "按 Alt+S 叫出批注工具，画笔、方框、箭头、文字、撤销都有。画完一键把图片贴回输入框，不用再截图、存文件、翻文件夹。",
      e2Title: "主题商店，点一下整机换装",
      e2Desc: "经典配色加上 Borealis 陶瓷系列，十几种预设随便挑。点一下浅色或深色，整页立刻跟着换，连雪帽和彩灯装饰都还在。",
      e3Title: "附加功能默认全关，坏了也不连累别人",
      e3Desc: "极光背景、光效强度、占位符样式、侧栏折叠、上下文保护、AI 增强与撤销……想用哪个开哪个，每一项单独兜底，不影响 T3 Code 本身。",
      galTitle: "随手截的整窗样子",
      galSub: "每一张都是真的界面，点开能放大看细节。",
      gifTitle: "动起来是什么样",
      gifSub: "六段真实录屏，没加速、没剪辑，点开还能放大看。",
      d1Title: "输入框的棱镜光 + 字符波纹",
      d1Desc: "光标靠近，输入框的棱镜边框跟着亮起来；点一下，字符像水波一样从指尖散开。",
      d2Title: "毛玻璃设置页：滑到哪，亮到哪",
      d2Desc: "工具栏跟着滚动自动高亮当前分类；敲几个字当场筛选，切换选项不闪屏。",
      d3Title: "按 Alt+M，换模型像敲键盘",
      d3Desc: "弹出一面扁平或 3D 键帽的模型面板，点一下直接换模型，走的是 T3 原生选择器。",
      d4Title: "会跟着主题变色的动态壁纸",
      d4Desc: "黑曜焦散和液态云母两套光影背景，配色跟着当前主题走。按 Alt+Shift+V 进入纯享模式，只留画面。",
      d5Title: "上下文花在哪儿，点开看明细",
      d5Desc: "每一类占了多少，点开就地展开看明细和精确数字；上限锁死不乱跳。",
      d6Title: "能玩的像素小酒馆",
      d6Desc: "用 WebGL2 做的八方旅人风立体酒馆：火焰会跳、五个角色各忙各的、雪帽跟着主题变。还能导入 Wallpaper Engine 的场景。",
      devTitle: "安装就两条路，挑顺手的",
      devSub: "把说明丢给 AI 助手，或者自己敲命令。不管哪种，动手前都会先备份原版 T3 Code，一条命令就能还原。",
      term1Title: "丢给 AI 助手，让它帮你装（推荐）",
      term2Title: "或者自己敲命令",
      copy: "复制",
      copied: "已复制",
      copyFail: "复制失败，请手动选中",
      toastCopied: "已复制到剪贴板",
      term1Foot: "把上面这段发给 Codex、Claude Code、Cursor 或 Antigravity，它会自己读说明、装好，再检查一遍。",
      term1Link: "看完整版 AI 安装说明 →",
      term2Foot: "需要 Node.js 18+ 和 Python 3.9+，macOS、Linux、Windows 都能用。",
      term2Link: "源码与还原方法 →",
      botTitle: "开源，欢迎一起把它做得更好",
      botSub: "项目以 GPL-3.0-only 协议开源，和 Obsidian Prism 保持一致。发现 Bug、做了新主题、想加功能，都欢迎提 Issue 和 PR。用着顺手的话，点个 Star 或转给朋友，就是最大的支持。",
      botDocs: "安装文档",
      botIssues: "问题反馈",
      botLicense: "开源协议",
      backTop: "回到顶部",
      backTopShort: "顶部",
      lightboxPrev: "上一张",
      lightboxNext: "下一张",
      lightboxClose: "关闭预览",
      footerMid: "开源 · GPL-3.0-only · 视觉与动效移植自 RMvdesi/obsidian-prism",
      footerRepo: "GitHub 仓库",
      footerGuide: "AI 安装指南",
      metaTitle: "T3Code Prism UI — 好看，也心里有数 | T3 Code 界面美化与用量面板",
      metaDescription: "开源的 T3 Code 界面增强层：上下文用了多少、额度还剩多少、回复有多快，抬眼就能看清。还有液态玻璃设置页、会随光标亮起的输入框、11 套主题和一群桌宠。把安装说明丢给 AI 助手，一条命令就能装好，支持 macOS / Linux / Windows。",
      ogImageAlt: "T3Code Prism UI 分享图：好看，也心里有数 — 上下文、多池额度、液态玻璃与桌宠伙伴",
      shareLabel: "分享给朋友",
      shareAria: "分享 T3Code Prism UI",
      shareX: "X",
      shareWeibo: "微博",
      shareReddit: "Reddit",
      shareTelegram: "Telegram",
      shareCopy: "复制链接",
      shareCopied: "链接已复制，快分享给朋友吧",
      shareText: "T3Code Prism UI — 让 T3 Code 好看，也心里有数：上下文和额度一眼看清，还有液态玻璃、棱镜光影和桌宠。一条命令让 AI 助手帮你装。",
    },
    en: {
      navThemes: "Themes", themeTitle: "One workspace, eleven T3 themes",
      themePlay: "Auto-play", themePause: "Pause",
      themeSub: "Pick a thumbnail to switch, or hit Auto-play and let it cycle.",
      navCompare: "Compare",
      navFeatures: "Features",
      navGallery: "Screenshots",
      navDemos: "Motion",
      navInstall: "Install",
      navDocs: "Guide",
      eyebrow: "T3 Code 0.1.18 · One command to install · One command to undo",
      heroLine1: "T3Code Prism UI",
      heroLine2: "Beautiful. And never in the dark.",
      heroSub: "Give T3 Code a nicer face and put the numbers that matter in front of you: how much context is used, how much quota is left, how fast replies stream. Plus a few desk pets for good measure.",
      ctaGithub: "View on GitHub",
      ctaRelease: "Latest Release",
      ctaCompare: "Drag to see the difference",
      ctaInstall: "Install Now",
      tabOverview: "Overview",
      tabDock: "Glass Dock",
      tabSettings: "Glass Settings",
      tabContext: "Context & Quota",
      modeDark: "Dark",
      modeLight: "Light",
      attrPre: "Visuals and motion inspired by ",
      attrMid: ", built on top of ",
      attrPost: ".",
      kCmp: "01 · Before & After",
      kThemes: "02 · Themes",
      kFeatures: "03 · What you get",
      kGallery: "04 · Screenshots",
      kDemos: "05 · Motion",
      kInstall: "06 · Install",
      m1: "themes to pick from",
      m2: "handy little details",
      m3: "telemetry — data stays on your machine",
      m4: "command — an AI assistant installs it for you",
      metricsAria: "At a glance",
      cmpTitle: "Drag the divider. See it for yourself.",
      cmpSub: "Stock T3 on the left, Prism UI on the right. Grab the little knob and drag — or just click, or nudge with the arrow keys.",
      cmpTabHome: "Home: Stock/Prism",
      cmpTabTheme: "Theme: Dark/Light",
      cmpTabChat: "Chat: Stock/Prism",
      cmpTabSettings: "Settings: Dark/Light",
      cmpTabDock: "Dock: Dark/Light",
      cmpTabStudio: "Theme Store",
      cmpTabExtras: "Extras",
      cmpTabUsage: "Usage: Dark/Light",
      cmpTabStage: "Stage: Dark/Light",
      cmpHint: "Drag · Click to jump · Arrow keys to nudge",
      cmpGridTitle: "More places to compare",
      cmpGridSub: "Every card has its own divider — drag one and take your time.",
      sec1Title: "Beyond looks, the stuff you actually use every day",
      b1Title: "Context and quota, right where you look",
      b1Desc: "See where this conversation's context went and how much is left in every quota pool, laid out on the desk. The numbers come straight from the model — no guessing, no estimating.",
      b2Title: "Move your cursor closer and the composer glows",
      b2Desc: "Bring the pointer near the input box and a rim of prism light lights up; while a reply streams, a highlight runs along its edge. Pure decoration — the kind you will like.",
      b3Title: "Settings that feel like frosted glass",
      b3Desc: "One floating glass toolbar: type a keyword to find any option, scroll and the current category lights up, switch settings without a flicker.",
      b4Title: "A glass Dock that changes with your theme",
      b4Desc: "Your go-to panels live in one side Dock — drag to resize, pin it in place. Press Alt+Shift+P to open it, then 1–8 to jump between tabs.",
      e1Title: "Screenshot notes: circle it, send it straight to the AI",
      e1Desc: "Press Alt+S for pen, box, arrow, text and undo. When you are done, drop the PNG straight back into the composer — no saving files and hunting folders.",
      e2Title: "Theme store: one click and the whole app changes",
      e2Desc: "Classic palettes plus the Borealis ceramic set — a dozen presets to pick from. Tap a light or dark one and the whole app follows, snow caps and garlands included.",
      e3Title: "Extras are off by default and never break each other",
      e3Desc: "Aurora backdrop, light intensity, placeholder styles, sidebar folding, context guard, AI presets and undo — turn on only what you want. Every piece is isolated, so T3 Code itself stays untouched.",
      galTitle: "Real screenshots, straight from the app",
      galSub: "Every shot is the real interface. Click one to zoom in.",
      gifTitle: "Here is how it moves",
      gifSub: "Six real screen recordings — not sped up, not cut. Click one to enlarge.",
      d1Title: "Prism light on the composer + glyph ripple",
      d1Desc: "Move the pointer close and the composer's prism rim lights up; click and glyphs ripple outward from your fingertip.",
      d2Title: "Frosted settings: wherever you scroll, it glows",
      d2Desc: "The toolbar highlights the current category as you scroll, filters as you type, and switches without a flicker.",
      d3Title: "Alt+M switches models like typing on a keyboard",
      d3Desc: "A flat or 3D keycap grid pops up; pick one and the model changes through T3's native picker.",
      d4Title: "Live wallpapers that follow your theme",
      d4Desc: "Obsidian Caustics and Liquid Mica backgrounds shift color with your current theme. Press Alt+Shift+V to hide the UI and just watch.",
      d5Title: "See where your context went",
      d5Desc: "Expand any category in place for details and exact numbers; the ceiling stays locked and never jitters.",
      d6Title: "A pixel tavern you can play with",
      d6Desc: "A WebGL2 Octopath-style diorama: leaping flames, five characters minding their own business, snow caps that follow the theme. You can even import Wallpaper Engine scenes.",
      devTitle: "Two ways to install — pick whichever is easier",
      devSub: "Hand the notes to an AI assistant, or run the commands yourself. Either way, your original T3 Code app is backed up first and one command brings it back.",
      term1Title: "Give it to an AI assistant (recommended)",
      term2Title: "Or run the commands yourself",
      copy: "Copy",
      copied: "Copied",
      copyFail: "Couldn't copy — select it manually",
      toastCopied: "Copied to clipboard",
      term1Foot: "Paste the prompt above into Codex, Claude Code, Cursor or Antigravity — it reads the guide, installs everything, then checks its work.",
      term1Link: "Read the full AI install guide →",
      term2Foot: "Needs Node.js 18+ and Python 3.9+; works on macOS, Linux and Windows.",
      term2Link: "Source & rollback →",
      botTitle: "Open source — come make it even better",
      botSub: "Released under GPL-3.0-only, same as Obsidian Prism. Found a bug, made a theme, or want a feature? Issues and pull requests are welcome. If it makes your T3 Code better, a Star or a share goes a long way.",
      botDocs: "Install Docs",
      botIssues: "Feedback",
      botLicense: "License",
      backTop: "Back to top",
      backTopShort: "Top",
      lightboxPrev: "Previous image",
      lightboxNext: "Next image",
      lightboxClose: "Close preview",
      footerMid: "Open source · GPL-3.0-only · Visuals and motion ported from RMvdesi/obsidian-prism",
      footerRepo: "GitHub Repository",
      footerGuide: "AI Install Guide",
      metaTitle: "T3Code Prism UI — Beautiful, and never in the dark | T3 Code UI makeover & usage HUD",
      metaDescription: "An open-source UI layer for T3 Code: see how much context is used, how much quota is left and how fast replies stream — at a glance. Plus frosted-glass settings, a composer rim that lights up near your cursor, 11 themes and a few desk pets. Hand the notes to an AI assistant and one command does the rest. macOS / Linux / Windows.",
      ogImageAlt: "T3Code Prism UI — context meter, multi-pool quota rings, Liquid Glass and desk companions",
      shareLabel: "Share",
      shareAria: "Share T3Code Prism UI",
      shareX: "X",
      shareWeibo: "Weibo",
      shareReddit: "Reddit",
      shareTelegram: "Telegram",
      shareCopy: "Copy link",
      shareCopied: "Link copied — go share it",
      shareText: "T3Code Prism UI — makes T3 Code beautiful and never keeps you in the dark: context and quota at a glance, plus frosted glass, prism light and desk pets. One prompt lets an AI assistant install it.",
    },
  };

  const GALLERY_CAPS = {
    zh: {
      g1Cap: ["深色对话 + 右侧玻璃 Dock", " · 输入框的棱镜光、字符波纹、Prism 消息气泡都在这里"],
      g2Cap: ["浅色对话 + 右侧玻璃 Dock", " · 雪帽装饰和圆体中文字体跟着主题换"],
      g3Cap: ["毛玻璃设置页 · 深色", " · 悬浮玻璃栏、紧凑分组、滑到哪亮到哪"],
      g4Cap: ["毛玻璃设置页 · 浅色", " · 敲一个字就筛选，切换选项不闪屏"],
      g5Cap: ["多池额度用量页 · 深色", " · 按账号分组，带重置倒计时和“建议用哪个”"],
      g6Cap: ["多池额度用量页 · 浅色", " · 每日额度和积分池的实时圆环，窄屏也能摆得下"],
      g7Cap: ["桌宠羁绊与图鉴", " · 4 只伙伴的等级经验条，18 项互动小图鉴"],
      g8Cap: ["分享卡片工坊 · 2× 高清", " · 深色、瓷白两套样式，一键导出 PNG 或 Markdown"],
    },
    en: {
      g1Cap: ["Dark chat + glass Dock on the right", " · composer rim light, glyph ripple and Prism bubbles all in one shot"],
      g2Cap: ["Light chat + glass Dock on the right", " · snow caps and rounded CJK type follow the theme"],
      g3Cap: ["Frosted settings · Dark", " · floating glass bar, tidy groups, the current category lights up as you scroll"],
      g4Cap: ["Frosted settings · Light", " · type a word to filter, switch options without a flicker"],
      g5Cap: ["Multi-pool usage · Dark", " · grouped by account, with reset timers and a suggested pick"],
      g6Cap: ["Multi-pool usage · Light", " · live rings for daily and credit pools, fits narrow screens too"],
      g7Cap: ["Companion bonds & codex", " · level bars for 4 companions and 18 little interactions to collect"],
      g8Cap: ["Share Card Studio · 2× HiDPI", " · dark and porcelain styles, export to PNG or Markdown in one click"],
    },
  };

  const SHOWCASE = {
    overview: {
      dark: "./assets/hero-dark.webp",
      light: "./assets/hero-light.webp",
      zhTitle: "新会话的统计概览",
      enTitle: "New-Chat Stats Overview",
      zhCap: "在桌面、网页和手机上都能自己适配；配色、雪帽纹样和桌宠都跟着当前主题走。",
      enCap: "Fits desktop, web and mobile widths on its own — colors, snow caps and desk pets all follow the current theme.",
      chipsZh: ["跟着主题走", "热力图", "多池额度"],
      chipsEn: ["Theme-native", "Heatmap", "Multi-pool quota"],
    },
    dock: {
      dark: "./assets/full-dock-dark.png",
      light: "./assets/full-dock-light.png",
      zhTitle: "玻璃 Dock 与输入框的棱镜光",
      enTitle: "Glass Dock & composer rim light",
      zhCap: "右边这条毛玻璃 Dock 带着雪帽装饰，拖着能改宽度、图钉钉住、8 个分类随便切；画布上的棱镜边框和字符波纹也一起出现。",
      enCap: "The frosted Dock on the right inherits snow caps, resizes by drag, pins in place and switches across 8 tabs — with the Canvas rim and glyph ripple in the same frame.",
      chipsZh: ["Alt+Shift+P", "字符波纹", "棱镜边框"],
      chipsEn: ["Alt+Shift+P", "Glyph ripple", "Prism rim"],
    },
    settings: {
      dark: "./assets/full-settings-dark.png",
      light: "./assets/full-settings-light.png",
      zhTitle: "毛玻璃设置页",
      enTitle: "Frosted glass settings",
      zhCap: "一条悬浮的玻璃工具栏，带紧凑搜索框和 × 清除；滚到哪自动高亮哪，切换选项不闪屏。",
      enCap: "One floating glass bar with a compact search field and × clear, scroll-aware categories and flicker-free switches.",
      chipsZh: ["毛玻璃", "11 种语言", "不闪屏"],
      chipsEn: ["Frosted glass", "11 languages", "Zero flicker"],
    },
    context: {
      dark: "./assets/context-dark.png",
      light: "./assets/context-light.png",
      zhTitle: "上下文与多池额度",
      enTitle: "Context & multi-pool quota",
      zhCap: "按分类告诉你上下文花在哪儿了、回复有多快、每个额度池还剩多少；上限锁住，数字不跳。",
      enCap: "Shows where your context went, how fast replies stream and how much is left in each pool — with a locked ceiling that stays put.",
      chipsZh: ["锁定 512K", "多池同心环", "分类明细"],
      chipsEn: ["Locked ceiling", "Concentric rings", "Category detail"],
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
      zhTitle: "主页整窗对比",
      enTitle: "Home: Stock vs Prism",
      zhCap: "统计卡片、雪帽装饰、桌宠和清晰的棱镜边框，都像是原生就长在界面里。",
      enCap: "Stats cards, snow caps, desk companions and a crisp prism rim settle in like they were always part of the layout.",
    },
    theme: {
      before: "./assets/compare-theme-dark.png",
      after: "./assets/compare-theme-light.png",
      zhLeft: "深色主题",
      enLeft: "Dark Theme",
      zhRight: "浅色主题",
      enRight: "Light Theme",
      zhTitle: "深色与浅色主题",
      enTitle: "Dark vs Light Theme",
      zhCap: "同一个工作台，切到浅色或深色之后，卡片底色、描边对比度和棱镜配色都会自己跟着调整。",
      enCap: "The same workspace in both modes — card surfaces, border contrast and prism colors adapt on their own.",
    },
    chat: {
      before: "./assets/compare-chat-before.png",
      after: "./assets/compare-chat-after.png",
      zhLeft: "原生对话",
      enLeft: "Stock Chat",
      zhRight: "Prism 对话",
      enRight: "Prism Chat",
      zhTitle: "对话界面：原生与 Prism",
      enTitle: "Chat: Stock vs Prism",
      zhCap: "换上了 Prism 消息气泡、圆体中文字体、实时上下文和额度环，输入框外圈还多了一道棱镜光。",
      enCap: "Prism message bubbles, rounded CJK type, live context and quota rings, plus a rim of prism light around the composer.",
    },
    settings: {
      before: "./assets/full-settings-dark.png",
      after: "./assets/full-settings-light.png",
      zhLeft: "深色玻璃",
      enLeft: "Dark Glass",
      zhRight: "浅色玻璃",
      enRight: "Light Glass",
      zhTitle: "液态玻璃设置：深色与浅色",
      enTitle: "Liquid Glass Settings: Dark vs Light",
      zhCap: "深色、浅色两种模式下，毛玻璃的通透感、清晰的文字和单行搜索栏都在。",
      enCap: "Frosted depth, legible type and a single-row search bar hold up in both modes.",
    },
    dock: {
      before: "./assets/full-dock-dark.png",
      after: "./assets/full-dock-light.png",
      ratio: "16 / 10",
      zhLeft: "深色 Dock",
      enLeft: "Dark Dock",
      zhRight: "浅色 Dock",
      enRight: "Light Dock",
      zhTitle: "整窗对话与玻璃 Dock：深色与浅色",
      enTitle: "Full Chat & Liquid Glass Dock: Dark vs Light",
      zhCap: "右侧 Dock、棱镜边框、字符波纹和 Prism 气泡，一起切换深浅配色和雪帽装饰。",
      enCap: "The side Dock, prism rim, glyph ripple and Prism bubbles all switch polarity and snow caps together.",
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
      zhCap: "16 张经典和 Borealis 陶瓷配色卡片，点一下浅色或深色预设，整个界面立刻跟着换；面板和文字都实时读主题变量。",
      enCap: "Sixteen classic and Borealis ceramic cards — tap a light or dark preset and the whole app follows at once, while panels and type read live theme tokens.",
    },
    extras: {
      before: "./assets/extras-dark.png",
      after: "./assets/extras-light.png",
      ratio: "1437 / 1077",
      zhLeft: "深色扩展面板",
      enLeft: "Dark Extras",
      zhRight: "浅色扩展面板",
      enRight: "Light Extras",
      zhTitle: "Prism 扩展设置",
      enTitle: "Prism Extras Panel",
      zhCap: "思维链翻译、模型键盘、Dock、上下文守卫、AI 增强……所有开关默认关闭、彼此隔离，深浅主题下都保持原生质感。",
      enCap: "Thought translation, model keyboard, Dock, context guard and AI presets — all off by default, kept apart from each other, in both themes.",
    },
    usage: {
      before: "./assets/usage-dark.png",
      after: "./assets/usage-light.png",
      ratio: "64 / 43",
      zhLeft: "深色用量页",
      enLeft: "Dark Usage Page",
      zhRight: "浅色用量页",
      enRight: "Light Usage Page",
      zhTitle: "多配额池用量页：深色与浅色",
      enTitle: "Multi-Pool Usage Page: Dark vs Light",
      zhCap: "按账号分组，实时显示 Codex、Antigravity、Kiro 和自定义积分池的额度、重置倒计时，以及建议优先用哪个。",
      enCap: "Grouped by account, with live quotas, reset timers and a suggested pick for Codex, Antigravity, Kiro and custom credit pools.",
    },
    stage: {
      before: "./assets/pixel-stage-dark.png",
      after: "./assets/pixel-stage-light.png",
      ratio: "1020 / 691",
      zhLeft: "深色舞台",
      enLeft: "Dark Stage",
      zhRight: "浅色舞台",
      enRight: "Light Stage",
      zhTitle: "HD-2D 星辰酒馆舞台",
      enTitle: "HD-2D Star Tavern Stage",
      zhCap: "一张会动的八方旅人风立体酒馆，雪帽纹样融进画面里；明暗跟着主题变，窗口切到后台就自动停下来歇着。",
      enCap: "A living Octopath-style diorama with snow-cap trim, theme-aware lighting — and it pauses on its own when the window goes to the background.",
    },
  };

  const COMPARE_CARDS = ["dock", "studio", "extras", "usage", "stage", "theme"];

  let lang = (() => {
    try {
      const q = new URLSearchParams(location.search).get("lang");
      if (q) {
        const ql = q.toLowerCase();
        if (ql === "en" || ql.startsWith("en-")) return "en";
        if (ql === "zh" || ql.startsWith("zh")) return "zh";
      }
    } catch {}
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

  const syncSiteMeta = () => {
    const dict = I18N[lang];
    const isEn = lang === "en";
    const base = "https://alexliaopoly.github.io/t3code-prism-ui/";
    const canonical = isEn ? base + "?lang=en" : base;
    const ogImage = base + "assets/" + (isEn ? "og-cover-en.jpg" : "og-cover.jpg");
    document.title = dict.metaTitle;
    const setMeta = (sel, val) => {
      const el = document.querySelector(sel);
      if (el && val !== undefined) el.setAttribute("content", val);
    };
    setMeta('meta[name="description"]', dict.metaDescription);
    setMeta('meta[property="og:title"]', dict.metaTitle);
    setMeta('meta[property="og:description"]', dict.metaDescription);
    setMeta('meta[property="og:url"]', canonical);
    setMeta('meta[property="og:image"]', ogImage);
    setMeta('meta[name="twitter:image"]', ogImage);
    setMeta('meta[property="og:locale"]', isEn ? "en_US" : "zh_CN");
    setMeta('meta[property="og:locale:alternate"]', isEn ? "zh_CN" : "en_US");
    setMeta('meta[property="og:image:alt"]', dict.ogImageAlt);
    setMeta('meta[name="twitter:title"]', dict.metaTitle);
    setMeta('meta[name="twitter:description"]', dict.metaDescription);
    setMeta('meta[name="twitter:image:alt"]', dict.ogImageAlt);
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) canonicalLink.setAttribute("href", canonical);
  };

  const applyLang = (next, opts = {}) => {
    lang = next === "en" ? "en" : "zh";
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    try { localStorage.setItem("prism-site-lang", lang); } catch {}
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const k = el.dataset.i18nAria;
      if (dict[k] !== undefined) el.setAttribute("aria-label", dict[k]);
    });
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.langBtn === lang));
    });
    document.querySelectorAll("[data-theme-step]").forEach(b => {
      b.setAttribute("aria-label",Number(b.dataset.themeStep)>0 ? (lang==="zh"?"下一个主题":"Next theme") : (lang==="zh"?"上一个主题":"Previous theme"));
    });
    document.querySelectorAll(".cmp-knob").forEach(k=>k.setAttribute("aria-label",lang==="zh"?"对比分割线":"Comparison divider"));
    syncSiteMeta();
    if (opts.syncUrl) {
      try {
        const u = new URL(location.href);
        if (lang === "en") u.searchParams.set("lang", "en"); else u.searchParams.delete("lang");
        history.replaceState(null, "", u.pathname + u.search + u.hash);
      } catch {}
    }
    syncThemePlayLabel();
    renderGalleryCaps();
    renderShowcase();
    renderCompare();
    renderCompareCards();
  };

  // Language switcher buttons
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.langBtn, { syncUrl: true }));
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

  // Click-to-zoom lightbox with prev/next browsing
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const lightboxCount = document.getElementById("lightbox-count");
  const lightboxCap = document.getElementById("lightbox-cap");
  const zoomItems = [...document.querySelectorAll("[data-zoom]")].map((el) => {
    const img = el.querySelector("img");
    return { src: el.dataset.zoom, alt: img?.alt || "", cap: (el.querySelector("figcaption")?.textContent || "").trim() };
  });
  let lightboxIndex = -1;
  const renderLightbox = () => {
    const item = zoomItems[lightboxIndex];
    if (!item || !lightboxImg) return;
    const swap = () => {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
      if (lightboxCap) lightboxCap.textContent = item.cap;
      if (lightboxCount) lightboxCount.textContent = zoomItems.length > 1 ? `${lightboxIndex + 1} / ${zoomItems.length}` : "";
    };
    if (lightboxImg.getAttribute("src") === item.src) {
      swap();
    } else {
      const loader = new Image();
      loader.onload = swap;
      loader.onerror = swap;
      loader.src = item.src;
    }
  };
  const stepLightbox = (delta) => {
    if (!zoomItems.length) return;
    lightboxIndex = (lightboxIndex + delta + zoomItems.length) % zoomItems.length;
    renderLightbox();
  };
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (lightboxImg) lightboxImg.removeAttribute("src");
    lightboxIndex = -1;
  };
  const openLightbox = (src, alt, index) => {
    if (!lightbox || !lightboxImg || !src) return;
    lightboxIndex = Number.isInteger(index) ? index : zoomItems.findIndex((z) => z.src === src);
    if (lightboxIndex < 0) {
      zoomItems.push({ src, alt: alt || "", cap: "" });
      lightboxIndex = zoomItems.length - 1;
    }
    renderLightbox();
    lightbox.hidden = false;
  };
  document.querySelectorAll("[data-zoom]").forEach((el, index) => {
    const trigger = () => {
      const img = el.querySelector("img");
      openLightbox(el.dataset.zoom, img?.alt || "", index);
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
  lightboxPrev?.addEventListener("click", (e) => { e.stopPropagation(); stepLightbox(-1); });
  lightboxNext?.addEventListener("click", (e) => { e.stopPropagation(); stepLightbox(1); });
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") { e.preventDefault(); stepLightbox(-1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); stepLightbox(1); }
  });

  // Floating capsule navbar, reading progress & active section indicator
  const floatNav = document.getElementById("float-nav");
  const readProgress = document.getElementById("read-progress");
  const navLinks = [...document.querySelectorAll(".float-nav-links a[href^='#']")];
  const navTargets = navLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const syncFloatNav = () => {
    const y = window.scrollY;
    if (floatNav) floatNav.classList.toggle("is-visible", y > 360);
    if (readProgress) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, y / max));
      readProgress.style.transform = `scaleX(${p.toFixed(4)})`;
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

  // Back-to-top button
  const backTop = document.getElementById("back-top");
  if (backTop) {
    const syncBackTop = () => backTop.classList.toggle("is-visible", window.scrollY > 900);
    window.addEventListener("scroll", syncBackTop, { passive: true });
    syncBackTop();
    backTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduced.matches ? "instant" : "smooth" });
    });
  }

  // Count-up numbers in the hero metrics strip
  const countUp = (el) => {
    const target = Number(el.dataset.count || 0);
    const suffix = el.dataset.suffix || "";
    if (!Number.isFinite(target)) return;
    if (target <= 1 || reduced.matches) { el.textContent = target + suffix; return; }
    const t0 = performance.now(), dur = 900;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target + suffix;
    };
    requestAnimationFrame(tick);
  };
  const countEls = [...document.querySelectorAll("[data-count]")];
  if (countEls.length && "IntersectionObserver" in window && !reduced.matches) {
    const countObs = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        countObs.unobserve(target);
        countUp(target);
      });
    }, { threshold: 0.4 });
    countEls.forEach((el) => countObs.observe(el));
  }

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

  // Share buttons: language-aware links with UTM tags
  const shareLink = (channel) => {
    const params = new URLSearchParams();
    if (lang === "en") params.set("lang", "en");
    params.set("utm_source", channel);
    params.set("utm_medium", "social");
    params.set("utm_campaign", "site_share");
    return "https://alexliaopoly.github.io/t3code-prism-ui/?" + params.toString();
  };
  document.querySelectorAll("[data-share]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const kind = btn.dataset.share;
      const dict = I18N[lang] || I18N.zh;
      if (kind === "copy") {
        const link = shareLink("copy");
        let ok = false;
        try { await navigator.clipboard.writeText(link); ok = true; } catch { ok = fallbackCopy(link); }
        showToast(ok ? dict.shareCopied : dict.copyFail);
        return;
      }
      const url = shareLink(kind);
      const text = dict.shareText;
      let target = "";
      if (kind === "x") target = "https://x.com/intent/tweet?text=" + encodeURIComponent(text) + "&url=" + encodeURIComponent(url);
      else if (kind === "weibo") target = "https://service.weibo.com/share/share.php?url=" + encodeURIComponent(url) + "&title=" + encodeURIComponent(text);
      else if (kind === "reddit") target = "https://www.reddit.com/submit?url=" + encodeURIComponent(url) + "&title=" + encodeURIComponent(text);
      else if (kind === "telegram") target = "https://t.me/share/url?url=" + encodeURIComponent(url) + "&text=" + encodeURIComponent(text);
      if (target) window.open(target, "_blank", "noopener,noreferrer");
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
  applyLang(lang, { syncUrl: false });
})();
