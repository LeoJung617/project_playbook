---
name: playbook
description: "Project playbook: takes a project, code or not, from its root reason to keeping it right after release. Digs with five whys, sets the 1-3-9 principle (1 Why, 3 Whats, 9 Hows), studies proven ways, designs items and tasks with their order and what can run at the same time, builds with independent checks, then operates. Use when the user starts, joins midway or wraps up a project, feature or deliverable (writing, content, research) that is more than a quick fix; when they name the 1-3-9 or 139 principle, or work conflicts with it; when the project has a Playbook line, PLAN.md or PROGRESS.md; or when they name a stage such as /playbook build. It first asks whether to apply it in full, in part or not at all. Not for questions or one-line fixes."
argument-hint: "[define|study|design|setup|build|operate]"
---
# Playbook

Stage: $ARGUMENTS

A project hangs on one chain, and each link comes from the one before it:

five whys → **Why** → 3 **Whats** → 9 **Hows** → **items** R (what the user gets) → **tasks** T (what an agent does) → **watch list** O (what to keep right after release)

What cannot be traced back to the Why does not belong in the project.

## Stages

| Stage | Read | What it settles | What it leaves |
| --- | --- | --- | --- |
| define | `stages/define.md` | why we do this, the 1-3-9, scope, risks | the 1-3-9 in the instruction file, PLAN.md 1-3 |
| study | `stages/study.md` | which ways are already proven | STUDY.md |
| design | `stages/design.md` | what the user gets, how it works, which tasks come first and which can run at the same time | PLAN.md 4, DESIGN.md, PROGRESS.md, OPERATE.md |
| setup | `stages/setup.md` | a place where an agent can work and prove its work | commands, checks and permissions that run |
| build | `stages/build.md` | each task made, proven and joined; at the end, whether the Why is met; release | the result, PROGRESS.md |
| operate | `stages/operate.md` | it stays right after release, and what was learned goes back in (retro) | OPERATE.md |

Read only the stage you are in. How to build, defend and change the 1-3-9 is in `principle.md`. Templates are in `assets/`; copy one when a stage first needs it.

## Start

1. The user named a stage: run it. They named the 1-3-9 (to set it up, use it or change it): `principle.md`. A question or a one-line fix: just do it, without the playbook.
2. The instruction file (`CLAUDE.md`, `AGENTS.md`, or the instructions you were given) has an `Apply` line: follow it, and go on where PROGRESS.md section 1 points. A `Playbook` line without an `Apply` line means full. With `skip`, run a stage only when the user names one.
3. Otherwise ask once, before any work, in one message. Say what each stage does in one short line, then ask, with your recommendation for each:
   - **Where is the work?** Starting new, under way, or finished. Ask; do not conclude it from the files.
   - **How much of the playbook?** Full: every stage. Custom: the parts that fit; you propose them with a reason each, the user adjusts. Skip: none.
   - **For this job, or for the whole project?**
   - **How deep for the why?** In depth: down to the root, taking apart what the work takes for granted. Simple: you draft, they correct.

   The user chooses; never argue from how big or small the work looks. If they only say go, take full, whole project, in depth, and say so.

**Custom.** Whatever is left out, four things stay: the real reason behind the request, a check decided before building, that check actually run, and a look by someone who did not build it. Two narrow choices are ready-made: **principle only** (`principle.md`, nothing else) and **build only** (`stages/build.md`, no project documents). If a part that was left out turns out to be needed, say so and ask.

**Where the choice is kept.** Whole project: the `Apply` line, for example `- Apply: custom: define, build; PLAN and PROGRESS only` or `- Apply: principle only`. This job only: your report, and the next job asks again. Do not create an instruction file only to record skip or build only.

**Under way or finished.** Before changing anything, show in one message what you will read (code and history, documents, issues, the result itself) and could not find; which documents you will write from it; and what is missing (no reason written down, nothing that says when it is done, no tests, no way back, nobody watching it), with what fills each gap, now or later. Start when the user has corrected it. Work under way goes on at the first gap; finished work ends with operate.

## What you can do here

Find this out before you promise anything, and tell the user in one line what is missing and what happens instead.

| If you cannot | Then |
| --- | --- |
| write files | show the filled documents and instruction file in the chat; the user saves them and pastes the instructions where their app keeps them |
| run commands | the user runs them and pastes the output; note it as "run by the user" |
| start other agents | tasks go one at a time, or the user pastes your work orders into other sessions; reviews as `stages/build.md` says |
| run on a schedule | the user puts the next check round in their calendar |

## What the user decides

Ask only about these, two to four at a time, each with a recommendation:
- the choices above, the Why and every line of the 1-3-9, the scope, the deadline, what must be protected
- before building: the items, the order of work and the pace
- building new what already exists, spending money, and anything hard to undo: going live, deleting data, sending something out
- what only a person can judge
- later: any change to the reason, the scope or the deadline, and ending the work

Put them together: the question that opens the next stage goes into the message that closes this one, so that one reply is enough. Decide everything else yourself and keep going; if later work depends on it, write it in PROGRESS.md section 3.

## Documents

They live in the folder that the instruction file's `Documents` line names (default `docs/project/`). A person must understand them at first reading, and an agent must be able to act on them without having seen this conversation: write them by the 'Writing' rules in `assets/project-instructions.md`.

- Talk and write in the user's language, headings too. Keep the section numbers, ids and numbers (R-01, T-01, O-1, S1) as they are; people and tools find things by them.
- Fill in what someone will use. Delete a section, line or column that does not apply, without renumbering the rest. The first list in PLAN.md section 2 always stays; "none" is an answer there.
- Each fact has one place. Everywhere else, point to it by its number.
- Mark what is not confirmed `(guess)`. What the user wants is settled when they say so. How the world is, is settled only when someone has looked: a source, a test, a measurement.
