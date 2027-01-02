---
id: <26 letters and digits, made once (a ULID; without a tool: date-time plus random capitals and digits). Never change it when moving or copying>
title: <project name> PROGRESS
---
# <project name>: progress

> Where the work stands. Every session starts here.

## 1. Now (<date>)
- **How far:** <2 of 5 items checked; 7 of 12 tasks done; now in work: T-08 <name>>
- **What works now:**
  - <in words, for someone who only wants to know how far it is and whether it still goes where it should>
- **What does not work yet:**
  - <what they would expect and not find; the task that brings it>
- **What comes next:**
- **For the user to do or decide:**
  - <one line each: the question or the thing to do, why, what you recommend, by when; or "nothing">
- **For the next session:** <what is still out and where its answer will be, what to do first, traps>

(about fifteen lines in all, rewritten each time, not added to)

## 2. Tasks
**Flow:** T-01 <name> → (T-02 <name> · T-03 <name>) → T-04 join → T-05 finish: reviews, purpose, safety, rehearsal, release
**Pace:** one at a time / together, up to <N> (the user's choice, can change at any time)

| Task | For | Needs | Touches | Done when | State |
| --- | --- | --- | --- | --- | --- |
| T-01 <result> | R-01 | nothing (or: <T-00: what it takes from it>) | <files, folders, outside things> | <command, or what can be seen> | ready |
| T-05 finish | all | all tasks | the documents, what the reviews find | sections 5 and 6 are complete, the user said yes to the release | waiting |

`→` the left side has to be finished first · `( )` can run at the same time · `(user)` only the user can do it
State: waiting (for what) / ready / in work (who) / done (its check passed) / stuck (why). An item counts as done only when section 5 says so.

## 3. Decisions
Only what someone would otherwise undo or ask again, and what no other document says. Every change to the 1-3-9, the scope or a date belongs here.

| Date | Decided | Instead of | Why | By |
| --- | --- | --- | --- | --- |

## 4. Lessons
- <date> <what happened> → <what to do next time>

## 5. Checked
| What | Result | Still on course for the Why? | Proof | Looked at by | Date |
| --- | --- | --- | --- | --- | --- |
| R-01 | met / not met / only use can show: look at <what> by <date> | yes / <what was off, what was changed> | <command and what it printed, or a link; what was fixed since, and whether anyone looked at that; which findings were not fixed, and why> | independent / not independent / the user | |
| What 1 (one row for each What) | | - | | | |
| Why | | - | | | |

## 6. Safety check
Complete before every release, with proof. What is known earlier, such as which agent could reach what, is written down when it happens. "Does not apply" needs a reason.

| No. | Is it true? | Answer | Proof |
| --- | --- | --- | --- |
| S1 | No secrets or personal data in the files, the result or the logs | | |
| S2 | Every new dependency, tool and connection really exists, is looked after and has no known hole | | |
| S3 | What comes from outside (users, files, the web, other agents) is checked before it is used, and the server decides who may do what | | |
| S4 | No agent had private data, content from outside and a way to send things out all at once (what needs the web was looked up by one without the private data); permissions are only what the work needs | | |
| S5 | There is a way back, and it was tried once where that is safe | | |
| S6 | The laws and terms in PLAN.md section 2 were read again in the current official text | | |

- Writing and other results without code: S1 by reading; for S3, the right people can see it, and nobody's text, photo or real name is used without permission.
- Extra care (PLAN.md section 2): also go through the OWASP Top 10:2025, and get one security review from someone who has not seen the work.
