---
name: playbook
description: "Project playbook (프로젝트 플레이북): run one stage - setup 세팅, define 정의, study 조사, design 설계, build 만들기·검증, retro 회고 - with the project documents PLAN.md, STUDY.md, DESIGN.md, PROGRESS.md. Use only when the user runs /playbook with a stage name or names this procedure and a stage."
argument-hint: "[setup|define|study|design|build|retro]"
disable-model-invocation: true
---
# 플레이북

단계: $ARGUMENTS

받은 단계의 절차 파일을 이 스킬 폴더에서 읽고 그대로 따른다. 템플릿은 이 스킬 폴더의 `assets/`에 있다.

| 단계 | 절차 파일 | 언제 |
| --- | --- | --- |
| setup | `stages/setup.md` | 이 컴퓨터 처음 한 번, 프로젝트마다 한 번 |
| define | `stages/define.md` | 여러 세션에 걸친 일의 시작: 계획서 0~2장 |
| study | `stages/study.md` | 정의 다음: 조사서, 계획서 3장 |
| design | `stages/design.md` | 조사 다음: 항목 목록, 설계서, 진행표 |
| build | `stages/build.md` | 항목(R)마다, 그리고 작은 일 |
| retro | `stages/retro.md` | 마일스톤·프로젝트 끝, 운영 중에는 점검 주기마다 |

단계가 없거나 위 이름이 아니면, 프로젝트 지시 파일과 프로젝트 문서 폴더를 보고 지금 할 단계를 하나 추천해 묻는다. 세팅이 안 돼 있으면 setup, 프로젝트 문서가 없고 작은 일이면 build, 여러 세션에 걸친 일이면 define, 문서가 있으면 진행표의 '지금 현황'이 가리키는 단계.
