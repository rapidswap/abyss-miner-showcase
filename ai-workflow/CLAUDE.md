# CLAUDE.md — ABYSS RETURN 작업 규칙 (공통 헌법 + Claude 개발 실행 규칙)

이 문서는 이 프로젝트에서 작업할 때 **항상** 지키는 규칙이다. 1~5장은 Gemini(`GEMINI.md`)와 공유하는 **프로젝트 공통 헌법**이며, 6장은 **Gemini(지휘·디자인·문서) / Claude(개발 실행)** 협업 규칙이다. 규칙과 충돌하는 요청이 오면 작업 전에 먼저 알린다.

## 프로젝트 개요
- 엔진: Godot 4.7 (GDScript), 해상도 1280x720, 렌더러 Forward Plus
- 장르: 증분(incremental) 채굴 + 공장 자동화 + 사망귀환(회차 초기화, 영구 진행 유지)
- 구조: `scripts/`(로직·UI) · `data/`(JSON 데이터) · `tests/`(헤드리스 테스트) · `design/`(밸런스 문서) · `tools/`(밸런스 시뮬)
- 실제 게임: `state.gd`(상태·세이브 v2) · `sim.gd`(생산) · `worldgen.gd`(층 생성) · `defs.gd`(데이터 로드) · `ascent.gd`(상승 저주·야영지) · `reach.gd`(채굴 도달성) · `aim.gd`/`cursor.gd`(조준 UI) · `sfx_synth.gd`/`sfx.gd`(코드 합성 사운드) · `music.gd`(배경음악 — 층별 곡·코어 운반 곡·사망 귀환 곡 크로스페이드, 곡·음량은 `data/sfx.json` 의 `music`, mp3 는 `assets/music/`) · `main.gd`/`ui.gd` · `i18n.gd`(한/영, 원문=키, 번역은 `data/lang/en.json`, 문구를 추가하면 `node tools/i18n_check.mjs`) · `perks.gd`(기억 트리·시너지·정착민 보너스 계산) · `tree_view.gd`/`tree_section.gd`/`tree_layout.gd`/`tree_items.gd`(통합 트리 UI — 연구·계승·스킬·기억 트리가 같은 모양) · `dialogue.gd`(덕수 NPC 대화창) · `death_screen.gd`·`death_summary.gd`(사망·귀환 화면) · `hud.gd`(플레이 HUD) · `machine_marks.gd`(설비 상태 아이콘) · `proximity_card.gd`(근접 카드) · `alert_summary.gd`(병목 칩) · `ascent_card.gd`(귀환 예보 카드)·`camp_pointer.gd`(다음 야영지 화살표) · `confirm_dialog.gd`(확인 창) · `settings.gd`·`settings_panel.gd`(화면 설정) · `pause_menu.gd`(Esc 메뉴) · `sprite_*`·`anim_clock`·`player_anim`·`npc_anim`(캐릭터 스프라이트 애니, 프레임 데이터는 `data/sprites/`, 설계는 `design/CHARACTER_ANIM.md`). 상승 수치는 `data/ascent.json`(검증 시뮬 `tools/demo_ascent_sim.js`, 경로 추출 `tests/run_demo_ascent.gd`, 봇 `tests/play_bot.gd`, 설계 `design/CORE_FUN.md`), 소리 레시피는 `data/sfx.json`, 기억 트리는 `data/memory_tree.json`, 정착민은 `data/settlers.json`. 설계는 `design/RESTORATION.md`.
- 외형은 B 하나(`data/themes/theme.json`, `ui_theme`, `ui_skin*`), 전환 없음.
- 별도 계층(실제 게임과 **연결되지 않음**): `scripts/logic/`·`scripts/state/`·`scripts/data/`, `tests/run_*.gd`, `tools/*.js` 는 장기 설계(130층) 밸런스 검증용 샌드박스다. 오토로드(`Data`/`Game`)는 해제했다.
- 현재 목표: **첫 데모 플레이** — 범위와 남은 일은 `design/DEMO.md`.

---

## 1. 라이선스는 무조건 무료·상용 허용
- 사용하는 모든 외부 자산(코드, 에셋, 폰트, 사운드, 플러그인)은 **상업적 이용이 가능한 무료 라이선스**여야 한다.
  - 허용: MIT, Apache-2.0, BSD, CC0, CC-BY(출처 표기 가능한 경우), OFL(폰트)
  - 금지: GPL/AGPL 계열 코드(게임 코드에 섞는 경우), CC-NC(비상업), CC-ND, 라이선스 불명, "개인 사용 한정"
- 외부 자산을 추가할 때는 **같은 작업 안에서** `CREDITS.md`에 `이름 · 출처 URL · 라이선스 · 용도`를 기록한다. 기록 없는 자산은 추가하지 않는다.
- 라이선스를 확인하지 못했으면 쓰지 말고 사용자에게 묻는다. 추측으로 넣지 않는다.
- 가능하면 외부 자산 없이 **직접 만든다** (현재 `art.gd`처럼 코드로 그리는 방식 우선).
- 유료 플러그인/에셋, 구독형 서비스, 서버 비용이 드는 기능은 도입하지 않는다.

## 2. 우리만의 특별함 (차별점)
- 이 게임의 정체성: **"죽으면 돌아온다" — 사망귀환 루프 + 공장 설계 + 병목을 눈으로 읽는 재미.**
- 새 기능/콘텐츠를 넣기 전에 스스로 묻는다: **"이게 다른 증분/공장 게임에도 있는 흔한 기능인가, 아니면 사망귀환·공장 구조와 맞물려 우리만의 선택을 만드는가?"**
  - 흔한 기능이면 우리 시스템과 연결하는 방식으로 바꾸거나 보류한다.
- 숫자만 올라가는 증가는 지양하고, **의미 있는 선택(트레이드오프)** 을 만든다. 업그레이드는 "무조건 좋은 것"보다 "무엇을 포기할지"가 있어야 한다.
- 새 기능 제안 시 한 줄로 **"이 기능의 우리만의 점"** 을 함께 적는다.
- 레퍼런스는 **참고만** 하고 베끼지 않는다 (이름, 아트, 문구, 고유 메커니즘 복제 금지 — 라이선스/법적 위험).

## 3. UI/UX — 특히 UX가 최우선
UI 작업 전에 레퍼런스 게임/앱의 같은 상황 처리를 먼저 떠올리고(예: Factorio, Satisfactory, Shapez, Cookie Clicker 계열, Antimatter Dimensions, Dyson Sphere Program), 우리 방식이 그보다 **불편하지 않은지** 확인한다.

### UX 원칙
1. **첫 5분**: 신규 플레이어가 설명 없이도 첫 행동을 할 수 있어야 한다. 튜토리얼은 짧고 건너뛸 수 있게, 실제 조작으로 진행한다.
2. **즉각적 피드백**: 모든 입력(클릭, 설치, 구매, 실패)에는 시각·텍스트(가능하면 소리) 피드백이 있어야 한다. 반응 없는 클릭 금지.
3. **실패 이유 설명**: 안 되는 행동은 막기만 하지 말고 **왜 안 되는지, 무엇이 필요한지** 보여준다. (예: "철 12개 부족")
4. **정보 계층**: 지금 필요한 정보만 크게, 나머지는 툴팁/상세. 한 화면에 정보를 과적재하지 않는다.
5. **병목 가시화**: 설비 정지·막힘 원인은 항상 UI에서 읽혀야 한다 (`status` 표시).
6. **실수 복구**: 설치/철거/구매는 되돌리기 쉽게. 파괴적 행동(사망귀환, 초기화)은 확인 단계 + 잃는 것/얻는 것 명시.
7. **오프라인/재접속**: 복귀 시 무엇이 일어났는지 요약해서 보여준다. 진행이 조용히 사라지면 안 된다.
8. **입력 편의**: 마우스만으로 되고, 단축키가 있으면 UI에 표기한다. 드래그 설치, 연속 설치, 다중 선택 같은 반복 노동 감소 기능을 우선한다.
9. **저장 신뢰**: 자동 저장, 저장 실패 시 알림. 데이터 손실은 최악의 UX다.

### UI 원칙
- 색 대비 충분히(본문 텍스트 WCAG AA 4.5:1 목표), **색만으로 정보를 구분하지 않는다**(아이콘/모양/텍스트 병행).
- 폰트 크기·여백·정렬을 일관되게 유지. 매직넘버 대신 공용 상수/테마 사용.
- 애니메이션은 짧게(대부분 0.1~0.3s), 정보 전달 목적일 때만. 과한 흔들림/번쩍임 금지.
- 1280x720 기준으로 설계하되 `stretch aspect=expand`에서 다른 비율도 깨지지 않게 확인.
- UI 변경 후에는 **실제 화면을 캡처**(`tests/shot.gd`)해서 눈으로 확인한 뒤 완료 처리한다. 코드만 보고 "됐다"고 하지 않는다.

## 4. 유지보수 가능한 구조
### 구조 원칙
- **로직과 표현 분리**: 시뮬레이션/상태(`state.gd`, `sim.gd`, `worldgen.gd`)는 UI·씬에 의존하지 않는다. UI(`ui.gd`, `main.gd`)는 상태를 읽고 명령만 보낸다.
- **데이터 주도**: 아이템·조합·기술·스킬·경제 수치는 코드에 하드코딩하지 말고 `data/*.json`에 둔다. 새 콘텐츠는 가능하면 **JSON 추가만으로** 되어야 한다.
- **매직넘버 금지**: 밸런스 값은 `data/economy.json` 또는 이름 있는 상수로. 인라인 숫자 리터럴 금지.
- **한 파일 한 책임**. 파일이 ~600줄을 넘으면 분리를 제안한다 (현재 `main.gd`, `ui.gd`가 후보).
- 순환 참조 금지. 의존 방향: `data → defs → state/sim → main/ui`.
- 중복 코드 3번 나오면 함수로 묶는다. 단, 미리 만드는 과한 추상화는 금지 (필요할 때 만든다).

### 세이브 호환성 (매우 중요)
- 세이브 포맷을 바꾸면 **버전 번호를 올리고 마이그레이션**을 작성한다. 기존 세이브가 깨지면 안 된다.
- 저장은 `tmp → 교체 → bak` 방식 유지(`state.gd`). 이 안전장치를 약화시키지 않는다.
- 새 필드는 `from_dict`에서 **기본값 처리**를 해서 구버전 세이브도 읽히게 한다.

### 코드 스타일 (GDScript)
- `.editorconfig` 준수 (탭 들여쓰기 등).
- 정적 타입 힌트 사용: `var x: int`, `func f(a: String) -> bool`.
- 이름: 함수/변수 `snake_case`, 클래스 `PascalCase`, 상수 `UPPER_SNAKE`, private은 `_접두`.
- 함수는 짧게(대략 40줄 이내). 중첩 3단계 이상이면 분리.
- 주석은 **"왜"** 를 설명한다 ("무엇"은 코드가 말한다). 파일 맨 위 `##` 문서 주석(현재 방식)은 유지·갱신한다.
- 한국어/영어: 주석과 UI 문구는 한국어, 식별자는 영어.
- 죽은 코드, 주석 처리된 코드, 임시 디버그 출력은 남기지 않는다.

### 테스트와 검증
- 로직을 바꾸면 `tests/smoke.gd`에 검증을 **추가/갱신**한다. 버그를 고치면 재발 방지 테스트를 먼저 추가한다.
- 작업 완료 전 반드시 실행:
  ```powershell
  godot --headless --path . --script res://tests/smoke.gd
  ```
  실패가 있으면 완료라고 말하지 않고 실패 내용을 그대로 보고한다.
- 밸런스를 바꾸면 `design/BALANCE.md`를 갱신하고 `tools/balance_sim.js`로 시뮬레이션해 결과를 확인한다.
- 실행해 보지 않은 것은 "검증함"이라고 쓰지 않는다. 검증 못 했으면 못 했다고 말한다.

### 문서화
- 설계 의도·결정 이유는 `design/`에 남긴다. 구조가 바뀌면 이 `CLAUDE.md`의 개요도 갱신한다.
- 외부 자산은 `CREDITS.md`, 변경 이력은 `CHANGELOG.md`(필요 시 생성)에 기록한다.

---

## 5. 작업 방식 (Claude가 지킬 것)
1. **작업 전**: 관련 파일을 먼저 읽고 기존 패턴을 따른다. 새 패턴은 이유가 있을 때만.
2. **작은 단위로**: 한 번에 하나의 목적. 요청 범위를 넘는 리팩터링은 하지 말고 제안만 한다.
3. **기능 제안 시 체크리스트** (한 줄씩 답한다):
   - 라이선스 문제 없는가? (규칙 1)
   - 우리만의 점은 무엇인가? (규칙 2)
   - UX가 레퍼런스보다 나쁘지 않은가? (규칙 3)
   - 데이터/구조로 유지보수 가능한가? (규칙 4)
4. **완료 보고**: 무엇이 바뀌었는지, 무엇을 검증했는지, 검증하지 못한 것이 무엇인지 솔직하게 적는다.
5. **불확실하면 묻는다**: 라이선스, 세이브 호환, 파괴적 변경은 추측하지 않는다.
6. **스킬과 규칙이 충돌하면 반드시 사용자에게 알린다.** 외부 스킬(`router`, `godot`, `disciplines` 등)이 제안하는 방식이 이 문서의 규칙과 다르면:
   - 조용히 한쪽을 고르지 않는다. 작업을 멈추고 **어떤 스킬의 어떤 제안이 어떤 규칙과 충돌하는지** 한두 줄로 알린다.
   - 기본 권장안은 CLAUDE.md 규칙을 따르는 쪽이며, 사용자가 선택하면 그대로 진행한다.
   - 충돌이 아닌 단순 보완(규칙에 없는 내용)은 알리지 않고 스킬을 따라도 된다.
7. 이 프로젝트는 git 저장소다 — 비공개 `rapidswap/abyss-miner`(브랜치 `main`, 개발 본진). 큰 변경 전에는 커밋해 되돌릴 지점을 만든다. 커밋·push 는 사용자가 요청할 때만 한다.
8. **공개 저장소 경계 (상업 프로젝트)**: 공개 쇼케이스 `rapidswap/abyss-miner-showcase` 에는 README·스크린샷/GIF·AI 개발 방식 문서(이 문서, `GEMINI.md`, `.claude/agents/`, `.agents/`, 설계 문서 일부)만 올린다. **게임 소스(`scripts/`, `*.tscn`, `project.godot`), `data/`, `assets/`, `fonts/`, `tests/` 코드, `tools/` 는 공개 저장소에 넣지 않는다.** 공개본에 넣을 문서는 경로·개인정보를 확인한 뒤 복사한다.

---

## 6. 듀얼 AI 협업 및 개발 실행 규칙 (Gemini 지휘 / Claude 개발)
이 프로젝트는 **Gemini(Antigravity, `GEMINI.md`)가 총괄 지휘·설계·아트/UI·UX 디자인·문서/기록을 담당**하고, **Claude가 실제 코드 동작 구현·밸런스 시뮬레이션·QA 테스트·코드 리뷰를 전담**한다.
에이전트 정의는 Mixdog 전용 에이전트(`gameplay-dev`, `ui-dev`, `data-balance`, `qa-tester`, `code-reviewer`) 및 `.claude/agents/*.md`, 큰 작업 명세서는 `.agents/handoff/CURRENT_TASK.md`(작은 작업은 지휘관 브리프 직접 전달), 잠금 보드는 `.claude/team/LOCKS.md` 다. Claude 하위 에이전트의 기본 모델은 **Sonnet 5.5**(`anthropic-oauth / claude-sonnet-5-5`)이며, 같은 작업이 Sonnet 으로 두 번 기준에 못 미치면 지휘 판단으로 그 작업 하나만 **Opus 5.5**(`claude-opus-5-5`)로 다시 맡길 수 있다(사용 사실과 이유를 보고한다). Godot 실행 파일은 PATH 에 없으므로 `<GODOT_4_7_2_CONSOLE_EXE>` 전체 경로로 실행한다 (`tests/smoke.gd` 는 헤드리스 가능, `tests/tutorial.gd`·`*_shot.gd` 는 렌더러가 필요해 창 모드). 모든 에이전트는 이 문서 1~5장을 그대로 지키고, 아래를 추가로 지킨다. 사용자 지시가 항상 최우선이며, 개발 작업은 Gemini 가 작성한 브리프 또는 명세서를 따른다.

### 6.1 역할 (Gemini 지휘·디자인·문서 ↔ Claude 개발 실행)
| # | 담당 / 에이전트 | 하는 일 | 하지 않는 일 |
|---|---|---|---|
| G1 | **Gemini (지휘·아키텍트)** | 전체 지휘, 구조·설계, 작업 분해·지시(`.agents/handoff/`), 우선순위, 최종 검수·보고 | 게임 코드(`scripts/`, `tests/`) 직접 구현 |
| G2 | **Gemini (아트·UX·문구)** | 비주얼 방향, UI/UX 설계, 테마(`data/themes/`), 아트·에셋(`assets/`, `fonts/`, `design/char_proto/`), 대사·번역(`data/lang/`), 캡처 시각 검수 | GDScript UI 동작 코드 구현 |
| G3 | **Gemini (문서·`chronicler`)** | `design/` 문서, `CREDITS.md`, `CHANGELOG.md`, 쇼케이스/출시 자료, Obsidian `GameDev Knowledge` 기록·커밋·push | 게임 코드 수정 |
| 1 | `gameplay-dev` (Claude) | 순수 게임 로직·세이브 구현 | UI 코드, 밸런스 수치 결정, 테스트 작성 |
| 2 | `ui-dev` (Claude) | Gemini 의 디자인·테마·에셋·문구 스펙을 동작하는 GDScript UI·씬·이펙트·사운드 코드로 구현 | 디자인 방향·카피 임의 변경, 게임 규칙 구현, 밸런스 수치 결정 |
| 3 | `data-balance` (Claude) | `data/*.json` 수치·스키마 확장, 시뮬레이션, 샌드박스, `design/BALANCE.md` 시뮬 결과 갱신 | 실제 게임 코드 수정 |
| 4 | `qa-tester` (Claude) | 테스트 작성·실행, 버그 재현, 화면 캡처 생성 및 결과 보고 | 실패를 고치기 위한 제품 코드 수정 |
| 5 | `code-reviewer` (Claude) | 메모리·성능·안정성·설계 리뷰 (**읽기 전용**) | 어떤 파일도 수정하지 않음 |

> 참고: `.claude/agents/architect.md` 와 `chronicler.md` 는 기본 역할을 Gemini 로 이관했으며, 사용자가 Claude 에서 직접 지시한 예외 상황에서만 보조로 사용한다.

### 6.2 파일 소유권 (한 파일 = 한 소유자)
| 소유자 | 파일 |
|---|---|
| **Gemini (지휘·설계·문서)** | `design/` (`BALANCE.md` 시뮬 수치 제외), `.agents/`, `.claude/team/RESUME.md`, `CREDITS.md`, `CHANGELOG.md`, Obsidian 보관함 `<OBSIDIAN_VAULT>/GameDev Knowledge` 의 `20 프로젝트/ABYSS MINER/`, `50 일지/ABYSS MINER/` |
| **Gemini (디자인·아트·문구)** | `data/themes/`, `data/lang/`, `design/char_proto/`, `assets/`, `fonts/` |
| `gameplay-dev` (Claude) | `scripts/` 의 `state` `sim` `worldgen` `ascent` `reach` `hazard` `perks` `quests` `defs` `.gd` |
| `ui-dev` (Claude · 코드 구현) | `main.tscn` `title.tscn`, `scripts/` 의 `main` `ui` `ui_style` `ui_tokens` `fmt` `hud` `machine_marks` `proximity_card` `alert_summary` `confirm_dialog` `settings` `settings_panel` `death_screen` `death_summary` `ui_font` `title` `title_scenery` `pause_menu` `dialogue` `curse_gauge` `hazard_bar` `tree_view` `tree_section` `tree_layout` `tree_items` `aim` `cursor` `art` `fx` `sfx` `sfx_synth` `i18n` `ui_theme` `ui_skin` `ui_skin_*` `hud_fold` `prod_rows` `prod_panel` `subhead` `restore_row` `toggle_chip` `voice` `voice_plan` `voice_synth` `sprite_data` `anim_clock` `sprite_baker` `player_anim` `npc_anim` `sprite_view` `world_chars` `ascent_card` `camp_pointer` `demo_clear_view` `key_badge` `dialogue_markup` `hotbar_layout` `curse_vignette` `symbol_icons` `music` `title_factory` `title_pixel` `floor_fade` `duksu_guide` `slot_panel` `.gd`, `data/sfx.json`, `data/voices.json`, `data/sprites/` |
| `data-balance` (Claude) | `data/*.json`(위 제외), `tools/`, `scripts/logic/` `scripts/state/` `scripts/data/` `scripts/autoload/`, `tests/run_*.gd`, `design/BALANCE.md` |
| `qa-tester` (Claude) | `tests/` (`run_*.gd` 제외) — **`tests/smoke.gd` 는 qa-tester 단독** |
| 공유 (잠금 필수) | `GEMINI.md` `CLAUDE.md` `CREDITS.md` `CHANGELOG.md` `project.godot` `.claude/settings.json` `.claude/agents/` |

새 파일은 만든 담당자가 소유하고, 완료 보고에 경로를 적어 Gemini 가 이 표와 `GEMINI.md` 를 동기화할 수 있게 한다. 위 표에 없는 기존 파일은 Gemini(지휘관)가 소유자를 정한다.

### 6.3 동시 수정 금지
1. **Claude 구현 에이전트는 자기 소유 파일만 수정한다.** Gemini 소유 파일(`design/`, `data/themes/`, `data/lang/`, `assets/`, `fonts/`)이나 다른 에이전트 파일의 변경이 필요하면 임의로 고치지 말고 완료 보고에 제안으로 남긴다 (단, `.agents/handoff/CURRENT_TASK.md` 에 수정 허용이 명시된 경우 예외).
2. 소유자 아닌 파일·공유 파일을 꼭 직접 고쳐야 하면 `.claude/team/LOCKS.md` 에 `파일 · 에이전트 · 작업 · 시각` 을 적고 시작하며, 끝나면 지운다. **이미 잠긴 파일은 손대지 않는다.**
3. 같은 파일을 대상으로 한 작업 둘은 동시에 배정하지 않는다.
4. 작업 시작 전에 대상 파일을 다시 읽는다. Gemini 또는 다른 에이전트가 방금 바꿨을 수 있다.
5. 인터페이스(함수 시그니처, 반환 Dictionary 키, JSON 키)를 바꾸면 쓰는 쪽과 Gemini 에게 알린다. JSON 키는 지우지 않고 추가로만 확장한다.

### 6.4 작업 흐름
`Gemini 기획·설계·디자인·지시(큰 작업은 .agents/handoff/CURRENT_TASK.md, 작은 작업은 에이전트 브리프) → (버그일 때 Claude qa-tester 가 실패 테스트 먼저) → Claude 구현(gameplay-dev / ui-dev / data-balance) → Claude qa-tester 검증·캡처 → Claude code-reviewer 리뷰 → Gemini 시각 검수·최종 보고·Obsidian 기록`.
- 세이브 포맷 변경·파괴적 변경·외부 자산 추가·대규모 분리 리팩터링은 **사용자 승인 후** 시작한다.
- 명세서와 코드 현실이 충돌하거나 더 나은 기술 대안이 있으면 임의로 방향을 틀지 않고 근거(파일:줄, 실행 결과)와 함께 Gemini/사용자에게 올린다.
- 완료 보고는 5장 4항 형식(바뀐 것 / 검증한 것 / 검증 못 한 것 / 캡처 경로 / 확인 필요 사항)을 따른다.

### 6.5 완료 보고 및 기록 경계
- Claude 는 요청받은 구현·테스트·리뷰를 마치면 **구조화된 완료 보고만 간결하게 반환**한다.
- **`git commit` / `git push`, `design/` 최종 문서화, Obsidian `GameDev Knowledge` 기록, 사용자용 최종안 정리는 Gemini 가 담당한다** (사용자가 Claude 에게 직접 명시적으로 지시한 경우에만 예외).
