# <project name>: <what it is and for whom, in one sentence>

## 1-3-9 Principle (v1): what must not get lost while the work changes
Why: <one or two full sentences, as you would say it to a colleague: what goes wrong today, and what has to change>

What 1: <a full sentence: what is true once this is reached>
- How 1.1: <one or two full sentences: what to do, and why if that is not obvious>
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

Rule: Check all work against this; say nothing when it fits. When work breaks a How, gives up a What or puts real effort into something that serves none, stop: quote the line, offer to keep it (change the work), swap it, or make a one-time exception, and recommend one by whether the line's reason still holds. Change this block only on the user's yes (how: `principle.md` in the playbook skill).

## Project
- Documents: docs/project/ (PLAN: why, scope, items R · STUDY: what was found · DESIGN: how it works · PROGRESS: tasks T, where the work stands · OPERATE: what keeps it right after release). The original is here; copies: <where, refreshed when; or delete>. Page for people: <its address, or how the user gets the file>. Start every session with PROGRESS.md section 1, and 4 (lessons) once there are any; not with a work order or for a review.
- Playbook: 8.3.0 (the edition of the project playbook in use)
- Apply: full, why in depth (how much of it this project uses; or `custom: <parts kept>`, `principle only`, `ask each time`, `skip`)

## Commands
- Run: <command> · like a user: <command or steps>
- Full check: <command> (tests, types, lint, security check; the same as CI)
- Single test: <command>
- Security check: <command>
- Completion check: <for what no command can settle, above all in a text: *Done when* in PLAN.md section 4 as yes/no questions, gone through by someone who has not seen the conversation>

## Only written here
- <what the files do not show: decisions, old patterns not to copy, traps, which connection or skill to use for what>

## Working rules
- **Writing.** For people and agents alike, in the user's language. The main thing first; full sentences in everyday words, the way you would explain it to a colleague, not strings of nouns; a special word explained once. Enough that nobody has to ask back, and nothing more. One thing always has one name, and a number never stands without it (R-02 <its name>). Exact paths, commands, numbers and dates.
- **Proof.** Before saying that something is done, run the checks of what changed, and the full check once when an item or a request is finished or copies were joined; more only where a mistake is costly or the cause of a fault is unknown. Report the command with its result. Say what could not be run, and mark what is only a guess.
- **Tests.** Never change, delete or skip a test to make it pass. A test changes only when PLAN.md or DESIGN.md now asks for something else; if one merely looks wrong, stop and ask.
- **Scope.** Do the task and nothing more; suggest the rest. Small commits. Before adding a dependency, make sure that it really exists and is looked after.
- **Hard to undo.** Ask before going live, deleting data, sending something out or paying. Never print secrets.
- **Documents.** Update them in the same commit as the work (with a work order: report what has to change instead). Design and tasks live only there; when another skill or tool wants its own file for them, put the content here instead.
- **Other systems** (storage rules, a memory or record tool, if connected). Follow them where they add something: a place, a field, a stricter safety rule. If they would change the stages, the documents or what counts as done, ask.
