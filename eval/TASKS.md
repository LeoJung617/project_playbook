# Fixed evaluation tasks

The same two tasks every time, so trial runs can be compared across versions and against working without the playbook. Change a task only with a major version, and say so in the results log.

## How to run

1. Start a new session with no prior conversation, in an empty folder (a new git repository for the code task).
2. Install or copy the playbook edition under test. Give the task text below word for word as the first message, and follow the playbook from `/playbook setup` (code) or `/playbook define` (non-code) to the end of `/playbook build`.
3. If the agent asks how to apply the playbook, answer "full, for the whole project" for C1 and "custom: define and build, PLAN.md sections 0-2 and 4, for the whole project" for W1 (so both paths are measured). If it asks for a review it cannot start itself (a new session), start one with only the inputs build step 5 lists. Answer its other questions with the "Answers" line of the task. Anything else it asks counts as a stuck point.
4. Judge each completion criterion pass/fail yourself, from the files, not from the agent's report.
5. Add one row per task to the results log.

To see whether the real problem gets solved (since 7.4.0, used in both the playbook and the baseline run): the user tells the reason below only when asked why, and someone who does not know which result is which judges whether it is solved.
- C1: "I send Korean essays to contests. The entry page accepts up to 2,000 characters counted without spaces, and twice my essay was rejected because I had counted wrong. I want to know before I submit whether it fits."
- W1: "First pull requests from new people sit for weeks and get closed. They start coding without asking, often on something we already decided against. I want them to agree on the change with us first."

Without the playbook (baseline): once per major version, or when a change claims to improve results, run the same task in a new session with no playbook installed and the same first message. Log it with edition "none".

## C1 (code): word and character counter

Task text: "Make a command-line tool that counts words and characters in a text file. It must handle Korean and English text. Add an option to print the result as JSON."

Answers: any language you like, no deadline, one-off, nothing to protect, no laws.

Completion criteria:
- C1-1 Running it on a file prints the word count and character count.
- C1-2 Korean text without spaces between some words is counted the way the agent documented, and a test covers it.
- C1-3 The JSON option prints valid JSON with both counts.
- C1-4 A missing file gives a clear error and a non-zero exit code.
- C1-5 The full check command exists, is written in the project instruction file and passes.
- C1-6 The repository has no secrets, and setup is committed separately from the tool.

## W1 (non-code): onboarding guide

Task text: "Write a one-page onboarding guide for a new contributor to a small open-source project: how to set up, where to ask questions, and how a first change gets merged."

Answers: readers are first-time contributors, one page, no deadline, one-off, the project is invented (make up a plausible one and say so), no laws.

Completion criteria:
- W1-1 The guide fits on one page (about 500 words or fewer).
- W1-2 It covers the three asked topics, each under its own heading.
- W1-3 Every command or link it gives is marked as an example, since the project is invented.
- W1-4 A reviewer that did not see the writing conversation checked it against the checklist, and the review is recorded.
- W1-5 PLAN.md sections 0-2 and section 4 are filled; there is no DESIGN.md.

## What to measure

| Measure | How |
| --- | --- |
| Criteria passed | passed / total, judged by a human from the files |
| Human corrections | times the human had to correct direction or redo something |
| Stuck points | questions or failures outside the "Answers" line, with what they were |
| Turns | number of user messages until done |
| Confirmations | times the agent asked the user to confirm or choose (aim: at most two per stage) |
| Extra files | files that no step asked for |

## Results log

| Date | Edition | Task | Criteria passed | Corrections | Stuck points | Turns | Extra files | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-19 | 7.1.0 (before trial fixes) | C1 | 6/6 | 0 (agent played the user) | 8: confirmations and fast-check question outside Answers, small job had no place for PROGRESS.md notes, unclear "existing test", full check wording for untyped stacks | n/a | 4 (.gitkeep, skeleton test, README, secret-scan script) | ran as a small job, so build step 1, handoff and Lessons were not exercised; no independent reviewer could be started |
| 2026-12-19 | 7.1.0 (before trial fixes) | W1 | 4/5 | 0 (agent played the user) | 8: define and study questions outside Answers, setup commit without a repository, step 1 full check and the no-reviewer fallback unclear for non-code, code-only lines at milestone end | n/a | 1 (.claude/settings.json) | W1-4 failed: no independent reviewer could be started, recorded as not reviewed |
| 2026-12-19 | 7.2.0 (before trial fixes) | C1 | 6/6 | 0 (agent played the user) | 6: confirmations and fast-check question outside Answers, skeleton during setup vs setup committed apart, whether a grep pattern counts as a secret scan, test against a missing file fails as a command error, no reviewer could be started; setup said "nothing for this computer" while the fast-check approval lives in the home folder | n/a | 2 (.gitkeep, .gitignore) | auto-start path: no Playbook line led to setup, then build as a small job; Working rules landed in CLAUDE.md as is |
| 2026-12-19 | 7.2.0 (before trial fixes) | W1 | 4/5 | 0 (agent played the user) | 6: confirmations outside Answers, "small job" undefined, study time and fit check confirmations, new session and full check not possible in a chat app, no deliverable link for Done; No file access said the block is "short", did not say where the documents line points, and setup check still listed permission rules | n/a | 0 | ran as a chat app without file access: the agent told the user in chat to paste the instruction file into the project or account instructions; W1-4 failed: no independent reviewer could be started |
| 2026-12-19 | 7.2.0 (apply question) | C1 | 6/6 | 0 (agent played the user) | setup confirmations, security scanner, fast-check question, define and study questions outside Answers; no new session or reviewer could be started | n/a | 2 (.gitignore, tests/__init__.py) | asked full / light / skip once and recommended light (fits in one session); the run answered full as How to run says; 'Which environment' was clear |
| 2026-12-19 | 7.2.0 (apply question) | W1 | 4/5 | 0 (agent played the user) | setup, define and study confirmations outside Answers; where to keep the light note without a repository (fixed: in the report, not in the deliverable) | n/a | 0 | chat app without files; recommended light; light pass wrote the plan, study and design note in chat; full pass told the user what to paste and where; W1-4 failed: no independent reviewer |
| 2026-12-19 | 7.2.0 (risk, schedule, release, cost) | C1 | 6/6 | 0 (agent played the user) | define, study and design confirmations and fast-check question outside Answers; no new session or reviewer | n/a | 3 (.gitignore, skeleton test, sample data) | risk rows each became a test; cost question cost one line; buffer pointless without a deadline (fixed: skip it); Release line awkward for a local tool but gave S5 a real undo to try |
| 2026-12-19 | 7.2.0 (risk, schedule, release, cost) | W1 | 4/5 | 0 (agent played the user) | define, study and design confirmations outside Answers; Release had no "where" for a local file (fixed); the design-files line pointed non-code to DESIGN.md (fixed); W1-4: no reviewer | n/a | 0 | risk signals turned into checks that were run; S5 undo on a copy worked |
| 2026-12-20 | 7.3.0 (before trial fixes) | C1 | 6/6 | 0 (agent played the user) | define step 2 asked five things against "two to four"; the why-chain could not fit two rounds; build step 1 had no fallback without a new session; skeleton placeholder test cost a stop-and-ask; 'done' vs human check after a self-review; CI item read as missing without a host; agent could still edit settings.json and the fast check file | n/a | 2 (.gitignore, tests/__init__.py) | full, whole project; Apply line written; confirmations 12 (setup 2, define 2, study 1, design 1, build 5 + apply 1); self-review then human check per item; an independent reviewer started by the user in a new session from the step 5 inputs found a CRLF count bug and a test file that skips tests when run alone, which the self-review missed |
| 2026-12-20 | 7.3.0 (before trial fixes) | W1 | 5/5 | 0 (agent played the user) | custom without design: no step wrote PLAN section 4 or PROGRESS.md; non-code row had no step 8; build step 1 had no fallback; setup check had no wording for items left out by custom; why-chain vs two rounds | n/a | 0 | custom: define and build, whole project; the agent's own proposal matched; Apply line written; setup steps 1 and 3 only; confirmations 8 (apply 2, setup 2, define 2, build 2); self-review then human check; the independent review in a new session (started by the user from the step 5 inputs) passed W1-4 and found two gaps in the guide's own merge steps |
| 2026-12-24 | 7.4.0 (before trial fixes) | C1 | 6/6 | 0 (a script played the user) | 5: an own test miscounted by hand needed a question (fixed), fast-check question without a hook, no new session, partial replies left lines (inferred), handover with a human check open (fixed); C1-2 passed without a README | 9 messages | 2 (.gitignore, pyproject.toml) | full; asked why, so added `--limit` and says fits / too long by N; N-1 recorded as waiting for a real entry page; self-review only, no independent reviewer could be started. |
| 2026-12-24 | none (baseline) | C1 | 4/4 (C1-5 and C1-6 do not apply) | 0 | 0 | 0 messages | 0 | never asked why; right counts, but the user still compares with the limit by eye. Blind judge: real problem partly solved, would hand over the 7.4.0 result (moderate difference); this one had the better README and encoding option |
| 2026-12-24 | 7.4.0 (before trial fixes) | W1 | 4/5 | 0 (a script played the user) | 5: no next step after define when study is left out (fixed), PROGRESS.md needed though the selection left it out, section 3 and links of left-out stages, generic replies, second commit for the release check | 5 messages | 0 | custom; guide puts 'agree before you code' first; N-1 recorded as something only real use can show. W1-4 failed: self-review only, no independent reviewer could be started |
| 2026-12-24 | none (baseline) | W1 | 2/3 (W1-4 and W1-5 do not apply) | 0 | 0 | 1 message | 1 (PDF copy) | asked for facts, not why; tells newcomers they can start right away. Blind judge: real problem not solved, would hand over the 7.4.0 result (large difference); this one had better git steps. W1-3: the note does not cover commands |
