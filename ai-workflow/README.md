# AI 개발 방식 — 원본 문서

이 폴더는 비공개 개발 저장소에서 실제로 쓰는 규칙과 에이전트 정의를 **로컬 절대 경로만 마스킹해 복사**한 것입니다. 문서 속 상대 경로(`scripts/…`, `design/…`, `tests/…`)는 비공개 저장소를 가리킵니다.

| 파일 | 무엇인가 |
|---|---|
| [`GEMINI.md`](GEMINI.md) | **지휘 본부(Gemini HQ)** 규칙입니다. 듀얼 AI 역할 체계, 기획·디자인·문서 소유권, Mixdog 기반 Claude 위임 흐름, Obsidian 기록 규칙을 담고 있습니다 |
| [`CLAUDE.md`](CLAUDE.md) | 양쪽 AI가 함께 지키는 **프로젝트 공통 헌법(1~5장)**(라이선스, 차별점, UX, 유지보수, 작업 방식)과 **Claude 개발 실행 규칙(6장)**(역할, 파일 소유권, 동시 수정 금지, 작업 흐름)입니다 |
| [`agents/`](agents) | Claude 전담 에이전트 5명(`gameplay-dev`, `ui-dev`, `data-balance`, `qa-tester`, `code-reviewer`)과 초기/보조 정의(`architect`, `chronicler`)입니다. 맡는 일, 도구 권한, 수정 가능 파일, 보고 형식이 들어 있습니다 |
| [`team/LOCKS.md`](team/LOCKS.md) | 공유 파일 잠금 보드입니다 |
| [`team/2026-12-01_review_digest.md`](team/2026-12-01_review_digest.md) | 첫 팀 리뷰(2026-12-01)의 독립 조사 요약과 토론 쟁점 D1~D5 입니다 |
| [`TECH_DESIGN.md`](TECH_DESIGN.md) | 첫 팀 리뷰 토론을 거쳐 작성한 기술 설계서입니다 |

## 읽는 순서 추천
1. `GEMINI.md` 1장·5장과 `CLAUDE.md` 6장에서 **Gemini(지휘·디자인·문서) + Claude 5역할(구현·밸런스·QA·리뷰)** 듀얼 AI 체계가 어떻게 돌아가는지 봅니다.
2. `agents/code-reviewer.md` 에서 읽기 전용 리뷰어를 도구 권한으로 어떻게 강제하는지 봅니다.
3. `team/2026-12-01_review_digest.md` 다음에 `TECH_DESIGN.md` 를 읽으면 조사 → 토론 → 결정의 초기 협업 흐름이 보입니다.
