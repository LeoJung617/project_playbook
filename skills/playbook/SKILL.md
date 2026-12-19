---
name: playbook
description: "Project playbook: runs a project, code or non-code, through setup, define, study, design, build and retro with the project documents PLAN.md, STUDY.md, DESIGN.md, PROGRESS.md. Use when the user starts, joins midway or wraps up a project, feature or deliverable (writing, content, research) that is more than a quick fix, when a project has these documents or a Playbook line in its instruction file, or when the user names a stage such as /playbook build. It first asks whether to apply it in full, customized or not at all. Not for questions or one-line fixes."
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
| build | `stages/build.md` | For each item (R); or alone, as build only |
| retro | `stages/retro.md` | At a milestone or project end; during operations, every check cycle |

## Whether to apply it

If the user named a stage, run it. If the request is a question or a one-line fix, do not run a stage; just do it. If the project instruction file (or the instructions you were given) has an 'Apply' line, follow it and go on: full, the custom selection written there, or skip (then run a stage only when the user names one). A 'Playbook' line with no 'Apply' line means full.

Otherwise ask once, before any work. The user chooses; do not judge for them how big or small the work is. In the question, ask where the work is (starting new, under way, or finished and to be tidied up; do not guess it from the files), then describe the full flow briefly so they can decide, one short line per stage from the table above:
- setup: the project instruction file with working rules, permission rules, run and check commands
- define: purpose, deliverable, deadline, what to protect, risks, root needs (PLAN.md)
- study: methods checked against original sources, with evidence grades (STUDY.md)
- design: items with completion criteria and dates, design, release and undo plan (PLAN.md, DESIGN.md, PROGRESS.md)
- build: per item a completion check first, build, run the checks, independent review; at the end security check and release
- retro: feed what was learned back into instructions and procedures
Then offer the three options, and ask whether the choice is for this job only or for the whole project:
- **Full:** follow the stages with the project documents. Starting new: setup, then define. Under way or finished: see 'Work under way or finished' below, then setup, and continue from the stage the gap list starts with (finished work ends with retro).
- **Custom:** fit the playbook to this project. Propose which stages, documents and checks to use and which to leave out, with a one-line reason each from the project's purpose and what the user told you, and let the user change it before you start. Whatever is left out, keep the core: a completion check written first, the check actually run, and a review (independent where one can be started; see `stages/build.md` step 5). The narrowest selection is build only: `stages/build.md` without project documents or setup. A selection with project documents needs at least setup steps 1 and 3 (the commands and the instruction file) if the project has no instruction file yet.
- **Skip:** do the job your own way without this playbook.

Where the choice is recorded:
- For the whole project: in the 'Apply' line of the project instruction file (for example `- Apply: custom: define, build; PLAN 0 and 4` or `- Apply: skip`), so later sessions do not ask again. If there is no instruction file and the choice is skip or build only, do not make one for this; say that the question will come again in a new conversation.
- For this job only: do not write it in the instruction file. State it in your report (and in the PR description, if there is one). It ends with the job; the next job asks again unless an 'Apply' line exists.

If a left-out stage turns out to be needed, say so and ask whether to add it or switch to full.

## Work under way or finished

Before changing anything (for full or custom), read what exists and show the user, in one message:
- Sources: what you will read to write the documents (code and its history, existing documents and notes, issues or task lists, the deliverable itself), and what you could not find; ask them for anything else that holds decisions.
- Documents: which project documents you will write from those sources and which sections (for example PLAN.md sections 0-2 and 4, PROGRESS.md 'Done' and 'Verification'). Everything taken from sources is marked `(inferred)` until the user confirms it.
- Gaps: what a stage would have produced that is missing (no completion criteria, no tests or checklist, no security check, no risk table, no release and undo plan, no operations check), each with the work that fills it (a new item, a check to run, a field to fill) and whether it is needed now or can wait.
Start only after the user confirms or edits this list.

If the user chose full or custom and setup is part of it, the first thing setup does is ask about the environment (see `stages/setup.md`).

Stage for full: not set up yet: setup. Starting: define. Documents exist: the stage that 'Current status' in PROGRESS.md points to.

Language: the procedures and templates are in English. Talk to the user, and write the project documents and the project instruction file, in the user's language. Keep the `##` headings, front-matter ids and numbers (N-1, R-01, T-01, O-1, S1) exactly as they are, so other tools can find them. Field labels, guidance lines and status words may be translated as long as the meaning stays. The working rules section of the instruction file is for the agent and may stay in English.
