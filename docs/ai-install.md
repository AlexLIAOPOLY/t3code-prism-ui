# Install t3code-prism-ui with an AI assistant

Copy the prompt for your language and hand it to a coding agent (Claude Code, Codex, Cursor, Windsurf, OpenCode, …) on the computer where T3 Code runs. The prompt contains the order of operations, the safety boundaries and a verification step.

- [English](#english)
- [简体中文](#简体中文)
- [繁體中文](#繁體中文)
- [日本語](#日本語)
- [한국어](#한국어)

Before you start, make sure the agent can see:

- this repository (cloned locally, or the URL `https://github.com/AlexLIAOPOLY/t3code-prism-ui`);
- a local [`t3code-enhancer`](https://github.com/Barometer-2002/t3code-enhancer) source directory (install the enhancer first if it is missing);
- Node.js 18+ and Python 3.9+;
- T3 Code desktop (currently aligned with 0.1.18).

---

<a id="english"></a>
## English

```text
Install the t3code-prism-ui overlay for T3 Code on this computer.

Context: t3code-prism-ui is an overlay for t3code-enhancer, not a replacement for T3 Code or the
enhancer. Work carefully and report what you changed.

1. Read this repository's README and install.sh first.
2. Check prerequisites: Node.js 18+, Python 3.9+, T3 Code desktop, and a local t3code-enhancer
   source directory (https://github.com/Barometer-2002/t3code-enhancer, release matching the
   installed T3 Code version). If the enhancer is not installed yet, install it first following
   its README, then continue here.
3. In this repository run `node --test test/prism.test.mjs` and confirm all 20 tests pass.
4. From the repository root run `./install.sh <path-to-t3code-enhancer-source>`. Use
   `--no-companions` only if I explicitly ask for the MIT-only install without the GPL-3.0
   Obsidian Prism assets.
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

<a id="简体中文"></a>
## 简体中文

```text
帮我在这台电脑上安装 T3 Code 的 t3code-prism-ui 界面增强层。

说明：t3code-prism-ui 是叠加在 t3code-enhancer 上的覆盖层，不是 T3 Code 或 enhancer 的替代品。请谨慎操作，并汇报你做了哪些改动。

1. 先阅读本仓库的 README 和 install.sh。
2. 检查前置条件：Node.js 18+、Python 3.9+、T3 Code 桌面端，以及本地已有 t3code-enhancer 源码目录（https://github.com/Barometer-2002/t3code-enhancer ，版本需与已安装的 T3 Code 匹配）。如果还没安装 enhancer，先按它的 README 装好，再回到这里继续。
3. 在本仓库运行 `node --test test/prism.test.mjs`，确认全部 20 项测试通过。
4. 在仓库根目录运行 `./install.sh <t3code-enhancer 源码目录路径>`。只有我明确要求不要 GPL-3.0 的 Obsidian Prism 资源、只要 MIT 部分时才加 `--no-companions`。
5. macOS 上安装脚本会把只监听回环地址的统计服务（127.0.0.1:18482）注册为 LaunchAgent；其它系统请在后台运行 `python3 server/prism_stats.py` 或把它加入开机自启。
6. 应用覆盖层前，先确保 T3 Code 已彻底退出（包括托盘图标），然后在 enhancer 源码目录运行 `node cli.cjs install`（已有安装则运行 `node cli.cjs repair`），再重新打开 T3 Code。
7. 校验：运行 `node scripts/install-overlay.mjs --enhancer-dir <路径> --check`，4 个文件都应显示 `OK`（若安装时用了 `--no-companions`，校验也要带上同样的参数）。然后打开 T3 Code → 设置 → 外观，确认页面底部出现 Prism 设置区。

不要修改 ~/.t3/userdata/settings.json 或任何 T3 Code 提供商设置；不要覆盖 enhancer 目录里已有的非 Prism 本地改动；保留 .prism-ui-backups/ 里的带时间戳备份。升级或重建步骤如果需要我决定，请先问我，不要强行处理。
```

<a id="繁體中文"></a>
## 繁體中文

```text
幫我在這台電腦上安裝 T3 Code 的 t3code-prism-ui 介面增強層。

說明：t3code-prism-ui 是疊加在 t3code-enhancer 上的覆蓋層，不是 T3 Code 或 enhancer 的替代品。請謹慎操作，並回報你做了哪些改動。

1. 先閱讀本儲存庫的 README 和 install.sh。
2. 檢查前置條件：Node.js 18+、Python 3.9+、T3 Code 桌面應用程式，以及本機已有 t3code-enhancer 原始碼目錄（https://github.com/Barometer-2002/t3code-enhancer ，版本需與已安裝的 T3 Code 相符）。如果還沒安裝 enhancer，先依它的 README 裝好，再回到這裡繼續。
3. 在本儲存庫執行 `node --test test/prism.test.mjs`，確認全部 20 項測試通過。
4. 在儲存庫根目錄執行 `./install.sh <t3code-enhancer 原始碼目錄路徑>`。只有我明確要求不要 GPL-3.0 的 Obsidian Prism 資源、只要 MIT 部分時才加 `--no-companions`。
5. macOS 上安裝腳本會把只監聽回環位址的統計服務（127.0.0.1:18482）註冊為 LaunchAgent；其他系統請在背景執行 `python3 server/prism_stats.py` 或把它加入開機自啟。
6. 套用覆蓋層前，先確保 T3 Code 已完全結束（包括系統匣圖示），然後在 enhancer 原始碼目錄執行 `node cli.cjs install`（已有安裝則執行 `node cli.cjs repair`），再重新開啟 T3 Code。
7. 驗證：執行 `node scripts/install-overlay.mjs --enhancer-dir <路徑> --check`，4 個檔案都應顯示 `OK`（若安裝時用了 `--no-companions`，驗證也要帶上同樣的參數）。然後開啟 T3 Code → 設定 → 外觀，確認頁面底部出現 Prism 設定區。

不要修改 ~/.t3/userdata/settings.json 或任何 T3 Code 供應商設定；不要覆蓋 enhancer 目錄裡已有的非 Prism 本機改動；保留 .prism-ui-backups/ 裡附時間戳的備份。升級或重建步驟如果需要我決定，請先問我，不要強行處理。
```

<a id="日本語"></a>
## 日本語

```text
このコンピューターに T3 Code 向けの t3code-prism-ui オーバーレイをインストールしてください。

前提：t3code-prism-ui は t3code-enhancer 用のオーバーレイであり、T3 Code や enhancer の代わりではありません。慎重に作業し、変更内容を報告してください。

1. まずこのリポジトリの README と install.sh を読んでください。
2. 前提条件を確認：Node.js 18+、Python 3.9+、T3 Code デスクトップアプリ、ローカルの t3code-enhancer ソースディレクトリ（https://github.com/Barometer-2002/t3code-enhancer 、インストール済みの T3 Code と一致するリリース）。enhancer が未導入なら、その README に従って先にインストールし、その後ここへ戻ってください。
3. このリポジトリで `node --test test/prism.test.mjs` を実行し、20 件のテストがすべて成功することを確認してください。
4. リポジトリのルートで `./install.sh <t3code-enhancer ソースディレクトリのパス>` を実行してください。GPL-3.0 の Obsidian Prism 資産を除き MIT 部分だけを入れるよう私が明示した場合に限り `--no-companions` を付けてください。
5. macOS ではインストーラーがループバック限定の統計サービス（127.0.0.1:18482）を LaunchAgent として登録します。それ以外の OS では `python3 server/prism_stats.py` をバックグラウンドで起動するか、自動起動に追加してください。
6. オーバーレイを適用するには、T3 Code が完全に終了していること（トレイアイコンを含む）を確認し、enhancer ソースディレクトリで `node cli.cjs install`（既存インストールなら `node cli.cjs repair`）を実行してから T3 Code を起動し直してください。
7. 検証：`node scripts/install-overlay.mjs --enhancer-dir <パス> --check` で 4 ファイルすべてが `OK` と表示されること（`--no-companions` で入れた場合は同じ引数を付ける）。続いて T3 Code → 設定 → 外観を開き、最下部に Prism セクションが表示されることを確認してください。

~/.t3/userdata/settings.json や T3 Code のプロバイダー設定は編集しないでください。enhancer ディレクトリ内の Prism 以外のローカル変更を上書きしないでください。.prism-ui-backups/ のタイムスタンプ付きバックアップを保持してください。アップグレードや再ビルドで判断が必要なら、強行せず私に確認してください。
```

<a id="한국어"></a>
## 한국어

```text
이 컴퓨터에 T3 Code용 t3code-prism-ui 오버레이를 설치해 주세요.

설명: t3code-prism-ui는 t3code-enhancer용 오버레이이며 T3 Code나 enhancer를 대체하지 않습니다. 신중하게 작업하고 변경한 내용을 보고해 주세요.

1. 먼저 이 저장소의 README와 install.sh를 읽어 주세요.
2. 사전 요구 사항 확인: Node.js 18+, Python 3.9+, T3 Code 데스크톱 앱, 로컬 t3code-enhancer 소스 디렉터리(https://github.com/Barometer-2002/t3code-enhancer , 설치된 T3 Code와 맞는 릴리스). enhancer가 아직 없다면 그 README에 따라 먼저 설치한 뒤 여기로 돌아와 주세요.
3. 이 저장소에서 `node --test test/prism.test.mjs`를 실행해 20개 테스트가 모두 통과하는지 확인해 주세요.
4. 저장소 루트에서 `./install.sh <t3code-enhancer 소스 디렉터리 경로>`를 실행해 주세요. GPL-3.0 Obsidian Prism 자산을 빼고 MIT 부분만 설치하라고 제가 명시한 경우에만 `--no-companions`를 붙여 주세요.
5. macOS에서는 설치 스크립트가 루프백 전용 통계 서비스(127.0.0.1:18482)를 LaunchAgent로 등록합니다. 다른 OS에서는 `python3 server/prism_stats.py`를 백그라운드로 실행하거나 자동 시작에 추가해 주세요.
6. 오버레이를 적용하려면 T3 Code가 완전히 종료되었는지(트레이 아이콘 포함) 확인한 뒤, enhancer 소스 디렉터리에서 `node cli.cjs install`(이미 설치되어 있으면 `node cli.cjs repair`)을 실행하고 T3 Code를 다시 실행해 주세요.
7. 검증: `node scripts/install-overlay.mjs --enhancer-dir <경로> --check`에서 4개 파일 모두 `OK`가 나와야 합니다(`--no-companions`로 설치했다면 같은 인자를 붙임). 그다음 T3 Code → 설정 → 모양을 열어 맨 아래에 Prism 설정 영역이 나타나는지 확인해 주세요.

~/.t3/userdata/settings.json이나 T3 Code 공급자 설정은 편집하지 마세요. enhancer 디렉터리의 Prism 이외 로컬 변경을 덮어쓰지 마세요. .prism-ui-backups/의 타임스탬프 백업을 보존하세요. 업그레이드나 재빌드에 판단이 필요하면 강행하지 말고 저에게 물어보세요.
```
