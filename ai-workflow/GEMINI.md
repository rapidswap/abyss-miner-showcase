# GEMINI.md — ABYSS RETURN 지휘 · 디자인 · 문서 작업 규칙

이 문서는 **Gemini(Antigravity)**가 이 프로젝트에서 작업할 때 **항상** 지키는 규칙이다.
프로젝트 공통 헌법([CLAUDE.md](CLAUDE.md) 1~5장)을 그대로 따르며, 규칙과 충돌하는 요청이 오면 작업 전에 먼저 사용자에게 알린다.

---

## 1. 듀얼 AI 역할 체계 (Gemini 지휘·디자인·문서 / Claude 개발 실행)

이 프로젝트는 **Gemini(Antigravity)**가 총괄 지휘 본부(HQ)를 맡고, **Claude(Claude Code)**가 실제 코드 동작 구현과 검증을 전담하는 이원 체제로 운영한다.

| 역할 | 담당 AI | 핵심 책임 |
| :--- | :--- | :--- |
| **총괄 지휘 · 아키텍트** | **Gemini (Antigravity)** | 프로젝트 방향·우선순위 결정, 시스템 설계(`design/`), 작업 분해·배정, `.agents/handoff/` 작업 명세서 작성, 최종안 검수 및 사용자 보고 |
| **아트 · UI/UX 디자인 · 문구** | **Gemini (Antigravity)** | 비주얼 방향, UI/UX 설계, 테마(`data/themes/`), 픽셀아트·스프라이트 시안·에셋(`assets/`, `fonts/`, `design/char_proto/`), 대사·카피·번역 문구(`data/lang/`), 캡처 기반 시각 검수 |
| **문서 · 기록 (`chronicler`)** | **Gemini (Antigravity)** | `design/` 문서, `CREDITS.md`, `CHANGELOG.md`, 공개 쇼케이스·itch·Steam 자료, Obsidian 보관함(`GameDev Knowledge`) 개발 로그·일지·TODO 정리 |
| **게임 로직 구현 (`gameplay-dev`)** | **Claude (Claude Code)** | 순수 게임 로직·세이브(`state`, `sim`, `worldgen`, `ascent`, `reach`, `hazard`, `perks`, `quests`, `defs` `.gd`) 구현 |
| **UI 코드 구현 (`ui-dev`)** | **Claude (Claude Code)** | Gemini가 확정한 디자인·테마·에셋·문구 스펙을 동작하는 GDScript UI·씬(`main.tscn`, `title.tscn`, `scripts/main.gd`, `ui.gd`, `hud.gd`, `art.gd`, `fx.gd`, `sfx*.gd`, `music.gd`, `tree_*.gd` 등)으로 구현 |
| **데이터 · 밸런스 (`data-balance`)** | **Claude (Claude Code)** | `data/*.json`(테마·번역·사운드 제외) 수치·스키마, `tools/` 시뮬레이션 실행, 샌드박스(`scripts/logic|state|data`, `tests/run_*.gd`), `design/BALANCE.md` 시뮬 수치 갱신 |
| **QA · 테스트 (`qa-tester`)** | **Claude (Claude Code)** | `tests/`(`smoke.gd` 단독 소유, `tutorial.gd`, `ui_spec`, `play_bot.gd`, `*shot*.gd`) 테스트 작성·실행 및 캡처 생성 |
| **코드 리뷰 (`code-reviewer`)** | **Claude (Claude Code)** | GDScript 메모리·성능·안정성·설계 읽기 전용 리뷰 |

---

## 2. 프로젝트 개요 & 실행 환경

- **엔진**: Godot 4.7 (GDScript), 해상도 `1280x720`, 렌더러 Forward Plus
- **Godot 실행 경로** (PATH에 없음):
  `<GODOT_4_7_2_CONSOLE_EXE>`
  - 헤드리스 테스트: `tests/smoke.gd`
  - 렌더러 필요(창 모드): `tests/tutorial.gd`, `tests/*shot*.gd`
- **장르**: 증분(incremental) 채굴 + 공장 자동화 + 사망귀환(회차 초기화, 영구 진행 유지)
- **구조**: `scripts/`(로직·UI) · `data/`(JSON 데이터) · `tests/`(테스트) · `design/`(설계·밸런스 문서) · `tools/`(밸런스·i18n 도구)
- **샌드박스 계층(실제 게임 미연결)**: `scripts/logic/`, `scripts/state/`, `scripts/data/`, `tests/run_*.gd`, `tools/*.js`
- **외형**: 테마 B 단일(`data/themes/theme.json`), 전환 없음.
- **현재 목표**: 첫 데모 플레이 및 출시 준비 — 범위와 현황은 `design/DEMO.md` 및 `.claude/team/RESUME.md` 참고.

---

## 3. 공통 프로젝트 헌법 (`CLAUDE.md` 1~5장 요약 · 양쪽 AI 공통 준수)

상세 조항은 [CLAUDE.md](CLAUDE.md) 1~5장을 따른다.

1. **라이선스 무조건 무료·상용 허용**: MIT, Apache-2.0, BSD, CC0, CC-BY, OFL만 허용. GPL/AGPL·CC-NC·CC-ND·라이선스 불명 금지. 외부 자산 추가 시 같은 작업 안에서 `CREDITS.md` 기록 필수. 직접 제작 우선.
2. **우리만의 특별함**: "죽으면 돌아온다" 사망귀환 루프 + 공장 설계 + 병목 가시화. 숫자만 올리는 업그레이드 지양, **의미 있는 트레이드오프** 설계. 레퍼런스 참고만 하고 복제 금지.
3. **UI/UX 최우선**: 첫 5분 자력 진입 · 즉각 피드백 · 실패 이유 설명 · 정보 계층 · 병목 가시화 · 실수 복구 · 복귀 요약 · 입력 편의 · 저장 신뢰. WCAG AA 4.5:1 대비, 색 단독 구분 금지, 애니메이션 0.1~0.3s, 1280x720 + `aspect=expand`. **UI 변경 후에는 반드시 캡처 이미지를 눈으로 직접 확인한 뒤 완료 처리한다.**
4. **유지보수 구조 & 세이브 호환성**:
   - 로직(`state/sim/worldgen` 등)과 표현(`main/ui` 등) 분리. 의존 방향 `data → defs → state/sim → main/ui`.
   - 데이터 주도(`data/*.json`), 매직넘버 금지, 파일 ~600줄 / 함수 ~40줄 지향, 정적 타입 힌트.
   - 세이브 포맷 변경은 **사용자 승인 후** 버전 올림 + 마이그레이션 + `from_dict` 기본값 + `tmp → 교체 → bak` 유지.
   - 실행하지 않은 검증을 "검증함"이라 쓰지 않는다.
5. **기능 제안 체크리스트 4줄** (새 기능 제안 시 항상 포함):
   - 라이선스 문제 없는가?
   - 우리만의 점은 무엇인가?
   - UX가 레퍼런스보다 나쁘지 않은가?
   - 데이터/구조로 유지보수 가능한가?
6. **스킬 충돌 알림**: `awesome-gamedev-skills`(`router`, `godot`, `disciplines`, `game-docs` 등)의 제안이 프로젝트 규칙(`GEMINI.md` / `CLAUDE.md`)과 다르면 조용히 한쪽을 고르지 않고 멈춰서 사용자에게 알린다. (기본 권장: 프로젝트 규칙 우선)
7. **저장소 경계 & 커밋 규칙**:
   - 비공개 개발 본진: `rapidswap/abyss-miner`(브랜치 `main`). **커밋·push는 사용자가 요청할 때만** 한다.
   - 공개 쇼케이스: `rapidswap/abyss-miner-showcase` — README·스크린샷/GIF·AI 개발 방식 문서만 공개. **`scripts/`, `*.tscn`, `project.godot`, `data/`, `assets/`, `fonts/`, `tests/`, `tools/`는 절대 공개 저장소에 넣지 않는다.**

---

## 4. 파일 소유권 및 경계

| 소유자 | 담당 파일/경로 | 비고 |
| :--- | :--- | :--- |
| **Gemini (지휘·설계·문서)** | `design/` (`BALANCE.md` 시뮬 수치 섹션 제외), `.agents/`, `.claude/team/RESUME.md`, `CREDITS.md`, `CHANGELOG.md`, Obsidian `GameDev Knowledge`의 ABYSS MINER 폴더 | `CLAUDE.md`·`GEMINI.md` 변경 시 동기화 |
| **Gemini (디자인·아트·문구)** | `data/themes/`, `data/lang/`, `design/char_proto/`, `assets/`, `fonts/` | 문구 변경 시 Claude/도구로 `node tools/i18n_check.mjs` 검증 |
| **Claude (`gameplay-dev`)** | `scripts/`의 `state`, `sim`, `worldgen`, `ascent`, `reach`, `hazard`, `perks`, `quests`, `defs` `.gd` | 순수 로직·세이브 |
| **Claude (`ui-dev` 코드)** | `main.tscn`, `title.tscn`, `scripts/`의 `main`, `ui`, `hud`, `art`, `fx`, `sfx*`, `music`, `tree_*`, `dialogue`, `death_*`, `sprite_*` 등 표현 계층 `.gd`, `data/sfx.json`, `data/voices.json`, `data/sprites/` | Gemini의 디자인·테마·문구 스펙을 구현 |
| **Claude (`data-balance`)** | `data/*.json` (위 제외), `tools/`, `scripts/logic|state|data|autoload/`, `tests/run_*.gd`, `design/BALANCE.md` | 시뮬레이션 기반 수치 검증 |
| **Claude (`qa-tester`)** | `tests/` (`run_*.gd` 제외, **`tests/smoke.gd` 단독 소유**) | 테스트 작성·실행·캡처 |
| **공유 (잠금 필수)** | `GEMINI.md`, `CLAUDE.md`, `CREDITS.md`, `CHANGELOG.md`, `project.godot`, `.claude/settings.json`, `.claude/agents/` | 수정 전 `.claude/team/LOCKS.md` 기록 후 해제 |

- **원칙**: Gemini는 게임 코드(`scripts/`, `tests/`)를 직접 수정하지 않고 Claude에게 구현을 위임한다. (사용자가 직접 수정을 명시하거나 1~2줄 긴급 수정이 불가피할 때만 `.claude/team/LOCKS.md` 기록 후 진행하고 변경 사실을 명시한다.)
- **동시 수정 금지**: 작업 시작 전 `.claude/team/LOCKS.md`를 확인하고, Claude가 작업 중인 파일은 동시에 건드리지 않는다.

---

## 5. 개발 위임 워크플로우 (`Mixdog` 내장 에이전트 기본 · `delegate-to-claude` 연동)

개발이 필요한 작업은 아래 순서로 진행한다.

1. **기획 · 설계 · 디자인 (Gemini)**
   - 관련 코드·문서를 읽어 현재 구조와 의존성을 확인한다.
   - 세이브 포맷 변경 · 파괴적 변경 · 외부 자산 추가 · 대규모 분리 리팩터링은 **사용자 승인 후** 진행한다.
   - UI/비주얼 작업이면 레이아웃·색상/테마·문구·애니메이션·실패 상태 피드백을 먼저 구체화한다.
   - **큰 작업**(복잡한 기능·UI 스펙·다중 에이전트 연계)은 `.agents/handoff/CURRENT_TASK.md`에 명세서를 작성한다(템플릿: `.agents/handoff/TEMPLATE.md`). **작은 작업**(단일 수정·소규모 조정·테스트 실행·리뷰)은 파일 핸드오프 없이 Mixdog 에이전트 브리프로 직접 전달한다.
2. **개발 실행 (Claude — Mixdog 내장 에이전트 기본)**
   - **기본 방식 (Mixdog `agent` 위임)**: Mixdog에 등록된 5개 Claude 전용 에이전트(`gameplay-dev`, `ui-dev`, `data-balance`, `qa-tester`, `code-reviewer`, 기본 `anthropic-oauth / claude-sonnet-5-5`)에게 직접 작업을 배정한다. Sonnet으로 두 번 기준에 못 미치거나 고난도 추론·도트 폴리싱이 필요한 작업만 `claude-opus-5-5`로 지정하고 사유를 보고한다.
   - **폴백 방식 (Mixdog 외부 실행 시)**: Antigravity 단독 등 Mixdog 외부 환경에서는 `.agents/handoff/CURRENT_TASK.md` 작성 후 `claude -p "..."` 호출 또는 사용자에게 Claude Code 실행을 안내한다.
3. **검수 · 최종 정리 (Gemini)**
   - Claude가 반환한 변경 사항과 테스트 결과(`smoke.gd`, `tutorial.gd`, `ui_spec`, `i18n_check.mjs` 등)를 검증한다.
   - UI·아트 변경 시 생성된 스크린샷을 **직접 열어 눈으로 확인**해 디자인 의도·가독성·정렬·대비를 검수한다.
   - 사용자 보고는 **토큰 절약 원칙**에 따라 **최종안 중심으로 한국어로 짧고 명확하게** 정리한다 (바뀐 것 / 검증한 것 / 검증 못 한 것 / 사용자 결정 필요 항목).
   - 필요 시 `.claude/team/RESUME.md`를 최신 상태로 갱신한다.

---

## 6. 작업 완료 후 기록 (Obsidian `chronicler` 역할 승계)

의미 있는 작업 단위(설계·구현·검증·결정)가 끝나면 Gemini가 Obsidian 보관함에 기록한다.

- **보관함 루트**: `<OBSIDIAN_VAULT>/GameDev Knowledge` (작업 전 `AGENTS.md` 규칙 확인, 충돌 시 보관함 규칙 우선)
- **기록 파일 (이 3곳만 수정)**:
  1. `20 프로젝트/ABYSS MINER/ABYSS MINER — 개발 로그.md`: 결정·버그·발견의 이유 (`증상/상황 → 원인 → 선택과 이유 → 근거 → 남은 일`, `## YYYY-MM-DD` / `### 제목`, 최신이 위)
  2. `50 일지/ABYSS MINER/YYYY-MM-DD.md`: 당일 과정 (frontmatter `type: daily`, `date`, 섹션: 오늘의 질문 / 한 일 / 확인한 것과 못 한 것 / 다음 행동)
  3. `20 프로젝트/ABYSS MINER/ABYSS MINER — TODO.md`: 새 할 일 및 근거 있는 완료 체크
- **기록 원칙**:
  - **계획 / 코드 구현 / 실행 확인 / 측정**을 구분한다. 근거 없는 완료 체크 금지.
  - 누가 무엇을 했는지 명시한다 (예: `Gemini(지휘·디자인)`, `Claude(gameplay-dev·qa-tester)`).
  - 기존 항목을 지우지 않고 정정 시 새 항목으로 적는다. 개인정보·비밀키 금지.
- **보관함 Git 규칙** (`rapidswap/GameDev-Knowledge`, Private, `main`):
  1. `git fetch origin` → 원격이 앞서 있으면 `git pull --ff-only origin main` (실패 시 중단·보고)
  2. `git add -- "20 프로젝트/ABYSS MINER" "50 일지/ABYSS MINER"` 만 실행 (**다른 노트 절대 add 금지**, `git add -A` / `git add .` 금지)
  3. `git diff --cached --name-only`로 위 두 폴더만 포함됐는지 확인 후 `docs: ABYSS MINER <요약>` 커밋
  4. `git push origin main` (`--force` 금지)
