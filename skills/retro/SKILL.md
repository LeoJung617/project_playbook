---
name: retro
description: Use when a project or milestone ends, to turn what was learned into changes to Claude settings (CLAUDE.md lines, hooks or deny rules, skills, deletions) and to these templates. Trigger on "회고", "retro", "프로젝트 마무리".
disable-model-invocation: true
---
# 회고 (7단계)

1. PLAN.md의 '5. 변경', '6. 결과', 계획 기한 대비 실제 완료일, 그리고 사람이 고친 지점을 모은다.
2. 각각을 하나로 분류한다.
   - 두 번 이상 고친 실수 → 프로젝트 CLAUDE.md 한 줄 (여러 프로젝트에서 반복되면 전역 후보)
   - 예외 없이 지켜야 할 것 → 훅 또는 deny 규칙
   - 반복되는 절차 → 스킬
   - 더는 필요 없는 지시·훅 → 삭제
3. `/doctor prompt-audit` 결과에서 오래된 지시, 없는 파일 참조, 충돌하는 지시를 더한다.
4. 표로 보여 주고 확인받은 것만 반영한다. 템플릿·체크리스트를 바꾸면 CHANGELOG.md에 날짜·바뀐 것·이유를 한 줄 적는다.
