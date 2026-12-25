# Build: make each task, prove it, join it

Follows the flow in PROGRESS.md section 2 at the pace the user chose. At the end it checks the purpose, not only the items, and releases.

**Build only** (no project documents). Write a short note and get it confirmed in one go: what, and the real reason behind it (ask if you cannot tell); how it will show that it is done; the proven way you will use, or why none fits; where and how it changes in one to three lines (for writing, an outline). Then do 'One task' from step 2, 'Review', and commit. The note, the proof and the review go into the pull request or commit message; without a repository, into your report. If secrets or dependencies are touched, also check S1 and S2 of `assets/PROGRESS.md`.

**A stage was left out** (custom). Do the part of it that building needs, in one go with the user: no items yet, write PLAN.md section 4 and their tasks in PROGRESS.md section 2; no commands yet, `stages/setup.md` step 1; no instruction file, `stages/define.md`, 'The instruction file'.

**A long stretch without the user.** Agree beforehand what counts as finished, when to stop and ask, and a limit (turns, time or cost).

**Other skills.** If one for test-first work, verification or code review is installed, it says how to do steps 2-4 and the review. The documents stay as this playbook has them.

## One task

A fresh start is best: an agent that gets only its work order, or a new session. A chain of small tasks can stay in one conversation; hand over before it gets long.

1. **Look around.** Read PROGRESS.md sections 1 and 4, the task's row, and its item in PLAN.md section 4 and DESIGN.md. Run the full check. If it already fails, write that down and settle it before you build on top.
2. **Check first.** Turn *Done when* into a check and see it fail for the right reason; a test written afterwards fits the code, not the goal. For writing, the check is a list of yes/no questions. For a throwaway try, one line on how you will tell is enough. If a test that was there before looks wrong, stop and ask; one you wrote in this task you may correct against *Done when*.
3. **Make it.** Change only what *Touches* names. What else needs changing becomes a note or a task of its own. If the behavior in DESIGN.md turns out wrong, correct it there first and note it in PROGRESS.md section 3.
4. **Prove it.** Run the task's check, then the full check, and keep the command with what it printed. While fixing, run only what failed. When the same fix has failed twice, stop, write down what you tried and look for the cause.
5. **Write it down**, in the same commit as the work: the task's state; section 1, rewritten for someone who starts here tomorrow; a lesson, if the next task could fall into the same hole.

Tell the user at once when the sign of a risk (PLAN.md section 3) shows, or when a date will not hold, and propose what to do.

## A group at the same time

When the pace is together and the flow has a bracket. One agent leads: it gives out the work, joins it, and is the only one who edits the project documents.

1. Commit everything, so that all copies start from the same point.
2. Write a work order for each task. The worker sees nothing else, so it must stand alone.

   ```
   Task T-03: <result> (item R-02 <name>, for What 1)
   Work in: your own copy, branch <name> from commit <id>
   Read first: <instruction file>; DESIGN.md section 2 and R-02; <files>
   Change only: <Touches>. If something else needs a change, leave it and report it.
   Done when: <command, or what can be seen>. Run it and paste what it printed.
   Stop and report if: the check cannot run, you need something outside your area, or the same fix failed twice.
   Send back in about 15 lines: the result, the files changed, what the check printed, what surprised you.
   Commit your work. Do not edit the project documents.
   ```

3. Start them together, each in its own copy, no more than the agreed number at once. If you cannot start agents, give the user the work orders to paste into other sessions.
4. Read each report: does it prove *Done when*, and did the work stay inside its area? If not, send it back once with a better order. After a second failure, do it yourself or ask.
5. Do the joining task: bring in one copy at a time, run the full check after each, and settle clashes by DESIGN.md.
6. Update PROGRESS.md and go on with the flow.

## Review: every item, by someone who did not build it

When all tasks of an item are done. Take the first of these that you can, and write down which it was.

1. **Independent**: an agent or a new session that has not seen the work. Give it only the item's row in PLAN.md section 4, its part of DESIGN.md, the changed files or the text, and the commands to run. In Claude Code, the `reviewer` agent.
2. **Own second look**, noted as "not independent": read only *Done when* and the changes, as if for the first time, and list what is missing. Then ask the user to look, and say at what.

Fix what is wrong or unsafe; leave matters of taste. Then add the item's row to PROGRESS.md section 5. An item marked `(human check)` is done only when the person has looked; ask for it in one line.

## The end of a milestone or the project

1. **The purpose.** That every item is done does not prove that the Why is met. Someone who did not build it takes PLAN.md sections 1 and 2 and the real result, in use, and judges each What and then the Why: met, not met, or only real use can show. One row each in PROGRESS.md section 5. Not met: the work is not done; tell the user and propose a new item, or going back to define. Only real use can show: agree with the user what to look at and by when; release does not wait for it.
2. **Safety.** Answer S1-S6 in PROGRESS.md section 6, each with proof. For S5, take the result back once, where that is safe: a copy, a draft, a test place.
3. **Rehearsal** (kept running). Do one check round exactly as OPERATE.md says, with a trial change on a copy and, if there are backups, one restore. What has never been tried does not count as existing. Log it.
4. **Release.** After the user's yes, as the release lines in PLAN.md section 4 say; then look at what they name. Without a yes, write "waiting for the user" and stop there.
5. Go on with `stages/operate.md`.

## Before you finish

- The check was written first and seen to fail; no older test was changed without asking.
- The task's check and the full check were run, and the commands with what they printed are kept.
- Only what *Touches* names was changed.
- Every item was reviewed by someone who did not build it, or is marked "not independent" and waits for the user.
- PROGRESS.md is current in the same commit, and section 1 is enough for someone who starts there.
- After a group: every copy was joined, and the full check passed on the whole.

## At a milestone or project end

- Each What and the Why were judged on the real result by someone who did not build it, one row each.
- S1-S6 are answered with proof, and taking the result back was tried once where it is safe.
- If it is kept running, one check round was rehearsed as OPERATE.md says and logged.
- The user said yes to the release, and what the release lines name was looked at right after.
