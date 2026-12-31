# t3code-prism-ui

Obsidian Prism / Antigravity-style composer **Context window** breakdown, **Throughput** popover, **multi-pool concentric quota rings**, **per-thread auto-compact controls**, **usage-limit reset recovery**, and **`/usage` account overview** overlay for [T3 Code](https://github.com/pingdotgg/t3code) (applied on top of [`t3code-enhancer`](https://github.com/Barometer-2002/t3code-enhancer)).

> **Privacy & scope**: This repository contains only the generic UI/UX overlay for T3 Code. It contains zero personal credentials, tokens, custom provider bridges, or local host configuration.

---

## Quick start / 快速上手

```bash
git clone https://github.com/AlexLIAOPOLY/t3code-prism-ui.git
cd t3code-prism-ui
./install.sh /path/to/t3code-enhancer     # add --no-companions to skip the GPL companions
# then rebuild/apply your t3code-enhancer bundle
```

需要 [`t3code-enhancer`](https://github.com/Barometer-2002/t3code-enhancer)、Node.js 18+、Python 3.9+。安装后在“设置 → 外观 → Prism”里调整。T3 或 enhancer 升级后重新运行同一条命令即可。卸载：`node scripts/install-overlay.mjs --enhancer-dir <dir> --restore` 和 `python3 server/install_service.py --uninstall`。

Re-run the same command after upgrading T3 or the enhancer. If a future T3 changes its page structure, the card, pet and settings simply do not appear.

### New chat card, companions and settings

- Stats card on the new-chat screen (sessions, messages, tokens, streaks, models, heatmap), computed on your computer by `server/prism_stats.py`, which listens on `127.0.0.1` only and returns counts, never message text. Browsers on other devices cannot reach it.
- Desk companions from [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) by [@RMvdesi](https://github.com/RMvdesi), GPL-3.0 (see `vendor/obsidian-prism/`). An install that includes them is covered by GPL-3.0; this repository's own code stays MIT.
- Appearance settings: language, greeting, pet, colors, card content. Panels follow your theme, including its trim.
- Extras, all off by default: Obsidian Prism aura and smooth caret, quote-a-selection, chat and code fonts, corner and bubble styles, wallpaper, custom CSS, settings export and import.
- Not ported: Obsidian Prism features tied to Antigravity (theme gallery, model picker, workbench, built-in browser) and features that send chat text to another service (thought translation, prompt enhancer).

## Features (English)

- **Context window card** (`src/usage-rings-ui.mjs`):
  - Select a category to open its activity details. Rows show measured tokens when available, otherwise recorded events with units. A dash indicates an unreported value. The disclosure count is the number of distinct entries. Expand Token details for exact counts. The segmented meter uses measured token counts, explicit compaction reserves and remaining capacity. Missing reports stay pending.
  - Explicit cache scope labeling: shows **Cached context / New input** for per-step reports and **Total cached input / Total new input** for cumulative multi-turn aggregates.
  - Guards against corrupted/clamped ACP `turnTokenUsage` (e.g., `cachedInputTokens === inputTokens` or `reasoningTokens === outputTokens` on text replies) so bogus cumulative totals, fake 100% cache hit rates, and skewed tok/s figures are never shown.
  - Accurate turn counting (`user_message` vs non-rolled-back runs), live-ticking duration for running turns, and hides empty `—` cells cleanly.
- **Throughput popover**:
  - Live step-level speed sampling, completed turns (including `partial` reports that pass sanity checks), 5-turn rolling window rate, overall weighted rate, per-turn TTFT cache, and cache hit rate.
- **Multi-pool concentric quota rings**:
  - Dual concentric SVG rings for short/long (5h / 7d) pairs and separate rows per quota pool (e.g., Gemini pool + Claude/GPT shared pool), highlighting the active pool with an `Active` / `当前` badge.
  - Theme-matched colors across light and dark themes, responsive container queries down to narrow composer widths (no icon overlap), and `initialFocus: false` on popovers to avoid misleading focus rings.
- **Per-thread auto-compact controls**:
  - Threshold selector (`75%`, `80%`, `85%`, `90%`, `Auto`) stored per thread in `localStorage` (Auto follows the provider by default. A local threshold fires only on real provider-reported usage) and a queueable **Compact now** button wired to T3's native `/compact` queue.
- **Usage-limit banner reset fallback**:
  - When the server reports `resetAt: null` on a usage-limit banner, fills the expected reset time from the provider's own active quota windows.
- **`/usage` account overview** (`src/usage-by-account-ui.mjs`):
  - Handles numeric epoch millisecond `resetsAt` values, labels untouched 100% pools cleanly (`满额（使用后计时）`), recommends the best account to use next, and adapts responsively.
- **Cache-busting import map** (`src/apply-prism-importmap.cjs`):
  - Optional ASAR post-processing helper that injects a `<script type="importmap" data-t3e-prism>` for `ChatView-*.js` and `usagePagePreferences-*.js` so cached tabs immediately pick up rebuilt chunks.

## Installation

```bash
# 1. Run standalone unit tests (no T3 Code installation required)
node --test test/prism.test.mjs

# 2. Check diff against your t3code-enhancer source directory
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --check

# 3. Apply overlay (creates timestamped backups inside .prism-ui-backups/)
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --apply --protect

# 4. Restore the latest backup if needed
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --restore
```

Then rebuild/apply your `t3code-enhancer` bundle as usual. Passing `--protect` writes a `local-overlay.json` manifest next to your enhancer source directory so wrapper scripts that honor it can hold automatic upstream overwrites.

---

## 功能简介（中文）

面向 [T3 Code](https://github.com/pingdotgg/t3code) 的通用界面增强覆盖层（基于 [`t3code-enhancer`](https://github.com/Barometer-2002/t3code-enhancer)），灵感来自 Obsidian Prism / Antigravity 输入框底栏：

- **上下文窗口详情卡**：按上报数据展示占用、压缩预留和剩余空间；区分**单步缓存**（“缓存复用上下文 / 本步新增输入”）与**累计缓存**（“累计缓存读取 / 累计新增输入”）；自动识别并屏蔽 ACP 被截断/失真的 `turnTokenUsage`（如 `inputTokens === cachedInputTokens` 或正文轮 `reasoningTokens === outputTokens`），避免出现失真的累计令牌数、假 100% 缓存命中或错误吞吐速率。
- **吞吐速率浮层**：首字延迟（TTFT）、最近速率、5 步滑窗速率、全程加权速率与缓存命中率；支持 `partial` 用量完成轮；缺数据时干净隐藏而非显示“—”。
- **多配额池同心双环**：自动按 5h / 7d 配对为同心双环，多配额池分别展示并标记“当前”池；浮层默认 `initialFocus: false`，避免打开时按钮误现聚焦框。
- **自动压缩与立即压缩**：按对话独立保存阈值（默认跟随提供商，本地阈值仅依据提供方真实上报占比触发），“立即压缩”接入 T3 原生 `/compact` 队列，运行中也可随时提交。
- **限额提示条重置时间补全**：当服务端返回 `resetAt: null` 时，自动从当前提供方的可用配额窗口补全预计重置时间。
- **`/usage` 用量页优化**：兼容数值型时间戳 `resetsAt`，对未使用的满额窗口显示“满额（使用后计时）”，支持多账号推荐与响应式布局。
- **独立 ASAR Import Map 刷新脚本**（`src/apply-prism-importmap.cjs`）：避免浏览器/桌面端缓存旧版 `ChatView` 或 `usagePagePreferences`。

### 统计口径

上下文优先使用当前提供方线程的有效读数。压缩完成后会排除压缩前的旧读数。不根据字符长度分摊令牌，也不从模型名称猜窗口大小。有历史却无法测量时显示“待上报”。未明确上报的预留空间不计入分类。轮次按有效用户消息去重，排除排队、回滚和压缩指令。窗口占用与累计处理量分开显示，缺少币种的费用不显示。

## License

[MIT](./LICENSE)
