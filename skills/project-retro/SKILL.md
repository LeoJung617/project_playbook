---
name: project-retro
description: At the end of a project or milestone, turn what was learned into changes to instructions, permission rules or automated checks, skills, and deletions. Use only when the user runs /project-retro.
disable-model-invocation: true
---
# 회고 (7단계)

1. PLAN.md의 '5. 변경', '6. 결과', 계획 기한 대비 실제 완료일, 사람이 고친 지점을 모은다.
2. 각각을 하나로 분류한다.
   - 두 번 이상 고친 실수 → 프로젝트 지시 파일 한 줄(세 프로젝트에서 반복되면 전역 후보)
   - 예외 없이 지켜야 할 것 → 권한 규칙 또는 자동 검사(훅·CI)
   - 반복되는 절차 → 스킬
   - 더는 필요 없는 지시·훅 → 삭제
3. 지시 파일에서 오래된 지시, 없는 파일 참조, 서로 충돌하는 지시를 찾아 더한다(Claude Code는 `/doctor prompt-audit`).
4. 표로 보여 주고 확인받은 것만 반영한다.
