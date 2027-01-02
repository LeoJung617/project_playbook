---
name: playbook
description: "Project playbook: takes a project, code or not, from its root reason to keeping it right after release. Digs with five whys, sets the 1-3-9 principle (1 Why, 3 Whats, 9 Hows), weighs proven ways against making it new, designs items and tasks with their order and what can run at the same time, builds with independent checks, then operates. Use when the user starts, joins midway or wraps up a project, feature or deliverable (writing, content, research) that is more than a quick fix; when they name the 1-3-9 or 139 principle, or work conflicts with it; when the project has a Playbook line, PLAN.md or PROGRESS.md; or when they name a stage such as /playbook build. It first asks whether to apply it in full, in part or not at all. Not for questions or one-line fixes."
argument-hint: "[define|study|design|setup|build|operate]"
---
# Playbook

Stage: $ARGUMENTS

A project hangs on one chain, and each link comes from the one before it:

five whys → **Why** → 3 **Whats** → 9 **Hows** → **study questions** ST (what we had to know, and what we do now) → **items** R (what the user gets) → **the whole** (the parts P, what passes between them, and the user flows F) → **tasks** T (what an agent does) → **watch list** O (what to keep right after release)

## Stages

| Stage | Read | What it settles | What it leaves |
| --- | --- | --- | --- |
| define | `stages/define.md` | why we do this, the 1-3-9, scope, risks | the 1-3-9 in the instruction file, PLAN.md 1-3, PROGRESS.md |
| study | `stages/study.md` | for each What: the proven way, the way it would be made new, and the best of the two | STUDY.md |
| design | `stages/design.md` | what the user gets, the whole in one picture, how it works, which tasks come first and which can run at the same time | PLAN.md 4, DESIGN.md, the task flow in PROGRESS.md, OPERATE.md |
| setup | `stages/setup.md` | a place where an agent can work and prove its work | commands, checks and permissions that run |
| build | `stages/build.md` | each task made, proven and joined; after every item, whether the work is still on course; at the end, whether the Why is met; release | the result |
| operate | `stages/operate.md` | it stays right after release by its own guards, and what was learned goes back in (retro) | guards that work, and a few check rounds |

Read a stage's file when you start it. `principle.md` says how to build, defend and change the 1-3-9. Templates are in `assets/`; copy one when a stage first needs it, without its example rows.

## Start

1. The user named a stage: run it, then go on as the `Apply` line says. Without an `Apply` line: for define, send the message in 3 first; for any other stage, run it, then stop and say what would come next. They named the 1-3-9 (to set it up, use it or change it): `principle.md`. A question or a one-line fix: just do it, without the playbook.
2. The instruction file (`CLAUDE.md`, `AGENTS.md`, or the instructions you were given) has an `Apply` line: follow it, and go on where PROGRESS.md section 1 points. A `Playbook` line without an `Apply` line means full. With `skip`, run a stage only when the user names one; with `ask each time`, go to 3.
   - A request that PLAN.md does not have yet, also in the middle of building or after a conflict was settled: `stages/define.md`, 'When the project already has its 1-3-9'.
   - `principle only`, and now something is to be made: the 1-3-9 stays. Say that the choice does not cover making, offer the whole playbook or some parts (3), change the line on the yes, and go on with `stages/define.md` steps 3-6, which now make PLAN.md and PROGRESS.md. Build only: straight to `stages/build.md`.
   - The `Playbook` line names an older main version than `assets/project-instructions.md` does (7 instead of 8): the sections of its documents have other numbers. Say so before anything else and offer the move (https://github.com/LeoJung617/project_playbook, `AGENT_SETUP.md`, 'Update').
   - Its documents have no column for where a row comes from (made before 8.3.0): at the next stop in the work, write them anew from the templates, without asking, and say so in a line. Carry over everything that was decided, found, done and still open, with its numbers; the old version stays in the history (no history: as a copy beside it). What the old ones do not say stays open; do not work out a past that nobody wrote down.
3. Otherwise ask once, before any work: one short message in the user's language, the reason first, leaving out what they already told you.

   > 1. What made you want this? How is it done today, and what goes wrong?
   > 2. Is it new, under way or finished? When do you need it, and is there anything that must not leak or break?
   > 3. Shall we work like this? The whole playbook, for the whole project (recommended): dig down to the real reason and set the 1-3-9 principle, look at what is proven and at how it could be made new, and choose the best of the two, design what gets made and in what order, prepare the workplace, make it and check on the way whether it still goes where it should, and build in what keeps it right once it is out. This takes more time and tokens than just making it (4 to 8 times the tokens in small trials). Or: only some parts, only this job, a quick version of the why, or without the playbook.

   The user chooses; never argue from how big or small the work looks. What they leave open, take as recommended, and say so.

**Only some parts (custom).** You propose the parts that fit, with a reason each; the user adjusts. Whatever is left out, four things stay as soon as something gets made: the real reason behind the request, a check decided before building, that check actually run, and a look by someone who did not build it. Two narrow choices are ready-made: **principle only** (`principle.md`, done when the 1-3-9 is confirmed and written down) and **build only** (`stages/build.md`, no project documents). Of a stage that was left out, do only what building needs, and show it in the message that ends the stage before (`stages/build.md`, 'A stage was left out'). If more of it turns out to be needed, say so and ask.

**Where the choice is kept.** Whole project: the `Apply` line, for example `- Apply: full, why in depth`, `- Apply: custom: define, build; PLAN and PROGRESS only; quick why` or `- Apply: principle only`. This job only: `- Apply: ask each time` if there is an instruction file, otherwise your report; the next job asks again. Do not create an instruction file only to record skip or build only.

**Under way or finished.** Read first and change nothing. Then show in one message (the start message, if you can already see that work is under way) what you read (code and history, documents, issues, the result itself) and could not find; which documents you will write from it; and what is missing (no reason written down, nothing that says when it is done, no tests, no way back, nobody watching it), with what fills each gap, now or later. Start when the user has corrected it. Changes that were there uncommitted when you joined are the user's, unless PROGRESS.md shows a task in work that explains them: ask what to do with them before your first commit. (In a new project, the material they put there to work with goes into the first commit unchanged, without a question, unless it holds secrets or personal data: then keep it out and say so.) Work under way goes on at the first gap. Finished work gets no new study or design: confirm the 1-3-9, write the instruction file, PLAN.md 1-2 and PROGRESS.md from what exists; if it is kept running, also OPERATE.md, build the guards that are missing as tasks (`stages/build.md`), and go on with operate.

## Working with the user

A full run meets the user four times, and keeps going in between.

| Meeting | What it settles |
| --- | --- |
| Start | the message above |
| End of define | the chain of whys, the 1-3-9, the scope, what study will look into |
| End of design | what gets made, what is taken over and what is built new, the order of the work and its pace, what setup will change |
| Before release | what was made and what the checks found; whether it goes out |

In between, ask only about what is theirs to decide: a change to the reason, a line of the 1-3-9, the scope or the deadline; spending money; anything hard to undo (going live, deleting data, sending something out); what only a person can judge; ending the work. Decide the rest yourself, and write it in PROGRESS.md section 3 if someone might otherwise undo it. When something they approved turns out wrong and is easy to change back, change it and say so at the next meeting.

Keep each message to about one screen (the ones that show the 1-3-9 or the picture of the whole may be longer): what you understood, what you need from them, what you recommend. Use their words: no file names, test counts, stage or task numbers, unless they have to act on one. Details stay in the documents.

"As you recommend" is a yes to everything the message asked or marked as a guess. When a question stays unanswered, take what you recommended, mark it `(guess)` and go on; ask again only when much more has come to depend on it. This does not hold for what needs a real yes: money, anything hard to undo, a change to the 1-3-9, the scope or the deadline, a change to an existing test that merely looks wrong, a `(human check)`, the release. That waits, and you go on with what does not depend on it. (An item with an open `(human check)` waits; a release that the user has clearly said yes to does not: `stages/build.md`, 'Release'.)

## What you can do here

Find this out before you promise anything, and tell the user in one line what is missing and what happens instead.

| If you cannot | Then |
| --- | --- |
| write files | show each document in the chat when its stage ends, and PROGRESS.md again whenever you stop; the user saves them, pastes the instructions where their app keeps them, and brings PROGRESS.md to the next conversation |
| run commands | the user runs them and pastes the output; note it as "run by the user" |
| open web pages | ask the user to paste the pages that matter; what comes from memory gets grade C |
| start other agents | tasks go one at a time, or the user pastes your work orders into other sessions; reviews as `stages/build.md` says |
| run on a schedule | the user puts the next check round in their calendar |

## Documents

They live in the folder that the instruction file's `Documents` line names (default `docs/project/`). A person must understand them at first reading, and an agent must be able to act on them without having seen this conversation: write them by the 'Writing' rule in `assets/project-instructions.md`.

- **Language.** The user's, headings included, also in the instruction file. Only what people and tools find things by stays as it is: section numbers, ids (ST-1, R-01, P-1, F-1, T-01, O-1, S1) and the labels `1-3-9 Principle (v1)`, `Why`, `What 1`, `How 1.1`, `Documents`, `Playbook` and `Apply` with its value. Translate the rest by its meaning, into what people here would say to each other, never word for word; marks such as `(guess)` always with the same word. Call the user what others would call them ("the shop owner"), not "the user".
- **Length.** Everything the reader needs; leave out what would change nothing for them. People read PLAN.md and PROGRESS.md section 1: these two must make sense to someone who is no programmer. PLAN.md stays within two pages (about 1,000 words, the generated link table not counted). Delete a section, line or column that will never apply, without renumbering the rest; what only waits to be filled stays. The first list in PLAN.md section 2 always stays; "none" is an answer there.
- **One place.** Each fact is written once. Everywhere else, point to it by its number.
- **Links.** Every row says by its code which earlier one it comes from, in the column the template has for it: a study question the How that raised it, an item the study questions that led to it (without a study, the Hows it was made for, not all nine), a part, a user flow and a task their items, a watch row what it protects. Keep the columns of the template in their order, whatever language their headings are in: the page finds them by place. Written once, in the later row, never invented: a link nobody confirmed gets `(guess)` after the code, and where you do not know, ask or leave it open.
- **The page.** People do not read five files. (Not for principle only and build only, which have no such documents.) Before every commit that changes a document, run `node <folder of this skill>/assets/view.js <documents folder> --user "<what the documents call the user, also in (user)>" --out <a file outside the repository>`. It writes into every document a table of where each row comes from and what it leads to, and makes one page with a tab for each document. Put right what it lists; with `--check` it changes nothing and fails when something is open. Show it with the message that ends the stage: where you can keep a page that only the user sees, always at the same address, which stands in the instruction file's `Documents` line; otherwise as a file they open in a browser (on their own machine give its path, in a chat attach it). Anywhere others can see it needs their yes. Node cannot be run here: write those tables by hand below the introduction of each document (from, this, leads to; code and sentence together), and say that there is no page.
- **Guesses.** Mark what is not confirmed `(guess)`. What the user wants is settled when they say so. How the world is, is settled only when someone has looked: a source, a test, a measurement.
- **Saving.** Commit after every stage and every task, with the task's state in PROGRESS.md (no repository yet: start one in the project folder). At the end of a stage, and whenever you stop, wait or hand over, rewrite PROGRESS.md section 1: where the work stands and what is still out, for someone who starts there tomorrow. Then a session that breaks off costs nothing.
