---
name: playbook
description: "Project playbook: runs a project, code or non-code, through setup, define, study, design, build and retro with the project documents PLAN.md, STUDY.md, DESIGN.md, PROGRESS.md. Use when the user starts a new project, a new feature or a deliverable (writing, content, research) that is more than a quick fix, when a project has these documents or a Playbook line in its instruction file, or when the user names a stage such as /playbook build. Not for questions or one-line fixes."
argument-hint: "[setup|define|study|design|build|retro]"
---
# Playbook

Stage: $ARGUMENTS

Read the procedure file for that stage from this skill folder and follow it. Templates are in this skill folder's `assets/`.

| Stage | Procedure file | When |
| --- | --- | --- |
| setup | `stages/setup.md` | Once per project, before the first stage |
| define | `stages/define.md` | Start of work that spans several sessions: PLAN.md sections 0-2 |
| study | `stages/study.md` | After define: STUDY.md, PLAN.md section 3 |
| design | `stages/design.md` | After study: item list, DESIGN.md, PROGRESS.md |
| build | `stages/build.md` | For each item (R), and for small jobs |
| retro | `stages/retro.md` | At a milestone or project end; during operations, every check cycle |

If you were not called by name and the request is a question or a one-line fix, do not run a stage; just do it. If no stage is given or the name is not in the table, look at the project instruction file and the project documents folder and recommend one stage, then ask. Not set up yet (no 'Playbook' line in the project instruction file or in the instructions you were given): setup. No project documents and a small job: build. Work spanning several sessions: define. Documents exist: the stage that 'Current status' in PROGRESS.md points to.

Language: the procedures and templates are in English. Talk to the user, and write the project documents and the project instruction file, in the user's language. Keep the `##` headings, front-matter ids and numbers (N-1, R-01, T-01, O-1, S1) exactly as they are, so other tools can find them. Field labels, guidance lines and status words may be translated as long as the meaning stays. The working rules section of the instruction file is for the agent and may stay in English.
