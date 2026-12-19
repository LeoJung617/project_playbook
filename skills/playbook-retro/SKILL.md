---
name: playbook-retro
description: "Playbook 회고 (retro): at the end of a project or milestone, turn what was learned into changes to instruction files, permission rules or automated checks, skills, and deletions. Use only when the user runs /playbook-retro or names this procedure."
disable-model-invocation: true
---
# 회고 (마일스톤·프로젝트 끝, 운영 중에는 점검 주기마다)

1. 모은다: PLAN.md 4장의 추가·변경 날짜와 목표일 대비 실제 완료일, DESIGN.md '3. 바뀐 곳', PROGRESS.md의 늦어짐·검증 '다름', PROGRESS.md '운영 점검'의 갱신·문제, PR 설명에 남긴 이유(기록 도구가 연결돼 있으면 그 결정·결과 기록), 사람이 고친 지점. 코드 없는 결과물이면 PR·설계서 대신 진행표 검증 표의 검토 기록과 사람이 고친 곳에서 모은다.
2. 각각을 하나로 분류한다.
   - 두 번 이상 고친 실수 → 프로젝트 지시 파일 한 줄(세 프로젝트에서 반복되면 전역 후보)
   - 예외 없이 지켜야 할 것 → 권한 규칙 또는 자동 검사(훅·CI)
   - 반복되는 절차 → 스킬
   - 더는 필요 없는 지시·훅 → 삭제
3. 지시 파일에서 오래된 지시, 없는 파일 참조, 서로 충돌하는 지시를 찾아 더한다(Claude Code는 `/doctor prompt-audit`). 프로젝트 문서에서 한 번도 채우지 않은 칸·표도 찾아 삭제 후보로 더한다.
4. 계속 운영이면 설계서 4장(코드 없는 결과물이면 진행표 '운영 점검' 위 O-번호 표)을 본다: 놓친 변화는 O-번호로 더하고, 기록이 쌓여 여러 번 그대로였던 줄은 점검 주기를 늘리고, 사람이 손으로 되풀이한 점검은 자동 검사로 옮길 후보로 올린다. O-번호를 고치면 설계서 '3. 바뀐 곳'(없으면 진행표 '지금 현황')에 날짜와 함께 남긴다. 운영 중에는 점검 주기마다 이 단계만 짧게 한다.
5. 표로 보여 주고 확인받은 것만 반영한다.
