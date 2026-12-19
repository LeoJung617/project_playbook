# Build and verify (for each item; verification and delivery at the end)

If there are no project documents, or the user says it is a small job, work the small-job way: turn the request into a one-line completion check, confirm it, and do only steps 3-5. If secrets or dependencies are touched, check just two things: S1 no secrets or personal data in the repository, deliverables or logs; S2 new dependencies, tools and connections actually exist, are maintained and have no known vulnerabilities. When done, commit; since there is no PROGRESS.md, record the completion check and the result (commands run and their output) in the PR description or commit message.

If the deliverable is not code (writing, content, research), instead of 3-5: confirm the completion criteria as a checklist → write a draft → a reviewer who has not seen the conversation reviews it against the checklist → get a human check. Record the review in the evidence column of the verification table in PROGRESS.md as a summary of the findings with the date. Do not edit text a human wrote; propose changes separately. Read 'the same commit' in step 6 as 'when that task is finished'.

1. Start each item in a new session (or hand it to a subagent) that has none of the previous item's conversation. First read 'Current status' and 'Lessons' in PROGRESS.md, then run the full check once: if it already fails, record that and ask before building on it. Then read this R-number and its tasks (T) in PROGRESS.md, its feature design in DESIGN.md (if there is one), and its completion criteria in PLAN.md section 4. Set the status to 'in progress'.
2. If several files are touched, first show a short code-level approach. If you must depart from the feature design, update DESIGN.md first and record the date, what and R-number in '3. Changes'.
3. Turn the completion criteria into failing tests first and confirm they fail for the expected reason (a failure from a command error does not count). Do not fit tests to the implementation. If an existing test looks wrong, stop and ask. For a throwaway prototype, decide a one-line way to check instead of tests.
4. Implement. While fixing, re-run only the failing tests; at the end run the full check. For each failure, tell whether it is a pre-existing problem, flakiness or your change.
5. Hand it to a review that has not seen the implementation conversation. For gaps against the feature design (or, without DESIGN.md, against the completion criteria), a reviewer that reviews against the design (in Claude Code the `reviewer` agent: included in the plugin, or `.claude/agents/reviewer.md` when set up without installing); for bugs, a review tool or a new session. Fix only correctness and security findings. If no new session or reviewer can be started, write in PROGRESS.md that it was not reviewed and ask for a human review.
6. In the same commit as the code, update PROGRESS.md: tick finished tasks, status, progress, PR. Rewrite 'Current status' as a handoff for the next session: what is done, what is next, what to watch out for. If you hit a pitfall the next item could hit too, add one line to 'Lessons'. If the list or target dates grow or change, update PLAN.md section 4 and write the 'added/changed' date.
7. Verify: when all tasks of the item are done, write the R-number, result (matches / differs), evidence (test or PR link) and date in the 'Verification' table of PROGRESS.md and set the status to 'done'. Do not mark 'human check' items done; ask in one line for what needs checking. At a milestone or project end, check each expectation sentence of PLAN.md section 1 against the real deliverable and judge the 'Security check' table in PROGRESS.md. If PLAN.md section 0 operations is 'ongoing', before delivery run each O-number check once for real (DESIGN.md section 4; for a non-code deliverable, the O-number table in PROGRESS.md) and record it in 'Operations check' (rehearsal): actually look at the signal (if the mechanism does not exist yet, look by hand and say so), try the update procedure once on a copy (changing live data needs human approval), and if there are backups, restore once. If the rehearsal changed the deliverable, judge that item's completion criteria again.
8. Delivery (milestone or project end): merge or publish after human approval. If approval cannot be obtained, leave it as 'waiting for human approval' and stop. Write the deliverable link and date in 'Done' in PROGRESS.md, and put the PLAN.md section 0 deadline and the actual completion date side by side. If ongoing, write the owner and the first check date in 'Next check' of 'Operations check' and put it in a calendar or scheduled run (if you cannot, ask the human in one line with the date and what to do).
9. If an operations check finds an update is needed, do it as a small job. If the update touches the purpose or root needs, open a new milestone from `/playbook define`.

If other skills for test-first, verification before completion or code review are installed, steps 3-5 follow those skills. This stage is responsible only for 1 and 6-9 (the link to the project documents).

If a change touches the purpose, root needs, what will not be done, or the deadline, do not proceed; ask.

## Common excuses

- "I'll add the tests once the code works." → Tests written afterwards fit the code, not the completion criteria. Write the failing test first.
- "It's a small change; no review needed." → Small changes are where unseen gaps hide, and a review costs minutes.
- "The checks passed; no need to keep the output." → Without the command and its output no one can confirm it. Keep them as evidence.

## Before you finish

- Started in a new session: 'Current status' and 'Lessons' in PROGRESS.md were read and the full check was run first. This R and its tasks in PROGRESS.md, the feature design in DESIGN.md (if any) and the completion criteria in PLAN.md section 4 were read. When several files are touched, the code-level approach was shown first.
- The completion criteria became failing tests first. Tests were not fitted to the implementation. Existing tests were not changed without a human check.
- Checks were actually run, and the commands run and their output are kept as evidence. While fixing, only the failing tests were re-run.
- It ended with a review that has not seen the implementation conversation: a reviewer against the design for gaps, a review tool or new session for bugs. Style findings were not fixed.
- In the same commit as the code: PROGRESS.md (task ticks, status, progress, PR), DESIGN.md '3. Changes' if the design changed, PLAN.md section 4 if the list or target dates changed. 'Current status' is a handoff (done, next, watch out for), and a pitfall the next item could hit is one line in 'Lessons'. The next item starts in a new session.
- For long unattended runs, an end condition and a cost limit were set first.
- When the item is done, the PROGRESS.md verification table has the R-number, result (matches / differs), evidence (test or PR link) and date.

## At a milestone or project end

- The real app was started (E2E or by hand) and each expectation sentence in PLAN.md section 1 was checked.
- Security check: S1-S6 in the PROGRESS.md "Security check" table (secrets, dependencies, external input and authorization, agent permission combinations, rollback, current text of relevant laws) were judged with evidence. The criteria live only in that table. If the PLAN.md section 0 security level is "high", the "If high, add" items below the table were done too.
- Operations rehearsal: if ongoing, each O-number check in DESIGN.md section 4 (for a non-code deliverable, the O-number table in PROGRESS.md) was run once for real: the signal actually looked at (by hand if the mechanism does not exist yet), the update procedure tried once on a copy (changing live data needs human approval), a restore done once if there are backups. If the rehearsal changed the deliverable, the completion criteria were judged again. Results are in PROGRESS.md 'Operations check'. A check never run counts as not existing.
- 'Human check' items and remaining 'must' items were reviewed. What could not be met is recorded with the reason.
- If it ran unattended, five questions were checked: definition of done, self-check means, scope it may touch, stop mechanisms (turn and cost limits), where results go and who approves.
- CI passed, merged after human approval. Production deploys and migrations are decided by a human.
- 'Done' in PROGRESS.md has the deliverable link and date, and 'Current status' is updated.
- The PLAN.md section 0 deadline and the actual completion date are side by side for the retro.
- If ongoing, the operations cycle is on: the owner and first check date are in 'Next check' of PROGRESS.md 'Operations check', and that date is in the human's calendar or a scheduled run (if the agent cannot add it, the human was asked in one line with the date and what to do). Checks a human would repeat by hand were turned into automatic checks where possible.
- Operations cycle: every check cycle, look at each O-number's signal → unchanged: just the next check date / update needed: a small job with /playbook build (updates also go through the security check) / purpose or root needs changed: a new milestone from /playbook define → every check cycle, adjust the list and cycles with retro step 4.
