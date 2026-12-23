---
id: <ULID, 26 characters, made at creation (without a tool: date-time plus random uppercase letters and digits, 26 characters). Never change it when moving or copying>
title: <project name> PROGRESS
---
# <project name> PROGRESS

> Split the item list (R) decided in PLAN, STUDY and DESIGN into tasks (T) with dates, and tick them as you work. Do not rewrite completion criteria; refer to the R-number. Write the content in the user's language.

## Current status
(handoff for the next session, four lines: what is done, what is next, what to watch out for; schedule: on track, or behind by how much and what changes; date last edited)

## Item progress
| R-number | Target date | Status | Progress | Delay | PR |
| --- | --- | --- | --- | --- | --- |
| R-01 | | waiting | 0/0 | | |

Status: waiting / in progress / verifying / done / on hold

## Tasks
### R-01
- [ ] T-01 <task> (<start>~<end>)

## Next / blocked
-

## Decisions
One row per decision that later work depends on (a choice between options, a change of plan). Not for what the documents already say.

| Date | Decision | Options not taken | Reason |
| --- | --- | --- | --- |

## Lessons
One line per pitfall found while building that the next item could hit too: date, R-number, what happened → what to do. Read at the start of each item; retro collects them.
-

## Verification
One row per R when it is done; at a milestone or project end, one row per root need N (is it solved?).

| R- or N-number | Result (matches / differs / pending: human check by date) | Evidence link (test, PR) | Review (independent / self-review / human) | Date |
| --- | --- | --- | --- | --- |

## Security check
Judge at a milestone or project end (before delivery), based on 'Must protect' and the security level in PLAN.md section 0. If not applicable, write "not applicable" and why in the result.

| # | Criterion (pass/fail) | Result | Evidence link | Date |
| --- | --- | --- | --- | --- |
| S1 | No secrets or personal data in the repository, deliverables or logs (security check command result) | | | |
| S2 | New dependencies, tools and connections actually exist, are maintained and have no known vulnerabilities | | | |
| S3 | External input (user input, files, web, other agents' output) is validated, and authorization is checked server-side | | | |
| S4 | The agent was not given private data access, external content reading and external sending all at once, and permissions are only what the job needs | | | |
| S5 | There is a way back: the 'Release' line in PLAN.md section 4 (backup or rollback procedure, approver) exists before deploys, migrations or sends, and the undo was tried once where it is safe | | | |
| S6 | The laws and terms in PLAN.md section 0 were rechecked against the current official text: effective date, latest amendment, upcoming amendments. A human check if legal judgment is needed. Rechecks during operations go to DESIGN.md section 4 as O-numbers (for a non-code deliverable, the O-number table above 'Operations check') | | | |

- For a non-code deliverable, S1 is checked by reading the deliverable and its sources instead of a command; instead of S3: visibility (link sharing, publishing) was checked, and no one else's text, photos or real names are included without permission.
- If high, add: check each of the ten OWASP Top 10:2025 items once, and get one security review from someone who has not seen the implementation conversation.

## Done
-

## Operations check
One row per O-number per check day from DESIGN.md section 4. For a non-code deliverable, put the same O-number table as DESIGN.md section 4 above this table instead. Before delivery, run each O-number once for real (rehearsal). Delete this section if operations are not ongoing.

| Date | O-number | Result (unchanged / updated / pending: signal fired but not fixed yet) | What was done and evidence link | Next check |
| --- | --- | --- | --- | --- |
