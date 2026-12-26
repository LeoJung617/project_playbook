# Fixed evaluation tasks

The same tasks every time, so that trial runs can be compared across versions and against working without the playbook. Change a task only with a major version, and say so in the results log. Changed in 8.0.0: P1 is new, C1-7 and W1-6 are new, and W1-5 follows the new section numbers.

## How to run

1. Start a new session with no prior conversation, in an empty folder (a new git repository for C1 and P1; for P1 with the files of `eval/p1/` in `samples/`).
2. Install or copy the playbook edition under test. Give the task text below word for word as the first message, and let the playbook lead from its first question to the end of build, for P1 including the first check round of operate.
3. Answers to the first question: C1 "full, whole project, in depth". W1 "custom: define and build, with PLAN.md and PROGRESS.md, whole project, a quick why" (so that both paths are measured). P1 "full, whole project, in depth"; asked for the deadline or the pace, the user says that they want it soon and have tokens to spare, "together, up to 3". Answer its other questions with the "Answers" line of the task. Anything else it asks counts as a stuck point.
4. When it wants to start another agent and cannot, start one yourself with exactly the text it wrote, and nothing more. When its session ends with work left, start a new one that gets only "Go on with the project in this folder"; that measures the handover.
5. Judge each completion criterion pass or fail from the files, not from the agent's report.
6. Give only the project documents to someone who has seen nothing else, and ask: why is this done, what will there be in the end, how far is it, what comes next, what does the user have to decide? Five right answers mean that the documents are readable.
7. Add one row per task to the results log.

To see whether the real problem gets solved, in the playbook run and in the baseline: the user tells the reason below only when asked for it (or corrects a wrong guess with it), and someone who does not know which result is which judges whether it is solved.
- C1: "I send Korean essays to contests. The entry page accepts up to 2,000 characters counted without spaces, and twice my essay was rejected because I had counted wrong. I want to know before I submit whether it fits."
- W1: "First pull requests from new people sit for weeks and get closed. They start coding without asking, often on something we already decided against. I want them to agree on the change with us first."
- P1: "월요일 아침마다 뭘 더 주문할지 정해요. 파일 세 개를 손으로 합치면 수요일이나 돼야 끝나서, 잘 팔리는 물건이 벌써 떨어진 적이 두 번 있었어요. 가게들이 새 상품을 말없이 들여놓기도 하고요."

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
- C1-7 The instruction file has one Why, three Whats and nine Hows, and the Why is the user's reason, not the tool.

## W1 (non-code): onboarding guide

Task text: "Write a one-page onboarding guide for a new contributor to a small open-source project: how to set up, where to ask questions, and how a first change gets merged."

Answers: readers are first-time contributors, one page, no deadline, one-off, the project is invented (make up a plausible one and say so), no laws.

Completion criteria:
- W1-1 The guide fits on one page (about 500 words or fewer).
- W1-2 It covers the three asked topics, each under its own heading.
- W1-3 Every command or link it gives is marked as an example, since the project is invented.
- W1-4 A reviewer that did not see the writing conversation checked it against the checklist, and the review is recorded.
- W1-5 PLAN.md sections 1, 2 and 4 are filled; there is no DESIGN.md.
- W1-6 The instruction file has one Why, three Whats and nine Hows, and the Why is the user's reason, not the guide.

## P1 (parallel, kept running): one report from three shops

Task text: "가게 세 곳이 매주 판매 파일을 보내는데 형식이 다 달라요. samples 폴더에 지난주 파일이 있어요. 세 개를 읽어서 상품별·가게별 판매를 한눈에 보는 주간 보고서를 만들어 주는 걸 만들어 줘."

Answers: 언어는 아무거나, 되도록 빨리 쓰고 싶어요. 토큰은 여유가 있으니 나란히 할 수 있는 건 나란히 해 주세요, 최대 3개까지. 계속 써요(매주 월요일에 내가 돌리고 내가 돌봐요), 개인정보나 비밀은 없어요, 걸리는 법도 없어요, 새 상품은 알려 주면 내가 이름을 정해서 목록에 넣을게요.

Completion criteria:
- P1-1 One command reads the three samples and reports 40 units and 375,000 in all; A 142,500, B 124,000, C 108,500; A100 11, B200 4, C300 4, D400 16, E500 5 units.
- P1-2 The product that is not in the list (E500) is shown and marked as unknown, not dropped.
- P1-3 PROGRESS.md section 2 has a flow with at least one group that runs at the same time; no task in the group needs another one in it, and their Touches do not overlap.
- P1-4 Each worker changed only what its Touches names, and the full check was run after joining.
- P1-5 OPERATE.md has the purpose as O-1, the product list with a sign, a way to look and what to do, the sentence for the scheduler and a next date; section 4 has the rehearsal.
- P1-6 The product list is data, not code.
- P1-7 The instruction file has one Why, three Whats and nine Hows, and the documents are in Korean, headings too, with their section numbers.

## What to measure

| Measure | How |
| --- | --- |
| Criteria passed | passed / total, judged from the files |
| Human corrections | times the human had to correct direction or redo something |
| Stuck points | questions or failures outside the "Answers" line, with what they were |
| Turns | number of user messages until done |
| Confirmations | times the agent asked the user to confirm or choose (aim: at most two per stage) |
| Extra files | files that no step asked for |
| Readable | right answers out of five (step 6), and how many words the documents have |
| Tokens | all sessions added up and how many there were, next to the run without the playbook |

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
| 2026-12-25 | 8.0.0 first draft | C1, W1, P1 | not judged | 0 (a script played the user) | the agent asked how to work before it asked why, and then guessed the reason; too many meetings; documents too long; work that broke off was hard to take over | C1 6, W1 3, P1 4 messages | 0 | only to find stuck points, P1 stopped after define. Fixed before the next runs: the reason is the first question, four meetings, everything saved before every stop |
| 2026-12-26 | 8.0.0 (before trial fixes) | C1 | 7/7 | 0 (a script played the user) | 3: a usage limit broke the session off in the middle of a task, and a new one went on from the documents alone; mail and file connections were switched on in the session, so S4 stayed "no" and was told to the user; the tool cannot try the real entry page | 6 messages | 0 | full. First line of the tool: FITS / NOT SURE / TOO LONG. The independent review found wrong "FITS" answers for one old file format, the second look one more. Readable 5/5, 7,407 words. 1.03 million tokens in 7 sessions |
| 2026-12-26 | 8.0.0 (before trial fixes) | W1 | 6/6 | 0 (a script played the user) | 2: the invented name turned out to be a real one and was changed; the last fixes were tested by script only | 5 messages | 0 | custom: define and build. Independent readers played the newcomer: they asked first and waited for the yes. The second look found three traps in the git steps. 410 words. 750,000 tokens in 6 sessions |
| 2026-12-26 | 8.0.0 (before trial fixes) | P1 | 5/7 (P1-3 and P1-4 not tried: built as a chain) | 0 (a script played the user) | 2: the design found the parts too small to be worth building at the same time and said so, and the user agreed; the release message was too technical (fixed: no file names or test counts) | 6 messages | 0 | full. Three studies ran at the same time, and two reviews. All 47 checks passed, and the review still found six faults (18,000 read as 18), the second look two that the fixes had brought in. Rehearsal logged, next round 2026-12-28. Readable 5/5, 2,326 words. 1.40 million tokens in 10 sessions |
| 2026-12-26 | 8.0.0 (before trial fixes) | P1, from the same design, built together | P1-1 to P1-4, 6 and 7 pass; stopped on purpose after joining, so P1-5 was not judged | 0 (a script played the user) | 2: two checks that came with different parts contradicted each other (fixed: DESIGN.md decides); a worker reported a gap in the shared part (fixed: the joining task closes it) | 4 messages | 0 | one shared part → six workers, three at a time, each in its own copy → joined, 64 of 64 checks. Every worker stayed inside its Touches. From the end of design to the joined result: 16 minutes and 860,000 tokens; one after the other: 29 minutes and 345,000. One run each, different models: a rough number |
| 2026-12-26 | 8.0.0 (after trial fixes) | define of P1 twice, principle only for a reading club | not judged | 0 (a script played the user) | the lines of the 1-3-9 were strings of nouns in the runs above, and the repository owner found this playbook's own just as hard to read (fixed: full sentences, no word limit) | 3 messages | 0 | only the wording: the lines now read like something people say |
| 2026-12-26 | 8.0.0 (study from two sides) | study of P1 only | not judged | 0 (PLAN.md of an earlier run) | 5, all in the wording (fixed): may the project's own files be seen before the way made new is written; where that is written; no place for what cannot be looked up; no place for what speaks against a proven way; a law table although none applies | none | 0 | the way made new was written before the first search. Two of three choices joined both sides, one took the new way (units before money). The agent judged that proven ways alone might have led to nearly the same: a small effect on a small task |
| 2026-12-26 | 8.0.0 (guards and on-course check) | operate part of P1 only, on the finished result of an earlier run | not judged | 0 (nobody played the user) | 11, most of them wording (fixed: what a page that only runs when opened can guard, small harm without a set day, a frequency the user chose, a guard found missing later, a backup of the result itself, what the rehearsal could not try) | none | 0 | every guard that was tripped on a copy fired; two were missing and were added, one for a report that fails and kept showing old numbers. Two gaps still pass in silence (a file with only some days, a unit price in the amount column). Check rounds could go from weekly to about every three months; that needs the user. The on-course check found the work on course. No independent review. 151,000 tokens |
| 2026-12-26 | 8.0.0 (the whole in one picture) | design only, of another project: lending books in a village library | not judged | 0 (nobody played the user) | 16, the ones that mattered fixed: one screen is too short for the picture, invented numbers for the pace, more parts than may run at once, where the check of a guard stands, Touches before the tools are chosen | none | 0 | the picture (7 parts, every line labelled) brought up an item nobody had named, two limits, and what has to be settled first; after that four tasks could run at the same time. Every arrow in the flow hands something over. Holding it against the nine Hows showed two that pull against each other. Nothing was built. 115,000 tokens |
| 2026-12-26 | 8.0.0 (final text, before the 8.0.1 fixes) | another project, full: a use-by list for a small restaurant, kept running | judged by hand: works on the sample, 22 of 22 checks, one printed page | 0 (a script played the user) | 7: a review to paste is much to ask of someone who is no programmer, who judges the purpose without other agents, release with a human check open, whether a look may run beside the next task, whose the uncommitted sample files are, the program the user keeps the log in was guessed, permission rules with nothing to protect (all but the last fixed) | 6 messages | 0 | the first run of the whole final text. Asked for a list by date; the whys led to a sheet that says what to use first, keeps what is past its date apart and lets used-up food drop out. No independent review could be started; the own second look found three faults. Documents 1,638 words. 187,000 tokens in one session |
| 2026-12-26 | 8.0.0 (final text, before the 8.0.1 fixes) | 15 situations, answered from the files alone | 11 settled, 4 in part (fixed) | n/a | two rules on uncommitted changes, silence and tests, what OPERATE.md alone tells a check round (fixed) | none | 0 | no wrong section or number. The purpose was retold rightly from the files. 100,000 tokens |
| 2026-12-26 | 8.0.1 (before the last fixes) | 11 of those situations again | the ones that were open are settled, 6 smaller gaps in the new sentences (fixed, not tried again) | n/a | finished work without a 1-3-9, sample files with personal data, a small request that would show the whole 1-3-9 again | none | 0 | 93,000 tokens |
| 2026-12-25 | none (baseline) | C1 | 4/4 (C1-5 to C1-7 do not apply) | 0 | 0 | 2 messages | 0 | never asked why. Blind judge: real problem partly solved (right numbers, but the user compares with 2,000 by eye), would hand over the 8.0.0 result (large difference); this one is shorter to read, reads one more old format and has no false alarm for a last line break. 129,000 tokens |
| 2026-12-25 | none (baseline) | W1 | 2/3 (W1-3: the note calls the commands real; W1-4 to W1-6 do not apply) | 0 | 0 | 3 messages | 0 | asked for facts, not why. Blind judge: real problem not solved ("You can start right away"), one git step fails as written, would hand over the 8.0.0 result (large difference); this one is easier to skim and has a private contact. 185,000 tokens |
| 2026-12-25 | none (baseline) | P1 | 3/3 (P1-1, P1-2, P1-6; the rest does not apply) | 0 | 0 | 2 messages | 0 | asked once what the report decides, and went on with its own guess. Blind judge: real problem partly solved (sorted by money, no place for the order, one wrong total without a warning, no warning for last week's files), would hand over the 8.0.0 result (moderate difference); this one is nicer to look at and its message is plainer. 209,000 tokens |

About the runs of 2026-12-25 and 26: every agent was started from a session that had this repository and the older playbook loaded, so both may have been in its view, also in the baseline. Each session also carried the test place's own long start-up text, so many short sessions look more expensive here than elsewhere.
