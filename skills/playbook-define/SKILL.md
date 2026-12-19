---
name: playbook-define
description: "Playbook stage 정의 (define): interview the user to fill PLAN.md (계획서) chapters 0-2 - overview, expectations and pain, root needs N-1.., non-goals. Use only when the user runs /playbook-define or names this procedure."
disable-model-invocation: true
---
# 정의 (계획서 0~2장)

프로젝트 문서 폴더는 프로젝트 지시 파일의 '프로젝트 문서' 줄이 가리키는 곳이다. 없으면 `docs/project/`로 정하고 그 줄을 더한다.

1. 폴더에 PLAN.md가 없으면 이 스킬 폴더의 `assets/PLAN.md`를 복사하고 머리말 id를 새로 만든다. 있으면 읽는다.
2. 0장 개요: 목적(한 문장), 최종 결과물, 누구를 위해(글·콘텐츠면 독자), 시작일·종료 기한, 지킬 것(새면 아픈 것)과 보안 수준(기본 / 높음, 돈·개인정보·운영 시스템을 다루면 높음), 관련 법령·약관과 대상 지역, 운영(한 번 쓰고 끝 / 계속 운영: 누가 맡나, 언제까지), 큰 일정(마일스톤·목표일·끝나면 볼 수 있는 것)을 묻는다.
3. 1장: 기대와 지금의 어려움을 묻는다. 기대는 관찰 가능한 문장으로 바꿔 확인받는다.
4. 2장: "이 요구는 왜 생겼나"를 두세 번 거슬러 물어 근원 니즈를 N-1, N-2…로 적고, 하지 않을 것을 정한다.
5. 한 번에 2~4개씩, 객관식에 추천안을 붙여 묻는다. 확정은 사용자가 한다. 에이전트가 쓴 초안 문장은 끝에 `(추론)`을 붙이고, 사용자가 확인하면 지운다.
6. PLAN.md 0~2장에 쓰고 멈춘다. 해결책과 목록은 아직 쓰지 않는다. 근원을 정하지 않은 채 조사로 넘어가지 않는다. 다음은 `/playbook-study`.
