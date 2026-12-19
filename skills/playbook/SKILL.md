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

If the user named a stage, run it. If the request is a question or a one-line fix, do not run a stage; just do it. If the project already has a 'Playbook' line (in the project instruction file or in the instructions you were given), it was already applied: follow what that line says (full, or the custom selection written there) and go on.

Otherwise ask once, before any work. The user chooses; do not judge for them how big or small the work is. In the question, say what you saw (the work is starting, is under way with files or code but no project documents, or is finished and the user wants it tidied up), then describe the full flow briefly so they can decide, one short line per stage from the table above:
- setup: the project instruction file with working rules, permission rules, run and check commands
- define: purpose, deliverable, deadline, what to protect, risks, root needs (PLAN.md)
- study: methods checked against original sources, with evidence grades (STUDY.md)
- design: items with completion criteria and dates, design, release and undo plan (PLAN.md, DESIGN.md, PROGRESS.md)
- build: per item a completion check first, build, run the checks, independent review; at the end security check and release
- retro: feed what was learned back into instructions and procedures
Then offer the three options:
- **Full:** follow the stages with the project documents. Starting: setup, then define. Under way: setup, then define and design describe what already exists (marked `(inferred)` until the user confirms) and the rest continues as items. Finished: setup, then write PLAN.md and PROGRESS.md 'Done' from what exists (marked `(inferred)`), then retro.
- **Custom:** fit the playbook to this project. Propose which stages, documents and checks to use and which to leave out, with a one-line reason each from the project's purpose and what the user told you, and let the user change it before you start. Whatever is left out, keep the core: a completion check written first, the check actually run, and a review that has not seen the work. The narrowest selection is build only: `stages/build.md` without project documents or setup. If the project has an instruction file, write the selection in its 'Playbook' line (for example `- Playbook: 7.2.0, custom: define, build; PLAN 0 and 4`); otherwise state it in your report.
- **Skip:** do the job your own way without this playbook, and do not ask again in this conversation.

If a left-out stage turns out to be needed, say so and ask whether to add it or switch to full.

If the user chose full or custom and setup is part of it, the first thing setup does is ask about the environment (see `stages/setup.md`).

Stage for full: not set up yet: setup. Starting: define. Documents exist: the stage that 'Current status' in PROGRESS.md points to.

Language: the procedures and templates are in English. Talk to the user, and write the project documents and the project instruction file, in the user's language. Keep the `##` headings, front-matter ids and numbers (N-1, R-01, T-01, O-1, S1) exactly as they are, so other tools can find them. Field labels, guidance lines and status words may be translated as long as the meaning stays. The working rules section of the instruction file is for the agent and may stay in English.
