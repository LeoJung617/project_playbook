---
name: playbook
description: "Project playbook (프로젝트 플레이북): run one stage - setup 세팅, define 정의, study 조사, design 설계, build 만들기·검증, retro 회고 - with the project documents PLAN.md, STUDY.md, DESIGN.md, PROGRESS.md. Use only when the user runs /playbook with a stage name or names this procedure and a stage."
argument-hint: "[setup|define|study|design|build|retro]"
disable-model-invocation: true
---
# Playbook

Stage: $ARGUMENTS

Read the procedure file for that stage from this skill folder and follow it. Templates are in this skill folder's `assets/`.

| Stage | Procedure file | When |
| --- | --- | --- |
| setup | `stages/setup.md` | Once per computer, once per project |
| define | `stages/define.md` | Start of work that spans several sessions: PLAN.md sections 0-2 |
| study | `stages/study.md` | After define: STUDY.md, PLAN.md section 3 |
| design | `stages/design.md` | After study: item list, DESIGN.md, PROGRESS.md |
| build | `stages/build.md` | For each item (R), and for small jobs |
| retro | `stages/retro.md` | At a milestone or project end; during operations, every check cycle |

If no stage is given or the name is not in the table, look at the project instruction file and the project documents folder and recommend one stage, then ask. Not set up yet: setup. No project documents and a small job: build. Work spanning several sessions: define. Documents exist: the stage that 'Current status' in PROGRESS.md points to.

Language: the procedures and templates are in English. Talk to the user, and write the project documents and the project instruction file, in the user's language. Keep the `##` headings, front-matter ids and numbers (N-1, R-01, T-01, O-1, S1) exactly as they are, so other tools can find them. Field labels, guidance lines and status words may be translated as long as the meaning stays. The global instruction file is for the agent and may stay in English.
