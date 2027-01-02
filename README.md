<p align="center">
  <img src="docs/assets/logo.svg" alt="t3code-prism-ui logo" width="76" height="76" />
</p>

# t3code-prism-ui

**Claude Desktop–style context meter, pooled quota rings, live throughput, a local new-chat dashboard and desk companions — as a theme-aware overlay for [T3 Code](https://github.com/pingdotgg/t3code).**

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0--only-6c47ff?style=flat-square" alt="License: GPL-3.0-only" /></a>
  <img src="https://img.shields.io/badge/T3%20Code-0.1.18-4c8bf5?style=flat-square" alt="T3 Code 0.1.18" />
  <img src="https://img.shields.io/badge/Node.js-%E2%89%A518-3c873a?style=flat-square&logo=node.js&logoColor=white" alt="Node.js 18+" />
  <img src="https://img.shields.io/badge/Python-3.9%2B-3776ab?style=flat-square&logo=python&logoColor=white" alt="Python 3.9+" />
  <img src="https://img.shields.io/badge/platform-macOS%20%7C%20Linux%20%7C%20Windows-555555?style=flat-square" alt="Platforms: macOS, Linux, Windows" />
  <img src="https://img.shields.io/badge/tests-34%20passing-2ea44f?style=flat-square" alt="Tests: 34 passing" />
  <a href="https://alexliaopoly.github.io/t3code-prism-ui/"><img src="https://img.shields.io/badge/website-live-0a84ff?style=flat-square" alt="Official Website" /></a>
  <a href="https://github.com/AlexLIAOPOLY/t3code-prism-ui/stargazers"><img src="https://img.shields.io/github/stars/AlexLIAOPOLY/t3code-prism-ui?style=flat-square&color=f5b301" alt="GitHub stars" /></a>
  <img src="https://img.shields.io/github/last-commit/AlexLIAOPOLY/t3code-prism-ui?style=flat-square" alt="Last commit" />
  <a href="https://github.com/AlexLIAOPOLY/t3code-prism-ui/releases/latest"><img src="https://img.shields.io/github/v/release/AlexLIAOPOLY/t3code-prism-ui?style=flat-square&color=6c47ff" alt="Latest release" /></a>
</p>

<p align="center">
  <b>English</b> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="https://alexliaopoly.github.io/t3code-prism-ui/"><b>🌐 Official Website</b></a>
</p>

<p align="center">
  <a href="https://github.com/AlexLIAOPOLY/t3code-prism-ui/stargazers"><b>⭐ Star on GitHub</b></a> · <a href="https://alexliaopoly.github.io/t3code-prism-ui/">🌐 Official Website</a> · <a href="docs/promo-kit.md">📣 Share the project</a>
</p>

> **New in v1.0.8 (2027-01-02):** a major desk-pet upgrade — bouncy bubbles that hug each sprite's head, a quick action bar (`Alt+Shift+C`: donut, coffee, trick, stack, doze, habitat, codex), nine slash-command micro-theatres, dynamic camp hand-offs and live workflow reactions — plus root-cause fixes for Settings and chat-timeline auto-scroll / jumping.

<p align="center">
  <img src="docs/assets/hero-dark.png" alt="T3 Code new-chat screen with the Prism stats card, Obsidian Prism companions and the message box" width="880" />
</p>
<p align="center"><sub>A real T3 Code session: new-chat stats card, companions on the message box and composer. <a href="docs/assets/hero-light.png">Open the light-theme capture →</a></sub></p>

---

**2027-01-01 · Independent T3 Code adaptation.** We changed the composer lighting, companion speech, context meter, settings integration and installer. The [theme gallery](https://alexliaopoly.github.io/t3code-prism-ui/#themes) shows eleven T3 themes. The 31 upstream modules are preserved verbatim. Host-specific quota sources, integrations and Wallpaper Engine compatibility differ from Antigravity.

> **Attribution:** The core optical effects, WebGL2 shaders, 3D Star Tavern diorama, companion bond/codex, share card studio, and motion physics in this overlay are **referenced from and directly ported from [Obsidian Prism (`RMvdesi/obsidian-prism`)](https://github.com/RMvdesi/obsidian-prism)** (GPL-3.0, 31 unmodified vendored engines in [`vendor/obsidian-prism/`](vendor/obsidian-prism/README.md)), fused natively with local T3 Code themes (`--app-theme-*` tokens & snow-cap trim), and layered onto [`t3code-enhancer`](https://github.com/Barometer-2002/t3code-enhancer).

**31 directly vendored Obsidian Prism engines, Settings → Prism, Apple Liquid Glass toolbar, Theme-Native Dock & deep local T3 theme fusion**

Open **Settings → Prism** (right below **Appearance**, also kept inside **Appearance** for backward compatibility) to browse every setting inside an **Apple Liquid Glass floating pill toolbar** (`backdrop-filter: blur(28px)`) with compact search, a **sticky scroll-spy bar**, **zero fluff** descriptions, and **zero-flicker in-place updates** across **11 languages + Auto** (`zh-CN`, `zh-TW`, `en`, `ja`, `ko`, `es`, `fr`, `de`, `tr`, `vi`, `pt-BR`). Works on desktop (`t3code://app`), localhost, LAN, Tailscale, mobile viewports, and remote origins — the New-Chat stats card inherits native `--card` theme colors and snow-cap ornaments automatically, and native context ceilings (`nativeMaxTokens`) stay locked without jumping between `512K` and `1M`.

Explore interactive **Before / After drag-divider comparisons**, full-window captures, and 6 live recordings on the **[Official Website →](https://alexliaopoly.github.io/t3code-prism-ui/#compare)**

Newly ported Obsidian Prism parity extensions (all off by default, crash-isolated, zero React DOM mutation):
- **High-DPI Canvas Prism Rim** (exact `RIM_PALETTES` iridescent stops, cursor-tracking radial flare, bloom) & **bundled WebGL2 Glyph Wave Ripple** (`createWaveField` + `createGlyphField`)
- **Theme-Native Liquid Glass Dock** (`Alt+P` / `Alt+Shift+P`: inherits active theme colors and snow-cap trim, drag-resize handle, Pin toggle, 8 category tabs with keys `1–8`)
- **Real macOS CJK font stacks** (`Hiragino Maru Gothic ProN`, `Songti SC`, `Kaiti SC`, `SF Mono`) plus custom font inputs (`uiFontCustom`, `chatFontCustom`, `codeFontCustom`, `terminalFontCustom`)
- **Non-blocking popovers & zero-flicker dimming**: opening Effort / Model / Quota / Context popovers keeps the stats card, desk companions, and Prism Rim visible; `wallDim` uses `data-cond-hidden` for rock-steady zero-flicker updates
- **Full Obsidian Prism parity keys**: `accentTone`, `ambientIntensity`, `darkAura`, `darkAuraStyle`, `convRipple`, `thoughtView`, `permissionIconTone`, `placeholderStyle`, `composerRestyle`, `sidebarRestyle`, `sidebarNavFold`, `sidePanelVerticalTabs`, `ignoreReducedMotion`, `contextGuard`, `prismDockPinned`, `aiEnhancePreset` + Undo, `bubble: "prism"/"aura"`, Context Menu Share Card PNG / Markdown / `/btw`
- **Thought translation** (`off` / `button` / `auto`, uses your own configured OpenAI-compatible endpoint with an inline “Configure AI →” shortcut)
- **Screenshot & annotation studio** (`Alt+S` or composer button: paste/open image, pen, box, arrow, text, undo, insert PNG into composer, copy, download)
- **Sidebar drag-reorder & project partitions** (contiguous-group CSS `order` with Reset order, plus localized project group badges via `::before`)
- **Inline diff toolbar** (`+/-` summary, compact mode toggle, copy diff)
- **Virtualized large file viewer** (for 40+ line / 3KB+ code blocks: line numbers, search with prev/next, jump-to-line, wrap, copy)
- **Additional parity toggles**: **Aurora orb**, **Codex work-timeline flow**, **Effort memory**, **Prism context menu**, **Quick scroll buttons**, **Battery saver**, and **Terminal font**
- **Usage page extra-pool hero rings** (renders live percentage rings on hero tiles even for daily/credit-pool providers without 5h/weekly windows)

**macOS stability tip**: When configuring `launchd` watchers (`WatchPaths` / `StartInterval`) for overlay maintenance, invoke **Node >= 24** (not the Electron app binary with `ELECTRON_RUN_AS_NODE=1`), and run Python guards directly with `/usr/bin/python3` to prevent macOS Launch Constraint Violation (`SIGKILL`) crashes.

**Steam Workshop scenes and 3D pixel stage** · Settings → Prism → Wallpaper & Stage

Choose **Import folder** and select a local Wallpaper Engine project containing `project.json` (typically under `steamapps/workshop/content/431960`). Prism reads MP4/WebM video or up to 12 basic image layers from loose files and `scene.pkg`, including common RGBA and BC1–BC3 TEX textures. Move the pointer for parallax on layers with depth. The panel reports the number of readable layers or **Preview only**. Native shaders, particles and web scripts do not run. Media stays in this browser’s IndexedDB. Use Remove to delete the import.

Choose Small or Large for the island. Drag or use the arrow keys to turn it, then double-click to reset. Motion pauses when the window loses focus. Both features start off.

![Light](docs/assets/pixel-stage-light.png) ![Dark](docs/assets/pixel-stage-dark.png)

<p align="center">
  <img src="docs/assets/demo-shader-world.gif" alt="WebGL2 Obsidian Caustics and Liquid Mica optical worlds with Hold-to-Admire" width="600" />
  <img src="docs/assets/demo-pixel-stage.gif" alt="WebGL2 HD-2D 3D Star Tavern stage animation" width="280" />
</p>
<p align="center">
  <img src="docs/assets/codex-modal-dark.png" alt="Companion Bond and Codex modal" width="430" />
  <img src="docs/assets/share-card-dark.png" alt="2x HiDPI Share Card Studio modal" width="430" />
</p>

Newly wired unmodified GPL-3.0 engines from `RMvdesi/obsidian-prism` (`v1.1.6`): **OKLCH local T3 theme fusion** (`optics-color.js` live-deriving `--ag-wp-prism-0..3` & `--ag-prism-*` modal tokens), **11-locale Share Card Studio** (`context-menu-i18n.js`), **mascot hop physics** (`mascot-hop-transition.js`), **Winter Decor** (knit hats, red-and-gold scarves, snow caps), **Companion Bond & Codex** modal (4 species, 18 encounter entries), **WebGL2 Master Shaders** (`obsidian-caustics`, `liquid-mica`) & procedural optical worlds, **Hold-to-Admire** (`Alt+Shift+V`), **Single-Tilde Guard** (`~50%` safe), **Battery Power Guard**, and **`CSS.highlights` 5-step ink streaming fade**.

<a id="toc"></a>
## Table of contents

- [Why t3code-prism-ui?](#why)
- [Screenshots & demos](#demos)
- [Features](#features)
- [Installation](#installation)
  - [Option A — install with an AI assistant](#ai-install)
  - [Option B — one-command install](#one-command)
  - [Option C — manual install](#manual)
  - [Verify, update, restore, uninstall](#maintenance)
- [Settings](#settings)
- [How it works](#how-it-works)
- [Privacy, compatibility & upgrades](#privacy)
- [Troubleshooting](#troubleshooting)
- [Development](#development)
- [Credits](#credits)
- [License](#license)

<a id="why"></a>
## Why t3code-prism-ui?

T3 Code is fast, local-first and extensible. What it does not ship is the *usage cockpit* many Claude Desktop users are used to: a context-window breakdown with real numbers, per-turn throughput, pooled quota rings, auto-compact controls and a sense of how much you have been working this week.

**t3code-prism-ui** adds exactly those pieces as an overlay on top of [`t3code-enhancer`](https://github.com/Barometer-2002/t3code-enhancer):

- **Measured, never guessed.** Token counts come from what the provider actually reports. Missing data stays pending (`—`) instead of being estimated, and suspect/clamped usage reports are ignored.
- **At home in your theme.** Every panel derives its colours from the active theme's CSS variables and keeps the theme's own ornaments (snow caps, garlands, trees…) intact — the overlay coexists with them instead of replacing them.
- **Local by design.** Settings live in `localStorage`; the new-chat dashboard is computed by a loopback-only service that returns counts, never message text.
- **Safe to upgrade.** If a future T3 Code moves the page anchors, the card, pets and settings panel simply do not render — T3 Code itself keeps working.

<a id="demos"></a>
## Screenshots & demos

<p align="center">
  <img src="docs/assets/demo-context.gif" alt="Opening the Context card, expanding Messages and Token details" width="340" />
</p>
<p align="center"><sub><b>Context card</b> — click a category to expand its activity, and <i>Token details</i> for exact counts.</sub></p>

| Context — dark | Context — light | Remaining quota — dark | Remaining quota — light |
| :---: | :---: | :---: | :---: |
| <img src="docs/assets/context-dark.png" width="170" alt="Context card in dark theme" /> | <img src="docs/assets/context-light.png" width="170" alt="Context card in light theme" /> | <img src="docs/assets/quota-dark.png" width="190" alt="Remaining quota popover in dark theme" /> | <img src="docs/assets/quota-light.png" width="190" alt="Remaining quota popover in light theme" /> |

<p align="center">
  <img src="docs/assets/demo-home.gif" alt="Companions animating on the message box while idle" width="700" />
</p>
<p align="center"><sub>Desk companions on the composer: idle motion, reactions while a turn is streaming, drag to reposition.</sub></p>

<p align="center">
  <img src="docs/assets/demo-prism-settings.gif" alt="Navigating Settings -> Prism, filtering categories, searching, and switching themes" width="760" />
</p>
<p align="center"><sub><b>Settings → Prism</b> — live keyword search, 8 category filters and 11 languages across dark and light themes.</sub></p>

| Multi-pool usage — dark | Multi-pool usage — light |
| :---: | :---: |
| <img src="docs/assets/usage-dark.png" width="410" alt="Sanitized usage page in dark theme" /> | <img src="docs/assets/usage-light.png" width="410" alt="Sanitized usage page in light theme" /> |

| HD-2D 3D Star Tavern stage | Screenshot & annotation studio |
| :---: | :---: |
| <img src="docs/assets/demo-pixel-stage.gif" width="320" alt="WebGL2 HD-2D 3D Star Tavern diorama" /> | <img src="docs/assets/annotate-dark.png" width="460" alt="Screenshot annotation studio with pen, box, arrow and text tools" /> |

<details>
<summary><b>Settings → Prism panel & extras (dark / light)</b></summary>
<p align="center">
  <img src="docs/assets/settings-dark.png" alt="Prism settings in the Appearance page, dark theme" width="380" />
  <img src="docs/assets/settings-light.png" alt="Prism settings in the Appearance page, light theme" width="380" />
</p>
<p align="center">
  <img src="docs/assets/extras-dark.png" alt="Prism extras settings, dark theme" width="380" />
  <img src="docs/assets/extras-light.png" alt="Prism extras settings, light theme" width="380" />
</p>
</details>

| Canvas Prism Rim & WebGL2 Glyph Wave Ripple | Apple Liquid Glass Settings & Search | Model Keyboard Switcher |
| :---: | :---: | :---: |
| <img src="docs/assets/demo-prism-rim-ripple.gif" width="280" alt="Canvas Prism Rim and WebGL2 glyph wave ripple demo" /> | <img src="docs/assets/demo-liquid-glass-settings.gif" width="280" alt="Apple Liquid Glass Settings toolbar demo" /> | <img src="docs/assets/demo-model-keyboard.gif" width="280" alt="Model keyboard quick switcher demo" /> |

| Full Chat + Liquid Glass Dock (dark) | Full Chat + Liquid Glass Dock (light) |
| :---: | :---: |
| <img src="docs/assets/full-dock-dark.png" width="420" alt="Full window Liquid Glass Dock and WebGL2 ripple in dark mode" /> | <img src="docs/assets/full-dock-light.png" width="420" alt="Full window Liquid Glass Dock in light mode" /> |

| Liquid Glass Settings (dark) | Liquid Glass Settings (light) |
| :---: | :---: |
| <img src="docs/assets/full-settings-dark.png" width="420" alt="Full window Liquid Glass Settings in dark mode" /> | <img src="docs/assets/full-settings-light.png" width="420" alt="Full window Liquid Glass Settings in light mode" /> |

> Screenshots & GIFs are real T3 Code session captures with unblurred model names; personal/workspace details are sanitized. Try the interactive **Before / After drag sliders** on the [Official Website](https://alexliaopoly.github.io/t3code-prism-ui/#compare).

<a id="features"></a>
## Features

### Context window card

The header of the context popover is a Claude Desktop–style segmented meter, followed by a category list, turn statistics and the auto-compact controls.

- **Measured-only breakdown.** Categories (Messages, Memory files, System tools, Skills, MCP tools, System prompt, MCP server instructions, Custom agents, deferred groups, Free space…) show measured tokens when the provider reports them, otherwise recorded event counts with units (`4 messages`, `9 calls`, `0 reads`). Unreported rows show `—`; nothing is estimated from text length or guessed from a model name.
- **Expandable activity.** Click a category to reveal its activity inline; expand **Token details** for exact counts (`Context in use`, `Free space`, …). **Turns & steps** and **Turn duration** live below (live-ticking while a turn runs).
- **Explicit cache scope.** Per-step reports are labelled **Cached context / New input**; cumulative multi-turn aggregates are labelled **Total cached input / Total new input**. Corrupted or clamped ACP `turnTokenUsage` values (for example `cachedInputTokens === inputTokens` or `reasoningTokens === outputTokens` on a text reply) are detected and suppressed so fake 100 % cache hits never appear.
- **Compaction-aware.** After a compaction, pre-compaction snapshots are excluded and stale entries are dropped from the session's turn history.

### Throughput popover

Live step-level speed sampling, completed turns (including `partial` reports that pass sanity checks), a 5-turn rolling window, overall weighted rate, per-turn TTFT and cache hit rate. Empty cells are hidden instead of showing `—`.

### Multi-pool concentric quota rings

Dual concentric SVG rings for short/long (`5h` / `7d`) pairs, a separate row per quota pool (for example a Gemini pool and a shared Claude/GPT pool), and an **Active** / **当前** badge on the pool in use. Colours follow the theme; container queries keep everything readable down to narrow composer widths; popovers open with `initialFocus: false` so no stray focus ring appears.

### Per-thread auto-compact controls

At the bottom of the context card: thresholds `Auto`, `75 %`, `80 %`, `85 %`, `90 %` stored per thread in `localStorage`, plus a queueable **Compact now** button wired to T3's native `/compact` queue. `Auto` follows the provider's own default; a local threshold only fires on real provider-reported usage. When the current provider does not support compaction, the status reads `Unavailable` and the controls are disabled gracefully.

### Usage-limit reset fallback & `/usage` overview

- When a usage-limit banner arrives with `resetAt: null`, the expected reset time is filled in from the provider's own active quota windows.
- `src/usage-by-account-ui.mjs` upgrades the `/usage` page: numeric epoch-millisecond `resetsAt` values, untouched 100 % pools labelled `满额（使用后计时）`, best-account recommendation and a responsive layout.

### New-chat stats card

A quiet card on the new-chat screen summarising this computer's T3 Code activity: **Sessions, Messages, Total tokens, Active days, Current streak, Longest streak, Peak hour, Favorite model**, plus a heatmap. Switch between **Overview** and **Models**, and between **All / 30d / 7d**. The numbers are computed on demand by `server/prism_stats.py` from the local T3 database — read-only, counts only, never message text. Hide the card, the heatmap or the footer line in settings.

### Desk pet & Obsidian Prism companions

<p align="center">
  <img src="docs/assets/hero-dark.png" alt="Companions on the message box" width="640" />
</p>

- **Companions** vendored from [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) by [@RMvdesi](https://github.com/RMvdesi) (GPL-3.0): `Clawd + Cat`, `Clawd`, `Cat`, `Dragon`, `Whale`, `All four`, `Four + minis`, or the classic `Simple` pixel pet. They sit on the message box, animate while idle and while a turn is streaming, can be dragged, and respect the system *reduce motion* preference.
- **Classic pixel pet**: crab, cat, dog, bunny, penguin, ghost or robot; choose theme/coral/blue/green/gray/custom colour, `S / M / L` size, animation on/off. Drag it along the message box and click it to hear a line; give it a name and choose whether speech bubbles are shown, or show it on every chat / new chat only. Speech frequency is selectable: Often, Normal or Quiet. It answers when you click it, speaks up when a turn starts or finishes, and greys out the frequency row while speech bubbles are off.
- **Personal touches**: time-of-day greeting with your name, or original T3 title; UI language follows the app, 中文 or English.

### Appearance settings & Prism extras

Everything lives in **Settings → Appearance → Prism** (see the table in [Settings](#settings)). Panels, controls and category colours are built from the current theme's variables, so they match dark, light and custom themes.

**Extras** are all off by default and can be mixed freely:

- **Aura** — a soft glow behind the message box (Obsidian Prism), off / while replying / always.
- **Smooth caret** — the text cursor glides inside the message box.
- **Quote selection** — select text in a chat to quote it into the composer.
- **Chat font** (default / system / serif / rounded / mono) and **code font** (Menlo / Monaco / JetBrains Mono / Fira Code, if installed).
- **Corners** (theme / sharp / soft / round) and **your messages** bubble style (theme / outline / tint / plain).
- **Wallpaper** — your own picture (under 2 MB) with a dim slider.
- **Custom CSS** — up to 8,000 characters, applied on this device only.
- **Theme store** — preview cards for the classic Prism palettes and the Borealis ceramic pack; theme decorations stay.
- **Model keyboard** (flat or 3D keycaps, `Alt+M`) — every model as a key grid; it switches through T3's own picker.
- **Prism dock** (`Alt+P`) — a right-side drawer with the theme store and these settings.
- **Video wallpaper** — MP4/WebM under 80 MB, kept in this browser, muted and looping.
- **Turn jumping** (`Alt+↑/↓`) and a **sticky code header**.
- The right panel and in-app browser are T3's own (**Settings → Browser → Open links in**); the dock links there.
- **Interface font** and **fold long code** (blocks of 48+ lines get a fold button; nothing is cut).
- **Model helpers** (bring your own OpenAI-compatible endpoint): translate a selection, improve your draft (you confirm before it replaces anything), and three follow-up ideas after a reply. Off by default; nothing is sent until you enter an address and model **and** switch a helper on.
- **Settings file** — export `prism-settings.json` and import it on another computer; **Restore extras** returns everything to defaults.

### Cache-busting import map helper

`src/apply-prism-importmap.cjs` is an optional ASAR post-processing helper that injects a `<script type="importmap" data-t3e-prism>` for `ChatView-*.js` and `usagePagePreferences-*.js`, so cached browser/desktop tabs pick up rebuilt chunks immediately.

<a id="installation"></a>
## Installation

> **What this repository is:** an overlay for [`t3code-enhancer`](https://github.com/Barometer-2002/t3code-enhancer), installed by copying its source files into an enhancer source directory and rebuilding/re-applying the enhancer bundle. It is **not** a standalone T3 Code plugin and it does not replace T3 Code or the enhancer.

### Prerequisites

- **T3 Code** desktop app (currently aligned with **0.1.18**).
- A local **t3code-enhancer** source directory (download a release from [Barometer-2002/t3code-enhancer](https://github.com/Barometer-2002/t3code-enhancer) and follow its README if you have not installed it yet). The enhancer version must match your T3 Code version.
- **Node.js 18+**, **Python 3.9+** (local stats service), and a POSIX shell for `install.sh` (macOS, Linux, or Git Bash on Windows).
- No credentials, API keys, provider bridges or host configuration are needed or stored.

The installer is designed to be run before you re-apply the enhancer bundle:

1. Have `t3code-enhancer` installed or unpacked somewhere your user can write to.
2. Put the overlay into the enhancer source directory.
3. **Quit T3 Code completely** (including the tray icon), re-apply the enhancer bundle, then relaunch T3 Code.

<a id="ai-install"></a>
### Option A — install with an AI assistant (recommended)

Copy the prompt below and hand it to your coding agent (Claude Code, Codex, Cursor, Windsurf, OpenCode, …). It already contains the order of operations and the safety rules. Translations of this prompt (简体中文, 繁體中文, 日本語, 한국어) are in [`docs/ai-install.md`](docs/ai-install.md).

```text
Install the t3code-prism-ui overlay for T3 Code on this computer.

Context: t3code-prism-ui is an overlay for t3code-enhancer, not a replacement for T3 Code or the
enhancer. Work carefully and report what you changed.

1. Read this repository's README and install.sh first.
2. Check prerequisites: Node.js 18+, Python 3.9+, T3 Code desktop, and a local t3code-enhancer
   source directory (https://github.com/Barometer-2002/t3code-enhancer, release matching the
   installed T3 Code version). If the enhancer is not installed yet, install it first following
   its README, then continue here.
3. In this repository run `node --test test/prism.test.mjs` and confirm all 34 tests pass.
4. From the repository root run `./install.sh <path-to-t3code-enhancer-source>`. Use
   `--no-companions` only if I explicitly ask for the lightweight install without companion assets.
5. On macOS the installer registers the loopback-only stats service (127.0.0.1:18482) as a
   LaunchAgent. On other systems start `python3 server/prism_stats.py` in the background or add
   it to my autostart.
6. To apply the overlay, make sure T3 Code is fully quit (including the tray icon), then in the
   enhancer source directory run `node cli.cjs install` (or `node cli.cjs repair` for an existing
   installation), and relaunch T3 Code.
7. Verify: `node scripts/install-overlay.mjs --enhancer-dir <path> --check` must print `OK` for
   all four files (add `--no-companions` if you installed that way). Then open T3 Code →
   Settings → Appearance and confirm the "Prism" section appears at the bottom.

Do not edit ~/.t3/userdata/settings.json or any T3 Code provider settings. Do not overwrite
non-Prism local changes in the enhancer directory; keep the timestamped backups in
.prism-ui-backups/. If an upgrade or rebuild step needs a decision, ask me instead of forcing it.
```

<a id="one-command"></a>
### Option B — one-command install (macOS / Linux / Git Bash)

```bash
git clone https://github.com/AlexLIAOPOLY/t3code-prism-ui.git
cd t3code-prism-ui
./install.sh /path/to/t3code-enhancer
```

`install.sh` checks that `node` and `python3` exist, runs the unit tests, then:

- copies the four overlay files into the enhancer source directory, keeping a timestamped backup of the previous files in `.prism-ui-backups/`;
- applies the GPL-3.0 companions from `vendor/obsidian-prism/` while installing (pass `--no-companions` to leave them out);
- writes `local-overlay.json` next to the enhancer directory (outside it) as a protection manifest for wrapper scripts (`--protect`);
- on macOS, installs the stats service LaunchAgent `io.github.t3code-prism-ui.stats` (loopback `127.0.0.1:18482`). Elsewhere, start it yourself with `python3 server/prism_stats.py`.

Then **fully quit T3 Code** and re-apply the enhancer bundle from the enhancer source directory:

```bash
cd /path/to/t3code-enhancer
node cli.cjs repair        # existing enhancer install
# or: node cli.cjs install # first-time enhancer install
```

Relaunch T3 Code and open **Settings → Appearance**. The **Prism** sections appear at the bottom.

<a id="manual"></a>
### Option C — manual install (also for Windows PowerShell)

```bash
# 1. Unit tests (no T3 Code installation required)
node --test test/prism.test.mjs

# 2. Apply the overlay (creates timestamped backups in <enhancer>/.prism-ui-backups/)
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --apply --protect

# 3. Stats service for the new-chat card
python3 server/install_service.py     # macOS only: LaunchAgent at login
# on Windows / Linux run it in the background or add it to your autostart:
#   python3 server/prism_stats.py
```

On Windows PowerShell, run the same `node` commands directly (`node .\scripts\install-overlay.mjs --enhancer-dir C:\path\to\t3code-enhancer --apply --protect`) and start `python server\prism_stats.py` in a terminal. Then quit T3 Code and run `node cli.cjs repair` inside the enhancer directory as above.

**Files written into the enhancer source directory**

| This repository | Destination in `t3code-enhancer` | What it provides |
| --- | --- | --- |
| `src/usage-rings-ui.mjs` | `lib/runtime/usage-rings-ui.mjs` | Context card, throughput, quota rings, auto-compact, stats card, pets, settings & extras |
| `src/usage-rings.cjs` | `lib/patches/usage-rings.cjs` | Enhancer patch wiring for the above |
| `src/usage-by-account-ui.mjs` | `lib/runtime/usage-by-account-ui.mjs` | `/usage` account overview |
| `src/usage-by-account.cjs` | `lib/patches/usage-by-account.cjs` | Enhancer patch wiring for account usage |

<a id="maintenance"></a>
### Verify, update, restore, uninstall

```bash
# Verify the enhancer directory matches this repository
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --check
# If you installed with --no-companions, pass the same flag:
#   node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --check --no-companions

# Update the overlay from the latest GitHub Release (SHA-256 verified)
node scripts/update-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --apply --rebuild
# Or update from a git checkout:
git pull
./install.sh /path/to/t3code-enhancer

# Restore the previous enhancer files from the latest backup
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --restore

# Uninstall everything
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --restore
python3 server/install_service.py --uninstall      # macOS stats LaunchAgent
# then: quit T3 Code, run `node cli.cjs repair` in the enhancer directory, relaunch
```

- **T3 Code upgrades:** follow the enhancer's own upgrade notes first (`node cli.cjs status`, then `node cli.cjs repair` after quitting T3 Code), then re-run `./install.sh /path/to/t3code-enhancer` if the enhancer source was replaced.
- **Enhancer upgrades:** re-run `./install.sh` after replacing the enhancer source directory. `--protect` writes the `local-overlay.json` manifest next to the enhancer directory so wrapper scripts that honour it can hold automatic upstream overwrites.
- **No companion assets:** `./install.sh /path/to/t3code-enhancer --no-companions` (or add `--no-companions` to `install-overlay.mjs`) keeps the vendored Obsidian Prism companion files out of the install; the companions and their depending extras stay unavailable, everything else works.

<a id="settings"></a>
## Settings

Open **Settings → Appearance → Prism**. The first group controls the card, pets and local language (stored in `localStorage` under `t3e-prism-landing`).

| Setting | Options | Default | Notes |
| --- | --- | --- | --- |
| Language | Auto / 中文 / English | Auto | Language of the card, pet and Prism settings |
| New chat greeting | Original / By time / Hidden | Original | *By time* replaces the new-chat title with a time-of-day greeting and your name |
| Your name | text | empty | Used in the greeting and by the pet |
| New chat stats card | On / Off | On | Activity on this computer |
| Default range | All / 30d / 7d | All | Starting range for the stats card |
| Heatmap color | Theme / Blue / Green / Orange / Purple | Theme | *Theme* follows the current theme colour |
| Heatmap | On / Off | On | Show or hide the heatmap inside the card |
| Footer line | On / Off | On | The small line at the bottom of the card |
| Desk pet | On / Off | On | Drag along the message box; click to hear from it |
| Companions | Clawd + Cat / Clawd / Cat / Dragon / Whale / All four / Four + minis / Simple | Clawd + Cat | [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) companions (GPL-3.0); requires an install that includes companions |
| Character | Crab / Cat / Dog / Bunny / Penguin / Ghost / Robot | Crab | Classic pixel pet (shown when companions are unavailable or set to Simple) |
| Pet name | text | empty | |
| Speech bubbles | On / Off | On | |
| Speech frequency | Often / Normal / Quiet | Normal | How often the pet speaks while bubbles are on; disabled while speech bubbles are off |
| Pet color | Theme / Coral / Blue / Green / Gray / Custom | Theme | Custom colour opens a colour picker |
| Size | S / M / L | M | |
| Animation | On / Off | On | Also disabled when the system *reduce motion* setting is on |
| Show pet in | All chats / New chat only | All chats | |

**Prism extras** live in the second group (stored under `t3e-prism-extras`). All are off/default unless changed:

| Setting | Options | Default | Notes |
| --- | --- | --- | --- |
| Aura | Off / While replying / Always | Off | Soft glow behind the message box (Obsidian Prism) |
| Smooth caret | On / Off | Off | Gliding text cursor in the message box |
| Quote selection | On / Off | Off | Select text in a chat to quote it into your message |
| Chat font | Default / System / Serif / Rounded / Mono | Default | |
| Code font | Default / Menlo / Monaco / JetBrains / Fira | Default | Uses the font if it is installed |
| Corners | Theme / Sharp / Soft / Round | Theme | |
| Your messages | Theme / Outline / Tint / Plain | Theme | Bubble style for your own messages |
| Wallpaper | image + dim slider | none | Image must be under 2 MB |
| Theme store | preview cards | Current theme | Light themes apply in light mode, dark ones in dark mode |
| Model keyboard | Off / Flat / 3D keys | Off | `Alt+M` |
| Prism dock | On / Off | Off | `Alt+P` |
| Jump between turns | On / Off | Off | `Alt+↑` / `Alt+↓` |
| Sticky code header | On / Off | Off | |
| Video wallpaper | MP4 / WebM file | none | Under 80 MB; not included in the settings file |
| Interface font | Default / System / Serif / Rounded / Mono | Default | |
| Fold long code | On / Off | Off | Blocks of 48+ lines |
| Translate selection | On / Off | Off | Sends the selected text to your endpoint |
| Improve my prompt | On / Off | Off | Sends your draft; confirm before replacing |
| Follow-up ideas | On / Off | Off | Sends the last exchange after each reply |
| Model address / name / API key | text | empty | `https://…/v1`, or `http://127.0.0.1…`. The key stays on this device and is never exported |
| Custom CSS | textarea | empty | Up to 8,000 characters; applied on this device only |
| Settings file | Export / Import | — | Exports `prism-settings.json` (`{ prism, extras }`); import reloads the page |
| Restore extras | button | — | Resets the extras group to defaults |

- **Restore defaults** under the first group resets `t3e-prism-landing`.
- The auto-compact threshold is stored **per thread** in `localStorage`, separately from both groups above.
- Language names, setting labels and values are translated between English and 中文 automatically.

<a id="how-it-works"></a>
## How it works

1. `install.sh` / `install-overlay.mjs` composes `src/usage-rings-ui.mjs` with the vendored files from `vendor/obsidian-prism/` (unless `--no-companions`) and writes the result into the matching `lib/runtime` and `lib/patches` slots of the enhancer source directory.
2. You rebuild/re-apply the enhancer bundle (`node cli.cjs install` or `repair`), which repackages T3 Code's ASAR with the enhancer and this overlay.
3. At runtime the overlay finds the anchors it needs in T3 Code's DOM (composer, context trigger, usage page, Appearance page). If an anchor is missing — for example after a T3 redesign — that piece simply does not mount.
4. The new-chat stats card asks `server/prism_stats.py` on `127.0.0.1:18482` (`/activity`) for whole-thread counts. The service reads the local T3 database in read-only mode, checks `Host` and `Origin` and returns counts only — never message bodies. It is bound to loopback, so phones and other devices cannot reach it.

**Repository layout**

```text
src/        overlay modules (UI + enhancer patch wiring, import-map helper)
vendor/     Obsidian Prism files (GPL-3.0; LICENSE, NOTICE, THIRD_PARTY_NOTICES preserved)
server/     loopback-only stats service + macOS LaunchAgent installer
scripts/    install-overlay.mjs (apply / check / restore)
test/       standalone unit tests (node --test)
docs/       AI install prompts and README screenshots
install.sh  one-command installer
```

<a id="privacy"></a>
## Privacy, compatibility & upgrades

- **Local by default.** No telemetry or analytics. An optional GitHub Releases update check (`Settings → Prism → Auto-check updates`) queries only `api.github.com` for new releases and can be turned off at any time. Settings stay in browser/desktop `localStorage`; the stats service listens on `127.0.0.1` only and is read-only.
- **Your data stays yours.** This repository contains no personal credentials, tokens, provider bridges, or host configuration.
- **Theme aware.** Panels use the active theme's CSS variables and copy the live theme's panel trim (for example a snow cap) so theme ornaments stay visible and are never replaced. Category colours are derived from the theme.
- **Graceful degradation.** Missing DOM anchors, an older/newer T3 layout or a disabled stats service only hides the affected piece; T3 Code keeps working.
- **Current alignment:** T3 Code **0.1.18** with the matching `t3code-enhancer` release. After upgrading T3 Code or the enhancer, follow the enhancer's repair flow and re-run this repository's installer.
- **Companions are GPL-3.0.** See [License](#license) and `vendor/obsidian-prism/NOTICE` for the exact terms.

## macOS desktop app: keychain prompt after an update

Patching the desktop app re-signs it ad-hoc, so macOS asks once for your login password to let **T3 Code** read `t3code Safe Storage`. Type it and choose **Always Allow**. Until you do, the window stays on the splash screen. This repeats after each overlay or app update.

<a id="troubleshooting"></a>
## Troubleshooting

| Symptom | What to check |
| --- | --- |
| **No Prism section in Appearance** | Was the enhancer bundle re-applied after installing? Fully quit T3 Code (including the tray icon), run `node cli.cjs repair` in the enhancer directory, relaunch. Check `node scripts/install-overlay.mjs --enhancer-dir <dir> --check` prints `OK` for all four files. |
| **`--check` prints `DIFF` right after a successful install** | Pass the same `--no-companions` flag you installed with. |
| **New-chat card is missing or shows no numbers** | The stats service is not running. macOS: `python3 server/install_service.py` (or check LaunchAgent `io.github.t3code-prism-ui.stats`). Other systems: `python3 server/prism_stats.py`. The card only reads activity from *this computer*. |
| **Context card shows `—` / pending** | The current provider has not reported tokens for that category yet; the overlay does not estimate. |
| **Auto-compact thresholds are greyed out (`Unavailable`)** | The current provider/thread does not support compaction; `Auto` remains valid. |
| **Companions do not appear** | The install was made with `--no-companions`, or the vendored files are not bundled. Re-run `./install.sh <enhancer-dir>` without that flag. |
| **Everything vanished after a T3 Code update** | An upstream update usually overwrites the patched app. Quit T3 Code, follow the enhancer's `repair` steps, then re-run this installer. |

<a id="development"></a>
## Development

```bash
node --test test/prism.test.mjs                  # 34 tests, no T3 Code needed
node scripts/install-overlay.mjs --help          # installer options
```

Tests cover context totals, measured partitions, suspect-usage detection, throughput/TTFT, compaction thresholds and reset fallback, multi-pool rings, `/usage` grouping, turn deduplication and the no-estimate rules. Please keep these passing before opening a PR.

<a id="credits"></a>
## Credits

- **[t3code-enhancer](https://github.com/Barometer-2002/t3code-enhancer)** by Barometer-2002 — the T3 Code UI/UX enhancer this overlay extends.
- **[Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)** by [@RMvdesi](https://github.com/RMvdesi) — primary reference and source of the 31 unmodified GPL-3.0 engines vendored in `vendor/obsidian-prism/` (Canvas Prism Rim, `optics-color`, `optics-dna`, `home-plaque`, `vial-core`, `annotation-basket`, WebGL2 Glyph Wave Ripple, `conv-aura`, `crystal-prism-core`, `motion-engine`, `master-shaders`, `wallpaper-procedural`, `wallpaper-admire`, HD-2D Star Tavern `octopath-stage-webgl` + `tavern-atlas-data`, `dual-mascot-rig`, `mascot-hop-transition`, `mascot-winter-decor`, `mascot-bond-core` + `i18n` + `codex-ui`, `context-menu-i18n`, `context-menu-share-card`, `smooth-caret`, `middle-autoscroll`, `strict-input-focus`, `markdown-single-tilde-guard`, `battery-power-guard`, `tool-step-verbs`, `inline-diff-syntax`, `reduced-motion-guard`). Its `LICENSE`, `NOTICE` and `THIRD_PARTY_NOTICES.md` are preserved verbatim.
- **[T3 Code](https://github.com/pingdotgg/t3code)** — the desktop app this overlay targets.
- Context card layout inspired by Claude Desktop's context meter.

Not affiliated with Anthropic, Google, T3 Code, or t3code-enhancer.

<a id="license"></a>
## License

- **This repository** is released under the **[GNU General Public License v3.0](LICENSE)** (**GPL-3.0-only**), the same license as Obsidian Prism.
- **`vendor/obsidian-prism/`** keeps the upstream **GPL-3.0-only** license and notices; see [`vendor/obsidian-prism/LICENSE`](vendor/obsidian-prism/LICENSE), [`NOTICE`](vendor/obsidian-prism/NOTICE) and [`THIRD_PARTY_NOTICES.md`](vendor/obsidian-prism/THIRD_PARTY_NOTICES.md).
- The overlay and the vendored Obsidian Prism engines are distributed together under **GPL-3.0-only**. `./install.sh <enhancer-dir> --no-companions` is an optional lightweight mode that leaves out companion assets; the repository remains GPL-3.0-only.
