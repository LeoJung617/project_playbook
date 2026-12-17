---
name: feature-loop
description: Use when implementing one item from PLAN.md's plan: failing test from the item's design, implement, verify with evidence, independent review, update PLAN.md in the same commit. Trigger on "다음 항목 진행", "F3 개발해 줘", "feature loop".
---
# 구현 루프 (5단계)

1. PLAN.md에서 이번 항목 하나와 그 기능 설계를 읽는다. 상태를 '진행'으로 바꾼다.
2. 여러 파일을 건드리면 코드 수준 구현 방법을 짧게 먼저 보여 주고 진행한다. 기능 설계와 다르게 가야 하면 PLAN.md 설계를 먼저 고친다.
3. 완료 검사를 실패하는 테스트로 먼저 만든다. 구현 코드를 보고 맞추지 않는다. 기존 테스트는 고치지 않는다. 틀렸다고 보이면 멈추고 묻는다.
4. 구현한다. 실패한 테스트만 다시 돌리며 고치고, 끝에 `make check` 전체와 E2E를 돌려 실행한 명령과 출력 요약을 증거로 남긴다.
5. 읽기 전용 reviewer에게 기능 설계 대비 빠진 것과 보안 문제만 보게 한다. 정확성·보안에 영향 있는 지적만 고친다.
6. PLAN.md를 코드와 같은 커밋으로 갱신한다: 상태, 실제 완료일, 검사 결과, 계획이 바뀌었으면 '5. 변경'에 날짜·무엇·왜 한 줄.
7. '사람 확인' 항목이면 완료 처리하지 말고 확인할 것을 한 줄로 요청한다.

변경이 목적·근원·하지 않을 것·기한을 건드리면 진행하지 말고 묻는다.
