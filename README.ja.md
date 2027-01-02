<p align="center">
  <img src="docs/assets/logo.svg" alt="t3code-prism-ui logo" width="76" height="76" />
</p>

# t3code-prism-ui

**Claude Desktop 風のコンテキスト使用量メーター、マルチプールの同心クォータリング、ライブスループット、ローカル新規チャット統計カード、デスクペット／コンパニオン —— [T3 Code](https://github.com/pingdotgg/t3code) 向けのテーマ対応オーバーレイ。**

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0--only-6c47ff?style=flat-square" alt="ライセンス: GPL-3.0-only" /></a>
  <img src="https://img.shields.io/badge/T3%20Code-0.1.18-4c8bf5?style=flat-square" alt="T3 Code 0.1.18" />
  <img src="https://img.shields.io/badge/Node.js-%E2%89%A518-3c873a?style=flat-square&logo=node.js&logoColor=white" alt="Node.js 18+" />
  <img src="https://img.shields.io/badge/Python-3.9%2B-3776ab?style=flat-square&logo=python&logoColor=white" alt="Python 3.9+" />
  <img src="https://img.shields.io/badge/platform-macOS%20%7C%20Linux%20%7C%20Windows-555555?style=flat-square" alt="対応プラットフォーム: macOS / Linux / Windows" />
  <img src="https://img.shields.io/badge/tests-34%20passing-2ea44f?style=flat-square" alt="テスト: 34 件成功" />
  <a href="https://alexliaopoly.github.io/t3code-prism-ui/"><img src="https://img.shields.io/badge/website-live-0a84ff?style=flat-square" alt="公式サイト" /></a>
  <a href="https://github.com/AlexLIAOPOLY/t3code-prism-ui/stargazers"><img src="https://img.shields.io/github/stars/AlexLIAOPOLY/t3code-prism-ui?style=flat-square&color=f5b301" alt="GitHub Stars" /></a>
  <img src="https://img.shields.io/github/last-commit/AlexLIAOPOLY/t3code-prism-ui?style=flat-square" alt="Last commit" />
  <a href="https://github.com/AlexLIAOPOLY/t3code-prism-ui/releases/latest"><img src="https://img.shields.io/github/v/release/AlexLIAOPOLY/t3code-prism-ui?style=flat-square&color=6c47ff" alt="最新リリース" /></a>
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <b>日本語</b> · <a href="README.ko.md">한국어</a> · <a href="https://alexliaopoly.github.io/t3code-prism-ui/"><b>🌐 公式サイト</b></a>
</p>

<p align="center">
  <a href="https://github.com/AlexLIAOPOLY/t3code-prism-ui/stargazers"><b>⭐ GitHub でスターを付ける</b></a> · <a href="https://alexliaopoly.github.io/t3code-prism-ui/">🌐 公式サイト</a> · <a href="docs/promo-kit.md">📣 シェアする</a>
</p>

> **v1.0.8 の新機能（2027-01-02）**：デスクペットを大幅強化 —— スプライトの頭に寄り添う弾む吹き出し、クイック操作バー（`Alt+Shift+C`：ドーナツ / コーヒー / 芸 / 積み重ね / うたた寝 / 置物 / 図鑑）、9 種のスラッシュコマンド・ミニシアター、動的キャンプ交代、リアルタイム連動。さらに設定画面とチャットタイムラインの自動スクロール・跳ねを根本修正しました。

<p align="center">
  <img src="docs/assets/hero-dark.png" alt="Prism 統計カード、Obsidian Prism コンパニオン、メッセージボックスを表示した T3 Code の新規チャット画面" width="880" />
</p>
<p align="center"><sub>実際の T3 Code セッション：新規チャット統計カード、メッセージボックス上のコンパニオン、コンポーザー。<a href="docs/assets/hero-light.png">ライトテーマのキャプチャを見る →</a></sub></p>

---

> **クレジット：** 本オーバーレイの主要な光学エフェクト、WebGL2 シェーダー、HD-2D 3D 酒場ステージ、コンパニオン絆／図鑑、共有カード工房、スプリング物理は **[Obsidian Prism（`RMvdesi/obsidian-prism`）](https://github.com/RMvdesi/obsidian-prism)**（GPL-3.0、31 個の無改変エンジンを同梱）を参照・移植し、ローカル T3 Code テーマ（`--app-theme-*` と装飾）に深く融合させています。

**31 個の Obsidian Prism 原版エンジン同梱、独立メニュー「設定 → Prism」、11 言語対応**

「設定」左サイドバーの **Prism**（「外観」の直下）は、不要な説明文を省いたすっきりした UI と、**スクロール連動の追従ナビゲーション**・**ちらつきなし＆先頭に戻らないインプレース更新**を備え、**11 言語 + 自動**に対応します。デスクトップ（`t3code://app`）・ローカル・LAN・Tailscale・モバイル表示でも動作し、新規チャット統計カードはテーマ固有の `--card` 色と装飾を自動継承。ネイティブのコンテキスト上限（`nativeMaxTokens`）を固定して `512K` / `1M` の往復を防ぎます。

新規追加（すべて初期オフ・例外分離・React DOM 非改変）：Apple リキッドグラス設定ツールバーとテーマ追従 Dock（`Alt+P` / `Alt+Shift+P`・リサイズ・ピン留め・8 タブ `1–8`）、高精細 Canvas プリズム枠と WebGL2 グリフ波紋、macOS CJK フォントスタックとカスタムフォント指定、ポップオーバー表示中もカード・ペット・枠を保持、ちらつきゼロの減光スライダー、Obsidian Prism フル機能パリティ、思考プロセス翻訳、スクリーンショット注釈スタジオ（`Alt+S`）、サイドバー並べ替え、インライン Diff ツールバー、大容量ビューア。ドラッグ比較スライダーと 6 本の GIF は[公式サイト](https://alexliaopoly.github.io/t3code-prism-ui/#compare)で体験できます。macOS の `launchd` 監視では Electron バイナリではなく **Node >= 24** を使用し、Python ガードは `/usr/bin/python3` で直接起動してください。

**Steam シーン壁紙と 3D ピクセルステージ** · 設定 → Prism → 壁紙とステージ

`project.json` を含む Wallpaper Engine のフォルダーを選択します。動画と最大 12 枚の基本レイヤー、一部の `scene.pkg` に対応します。プレビューのみの場合は明記されます。スクリプトや独自のエフェクトは実行しません。浮島はドラッグで回転、ダブルクリックでリセットできます。両機能とも初期設定はオフです。

![Light](docs/assets/pixel-stage-light.png) ![Dark](docs/assets/pixel-stage-dark.png)

<a id="toc"></a>
## 目次

- [なぜ t3code-prism-ui なのか？](#why)
- [スクリーンショットとデモ](#demos)
- [機能](#features)
- [インストール](#installation)
  - [方法 A — AI アシスタントにインストールさせる](#ai-install)
  - [方法 B — ワンコマンドでインストール](#one-command)
  - [方法 C — 手動インストール](#manual)
  - [検証・更新・復元・アンインストール](#maintenance)
- [設定](#settings)
- [仕組み](#how-it-works)
- [プライバシー・互換性・アップグレード](#privacy)
- [トラブルシューティング](#troubleshooting)
- [開発](#development)
- [クレジット](#credits)
- [ライセンス](#license)

<a id="why"></a>
## なぜ t3code-prism-ui なのか？

T3 Code は高速でローカルファースト、拡張性も十分です。一方で、多くの Claude Desktop ユーザーが慣れ親しんでいる*使用量コックピット*——実測値に基づくコンテキスト内訳、ターンごとのスループット、プール別のクォータリング、自動コンパクション制御、そして「今週どれだけ作業したか」の実感——は標準では備わっていません。

**t3code-prism-ui** は、それらの要素を [`t3code-enhancer`](https://github.com/Barometer-2002/t3code-enhancer) の上に重ねるオーバーレイとして追加します。

- **実測のみ、推測なし。** トークン数はプロバイダーが実際に報告した値だけを使います。データが足りない場合は推定せず「待機中」（`—`）のままにし、疑わしい・切り詰められた使用量レポートは無視します。
- **テーマとなじむ。** すべてのパネルは現在のテーマの CSS 変数から色を導き、テーマ固有の飾り（雪の帽子、ガーランド、ツリー……）を保ちます。オーバーレイは飾りを置き換えず、共存します。
- **ローカル設計。** 設定は `localStorage` に保存され、新規チャット統計カードはループバック限定のローカルサービスが計算します。メッセージ本文は返しません。
- **アップグレードに強い。** 将来の T3 Code でページ構造が変わってアンカーが見つからなくても、カード・ペット・設定パネルが表示されなくなるだけで、T3 Code 本体は通常どおり動きます。

<a id="demos"></a>
## スクリーンショットとデモ

<p align="center">
  <img src="docs/assets/demo-context.gif" alt="Context カードを開き、Messages と Token details を展開するデモ" width="340" />
</p>
<p align="center"><sub><b>Context カード</b> — カテゴリをクリックしてアクティビティをその場で展開、<i>Token details</i> で正確な件数を確認。</sub></p>

| Context — ダーク | Context — ライト | 残りクォータ — ダーク | 残りクォータ — ライト |
| :---: | :---: | :---: | :---: |
| <img src="docs/assets/context-dark.png" width="170" alt="ダークテーマの Context カード" /> | <img src="docs/assets/context-light.png" width="170" alt="ライトテーマの Context カード" /> | <img src="docs/assets/quota-dark.png" width="190" alt="ダークテーマの残りクォータポップオーバー" /> | <img src="docs/assets/quota-light.png" width="190" alt="ライトテーマの残りクォータポップオーバー" /> |

<p align="center">
  <img src="docs/assets/demo-home.gif" alt="メッセージボックス上でコンパニオンが待機中に動く様子" width="700" />
</p>
<p align="center"><sub>コンポーザー上のコンパニオン：待機中のアニメーション、応答中のリアクション、ドラッグで位置を変更。</sub></p>

<p align="center">
  <img src="docs/assets/demo-prism-settings.gif" alt="設定 → Prism でカテゴリ絞り込み、検索、ライト/ダーク切替" width="760" />
</p>
<p align="center"><sub><b>設定 → Prism</b> — リアルタイム検索、8 カテゴリ絞り込み、11 言語対応（ダーク / ライト両対応）。</sub></p>

| マルチプール使用量 — ダーク | マルチプール使用量 — ライト |
| :---: | :---: |
| <img src="docs/assets/usage-dark.png" width="410" alt="匿名化済みのダークテーマ使用量ページ" /> | <img src="docs/assets/usage-light.png" width="410" alt="匿名化済みのライトテーマ使用量ページ" /> |

| 3D ピクセルステージ（回転） | スクリーンショット注釈スタジオ |
| :---: | :---: |
| <img src="docs/assets/demo-pixel-stage.gif" width="320" alt="回転する 3D ボクセル浮島の GIF" /> | <img src="docs/assets/annotate-dark.png" width="460" alt="ペン・枠・矢印・テキスト対応の注釈スタジオ" /> |

<details>
<summary><b>設定 → Prism パネルと拡張（ダーク / ライト）</b></summary>
<p align="center">
  <img src="docs/assets/settings-dark.png" alt="外観ページの Prism 設定、ダークテーマ" width="380" />
  <img src="docs/assets/settings-light.png" alt="外観ページの Prism 設定、ライトテーマ" width="380" />
</p>
<p align="center">
  <img src="docs/assets/extras-dark.png" alt="Prism 拡張設定、ダークテーマ" width="380" />
  <img src="docs/assets/extras-light.png" alt="Prism 拡張設定、ライトテーマ" width="380" />
</p>
</details>

| Canvas プリズム枠 & WebGL2 波紋 | リキッドグラス設定ツールバー | モデルキーボード切替 |
| :---: | :---: | :---: |
| <img src="docs/assets/demo-prism-rim-ripple.gif" width="280" alt="Canvas プリズム枠と WebGL2 波紋 GIF" /> | <img src="docs/assets/demo-liquid-glass-settings.gif" width="280" alt="リキッドグラス設定バー GIF" /> | <img src="docs/assets/demo-model-keyboard.gif" width="280" alt="モデルキーボード GIF" /> |

> スクリーンショットと GIF は実際の T3 Code セッションをキャプチャしたもので、モデル名はぼかしなしで表示しています（個人・機密情報は除去済み）。ドラッグ比較スライダーは[公式サイト](https://alexliaopoly.github.io/t3code-prism-ui/#compare)をご覧ください。

<a id="features"></a>
## 機能

### コンテキストウィンドウカード

コンテキストポップオーバーの上部は Claude Desktop 風の横分割メーターで、その下にカテゴリ一覧、ターン統計、自動コンパクションのコントロールが続きます。

- **実測だけの内訳。** カテゴリ（Messages、Memory files、System tools、Skills、MCP tools、System prompt、MCP server instructions、Custom agents、遅延読み込みグループ、Free space……）は、プロバイダーがトークン数を報告している場合は実測トークン数を、そうでない場合は単位付きの記録済みイベント数（`4 messages`、`9 calls`、`0 reads`）を表示します。未報告の行は `—` のままで、文字数からの按分やモデル名からのウィンドウ推測は行いません。
- **展開できるアクティビティ。** カテゴリをクリックするとアクティビティがその場で展開します。**Token details** を開くと正確な件数（`Context in use`、`Free space`……）を確認できます。下には **Turns & steps** と **Turn duration**（ターン実行中はライブで更新）があります。
- **キャッシュ範囲の明示。** 単一ステップの報告は **Cached context / New input**、複数ターンの累積は **Total cached input / Total new input** として表示します。壊れた／切り詰められた ACP `turnTokenUsage`（例：`cachedInputTokens === inputTokens`、テキスト回答で `reasoningTokens === outputTokens`）は検出して除外するため、偽の 100 % キャッシュヒットは表示されません。
- **コンパクション対応。** コンパクション後は、それ以前のスナップショットを除外し、古いエントリをセッションのターン履歴から取り除きます。

### スループットポップオーバー

リアルタイムのステップ別速度サンプリング、完了ターン（妥当性チェックを通った `partial` 報告を含む）、直近 5 ターンのローリングウィンドウ、全体の加重レート、ターンごとの TTFT、キャッシュヒット率を表示します。データのないセルは `—` を出さず非表示になります。

### マルチプール同心クォータリング

短期／長期（`5h` / `7d`）のペアを同心の二重 SVG リングで表示し、クォータプールごと（例：Gemini プールと Claude/GPT 共有プール）に 1 行ずつ並べ、使用中のプールに **Active** / **当前** バッジを付けます。色はテーマに追従し、コンテナクエリにより細いコンポーザー幅でも重なりません。ポップオーバーは `initialFocus: false` で開くため、不要なフォーカスリングが出ません。

### スレッドごとの自動コンパクション制御

コンテキストカードの下部に、しきい値 `Auto`、`75 %`、`80 %`、`85 %`、`90 %`（スレッドごとに `localStorage` へ保存）と、T3 ネイティブの `/compact` キューに接続された **Compact now** ボタンがあります。`Auto` はプロバイダーの既定値に従い、ローカルしきい値は実際に報告された使用量が超えたときだけ発火します。現在のプロバイダーがコンパクション非対応の場合は状態が `Unavailable` となり、コントロールは無効化されます。

### 利用上限のリセット時刻補完と `/usage` 概要

- 利用上限バナーで `resetAt: null` が返った場合、プロバイダー自身の有効なクォータウィンドウから予想リセット時刻を補完します。
- `src/usage-by-account-ui.mjs` が `/usage` ページを強化します：数値のエポックミリ秒 `resetsAt` に対応、未使用の 100 % プールは `满额（使用后计时）` と表示、次に使うのに最適なアカウントを提案し、レスポンシブに表示します。

### 新規チャット統計カード

新規チャット画面にさりげなく置かれるカードで、**このコンピューター**上の T3 Code アクティビティを要約します：**セッション、メッセージ、総トークン、アクティブ日数、現在の連続、最長連続、ピーク時間帯、よく使うモデル**、さらにヒートマップ。**概要 / モデル** タブ、**すべて / 30日 / 7日** の範囲を切り替えられます。数値は `server/prism_stats.py` がローカルの T3 データベースから必要時に計算します（読み取り専用、件数のみ、メッセージ本文は返しません）。カード・ヒートマップ・フッター行は設定で非表示にできます。

### デスクペットと Obsidian Prism コンパニオン

- **コンパニオン**は [@RMvdesi](https://github.com/RMvdesi) の [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) から vendor したもの（GPL-3.0）です：`Clawd + Cat`、`Clawd`、`Cat`、`Dragon`、`Whale`、`All four`、`Four + minis`、またはクラシックな `Simple` ピクセルペット。メッセージボックスの上に座り、待機中も応答中もアニメーションし、ドラッグでき、システムの「視差効果を減らす」設定に従います。
- **クラシックなピクセルペット**：カニ、ネコ、イヌ、ウサギ、ペンギン、ゴースト、ロボット。色はテーマ／コーラル／ブルー／グリーン／グレー／カスタム、サイズは `S / M / L`、アニメーションの ON/OFF を選べます。メッセージボックスに沿ってドラッグでき、クリックすると話します。名前を付けたり、吹き出しの ON/OFF、話す頻度（よく話す／ふつう／静か）、表示範囲（すべてのチャット／新規チャットのみ）も設定できます。クリックすると気軽に話し、ターンの開始と終了にも声をかけ、吹き出しをオフにすると頻度の行はグレーアウトします。
- **パーソナルな仕上げ**：時間帯に応じた挨拶と自分の名前（T3 元のタイトルのまま／非表示も可）。UI 言語はアプリに追従、中文、English から選択。

### 外観設定と Prism 拡張

すべて **設定 → 外観 → Prism** にまとまっています（詳細は下の[設定](#settings)）。パネル・コントロール・カテゴリ色は現在のテーマ変数から作られ、ダーク・ライト・カスタムテーマのいずれにも合います。

**Prism 拡張**は初期状態ですべてオフで、自由に組み合わせられます：

- **Aura（オーラ）** — メッセージボックス背後の柔らかな光（Obsidian Prism）。オフ／応答中／常時。
- **Smooth caret（スムーズキャレット）** — メッセージボックス内のテキストカーソルが滑らかに移動。
- **Quote selection（選択範囲を引用）** — チャット内のテキストを選択してワンクリックでコンポーザーへ引用。
- **Chat font**（既定／システム／セリフ／丸ゴシック／等幅）と **Code font**（Menlo / Monaco / JetBrains Mono / Fira Code、インストール済みのもの）。
- **Corners**（テーマ／シャープ／ソフト／ラウンド）と **Your messages** の吹き出しスタイル（テーマ／アウトライン／ティント／プレーン）。
- **Wallpaper** — 自分の画像（2 MB 未満）と薄さのスライダー。
- **Custom CSS** — 最大 8,000 文字、この端末でのみ適用。
- **Settings file** — `prism-settings.json` をエクスポートして別のコンピューターへインポート。**Restore extras** で拡張設定を初期化。

### キャッシュバスティング用 Import Map ヘルパー

`src/apply-prism-importmap.cjs` は任意の ASAR 後処理ヘルパーで、`ChatView-*.js` と `usagePagePreferences-*.js` 向けに `data-t3e-prism` 付きの `<script type="importmap">` を注入し、ブラウザー／デスクトップのキャッシュされたタブが再ビルド後のチャンクを即座に読み込むようにします。

<a id="installation"></a>
## インストール

> **このリポジトリの位置づけ：** [`t3code-enhancer`](https://github.com/Barometer-2002/t3code-enhancer) のオーバーレイです。ソースファイルを enhancer のソースディレクトリへコピーし、enhancer バンドルを再ビルド／再適用して使います。**単体の T3 Code プラグインではなく**、T3 Code や enhancer の代わりでもありません。

### 前提条件

- **T3 Code** デスクトップアプリ（現在は **0.1.18** に対応）。
- 書き込み可能なローカルの **t3code-enhancer** ソースディレクトリ（未導入なら [Barometer-2002/t3code-enhancer](https://github.com/Barometer-2002/t3code-enhancer) でリリースを入手し、その README に従ってインストール。enhancer のバージョンは T3 Code と一致させる）。
- **Node.js 18+**、**Python 3.9+**（ローカル統計サービス）、`install.sh` 用の POSIX シェル（macOS、Linux、Windows の Git Bash）。
- 認証情報、API キー、プロバイダーブリッジ、ホスト設定は一切不要で、保存もしません。

手順は次の 3 ステップです：

1. `t3code-enhancer` をインストール済み、または展開済みの状態にする（書き込み可能な場所）。
2. オーバーレイを enhancer のソースディレクトリへ書き込む。
3. **T3 Code を完全に終了**（トレイアイコンも含む）→ enhancer バンドルを再適用 → T3 Code を起動し直す。

<a id="ai-install"></a>
### 方法 A — AI アシスタントにインストールさせる（推奨）

下のプロンプトをコーディングエージェント（Claude Code、Codex、Cursor、Windsurf、OpenCode など）に貼り付けてください。実行順序と安全ルールはすでに含まれています。他言語版（简体中文、繁體中文、English、한국어）は [`docs/ai-install.md`](docs/ai-install.md) にあります。

```text
このコンピューターに T3 Code 向けの t3code-prism-ui オーバーレイをインストールしてください。

前提：t3code-prism-ui は t3code-enhancer 用のオーバーレイであり、T3 Code や enhancer の代わりではありません。慎重に作業し、変更内容を報告してください。

1. まずこのリポジトリの README と install.sh を読んでください。
2. 前提条件を確認：Node.js 18+、Python 3.9+、T3 Code デスクトップアプリ、ローカルの t3code-enhancer ソースディレクトリ（https://github.com/Barometer-2002/t3code-enhancer 、インストール済みの T3 Code と一致するリリース）。enhancer が未導入なら、その README に従って先にインストールし、その後ここへ戻ってください。
3. このリポジトリで `node --test test/prism.test.mjs` を実行し、34 件のテストがすべて成功することを確認してください。
4. リポジトリのルートで `./install.sh <t3code-enhancer ソースディレクトリのパス>` を実行してください。コンパニオン資産なしの軽量構成を私が明示した場合に限り `--no-companions` を付けてください。
5. macOS ではインストーラーがループバック限定の統計サービス（127.0.0.1:18482）を LaunchAgent として登録します。それ以外の OS では `python3 server/prism_stats.py` をバックグラウンドで起動するか、自動起動に追加してください。
6. オーバーレイを適用するには、T3 Code が完全に終了していること（トレイアイコンを含む）を確認し、enhancer ソースディレクトリで `node cli.cjs install`（既存インストールなら `node cli.cjs repair`）を実行してから T3 Code を起動し直してください。
7. 検証：`node scripts/install-overlay.mjs --enhancer-dir <パス> --check` で 4 ファイルすべてが `OK` と表示されること（`--no-companions` で入れた場合は同じ引数を付ける）。続いて T3 Code → 設定 → 外観を開き、最下部に Prism セクションが表示されることを確認してください。

~/.t3/userdata/settings.json や T3 Code のプロバイダー設定は編集しないでください。enhancer ディレクトリ内の Prism 以外のローカル変更を上書きしないでください。.prism-ui-backups/ のタイムスタンプ付きバックアップを保持してください。アップグレードや再ビルドで判断が必要なら、強行せず私に確認してください。
```

<a id="one-command"></a>
### 方法 B — ワンコマンドでインストール（macOS / Linux / Git Bash）

```bash
git clone https://github.com/AlexLIAOPOLY/t3code-prism-ui.git
cd t3code-prism-ui
./install.sh /path/to/t3code-enhancer
```

`install.sh` は `node` と `python3` の存在を確認し、ユニットテストを実行してから：

- 4 つのオーバーレイファイルを enhancer ソースディレクトリへ書き込み、元のファイルをタイムスタンプ付きで `.prism-ui-backups/` にバックアップします；
- インストール時に `vendor/obsidian-prism/` の GPL-3.0 資産（コンパニオンなど）を結合します（`--no-companions` で除外）；
- enhancer ディレクトリの親に保護マニフェスト `local-overlay.json` を書き込みます（`--protect`）。対応するラッパースクリプトが上流による自動上書きを避けるためのものです；
- macOS では統計サービスの LaunchAgent `io.github.t3code-prism-ui.stats` を登録します（ループバック `127.0.0.1:18482` のみ）。それ以外の OS では手動で `python3 server/prism_stats.py` を起動してください。

次に **T3 Code を完全に終了** し、enhancer ソースディレクトリでバンドルを再適用します：

```bash
cd /path/to/t3code-enhancer
node cli.cjs repair        # enhancer 導入済みの場合
# または：node cli.cjs install # 初回導入の場合
```

T3 Code を起動し直し、**設定 → 外観** を開くと、最下部に **Prism** セクションが表示されます。

<a id="manual"></a>
### 方法 C — 手動インストール（Windows PowerShell でも可）

```bash
# 1. ユニットテスト（T3 Code は不要）
node --test test/prism.test.mjs

# 2. オーバーレイを適用（バックアップは <enhancer>/.prism-ui-backups/ に保存）
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --apply --protect

# 3. 新規チャットカード用のローカル統計サービス
python3 server/install_service.py     # macOS のみ：ログイン時に起動する LaunchAgent
# Windows / Linux ではバックグラウンドで起動するか、自動起動に追加：
#   python3 server/prism_stats.py
```

Windows PowerShell では同じ `node` コマンドを直接実行し（`node .\scripts\install-overlay.mjs --enhancer-dir C:\path\to\t3code-enhancer --apply --protect`）、`python server\prism_stats.py` をターミナルで起動します。その後 T3 Code を終了し、enhancer ディレクトリで `node cli.cjs repair` を実行してください。

**enhancer ソースディレクトリへ書き込まれるファイル**

| このリポジトリ | `t3code-enhancer` 内の書き込み先 | 役割 |
| --- | --- | --- |
| `src/usage-rings-ui.mjs` | `lib/runtime/usage-rings-ui.mjs` | Context カード、スループット、クォータリング、自動コンパクション、統計カード、ペット、設定と拡張 |
| `src/usage-rings.cjs` | `lib/patches/usage-rings.cjs` | 上記の enhancer パッチ接続 |
| `src/usage-by-account-ui.mjs` | `lib/runtime/usage-by-account-ui.mjs` | `/usage` アカウント概要 |
| `src/usage-by-account.cjs` | `lib/patches/usage-by-account.cjs` | アカウント使用量ページのパッチ接続 |

<a id="maintenance"></a>
### 検証・更新・復元・アンインストール

```bash
# enhancer ディレクトリとこのリポジトリが一致しているか検証
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --check
# --no-companions で入れた場合は同じ引数を付ける：
#   node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --check --no-companions

# 最新 GitHub Release から安全に更新（SHA-256 検証付き）
node scripts/update-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --apply --rebuild
# または git から更新：
git pull
./install.sh /path/to/t3code-enhancer

# 直近のバックアップから enhancer の元ファイルを復元
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --restore

# 完全にアンインストール
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --restore
python3 server/install_service.py --uninstall      # macOS 統計サービス LaunchAgent
# その後：T3 Code を終了 → enhancer ディレクトリで node cli.cjs repair → 起動し直す
```

- **T3 Code のアップグレード：** まず enhancer の手順に従います（`node cli.cjs status`、T3 Code 終了後に `node cli.cjs repair`）。enhancer ソースディレクトリが置き換わった場合は、さらに `./install.sh /path/to/t3code-enhancer` を再実行します。
- **enhancer のアップグレード：** enhancer ソースディレクトリを置き換えた後、`./install.sh` を再実行します。`--protect` は enhancer ディレクトリの親に `local-overlay.json` を書き込み、対応するラッパースクリプトが上流の自動上書きを避けるのに役立ちます。
- **コンパニオン資産なしで入れる：** `./install.sh /path/to/t3code-enhancer --no-companions`（または `install-overlay.mjs` に `--no-companions`）で GPL-3.0 の Obsidian Prism ファイルを除外します。コンパニオンとそれに依存する拡張は使えなくなりますが、それ以外は通常どおり動きます。

<a id="settings"></a>
## 設定

**設定 → 外観 → Prism** を開きます。最初のグループはカード、ペット、ローカル言語を管理します（`localStorage` の `t3e-prism-landing`）。

| 設定 | 選択肢 | 既定値 | 説明 |
| --- | --- | --- | --- |
| Language | Auto / 中文 / English | Auto | カード、ペット、Prism 設定の言語 |
| New chat greeting | Original / By time / Hidden | Original | *By time* は新しいチャットのタイトルを時間帯の挨拶と名前付きの文言に置き換える |
| Your name | テキスト | 空 | 挨拶とペットの会話で使用 |
| New chat stats card | On / Off | On | このコンピューターでのアクティビティ |
| Default range | All / 30d / 7d | All | 統計カードの初期範囲 |
| Heatmap color | Theme / Blue / Green / Orange / Purple | Theme | *Theme* は現在のテーマ色に追従 |
| Heatmap | On / Off | On | カード内のヒートマップ表示 |
| Footer line | On / Off | On | カード最下部の小さな説明行 |
| Desk pet | On / Off | On | メッセージボックスに沿ってドラッグ可、クリックで話す |
| Companions | Clawd + Cat / Clawd / Cat / Dragon / Whale / All four / Four + minis / Simple | Clawd + Cat | [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) コンパニオン（GPL-3.0）。コンパニオンを含むインストールが必要 |
| Character | Crab / Cat / Dog / Bunny / Penguin / Ghost / Robot | Crab | クラシックなピクセルペット（コンパニオンが使えない場合や Simple 選択時に表示） |
| Pet name | テキスト | 空 | |
| Speech bubbles | On / Off | On | 吹き出しの表示 |
| Speech frequency | Often / Normal / Quiet | Normal | 吹き出し表示中にペットが話す頻度。吹き出しをオフにすると無効化 |
| Pet color | Theme / Coral / Blue / Green / Gray / Custom | Theme | Custom はカラーピッカーを開く |
| Size | S / M / L | M | |
| Animation | On / Off | On | システムの「視差効果を減らす」も反映される |
| Show pet in | All chats / New chat only | All chats | |

**Prism 拡張**は 2 つ目のグループです（`t3e-prism-extras`）。変更しない限りすべてオフ／既定のままです。

| 設定 | 選択肢 | 既定値 | 説明 |
| --- | --- | --- | --- |
| Aura | Off / While replying / Always | Off | メッセージボックス背後の柔らかな光（Obsidian Prism） |
| Smooth caret | On / Off | Off | メッセージボックス内を滑るテキストカーソル |
| Quote selection | On / Off | Off | チャットのテキストを選択してコンポーザーへ引用 |
| Chat font | Default / System / Serif / Rounded / Mono | Default | |
| Code font | Default / Menlo / Monaco / JetBrains / Fira | Default | インストール済みのフォントのみ有効 |
| Corners | Theme / Sharp / Soft / Round | Theme | |
| Your messages | Theme / Outline / Tint / Plain | Theme | 自分のメッセージの吹き出しスタイル |
| Wallpaper | 画像 + 薄さスライダー | なし | 画像は 2 MB 未満 |
| Custom CSS | テキストエリア | 空 | 最大 8,000 文字、この端末のみ |
| Settings file | Export / Import | — | `prism-settings.json`（`{ prism, extras }`）を入出力。インポート後はページを再読み込み |
| Restore extras | ボタン | — | 拡張設定を既定値に戻す |

- 最初のグループ下部の **Restore defaults** は `t3e-prism-landing` を初期化します。
- 自動コンパクションのしきい値は**スレッドごと**に `localStorage` へ別途保存されます。
- 設定ラベルと文言は選択した言語（中文／English）で表示されます。

<a id="how-it-works"></a>
## 仕組み

1. `install.sh` / `install-overlay.mjs` が `src/usage-rings-ui.mjs` と `vendor/obsidian-prism/` のファイルを結合し（`--no-companions` なら省略）、enhancer ソースディレクトリの `lib/runtime` と `lib/patches` の対応箇所へ書き込みます。
2. ユーザーが enhancer バンドルを再ビルド／再適用（`node cli.cjs install` または `repair`）すると、enhancer がパッチとこのオーバーレイを T3 Code の ASAR へまとめて再パッケージします。
3. 実行時、オーバーレイは T3 Code の DOM から必要なアンカー（コンポーザー、Context トリガー、使用量ページ、外観ページ）を探します。アンカーが見つからない場合（T3 のデザイン変更など）は、そのモジュールはマウントされません。
4. 新規チャット統計カードは `127.0.0.1:18482`（`/activity`）の `server/prism_stats.py` にスレッド全体の件数を問い合わせます。サービスはローカルの T3 データベースを読み取り専用で開き、`Host` と `Origin` を検証し、件数だけを返してメッセージ本文は返しません。ループバックにのみバインドするため、スマートフォンや他のデバイスからはアクセスできません。

**リポジトリ構成**

```text
src/        オーバーレイ本体（UI + enhancer パッチ接続、import map ヘルパー）
vendor/     Obsidian Prism ファイル（GPL-3.0；LICENSE、NOTICE、THIRD_PARTY_NOTICES を保持）
server/     ループバック限定の統計サービス + macOS LaunchAgent インストーラー
scripts/    install-overlay.mjs（apply / check / restore）
test/       独立ユニットテスト（node --test）
docs/       AI インストールプロンプトと README 画像
install.sh  ワンコマンドインストーラー
```

<a id="privacy"></a>
## プライバシー・互換性・アップグレード

- **既定でローカル完結。** テレメトリーや分析はありません。任意の GitHub Releases 更新確認（**設定 → Prism → 更新を自動確認** でオフにできます）は `api.github.com` のみを参照します。設定は `localStorage` に保存され、統計サービスは `127.0.0.1` のみで読み取り専用です。
- **データはあなたのもの。** このリポジトリには個人の認証情報、トークン、プロバイダーブリッジ、ホスト設定は含まれません。
- **テーマ対応。** パネルは現在のテーマの CSS 変数を使い、現在のテーマのパネル上部の飾り（例：雪の帽子）をそのまま複製するので、テーマの飾りが隠されず、置き換えられることもありません。カテゴリ色もテーマから導かれます。
- **段階的なフォールバック。** DOM アンカーがない、T3 のレイアウトが変わった、統計サービスが停止している、といった場合も影響する部分だけが非表示になり、T3 Code はそのまま使えます。
- **現在の対応：** T3 Code **0.1.18** と対応する `t3code-enhancer`。T3 Code や enhancer をアップグレードした後は、enhancer の修復手順に従い、このリポジトリのインストーラーを再実行してください。
- **コンパニオンは GPL-3.0。** 正確な条件は[ライセンス](#license)と `vendor/obsidian-prism/NOTICE` を参照してください。

<a id="troubleshooting"></a>
## トラブルシューティング

| 症状 | 確認すること |
| --- | --- |
| **外観ページに Prism セクションがない** | インストール後に enhancer バンドルを再適用しましたか？T3 Code を完全に終了（トレイアイコン含む）し、enhancer ディレクトリで `node cli.cjs repair` を実行して起動し直してください。`node scripts/install-overlay.mjs --enhancer-dir <dir> --check` の 4 ファイルがすべて `OK` か確認します。 |
| **インストール直後なのに `--check` が `DIFF` になる** | インストール時に `--no-companions` を付けた場合は、検証時にも同じ引数を付けてください。 |
| **新規チャットカードが表示されない／数値がない** | 統計サービスが動いていません。macOS：`python3 server/install_service.py`（または LaunchAgent `io.github.t3code-prism-ui.stats` を確認）。それ以外：`python3 server/prism_stats.py`。カードは*このコンピューター*のアクティビティのみを集計します。 |
| **Context カードが `—` / 待機中のまま** | 現在のプロバイダーがそのカテゴリのトークン数をまだ報告していません。オーバーレイは推定しません。 |
| **自動コンパクションのしきい値がグレー（`Unavailable`）** | 現在のプロバイダー／スレッドがコンパクション非対応です。`Auto` は利用できます。 |
| **コンパニオンが表示されない** | `--no-companions` でインストールしたか、vendor ファイルが結合されていません。そのフラグなしで `./install.sh <enhancer ディレクトリ>` を再実行してください。 |
| **T3 Code 更新後にすべて消えた** | 上流の更新がパッチ済みアプリを上書きすることがあります。T3 Code を終了し、enhancer の `repair` 手順に従ってから、このリポジトリのインストーラーを再実行してください。 |

<a id="development"></a>
## 開発

```bash
node --test test/prism.test.mjs                  # 34 件のテスト、T3 Code 不要
node scripts/install-overlay.mjs --help          # インストーラーのオプション
```

テストはコンテキスト合計、実測パーティション、疑わしい使用量の検出、スループットと TTFT、コンパクションしきい値とリセット時刻補完、マルチプールリング、`/usage` のグループ化、ターン重複排除、そして「推測しない」ルールをカバーしています。PR の前にこれらがすべて成功する状態を保ってください。

<a id="credits"></a>
## クレジット

- **[t3code-enhancer](https://github.com/Barometer-2002/t3code-enhancer)**（Barometer-2002）— このオーバーレイが拡張する T3 Code の UI/UX エンハンサー。
- **[Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)**（[@RMvdesi](https://github.com/RMvdesi)）— コンパニオンのリグ、リップル／オーラコア、スムーズキャレットを GPL-3.0 のもと `vendor/obsidian-prism/` に vendor しています。`LICENSE`、`NOTICE`、`THIRD_PARTY_NOTICES.md` を保持し、クレジットは Prism 設定にも表示されます。
- **[T3 Code](https://github.com/pingdotgg/t3code)** — このオーバーレイの対象アプリ。
- コンテキストカードのレイアウトは Claude Desktop のコンテキストメーターから着想を得ています。

Anthropic、Google、T3 Code、t3code-enhancer とは提携していません。

<a id="license"></a>
## ライセンス

- **このリポジトリ全体**は、Obsidian Prism と同じ **[GNU General Public License v3.0](LICENSE)**（**GPL-3.0-only**）で公開されています。
- **`vendor/obsidian-prism/`** は上流の **GPL-3.0-only** ライセンスと通知を保持します。[`vendor/obsidian-prism/LICENSE`](vendor/obsidian-prism/LICENSE)、[`NOTICE`](vendor/obsidian-prism/NOTICE)、[`THIRD_PARTY_NOTICES.md`](vendor/obsidian-prism/THIRD_PARTY_NOTICES.md) を参照してください。
- オーバーレイと同梱の Obsidian Prism エンジンは全体として **GPL-3.0-only** で配布されます。`./install.sh <enhancer ディレクトリ> --no-companions` はコンパニオン資産を省く任意の軽量モードで、リポジトリ自体は GPL-3.0-only のままです。
