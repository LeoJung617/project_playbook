# Operate: keep it right, learn from it, or end it

**Starts from:** the released result, PLAN.md 1, PROGRESS.md 3-6, OPERATE.md 1-5.
**Leaves:** better rules, checks and guards, OPERATE.md 4; for a new milestone, the user's request (back to define).

Starts when something has been released. What keeps it right are the guards that were built into it (OPERATE.md section 2), not someone who keeps watching. Check rounds are for the rest. Kept running: switch both on, then one round each time it is due. Used once: do 'Learn' once and close.

## Switch it on (right after the first release)

The guards were tripped on a copy in the rehearsal. Do not trip them again where the result now really runs. Only send one harmless test message for each guard that notifies someone, and check that it reached the right person; a guard that shows on the screen needs nothing. Then the rounds: a round that nobody starts does not exist. Fill in OPERATE.md: the owner, how a round starts by itself (section 1) and the first date of every row that has to be looked at (section 2). A scheduled run is best: give the scheduler the sentence written there, let it do one trial run, and check that it could read the project, that the permission rules hold there (`stages/setup.md`, 5), that its log row is there in a fresh copy, and that its report arrived. If saving needs a push, the user allows that push for the scheduled run. Where that is not possible, ask the user to put the date in their calendar. Then this work is finished until the next round: PROGRESS.md section 1 says so and points to OPERATE.md.

## One check round

OPERATE.md must be enough for this, for a person as well as for an agent that has never seen the project. If it was not, correct it in this round.

1. **The purpose first (O-1).** Is it still needed, and does it still do its job? Look at how it is really used, not at what someone would like. If the answer is no, stop the round and tell the user: a new milestone from `stages/define.md`, or ending it (below).
2. **Look at every row that is due.** Rows do not depend on each other, so they can be looked at at the same time.
3. **Act on what you find.**
   - *Fine*: nothing to do but the next date.
   - *Stale*: do what the row says. Correct or remove what no longer fits the purpose; do not add something around it. What section 1 allows, do; for the rest, propose and wait, with the next round as its next date. A change to the result is built like any other: `stages/build.md`, build only, or a new item in PLAN.md when it is more than a correction.
   - *Broken*: first the way back (section 3, how-to), then the cause.
4. **Learn**, briefly (below).
5. **Log and report.** One row in section 4, the next dates in section 2, saved where the next round finds them. Tell the owner in a few lines: all fine, or what was found, what was done, and what they need to decide. Report also when nothing changed, and when the round could not be done.

## Learn (retro)

At the end of a milestone or the project, and briefly in every round. Collect: what the user had to correct, lessons and decisions in PROGRESS.md, risks that happened, dates that did not hold, Whats that were not met, what the rounds found. Then change something, or leave it:

| What you see | What to do about it |
| --- | --- |
| The same mistake twice | ask first what the agent could not see (a log, a table, a decision), and connect it with the least access or write it down; if nothing was missing, one line in the instruction file |
| It must never happen | a permission rule or an automatic check |
| The same steps by hand twice | a how-to in OPERATE.md section 3; when it is frequent, a command or a scheduled run |
| Something went wrong that no guard caught, or a round found the same thing twice | a guard for it, so that nobody has to look again |
| A row that was fine many rounds in a row | look less often |
| A rule, row, section, hook or document nobody used, or a line that agents now follow without being told | delete it |

A single mishap needs no rule. Look also for lines in the instruction file that are out of date, contradict each other or point to missing files. Show the changes in one table, in the release message or in the report of the round, and make the ones the user confirms.

## End it

When the purpose is gone or something better does the job, propose it: who is told, what happens to the data, what is switched off (scheduled runs, keys, services), what cannot be undone. OPERATE.md section 5 has the details. The user decides. Afterwards PROGRESS.md section 1 says that it has ended, and why.

## Before you finish

- The purpose was looked at before anything else.
- Every row that was due has a result in the log and a next date.
- Nothing was changed beyond what OPERATE.md section 1 allows without a yes.
- What was learned changed a line, a check, a how-to or a row, or was left on purpose; what is no longer used was deleted.
- The next round starts by itself or is in someone's calendar; for work that is used once, the documents say that it is closed.
