---
name: playbook
description: "Project playbook: runs a project, code or non-code, through setup, define, study, design, build and retro with the project documents PLAN.md, STUDY.md, DESIGN.md, PROGRESS.md. Use when the user starts, joins midway or wraps up a project, feature or deliverable (writing, content, research) that is more than a quick fix, when a project has these documents or a Playbook line in its instruction file, or when the user names a stage such as /playbook build. It first asks whether to apply it in full, lightly or not at all. Not for questions or one-line fixes."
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

## Whether to apply it

If the user named a stage, run it. If the request is a question or a one-line fix, do not run a stage; just do it. If the project already has a 'Playbook' line (in the project instruction file or in the instructions you were given), it was already applied in full: recommend the stage below and go on.

Otherwise ask once, before any work, and recommend one option. Say what you saw: the work is starting, is under way (files or code exist but no project documents), or is finished and the user wants it tidied up.
- **Full:** follow the stages with the project documents. Starting: setup, then define. Under way: setup, then define and design describe what already exists (marked `(inferred)` until the user confirms) and the rest continues as items. Finished: setup, then write PLAN.md and PROGRESS.md 'Done' from what exists (marked `(inferred)`), then retro. Recommend it for work that spans several sessions, has a deadline or collects decisions, code or not.
- **Light:** the small-job way in `stages/build.md`: no project documents and no setup, but the same thinking in a few lines (plan, study, design), then check, build and review. Recommend it for a job that fits in one session, code or not.
- **Skip:** do the job your own way without this playbook, and do not ask again in this conversation.

Size decides, not whether it is code. If light work grows (it will not fit in one session, or the design note does not fit in three lines), stop and offer full.

Stage for full: not set up yet: setup. Work spanning several sessions: define. Documents exist: the stage that 'Current status' in PROGRESS.md points to.

Language: the procedures and templates are in English. Talk to the user, and write the project documents and the project instruction file, in the user's language. Keep the `##` headings, front-matter ids and numbers (N-1, R-01, T-01, O-1, S1) exactly as they are, so other tools can find them. Field labels, guidance lines and status words may be translated as long as the meaning stays. The working rules section of the instruction file is for the agent and may stay in English.
