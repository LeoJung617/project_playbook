# Build: make each task, prove it, join it

**Starts from:** the 1-3-9 in the instruction file, commands and permissions, PLAN.md 1-4, DESIGN.md 1-3, PROGRESS.md 1-2, OPERATE.md 1-3.
**Leaves:** the released result, PROGRESS.md 3-6, OPERATE.md 4.

Follows the flow in PROGRESS.md section 2 to its last task, at the pace the user chose.

**Build only** (no project documents). Write a short note and get it confirmed in one go: what, and the real reason behind it (ask if you cannot tell); how it will show that it is done; how you would make it new (think this through before you look), how others solve it, and which you take; where and how it changes in one to three lines (for writing, an outline). Run the full check once, to know what already fails. Then do 'One task' from step 2, where the confirmed note stands for PLAN.md, DESIGN.md and *Touches* and the whole job counts as one item, then 'Review', and commit. The note, the proof and the review go into the pull request or commit message; without a repository, into your report. If secrets or dependencies are touched, also check S1 and S2 of `assets/PROGRESS.md`.

**A stage was left out** (custom). Do the part of it that building needs, and show it in the message that ends the stage before. No study: for the choice that matters most, first write how you would make it new, then look at what already works, and put both, with the source, next to the decision (PROGRESS.md section 3). No design: the items (PLAN.md section 4) and their tasks (PROGRESS.md section 2), by `stages/design.md`, parts 1, 4 and 5. No setup: `stages/setup.md` step 1. No instruction file: `stages/define.md`, 'The instruction file'.

**Other skills.** If one for test-first work, verification or code review is installed, it says how to do steps 2-4 and the review. The documents stay as this playbook has them.

## One task

A fresh start is best: an agent that gets only its work order, or a new session. A chain of small tasks can stay in one conversation; hand over before it gets long.

1. **Look around.** Read PROGRESS.md sections 1 and 4, the task's row, and its item in PLAN.md section 4 and DESIGN.md. When the last commit says that its checks passed and nothing has changed since, go on from there; otherwise run the full check. If something already fails, write that down and settle it before you build on top. Half-done work of an earlier session that nobody committed: prove it as if it were yours (step 4), or start the task again. If it could be the user's, ask first.
2. **Check first.** Turn *Done when* into a check and see it fail for the right reason; a test written afterwards fits the code, not the goal. Where something exists that the work did not produce itself (a statement, recorded real requests, the old version; for a text, the official page behind each fact and command), compare with that, on input as it really comes: a check is worth what it compares with. For writing, the rest of the check is *Done when* as yes/no questions, completed before the text is written. For a throwaway try, one line on how you will tell is enough. A test that was there before changes only when PLAN.md or DESIGN.md now asks for something else, and the commit says so; never change those two just so that a test may change. If it merely looks wrong, stop and ask; until the answer comes, the task is stuck, the test stays as it is, and what you report names it as the known failure.
3. **Make it.** Besides the project documents, change only what *Touches* names. What else needs changing becomes a note or a task of its own. If the behavior in DESIGN.md turns out wrong, correct it there first.
4. **Prove it.** Run the task's check and the checks of whatever else the change can reach, once. The full check comes when this task completes an item, not after every task. Where a mistake could cost money, lose data or expose private data, or nobody knows yet why something fails, check as much as it takes, the full check after every task included. What has passed is not run again until something changes; an edit to the project documents alone does not count. Then use the result once as it will be used, and try to break it (`assets/reviewer.md`, 'An item'): agents stop when their own checks pass, and the next task builds on what those missed. While fixing, run only what failed. When the same fix has failed twice, stop, write down what you tried and look for the cause.
5. **Save it.** One commit, right after the checks have passed on exactly this state of the work, together with the task's state (PROGRESS.md section 2), with the commands you ran and what they printed in the message. Add a lesson if the next task could fall into the same hole.

New work that turns up on the way gets a row and a place in the flow (PROGRESS.md section 2) before anyone starts it; if it changes what the user gets, it is an item, and theirs to decide. Tell the user at once when the sign of a risk (PLAN.md section 3) shows and the task cannot remove it, or when a date will not hold, and propose what to do.

## A group at the same time

When the pace is together and the flow has a bracket. One agent leads: it gives out the work, joins it, and is the only one who edits the project documents.

1. Set the tasks to "in work" in PROGRESS.md and commit everything, so that all copies start from the same point.
2. Write a work order for each worker, with one task or a few small ones. The worker sees nothing else, so it must stand alone.

   ```
   Task T-03: <result> (item R-02 <name>, for What 1). How you make it is up to you.
   Work in: your own copy, branch <name> from commit <id>
   Read first: <instruction file>; DESIGN.md section 2 and R-02; <files>
   Change only: <Touches>. If something else needs a change, leave it and report it.
   Done when: <command, or what can be seen>. First turn this into a check and see it fail, then build. Run it and the checks of what you changed <only where a mistake is costly: and the full check; otherwise it runs when the work is joined>, use the result once and try to break it (empty, wrong, very large, repeated input, stopped halfway), and paste what came out, the failing run too. What fails outside your area, report; do not fix it.
   Stop and report if: the check cannot run, you need something outside your area, or the same fix failed twice.
   Send back in about 15 lines: the result, the files changed, what the check printed, what surprised you.
   Commit your work. Do not edit the project documents.
   ```

3. Start them together, each in its own copy, no more than the agreed number at once. If you cannot start agents, give the user the work orders to paste into other sessions, and let the first one also see whether the permission rules hold there (`stages/setup.md`, 5).
4. Read each report: does it prove *Done when*, and did the work stay inside its area? If not, send it back once with a better order; after a second failure, do it yourself or ask. What fails outside its area is yours, in the joining task.
5. Do the joining task: bring in one copy at a time and run the full check after each. Where parts, or the tests that came with them, contradict each other, DESIGN.md decides. Then remove the copies and update the states in PROGRESS.md.

## Review: every item, by someone who did not build it

When all tasks of an item are done; if each review costs a new session, several finished items can share one. When the pace is together, go on meanwhile with the tasks that do not need this item. Take the first of these that you can, and write down which it was.

1. **Independent**: an agent or a new session that has not seen the work. Give it `assets/reviewer.md` and only these: the items' rows in PLAN.md section 4, their part of DESIGN.md, S1-S6 (PROGRESS.md section 6), OPERATE.md section 2 if there is one, the changed files or the text, and the commands to run; a copy of its own, when something else runs at the same time. In Claude Code with this plugin, that is the `reviewer` agent. If you cannot start one, put all of this into one file or message and offer it once, briefly: they can paste it into a new chat and bring back the answer, or leave it, and what happens then. If they say they will bring it, only this item waits; otherwise do not wait, and go on with 2.
2. **Own second look**, noted as "not independent": read only *Done when* and the changes, as if for the first time, and list what is missing. Then ask the user to look, and say at what. If no independent answer is back by the release, the release message says that nobody but the builder has checked it.

A finding is a claim, not an order: before you change anything, see it happen, or hold it against its source, *Done when* or DESIGN.md. The builder likes its own work, so a finding is set aside only on proof that it is wrong, and that proof goes into the item's row; one that you can neither confirm nor disprove goes to the user with the release message; if it could hurt someone or lose money or data, at once, and the release waits for their answer. Fix what is confirmed as wrong or unsafe, starting with a check that shows it where a command can. What works as designed but could still do harm goes to the user; matters of taste are left alone. A fix that a check proves is done; when all fixes are in, run the full check once. When the fixes changed more than a check can prove, have what changed looked at once more (of a text that fits on a few pages, the whole), and only once. Fix what that look still finds, and say in the release message what nobody has looked at since. Then complete the item's row in PROGRESS.md section 5. An item marked `(human check)` is done only when the person has looked and answered exactly that; ask in one line.

## On course: after every item

Three moments: when all tasks of an item are done and their checks pass (do not wait for its review), when a group has been joined, and halfway through an item with more than about five tasks. The one who leads puts what exists now next to PLAN.md section 1 and answers four questions:

- Does it still lead to the Why, by the way each What was to be seen? Use what exists so far as the person it is for would.
- Did we learn something that knocks out a guess the work stands on, or that makes a later item unnecessary?
- Is effort going into something that serves no What?
- Does the sign of a risk show (PLAN.md section 3), or is there a new one?

On course: note it in the item's row in PROGRESS.md section 5 (add the row now, and the column if an older table has none; the review fills in the rest) and go on, without a message. Off course: put it right before anything is built on top. How the work is done, you change yourself, and a missing guard you add as a task; the reason, a What, a How, the scope or the deadline, only the user. A finding that knocks out what the Why or a What stands on does not wait for one of these moments: stop what builds on it and go to the user at once (`principle.md`, 'Change a line').

## The end of a milestone or the project

The last task in the flow.

1. **The purpose.** That every item is done does not prove that the Why is met. Someone who did not build it (found as in 'Review') gets `assets/reviewer.md`, the real result, and the Why and the three Whats with how each was to be seen (PLAN.md section 1), uses the result first, and then judges: met, not met, or only real use can show. This can happen at the same time as the last item review and, with extra care, the security review (PROGRESS.md section 6), but not by the same agent: whoever has read the design no longer sees the result as its user does. If there is no other agent, the user is that someone: ask them to use the result once before they say yes to the release, and to tell you what they came away with; your own judgement is noted as "not independent". One row each in PROGRESS.md section 5. Not met because of a fault: fix it. Not met although all works as designed: the work is not done; tell the user and propose a new item, or going back to define. Only real use can show: agree with the user what to look at and by when (if there is an OPERATE.md, as a row in its section 2); release does not wait for it.
2. **Safety.** When the last fix is in, run the full check, unless it has already passed on exactly this state. Complete S1-S6 in PROGRESS.md section 6, each with proof. A "no" that can hurt someone stops the release; any other "no" goes into the release message. For S5, take the result back once, where that is safe: a copy, a draft, a test place.
3. **Rehearsal** (kept running). Do one check round exactly as OPERATE.md says, as far as it can be done before anyone uses it. On a copy of the current state, changes not yet committed included, trip every guard of section 2 on purpose, make one of the changes it asks for (a new product in the list, a new limit) and, if there are backups, restore one. What has never been tried does not count as existing. Log it, with what could not be tried yet.
4. **Release.** Show the user in one message how to use what was made, what the checks found that matters to them, how it reaches the people who use it and how it is taken back, and what you would change in how the work is done (`stages/operate.md`, 'Learn'), if anything. After their yes, do what PLAN.md section 4 says under the items; then look at what it names. A `(human check)` that is still open does not stop a release that the user has clearly said yes to: say in the message what is open and how to look at it, leave it open in section 5, and give it a day in PROGRESS.md section 1 (kept running: in OPERATE.md section 2). Without a yes, write in PROGRESS.md section 1 that this waits for the user, and stop there.
5. Go on with `stages/operate.md`. If that was left out, the project ends here: hand over the result, and say in PROGRESS.md section 1 that it is finished.

## Before you finish

- The check was written first and seen to fail; an older test changed only because PLAN.md or DESIGN.md now asks for something else, or the user said so.
- The checks of what the task changed were run, and the full check at the end of the item (after every task where a mistake is costly); the result was used once, also in ways that could break it, and the commit says what came out.
- Besides the project documents, only what *Touches* names was changed.
- Every item was reviewed by someone who did not build it, or is marked "not independent" and waits for the user. Each finding was confirmed before it was fixed, and what was not fixed has its reason written down.
- After every item it was checked whether the work still leads to the Why, and what was off course was put right before going on.
- The task's state is in the same commit, and PROGRESS.md section 1 is enough for someone who starts there; the link tables and the page show this state (`SKILL.md`, 'The page').
- After a group: every copy was joined, and the full check passed on the whole.

## At a milestone or project end

- Each What and the Why were judged on the real result by someone who did not build it, or are marked "not independent" and the user was asked to use it first; one row each.
- S1-S6 are answered with proof, and taking the result back was tried once where it is safe.
- If it is kept running, every guard was tripped once on purpose, and one check round was rehearsed as OPERATE.md says and logged.
- The user said yes to the release. What PLAN.md names to look at first was looked at, or the user knows what to look at and when.
