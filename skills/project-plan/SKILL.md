---
name: project-plan
description: Turn PLAN.md's definition and study verdicts into a list of thin vertical items, each with behavior-level design, a pass/fail completion check, priority and due date. Use only when the user runs /project-plan.
disable-model-invocation: true
---
# 계획 (3단계)

1. PLAN.md '1. 정의'와 '2. 조사'를 읽는다.
2. 사용자가 확인할 수 있는 얇은 기능 단위로 항목을 쪼갠다. 항목 하나 = 세션 하나 = PR 하나.
3. 첫 항목은 가장 위험한 가설(조사에서 '새로 만듦'이 있으면 그것)을 처음부터 끝까지 관통하는 가장 얇은 버전이다.
4. 항목마다 기능 설계를 쓴다: 동작, 입출력·인터페이스, 상태와 예외, 완료 검사(통과/실패). 코드 수준 설계(파일·함수 단위 단계)는 쓰지 않는다. 그것은 항목을 구현할 때 그 항목만 짧게 만든다. 검사로 판정할 수 없으면 '사람 확인'.
5. 우선순위(꼭 / 있으면 좋음 / 나중)와 기한을 붙인다. '꼭' 항목만으로 종료일 안에 끝나는지 계산해 보여 준다.
6. 사용자 확인 뒤 PLAN.md '3. 계획'에 쓴다. 첫 항목이 끝나면 결과를 보고 계획을 다시 본다.
