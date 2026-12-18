---
name: playbook-build
description: Playbook stages 6 만들기 and 7 검증 (build): build one item R - completion check first (failing test, or a checklist when the result is not code), make it, run checks with evidence, independent review, update PROGRESS.md (진행표) at the same time. Also the small-task path without project documents. Use only when the user runs /playbook-build.
disable-model-invocation: true
---
# 만들기와 검증 (6~7단계)

프로젝트 문서가 없거나 사용자가 작은 일이라고 하면 작은 일 방식으로 한다: 요청을 완료 검사 한 줄로 바꿔 확인받고, 3~5만 한다. 비밀값이나 의존성을 건드리면 진행표 템플릿 보안 점검의 S1·S2만 본다.

결과물이 코드가 아니면(글·콘텐츠·조사) 3~5 대신: 완료 기준을 체크리스트로 확인받고 → 초안을 쓰고 → 이전 대화를 모르는 검토자가 체크리스트로 검토하고 → 사람 확인을 받는다. 사람이 쓴 원문은 고치지 않고 수정안을 따로 낸다. 6의 '같은 커밋'은 '그 작업이 끝난 때'로 읽는다.

1. PROGRESS.md에서 이번 R-번호와 작업(T)을, DESIGN.md에서 그 기능 설계를, PLAN.md 4장에서 완료 기준을 읽는다. 상태를 '진행'으로 바꾼다.
2. 여러 파일을 건드리면 코드 수준 구현 방법을 짧게 먼저 보여 준다. 기능 설계와 다르게 가야 하면 DESIGN.md를 먼저 고치고 '3. 바뀐 곳'에 날짜·무엇·R-번호를 남긴다.
3. 완료 기준을 실패하는 테스트로 먼저 만들고 실패하는 것을 확인한다. 구현 코드를 보고 테스트를 맞추지 않는다. 기존 테스트가 틀렸다고 보이면 멈추고 묻는다. 버리는 프로토타입이면 테스트 대신 확인 방법을 한 줄로 정한다.
4. 구현한다. 고치는 동안은 실패한 테스트만 다시 돌리고, 끝에 전체 검사를 돌린다. 실패는 기존 문제·불안정·내 변경 중 무엇인지 가린다.
5. 구현한 대화를 모르는 리뷰에 맡긴다. 기능 설계 대비 빠진 것은 설계를 기준으로 보는 리뷰어(Claude Code 플러그인은 `reviewer` 에이전트), 버그는 리뷰 도구나 새 세션. 정확성·보안 지적만 고친다.
6. 코드와 같은 커밋으로 PROGRESS.md를 고친다: 끝낸 작업 체크, 상태·진도·PR, '지금 현황'. 목록이나 목표일이 늘거나 바뀌면 PLAN.md 4장에 고치고 '추가·변경 날짜'를 적는다.
7. 7단계: 항목의 작업이 다 끝나면 PROGRESS.md '검증' 표에 완료 기준, 결과(맞음·다름), 근거(테스트·PR 링크), 날짜를 쓰고 상태를 '완료'로. '사람 확인' 항목은 완료 처리하지 않고 확인할 것을 한 줄로 요청한다. 마일스톤·프로젝트 끝에는 PROGRESS.md '보안 점검' 표를 판정한다.

테스트 먼저·완료 전 검증·코드 리뷰를 다루는 다른 스킬이 설치돼 있으면 3~5는 그 스킬의 절차를 따른다. 이 스킬은 1, 6, 7(프로젝트 문서와의 연결)만 책임진다.

변경이 목적·근원 니즈·하지 않을 것·종료 기한을 건드리면 진행하지 말고 묻는다.
