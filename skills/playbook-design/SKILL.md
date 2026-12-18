---
name: playbook-design
description: Playbook stages 4 항목 나누기 and 5 설계 (design): turn PLAN.md into the item list R-01.. (PLAN.md chapter 4), behavior-level DESIGN.md (설계서), and tasks T-01.. with dates in PROGRESS.md (진행표). Use only when the user runs /playbook-design.
disable-model-invocation: true
---
# 설계 (4 항목 나누기, 5 설계와 기반)

1. PLAN.md 0~3장과 STUDY.md를 읽는다.
2. 4단계: 사용자가 확인할 수 있는 얇은 기능 단위로 항목 목록을 쪼갠다. 항목 하나 = 세션 하나 = PR 하나. 결과물이 코드가 아니면 쓸 글·만들 결과물 하나가 항목 하나다. 항목마다 R-번호, 무엇, 근거(N-번호), 완료 기준(통과/실패), 우선순위(꼭 / 있으면 좋음 / 나중), 목표일.
3. 첫 항목(R-01)은 가장 위험한 가설(조사에서 '새로 만든다'가 있으면 그것)을 처음부터 끝까지 관통하는 가장 얇은 버전이다.
4. '꼭' 항목만으로 종료 기한 안에 끝나는지 계산해 보여 준다. 사용자 확인 뒤 PLAN.md 4장에 쓴다.
5. 5단계: 결과물이 코드가 아니면 DESIGN.md를 만들지 않고 6으로 간다(구성·양식은 PLAN.md 4장 항목에). 프로젝트 문서 폴더에 DESIGN.md가 없으면 이 스킬 폴더의 `assets/DESIGN.md`를 복사하고 머리말 id를 새로 만든다. 1장 전체 아키텍처, 2장 R-번호마다 기능 설계를 쓴다. 동작 수준까지만 쓰고 코드 수준(파일·함수 단위)은 쓰지 않는다. 검사로 판정할 수 없으면 '사람 확인: 예'. 계획서 0장 보안 수준이 '높음'이면 1장에 신뢰 경계를 쓴다.
6. PROGRESS.md가 없으면 `assets/PROGRESS.md`를 복사하고 머리말 id를 새로 만든다. R마다 '항목 진도' 한 줄과, 작업 T-01…을 기간과 함께 체크 목록으로 쓴다. 완료 기준은 옮겨 쓰지 않고 R-번호로 가리킨다.
7. 실행·검사 명령과 뼈대가 아직 없으면 `/playbook-setup`의 '이 프로젝트'를 먼저 한다. 첫 항목이 끝나면 결과를 보고 목록을 다시 본다.
