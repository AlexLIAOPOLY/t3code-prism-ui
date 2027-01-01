# Vendored from Obsidian Prism

The following 31 modules are copied unmodified from [RMvdesi/obsidian-prism](https://github.com/RMvdesi/obsidian-prism) (`v1.1.6`) by @RMvdesi, licensed under GPL-3.0-only (see `LICENSE`, `NOTICE`, and `THIRD_PARTY_NOTICES.md`):

- `mascot-winter-decor.js` — winter knit hats, red-and-gold scarves, claw snow caps & shoulder snow dust for pixel companions
- `mascot-bond-i18n.js` — localized copy for the Companion Bond & Codex modal
- `mascot-bond-core.js` — petting hearts, bond EXP, levels & species encounter store
- `mascot-codex-ui.js` — Companion Bond & Codex interactive modal UI
- `mascot-hop-transition.js` — squash-and-stretch hop transition physics hooked by `dual-mascot-rig.js`
- `dual-mascot-rig.js` — companion sprites, poses, animations & habitat modes
- `ripple-core.js` — WebGL2/2D matrix glyph wave field, drifting nebula & horizon glow shader
- `smooth-caret.js` — gliding composer caret engine
- `middle-autoscroll.js` — middle-click autoscroll controller
- `strict-input-focus.js` — strict input focus guard
- `optics-color.js` — OKLCH optical color science for deriving local T3 theme spectrum stops
- `prism-rim-canvas.js` — high-DPI specular prism rim & glass cursor reflection controller
- `motion-engine.js` — analytical damped spring physics & micro-interactions
- `conv-aura.js` — conversation optical-phase aura state machine
- `crystal-prism-core.js` — WebGL2 GLSL ES 3.00 4-glint refractive crystal bar
- `tavern-atlas-data.js` — HD-2D Star Tavern pixel art texture atlas
- `octopath-stage-webgl.js` — WebGL2 HD-2D Octopath-style 3D Star Tavern diorama renderer
- `master-shaders.js` — WebGL2 GLSL ES 3.00 Obsidian Caustics & Liquid Mica optical worlds
- `wallpaper-procedural.js` — procedural optical worlds (Obsidian Facets, Monolith Meridian) & atmosphere dust layer
- `context-menu-i18n.js` — 11-locale i18n dictionary for Share Card Studio & context menu
- `context-menu-share-card.js` — interactive HiDPI share card canvas studio & Markdown exporter
- `markdown-single-tilde-guard.js` — protects single-tilde tokens (e.g. `~50%`) from unintended `<del>` strikethrough
- `battery-power-guard.js` — `navigator.getBattery()` adaptive low-power motion guard
- `wallpaper-admire.js` — Hold-to-Admire (`Alt+Shift+V` / double-click background) wallpaper showcase controller
- `tool-step-verbs.js` — localized tool step verbs
- `inline-diff-syntax.js` — source syntax highlighting
- `reduced-motion-guard.js` — reduced motion preference integration
- `optics-dna.js` — (`vendor/wallpaper/optics-dna.js`) wallpaper visual DNA palette & fallback analyzer
- `home-plaque.js` — (`vendor/wallpaper/home-plaque.js`) Home minimalist wallpaper gallery plaque controller
- `vial-core.js` — (`vial-core.js`) physical liquid water-vial context gauge renderer & physics
- `annotation-basket.js` — (`src/runtime/annotation-basket.js`) shared multi-item visual & diff annotation basket dock

2027-01-01: at install time each file is wrapped in a function scope and bundled into the T3 overlay module. The host layout, local T3 theme fusion, and controls around it are written separately. The whole repository (overlay + vendored engines) is distributed under GPL-3.0-only, matching Obsidian Prism. This project is not an official Obsidian Prism release.
