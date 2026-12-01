# 1단계 조사 요약 (지휘관 정리) — 2026-12-01

## 합의된 사실 (2명 이상이 독립적으로 확인)
- F1 의존 순환 preload 없음. 단 main↔ui 덕타이핑 양방향 결합(ui.gd `var main` 무타입, main.S/sfx/tool 직접 접근), UI가 상태 변경+save_game 직접 호출 (architect, ui-dev, code-reviewer)
- F2 게임 규칙이 main.gd/ui.gd 에 있음: _update_curse(594-611), _go_up/_go_down, _interact 코어, place_problem/_try_place/_try_remove, _update_mining, 퀘스트 보상, ui._on_tech_toggled 계승 검증 (architect, ui-dev, code-reviewer)
- F3 데이터 주도 위반: defs.gd:37-100 ITEMS/MACHINES/RECIPES/TECHS/SKILLS 하드코딩. 실게임이 읽는 JSON은 ascent/memory_tree/settlers/sfx/lang 뿐. items/tech/skills/economy/combos/curse/hidden_skills.json 은 샌드박스 전용 (전원)
- F4 save_game() 실패 무음, store_string/rename 결과 미검사, 잘린 tmp 승격 → bak 오염 가능 (gameplay-dev, ui-dev, code-reviewer)
- F5 층 수 변경 시 진행 회차 조용히 new_run (state.gd:399-402) (gameplay-dev, code-reviewer)
- F6 로직이 I18n.t / 한글 문자열 반환 (state.gd:212, perks, sim status, research 사유) → id 코드 반환 + UI 번역 (architect, gameplay-dev, ui-dev 모두 찬성)
- F7 Defs._load_json 실패 시 {} → ASCENT["camp"] 등 KeyError. 주석 "기본값으로 동작"은 거짓. export 미검증 (gameplay-dev, code-reviewer)
- F8 smoke.gd PASS 172/0 (실행 확인). tutorial.gd 는 헤드리스 불가(save_png null, 36행) → 로직 33개 미검증. Godot: C:\Users\user\Downloads\Godot_v4.7.2-stable_win64.exe\Godot_v4.7.2-stable_win64_console.exe
- F9 성능(추정): 퀘스트 _find_target 0.25초마다 전체 맵 BFS (main.gd:271), _draw_tile 매 프레임 문자열 키 (1218-1280), Perks.totals 캐시 없음
- F10 샌드박스 수치가 실게임과 이미 어긋남 (기술 7 vs 12, 히든 스킬 2 vs 30+, 야영지 메커니즘 다름). 실게임 밸런스 검증은 smoke.gd 뿐
- F11 DEMO.md "5층 야영지 3개 필요"는 기억 트리(c2 6%+c4 10%+시너지 5%) 미반영 → 실제 2개, 하람 버프 중 1개 (data-balance 계산)
- F12 트레이드오프 없는 순수 이득 다수: pickaxe2, abyss_ctrl, 히든 스킬 2개, 기억 트리 전부, 정착민 전부 (data-balance)
- F13 UX: 사망 화면 시작 버튼이 스크롤 아래로 숨음, 우하단 조준 패널 잘림 (ui-dev, 스크린샷 확인), 토스트 1슬롯 덮어씀

## 쟁점 (토론 대상)
- D1 규칙 이전 구조: architect `actions.gd` 한 파일(RefCounted, 결과 Dictionary 반환) vs ui-dev `run_flow.gd`(gameplay) + `build_controller.gd`(UI 입력·피드백) 분리. 소유자는?
- D2 main↔ui 결합 해소: 시그널 vs Callable vs GameContext 객체
- D3 실게임 데이터 JSON 이름: gameplay-dev "economy.json 신설" — 그런데 economy.json 은 이미 샌드박스 파일. data-balance 는 `data/balance.json` 신규 제안. 샌드박스는 architect "sandbox/ 폴더로 격리" vs data-balance "참고용 표기 + 실게임용 tools/ascent_sim.js 신규"
- D4 smoke.gd: qa-tester "시스템별 test_*.gd 로 분할하고 각 담당이 자기 테스트 수정" vs CLAUDE.md 6.2 "smoke.gd qa 단독 소유"(동시 수정 방지 목적)
- D5 우선순위: architect 1순위 세이브 안전 → 데모 엔딩 → UI 상태변경 분리. code-reviewer 는 치명 없음, 성능 3건 중요. defs→JSON 이전은 언제?
