<div align="center">

<img src="media/title.png" alt="ABYSS MINER 타이틀 화면" width="820">

# ABYSS MINER

**심연을 파고들고, 죽음으로 기억하라.**

채굴 × 공장 자동화 × 사망귀환. 깊은 곳의 코어를 들고 **살아서 올라와야** 하는 증분 게임.

![Godot 4.7](https://img.shields.io/badge/Godot-4.7-478CBF?logo=godotengine&logoColor=white)
![GDScript](https://img.shields.io/badge/GDScript-정적%20타입-355570)
![Claude Code](https://img.shields.io/badge/Built%20with-Claude%20Code%20멀티%20에이전트-D97757)
![Status](https://img.shields.io/badge/상태-첫%20데모%20개발%20중-E5A50A)
![Assets](https://img.shields.io/badge/아트·사운드-코드로%20생성-6A5ACD)

[게임 소개](#-어떤-게임인가) · [플레이 장면](#-플레이-장면) · [AI 개발 방식](#-ai-팀으로-만드는-게임) · [English](#english-summary)

</div>

---

## ⛏ 어떤 게임인가

플레이어는 버려진 광산 도시의 마지막 광부입니다. 아래로 내려가며 광석을 캐고, 채굴기·컨베이어·제련소·조립기로 **공장을 짓고**, 목표 층의 **고대 코어**를 회수해 지상으로 돌아와야 합니다.

문제는 **올라오는 길**입니다. 코어를 드는 순간 **상승의 저주**가 차오르기 시작합니다. 저주가 100%에 닿으면 죽습니다. 하지만 죽음은 끝이 아니라 **다음 회차의 시작**입니다. 연구한 기술의 설계도와 기억을 들고 같은 심연에 다시 도전합니다.

```mermaid
flowchart LR
    A[공장 짓기] --> B[아래로 하강]
    B --> C[코어 회수]
    C --> D{위로 상승<br/>저주가 차오른다}
    D -- 지상 도착 --> E[정착민 귀환 ·<br/>목표 층이 깊어짐]
    D -- 저주 100% --> F[사망귀환]
    E --> G[기술 계승 · 기억 강화]
    F --> G
    G --> A
```

### 이 게임만의 점

| | |
|---|---|
| 🏕 **죽음을 대비한 건설** | 내려갈 때 지어 둔 **야영지**가 올라올 때 저주를 흡수합니다. 공장 투자가 곧 생존 전략이 됩니다. 다른 공장 게임에는 "돌아오는 길"이 없습니다. |
| 🔍 **병목을 눈으로 읽는다** | 모든 설비가 멈춘 이유(`막힘`, `입력 부족`, `과열`)를 화면에 직접 보여 줍니다. 안 되는 행동은 막기만 하지 않고 **왜 안 되는지**를 알려 줍니다. |
| 💀 **죽음이 곧 진행** | 회차가 끝나면 무엇을 계승할지 **기억 용량 안에서 고릅니다**. 사망귀환이 단순한 리셋이 아니라 설계 선택이 됩니다. |

---

## 🎬 플레이 장면

> 아래 GIF는 모두 **실제 게임을 구동해 녹화**한 것입니다. 녹화 방식은 [아래](#-이-readme도-ai-팀이-만들었다)에 있습니다.

<table>
<tr>
<td width="50%"><img src="media/factory.gif" alt="공장 가동과 채굴"></td>
<td width="50%"><img src="media/ascent.gif" alt="코어를 들고 야영지에서 저주를 흡수"></td>
</tr>
<tr>
<td><b>공장과 채굴</b><br>채굴기 → 컨베이어 → 제련소 → 조립기 → 수거함이 돌아가는 동안 곡괭이로 직접 캡니다. 조준한 칸에 무엇을 할 수 있는지(✓ / ✕와 이유)가 커서 옆에 바로 뜹니다.</td>
<td><b>상승과 야영지</b><br>코어를 든 채 저주가 74%(<i>각인</i>)까지 차올랐습니다. 미리 지어 둔 야영지 반경에 들어서자 저주가 흡수되며 단계가 <i>침식</i> → <i>속삭임</i>으로 내려갑니다.</td>
</tr>
<tr>
<td><img src="media/vent.gif" alt="4층 증기 분출구"></td>
<td><img src="media/return_clear.png" alt="귀환 후 계승 화면"></td>
</tr>
<tr>
<td><b>층별 위험: 증기 분출구 (4층)</b><br>붉은 반경으로 2초 전에 경고하고 분출합니다. 피하지 못하면 저주가 쌓이고 설비가 과열됩니다.</td>
<td><b>귀환과 계승</b><br>코어마다 정착민이 한 명씩 돌아와 지상이 복구됩니다. 다음 회차에 들고 갈 기술은 <b>기억 용량 안에서만</b> 고를 수 있습니다.</td>
</tr>
</table>

<details>
<summary><b>스크린샷 더 보기</b></summary>

| 연구 트리 | 조준 툴팁 |
|---|---|
| ![연구 트리](media/research_tree.png) | ![조준 툴팁](media/mining_aim.png) |
| 연구·계승·스킬·기억 트리가 **모두 같은 모양과 조작**을 씁니다. 상태는 색뿐 아니라 꼬리표 글자와 테두리 모양으로도 구분합니다. | 커서 모양 5종, 선택 테두리, 이유 설명. 색만으로 정보를 구분하지 않습니다. |

| 야영지 흡수 | 영어 UI |
|---|---|
| ![야영지](media/ascent_camp.png) | ![English UI](media/english_ui.png) |
| 반경 링, 충전 막대, HUD의 "야영지 흡수 중" 표시. | 한/영 전환 지원. 원문 키 방식에, 누락 번역 검사 도구가 따로 있습니다. |

</details>

### 외부 에셋 없이, 코드로
- **아트**: 16×16 도트 타일·캐릭터·설비·UI 9-patch를 모두 GDScript로 그립니다.
- **사운드**: 효과음 21종과 반복음 3종을 JSON 레시피에서 **실시간 합성**합니다. 같은 시드면 항상 같은 소리가 나고, 합성은 워커 스레드에서 돕니다.
- **외부 자산은 두 가지뿐**입니다: 폰트 Neo둥근모(OFL 1.1), 이펙트 pixelfx(MIT). 둘 다 상업 이용 가능 라이선스를 확인하고 출처를 기록했습니다.

---

## 🤖 AI 팀으로 만드는 게임

이 프로젝트는 **Claude Code**를 개발팀처럼 운영해서 만듭니다. 사람(나)은 방향과 최종 결정을 맡습니다. 메인 세션은 **지휘관**으로서 일곱 명의 전문 에이전트에게 일을 나눕니다.

| # | 에이전트 | 맡는 일 | 모델 | 쓰기 권한 |
|---|---|---|---|---|
| 1 | `architect` | 구조·의존성 분석, 설계, 작업 분배, 우선순위 | Sonnet | 설계 문서만 |
| 2 | `gameplay-dev` | 순수 게임 로직·세이브 | Sonnet | 로직 파일 9개 |
| 3 | `ui-dev` | 화면·입력·아트·이펙트·사운드·번역 | Sonnet | 표현 계층 |
| 4 | `data-balance` | JSON 수치, 밸런스 시뮬레이션 | Sonnet | `data/`, `tools/` |
| 5 | `qa-tester` | 헤드리스 테스트, 버그 재현, 화면 캡처 확인 | Sonnet | `tests/` |
| 6 | `code-reviewer` | 메모리·성능·안정성·설계 리뷰 | Sonnet | **없음 (읽기 전용)** |
| 7 | `chronicler` | 작업 기록을 Obsidian 개발 일지로 정리 | **Haiku** | 기록 폴더만 |

👉 실제 정의 파일: [`ai-workflow/agents/`](ai-workflow/agents) · 공통 규칙: [`ai-workflow/CLAUDE.md`](ai-workflow/CLAUDE.md)

### 여러 AI가 같은 코드를 망가뜨리지 않게 하는 규칙
- **한 파일 = 한 소유자.** 구현 에이전트는 자기 파일만 고칩니다. 다른 영역이 필요하면 소유자에게 인터페이스(함수 시그니처, JSON 키)를 요청합니다.
- **잠금 보드** ([`LOCKS.md`](ai-workflow/team/LOCKS.md)): 공유 파일은 잠금을 걸고 고치고, 이미 잠긴 파일은 건드리지 않습니다.
- **작업 흐름**: `설계 → (버그면 실패 테스트 먼저) → 구현 → 검증 → 리뷰 → 사람 승인 → 기록`.
- **위험한 일은 사람이 승인**합니다: 세이브 포맷 변경, 파괴적 변경, 외부 자산 추가, 대규모 리팩터링.
- **규칙과 스킬이 충돌하면 조용히 고르지 않고 알립니다.** 의견이 갈리면 근거(파일:줄, 실행 결과)를 들고 토론하고, 결론이 안 나면 두 안을 사람에게 올립니다.

### 첫 팀 리뷰 회의 (2026-12-01)
첫 데모를 앞두고 코드베이스 전체를 팀으로 점검했습니다. 진행은 이렇게 했습니다.

1. **독립 조사**: 6명이 서로 결과를 보지 않고 각자 자기 영역을 조사했습니다.
2. **결과 공유**: 지휘관이 결과를 요약하고 쟁점 5개를 뽑아 팀 전체에 돌렸습니다. → [요약본](ai-workflow/team/2026-12-01_review_digest.md)
3. **토론**: 각자 근거를 들어 찬성·반대·수정안을 냈습니다. 여러 명이 의견을 바꿨습니다.
   - ui-dev는 자기 `run_flow.gd` 안을 거두고 단일 규칙 파일 안에 합류했습니다.
   - gameplay-dev는 샌드박스 파일과 이름이 겹친다는 지적을 받고 `economy.json` 안을 철회했습니다.
4. **최종 설계**: 지휘관이 쟁점을 판정해 기술 설계서를 썼습니다. → [TECH_DESIGN.md](ai-workflow/TECH_DESIGN.md)

**회의에서 나온 것**
- 세 명이 각자 같은 세이브 위험을 찾았습니다. 저장 결과를 검사하지 않아서, 손상된 파일이 정상 백업을 15초 안에 덮어쓸 수 있습니다.
- 코드 리뷰어가 다른 에이전트가 짚은 줄 번호가 틀렸다는 것을 잡아내고, 실제 위치로 바로잡았습니다.
- 데이터 담당이 설계 문서의 "5층에 야영지 3개 필요"가 영구 강화를 빼고 계산한 값이라는 것을 찾아냈습니다. 반영하면 실제로는 2개입니다.
- 쟁점 하나는 의견이 갈렸습니다(UI 명령을 시그널로 보낼지, 객체 메서드로 보낼지). 지휘관은 "상태 변경과 저장 경로를 하나로 모은다"는 근거로 메서드 방식을 택하고, 그 이유를 문서에 남겼습니다.

### 검증 문화: "실행해 보지 않은 것은 검증했다고 쓰지 않는다"
- 로직을 바꿀 때마다 헤드리스 테스트를 돌립니다. 현재 `smoke` 테스트는 **172개 체크, 실패 0**입니다.
- UI를 바꾸면 실제 화면을 캡처해 **눈으로 확인한 뒤에야** 완료로 처리합니다.
- 모든 보고는 `바뀐 것 / 검증한 것 / 검증하지 못한 것` 세 칸으로 씁니다. 못 한 것도 숨기지 않습니다(예: "튜토리얼 33개 체크는 헤드리스에서 돌지 않아 미검증").

### 🎥 이 README도 AI 팀이 만들었다
위의 GIF는 화면 녹화 프로그램 없이 만들었습니다.

1. **녹화**: Claude가 녹화용 Godot 스크립트를 작성했습니다. 이 스크립트가 실제 게임을 띄우고 키보드·마우스 입력을 주입해 플레이합니다.
2. **인코딩**: ffmpeg 같은 외부 도구 없이, Claude가 직접 작성한 **GIF 인코더**로 프레임을 묶었습니다. 중앙값 분할 팔레트, 프레임 차분, LZW 압축을 씁니다. → [`tools/gif.mjs`](tools/gif.mjs)
3. **검증**: 같은 방식으로 작성한 **디코더**로 GIF를 다시 풀어 원본 프레임과 비교했습니다. 결과는 아래와 같습니다. → [`tools/verify.mjs`](tools/verify.mjs)

| GIF | 디코딩된 프레임 | 채널당 평균 오차 |
|---|---|---|
| factory | 110 / 110 | 1.54 / 255 |
| ascent | 110 / 110 | 2.18 / 255 |
| vent | 80 / 80 | 1.83 / 255 |

녹화하는 동안에도 문제를 고쳤습니다.
- 첫 녹화에서 채굴 대상을 찾지 못했습니다. 플레이어가 설 자리부터 탐색하도록 바꿨습니다.
- 마우스 툴팁이 화면을 가렸습니다. 녹화 중 마우스를 빈 바닥 칸에 고정해 툴팁이 뜨지 않게 했습니다.
- 옛 스크린샷 하나가 현재 데이터와 다른 수치를 보여 주고 있었습니다. README에서 뺐습니다.

### 기록: AI가 쓰는 개발 일지
작업이 끝날 때마다 `chronicler`(Haiku)가 무엇을, 왜 했는지를 Obsidian 개발 로그·일지·TODO에 남깁니다. 결정의 **이유**가 남아서, 몇 주 뒤에도 "왜 이렇게 만들었지?"에 답할 수 있습니다.

---

## 📍 개발 현황

**첫 데모 목표**: 처음 보는 사람이 설명 없이 시작해서 한 바퀴를 돌 수 있는 빌드입니다. 공장을 짓고, 코어를 가지러 내려가고, 올라오다 죽고, 계승으로 다시 도전합니다.

| 구현됨 | 다음 단계 ([설계서](ai-workflow/TECH_DESIGN.md) §4) |
|---|---|
| ✅ 5층 진행, 클리어할 때마다 목표 층 +1 | ⬜ 안전망 테스트 확충 (세이브 손상, 맵 경계) |
| ✅ 상승 저주 4단계, 야영지 흡수 | ⬜ 세이브 쓰기 검증과 실패 알림 |
| ✅ 층별 위험: 저주 웅덩이 · 증기 분출구 · 불안정한 코어 | ⬜ 데모 엔딩 화면, 사망 화면 UX 개선 |
| ✅ 기억 트리 16노드, 시너지 5개, 정착민 4명 | ⬜ 규칙을 표현 계층에서 분리 (`main.gd` 1280줄 → 약 300줄) |
| ✅ 16단계 튜토리얼, 한/영 지원, 세이브 v4 마이그레이션 | ⬜ 하드코딩 데이터를 JSON으로 이전 |

---

## 📁 이 저장소에 있는 것

```
media/          GIF·스크린샷 (실제 게임 캡처)
ai-workflow/    AI 개발 방식: 공통 규칙, 에이전트 정의 7개, 팀 회의 요약, 기술 설계서
tools/          README GIF를 만든 인코더·검증기 (AI 작성)
```

> **게임 소스 코드는 비공개입니다.** 상업 출시를 목표로 하는 프로젝트라 소스·데이터·에셋은 비공개 저장소에서 개발합니다. 이 저장소는 게임과 **AI 활용 개발 방식**을 보여 주기 위한 쇼케이스입니다. 문서 속 파일 경로는 비공개 저장소 기준입니다.

## 크레딧
- 엔진: [Godot Engine](https://godotengine.org) (MIT)
- 폰트: [Neo둥근모](https://github.com/neodgm/neodgm) (SIL OFL 1.1)
- 이펙트: [pixelfx](https://github.com/patch-gg/pixelfx) (MIT)
- 그 밖의 아트·사운드는 모두 코드로 직접 생성했습니다.

© 2026 rapidswap. 게임 화면과 문서는 포트폴리오 열람용으로 공개합니다. 모든 권리를 보유합니다.

---

## English summary

**ABYSS MINER** is an incremental mining and factory-automation game built in **Godot 4.7**, designed around a **death-and-return loop**. You dig down, build production lines, and grab the ancient core on the target floor. Then you have to **survive the climb back**: an *ascent curse* builds while you carry the core. The camps you built on the way down are what keep you alive on the way up. Dying is progress: you carry research blueprints and memories into the next run.

**How it is built.** The game is developed with **Claude Code run as a team**. A commander session coordinates seven specialist agents:
- Architect, Gameplay, UI, Data/Balance, and QA (Sonnet).
- A read-only Code Reviewer (Sonnet).
- A Chronicler (Haiku) that writes the dev journal.

The team runs on explicit rules: one owner per file, a lock board for shared files, failing tests before bug fixes, and human approval for risky changes. Every report separates *what changed / what was verified / what was not*.

The first team review ran in three phases: independent investigations, a shared digest, then a debate. It produced a technical design that fixes a save-corruption risk and plans the refactor.

The GIFs above were recorded by an AI-written script that drives the real game. They were encoded with an **AI-written GIF encoder** (no ffmpeg) and round-trip verified with an AI-written decoder (mean error under 2.2/255).

Source code is private (commercial project). This repository showcases the game and the AI-assisted development workflow.
