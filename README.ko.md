<p align="center">
  <img src="docs/assets/logo.svg" alt="t3code-prism-ui logo" width="76" height="76" />
</p>

# t3code-prism-ui

**Claude Desktop 스타일 컨텍스트 사용량 미터, 멀티 풀 동심 쿼터 링, 실시간 처리량, 로컬 새 채팅 통계 카드, 데스크 펫·컴패니언 — [T3 Code](https://github.com/pingdotgg/t3code)용 테마 대응 오버레이.**

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0--only-6c47ff?style=flat-square" alt="라이선스: GPL-3.0-only" /></a>
  <img src="https://img.shields.io/badge/T3%20Code-0.1.18-4c8bf5?style=flat-square" alt="T3 Code 0.1.18" />
  <img src="https://img.shields.io/badge/Node.js-%E2%89%A518-3c873a?style=flat-square&logo=node.js&logoColor=white" alt="Node.js 18+" />
  <img src="https://img.shields.io/badge/Python-3.9%2B-3776ab?style=flat-square&logo=python&logoColor=white" alt="Python 3.9+" />
  <img src="https://img.shields.io/badge/platform-macOS%20%7C%20Linux%20%7C%20Windows-555555?style=flat-square" alt="플랫폼: macOS, Linux, Windows" />
  <img src="https://img.shields.io/badge/tests-34%20passing-2ea44f?style=flat-square" alt="테스트: 34개 통과" />
  <a href="https://alexliaopoly.github.io/t3code-prism-ui/"><img src="https://img.shields.io/badge/website-live-0a84ff?style=flat-square" alt="공식 웹사이트" /></a>
  <a href="https://github.com/AlexLIAOPOLY/t3code-prism-ui/stargazers"><img src="https://img.shields.io/github/stars/AlexLIAOPOLY/t3code-prism-ui?style=flat-square&color=f5b301" alt="GitHub Stars" /></a>
  <img src="https://img.shields.io/github/last-commit/AlexLIAOPOLY/t3code-prism-ui?style=flat-square" alt="최근 커밋" />
  <a href="https://github.com/AlexLIAOPOLY/t3code-prism-ui/releases/latest"><img src="https://img.shields.io/github/v/release/AlexLIAOPOLY/t3code-prism-ui?style=flat-square&color=6c47ff" alt="최신 릴리스" /></a>
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <b>한국어</b> · <a href="https://alexliaopoly.github.io/t3code-prism-ui/"><b>🌐 공식 웹사이트</b></a>
</p>

<p align="center">
  <a href="https://github.com/AlexLIAOPOLY/t3code-prism-ui/stargazers"><b>⭐ GitHub에서 스타 누르기</b></a> · <a href="https://alexliaopoly.github.io/t3code-prism-ui/">🌐 공식 웹사이트</a> · <a href="docs/promo-kit.md">📣 공유하기</a>
</p>

> **v1.0.8 신규 기능 (2027-01-02)**: 데스크 펫 대규모 업그레이드 — 머리 위에 붙는 탄성 말풍선, 빠른 액션 바(`Alt+Shift+C`: 도넛 / 커피 / 재주 / 쌓기 / 낮잠 / 소품 / 도감), 슬래시 명령 미니 극장 9종, 동적 진영 교대, 실시간 연동. 설정 페이지와 채팅 타임라인의 자동 스크롤·튀는 문제도 근본 해결했습니다.

<p align="center">
  <img src="docs/assets/hero-dark.png" alt="Prism 통계 카드, Obsidian Prism 컴패니언, 메시지 박스가 보이는 T3 Code 새 채팅 화면" width="880" />
</p>
<p align="center"><sub>실제 T3 Code 세션: 새 채팅 통계 카드, 메시지 박스 위 컴패니언, 컴포저. <a href="docs/assets/hero-light.png">라이트 테마 캡처 보기 →</a></sub></p>

---

> **출처 및 감사:** 주요 광학 효과, WebGL2 셰이더, HD-2D 3D 스타 태번 무대, 컴패니언 유대/도감, 공유 카드 스튜디오, 스프링 물리는 **[Obsidian Prism (`RMvdesi/obsidian-prism`)](https://github.com/RMvdesi/obsidian-prism)**(GPL-3.0, 원본 무수정 엔진 31개 내장)을 참고·이식했으며 로컬 T3 Code 테마(`--app-theme-*` 변수 및 장식)와 자연스럽게 융합했습니다.

**31개 Obsidian Prism 원본 엔진 내장, 전용 메뉴 "설정 → Prism", 11개 언어 지원**

"설정" 왼쪽 사이드바의 **Prism**("모양" 바로 아래)은 불필요한 설명 문구를 제거하고 **스크롤 연동 고정 내비게이션**과 **깜빡임·맨 위 점프 없는 제자리 업데이트**를 제공하며 **11개 언어 + 자동**을 지원합니다. 데스크톱(`t3code://app`), 로컬, LAN, Tailscale 및 모바일 화면에서도 동작하며 새 채팅 통계 카드는 테마 고유의 `--card` 색상과 장식을 자동 상속하고, 네이티브 컨텍스트 상한(`nativeMaxTokens`)을 고정해 `512K` / `1M` 변동을 막습니다.

신규 추가(기본 꺼짐, 오류 격리, React DOM 비변경): Apple 리퀴드 글래스 설정 툴바 및 테마 연동 Dock(`Alt+P` / `Alt+Shift+P`, 크기 조절, 고정, 8개 탭 `1–8`), 고해상도 Canvas 프리즘 테두리 및 WebGL2 글리프 파문, macOS CJK 폰트 스택 및 사용자 지정 폰트, 팝오버 열림 시에도 카드·펫·테두리 유지, 깜빡임 없는 디밍 슬라이더, Obsidian Prism 전체 기능 패리티, 사고 과정 번역, 스크린샷 주석 스튜디오(`Alt+S`), 사이드바 드래그 정렬, 인라인 Diff 툴바, 대용량 뷰어. 드래그 비교 슬라이더와 6개 GIF는 [공식 웹사이트](https://alexliaopoly.github.io/t3code-prism-ui/#compare)에서 확인하세요. macOS `launchd` 감시 작업은 Electron 바이너리 대신 **Node >= 24**를 사용하고 Python 가드는 `/usr/bin/python3`으로 직접 실행하세요.

**Steam 장면 배경화면과 3D 픽셀 무대** · 설정 → Prism → 배경화면 및 무대

`project.json`이 들어 있는 Wallpaper Engine 폴더를 선택하세요. 동영상, 최대 12개의 기본 레이어와 일부 `scene.pkg`를 지원합니다. 미리보기만 가능하면 화면에 표시합니다. 스크립트와 전용 효과는 실행하지 않습니다. 섬을 드래그해 돌리고 두 번 클릭해 초기화하세요. 두 기능은 기본적으로 꺼져 있습니다.

![Light](docs/assets/pixel-stage-light.png) ![Dark](docs/assets/pixel-stage-dark.png)

<a id="toc"></a>
## 목차

- [왜 t3code-prism-ui인가?](#why)
- [스크린샷과 데모](#demos)
- [기능](#features)
- [설치](#installation)
  - [방법 A — AI 어시스턴트에게 설치 맡기기](#ai-install)
  - [방법 B — 원 커맨드 설치](#one-command)
  - [방법 C — 수동 설치](#manual)
  - [검증, 업데이트, 복원, 제거](#maintenance)
- [설정](#settings)
- [동작 방식](#how-it-works)
- [개인정보, 호환성, 업그레이드](#privacy)
- [문제 해결](#troubleshooting)
- [개발](#development)
- [크레딧](#credits)
- [라이선스](#license)

<a id="why"></a>
## 왜 t3code-prism-ui인가?

T3 Code는 빠르고 로컬 우선이며 확장 가능합니다. 다만 많은 Claude Desktop 사용자가 익숙한 *사용량 콕핏* — 실측값 기반 컨텍스트 내역, 턴별 처리량, 풀별 쿼터 링, 자동 컴팩션 제어, 그리고 "이번 주에 얼마나 일했는지"에 대한 감각 — 은 기본으로 제공하지 않습니다.

**t3code-prism-ui**는 바로 그 부분을 [`t3code-enhancer`](https://github.com/Barometer-2002/t3code-enhancer) 위에 얹는 오버레이로 채워 줍니다.

- **측정값만, 추측 없음.** 토큰 수는 공급자가 실제로 보고한 값만 사용합니다. 데이터가 없으면 추정하지 않고 "대기 중"(`—`)으로 두며, 의심스럽거나 잘린 사용량 보고는 무시합니다.
- **테마와 어울림.** 모든 패널 색상은 현재 테마의 CSS 변수에서 파생되며, 테마 고유의 장식(눈 덮인 지붕, 가랜드, 트리…)을 그대로 유지합니다. 오버레이는 장식을 덮어쓰지 않고 함께 존재합니다.
- **로컬 중심 설계.** 설정은 `localStorage`에 저장되고, 새 채팅 통계 카드는 루프백 전용 로컬 서비스가 계산합니다. 메시지 본문은 반환하지 않습니다.
- **업그레이드에 안전.** 미래의 T3 Code가 페이지 구조를 바꿔 앵커를 찾지 못해도 카드·펫·설정 패널이 표시되지 않을 뿐, T3 Code 자체는 정상 동작합니다.

<a id="demos"></a>
## 스크린샷과 데모

<p align="center">
  <img src="docs/assets/demo-context.gif" alt="Context 카드를 열고 Messages와 Token details를 펼치는 데모" width="340" />
</p>
<p align="center"><sub><b>Context 카드</b> — 카테고리를 클릭해 활동 내역을 펼치고, <i>Token details</i>로 정확한 개수를 확인합니다.</sub></p>

| Context — 다크 | Context — 라이트 | 남은 할당량 — 다크 | 남은 할당량 — 라이트 |
| :---: | :---: | :---: | :---: |
| <img src="docs/assets/context-dark.png" width="170" alt="다크 테마의 Context 카드" /> | <img src="docs/assets/context-light.png" width="170" alt="라이트 테마의 Context 카드" /> | <img src="docs/assets/quota-dark.png" width="190" alt="다크 테마의 남은 할당량 팝오버" /> | <img src="docs/assets/quota-light.png" width="190" alt="라이트 테마의 남은 할당량 팝오버" /> |

<p align="center">
  <img src="docs/assets/demo-home.gif" alt="메시지 박스 위에서 컴패니언이 대기 중 움직이는 모습" width="700" />
</p>
<p align="center"><sub>컴포저 위의 컴패니언: 대기 중 애니메이션, 응답 중 반응, 드래그로 위치 이동.</sub></p>

<p align="center">
  <img src="docs/assets/demo-prism-settings.gif" alt="설정 → Prism에서 카테고리 필터링, 검색, 라이트/다크 전환" width="760" />
</p>
<p align="center"><sub><b>설정 → Prism</b> — 실시간 검색, 8개 카테고리 필터, 11개 언어 지원(다크 / 라이트 테마).</sub></p>

| 멀티 풀 사용량 — 다크 | 멀티 풀 사용량 — 라이트 |
| :---: | :---: |
| <img src="docs/assets/usage-dark.png" width="410" alt="비식별 처리된 다크 테마 사용량 페이지" /> | <img src="docs/assets/usage-light.png" width="410" alt="비식별 처리된 라이트 테마 사용량 페이지" /> |

| 3D 픽셀 무대(회전) | 스크린샷 주석 스튜디오 |
| :---: | :---: |
| <img src="docs/assets/demo-pixel-stage.gif" width="320" alt="회전하는 3D 복셀 섬 GIF" /> | <img src="docs/assets/annotate-dark.png" width="460" alt="펜, 상자, 화살표, 텍스트 주석 스튜디오" /> |

<details>
<summary><b>설정 → Prism 패널 및 확장 (다크 / 라이트)</b></summary>
<p align="center">
  <img src="docs/assets/settings-dark.png" alt="모양 페이지의 Prism 설정, 다크 테마" width="380" />
  <img src="docs/assets/settings-light.png" alt="모양 페이지의 Prism 설정, 라이트 테마" width="380" />
</p>
<p align="center">
  <img src="docs/assets/extras-dark.png" alt="Prism 확장 설정, 다크 테마" width="380" />
  <img src="docs/assets/extras-light.png" alt="Prism 확장 설정, 라이트 테마" width="380" />
</p>
</details>

| Canvas 프리즘 테두리 & WebGL2 파문 | 리퀴드 글래스 설정 툴바 | 모델 키보드 전환 |
| :---: | :---: | :---: |
| <img src="docs/assets/demo-prism-rim-ripple.gif" width="280" alt="Canvas 프리즘 테두리 및 WebGL2 파문 GIF" /> | <img src="docs/assets/demo-liquid-glass-settings.gif" width="280" alt="리퀴드 글래스 설정 바 GIF" /> | <img src="docs/assets/demo-model-keyboard.gif" width="280" alt="모델 키보드 GIF" /> |

> 스크린샷과 GIF는 실제 T3 Code 세션을 캡처한 것이며 모델 이름은 블러 없이 표시됩니다(개인·민감 정보는 제거됨). 드래그 비교 슬라이더는 [공식 웹사이트](https://alexliaopoly.github.io/t3code-prism-ui/#compare)에서 체험할 수 있습니다.

<a id="features"></a>
## 기능

### 컨텍스트 창 카드

컨텍스트 팝오버 상단은 Claude Desktop 스타일의 가로 분할 미터이며, 그 아래에 카테고리 목록, 턴 통계, 자동 컴팩션 컨트롤이 이어집니다.

- **실측 값만 사용하는 내역.** 카테고리(Messages, Memory files, System tools, Skills, MCP tools, System prompt, MCP server instructions, Custom agents, 지연 로딩 그룹, Free space…)는 공급자가 토큰 수를 보고하면 실측 토큰 수를, 아니면 단위가 붙은 기록된 이벤트 수(`4 messages`, `9 calls`, `0 reads`)를 보여 줍니다. 보고되지 않은 행은 `—`로 남고, 글자 수로 비례 배분하거나 모델 이름으로 창 크기를 추측하지 않습니다.
- **펼칠 수 있는 활동.** 카테고리를 클릭하면 활동이 그 자리에서 펼쳐집니다. **Token details**를 펼치면 정확한 개수(`Context in use`, `Free space`…)를 확인할 수 있습니다. 아래에는 **Turns & steps**와 **Turn duration**(턴 실행 중 실시간 갱신)이 있습니다.
- **캐시 범위 명시.** 단일 단계 보고는 **Cached context / New input**, 여러 턴 누적은 **Total cached input / Total new input**으로 표시합니다. 손상되었거나 잘린 ACP `turnTokenUsage`(예: `cachedInputTokens === inputTokens`, 텍스트 응답에서 `reasoningTokens === outputTokens`)는 감지해 제외하므로 가짜 100 % 캐시 적중률이 나타나지 않습니다.
- **컴팩션 인식.** 컴팩션 후에는 이전 스냅샷을 제외하고 오래된 항목을 세션의 턴 기록에서 제거합니다.

### 처리량 팝오버

실시간 단계별 속도 샘플링, 완료된 턴(타당성 검사를 통과한 `partial` 보고 포함), 최근 5턴 롤링 윈도, 전체 가중 속도, 턴별 TTFT, 캐시 적중률을 보여 줍니다. 데이터가 없는 셀은 `—` 대신 숨깁니다.

### 멀티 풀 동심 쿼터 링

단기/장기(`5h` / `7d`) 쌍을 동심 이중 SVG 링으로 표시하고, 쿼터 풀별(예: Gemini 풀과 Claude/GPT 공유 풀)로 한 줄씩 배치하며, 사용 중인 풀에 **Active** / **当前** 배지를 붙입니다. 색상은 테마를 따르고, 컨테이너 쿼리 덕분에 좁은 컴포저 폭에서도 겹치지 않습니다. 팝오버는 `initialFocus: false`로 열려 불필요한 포커스 링이 생기지 않습니다.

### 스레드별 자동 컴팩션 제어

컨텍스트 카드 하단에 임계값 `Auto`, `75 %`, `80 %`, `85 %`, `90 %`(스레드별로 `localStorage`에 저장)와 T3 기본 `/compact` 대기열에 연결된 **Compact now** 버튼이 있습니다. `Auto`는 공급자 기본값을 따르며, 로컬 임계값은 실제로 보고된 사용량이 넘었을 때만 작동합니다. 현재 공급자가 컴팩션을 지원하지 않으면 상태가 `Unavailable`로 표시되고 컨트롤이 비활성화됩니다.

### 사용 한도 재설정 시각 보완 및 `/usage` 개요

- 사용 한도 배너에 `resetAt: null`이 오면 공급자 자체의 유효한 쿼터 창에서 예상 재설정 시각을 보완합니다.
- `src/usage-by-account-ui.mjs`가 `/usage` 페이지를 개선합니다: 숫자형 epoch 밀리초 `resetsAt` 지원, 사용하지 않은 100 % 풀은 `满额（使用后计时）`로 표시, 다음에 쓸 최적의 계정 추천, 반응형 레이아웃.

### 새 채팅 통계 카드

새 채팅 화면에 조용히 놓이는 카드로 **이 컴퓨터**의 T3 Code 활동을 요약합니다: **세션, 메시지, 총 토큰, 활성 일수, 현재 연속, 최장 연속, 피크 시간대, 자주 쓰는 모델**, 그리고 히트맵. **개요 / 모델** 탭과 **전체 / 30일 / 7일** 범위를 전환할 수 있습니다. 숫자는 `server/prism_stats.py`가 로컬 T3 데이터베이스를 필요할 때 읽어 계산합니다(읽기 전용, 개수만, 메시지 본문 없음). 카드, 히트맵, 하단 설명 줄은 설정에서 숨길 수 있습니다.

### 데스크 펫과 Obsidian Prism 컴패니언

- **컴패니언**은 [@RMvdesi](https://github.com/RMvdesi)의 [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)에서 vendor한 것(GPL-3.0)입니다: `Clawd + Cat`, `Clawd`, `Cat`, `Dragon`, `Whale`, `All four`, `Four + minis`, 또는 클래식 `Simple` 픽셀 펫. 메시지 박스 위에 앉아 대기 중에도 응답 중에도 애니메이션하며, 드래그할 수 있고, 시스템의 "동작 줄이기" 설정을 존중합니다.
- **클래식 픽셀 펫**: 게, 고양이, 강아지, 토끼, 펭귄, 유령, 로봇. 색상은 테마/코럴/블루/그린/그레이/사용자 지정, 크기는 `S / M / L`, 애니메이션 켜기/끄기. 메시지 박스를 따라 드래그할 수 있고 클릭하면 말을 합니다. 이름을 붙이거나 말풍선 표시 여부, 말하는 빈도(활발함 / 보통 / 조용함), 표시 범위(모든 채팅 / 새 채팅만)를 설정할 수 있습니다. 클릭하면 대화를 걸고, 턴이 시작되고 끝날 때도 말을 걸며, 말풍선을 끄면 빈도 항목이 회색으로 비활성화됩니다.
- **개인화 요소**: 시간대별 인사말에 내 이름 넣기(T3 원래 제목 유지 또는 숨기기도 가능), UI 언어는 앱을 따르거나 中文, English 선택.

### 모양 설정과 Prism 확장

모두 **설정 → 모양 → Prism**에 있습니다(자세한 내용은 아래 [설정](#settings) 참고). 패널, 컨트롤, 카테고리 색상은 현재 테마 변수로 만들어져 다크·라이트·사용자 지정 테마 모두에 맞습니다.

**Prism 확장**은 기본적으로 모두 꺼져 있으며 자유롭게 조합할 수 있습니다:

- **Aura(오라)** — 메시지 박스 뒤의 부드러운 빛(Obsidian Prism). 끄기 / 응답 중 / 항상.
- **Smooth caret(부드러운 커서)** — 메시지 박스 안 텍스트 커서가 부드럽게 이동.
- **Quote selection(선택 영역 인용)** — 채팅에서 텍스트를 선택해 컴포저로 원클릭 인용.
- **Chat font**(기본 / 시스템 / 세리프 / 라운드 / 고정폭)와 **Code font**(Menlo / Monaco / JetBrains Mono / Fira Code, 설치된 경우).
- **Corners**(테마 / 각진 / 부드러움 / 둥글게)와 **Your messages** 말풍선 스타일(테마 / 외곽선 / 틴트 / 민무늬).
- **Wallpaper** — 내 이미지(2 MB 미만)와 흐림 슬라이더.
- **Custom CSS** — 최대 8,000자, 이 기기에서만 적용.
- **Settings file** — `prism-settings.json`을 내보내 다른 컴퓨터에서 가져오기. **Restore extras**로 확장 설정을 기본값으로 복원.

### 캐시 무효화용 Import Map 헬퍼

`src/apply-prism-importmap.cjs`는 선택적 ASAR 후처리 헬퍼로, `ChatView-*.js`와 `usagePagePreferences-*.js`용으로 `data-t3e-prism`이 붙은 `<script type="importmap">`을 주입해 브라우저·데스크톱의 캐시된 탭이 다시 빌드된 청크를 즉시 불러오게 합니다.

<a id="installation"></a>
## 설치

> **이 저장소의 정체:** [`t3code-enhancer`](https://github.com/Barometer-2002/t3code-enhancer)용 오버레이입니다. 소스 파일을 enhancer 소스 디렉터리에 복사한 뒤 enhancer 번들을 다시 빌드/재적용해 사용합니다. **독립형 T3 Code 플러그인이 아니며** T3 Code나 enhancer를 대체하지 않습니다.

### 사전 요구 사항

- **T3 Code** 데스크톱 앱(현재 **0.1.18** 기준).
- 쓰기 가능한 로컬 **t3code-enhancer** 소스 디렉터리(아직 설치하지 않았다면 [Barometer-2002/t3code-enhancer](https://github.com/Barometer-2002/t3code-enhancer)에서 릴리스를 받아 그 README를 따라 설치; enhancer 버전은 T3 Code 버전과 맞춰야 함).
- **Node.js 18+**, **Python 3.9+**(로컬 통계 서비스), `install.sh`용 POSIX 셸(macOS, Linux, Windows의 Git Bash).
- 자격 증명, API 키, 공급자 브리지, 호스트 설정은 필요 없고 저장하지도 않습니다.

설치 순서는 세 단계입니다:

1. `t3code-enhancer`를 설치했거나 압축을 풀어 둡니다(쓰기 가능한 위치).
2. 오버레이를 enhancer 소스 디렉터리에 넣습니다.
3. **T3 Code를 완전히 종료**(트레이 아이콘 포함) → enhancer 번들 재적용 → T3 Code 다시 실행.

<a id="ai-install"></a>
### 방법 A — AI 어시스턴트에게 설치 맡기기 (권장)

아래 프롬프트를 코딩 에이전트(Claude Code, Codex, Cursor, Windsurf, OpenCode 등)에게 붙여 넣으세요. 실행 순서와 안전 규칙이 이미 포함되어 있습니다. 다른 언어 버전(简体中文, 繁體中文, English, 日本語)은 [`docs/ai-install.md`](docs/ai-install.md)에 있습니다.

```text
이 컴퓨터에 T3 Code용 t3code-prism-ui 오버레이를 설치해 주세요.

설명: t3code-prism-ui는 t3code-enhancer용 오버레이이며 T3 Code나 enhancer를 대체하지 않습니다. 신중하게 작업하고 변경한 내용을 보고해 주세요.

1. 먼저 이 저장소의 README와 install.sh를 읽어 주세요.
2. 사전 요구 사항 확인: Node.js 18+, Python 3.9+, T3 Code 데스크톱 앱, 로컬 t3code-enhancer 소스 디렉터리(https://github.com/Barometer-2002/t3code-enhancer , 설치된 T3 Code와 맞는 릴리스). enhancer가 아직 없다면 그 README에 따라 먼저 설치한 뒤 여기로 돌아와 주세요.
3. 이 저장소에서 `node --test test/prism.test.mjs`를 실행해 34개 테스트가 모두 통과하는지 확인해 주세요.
4. 저장소 루트에서 `./install.sh <t3code-enhancer 소스 디렉터리 경로>`를 실행해 주세요. 컴패니언 자산 없이 가볍게 설치하라고 제가 명시한 경우에만 `--no-companions`를 붙여 주세요.
5. macOS에서는 설치 스크립트가 루프백 전용 통계 서비스(127.0.0.1:18482)를 LaunchAgent로 등록합니다. 다른 OS에서는 `python3 server/prism_stats.py`를 백그라운드로 실행하거나 자동 시작에 추가해 주세요.
6. 오버레이를 적용하려면 T3 Code가 완전히 종료되었는지(트레이 아이콘 포함) 확인한 뒤, enhancer 소스 디렉터리에서 `node cli.cjs install`(이미 설치되어 있으면 `node cli.cjs repair`)을 실행하고 T3 Code를 다시 실행해 주세요.
7. 검증: `node scripts/install-overlay.mjs --enhancer-dir <경로> --check`에서 4개 파일 모두 `OK`가 나와야 합니다(`--no-companions`로 설치했다면 같은 인자를 붙임). 그다음 T3 Code → 설정 → 모양을 열어 맨 아래에 Prism 설정 영역이 나타나는지 확인해 주세요.

~/.t3/userdata/settings.json이나 T3 Code 공급자 설정은 편집하지 마세요. enhancer 디렉터리의 Prism 이외 로컬 변경을 덮어쓰지 마세요. .prism-ui-backups/의 타임스탬프 백업을 보존하세요. 업그레이드나 재빌드에 판단이 필요하면 강행하지 말고 저에게 물어보세요.
```

<a id="one-command"></a>
### 방법 B — 원 커맨드 설치 (macOS / Linux / Git Bash)

```bash
git clone https://github.com/AlexLIAOPOLY/t3code-prism-ui.git
cd t3code-prism-ui
./install.sh /path/to/t3code-enhancer
```

`install.sh`는 `node`와 `python3`가 있는지 확인하고 단위 테스트를 실행한 뒤:

- 오버레이 파일 4개를 enhancer 소스 디렉터리에 쓰고, 기존 파일은 타임스탬프와 함께 `.prism-ui-backups/`에 백업합니다;
- 설치 시 `vendor/obsidian-prism/`의 GPL-3.0 자산(컴패니언 등)을 함께 합칩니다(`--no-companions`로 제외);
- enhancer 디렉터리의 상위에 보호 매니페스트 `local-overlay.json`을 씁니다(`--protect`). 이를 인식하는 래퍼 스크립트가 업스트림 자동 덮어쓰기를 피하도록 하기 위함입니다;
- macOS에서는 통계 서비스 LaunchAgent `io.github.t3code-prism-ui.stats`를 등록합니다(루프백 `127.0.0.1:18482` 전용). 다른 OS에서는 직접 `python3 server/prism_stats.py`를 실행하세요.

그다음 **T3 Code를 완전히 종료**하고 enhancer 소스 디렉터리에서 번들을 다시 적용합니다:

```bash
cd /path/to/t3code-enhancer
node cli.cjs repair        # enhancer를 이미 설치한 경우
# 또는: node cli.cjs install # 처음 설치하는 경우
```

T3 Code를 다시 열고 **설정 → 모양**으로 들어가면 맨 아래에 **Prism** 설정 영역이 나타납니다.

<a id="manual"></a>
### 방법 C — 수동 설치 (Windows PowerShell 포함)

```bash
# 1. 단위 테스트 (T3 Code 설치 불필요)
node --test test/prism.test.mjs

# 2. 오버레이 적용 (백업은 <enhancer>/.prism-ui-backups/에 저장)
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --apply --protect

# 3. 새 채팅 카드용 로컬 통계 서비스
python3 server/install_service.py     # macOS 전용: 로그인 시 자동 시작 LaunchAgent
# Windows / Linux에서는 백그라운드로 실행하거나 자동 시작에 추가:
#   python3 server/prism_stats.py
```

Windows PowerShell에서는 같은 `node` 명령을 직접 실행하고(`node .\scripts\install-overlay.mjs --enhancer-dir C:\path\to\t3code-enhancer --apply --protect`), 터미널에서 `python server\prism_stats.py`를 실행하세요. 그다음 T3 Code를 종료하고 enhancer 디렉터리에서 `node cli.cjs repair`를 실행합니다.

**enhancer 소스 디렉터리에 쓰이는 파일**

| 이 저장소 | `t3code-enhancer` 내 대상 | 역할 |
| --- | --- | --- |
| `src/usage-rings-ui.mjs` | `lib/runtime/usage-rings-ui.mjs` | 컨텍스트 카드, 처리량, 쿼터 링, 자동 컴팩션, 통계 카드, 펫, 설정과 확장 |
| `src/usage-rings.cjs` | `lib/patches/usage-rings.cjs` | 위 기능의 enhancer 패치 연결 |
| `src/usage-by-account-ui.mjs` | `lib/runtime/usage-by-account-ui.mjs` | `/usage` 계정 개요 |
| `src/usage-by-account.cjs` | `lib/patches/usage-by-account.cjs` | 계정 사용량 페이지의 패치 연결 |

<a id="maintenance"></a>
### 검증, 업데이트, 복원, 제거

```bash
# enhancer 디렉터리가 이 저장소와 일치하는지 검증
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --check
# --no-companions로 설치했다면 같은 인자를 붙임:
#   node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --check --no-companions

# 최신 GitHub Release에서 안전하게 업데이트(SHA-256 검증)
node scripts/update-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --apply --rebuild
# 또는 git 저장소에서 업데이트:
git pull
./install.sh /path/to/t3code-enhancer

# 최근 백업에서 enhancer 원본 파일 복원
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --restore

# 완전 제거
node scripts/install-overlay.mjs --enhancer-dir /path/to/t3code-enhancer --restore
python3 server/install_service.py --uninstall      # macOS 통계 서비스 LaunchAgent
# 그다음: T3 Code 종료 → enhancer 디렉터리에서 node cli.cjs repair → 다시 실행
```

- **T3 Code 업그레이드:** 먼저 enhancer의 절차를 따르세요(`node cli.cjs status`, T3 Code 종료 후 `node cli.cjs repair`). enhancer 소스 디렉터리가 교체되었다면 `./install.sh /path/to/t3code-enhancer`도 다시 실행하세요.
- **enhancer 업그레이드:** enhancer 소스 디렉터리를 교체한 뒤 `./install.sh`를 다시 실행하세요. `--protect`는 enhancer 디렉터리 상위에 `local-overlay.json`을 써서, 이를 인식하는 래퍼 스크립트가 업스트림 자동 덮어쓰기를 피하도록 돕습니다.
- **컴패니언 자산 없이 설치:** `./install.sh /path/to/t3code-enhancer --no-companions`(또는 `install-overlay.mjs`에 `--no-companions`)는 GPL-3.0 Obsidian Prism 파일을 제외합니다. 컴패니언과 이에 의존하는 확장은 사용할 수 없지만 나머지는 정상 동작합니다.

<a id="settings"></a>
## 설정

**설정 → 모양 → Prism**을 엽니다. 첫 번째 그룹은 카드, 펫, 로컬 언어를 제어합니다(`localStorage`의 `t3e-prism-landing`).

| 설정 | 옵션 | 기본값 | 설명 |
| --- | --- | --- | --- |
| Language | Auto / 中文 / English | Auto | 카드, 펫, Prism 설정의 언어 |
| New chat greeting | Original / By time / Hidden | Original | *By time*은 새 채팅 제목을 시간대 인사말과 이름이 들어간 문구로 바꿈 |
| Your name | 텍스트 | 비어 있음 | 인사말과 펫 대화에 사용 |
| New chat stats card | On / Off | On | 이 컴퓨터의 활동 |
| Default range | All / 30d / 7d | All | 통계 카드의 시작 범위 |
| Heatmap color | Theme / Blue / Green / Orange / Purple | Theme | *Theme*은 현재 테마 색을 따름 |
| Heatmap | On / Off | On | 카드 안 히트맵 표시 |
| Footer line | On / Off | On | 카드 맨 아래 작은 설명 줄 |
| Desk pet | On / Off | On | 메시지 박스를 따라 드래그 가능, 클릭하면 말함 |
| Companions | Clawd + Cat / Clawd / Cat / Dragon / Whale / All four / Four + minis / Simple | Clawd + Cat | [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) 컴패니언(GPL-3.0). 컴패니언을 포함한 설치 필요 |
| Character | Crab / Cat / Dog / Bunny / Penguin / Ghost / Robot | Crab | 클래식 픽셀 펫(컴패니언을 쓸 수 없거나 Simple 선택 시 표시) |
| Pet name | 텍스트 | 비어 있음 | |
| Speech bubbles | On / Off | On | 말풍선 표시 |
| Speech frequency | Often / Normal / Quiet | Normal | 말풍선이 켜져 있을 때 펫이 말하는 빈도. 말풍선을 끄면 비활성화 |
| Pet color | Theme / Coral / Blue / Green / Gray / Custom | Theme | Custom은 색상 선택기를 엶 |
| Size | S / M / L | M | |
| Animation | On / Off | On | 시스템 "동작 줄이기" 설정 시에도 꺼짐 |
| Show pet in | All chats / New chat only | All chats | |

**Prism 확장**은 두 번째 그룹입니다(`t3e-prism-extras`). 변경하지 않는 한 모두 꺼짐/기본값입니다.

| 설정 | 옵션 | 기본값 | 설명 |
| --- | --- | --- | --- |
| Aura | Off / While replying / Always | Off | 메시지 박스 뒤의 부드러운 빛(Obsidian Prism) |
| Smooth caret | On / Off | Off | 메시지 박스 안을 미끄러지는 텍스트 커서 |
| Quote selection | On / Off | Off | 채팅 텍스트를 선택해 컴포저로 인용 |
| Chat font | Default / System / Serif / Rounded / Mono | Default | |
| Code font | Default / Menlo / Monaco / JetBrains / Fira | Default | 설치된 폰트만 적용 |
| Corners | Theme / Sharp / Soft / Round | Theme | |
| Your messages | Theme / Outline / Tint / Plain | Theme | 내 메시지 말풍선 스타일 |
| Wallpaper | 이미지 + 흐림 슬라이더 | 없음 | 이미지는 2 MB 미만 |
| Custom CSS | 텍스트 영역 | 비어 있음 | 최대 8,000자, 이 기기에서만 적용 |
| Settings file | Export / Import | — | `prism-settings.json`(`{ prism, extras }`) 내보내기/가져오기. 가져오면 페이지 새로고침 |
| Restore extras | 버튼 | — | 확장 설정을 기본값으로 되돌림 |

- 첫 번째 그룹 아래의 **Restore defaults**는 `t3e-prism-landing`을 초기화합니다.
- 자동 컴팩션 임계값은 위 두 그룹과 별도로 **스레드별** `localStorage`에 저장됩니다.
- 설정 라벨과 문구는 선택한 언어(中文/English)에 맞춰 표시됩니다.

<a id="how-it-works"></a>
## 동작 방식

1. `install.sh` / `install-overlay.mjs`가 `src/usage-rings-ui.mjs`를 `vendor/obsidian-prism/`의 파일과 합치고(`--no-companions`이면 생략), enhancer 소스 디렉터리의 `lib/runtime`·`lib/patches` 해당 위치에 씁니다.
2. 사용자가 enhancer 번들을 다시 빌드/재적용(`node cli.cjs install` 또는 `repair`)하면, enhancer가 패치와 이 오버레이를 함께 T3 Code의 ASAR에 다시 패키징합니다.
3. 실행 시 오버레이는 T3 Code DOM에서 필요한 앵커(컴포저, Context 트리거, 사용량 페이지, 모양 페이지)를 찾습니다. 앵커가 없으면(T3 디자인 변경 등) 해당 모듈은 마운트되지 않습니다.
4. 새 채팅 통계 카드는 `127.0.0.1:18482`(`/activity`)의 `server/prism_stats.py`에 스레드 전체 개수를 요청합니다. 서비스는 로컬 T3 데이터베이스를 읽기 전용으로 열고 `Host`·`Origin`을 검증하며 개수만 반환하고 메시지 본문은 반환하지 않습니다. 루프백에만 바인딩되므로 휴대폰이나 다른 기기에서는 접근할 수 없습니다.

**저장소 구조**

```text
src/        오버레이 모듈(UI + enhancer 패치 연결, import map 헬퍼)
vendor/     Obsidian Prism 파일(GPL-3.0; LICENSE, NOTICE, THIRD_PARTY_NOTICES 보존)
server/     루프백 전용 통계 서비스 + macOS LaunchAgent 설치 스크립트
scripts/    install-overlay.mjs(apply / check / restore)
test/       독립 단위 테스트(node --test)
docs/       AI 설치 프롬프트와 README 이미지
install.sh  원 커맨드 설치 스크립트
```

<a id="privacy"></a>
## 개인정보, 호환성, 업그레이드

- **기본 로컬 전용.** 텔레메트리나 분석이 없습니다. 선택 사항인 GitHub Releases 업데이트 확인(**설정 → Prism → 자동 업데이트 확인**에서 끌 수 있음)은 `api.github.com`만 조회합니다. 설정은 `localStorage`에 저장되며 통계 서비스는 `127.0.0.1`만 수신하는 읽기 전용입니다.
- **데이터는 내 것.** 이 저장소에는 개인 자격 증명, 토큰, 공급자 브리지, 호스트 설정이 포함되지 않습니다.
- **테마 대응.** 패널은 현재 테마의 CSS 변수를 사용하고, 현재 테마 패널 상단의 장식(예: 눈 덮인 지붕)을 그대로 복제하므로 테마 장식이 숨거나 대체되지 않습니다. 카테고리 색상도 테마에서 파생됩니다.
- **단계적 비활성화.** DOM 앵커가 없거나, T3 레이아웃이 바뀌거나, 통계 서비스가 꺼져 있어도 영향받는 부분만 숨겨지고 T3 Code는 계속 동작합니다.
- **현재 기준:** T3 Code **0.1.18** 및 이에 맞는 `t3code-enhancer`. T3 Code나 enhancer를 업그레이드한 뒤에는 enhancer의 복구 절차를 따르고 이 저장소의 설치 스크립트를 다시 실행하세요.
- **컴패니언은 GPL-3.0.** 정확한 조건은 [라이선스](#license)와 `vendor/obsidian-prism/NOTICE`를 참고하세요.

<a id="troubleshooting"></a>
## 문제 해결

| 증상 | 확인할 내용 |
| --- | --- |
| **모양 페이지에 Prism 설정 영역이 없음** | 설치 후 enhancer 번들을 다시 적용했나요? T3 Code를 완전히 종료(트레이 아이콘 포함)하고 enhancer 디렉터리에서 `node cli.cjs repair`를 실행한 뒤 다시 여세요. `node scripts/install-overlay.mjs --enhancer-dir <폴더> --check`의 4개 파일이 모두 `OK`인지 확인하세요. |
| **설치 직후 `--check`가 `DIFF`를 표시** | 설치할 때 `--no-companions`를 붙였다면 검증에도 같은 인자를 붙이세요. |
| **새 채팅 카드가 안 보이거나 숫자가 없음** | 통계 서비스가 실행 중이 아닙니다. macOS: `python3 server/install_service.py`(또는 LaunchAgent `io.github.t3code-prism-ui.stats` 확인). 기타 OS: `python3 server/prism_stats.py`. 카드는 *이 컴퓨터*의 활동만 집계합니다. |
| **Context 카드가 `—` / 대기 중** | 현재 공급자가 아직 해당 카테고리의 토큰 수를 보고하지 않았습니다. 오버레이는 추정하지 않습니다. |
| **자동 컴팩션 임계값이 회색(`Unavailable`)** | 현재 공급자/스레드가 컴팩션을 지원하지 않습니다. `Auto`는 사용할 수 있습니다. |
| **컴패니언이 안 보임** | `--no-companions`로 설치했거나 vendor 파일이 합쳐지지 않았습니다. 그 플래그 없이 `./install.sh <enhancer 폴더>`를 다시 실행하세요. |
| **T3 Code 업데이트 후 모두 사라짐** | 업스트림 업데이트가 패치된 앱을 덮어쓰는 경우가 있습니다. T3 Code를 종료하고 enhancer의 `repair` 절차를 따른 뒤 이 저장소의 설치 스크립트를 다시 실행하세요. |

<a id="development"></a>
## 개발

```bash
node --test test/prism.test.mjs                  # 34개 테스트, T3 Code 불필요
node scripts/install-overlay.mjs --help          # 설치 스크립트 옵션
```

테스트는 컨텍스트 합계, 실측 파티션, 의심스러운 사용량 감지, 처리량과 TTFT, 컴팩션 임계값과 재설정 시각 보완, 멀티 풀 링, `/usage` 그룹화, 턴 중복 제거, "추정하지 않음" 규칙을 다룹니다. PR 전에 이 테스트들이 모두 통과하도록 유지해 주세요.

<a id="credits"></a>
## 크레딧

- **[t3code-enhancer](https://github.com/Barometer-2002/t3code-enhancer)**(Barometer-2002) — 이 오버레이가 확장하는 T3 Code UI/UX 인핸서.
- **[Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)**([@RMvdesi](https://github.com/RMvdesi)) — 컴패니언 리그, 리플/오라 코어, 부드러운 커서를 GPL-3.0으로 `vendor/obsidian-prism/`에 vendor했습니다. `LICENSE`, `NOTICE`, `THIRD_PARTY_NOTICES.md`를 보존하고 출처 표기를 Prism 설정에도 표시합니다.
- **[T3 Code](https://github.com/pingdotgg/t3code)** — 이 오버레이의 대상 앱.
- 컨텍스트 카드 레이아웃은 Claude Desktop의 컨텍스트 미터에서 영감을 받았습니다.

Anthropic, Google, T3 Code, t3code-enhancer와 제휴 관계가 없습니다.

<a id="license"></a>
## 라이선스

- **이 저장소 전체**는 Obsidian Prism과 동일한 **[GNU General Public License v3.0](LICENSE)**(**GPL-3.0-only**)으로 배포됩니다.
- **`vendor/obsidian-prism/`**은 업스트림 **GPL-3.0-only** 라이선스와 고지를 유지합니다. [`vendor/obsidian-prism/LICENSE`](vendor/obsidian-prism/LICENSE), [`NOTICE`](vendor/obsidian-prism/NOTICE), [`THIRD_PARTY_NOTICES.md`](vendor/obsidian-prism/THIRD_PARTY_NOTICES.md)를 참고하세요.
- 오버레이와 포함된 Obsidian Prism 엔진은 전체적으로 **GPL-3.0-only**로 배포됩니다. `./install.sh <enhancer 폴더> --no-companions`는 컴패니언 자산을 제외하는 선택적 경량 모드이며 저장소 자체는 GPL-3.0-only입니다.
