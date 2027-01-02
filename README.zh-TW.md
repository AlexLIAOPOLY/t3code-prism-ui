<p align="center">
  <img src="docs/assets/logo.svg" alt="t3code-prism-ui logo" width="76" height="76" />
</p>

# t3code-prism-ui

**類 Claude Desktop 的上下文佔用條、多配額池同心環、即時吞吐、本機新會話統計卡片與桌寵夥伴 —— 為 [T3 Code](https://github.com/pingdotgg/t3code) 打造的佈景主題自適應介面增強層。**

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0--only-6c47ff?style=flat-square" alt="授權：GPL-3.0-only" /></a>
  <img src="https://img.shields.io/badge/T3%20Code-0.1.18-4c8bf5?style=flat-square" alt="T3 Code 0.1.18" />
  <img src="https://img.shields.io/badge/Node.js-%E2%89%A518-3c873a?style=flat-square&logo=node.js&logoColor=white" alt="Node.js 18+" />
  <img src="https://img.shields.io/badge/Python-3.9%2B-3776ab?style=flat-square&logo=python&logoColor=white" alt="Python 3.9+" />
  <img src="https://img.shields.io/badge/platform-macOS%20%7C%20Linux%20%7C%20Windows-555555?style=flat-square" alt="平台：macOS、Linux、Windows" />
  <img src="https://img.shields.io/badge/tests-34%20passing-2ea44f?style=flat-square" alt="測試：34 項通過" />
  <a href="https://alexliaopoly.github.io/t3code-prism-ui/"><img src="https://img.shields.io/badge/website-live-0a84ff?style=flat-square" alt="官方網站" /></a>
  <a href="https://github.com/AlexLIAOPOLY/t3code-prism-ui/stargazers"><img src="https://img.shields.io/github/stars/AlexLIAOPOLY/t3code-prism-ui?style=flat-square&color=f5b301" alt="GitHub Stars" /></a>
  <img src="https://img.shields.io/github/last-commit/AlexLIAOPOLY/t3code-prism-ui?style=flat-square" alt="最近提交" />
  <a href="https://github.com/AlexLIAOPOLY/t3code-prism-ui/releases/latest"><img src="https://img.shields.io/github/v/release/AlexLIAOPOLY/t3code-prism-ui?style=flat-square&color=6c47ff" alt="最新版本" /></a>
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <b>繁體中文</b> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="https://alexliaopoly.github.io/t3code-prism-ui/"><b>🌐 官方網站</b></a>
</p>

<p align="center">
  <a href="https://github.com/AlexLIAOPOLY/t3code-prism-ui/stargazers"><b>⭐ 在 GitHub 點個 Star</b></a> · <a href="https://alexliaopoly.github.io/t3code-prism-ui/">🌐 官方網站</a> · <a href="docs/promo-kit.md">📣 分享給朋友</a>
</p>

> **v1.0.8 新特性（2027-01-02）**：桌寵系統全面升級 —— 貼頭 Q 彈聊天氣泡、快捷互動列（`Alt+Shift+C`：餵甜甜圈 / 餵咖啡 / 才藝 / 疊疊樂 / 小憩 / 擺件 / 圖鑑）、9 組斜線指令微劇場、動態陣營交接、即時環境聯動；同時根治設定頁與對話時間線的自動捲動 / 跳動問題。

<p align="center">
  <img src="docs/assets/hero-dark.png" alt="T3 Code 新會話畫面：Prism 統計卡片、Obsidian Prism 夥伴與輸入框" width="880" />
</p>
<p align="center"><sub>真實 T3 Code 會話截圖：新會話統計卡片、輸入框上方的夥伴與訊息框。<a href="docs/assets/hero-light.png">查看淺色主題截圖 →</a></sub></p>

---

> **致謝與溯源：** 本專案的主要光學特效、WebGL2 著色器、HD-2D 3D 星辰酒館、桌寵羈絆與圖鑑、分享卡片工坊與物理動效均**參考並直接移植自 [Obsidian Prism（`RMvdesi/obsidian-prism`）](https://github.com/RMvdesi/obsidian-prism)**（GPL-3.0，直裝 31 個原版未改動引擎），並與本地 T3 Code 佈景主題（`--app-theme-*` 與雪帽紋樣）深度融合。

**直裝 31 個原版 Obsidian Prism 引擎、獨立設定入口「設定 → Prism」、11 種語言與即時額度圓環**

在「設定」左側欄點擊 **Prism**（位於「外觀」正下方，原本「外觀」頁內亦保留），提供精簡無冗詞介面、**吸頂捲動聯動導覽列**與**原地更新零閃爍不回頂**體驗，支援即時關鍵字搜尋與 **11 種語言 + 跟隨應用**。相容桌面端（`t3code://app`）、本機、區網、Tailscale 與手機視口；新會話統計卡片自動繼承主題原生 `--card` 配色與邊框裝飾，並鎖定原生上下文上限避免 `512K` / `1M` 來回跳動。

新增擴充（預設關閉、異常隔離、不更動 React DOM）：Apple 液態玻璃設定工具列與主題原生液態玻璃 Dock（`Alt+P` / `Alt+Shift+P`、拖曳調寬、釘選、8 大分類 `1–8`）、高分屏 Canvas 棱鏡邊框與 WebGL2 字符波紋、macOS 中文字型棧（圓體／宋體／楷體／SF Mono）與自訂字型、彈窗不遮隱卡片與桌寵、零閃爍淡化滑塊、完整 Obsidian Prism 對齊開關（極光、氣泡、分享卡片、右鍵選單、AI 增強預設與復原）、思維鏈翻譯、框選截圖批注（`Alt+S`）、側欄對話拖曳排序、內聯 Diff 工具列、虛擬捲動大檔案檢視器。更多前後拖曳對比圖與 6 組動圖請見[官方網站](https://alexliaopoly.github.io/t3code-prism-ui/#compare)。macOS `launchd` 監聽請使用 **Node >= 24**，Python 守護直接執行 `/usr/bin/python3`。

**Steam 場景桌布與 3D 像素舞台** · 設定 → Prism → 桌布與舞台

匯入含 `project.json` 的 Wallpaper Engine 資料夾。支援影片、最多 12 個基本圖層及部分 `scene.pkg`。無法讀取圖層時會標明僅顯示預覽圖。不執行指令碼或原生特效。拖曳浮島即可旋轉，按兩下復位。兩項預設關閉。

![Light](docs/assets/pixel-stage-light.png) ![Dark](docs/assets/pixel-stage-dark.png)

<a id="toc"></a>
## 目錄

- [為什麼選擇 t3code-prism-ui？](#why)
- [截圖與示範](#demos)
- [功能特色](#features)
- [安裝](#installation)
  - [方式 A — 讓 AI 助手幫你安裝](#ai-install)
  - [方式 B — 一行命令安裝](#one-command)
  - [方式 C — 手動安裝](#manual)
  - [驗證、更新、還原與卸載](#maintenance)
- [設定](#settings)
- [運作原理](#how-it-works)
- [隱私、相容性與升級](#privacy)
- [常見問題排解](#troubleshooting)
- [開發](#development)
- [致謝](#credits)
- [授權](#license)

<a id="why"></a>
## 為什麼選擇 t3code-prism-ui？

T3 Code 快速、以本機為優先，也足夠可擴充。但它沒有內建許多 Claude Desktop 使用者早已習慣的*用量駕駛艙*：依真實資料拆分的上下文佔用、每輪吞吐速率、多配額池同心環、自動壓縮控制，以及「這週我到底用了多少」的直觀感受。

**t3code-prism-ui** 正是把這些能力作為 [`t3code-enhancer`](https://github.com/Barometer-2002/t3code-enhancer) 之上的覆蓋層補齊：

- **只呈現實測，絕不編造。** 權杖數只來自供應商真實上報。缺少資料時保持「待上報」（`—`），絕不估算；可疑或被截斷的用量上報會被識別並忽略。
- **與佈景主題和諧共存。** 所有面板的顏色都由目前主題的 CSS 變數推導，並保留主題自帶的裝飾（雪頂、彩燈、聖誕樹……）——新介面與它們並存，而不是被蓋掉。
- **本機優先。** 設定儲存在 `localStorage`；新會話統計卡片由只監聽回環位址的本機服務計算，只回傳計數，絕不回傳訊息內文。
- **升級也安全。** 如果未來的 T3 Code 改變了頁面結構、找不到掛載錨點，卡片、桌寵與設定區就乾脆不顯示——T3 Code 本身照常運作。

<a id="demos"></a>
## 截圖與示範

<p align="center">
  <img src="docs/assets/demo-context.gif" alt="開啟 Context 卡片，展開 Messages 與 Token details" width="340" />
</p>
<p align="center"><sub><b>Context 卡片</b> —— 點擊分類就地展開活動明細，展開 <i>Token details</i> 查看精確計數。</sub></p>

| Context — 深色 | Context — 淺色 | 剩餘配額 — 深色 | 剩餘配額 — 淺色 |
| :---: | :---: | :---: | :---: |
| <img src="docs/assets/context-dark.png" width="170" alt="深色主題下的 Context 卡片" /> | <img src="docs/assets/context-light.png" width="170" alt="淺色主題下的 Context 卡片" /> | <img src="docs/assets/quota-dark.png" width="190" alt="深色主題下的剩餘配額浮層" /> | <img src="docs/assets/quota-light.png" width="190" alt="淺色主題下的剩餘配額浮層" /> |

<p align="center">
  <img src="docs/assets/demo-home.gif" alt="夥伴在輸入框上方待機時的動畫" width="700" />
</p>
<p align="center"><sub>輸入框上的桌寵夥伴：待機動畫、回覆進行中的回饋，可拖曳擺放。</sub></p>

<p align="center">
  <img src="docs/assets/demo-prism-settings.gif" alt="在設定 → Prism 中切換分類、搜尋與深淺色主題" width="760" />
</p>
<p align="center"><sub><b>設定 → Prism</b> —— 即時搜尋、8 大分類篩選、11 種語言，深淺主題自適應。</sub></p>

| 多池用量頁 — 深色 | 多池用量頁 — 淺色 |
| :---: | :---: |
| <img src="docs/assets/usage-dark.png" width="410" alt="去識別化的深色主題用量頁" /> | <img src="docs/assets/usage-light.png" width="410" alt="去識別化的淺色主題用量頁" /> |

| 3D 像素舞台（可旋轉） | 框選截圖批注 |
| :---: | :---: |
| <img src="docs/assets/demo-pixel-stage.gif" width="320" alt="可旋轉的 3D 像素浮島動圖" /> | <img src="docs/assets/annotate-dark.png" width="460" alt="截圖批注工作台：畫筆、方框、箭頭、文字工具" /> |

<details>
<summary><b>設定 → Prism 面板與擴充（深色 / 淺色）</b></summary>
<p align="center">
  <img src="docs/assets/settings-dark.png" alt="外觀頁中的 Prism 設定，深色主題" width="380" />
  <img src="docs/assets/settings-light.png" alt="外觀頁中的 Prism 設定，淺色主題" width="380" />
</p>
<p align="center">
  <img src="docs/assets/extras-dark.png" alt="Prism 擴充設定，深色主題" width="380" />
  <img src="docs/assets/extras-light.png" alt="Prism 擴充設定，淺色主題" width="380" />
</p>
</details>

| Canvas 棱鏡邊框 & WebGL2 波紋 | Apple 液態玻璃設定 | 模型鍵盤快速切換 |
| :---: | :---: | :---: |
| <img src="docs/assets/demo-prism-rim-ripple.gif" width="280" alt="Canvas 棱鏡邊框與 WebGL2 字符波紋" /> | <img src="docs/assets/demo-liquid-glass-settings.gif" width="280" alt="Apple 液態玻璃設定工具列" /> | <img src="docs/assets/demo-model-keyboard.gif" width="280" alt="模型鍵盤快速切換" /> |

> 截圖與動圖皆來自真實 T3 Code 會話實拍，模型名稱完整保留（個人與敏感資訊已剔除）。前後拖曳對比請前往[官方網站](https://alexliaopoly.github.io/t3code-prism-ui/#compare)。

<a id="features"></a>
## 功能特色

### 上下文視窗卡片（Context）

Context 浮層頂部是 Claude Desktop 風格的橫向分段條，下方依序是分類清單、輪次統計與自動壓縮控制區。

- **只依實測資料拆分。** 分類（Messages、Memory files、System tools、Skills、MCP tools、System prompt、MCP server instructions、Custom agents、延遲載入分組、Free space……）在供應商上報權杖時顯示實測權杖數，否則顯示附單位的已記錄事件數（`4 messages`、`9 calls`、`0 reads`）。未上報的列顯示 `—`；不依文字長度分攤，也不從模型名稱猜視窗大小。
- **可展開的活動明細。** 點擊分類就地展開它的活動；展開 **Token details** 查看精確計數（`Context in use`、`Free space`……）。下方是 **Turns & steps** 與 **Turn duration**（回合進行中即時跳動）。
- **明確區分快取口徑。** 單步上報標為 **Cached context / New input**；多輪累計標為 **Total cached input / Total new input**。被截斷或失真的 ACP `turnTokenUsage`（例如 `cachedInputTokens === inputTokens`，或正文輪中 `reasoningTokens === outputTokens`）會被偵測並遮蔽，絕不出現假的 100 % 快取命中。
- **感知壓縮。** 壓縮完成後排除壓縮前的快照，近期過時的項目會從該會話的輪次歷史中移除。

### 吞吐速率浮層

即時單步速度取樣、已完成回合（包括通過合理性檢查的 `partial` 上報）、5 輪滑動視窗速率、全程加權速率、每輪首字延遲（TTFT）與快取命中率。缺資料的儲存格直接隱藏，而不是顯示 `—`。

### 多配額池同心雙環

依短／長期（`5h` / `7d`）配對顯示同心雙 SVG 環，每個配額池單獨一列（例如 Gemini 池與 Claude/GPT 共享池），並在正在使用的池上標記 **Active** / **当前**。顏色跟隨主題；容器查詢讓它在較窄的輸入框寬度下也不重疊；浮層預設 `initialFocus: false`，開啟時不會出現多餘的聚焦框。

### 依對話獨立的自動壓縮控制

位於 Context 卡片底部：閾值 `Auto`、`75 %`、`80 %`、`85 %`、`90 %` 依對話儲存在 `localStorage`，以及可排隊的 **Compact now**（立即壓縮）按鈕，接入 T3 原生 `/compact` 佇列。`Auto` 跟隨供應商預設設定；本機閾值只在供應方真正上報的用量越線時觸發。目前供應商不支援壓縮時，狀態顯示 `Unavailable`，按鈕優雅停用。

### 限額重置時間補全與 `/usage` 概覽

- 限額提示列收到 `resetAt: null` 時，從目前供應方自身有效的配額視窗補全預計重置時間。
- `src/usage-by-account-ui.mjs` 增強 `/usage` 頁面：相容數值型毫秒時間戳 `resetsAt`；未使用過的 100 % 配額池顯示 `满额（使用后计时）`；推薦最值得使用的帳號，並適配響應式版面。

### 新會話統計卡片

新會話畫面上的一張安靜卡片，彙總**這台電腦**上的 T3 Code 使用情況：**會話、訊息、總權杖、活躍天數、目前連續、最長連續、高峰時段、常用模型**，外加一塊熱力圖。可在 **概覽 / 模型** 兩個分頁、**全部 / 30 天 / 7 天** 三種範圍間切換。數字由 `server/prism_stats.py` 按需讀取本機 T3 資料庫計算——唯讀、只回傳計數，絕不回傳訊息內文。卡片、熱力圖或底部說明都可以在設定中關閉。

### 桌寵與 Obsidian Prism 夥伴

- **夥伴（Companions）** 來自 [@RMvdesi](https://github.com/RMvdesi) 的 [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)（GPL-3.0，vendored）：`Clawd + Cat`、`Clawd`、`Cat`、`Dragon`、`Whale`、`All four`、`Four + minis`，或經典 `Simple` 像素桌寵。它們待在訊息框上，待機與回合進行中都有動畫，可以拖曳，並遵循系統的「減少動態效果」偏好。
- **經典像素桌寵**：螃蟹、貓、狗、兔子、企鵝、幽靈、機器人；顏色可選跟隨主題／珊瑚／藍／綠／灰／自訂，大小 `S / M / L`，動畫可開關。可沿輸入框拖曳，點一下會說話；還能給它取名字、開關氣泡，或只在所有會話／新會話中顯示；說話頻次可選活躍 / 適中 / 安靜；點它會聊上幾句，一輪開始與結束時會搭話，關閉氣泡後頻次選項自動變灰。
- **個人化細節**：依時間問候並帶上你的稱呼（也可保留 T3 原標題或隱藏）；介面語言跟隨應用程式、中文或 English。

### 外觀設定與 Prism 擴充

全部集中在 **設定 → 外觀 → Prism**（詳見下方[設定](#settings)）。面板、按鈕與分類顏色都由目前主題變數推導，深色、淺色與自訂主題都能匹配。

**Prism 擴充**預設全部關閉，可自由組合：

- **光暈（Aura）** —— 輸入框後的柔光（來自 Obsidian Prism），關／回覆時／一直。
- **順滑游標（Smooth caret）** —— 輸入框裡的文字游標平滑滑動。
- **劃詞引用（Quote selection）** —— 在對話中選取文字，一鍵引用到輸入框。
- **對話字型**（預設／系統／襯線／圓體／等寬）與**程式碼字型**（Menlo / Monaco / JetBrains Mono / Fira Code，需本機已安裝）。
- **圓角**（跟隨主題／直角／柔和／圓潤）與**我的氣泡**樣式（跟隨主題／描邊／淡彩／無框）。
- **桌布（Wallpaper）** —— 自己的圖片（2 MB 以內）加透明度滑桿。
- **自訂 CSS** —— 最多 8,000 個字元，僅在本機生效。
- **設定檔案** —— 匯出 `prism-settings.json` 帶到另一台電腦匯入；**恢復預設**一鍵還原擴充項目。

### Import Map 快取刷新助手

`src/apply-prism-importmap.cjs` 是選用的 ASAR 後處理腳本，為 `ChatView-*.js` 與 `usagePagePreferences-*.js` 注入帶 `data-t3e-prism` 的 `<script type="importmap">`，讓瀏覽器／桌面端快取的分頁立刻載入重新建置的區塊。

<a id="installation"></a>
## 安裝

> **先弄清它是什麼：** 本儲存庫是 [`t3code-enhancer`](https://github.com/Barometer-2002/t3code-enhancer) 的覆蓋層（overlay）——把原始碼檔案寫入 enhancer 原始碼目錄，再重新建置／套用 enhancer 補丁。它**不是**獨立的 T3 Code 外掛，也不取代 T3 Code 或 enhancer。

### 前置條件

- **T3 Code** 桌面應用程式（目前適配 **0.1.18**）。
- 本機可寫的 **t3code-enhancer** 原始碼目錄（尚未安裝的話，先從 [Barometer-2002/t3code-enhancer](https://github.com/Barometer-2002/t3code-enhancer) 下載版本並依其 README 安裝；enhancer 版本需與 T3 Code 相符）。
- **Node.js 18+**、**Python 3.9+**（本機統計服務），以及用來執行 `install.sh` 的 POSIX shell（macOS、Linux 或 Windows 的 Git Bash）。
- 不需要也不儲存任何憑證、API Key、供應商橋接或本機設定。

安裝順序固定為三步：

1. 準備好已安裝或已解壓縮的 `t3code-enhancer`（目錄需有寫入權限）。
2. 把本覆蓋層寫入 enhancer 原始碼目錄。
3. **完全結束 T3 Code**（包括系統匣圖示）→ 重新套用 enhancer 補丁 → 重新開啟 T3 Code。

<a id="ai-install"></a>
### 方式 A — 讓 AI 助手幫你安裝（推薦）

複製下面的提示詞交給你的程式設計助手（Claude Code、Codex、Cursor、Windsurf、OpenCode 等）。裡面已寫清執行順序與安全邊界。其他語言版本（English、简体中文、日本語、한국어）見 [`docs/ai-install.md`](docs/ai-install.md)。

```text
幫我在這台電腦上安裝 T3 Code 的 t3code-prism-ui 介面增強層。

說明：t3code-prism-ui 是疊加在 t3code-enhancer 上的覆蓋層，不是 T3 Code 或 enhancer 的替代品。請謹慎操作，並回報你做了哪些改動。

1. 先閱讀本儲存庫的 README 和 install.sh。
2. 檢查前置條件：Node.js 18+、Python 3.9+、T3 Code 桌面應用程式，以及本機已有 t3code-enhancer 原始碼目錄（https://github.com/Barometer-2002/t3code-enhancer ，版本需與已安裝的 T3 Code 相符）。如果還沒安裝 enhancer，先依它的 README 裝好，再回到這裡繼續。
3. 在本儲存庫執行 `node --test test/prism.test.mjs`，確認全部 34 項測試通過。
4. 在儲存庫根目錄執行 `./install.sh <t3code-enhancer 原始碼目錄路徑>`。只有我明確要求不安裝夥伴資源、使用輕量模式時才加 `--no-companions`。
5. macOS 上安裝腳本會把只監聽回環位址的統計服務（127.0.0.1:18482）註冊為 LaunchAgent；其他系統請在背景執行 `python3 server/prism_stats.py` 或把它加入開機自啟。
6. 套用覆蓋層前，先確保 T3 Code 已完全結束（包括系統匣圖示），然後在 enhancer 原始碼目錄執行 `node cli.cjs install`（已有安裝則執行 `node cli.cjs repair`），再重新開啟 T3 Code。
7. 驗證：執行 `node scripts/install-overlay.mjs --enhancer-dir <路徑> --check`，4 個檔案都應顯示 `OK`（若安裝時用了 `--no-companions`，驗證也要帶上同樣的參數）。然後開啟 T3 Code → 設定 → 外觀，確認頁面底部出現 Prism 設定區。

不要修改 ~/.t3/userdata/settings.json 或任何 T3 Code 供應商設定；不要覆蓋 enhancer 目錄裡已有的非 Prism 本機改動；保留 .prism-ui-backups/ 裡附時間戳的備份。升級或重建步驟如果需要我決定，請先問我，不要強行處理。
```

<a id="one-command"></a>
### 方式 B — 一行命令安裝（macOS / Linux / Git Bash）

```bash
git clone https://github.com/AlexLIAOPOLY/t3code-prism-ui.git
cd t3code-prism-ui
./install.sh /path/to/t3code-enhancer
```

`install.sh` 會先確認 `node` 與 `python3` 可用並執行單元測試，然後：

- 把 4 個覆蓋層檔案寫入 enhancer 原始碼目錄，舊檔案依時間戳備份到 `.prism-ui-backups/`；
- 安裝時把 `vendor/obsidian-prism/` 裡的 GPL-3.0 資源（夥伴等）一併合併進去（加 `--no-companions` 則略過）；
- 在 enhancer 目錄的上一層寫入 `local-overlay.json` 保護清單（`--protect`），供辨識它的包裝腳本避免被上游自動覆蓋；
- 在 macOS 上安裝統計服務的 LaunchAgent `io.github.t3code-prism-ui.stats`（僅回環 `127.0.0.1:18482`）。其他系統請自行執行 `python3 server/prism_stats.py`。

然後**完全結束 T3 Code**，在 enhancer 原始碼目錄重新套用補丁：

```bash
cd /path/to/t3code-enhancer
node cli.cjs repair        # 已經裝過 enhancer
# 或：node cli.cjs install # 第一次安裝 enhancer
```

重新開啟 T3 Code，進入 **設定 → 外觀**，頁面底部會出現 **Prism** 設定區。

<a id="manual"></a>
### 方式 C — 手動安裝（Windows PowerShell 同樣適用）

```bash
# 1. 單元測試（不需要安裝 T3 Code）
node --test test/prism.test.mjs

# 2. 套用覆蓋層（備份保存在 <enhancer>/.prism-ui-backups/）
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --apply --protect

# 3. 新會話卡片的本機統計服務
python3 server/install_service.py     # 僅 macOS：登入時自動啟動的 LaunchAgent
# Windows / Linux 請在背景執行，或加入開機自啟：
#   python3 server/prism_stats.py
```

Windows PowerShell 直接執行同樣的 `node` 命令即可（`node .\scripts\install-overlay.mjs --enhancer-dir C:\path\to\t3code-enhancer --apply --protect`），再在終端機執行 `python server\prism_stats.py`。隨後結束 T3 Code，在 enhancer 目錄執行 `node cli.cjs repair`。

**寫入 enhancer 原始碼目錄的檔案**

| 本儲存庫檔案 | 目標位置（`t3code-enhancer` 內） | 作用 |
| --- | --- | --- |
| `src/usage-rings-ui.mjs` | `lib/runtime/usage-rings-ui.mjs` | Context 卡片、吞吐、配額環、自動壓縮、統計卡片、桌寵、設定與擴充 |
| `src/usage-rings.cjs` | `lib/patches/usage-rings.cjs` | 以上功能的 enhancer 補丁接線 |
| `src/usage-by-account-ui.mjs` | `lib/runtime/usage-by-account-ui.mjs` | `/usage` 帳號用量概覽 |
| `src/usage-by-account.cjs` | `lib/patches/usage-by-account.cjs` | 帳號用量頁的補丁接線 |

<a id="maintenance"></a>
### 驗證、更新、還原與卸載

```bash
# 驗證 enhancer 目錄與本儲存庫是否一致
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --check
# 若安裝時用了 --no-companions，驗證也要帶上：
#   node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --check --no-companions

# 從最新 GitHub Release 安全更新（強制 SHA-256 驗證）
node scripts/update-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --apply --rebuild
# 或從 git 儲存庫更新：
git pull
./install.sh /path/to/t3code-enhancer

# 從最近一次備份還原 enhancer 原檔案
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --restore

# 完全卸載
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --restore
python3 server/install_service.py --uninstall      # macOS 統計服務 LaunchAgent
# 然後：結束 T3 Code → 在 enhancer 目錄執行 node cli.cjs repair → 重新開啟
```

- **T3 Code 升級：** 先依 enhancer 自己的升級流程處理（`node cli.cjs status`，結束 T3 Code 後 `node cli.cjs repair`）；如果 enhancer 原始碼目錄被替換，再重新執行 `./install.sh /path/to/t3code-enhancer`。
- **enhancer 升級：** 替換 enhancer 原始碼目錄後重新執行 `./install.sh`。`--protect` 會在 enhancer 目錄的上一層寫入 `local-overlay.json` 清單，辨識它的包裝腳本會避免上游自動覆蓋。
- **不安裝夥伴資源：** `./install.sh /path/to/t3code-enhancer --no-companions`（或給 `install-overlay.mjs` 加 `--no-companions`）會把 GPL-3.0 的 Obsidian Prism 檔案排除在外；依賴它們的夥伴與相關擴充不可用，其餘功能照常。

<a id="settings"></a>
## 設定

開啟 **設定 → 外觀 → Prism**。第一組控制卡片、桌寵與本機語言（儲存在 `localStorage` 的 `t3e-prism-landing`）。

| 設定項目 | 選項 | 預設值 | 說明 |
| --- | --- | --- | --- |
| 語言（Language） | 跟隨應用程式 / 中文 / English | 跟隨應用程式 | 卡片、桌寵與 Prism 設定區的語言 |
| 新會話問候語 | 原樣 / 依時間 / 隱藏 | 原樣 | 「依時間」會用依時段的問候與你的稱呼取代新會話標題 |
| 你的稱呼 | 文字 | 空 | 用於問候語和桌寵對話 |
| 新會話統計卡片 | 開 / 關 | 開 | 這台電腦上的使用記錄 |
| 預設時間範圍 | 全部 / 30 天 / 7 天 | 全部 | 統計卡片的初始範圍 |
| 熱力圖顏色 | 主題 / 藍 / 綠 / 橙 / 紫 | 主題 | 「主題」跟隨目前主題色 |
| 熱力圖 | 開 / 關 | 開 | 是否在卡片中顯示熱力圖 |
| 卡片底部說明 | 開 / 關 | 開 | 卡片底部的小字說明 |
| 桌寵 | 開 / 關 | 開 | 可沿輸入框拖曳，點一下會說話 |
| 夥伴（Companions） | Clawd + Cat / Clawd / Cat / Dragon / Whale / All four / Four + minis / Simple | Clawd + Cat | [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) 夥伴（GPL-3.0）；需要安裝時包含夥伴資源 |
| 形象（Character） | 螃蟹 / 貓 / 狗 / 兔子 / 企鵝 / 幽靈 / 機器人 | 螃蟹 | 經典像素桌寵（夥伴不可用或選 Simple 時顯示） |
| 桌寵名字 | 文字 | 空 | |
| 桌寵說話 | 開 / 關 | 開 | 是否顯示氣泡 |
| 桌寵說話頻次 | 活躍 / 適中 / 安靜 | 適中 | 開啟氣泡時桌寵多久說一句；關閉氣泡時該項變灰 |
| 桌寵顏色 | 主題 / 珊瑚 / 藍 / 綠 / 灰 / 自訂 | 主題 | 自訂會開啟取色器 |
| 大小 | S / M / L | M | |
| 動畫 | 開 / 關 | 開 | 系統開啟「減少動態效果」時也會關閉 |
| 桌寵顯示在 | 所有會話 / 僅新會話 | 所有會話 | |

**Prism 擴充**在第二組（儲存在 `t3e-prism-extras`）。除非手動修改，否則全部關閉／預設：

| 設定項目 | 選項 | 預設值 | 說明 |
| --- | --- | --- | --- |
| 光暈（Aura） | 關 / 回覆時 / 一直 | 關 | 輸入框後的柔光（Obsidian Prism） |
| 順滑游標 | 開 / 關 | 關 | 輸入框裡滑動的文字游標 |
| 劃詞引用 | 開 / 關 | 關 | 在對話裡選取文字，一鍵引用到輸入框 |
| 對話字型 | 預設 / 系統 / 襯線 / 圓體 / 等寬 | 預設 | |
| 程式碼字型 | 預設 / Menlo / Monaco / JetBrains / Fira | 預設 | 需本機已安裝該字型 |
| 圓角 | 跟隨主題 / 直角 / 柔和 / 圓潤 | 跟隨主題 | |
| 我的氣泡 | 跟隨主題 / 描邊 / 淡彩 / 無框 | 跟隨主題 | 自己傳送的訊息氣泡樣式 |
| 桌布 | 圖片 + 透明度滑桿 | 無 | 圖片需在 2 MB 以內 |
| 自訂 CSS | 多行文字框 | 空 | 最多 8,000 個字元；僅在本機生效 |
| 設定檔案 | 匯出 / 匯入 | — | 匯出 `prism-settings.json`（`{ prism, extras }`）；匯入後重新整理頁面 |
| 恢復預設（擴充區） | 按鈕 | — | 把擴充項目還原為預設值 |

- 第一組底部的 **恢復預設** 會重設 `t3e-prism-landing`。
- 自動壓縮閾值**依對話獨立**儲存在 `localStorage`，與上面兩組分開。
- 語言選項會讓設定標籤與文案在英文和中文之間自動切換。

<a id="how-it-works"></a>
## 運作原理

1. `install.sh` / `install-overlay.mjs` 把 `src/usage-rings-ui.mjs` 與 `vendor/obsidian-prism/` 中原樣保留的檔案合併（`--no-companions` 時略過），寫入 enhancer 原始碼目錄對應的 `lib/runtime` 與 `lib/patches` 位置。
2. 你重新建置／套用 enhancer 補丁（`node cli.cjs install` 或 `repair`），enhancer 會把補丁和本覆蓋層一起重新打包進 T3 Code 的 ASAR。
3. 執行時，覆蓋層在 T3 Code 的 DOM 中找到它需要的錨點（輸入框、Context 觸發按鈕、用量頁、外觀頁）。如果某個錨點不存在——例如 T3 改版——對應模組就不掛載。
4. 新會話統計卡片透過 `127.0.0.1:18482`（`/activity`）向 `server/prism_stats.py` 請求整條會話的計數。服務以唯讀方式開啟本機 T3 資料庫，驗證 `Host` 與 `Origin`，只回傳計數，絕不回傳訊息內文；只綁定回環位址，手機或其他裝置無法存取。

**儲存庫結構**

```text
src/        覆蓋層模組（介面 + enhancer 補丁接線、import map 快取助手）
vendor/     Obsidian Prism 檔案（GPL-3.0；保留 LICENSE、NOTICE、THIRD_PARTY_NOTICES）
server/     僅回環的統計服務 + macOS LaunchAgent 安裝腳本
scripts/    install-overlay.mjs（套用 / 驗證 / 還原）
test/       獨立單元測試（node --test）
docs/       AI 安裝提示詞與 README 截圖
install.sh  一行命令安裝腳本
```

<a id="privacy"></a>
## 隱私、相容性與升級

- **預設純本機。** 沒有遙測或統計上報。可選的 GitHub Releases 版本檢查（可在 **設定 → Prism → 自動檢查更新** 中關閉）僅存取 `api.github.com` 查詢最新版本。設定儲存在瀏覽器／桌面端的 `localStorage`；統計服務只監聽 `127.0.0.1` 且為唯讀。
- **你的資料只屬於你。** 本儲存庫不包含任何個人憑證、權杖、供應商橋接或本機設定。
- **佈景主題自適應。** 面板全部使用目前主題的 CSS 變數，並複製目前主題的面板頂部裝飾（例如雪頂），讓主題裝飾保持可見、絕不被替換；分類顏色同樣由主題推導。
- **優雅降級。** DOM 錨點缺失、T3 版面變動或統計服務未執行時，只會隱藏受影響的部分，T3 Code 照常可用。
- **目前適配：** T3 Code **0.1.18** 及對應版本的 `t3code-enhancer`。升級 T3 Code 或 enhancer 後，請依 enhancer 的修復流程處理，並重新執行本儲存庫的安裝腳本。
- **夥伴是 GPL-3.0。** 具體條款見[授權](#license)與 `vendor/obsidian-prism/NOTICE`。

<a id="troubleshooting"></a>
## 常見問題排解

| 現象 | 排解方式 |
| --- | --- |
| **外觀頁裡沒有 Prism 設定區** | 安裝後是否重新套用了 enhancer 補丁？完全結束 T3 Code（包括系統匣圖示），在 enhancer 目錄執行 `node cli.cjs repair` 後重新開啟。再確認 `node scripts/install-overlay.mjs --enhancer-dir <目錄> --check` 的四個檔案全部 `OK`。 |
| **剛安裝成功，`--check` 卻顯示 `DIFF`** | 安裝時是否用了 `--no-companions`？驗證要帶上同樣的參數。 |
| **新會話卡片不顯示或沒有數字** | 統計服務沒有執行。macOS：`python3 server/install_service.py`（或檢查 LaunchAgent `io.github.t3code-prism-ui.stats`）；其他系統：執行 `python3 server/prism_stats.py`。卡片只統計*這台電腦*上的活動。 |
| **Context 卡片顯示 `—` / 待上報** | 目前供應商還沒有上報該分類的權杖數；覆蓋層不會估算。 |
| **自動壓縮閾值變灰（`Unavailable`）** | 目前供應商／對話不支援壓縮；`Auto` 仍然可用。 |
| **看不到夥伴** | 安裝時用了 `--no-companions`，或 vendored 檔案沒有合併。不帶該參數重新執行 `./install.sh <enhancer 目錄>`。 |
| **T3 Code 更新後全都不見了** | 上游更新通常會覆蓋已打補丁的應用程式。結束 T3 Code，依 enhancer 的 `repair` 步驟處理，然後重新執行本儲存庫的安裝腳本。 |

<a id="development"></a>
## 開發

```bash
node --test test/prism.test.mjs                  # 34 項測試，無需安裝 T3 Code
node scripts/install-overlay.mjs --help          # 查看安裝腳本選項
```

測試涵蓋上下文總量、實測資料分片、失真用量識別、吞吐與首字延遲、壓縮閾值與重置時間補全、多池配額環、`/usage` 分組與推薦、輪次去重以及「不估算」規則。提交 PR 前請保持這些測試全部通過。

<a id="credits"></a>
## 致謝

- **[t3code-enhancer](https://github.com/Barometer-2002/t3code-enhancer)**（Barometer-2002）—— 本覆蓋層所基於的 T3 Code 介面增強工具。
- **[Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)**（[@RMvdesi](https://github.com/RMvdesi)）—— 夥伴骨架、光暈／波紋核心與順滑游標，以 GPL-3.0 授權放在 `vendor/obsidian-prism/`。其 `LICENSE`、`NOTICE`、`THIRD_PARTY_NOTICES.md` 均完整保留，署名也顯示在 Prism 設定區。
- **[T3 Code](https://github.com/pingdotgg/t3code)** —— 本覆蓋層面對的桌面應用程式。
- 上下文卡片佈局的靈感來自 Claude Desktop 的上下文用量條。

與 Anthropic、Google、T3 Code 或 t3code-enhancer 均無關聯。

<a id="license"></a>
## 授權

- **本儲存庫整體**以 **[GNU 通用公共授權條款 v3.0](LICENSE)**（**GPL-3.0-only**）發佈，與 Obsidian Prism 原專案授權一致。
- **`vendor/obsidian-prism/`** 保留上游 **GPL-3.0-only** 授權與聲明；見 [`vendor/obsidian-prism/LICENSE`](vendor/obsidian-prism/LICENSE)、[`NOTICE`](vendor/obsidian-prism/NOTICE) 與 [`THIRD_PARTY_NOTICES.md`](vendor/obsidian-prism/THIRD_PARTY_NOTICES.md)。
- 覆蓋層與直裝的 Obsidian Prism 引擎整體依 **GPL-3.0-only** 散佈。`./install.sh <enhancer 目錄> --no-companions` 為可選的輕量模式，僅排除夥伴資源，儲存庫其餘部分仍為 GPL-3.0-only。
