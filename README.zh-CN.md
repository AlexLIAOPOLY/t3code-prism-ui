<p align="center">
  <img src="docs/assets/logo.svg" alt="t3code-prism-ui logo" width="76" height="76" />
</p>

# t3code-prism-ui

**类 Claude Desktop 的上下文占用条、多配额池同心环、实时吞吐、本机新会话统计卡片与桌宠伙伴 —— 面向 [T3 Code](https://github.com/pingdotgg/t3code) 的主题自适应界面增强层。**

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0--only-6c47ff?style=flat-square" alt="许可：GPL-3.0-only" /></a>
  <img src="https://img.shields.io/badge/T3%20Code-0.1.18-4c8bf5?style=flat-square" alt="T3 Code 0.1.18" />
  <img src="https://img.shields.io/badge/Node.js-%E2%89%A518-3c873a?style=flat-square&logo=node.js&logoColor=white" alt="Node.js 18+" />
  <img src="https://img.shields.io/badge/Python-3.9%2B-3776ab?style=flat-square&logo=python&logoColor=white" alt="Python 3.9+" />
  <img src="https://img.shields.io/badge/platform-macOS%20%7C%20Linux%20%7C%20Windows-555555?style=flat-square" alt="平台：macOS、Linux、Windows" />
  <img src="https://img.shields.io/badge/tests-34%20passing-2ea44f?style=flat-square" alt="测试：34 项通过" />
  <a href="https://alexliaopoly.github.io/t3code-prism-ui/"><img src="https://img.shields.io/badge/website-live-0a84ff?style=flat-square" alt="官方网站" /></a>
  <a href="https://github.com/AlexLIAOPOLY/t3code-prism-ui/stargazers"><img src="https://img.shields.io/github/stars/AlexLIAOPOLY/t3code-prism-ui?style=flat-square&color=f5b301" alt="GitHub Stars" /></a>
  <img src="https://img.shields.io/github/last-commit/AlexLIAOPOLY/t3code-prism-ui?style=flat-square" alt="最近提交" />
  <a href="https://github.com/AlexLIAOPOLY/t3code-prism-ui/releases/latest"><img src="https://img.shields.io/github/v/release/AlexLIAOPOLY/t3code-prism-ui?style=flat-square&color=6c47ff" alt="最新版本" /></a>
</p>

<p align="center">
  <a href="https://github.com/AlexLIAOPOLY/t3code-prism-ui/stargazers"><b>⭐ 在 GitHub 点个 Star</b></a> · <a href="https://alexliaopoly.github.io/t3code-prism-ui/">🌐 官方网站</a> · <a href="docs/promo-kit.md">📣 分享给朋友</a>
</p>

> **v1.0.8 新特性（2027-01-02）**：桌宠系统全面升级 —— 贴头 Q 弹聊天气泡、快捷互动栏（`Alt+Shift+C`：喂甜甜圈 / 喂咖啡 / 才艺 / 叠叠乐 / 小憩 / 摆件 / 图鉴）、9 组斜杠命令微剧场、动态阵营交接、实时环境联动；同时根治设置页与对话时间线的自动滚动 / 跳动问题。

<p align="center">
  <a href="README.md">English</a> · <b>简体中文</b> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="https://alexliaopoly.github.io/t3code-prism-ui/"><b>🌐 官方网站</b></a>
</p>

<p align="center">
  <img src="docs/assets/hero-dark.png" alt="T3 Code 新会话界面：Prism 统计卡片、Obsidian Prism 伙伴与输入框" width="880" />
</p>
<p align="center"><sub>真实 T3 Code 会话截图：新会话统计卡片、输入框上方的伙伴与消息框。<a href="docs/assets/hero-light.png">查看浅色主题截图 →</a></sub></p>

---

**2027-01-01 · T3 Code 独立移植版**。本次调整了输入框光效、桌宠气泡、上下文分色、设置与安装流程。[主题展厅](https://alexliaopoly.github.io/t3code-prism-ui/#themes) 可切换 11 套 T3 主题。31 个上游模块保留原样。额度来源、宿主集成与 Wallpaper Engine 兼容范围受平台差异影响。

> **致谢与溯源：** 本项目的主要光学特效、WebGL2 着色器、HD-2D 3D 星辰酒馆、桌宠羁绊与图鉴、冬日装扮、分享卡片工坊及物理动效均**参考并直接移植自 [Obsidian Prism（黑曜棱镜 · `RMvdesi/obsidian-prism`）](https://github.com/RMvdesi/obsidian-prism)**（GPL-3.0，[`vendor/obsidian-prism/`](vendor/obsidian-prism/README.md) 直装 31 个原版未改动引擎），与本地 T3 Code 主题（`--app-theme-*` 变量与雪帽纹样）深度融合，并构建于 [`t3code-enhancer`](https://github.com/Barometer-2002/t3code-enhancer) 之上。

**直装 31 个原版 Obsidian Prism 引擎、独立设置入口“设置 → Prism”、Apple 液态玻璃工具栏、主题原生 Dock 与本地主题深度融合**

在“设置”左侧栏点击 **Prism**（位于“外观”正下方；原“外观”页内也保留入口），顶部配备 **Apple 液态玻璃单行胶囊工具栏**（`backdrop-filter: blur(28px)`）、紧凑搜索框、**吸顶滚动联动导航栏**与**原地更新零闪烁不回顶**体验，支持 **11 种语言 + 跟随应用**。全面兼容桌面端（`t3code://app`）、本机回环、局域网、Tailscale 与手机视口；新会话统计卡片自动继承当前主题原生 `--card` 配色与雪帽装饰，并锁定原生上下文上限防止 `512K` / `1M` 来回跳动。

前往**[官方网站 →](https://alexliaopoly.github.io/t3code-prism-ui/#compare)**体验可拖动分割线的**改造前后实时对比**、完整窗口截图与 6 组真实动图。

本次新增移植功能（全部默认关闭、异常隔离、不改写 React DOM）：
- **高清 Canvas 棱镜边框与 WebGL2 字符波纹**：按 Obsidian Prism 原版 `RIM_PALETTES` 色标重绘虹彩边框与光标追光，点击波纹接入 bundled `t3PrismRipple`（`createWaveField` + `createGlyphField`）WebGL2 矩阵波场
- **主题原生液态玻璃 Dock**（`Alt+P` / `Alt+Shift+P`：继承当前主题配色与雪帽纹样、拖拽调宽、图钉常驻、8 分类支持数字键 `1–8` 切换）
- **真实 macOS 中文字体栈**（圆体 `Hiragino Maru Gothic ProN`、宋体 `Songti SC`、楷体 `Kaiti SC`、`SF Mono`）及自定义字体输入
- **零闪烁淡化与分层显示**：淡化滑块改用 `data-cond-hidden` 消除闪烁，输入框光效、棱镜边框与桌宠按层级清晰呈现
- **Obsidian Prism 全量对齐开关**：`accentTone`、`ambientIntensity`、`darkAura`、`darkAuraStyle`、`convRipple`、`thoughtView`、`permissionIconTone`、`placeholderStyle`、`composerRestyle`、`sidebarRestyle`、`sidebarNavFold`、`sidePanelVerticalTabs`、`ignoreReducedMotion`、`contextGuard`、`prismDockPinned`、`aiEnhancePreset` + 撤销、`bubble: "prism"/"aura"`、右键分享卡片 PNG / Markdown / `/btw`
- **思维链翻译**（关闭 / 按钮 / 自动，使用你自填的 OpenAI 兼容接口，未配置时提供“去配置 AI →”快捷跳转）
- **框选截图批注**（`Alt+S` 或输入框旁按钮：粘贴/选图、画笔、框选、箭头、文字、撤销、一键插入输入框、复制、下载 PNG）
- **侧栏对话拖动排序与项目分区**（同组内 CSS `order` 持久化并支持重置排序，多语言项目徽章自动显示）
- **内联 Diff 工具栏**（`+/-` 统计、紧凑视图切换、一键复制）
- **虚拟滚动大文件查看器**（40 行或 3KB 以上代码块可打开：行号、搜索与上下跳转、跳行、换行切换、复制）
- **其余 Obsidian Prism 对齐开关**：**极光背景光晕**、**Codex 工作流精简**、**推理强度记忆**、**Prism 右键菜单**、**上下快跳按钮**、**省电模式**与**终端字体**
- **用量页汇总卡片扩展**（没有 5h/周窗口的每日/积分池来源也会在顶部汇总卡片显示实时百分比圆环）

**macOS 稳定性建议**：配置 `launchd` 守护任务时，请直接用 **Node >= 24** 运行监听脚本（不要用 Electron 应用二进制配合 `ELECTRON_RUN_AS_NODE=1`），Python 守护直接用 `/usr/bin/python3` 运行，避免触发 macOS Launch Constraint Violation（`SIGKILL`）崩溃弹窗。

**Steam 场景壁纸与 3D 像素舞台** · 设置 → Prism → 壁纸与舞台

点击“导入文件夹”，选择含 `project.json` 的 Wallpaper Engine 项目，通常位于 `steamapps/workshop/content/431960`。支持 MP4、WebM 和散装或 `scene.pkg` 内的基础图层，最多 12 层，支持常见 RGBA、BC1 至 BC3 TEX 纹理。有景深的图层可随指针移动。面板标明可读图层数或“仅预览图”。不执行脚本、原生着色器及粒子特效。媒体只保存在本机 IndexedDB，点“移除”即可删除。

浮岛可选大、小两档，拖动或用方向键旋转，双击复位。失焦暂停动效。两项默认关闭。

![Light](docs/assets/pixel-stage-light.png) ![Dark](docs/assets/pixel-stage-dark.png)

<p align="center">
  <img src="docs/assets/demo-shader-world.gif" alt="WebGL2 黑曜焦散与液态云母光影世界及纯享模式" width="600" />
  <img src="docs/assets/demo-pixel-stage.gif" alt="WebGL2 HD-2D 3D 星辰酒馆舞台动图" width="280" />
</p>
<p align="center">
  <img src="docs/assets/codex-modal-dark.png" alt="桌宠羁绊与图鉴弹窗" width="430" />
  <img src="docs/assets/share-card-dark.png" alt="2x 高清分享卡片工坊弹窗" width="430" />
</p>

最新直装的 31 个原版 GPL-3.0 引擎亮点：**OKLCH 本地主题光谱联动**（`optics-color.js` 实时推导 `--ag-wp-prism-0..3` 与 `--ag-prism-*` 弹窗配色）、**11 语言分享卡片工坊**（`context-menu-i18n.js`）、**桌宠弹性跃迁**（`mascot-hop-transition.js`）、**冬日装扮**（毛线帽、红金围巾与积雪）、**桌宠羁绊与图鉴**（4 伙伴、18 项互动条目）、**WebGL2 光影世界**（黑曜焦散、液态云母与程序化晶面）、**纯享壁纸模式**（`Alt+Shift+V`）、**单波浪号保护**（防 `~50%` 误转删除线）、**省电模式电池守卫**与 **`CSS.highlights` 五阶流式墨韵淡入**。

<a id="toc"></a>
## 目录

- [为什么选择 t3code-prism-ui？](#why)
- [截图与演示](#demos)
- [功能特性](#features)
- [安装](#installation)
  - [方式 A — 让 AI 助手帮你安装](#ai-install)
  - [方式 B — 一条命令安装](#one-command)
  - [方式 C — 手动安装](#manual)
  - [校验、更新、恢复与卸载](#maintenance)
- [设置](#settings)
- [工作原理](#how-it-works)
- [隐私、兼容与升级](#privacy)
- [常见问题排查](#troubleshooting)
- [开发](#development)
- [致谢](#credits)
- [许可](#license)

<a id="why"></a>
## 为什么选择 t3code-prism-ui？

T3 Code 快速、以本地为先，也足够可扩展。但它没有自带许多 Claude Desktop 用户早已习惯的*用量驾驶舱*：按真实数据拆分的上下文占用、每轮吞吐速率、多配额池同心环、自动压缩控制，以及“这周我到底用了多少”的直观感受。

**t3code-prism-ui** 正是把这些能力作为 [`t3code-enhancer`](https://github.com/Barometer-2002/t3code-enhancer) 之上的覆盖层补齐：

- **只展示实测，绝不编造。** 令牌数只来自提供商真实上报。缺少数据时保持“待上报”（`—`），绝不估算；可疑或被截断的用量上报会被识别并忽略。
- **与主题和谐共存。** 所有面板的颜色都由当前主题的 CSS 变量推导，并保留主题自带的装饰（雪顶、彩灯、圣诞树……）——新界面与它们并存，而不是把它们盖掉。
- **本地优先。** 设置保存在 `localStorage`；新会话统计卡片由只监听回环地址的本地服务计算，只返回计数，绝不返回消息正文。
- **升级也安全。** 如果未来的 T3 Code 改变了页面结构、找不到挂载锚点，卡片、桌宠与设置区就干脆不显示——T3 Code 本身照常工作。

<a id="demos"></a>
## 截图与演示

<p align="center">
  <img src="docs/assets/demo-context.gif" alt="打开 Context 卡片，展开 Messages 与 Token details" width="340" />
</p>
<p align="center"><sub><b>Context 卡片</b> —— 点击分类就地展开活动明细，展开 <i>Token details</i> 查看精确计数。</sub></p>

| Context — 深色 | Context — 浅色 | 剩余配额 — 深色 | 剩余配额 — 浅色 |
| :---: | :---: | :---: | :---: |
| <img src="docs/assets/context-dark.png" width="170" alt="深色主题下的 Context 卡片" /> | <img src="docs/assets/context-light.png" width="170" alt="浅色主题下的 Context 卡片" /> | <img src="docs/assets/quota-dark.png" width="190" alt="深色主题下的剩余配额浮层" /> | <img src="docs/assets/quota-light.png" width="190" alt="浅色主题下的剩余配额浮层" /> |

<p align="center">
  <img src="docs/assets/demo-home.gif" alt="伙伴在输入框上方待机时的动画" width="700" />
</p>
<p align="center"><sub>输入框上的桌宠伙伴：待机动画、回复进行中的反馈，可拖动摆放。</sub></p>

<p align="center">
  <img src="docs/assets/demo-prism-settings.gif" alt="在设置 → Prism 中切换分类、搜索与深浅色主题" width="760" />
</p>
<p align="center"><sub><b>设置 → Prism</b> —— 实时搜索、8 个分类筛选、11 种语言，深浅主题自适应。</sub></p>

| 多池用量页 — 深色 | 多池用量页 — 浅色 |
| :---: | :---: |
| <img src="docs/assets/usage-dark.png" width="410" alt="脱敏后的深色主题用量页" /> | <img src="docs/assets/usage-light.png" width="410" alt="脱敏后的浅色主题用量页" /> |

| 3D 像素舞台（可旋转） | 框选截图批注 |
| :---: | :---: |
| <img src="docs/assets/demo-pixel-stage.gif" width="320" alt="可旋转的 3D 像素浮岛动图" /> | <img src="docs/assets/annotate-dark.png" width="460" alt="截图批注工作台：画笔、方框、箭头、文字工具" /> |

<details>
<summary><b>设置 → Prism 面板与扩展（深色 / 浅色）</b></summary>
<p align="center">
  <img src="docs/assets/settings-dark.png" alt="外观页中的 Prism 设置，深色主题" width="380" />
  <img src="docs/assets/settings-light.png" alt="外观页中的 Prism 设置，浅色主题" width="380" />
</p>
<p align="center">
  <img src="docs/assets/extras-dark.png" alt="Prism 扩展设置，深色主题" width="380" />
  <img src="docs/assets/extras-light.png" alt="Prism 扩展设置，浅色主题" width="380" />
</p>
</details>

| Canvas 棱镜边框 & WebGL2 字符波纹 | Apple 液态玻璃设置与搜索 | 模型键盘快速切换 |
| :---: | :---: | :---: |
| <img src="docs/assets/demo-prism-rim-ripple.gif" width="280" alt="Canvas 棱镜边框与 WebGL2 字符波纹动图" /> | <img src="docs/assets/demo-liquid-glass-settings.gif" width="280" alt="Apple 液态玻璃设置栏动图" /> | <img src="docs/assets/demo-model-keyboard.gif" width="280" alt="模型键盘快速切换动图" /> |

| 完整对话 + 液态玻璃 Dock（深色） | 完整对话 + 液态玻璃 Dock（浅色） |
| :---: | :---: |
| <img src="docs/assets/full-dock-dark.png" width="420" alt="深色完整窗口液态玻璃 Dock 与 WebGL2 波纹" /> | <img src="docs/assets/full-dock-light.png" width="420" alt="浅色完整窗口液态玻璃 Dock" /> |

| Apple 液态玻璃设置（深色） | Apple 液态玻璃设置（浅色） |
| :---: | :---: |
| <img src="docs/assets/full-settings-dark.png" width="420" alt="深色完整窗口液态玻璃设置" /> | <img src="docs/assets/full-settings-light.png" width="420" alt="浅色完整窗口液态玻璃设置" /> |

> 截图与动图均来自真实 T3 Code 窗口（隐私信息已剔除）。欢迎前往[官方网站](https://alexliaopoly.github.io/t3code-prism-ui/#compare)体验拖动分割线对比。

<a id="features"></a>
## 功能特性

### 上下文窗口卡片（Context）

Context 浮层顶部是 Claude Desktop 风格的横向分段条，下方依次是分类列表、轮次统计与自动压缩控制区。

- **只按实测数据拆分。** 分类（Messages、Memory files、System tools、Skills、MCP tools、System prompt、MCP server instructions、Custom agents、延迟加载分组、Free space……）在提供商上报令牌时显示实测令牌数，否则显示带单位的已记录事件数（`4 messages`、`9 calls`、`0 reads`）。未上报的行显示 `—`；不按文本长度分摊，也不从模型名称猜窗口大小。
- **可展开的活动明细。** 点击分类就地展开它的活动；展开 **Token details** 查看精确计数（`Context in use`、`Free space`……）。下方是 **Turns & steps** 与 **Turn duration**（回合进行中实时跳动）。
- **明确区分缓存口径。** 单步上报标为 **Cached context / New input**；多轮累计标为 **Total cached input / Total new input**。被截断或失真的 ACP `turnTokenUsage`（例如 `cachedInputTokens === inputTokens`，或正文轮中 `reasoningTokens === outputTokens`）会被检测并屏蔽，绝不出现假的 100 % 缓存命中。
- **感知压缩。** 压缩完成后排除压缩前的快照，近期过时的条目会从该会话的轮次历史中剔除。

### 吞吐速率浮层

实时单步速度采样、已完成回合（包括通过合理性检查的 `partial` 上报）、5 轮滑窗速率、全程加权速率、每轮首字延迟（TTFT）与缓存命中率。缺数据的单元格直接隐藏，而不是显示 `—`。

### 多配额池同心双环

按短/长期（`5h` / `7d`）配对显示同心双 SVG 环，每个配额池单独一行（例如 Gemini 池与 Claude/GPT 共享池），并在正在使用的池上标记 **Active** / **当前**。颜色跟随主题；容器查询让它在较窄的输入框宽度下也不重叠；浮层默认 `initialFocus: false`，打开时不会出现多余的聚焦框。

### 按对话独立的自动压缩控制

位于 Context 卡片底部：阈值 `Auto`、`75 %`、`80 %`、`85 %`、`90 %` 按对话保存在 `localStorage`，以及可排队的 **Compact now**（立即压缩）按钮，接入 T3 原生 `/compact` 队列。`Auto` 跟随提供商默认设置；本地阈值只在提供方真正上报的用量越线时触发。当前提供商不支持压缩时，状态显示 `Unavailable`，按钮优雅禁用。

### 限额重置时间补全与 `/usage` 概览

- 限额提示条收到 `resetAt: null` 时，从当前提供方自身有效的配额窗口补全预计重置时间。
- `src/usage-by-account-ui.mjs` 增强 `/usage` 页面：兼容数值型毫秒时间戳 `resetsAt`；未使用过的 100 % 配额池显示 `满额（使用后计时）`；推荐最值得使用的账号，并适配响应式布局。

### 新会话统计卡片

新会话界面上一张安静克制的卡片，汇总**这台电脑**上的 T3 Code 使用情况：**会话、消息、总令牌、活跃天数、当前连续、最长连续、高峰时段、常用模型**，外加一块热力图。可在 **概览 / 模型** 两个标签页、**全部 / 30 天 / 7 天** 三种范围间切换。数字由 `server/prism_stats.py` 按需读取本机 T3 数据库计算——只读、只返回计数，绝不返回消息正文。卡片、热力图或底部说明都可以在设置中关闭。

### 桌宠与 Obsidian Prism 伙伴

- **伙伴（Companions）** 来自 [@RMvdesi](https://github.com/RMvdesi) 的 [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)（GPL-3.0，vendored）：`Clawd + Cat`、`Clawd`、`Cat`、`Dragon`、`Whale`、`All four`、`Four + minis`，或经典 `Simple` 像素桌宠。它们待在消息框上，待机与回合进行中都有动画，可以拖动，并遵循系统的“减弱动态效果”偏好。
- **经典像素桌宠**：螃蟹、猫、狗、兔子、企鹅、幽灵、机器人；颜色可选跟随主题 / 珊瑚 / 蓝 / 绿 / 灰 / 自定义，大小 `S / M / L`，动画可开关。可沿输入框拖动，点一下会说话；还能给它起名字、开关气泡，或只在所有会话 / 新会话中显示；说话频次可选活跃 / 适中 / 安静；点它会聊上几句，一轮开始和结束时会搭话，关闭气泡后频次选项自动置灰。
- **个性化细节**：按时间问好并带上你的称呼（也可保留 T3 原标题或隐藏）；界面语言跟随应用、中文或 English。

### 外观设置与 Prism 扩展

全部集中在 **设置 → 外观 → Prism**（详见下方[设置](#settings)）。面板、按钮与分类颜色都由当前主题变量推导，深色、浅色与自定义主题都能匹配。

**Prism 扩展**默认全部关闭，可自由组合：

- **光晕（Aura）** —— 输入框后的柔光（来自 Obsidian Prism），关 / 回复时 / 一直。
- **顺滑光标（Smooth caret）** —— 输入框里的文字光标平滑滑动。
- **划词引用（Quote selection）** —— 在对话中选中文字，一键引用到输入框。
- **对话字体**（默认 / 系统 / 衬线 / 圆体 / 等宽）与**代码字体**（Menlo / Monaco / JetBrains Mono / Fira Code，需本机已安装）。
- **圆角**（跟随主题 / 直角 / 柔和 / 圆润）与**我的气泡**样式（跟随主题 / 描边 / 淡彩 / 无框）。
- **壁纸（Wallpaper）** —— 自己的图片（2 MB 以内）加透明度滑块。
- **自定义 CSS** —— 最多 8,000 个字符，仅在本机生效。
- **设置文件** —— 导出 `prism-settings.json` 带到另一台电脑导入；**恢复默认**一键还原扩展项。

### Import Map 缓存刷新助手

`src/apply-prism-importmap.cjs` 是可选的 ASAR 后处理脚本，为 `ChatView-*.js` 与 `usagePagePreferences-*.js` 注入带 `data-t3e-prism` 的 `<script type="importmap">`，让浏览器/桌面端缓存的页签立刻加载到重新构建的分块。

<a id="installation"></a>
## 安装

> **先弄清它是什么：** 本仓库是 [`t3code-enhancer`](https://github.com/Barometer-2002/t3code-enhancer) 的覆盖层（overlay）——把源码文件写入 enhancer 源码目录，再重新构建/应用 enhancer 补丁。它**不是**独立的 T3 Code 插件，也不替代 T3 Code 或 enhancer。

### 前置条件

- **T3 Code** 桌面端（当前适配 **0.1.18**）。
- 本机可写的 **t3code-enhancer** 源码目录（还没安装的话，先从 [Barometer-2002/t3code-enhancer](https://github.com/Barometer-2002/t3code-enhancer) 下载版本并按其 README 安装；enhancer 版本需与 T3 Code 匹配）。
- **Node.js 18+**、**Python 3.9+**（本地统计服务），以及用于运行 `install.sh` 的 POSIX shell（macOS、Linux 或 Windows 的 Git Bash）。
- 不需要也不存储任何凭据、API Key、提供商桥接或本机配置。

安装顺序固定为三步：

1. 准备好已安装或已解压的 `t3code-enhancer`（目录需有写权限）。
2. 把本覆盖层写入 enhancer 源码目录。
3. **彻底退出 T3 Code**（包括托盘图标）→ 重新应用 enhancer 补丁 → 重新打开 T3 Code。

<a id="ai-install"></a>
### 方式 A — 让 AI 助手帮你安装（推荐）

复制下面的提示词交给你的编程助手（Claude Code、Codex、Cursor、Windsurf、OpenCode 等）。里面已经写清了执行顺序与安全边界。其它语言版本（繁體中文、English、日本語、한국어）见 [`docs/ai-install.md`](docs/ai-install.md)。

```text
帮我在这台电脑上安装 T3 Code 的 t3code-prism-ui 界面增强层。

说明：t3code-prism-ui 是叠加在 t3code-enhancer 上的覆盖层，不是 T3 Code 或 enhancer 的替代品。请谨慎操作，并汇报你做了哪些改动。

1. 先阅读本仓库的 README 和 install.sh。
2. 检查前置条件：Node.js 18+、Python 3.9+、T3 Code 桌面端，以及本地已有 t3code-enhancer 源码目录（https://github.com/Barometer-2002/t3code-enhancer ，版本需与已安装的 T3 Code 匹配）。如果还没安装 enhancer，先按它的 README 装好，再回到这里继续。
3. 在本仓库运行 `node --test test/prism.test.mjs`，确认全部 34 项测试通过。
4. 在仓库根目录运行 `./install.sh <t3code-enhancer 源码目录路径>`。只有我明确要求不安装伙伴资源、使用轻量模式时才加 `--no-companions`。
5. macOS 上安装脚本会把只监听回环地址的统计服务（127.0.0.1:18482）注册为 LaunchAgent；其它系统请在后台运行 `python3 server/prism_stats.py` 或把它加入开机自启。
6. 应用覆盖层前，先确保 T3 Code 已彻底退出（包括托盘图标），然后在 enhancer 源码目录运行 `node cli.cjs install`（已有安装则运行 `node cli.cjs repair`），再重新打开 T3 Code。
7. 校验：运行 `node scripts/install-overlay.mjs --enhancer-dir <路径> --check`，4 个文件都应显示 `OK`（若安装时用了 `--no-companions`，校验也要带上同样的参数）。然后打开 T3 Code → 设置 → 外观，确认页面底部出现 Prism 设置区。

不要修改 ~/.t3/userdata/settings.json 或任何 T3 Code 提供商设置；不要覆盖 enhancer 目录里已有的非 Prism 本地改动；保留 .prism-ui-backups/ 里的带时间戳备份。升级或重建步骤如果需要我决定，请先问我，不要强行处理。
```

<a id="one-command"></a>
### 方式 B — 一条命令安装（macOS / Linux / Git Bash）

```bash
git clone https://github.com/AlexLIAOPOLY/t3code-prism-ui.git
cd t3code-prism-ui
./install.sh /path/to/t3code-enhancer
```

`install.sh` 会先确认 `node` 和 `python3` 可用并运行单元测试，然后：

- 把 4 个覆盖层文件写入 enhancer 源码目录，旧文件按时间戳备份到 `.prism-ui-backups/`；
- 安装时把 `vendor/obsidian-prism/` 里的 GPL-3.0 资源（伙伴等）一并合并进去（加 `--no-companions` 则跳过）；
- 在 enhancer 目录的上一级写入 `local-overlay.json` 保护清单（`--protect`），供识别它的包装脚本避免被上游自动覆盖；
- 在 macOS 上安装统计服务的 LaunchAgent `io.github.t3code-prism-ui.stats`（仅回环 `127.0.0.1:18482`）。其它系统请自行运行 `python3 server/prism_stats.py`。

然后**彻底退出 T3 Code**，在 enhancer 源码目录重新应用补丁：

```bash
cd /path/to/t3code-enhancer
node cli.cjs repair        # 已经装过 enhancer
# 或：node cli.cjs install # 第一次安装 enhancer
```

重新打开 T3 Code，进入 **设置 → 外观**，页面底部会出现 **Prism** 设置区。

<a id="manual"></a>
### 方式 C — 手动安装（Windows PowerShell 同样适用）

```bash
# 1. 单元测试（不需要安装 T3 Code）
node --test test/prism.test.mjs

# 2. 应用覆盖层（备份保存在 <enhancer>/.prism-ui-backups/）
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --apply --protect

# 3. 新会话卡片的本地统计服务
python3 server/install_service.py     # 仅 macOS：登录时自动启动的 LaunchAgent
# Windows / Linux 请在后台运行，或加入开机自启：
#   python3 server/prism_stats.py
```

Windows PowerShell 直接运行同样的 `node` 命令即可（`node .\scripts\install-overlay.mjs --enhancer-dir C:\path\to\t3code-enhancer --apply --protect`），再在终端运行 `python server\prism_stats.py`。随后退出 T3 Code，在 enhancer 目录执行 `node cli.cjs repair`。

**写入 enhancer 源码目录的文件**

| 本仓库文件 | 目标位置（`t3code-enhancer` 内） | 作用 |
| --- | --- | --- |
| `src/usage-rings-ui.mjs` | `lib/runtime/usage-rings-ui.mjs` | Context 卡片、吞吐、配额环、自动压缩、统计卡片、桌宠、设置与扩展 |
| `src/usage-rings.cjs` | `lib/patches/usage-rings.cjs` | 以上功能的 enhancer 补丁接线 |
| `src/usage-by-account-ui.mjs` | `lib/runtime/usage-by-account-ui.mjs` | `/usage` 账号用量概览 |
| `src/usage-by-account.cjs` | `lib/patches/usage-by-account.cjs` | 账号用量页的补丁接线 |

<a id="maintenance"></a>
### 校验、更新、恢复与卸载

```bash
# 校验 enhancer 目录与本仓库是否一致
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --check
# 若安装时用了 --no-companions，校验也要带上：
#   node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --check --no-companions

# 从最新 GitHub Release 安全更新（强制 SHA-256 校验）
node scripts/update-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --apply --rebuild
# 或从 git 仓库拉取更新：
git pull
./install.sh /path/to/t3code-enhancer

# 从最近一次备份恢复 enhancer 原文件
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --restore

# 彻底卸载
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --restore
python3 server/install_service.py --uninstall      # macOS 统计服务 LaunchAgent
# 然后：退出 T3 Code → 在 enhancer 目录执行 node cli.cjs repair → 重新打开
```

- **T3 Code 升级：** 先按 enhancer 自己的升级流程处理（`node cli.cjs status`，退出 T3 Code 后 `node cli.cjs repair`）；如果 enhancer 源码目录被替换，再重新运行 `./install.sh /path/to/t3code-enhancer`。
- **enhancer 升级：** 替换 enhancer 源码目录后重新运行 `./install.sh`。`--protect` 会在 enhancer 目录的上一级写入 `local-overlay.json` 清单，识别它的包装脚本会避免上游自动覆盖。
- **不安装伙伴资源：** `./install.sh /path/to/t3code-enhancer --no-companions`（或给 `install-overlay.mjs` 加 `--no-companions`）会把 GPL-3.0 的 Obsidian Prism 文件排除在外；依赖它们的伙伴与相关扩展不可用，其余功能照常。

<a id="settings"></a>
## 设置

打开 **设置 → 外观 → Prism**。第一组控制卡片、桌宠与本地语言（保存在 `localStorage` 的 `t3e-prism-landing`）。

| 设置项 | 选项 | 默认值 | 说明 |
| --- | --- | --- | --- |
| 语言（Language） | 跟随应用 / 中文 / English | 跟随应用 | 卡片、桌宠与 Prism 设置区的语言 |
| 新会话问候语 | 原样 / 按时间 / 隐藏 | 原样 | “按时间”会用按时间段的问候与你的称呼替换新会话标题 |
| 你的称呼 | 文本 | 空 | 用在问候语和桌宠对话里 |
| 新会话统计卡片 | 开 / 关 | 开 | 这台电脑上的使用记录 |
| 默认时间范围 | 全部 / 30 天 / 7 天 | 全部 | 统计卡片的初始范围 |
| 热力图颜色 | 主题 / 蓝 / 绿 / 橙 / 紫 | 主题 | “主题”跟随当前主题色 |
| 热力图 | 开 / 关 | 开 | 是否在卡片中显示热力图 |
| 卡片底部说明 | 开 / 关 | 开 | 卡片底部的小字说明 |
| 桌宠 | 开 / 关 | 开 | 可沿输入框拖动，点一下会说话 |
| 伙伴（Companions） | Clawd + Cat / Clawd / Cat / Dragon / Whale / All four / Four + minis / Simple | Clawd + Cat | [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) 伙伴（GPL-3.0）；需要安装时包含伙伴资源 |
| 形象（Character） | 螃蟹 / 猫 / 狗 / 兔子 / 企鹅 / 幽灵 / 机器人 | 螃蟹 | 经典像素桌宠（伙伴不可用或选 Simple 时显示） |
| 桌宠名字 | 文本 | 空 | |
| 桌宠说话 | 开 / 关 | 开 | 是否显示气泡 |
| 桌宠说话频次 | 活跃 / 适中 / 安静 | 适中 | 开启气泡时桌宠多久说一句；关闭气泡时该项置灰 |
| 桌宠颜色 | 主题 / 珊瑚 / 蓝 / 绿 / 灰 / 自定义 | 主题 | 自定义会打开取色器 |
| 大小 | S / M / L | M | |
| 动画 | 开 / 关 | 开 | 系统开启“减弱动态效果”时也会关闭 |
| 桌宠显示在 | 所有会话 / 仅新会话 | 所有会话 | |

**Prism 扩展**在第二组（保存在 `t3e-prism-extras`）。除非手动修改，否则全部关闭/默认：

| 设置项 | 选项 | 默认值 | 说明 |
| --- | --- | --- | --- |
| 光晕（Aura） | 关 / 回复时 / 一直 | 关 | 输入框后的柔光（Obsidian Prism） |
| 顺滑光标 | 开 / 关 | 关 | 输入框里滑动的文字光标 |
| 划词引用 | 开 / 关 | 关 | 在对话里选中文字，一键引用到输入框 |
| 对话字体 | 默认 / 系统 / 衬线 / 圆体 / 等宽 | 默认 | |
| 代码字体 | 默认 / Menlo / Monaco / JetBrains / Fira | 默认 | 需本机已安装该字体 |
| 圆角 | 跟随主题 / 直角 / 柔和 / 圆润 | 跟随主题 | |
| 我的气泡 | 跟随主题 / 描边 / 淡彩 / 无框 | 跟随主题 | 自己发送的消息气泡样式 |
| 壁纸 | 图片 + 透明度滑块 | 无 | 图片需在 2 MB 以内 |
| 自定义 CSS | 多行文本框 | 空 | 最多 8,000 个字符；仅在本机生效 |
| 设置文件 | 导出 / 导入 | — | 导出 `prism-settings.json`（`{ prism, extras }`）；导入后刷新页面 |
| 恢复默认（扩展区） | 按钮 | — | 把扩展项恢复为默认值 |

- 第一组底部的 **恢复默认** 会重置 `t3e-prism-landing`。
- 自动压缩阈值**按对话独立**保存在 `localStorage`，与上面两组分开。
- 语言选项会让设置标签与文案在英文和中文之间自动切换。

<a id="how-it-works"></a>
## 工作原理

1. `install.sh` / `install-overlay.mjs` 把 `src/usage-rings-ui.mjs` 与 `vendor/obsidian-prism/` 中原样保留的文件合并（`--no-companions` 时跳过），写入 enhancer 源码目录对应的 `lib/runtime` 与 `lib/patches` 位置。
2. 你重新构建/应用 enhancer 补丁（`node cli.cjs install` 或 `repair`），enhancer 会把补丁和本覆盖层一起重新打包进 T3 Code 的 ASAR。
3. 运行时，覆盖层在 T3 Code 的 DOM 中找到它需要的锚点（输入框、Context 触发按钮、用量页、外观页）。如果某个锚点不存在——例如 T3 改版——对应模块就不挂载。
4. 新会话统计卡片通过 `127.0.0.1:18482`（`/activity`）向 `server/prism_stats.py` 请求整条会话的计数。服务以只读方式打开本机 T3 数据库，校验 `Host` 与 `Origin`，只返回计数，绝不返回消息正文；只绑定回环地址，手机或其它设备访问不到。

**仓库结构**

```text
src/        覆盖层模块（界面 + enhancer 补丁接线、import map 刷新助手）
vendor/     Obsidian Prism 文件（GPL-3.0；保留 LICENSE、NOTICE、THIRD_PARTY_NOTICES）
server/     仅回环的统计服务 + macOS LaunchAgent 安装脚本
scripts/    install-overlay.mjs（应用 / 校验 / 恢复）
test/       独立单元测试（node --test）
docs/       AI 安装提示词与 README 截图
install.sh  一条命令安装脚本
```

<a id="privacy"></a>
## 隐私、兼容与升级

- **默认纯本地。** 没有遥测或统计上报。可选的 GitHub Releases 版本检查（可在 **设置 → Prism → 自动检查更新** 中关闭）仅访问 `api.github.com` 查询最新版本。设置保存在浏览器/桌面端的 `localStorage`；统计服务只监听 `127.0.0.1` 且为只读。
- **你的数据只属于你。** 本仓库不包含任何个人凭据、令牌、提供商桥接或本机配置。
- **主题自适应。** 面板全部使用当前主题的 CSS 变量，并复制当前主题的面板顶部装饰（例如雪顶），让主题装饰保持可见、绝不被替换；分类颜色同样由主题推导。
- **优雅降级。** DOM 锚点缺失、T3 布局变化或统计服务未运行时，只会隐藏受影响的部分，T3 Code 照常可用。
- **当前适配：** T3 Code **0.1.18** 及对应版本的 `t3code-enhancer`。升级 T3 Code 或 enhancer 后，请按 enhancer 的修复流程处理，并重新运行本仓库的安装脚本。
- **伙伴是 GPL-3.0。** 具体条款见[许可](#license)与 `vendor/obsidian-prism/NOTICE`。

<a id="troubleshooting"></a>
## 常见问题排查

| 现象 | 排查方式 |
| --- | --- |
| **外观页里没有 Prism 设置区** | 安装后是否重新应用了 enhancer 补丁？彻底退出 T3 Code（包括托盘图标），在 enhancer 目录运行 `node cli.cjs repair` 后重新打开。再确认 `node scripts/install-overlay.mjs --enhancer-dir <目录> --check` 的四个文件全部 `OK`。 |
| **刚安装成功，`--check` 却显示 `DIFF`** | 安装时是否用了 `--no-companions`？校验要带上同样的参数。 |
| **新会话卡片不显示或没有数字** | 统计服务没有运行。macOS：`python3 server/install_service.py`（或检查 LaunchAgent `io.github.t3code-prism-ui.stats`）；其它系统：运行 `python3 server/prism_stats.py`。卡片只统计*这台电脑*上的活动。 |
| **Context 卡片显示 `—` / 待上报** | 当前提供商还没有上报该分类的令牌数；覆盖层不会估算。 |
| **自动压缩阈值变灰（`Unavailable`）** | 当前提供商/对话不支持压缩；`Auto` 仍然可用。 |
| **看不到伙伴** | 安装时用了 `--no-companions`，或 vendored 文件没有合并。不带该参数重新运行 `./install.sh <enhancer 目录>`。 |
| **T3 Code 更新后全都不见了** | 上游更新通常会覆盖已打补丁的应用。退出 T3 Code，按 enhancer 的 `repair` 步骤处理，然后重新运行本仓库的安装脚本。 |

<a id="development"></a>
## 开发

```bash
node --test test/prism.test.mjs                  # 34 项测试，无需安装 T3 Code
node scripts/install-overlay.mjs --help          # 查看安装脚本选项
```

测试覆盖上下文总量、实测数据分片、失真用量识别、吞吐与首字延迟、压缩阈值与重置时间补全、多池配额环、`/usage` 分组与推荐、轮次去重以及“不估算”规则。提交 PR 前请保持这些测试全部通过。

<a id="credits"></a>
## 致谢

- **[t3code-enhancer](https://github.com/Barometer-2002/t3code-enhancer)**（Barometer-2002）—— 本覆盖层所基于的 T3 Code 界面增强工具。
- **[Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)**（[@RMvdesi](https://github.com/RMvdesi)）—— 伙伴骨架、光晕/波纹核心与顺滑光标，以 GPL-3.0 许可放在 `vendor/obsidian-prism/`。其 `LICENSE`、`NOTICE`、`THIRD_PARTY_NOTICES.md` 均完整保留，署名也显示在 Prism 设置区。
- **[T3 Code](https://github.com/pingdotgg/t3code)** —— 本覆盖层面向的桌面应用。
- 上下文卡片布局的灵感来自 Claude Desktop 的上下文用量条。

与 Anthropic、Google、T3 Code 或 t3code-enhancer 均无关联。

<a id="license"></a>
## 许可

- **本仓库整体**以 **[GNU 通用公共许可证 v3.0](LICENSE)**（**GPL-3.0-only**）发布，与 Obsidian Prism 原项目协议一致。
- **`vendor/obsidian-prism/`** 保留上游 **GPL-3.0-only** 许可证与声明；见 [`vendor/obsidian-prism/LICENSE`](vendor/obsidian-prism/LICENSE)、[`NOTICE`](vendor/obsidian-prism/NOTICE) 与 [`THIRD_PARTY_NOTICES.md`](vendor/obsidian-prism/THIRD_PARTY_NOTICES.md)。
- 覆盖层与直装的 Obsidian Prism 引擎整体按 **GPL-3.0-only** 分发。`./install.sh <enhancer 目录> --no-companions` 是可选的轻量模式，仅排除伙伴资源，仓库其余部分仍为 GPL-3.0-only。
