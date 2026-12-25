# <project name>: <what it is and for whom, in one sentence>

## 1-3-9 Principle (v1)
Why: <one sentence>

What 1: <what>
- How 1.1: <how>
- How 1.2: <how>
- How 1.3: <how>

What 2: <what>
- How 2.1: <how>
- How 2.2: <how>
- How 2.3: <how>

What 3: <what>
- How 3.1: <how>
- How 3.2: <how>
- How 3.3: <how>

Rule: Check all work against this; say nothing when it fits. When work breaks a How, gives up a What or serves none, stop: quote the line, offer to keep it (change the work), swap it, or make a one-time exception, and recommend one by whether the line's reason still holds. Change this block only on the user's yes (how: `principle.md` in the playbook skill).

## Project
- Documents: docs/project/ (PLAN: why, scope, items R · STUDY: what was found · DESIGN: how it works · PROGRESS: tasks T, where the work stands · OPERATE: check rounds). The original is here; copies: <where, refreshed when; or delete>. Start every session with PROGRESS.md sections 1 and 4.
- Playbook: 8.0.0 (the edition in use)
- Apply: full (or custom: <parts kept>; or skip), for the whole project

## Commands
- Run: <command> · like a user: <command or steps>
- Full check: <command> (tests, types, lint, security check; the same as CI)
- Single test: <command>
- Security check: <command>
- Completion check: <only for a result without code, instead of the lines above: the list of yes/no questions, and who goes through it>

## Only written here
- <what the files do not show: decisions, old patterns not to copy, traps>

## Working rules
- **Writing.** For people and agents alike, in the user's language: the main thing first, everyday words, short sentences, a special word explained once. The same thing always has the same name, written next to its number (R-02 shop import). Exact paths, commands, numbers and dates. Only what the reader will use.
- **Proof.** Before saying that something is done, run the check and report the command with its result. Say what could not be run, and mark what is only a guess.
- **Tests.** Never change, delete or skip a test to make it pass. If one that was there before looks wrong, stop and ask.
- **Scope.** Do the task and nothing more; suggest the rest. Small commits. Before adding a dependency, make sure that it really exists and is looked after.
- **Hard to undo.** Ask before going live, deleting data, sending something out or paying. Never print secrets.
- **Documents.** Update them in the same commit as the work. Design and tasks live only there; when another skill or tool wants its own file for them, put the content here instead.
- **Other systems** (storage rules, a memory or record tool, if connected). Follow them where they add something: a place, a field, a stricter safety rule. If they would change the stages, the documents or what counts as done, ask.
