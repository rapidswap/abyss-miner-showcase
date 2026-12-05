<div align="center">

<img src="media/title.png" alt="ABYSS MINER 타이틀 화면 (v0.1.0 데모)" width="820">

# ABYSS MINER

**심연을 파고들고, 죽음으로 기억하라.**

채굴 × 공장 자동화 × 사망귀환. 깊은 곳의 고대 코어를 들고 **살아서 올라와야** 하는 탑다운 픽셀아트 로그라이트.

![Godot 4.7.2](https://img.shields.io/badge/Godot-4.7.2-478CBF?logo=godotengine&logoColor=white)
![GDScript](https://img.shields.io/badge/GDScript-정적%20타입-355570)
![Dual AI](https://img.shields.io/badge/Workflow-Gemini%20HQ%20%2B%20Claude%205%20Agents-D97757)
![Demo](https://img.shields.io/badge/Demo-v0.1.0%20빌드%20완료-2E8B57)
![i18n](https://img.shields.io/badge/Language-한국어%20%7C%20English-6A5ACD)

[게임 소개](#-어떤-게임인가) · [플레이 장면](#-플레이-장면) · [담당별 개발 현황](#-담당별-개발-현황-데모-v010) · [듀얼 AI 개발 방식](#-듀얼-ai-팀으로-만드는-게임) · [English](#english-summary)

</div>

---

## ⛏ 어떤 게임인가

플레이어는 버려진 광산 도시의 마지막 광부입니다. 심연으로 내려가며 광석을 캐고, 채굴기·컨베이어·수거함·제련소·조립기로 **자동화 공장을 짓고**, 목표 층의 **고대 코어**를 회수해 지상으로 돌아와야 합니다.

문제는 **올라오는 길**입니다. 내려가는 길은 안전하지만, 코어를 드는 순간부터 한 걸음과 계단 한 층마다 **상승의 저주**가 차오르고 설비를 더 이상 설치할 수 없습니다. 살아서 지상에 닿으려면 내려가는 길에 미리 **야영지**를 깔아 두어야 합니다. 저주에 쓰러져도 끝이 아니라, **연구한 기술의 설계도와 기억, 같은 층 야영지 충전 보너스**를 안고 다시 심연에 도전합니다.

```mermaid
flowchart LR
    A[공장 확장 · 야영지 선배치] --> B[아래로 하강 (안전)]
    B --> C[고대 코어 회수<br/>설치 잠금]
    C --> D{위로 상승<br/>상승의 저주 누적}
    D -- 지상 도착 --> E[정착민 귀환 · 지상 복구<br/>다음 목표 층 해금]
    D -- 저주 100% --> F[사망귀환<br/>사망 진단 · 야영지 충전 계승]
    E --> G[기술 계승 · 영구 기억 트리]
    F --> G
    G --> A
```

### 이 게임만의 점

| | |
|---|---|
| 🏕 **죽음을 대비한 건설** | 내려갈 때 지어 둔 **야영지**가 올라올 때 저주를 흡수합니다. 코어를 들면 건설이 잠기므로 공장 투자가 곧 귀환 생존 전략이 됩니다. 같은 층에서 쓰러질수록 다음 회차 야영지 충전 한도도 커집니다. |
| 🔍 **병목 가시화 & 처방** | 모든 설비의 정지 원인을 상태 아이콘으로 보여 주고, 대기 중 부족한 재료와 "채굴기·제련소를 하나 더 지으면 얼마나 단축되는지"까지 계산해 제안합니다. 코어를 쥐면 귀환 예보 카드가 필요한 야영지 수를 바로 경고합니다. |
| 💀 **죽음이 곧 설계 선택** | 회차가 끝나면 무엇을 계승할지 **기억 용량 안에서 고르고**, 영구 **기억 트리·시너지**에 투자합니다. 코어를 가져올 때마다 정착민이 돌아와 패시브·주기 보급·버프를 제공합니다. |

### 데모 v0.1.0 포함 범위

| 항목 | 데모 v0.1.0 내용 |
|---|---|
| **플레이 구간** | 1~4층(얕은 갱도 · 수정 동굴 · 저주 협곡 · 열수 갱도), **고대 코어 3개** 회수 시 데모 클리어 + 클리어 후 자유 플레이 *(5층 「심연의 핵」 정식판 예고)* |
| **핵심 콘텐츠** | 16단계 튜토리얼(건너뛰기 가능), 설비 6종, 연구 7종, 히든 스킬 2종, 영구 기억 트리 16노드(데모 14 + 정식판 예고 2) · 시너지 5종, 정착민 4명(데모 3 + 예고 1) |
| **편의 · 로컬라이징** | 저장 슬롯 3개(세이브 v5 · `.bak` 자동 복구), 한국어/영어 전환(576키, 영문 `Abyss B1~B4` + 층 고유 이름 HUD), 오디오 버스 4종, 인게임 크레딧·라이선스 화면 |
| **예상 플레이타임** | **약 30~40분대** *(150시드 밸런스 시뮬 기준 초심자 39.5분 / 숙련자 28.1분 추정치이며, 외부 사람 플레이테스트 데이터는 아직 0건)* |
| **지원 플랫폼** | Windows 64-bit 포터블 빌드 완성 *(itch.io 무료 데모 업로드·공개 준비 상태)* |

---

## 🎬 플레이 장면

> 아래 GIF와 스크린샷은 모두 **실제 v0.1.0 데모 빌드를 구동해 캡처**한 화면입니다.

<table>
<tr>
<td width="50%"><img src="media/gameplay_loop.gif" alt="자동화 공장과 2층 상승의 저주 플레이 루프"></td>
<td width="50%"><img src="media/ascent_forecast.png" alt="2층 수정 동굴 코어 회수와 귀환 예보 카드"></td>
</tr>
<tr>
<td><b>도트 공장 & 상승 루프</b><br>Track C(전신 도트 캐릭터)와 Track M1(도트 설비)이 적용된 최신 플레이입니다. 1층에서 자동화 라인을 돌리고 2층 수정 동굴로 내려가 코어를 회수합니다.</td>
<td><b>귀환길 예보 & 설치 잠금</b><br>2층 코어를 쥐는 순간 핫바의 설비 설치가 잠기고, 우측 예보 카드가 <i>이대로면 확정 사망</i>과 필요한 야영지 최소 개수를 즉시 알려 줍니다.</td>
</tr>
<tr>
<td><img src="media/death_inheritance.png" alt="사망 화면과 1줄 진단·기술 계승"></td>
<td><img src="media/return_clear.png" alt="코어 귀환과 정착민 지상 복구"></td>
</tr>
<tr>
<td><b>사망 진단 & 기술 계승</b><br>어느 구간에서 왜 쓰러졌는지 1줄 진단과 함께, 같은 층 사망 야영지 충전 보너스(+10)와 기억 용량 안의 기술 계승을 선택합니다.</td>
<td><b>정착민 귀환 & 지상 복구</b><br>코어를 가져올 때마다 32×32 도트 초상화를 가진 정착민이 돌아와 채굴 가속·주기 보급·저주 완화 효과를 영구 제공합니다.</td>
</tr>
</table>

<details>
<summary><b>최신 화면 더 보기 (도트 공장 · 기억 트리 · 데모 클리어 · 3슬롯 · English UI)</b></summary>

| 1층 공장 · 덕수 NPC · 320px HUD | 영구 기억 트리 & 시너지 |
|---|---|
| ![공장과 덕수](media/factory_and_camp.png) | ![기억 트리](media/memory_tree.png) |
| 3/4 뷰 주인공, 24px 전용 도트 덕수, 도트 설비 상태 아이콘, 고정폭 320px HUD. | 연구·계승·스킬·기억 트리가 같은 UI와 조작을 공유하며 선행 조건·시너지를 표시합니다. |

| 데모 클리어 & 정식판 예고 | 저장 슬롯 3개 & 손상 표시 |
|---|---|
| ![데모 클리어](media/demo_clear.png) | ![저장 슬롯](media/save_slots.png) |
| 3번째 코어 귀환 시 기록 요약, 정착민 3명 복구 현황, 5층 정식판 예고와 계속 플레이를 제공합니다. | 독립 저장 슬롯 3개, 창 `[×]` 닫기 버튼, 손상 슬롯 감지·`.bak` 복구 안전장치를 갖췄습니다. |

| English UI (한/영 즉시 전환) | 초기 빌드 AI 자체 인코더 GIF (2026-12-01 기록) |
|---|---|
| ![English UI](media/english_ui.png) | ![초기 분출구 GIF](media/vent.gif) |
| 원문 키 기반 한/영 전환과 누락 번역 검사 도구(`i18n_check.mjs`)를 운영합니다. | 초기 쇼케이스 당시 외부 도구 없이 AI가 직접 작성한 GIF 인코더([`tools/gif.mjs`](tools/gif.mjs))로 제작한 4층 증기 분출구 캡처입니다. |

</details>

---

## 👥 담당별 개발 현황 (데모 v0.1.0)

아래 현황은 2026-12-06 기준 **각 담당 에이전트가 자기 소유 영역의 실제 코드·데이터·테스트를 직접 확인해 정리한 내용**입니다.

### 1. 총괄 지휘 · 아트/UI·UX 디자인 · 문서 (`Gemini HQ`)
- **듀얼 AI 협업 전환**: 기존 단일 도구 7에이전트 체제에서 **Gemini(지휘·설계·디자인·문구·시각 검수·기록)**와 **Claude 5전담 에이전트(Mixdog)** 이원 체제로 정비하고 규칙 문서([`GEMINI.md`](ai-workflow/GEMINI.md), [`CLAUDE.md`](ai-workflow/CLAUDE.md))를 동기화했습니다.
- **비주얼 & 배포 준비**: Theme B 단일 UI 마감, 캐릭터·공장 픽셀아트 검수, 영/한 스토어 문구·커버·플레이 GIF·단일 BGM 공식 트레일러 제작, Obsidian 개발 로그 기록을 담당합니다.

### 2. 게임 로직 · 세이브 (`gameplay-dev`)
- **세이브 v5 & 3슬롯 복구**: 세이브 포맷을 v5로 올리고 독립 슬롯 3개와 슬롯 요약(회차·클리어 수·데모 클리어 여부)을 지원합니다. 저장 파일이 손상되면 `.bak` 백업에서 자동 복구하고, 구버전 세이브는 기본값·마이그레이션으로 이어서 읽습니다.
- **1회차 자연 사망 & 야영 설계 2회차 해금**: 첫 귀환의 인위적 95% 보호·강제 사망을 없애고 `야영 설계`를 첫 귀환 이후(2회차) 해금으로 전환해, 첫 회차 무대비 자연 사망 → 2회차부터 야영지로 귀환하는 사망귀환 정체성을 규칙으로 직결했습니다.
- **3~4층 위험 강화 & 내성 하한**: 상승 저주 누적 하한(`0.45`)과 환경 위험 내성 하한(`0.65`)을 분리 도입했습니다. 3층 저주 웅덩이(3초)와 4층 증기 분출구(4초) 접촉 시 저주 자동 회복이 정지되고 이동이 둔화되며, 분출구가 폭발할 때 반경 내 야영지 충전량도 차감됩니다.
- **데모 3코어 상한 & 자유 플레이**: 코어 3개 회수로 데모를 클리어하며, 이후 같은 세이브로 자유 플레이를 이어갈 수 있습니다(마지막 층 코어 자리는 하강 계단으로 전환).
- **퀘스트 게이트 · 채굴 도달성 · 병목 처방**: 덕수 대화로 열리는 단계별 하강 게이트, 노출·시야 검사(벽 모서리 인접 광맥 보정 포함) 및 거절 사유(`범위 밖 / 묻힘 / 막힘`), 대기 중 병목 재료·단축 시간 계산, 기억 트리 시너지·정착민 보급/버프 로직을 구현했습니다.

### 3. 표현 계층 · 도트 아트 · 오디오 (`ui-dev`)
- **Theme B 단일 UI & Galmuri 폰트**: 외형을 Theme B 하나로 통일하고 한글 픽셀 폰트 **Galmuri(11 / 11 Bold / 14)**를 적용했습니다. 좌상단 HUD 폭을 **320px로 고정**한 채 영문 머리글을 `Abyss B1~B5`로 다듬고 펼침/접힘 모두 한·영 층 고유 이름(`Shallow Tunnels`, `Steam Shaft` 등)을 상시 표시합니다. 위험 디버프 배너(`! 회복 정지 · 이동 둔화`), 병목 칩, 귀환 예보 카드, 다음 야영지 화살표를 제공합니다.
- **Track C 캐릭터 & Track M1 도트 공장**: 플레이어(3/4 히어로 뷰·대각선 횡스윙 채굴·전용 사망 도트), 덕수(24px 전용 도트·충돌·2.5D Y-정렬), 정착민 4인 초상화까지 총 6종 캐릭터와 설비·아이템 도트 스프라이트를 JSON 프레임 데이터로 구현했습니다.
- **사운드 · 음악 · 말소리**: 코드 합성 레시피 **36종**(일회성 효과음 30종 + 반복 환경음 6종), 한글 음절 합성 말소리 **5종**, 배경음악 **8곡**(타이틀·1~5층·코어 운반·귀환, 1.5초 크로스페이드 + 대화/일시정지 시 음악 −8dB·환경음 −4dB 덕킹), 오디오 버스 4종(SFX·Ambience·Music·Voice) + 마스터 볼륨을 제공합니다.
- **다국어 & 크레딧 UI**: 원문 키 방식 한/영 전환(영문 번역 576키)과 인게임 **크레딧 · 라이선스** 화면(AI 사용 고지 포함)을 구현했습니다.

### 4. 데이터 · 밸런스 (`data-balance`)
- **4층 밀도 상향 & 1회차 자연 사망 검증**: 계단 저주 `[7, 12, 19, 29, 34]`, 운반 저주 `[5.0, 7.0, 8.5, 8.5, 11.5]`, 야영지 비용 `돌 40 + 주괴 14`, 저주 완화 하한 `0.45` · 환경 위험 하한 `0.65`로 재설계했습니다.
- **150시드 시뮬레이션 검증**: 실제 월드젠 시드 150개 전수 검증 결과 **1회차 2층 무야영 생존률 0/150(0%)**을 보장하며, 4층 첫 시도 승률을 숙련 기준 51% → 6%로 낮춰 후반 공장 확장·재도전 긴장감을 복원했습니다.
- **예상 플레이타임 & 샌드박스 분리**: 시뮬 기준 초심자 중앙값 **39.5분** · 숙련자 **28.1분**으로 **30~40분대**를 겨냥합니다(실제 외부 플레이테스트 전 추정치). 장기 130층 설계(6존·조합 32종·스킬 35노드)는 데모와 분리된 별도 샌드박스로 관리합니다.

### 5. QA · 자동 검증 (`qa-tester`)
- **자동 테스트 스위트**: 헤드리스 스모크(`smoke.gd`, 12/1 **172 체크 → 현재 1,209 체크, FAIL 0**)와 창 모드 통합 테스트(`title.gd` · `ui_spec.gd` · `tutorial.gd` · `full_run.gd`), 무인 봇(`play_bot.gd`), 번역 누락 검사(`i18n_check.mjs`, 누락 0)를 운용합니다.
- **시각 회귀 & 캡처 검수**: 한·영 HUD(`320px` 펼침/접힘), 디버프 배너, 연구 잠금, 캐릭터 스트립 캡처를 생성해 육안 검수를 거칩니다.
- **미검증 사항(투명 공개)**: Godot이 설치되지 않은 **외부 클린 Windows PC 실행 테스트**와 **외부 사람 플레이테스트**는 아직 수행하지 못했습니다.

### 6. 코드 리뷰 · 아키텍처 (`code-reviewer`, 읽기 전용)
- **구조 & 안전성**: 로직과 표현을 분리한 79개 스크립트 모듈(`data → defs → state/sim → main/ui` 단방향 의존), 데이터 주도 JSON, 정적 타입 힌트, `tmp 기록 → 교체 → .bak 백업` 원자적 저장과 손상 복구 경고 토스트를 검증했습니다.
- **라이선스 & 프라이버시 위생**: 외부 자산은 Godot(MIT 외), Galmuri(SIL OFL 1.1), pixelfx(MIT), 빌드 도구 rcedit(MIT)만 사용하며, 약 2,250줄 규모의 `THIRD_PARTY_LICENSES.txt`를 배포본과 인게임 UI에 포함했습니다. 100% 오프라인 싱글플레이로 데이터를 수집하지 않습니다.
- **남은 기술 부채**: 600줄 초과 대형 파일(`main` 약 1,650줄, `hud`, `death_screen`, `state`, `ui_skin`) 분리와 130층 밸런스 샌드박스 통합이 정식판 전 리팩터링 과제로 남아 있습니다.

---

## 🤖 듀얼 AI 팀으로 만드는 게임

초기에는 Claude Code 단일 환경에서 7개 에이전트를 운영했고, 현재는 **Mixdog** 위에서 **Gemini(총괄 지휘·디자인·문서)**와 **Claude 5전담 에이전트(개발·밸런스·QA·리뷰)**가 역할을 나누어 협업합니다. 사람(제작자)은 방향·밸런스 채택·위험 변경 승인·최종 출시 결정을 맡습니다.

| 역할 | 담당 AI | 맡는 일 | 쓰기 권한 |
|---|---|---|---|
| **총괄 지휘 · 디자인 · 문서** | **Gemini (HQ)** | 아키텍처·우선순위, UI/UX·아트 방향, 테마·번역·카피, 캡처 시각 검수, 쇼케이스·Obsidian 기록 | 설계·테마·번역·문서 |
| `gameplay-dev` | **Claude** | 순수 게임 로직·세이브 | 로직 파일 9개 |
| `ui-dev` | **Claude** | UI·씬·도트 스프라이트·이펙트·오디오 코드 구현 | 표현 계층 |
| `data-balance` | **Claude** | JSON 수치·스키마, 밸런스 시뮬레이션, 샌드박스 | `data/`, `tools/` |
| `qa-tester` | **Claude** | 헤드리스·창 모드 테스트(`smoke.gd` 단독 소유), 캡처 생성 | `tests/` |
| `code-reviewer` | **Claude** | 메모리·성능·안정성·설계 리뷰 (P1~P3 판정) | **없음 (읽기 전용)** |

👉 실제 협업 규칙: [`ai-workflow/GEMINI.md`](ai-workflow/GEMINI.md) · [`ai-workflow/CLAUDE.md`](ai-workflow/CLAUDE.md) · [`ai-workflow/agents/`](ai-workflow/agents)

### 여러 AI가 같은 코드를 망가뜨리지 않게 하는 규칙
- **한 파일 = 한 소유자**: 구현 에이전트는 자기 소유 파일만 수정하고, 영역 경계를 넘을 때는 인터페이스(함수 시그니처·JSON 키)를 합의합니다.
- **잠금 보드** ([`LOCKS.md`](ai-workflow/team/LOCKS.md)): 공유 파일은 잠금을 걸고 수정하며 이미 잠긴 파일은 건드리지 않습니다.
- **작업 흐름**: `기획·디자인(Gemini) → (버그 시 실패 테스트 먼저) → 구현(Claude) → QA·캡처(Claude) → 읽기 전용 리뷰(Claude) → 시각 검수·보고(Gemini) → 사람 승인`.
- **검증 문화**: "실행해 보지 않은 것은 검증했다고 쓰지 않는다." 모든 보고는 `바뀐 것 / 검증한 것 / 검증 못 한 것`으로 나누며, UI 변경은 실제 캡처를 눈으로 확인한 뒤에만 완료 처리합니다.
- **위험 변경 사람 승인**: 세이브 포맷 변경, 파괴적 변경, 외부 자산 추가, 커밋·배포는 항상 사람 승인 후 진행합니다.

<details>
<summary><b>초기 협업 마일스톤 기록 (2026-12-01 첫 팀 리뷰 & AI 자체 제작 GIF 인코더)</b></summary>

1. **첫 팀 리뷰 회의 (2026-12-01)**: 6개 에이전트가 서로 결과를 보지 않고 독립 조사 → 쟁점 5개 공유([요약본](ai-workflow/team/2026-12-01_review_digest.md)) → 근거 기반 토론 → 기술 설계서([`TECH_DESIGN.md`](ai-workflow/TECH_DESIGN.md)) 확정으로 진행했습니다. 이 회의에서 세이브 덮어쓰기 위험과 5층 야영지 계산 오류를 조기에 잡아냈습니다.
2. **외부 도구 없는 AI 자체 GIF 인코더**: 초기 쇼케이스 GIF(`factory.gif`, `ascent.gif`, `vent.gif`)는 Claude가 직접 작성한 GIF 인코더([`tools/gif.mjs`](tools/gif.mjs))와 라운드트립 검증 디코더([`tools/verify.mjs`](tools/verify.mjs))로 제작해 채널당 평균 오차 `2.2/255` 이내를 확인했습니다.

</details>

---

## 📍 개발 현황 & 로드맵

| 데모 v0.1.0 완료 (자동 검증 PASS) | 출시 직전 검증 & 정식판 로드맵 |
|---|---|
| ✅ 1~4층 · 코어 3개 데모 루프 & 클리어 후 자유 플레이 | ⬜ 외부 클린 Windows PC 실기 실행·오디오·저장 검증 |
| ✅ 상승 저주 · 귀환 예보 · 야영지 충전 계승 · 병목 처방 | ⬜ 실제 사람 플레이테스트(3~5명) 기반 난이도·첫 5분 조정 |
| ✅ Track C 캐릭터 전면 리디자인 & Track M1 도트 공장 | ⬜ itch.io 무료 데모 Draft 업로드 및 제한 공개 검증 |
| ✅ Theme B 단일 UI · Galmuri 폰트 · 한/영 전환 · 3슬롯(v5) | ⬜ 정식판 5층 「심연의 핵」 · 4번째 정착민 · 기억 트리 확장 |
| ✅ 코드 합성 SFX/환경음/말소리 + BGM 8곡 + 크레딧·라이선스 UI | ⬜ 대형 스크립트(`main` 등) 분리 & 130층 장기 설계 통합 |
| ✅ 자동 QA 1,336+ 체크 PASS & Windows 64-bit 포터블 빌드 완성 | ⬜ 정식 출시 전 AI BGM 상업권 확정/교체 및 등급·상표 점검 |

---

## 📁 이 저장소에 있는 것

```
media/          v0.1.0 최신 플레이 GIF·스크린샷 및 초기 캡처 (실제 게임 구동)
ai-workflow/    듀얼 AI 개발 규칙(GEMINI.md·CLAUDE.md), 에이전트 정의, 첫 팀 리뷰·기술 설계서
tools/          초기 쇼케이스 GIF를 제작·검증한 자체 인코더·디코더 (AI 작성)
```

> **게임 소스 코드는 비공개입니다.** 상업 출시를 목표로 하는 프로젝트라 소스·데이터·에셋·테스트 코드는 비공개 저장소에서 개발합니다. 이 저장소는 게임과 **듀얼 AI 협업 개발 방식**을 공개하는 쇼케이스입니다.

## 크레딧 · 라이선스 · AI 고지
- **엔진**: [Godot Engine 4.7.2](https://godotengine.org) (MIT 외 서드파티 전문 배포본 동봉)
- **폰트**: [Galmuri](https://quiple.dev/galmuri) (SIL OFL 1.1)
- **이펙트**: [pixelfx](https://github.com/patch-gg/pixelfx) (MIT)
- **빌드 도구**: [rcedit](https://github.com/electron/rcedit) (MIT, Windows 아이콘·메타데이터 주입)
- **AI 보조 제작 고지**: 배경음악 8곡은 Google Gemini로 생성했으며, 대사 및 영문 번역에 AI 보조를 활용했습니다. 효과음(30종)·반복 환경음(6종)·캐릭터 말소리(5종)는 자체 코드 합성, 픽셀 스프라이트는 자체 제작입니다.
- **프라이버시**: 100% 오프라인 싱글플레이 게임으로 개인정보를 수집하거나 전송하지 않습니다.

© 2026 rapidswap. 게임 화면과 문서는 포트폴리오 및 데모 소개 열람용으로 공개합니다. 모든 권리를 보유합니다.

---

## English summary

**ABYSS MINER** is a top-down pixel-art **incremental mining, factory automation, and death-return roguelite** built in **Godot 4.7.2**. Going down into the abyss is safe—**coming back up with an Ancient Core is not.** Once you grab a Core, machine placement locks and the *Ascent Curse* builds with every step and staircase. The camps and production lines you build on the way down decide whether you survive the climb back. Dying carries your blueprints, permanent Memory Tree upgrades, and same-floor camp charge bonuses into the next run.

**Demo v0.1.0 Status (Windows 64-bit portable build ready):**
- **Gameplay & Save:** Floors 1–4 (3 Ancient Cores to clear + post-demo free play; Floor 5 teased), Save v5 with 3 slots and atomic `tmp → replace → .bak` corruption recovery, natural first-run death with `Camp Design` unlocking from Run 2, ascent forecasts, same-floor camp charge inheritance, bottleneck advice, Floor 3–4 hazard debuffs (curse recovery halt, slow, vent camp drain, `0.65` hazard resistance floor), Memory Tree (14 playable + 2 teaser nodes, 5 synergies), and 3 returning settlers (+ 1 teaser). Estimated playtime: **~30–40 min** *(150-seed simulation median: 39.5m novice / 28.1m expert; external human playtesting not yet conducted)*.
- **Art, UI & Audio:** Unified Theme B UI with Galmuri pixel font, fixed 320px HUD with `Abyss B1–B4` headers and persistent floor names, full pixel-art character/NPC/machine redesign (Track C & Track M1), 36 procedurally synthesized audio recipes (30 SFX + 6 ambient loops), 5 synthesized dialogue voices, 8 BGM tracks with crossfade/ducking, bilingual EN/KO UI (576 keys), and in-game Credits/Licenses viewer.
- **Dual-AI Workflow & QA:** Built with **Gemini (HQ: direction, design, copy, visual QA, docs)** coordinating **5 specialized Claude agents on Mixdog** (`gameplay-dev`, `ui-dev`, `data-balance`, `qa-tester`, and a read-only `code-reviewer`) under strict single-file ownership and verification rules. Automated QA currently passes `smoke.gd` (**1,209 checks**), `title.gd`, `ui_spec.gd`, `tutorial.gd`, `full_run.gd`, `play_bot.gd`, and `i18n_check.mjs` (0 missing). External clean-PC execution and human playtesting remain ahead before public release.
- **AI Disclosure & Privacy:** 8 BGM tracks were generated with Google Gemini and dialogue/EN localization used AI assistance; all SFX/ambient/voices are code-synthesized and sprites are original. 100% offline single-player with zero data collection. Source code is private (commercial project).
