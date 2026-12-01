# ABYSS MINER — 기술 설계서 v1 (첫 데모 기준)

> 작성: 지휘관(메인 세션) · 2026-12-01
> 근거: 에이전트 팀 1단계 독립 조사 6건 + 2단계 토론 6건. 요약은 `.claude/team/PHASE1_DIGEST.md`.
> 팀 규칙: `CLAUDE.md` 6장. 이 문서는 **설계와 결정**이며 아직 아무 코드도 바뀌지 않았다.

**검증 수준 표기**
- [실행] 명령을 실행해 결과를 확인한 것
- [코드] 코드를 직접 읽어 확인한 것
- [추정] 코드 정황에서 추론한 것

## 0. 한 줄 요약
게임은 돌아가고 `smoke.gd` 도 통과한다(172/0, [실행]). 그러나 데모 전에 막아야 할 문제가 셋 있다.
1. 세이브가 조용히 망가질 수 있다.
2. 게임 규칙의 상당 부분이 테스트할 수 없는 `main.gd`/`ui.gd` 안에 있다.
3. 데이터 주도 원칙이 실게임에는 거의 적용돼 있지 않다.

순서는 **안전망 테스트 → 세이브 안전 → 데모 차단 UX → 규칙 이전 → 데이터 이전** 이다.

---

## 1. 현재 구조 진단

### 1.1 의존성 [코드]
```
i18n, ui_style, ui_font, hazard_bar          (잎)
defs ─→ i18n
worldgen, reach, ascent, hazard ─→ defs
perks ─→ defs, i18n
state ─→ defs, worldgen, i18n, perks
main ⇄ ui                                   (덕타이핑 양방향 결합)
```
- preload 순환은 없다.
- 로직 파일은 Node, Input, Sfx 를 쓰지 않는다.
- 위반이 셋 있다.
  - ① `ui.gd` 의 `var main`(무타입)이 `main.` 을 55회 접근한다(S 19, sfx 14).
  - ② UI 가 상태를 직접 바꾸고 `S.save_game()` 을 호출한다(ui.gd:554, 734, 747, 826).
  - ③ 로직이 `I18n.t` 나 한글 문자열을 반환한다(state.gd:212, perks, sim status, `research()` 사유).

### 1.2 표현 계층에 있는 게임 규칙 [코드]
| 규칙 | 현재 위치 |
|---|---|
| 저주 증감·단계·사망 판정 | main.gd:594-611 `_update_curse` |
| 계단 이동·클리어 판정 | main.gd:864-910 `_go_down` `_go_up` |
| 코어 줍기 | main.gd:837-862 `_interact` |
| 설치 판정·설치·철거 | main.gd:725-813 `place_problem` `_try_place` `_try_remove` |
| 곡괭이 채굴 완료 | main.gd:661-706 `_update_mining` |
| 퀘스트 보상 | main.gd:244-273 |
| 계승 선택 검증 | ui.gd:760-811 |

`smoke.gd` 는 main 과 ui 를 로드하지 않는다. 그래서 위 규칙은 **헤드리스 테스트 공백**이다([코드] grep 0건).

### 1.3 데이터 [코드]
- 실게임이 읽는 JSON 은 `ascent`, `memory_tree`, `settlers`, `sfx`, `lang` 뿐이다.
- 아이템·설비·레시피·기술·스킬은 `defs.gd:37-100` 에 하드코딩돼 있다.
- `data/items|tech|skills|economy|combos|curse|hidden_skills.json` 은 **샌드박스 전용**이다. 실게임과 수치가 이미 다르다(기술 7 대 12, 히든 스킬 2 대 30+).
- 밸런스 상수가 `state.gd`, `sim.gd`, `perks.gd`, `main.gd` 에 인라인으로 박혀 있다. 목록은 gameplay-dev 의 1단계 보고에 있다.

### 1.4 테스트
- `smoke.gd`: 623줄짜리 `_init` 하나, PASS 172/0 [실행].
- `tutorial.gd`: 헤드리스에서 36행 `save_png` null 로 멈춘다. 로직 체크 33개가 **미검증** 상태다 [실행].
- Godot 실행 경로: `C:\Users\user\Downloads\Godot_v4.7.2-stable_win64.exe\Godot_v4.7.2-stable_win64_console.exe` (PATH 에 없음).

---

## 2. 위험 목록 (심각도 순)
| ID | 문제 | 심각도 | 근거 |
|---|---|---|---|
| R1 | 저장이 tmp·rename 결과를 검사하지 않는다. 손상된 main 이 다음 저장 때 bak 를 덮어 **안전망이 15초 안에 사라진다**. 실패해도 알림이 없다 | 중요(상) | state.gd:453-462 [코드], 3명 독립 확인 |
| R2 | 맵 밖 칸이 STONE 으로 취급돼 채굴 가능 판정을 받는다. `set_tile` 경계 검사가 없어 **다른 줄의 칸이 바뀌고**, 마지막 줄이면 스크립트 오류가 난다 | 중요(중) | reach.gd:77 + state.gd:162 [코드], 재현 [미실행] |
| R3 | 층 수가 다른 세이브를 로드하면 bak 폴백이나 알림 없이 회차를 `new_run` 한다 | 중요(중) | state.gd:399-402 [코드] |
| R4 | `Defs._load_json` 실패 시 `{}` 를 돌려줘 `ASCENT["camp"]` 등에서 KeyError 가 난다. export 빌드에서 JSON 포함 여부를 확인하지 않았다 | 중요 | defs.gd:15-20 [코드], export [미실행] |
| R5 | `from_dict` 가 `pos=[]`, 음수 dir, 알 수 없는 `res`, version>4 를 방어하지 않는다 | 사소~중 | state.gd:44, 420, 431 [코드] |
| R6 | 성능: 퀘스트 목표를 0.25초마다 전체 맵 BFS 로 찾는다. `_draw_tile` 이 매 프레임 문자열 키를 만든다. `Perks.totals` 캐시가 없다 | 중요 | main.gd:271, 1218-1280, perks.gd:157 [코드], 비용 [추정] |
| R7 | 사운드 워커 태스크를 씬 전환 때 정리하지 않는다 | 중요(하) | sfx.gd:55-82 [코드], 영향 [추정] |
| R8 | 사망 화면 시작 버튼이 스크롤 아래에 숨는다. 우하단 조준 패널이 잘린다 | 데모 차단 UX | shot_death.png, shot_game.png [실행: 캡처 확인] |

---

## 3. 결정 (쟁점별 판정)

### D1 규칙 이전 구조 — **결정: `scripts/run_rules.gd` (gameplay-dev) + `build_controller.gd` (ui-dev)**
- 토론 결과 다섯 명이 수렴했다. architect 의 `actions.gd`, ui-dev 의 `run_flow.gd`, gameplay-dev 의 `actions.gd` 는 이름만 다르고 같은 안이다.
- **`run_rules.gd`** (RefCounted, static, 상태만 받음, UI 모름)
  - 담는 것: 층 이동, 코어 회수, 설치/철거 판정과 실행, 곡괭이 채굴 완료, 퀘스트 보상, 계승 검증.
  - 저주 틱은 저주 규칙이 이미 있는 `ascent.gd` 에 `tick_curse(s, dt)` 로 넣는다.
  - 파일이 600줄을 넘으면 그때 나눈다.
- **반환 형식: `RuleResult`** (gameplay-dev 소유의 작은 RefCounted 클래스)
  - 필드: `ok: bool`, `code: StringName`, `events: Array[Dictionary]`
  - code-reviewer 의 "Dictionary 키 오타가 런타임까지 숨는다" 지적을 받아들였다.
  - `code` 는 번역 키가 아니라 id 다. 문구 번역은 UI 가 한다(F6).
- **`build_controller.gd`, `tutorial_controller.gd`, `world_renderer.gd`, `death_screen.gd`** (ui-dev 소유)
  - 하는 일: 입력 처리, `RuleResult.events` 를 받아 토스트·sfx·fx 재생, 그리기.
- **이전 방식** (code-reviewer: 호출 순서 의존이 최대 위험)
  - 함수 하나씩 옮기고, 옮긴 직후 smoke 를 돌린다.
  - `die` 는 sim 이벤트 루프 안에서 호출되고, `_go_up` 은 저주를 더한 뒤 `die("clear")` 를 부른다. 이런 **호출 순서는 바꾸지 않는다.**
  - `die` 직후에는 같은 프레임 처리를 중단한다(return).

### D2 main↔ui 결합 — **결정: typed `GameContext` (ui-dev 소유), 시그널은 새로 늘리지 않음**
- `ui.setup(ctx: GameContext)`. 이렇게 하면 `var main` 무타입 덕타이핑이 사라진다.
- 읽기 접근: `ctx.S`, `ctx.sfx`, `ctx.rates`, `ctx.tool`, `ctx.tex`.
- **명령은 `GameContext` 의 메서드로 둔다** (`research(id)`, `toggle_inherit(id)`, `start_next()`, `set_tool(i)`, …).
  - 이 메서드가 `run_rules` 를 부르고, 성공했을 때만 저장한다.
  - 즉 **상태를 바꾸고 저장하는 길이 하나로 모인다**(code-reviewer 제안).
- 의견 차이와 판정
  - ui-dev 는 명령 약 5개를 시그널로 하자고 했다.
  - architect 와 code-reviewer 는 호출 경로 추적과 연결 누수를 이유로 반대했다.
  - **메서드 방식으로 정했다.** 추적이 쉽고, 저장 경로를 강제할 수 있기 때문이다.

### D3 실게임 데이터와 샌드박스 — **결정: 이름 충돌 없는 새 경로, 샌드박스 격리는 데모 이후**
- 실게임 수치는 **`data/balance.json`** 에 둔다(data-balance 소유).
  - 키 묶음: `sim.*`, `heat.*`, `overclock.*`, `cost.*`, `end_run.*`, `memory.*`, `curse.recover_per_sec`.
- 실게임 콘텐츠는 **`data/content/items.json`, `machines.json`, `recipes.json`, `techs.json`, `skills.json`** 에 둔다.
  - 하위 폴더를 쓰면 샌드박스의 `data/items.json` 과 이름이 겹치지 않는다. `game_` 접두어보다 이 편이 덜 지저분하다.
  - 로드는 gameplay-dev 가 `defs.gd` 에서 한다.
- **샌드박스 `sandbox/` 격리는 데모 이후로 미룬다.**
  - 다수 의견(architect 2단계, gameplay-dev)을 따랐다.
  - data-balance 는 지금 하자고 했다. grep 으로 확인한 영향은 경로 3곳과 문서 6곳이다.
  - 그래도 이동량에 비해 데모 가치가 없고, 위 경로를 쓰면 이름 충돌도 생기지 않는다.
  - 대신 data-balance 가 샌드박스 JSON 7개에 `"_sandbox": "실게임이 읽지 않음"` 키를 넣어 혼동을 막는다(키 추가만이라 안전).
- 실게임용 **`tools/ascent_sim.js`** 를 새로 만든다(data-balance). `ascent.json` + `memory_tree.json` + `settlers.json` 으로 층별 야영지 필요 수를 계산한다.
- `Defs` 에 공용 JSON 로더를 둔다(R4, gameplay-dev).
  - `load()` 를 먼저 시도하고, 실패하면 `FileAccess` 로 읽는다.
  - 필수 키를 검증하고, 실패하면 `push_error` 와 함께 기본값을 쓴다.
  - `sfx.gd` 와 `i18n.gd` 도 이 로더를 쓰도록 ui-dev 에게 요청한다.

### D4 테스트 파일 소유권 — **결정: 파일 단위 소유, 러너는 qa 단독**
- 분할 후 구조
  - `tests/smoke.gd` 는 러너만 맡는다. 시스템별 파일을 순서대로 호출해 합산하고, 실행 명령과 exit code 는 그대로 둔다.
  - 공용 헬퍼는 `tests/_t.gd` 에 둔다.
  - 이 둘은 **qa-tester 단독 소유**다.
- 시스템별 소유자

| 파일 | 소유자 |
|---|---|
| `test_state_save.gd` `test_sim.gd` `test_worldgen.gd` `test_ascent_hazard.gd` `test_perks_tree.gd` `test_run_rules.gd` | gameplay-dev |
| `test_i18n.gd` `test_sfx.gd` `test_ui_*.gd` | ui-dev |
| `test_data_integrity.gd` | data-balance |
| `test_tutorial_flow.gd` (헤드리스판) | qa-tester |

- 판정 이유
  - architect 는 "smoke.gd qa 단독"을 유지하자고 했다. 그 목적은 "한 파일에 두 명이 동시에 쓰지 않는 것"이다.
  - 파일을 나누고 파일별 소유자를 두면 그 목적을 지키면서 qa 병목도 없앤다(qa-tester 안 채택).
- 버그 수정 흐름
  - qa-tester 가 `tests/regress_<번호>.gd` 에 실패 테스트를 먼저 쓴다.
  - 소유자가 고친다.
  - qa 가 해당 시스템 파일로 옮기고 regress 파일을 지운다.
- 분할을 끝낸 뒤 `CLAUDE.md` 6.2 를 갱신한다.

### D5 우선순위 — 아래 4장

### 기타 결정
- **F11 야영지 필요 수**: 감소량은 유지하고 `DEMO.md` 를 상태별 표로 고친다(architect).
  - 기술과 스킬만 있을 때 3개, 기억 트리 전체를 찍었을 때 2개, 하람 버프 중 1개.
  - 하람 버프를 0.30 에서 0.20 으로 낮출지는 **사용자 결정**이다(U4).
- **F12 트레이드오프 부족**: 설계 과제로 등록한다(architect 설계, data-balance 수치).
  - JSON 만으로 되는 안: 야영지 재충전 0 으로 소모품화, 기억 트리 저주 가지의 비용을 가파르게.
  - 코드가 필요한 안: 기억 노드 상호 배타, 스킬의 대가. 이건 데모 이후로 미룬다.
- **F6 문구 분리**: 로직은 id 를 반환하고 UI 가 번역한다. 이전은 D1 작업 안에서 함께 한다.

---

## 4. 실행 계획

### 단계 0 — 안전망 테스트 (승인 불필요)
- 왜 먼저인가: 규칙 이전과 세이브 수정 **전에** 현재 동작을 고정해야 한다.
- 순서: 0-1 이 다른 모든 단계의 기반이다. 0-2·0-3 은 서로 독립이다.

| # | 작업 | 담당 | 완료 조건 |
|---|---|---|---|
| 0-1 | `smoke.gd` 를 러너 + `_t.gd` + 시스템별 파일로 분할 (내용 변경 없이 이동만) | qa-tester | PASS 172/0 유지 |
| 0-2 | `tutorial.gd` 에서 캡처를 분리해 `test_tutorial_flow.gd` 를 헤드리스로 만든다 | qa-tester | 33개 체크가 헤드리스로 돈다 |
| 0-3 | 특성화 테스트(regress) 추가 | qa-tester | 현재 동작이 고정되거나, 버그면 실패로 기록된다 |

0-3 에서 추가할 테스트:
- 잘린 main + 정상 bak 로드
- 층 수가 다른 세이브
- `pos=[]`, 알 수 없는 `res`
- 맵 가장자리 채굴(R2)
- 저주 틱 수치
- 코어를 든 채 상승할 때 `die` 결과
- 계승 검증

### 단계 1 — 데이터 안전 (**사용자 승인 필요: U1, U2**)
| # | 작업 | 담당 |
|---|---|---|
| 1-1 | R1 수정 (세이브 포맷 버전은 그대로 4. 필드는 바꾸지 않고 절차만 바꾼다) | gameplay-dev |
| 1-2 | R2: `set_tile` 경계 가드, `Reach` 에 `in_bounds` | gameplay-dev |
| 1-3 | R3: `s.notice = "floors_changed"` 로 알림 (보존 마이그레이션은 데모 이후, U2) | gameplay-dev |
| 1-4 | R4: 공용 JSON 로더 + 필수 키 검증 | gameplay-dev → ui-dev 가 sfx·i18n 에 적용 |
| 1-5 | R5: `from_dict` 방어 | gameplay-dev |
| 1-6 | 저장 실패 토스트와 HUD 경고, `notice` 표시 | ui-dev |

1-1 의 상세:
- `save_game() -> bool` 로 바꾼다.
- tmp 를 쓴 뒤 다시 읽어 파싱되는지 확인한다.
- **main 이 파싱될 때만** bak 로 복사한다.
- 그다음 rename 하고 결과를 검사한다.
- 결과를 `last_save_ok` 에 남긴다.

### 단계 2 — 데모 차단 UX (승인 불필요)
| # | 작업 | 담당 |
|---|---|---|
| 2-1 | 사망 화면 시작 버튼을 하단에 고정. 계승 선택이 비면 경고 | ui-dev |
| 2-2 | 조준 패널을 화면 안으로 클램프 | ui-dev |
| 2-3 | 데모 클리어 엔딩 화면, "계속/처음부터" 선택 (DEMO A-4) | 규칙 gameplay-dev, 화면 ui-dev (인터페이스는 architect 가 먼저 정한다) |
| 2-4 | `DEMO.md` 야영지 표 정정 | architect |
| 2-5 | 캡처로 확인 (창 모드, U5) | qa-tester |

### 단계 3 — 싼 성능 개선 (승인 불필요)
| # | 작업 | 담당 |
|---|---|---|
| 3-1 | `Perks.totals` 캐시. 키는 `(mem_nodes.size(), clears, 버프 구간)`, 값이 같은지 테스트한다 | gameplay-dev + qa |
| 3-2 | 퀘스트 목표: 코어·계단은 `Gen.goal_cell` 을 쓰고, 층이 바뀌거나 채굴·설치할 때만 다시 계산 | ui-dev (main.gd) |
| 3-3 | sfx `_exit_tree` 에서 태스크 정리, 합성 결과를 static 캐시로 공유 | ui-dev |

### 단계 4 — 구조 이전 (**사용자 승인 필요: U3**, 대규모 리팩터링)
- 4-1 architect: `RuleResult`, `run_rules`, `GameContext` 시그니처 초안을 `design/RULES_API.md` 에 쓴다.
- 4-2 그 뒤 4-3·4-4 는 서로 다른 소유 파일이라 **병렬**로 진행한다.

| # | 작업 | 담당 |
|---|---|---|
| 4-3 | `run_rules.gd` 구현, `ascent.tick_curse`, id 반환 (F6) | gameplay-dev |
| 4-4 | `GameContext` 와 `death_screen` / `world_renderer` / `tutorial_controller` / `build_controller` 분리. `main.gd` 를 약 300줄로 | ui-dev |

- 함수 하나 옮길 때마다 smoke 를 돌린다. code-reviewer 가 단계마다 리뷰한다.
- 4-5 `_draw_tile` 이웃 비트마스크 캐시 (ui-dev, 구조 이전 후).

### 단계 5 — 데이터 이전 (단계 4 와 같은 시기 — 같은 파일을 두 번 고치지 않기 위해)
| # | 작업 | 담당 |
|---|---|---|
| 5-1 | `data/balance.json`, `data/content/*.json` 키 확정 | data-balance + gameplay-dev 합의 |
| 5-2 | `defs.gd` 와 각 상수를 JSON 로드로 전환 | gameplay-dev |
| 5-3 | `tools/ascent_sim.js`, `test_data_integrity.gd`, 샌드박스 JSON 표기 | data-balance |
| 5-4 | `BALANCE.md` 갱신 | data-balance |

### 데모 이후
- 샌드박스 `sandbox/` 격리
- 층 수 확장 시 회차 보존 마이그레이션
- 트레이드오프 재설계 (코드가 필요한 부분)
- 토스트 큐
- 철거 되돌리기
- export 프리셋과 빌드 확인

---

## 5. 사용자 결정이 필요한 것
| ID | 질문 | 팀 권고 |
|---|---|---|
| U1 | 세이브 저장 절차(R1)와 `from_dict` 방어(R5) 수정을 시작해도 되는가? | 예. 포맷 버전은 그대로 두고 절차만 바꾼다 |
| U2 | 층 수가 바뀐 세이브는 데모 동안 "알림 후 새 회차"로 처리하고, 보존 마이그레이션은 데모 이후로 미뤄도 되는가? | 예 (데모는 5층 고정) |
| U3 | 단계 4 구조 이전(`main.gd` 1280줄 → 약 300줄 + 새 파일 6개)을 승인하는가? | 단계 0~2 이후에 예 |
| U4 | 정착민 하람 버프를 −30% 에서 −20% 로 낮추는가? 야영지 재충전(초당 0.5)은 의도한 것인가? | 플레이테스트 후 결정 |
| U5 | qa-tester 가 창 모드로 `tutorial.gd` 와 `*_shot.gd` 를 돌려 `tests/shot_*.png` 를 덮어써도 되는가? | 예 |
| U6 | 이 프로젝트에 `git init` 을 하는가? 여러 에이전트가 동시에 고치므로 되돌릴 수단이 필요하다 | **강하게 권고** |
