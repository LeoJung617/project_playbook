# CHANGELOG

Per version: **Changed**, **To do** (split by how you use it: plugin / copied files / projects already set up / project documents in progress), **Migration** (how to bring existing things in line), **Evidence** (a link to the original or a real incident), and for a major version **Tell outside** (what rules elsewhere have to follow). Long reasons are in that version's PR description. Find your version in the 'Playbook' line of the project instruction file (before 7.0.0: '플레이북'), then follow the newer sections from bottom to top. Or give an agent "update project_playbook" with the AGENT_SETUP.md address and it does the same. Sections before 7.0.0 are in Korean, with the keys 바뀐 것 (Changed), 해야 할 것 (To do), 옮기는 법 (Migration), 근거 (Evidence).

Major = the external contract (README '함부로 바꾸면 안 되는 부분' table) or the structure users see changed; minor = fields or rules added; patch = fixes.

## 8.3.0 (not released)
- Changed: The documents show how everything hangs together, and a person sees all of them on one page.
  - **Codes and links.** Study questions get a code (ST-1), and so do the parts of the whole (P-1) and the user flows (F-1), beside R, T and O. Every row says, in one column, which earlier code it comes from. An item added later says when and why.
  - **Link tables.** `assets/view.js` writes into every document a table of where each row comes from, what it is and what it leads to, code and sentence together. With `--check` it fails when a table is old, a code points nowhere or a row does not say where it comes from.
  - **The page.** The same script makes one page with a tab for each document: first how far it is and what comes next, then each tab as 'from the stage before, settled here, went to the next one', joined by lines. The documents stay the original.
  - **Templates.** STUDY 1: No. and From. PLAN 4: Comes from. DESIGN 1: the picture as mermaid, the part table with No. and For (an item, no longer a What), user flows as numbered steps. PROGRESS 1: what does not work yet; what the user has to decide, with why and a recommendation. OPERATE 2: For.
- To do:
  - Plugin → `claude plugin update project-playbook`.
  - Copied files or an uploaded account skill → replace the whole `playbook` folder (or upload the new playbook.zip).
  - Projects already set up → the `Playbook` line, and in the `Documents` line where people find the page.
  - Project documents in progress → Migration, at the next stop in the work. Finished projects: only if someone still reads them.
- Migration: No heading, path or existing number changed, and nothing written is taken away; only columns and codes are added. In this order, each from what the documents already say:
  1. STUDY 1: a first column with ST-1, ST-2 …, and *From* with the How each question came from. Studied without such a table: one row for each thing that was found out and changed what was made.
  2. PLAN 4: *Comes from* after *For which What*, with the ST codes; for an item added on the way, `added <date>: <why>`.
  3. DESIGN 1: the picture as mermaid (one arrow in a line), P-1, P-2 … in it and in front of the rows of the part table, *For* with the items as its last column; the ways people use it as user flows F-1 with their items in brackets.
  4. OPERATE 2: *For* after *What*. PROGRESS 2 already has it; PROGRESS 1 gets its lists when it is next rewritten.
  5. Run `view.js`. A link you only believe gets `(guess)`; what nobody knows stays empty and is shown as not written. Until this is done the page opens all the same and says what is missing.
- Evidence: The user of a real project could not see from five files where the work stood, and asked for a screen; three earlier samples showed that codes alone, and links that appear only on a tap, were not enough (2027-01-02). One trial in a new session (`eval/TASKS.md`). Not shown yet: whether people find things faster with it.

## 8.2.0 (2026-12-28)
- Changed: Checked against Anthropic's guide to Opus 5.6. Most of it was already here; two things were not.
  - **How often the full check runs.** It ran before and after every task. Now a task runs the checks of what it changed, once, and the full check runs at the end of an item, at every joining and after the last fix. It still runs at the start when nothing shows that the last state passed, and after every task where a mistake is costly or a fault is not understood. Workers in a group leave it to the joining task.
  - From the trial runs: the full check runs once after the fixes of a review, and an edit of the documents alone needs no new run.
  - **Findings of a review are checked first.** The builder confirms a finding before fixing it. It is set aside only on proof, which is written down; what can be neither confirmed nor disproved goes to the user, and the release waits when it could hurt someone or lose money or data.
- To do:
  - Plugin → `claude plugin update project-playbook`.
  - Copied files or an uploaded account skill → replace the whole `playbook` folder (or upload the new playbook.zip).
  - Projects already set up → replace the *Proof* rule in the instruction file with the one in `assets/project-instructions.md`.
  - Project documents in progress → nothing.
- Migration: Update the `Playbook` line. No heading, path or number changed.
- Evidence: [Getting the most out of Opus 5.6](https://claude.dev/blog/getting-the-most-out-of-opus-5-6/) (the model checks more by default, so say how much; an example with the changed tests once and the full suite once at the end, and as much as needed for a migration or a bug that is hard to reproduce; it sometimes stops at another agent's objection that is not valid). The guide gives examples, not measurements. Running the full check at the end of each item, and not only at the very end, is our own choice: the next item builds on this one. Trial runs (`eval/TASKS.md`): all three tasks met every criterion; a wrong finding planted in a review was set aside with its reason while the real ones were fixed. Both runs with code still ran the full check 15 and 16 times, several of them needlessly, so the sentences that caused it were made clearer. How much time the change saves was not measured.

## 8.1.0 (2026-12-27)
- Changed: Checked against 12 tips by the creator of Claude Code (2026-12-23) and what has been tried and written about them. Most were already here; these were not.
  - **Permissions where the work runs.** Setup has the agent run into one rule where the work will really run. Where the rules do not hold (in Claude Code: a project's cloud threads, cloud sessions with several repositories), the limit moves to a place no agent gets past, and the user is told. 'Switch it on' checks the same for scheduled runs.
  - **Checks that are worth something.** Build compares with something the work did not produce itself, on input as it really comes, and the builder uses the result once and tries to break it before saving. The review by someone else stays.
  - **Searching.** Study searches with the question, not with the answer it expects (proposal 4 of issue 46).
  - **What, not how.** A task says the result, where to look and what must hold; the steps are left to whoever does it.
  - Learn: a mistake made twice first gets the question what the agent could not see; lines that agents follow without being told are deleted.
  - Templates: quality as a number with how it is measured (PLAN), what is not protected against and why (DESIGN, extra care only), tests that fail only sometimes and parts nobody uses (OPERATE).
  - README: permission rules also cover shell commands such as `cat .env`; it said they did not.
  - From the trial runs: for a text, the official page behind each fact and command is what to compare with, and breaking it means following it in the situations a reader can be in; a commit comes right after a check that passed on exactly that state (two of three runs had recorded a pass that was not one); what to do when permission rules do not hold and there is nothing to protect.
  - Taken out: sentences that said the same thing twice in define, design, setup and build.
- To do:
  - Plugin → `claude plugin update project-playbook`.
  - Copied files or an uploaded account skill → replace the whole `playbook` folder (or upload the new playbook.zip).
  - Projects already set up → if agents work in the cloud, do step 5 of `stages/setup.md` there once.
  - Project documents in progress → nothing.
- Migration: Update the `Playbook` line. No heading, path or number changed.
- Evidence: [settings in cloud sessions](https://code.claude.com/docs/en/settings#settings-in-cloud-sessions) and [permissions](https://code.claude.com/docs/en/permissions) (Claude Code Docs); [goal or steps, 20 runs](https://sotaaz.com/post/boris-cherny-claude-code-tips-en) (same result, 2.2 to 2.5 times the cost with the steps written out; one task); [a port that passed its tests](https://sotaaz.com/post/claude-rust-port-tests-en) (in 9 of 45 runs 186 of 1,000 realistic requests were wrong); [Built on Broken Assumptions](https://arxiv.org/abs/2611.02207) (agents stop when their own tests pass, and judge an implementation right 53% of the time); [the 12 tips and replies](https://vanja.io/boris-cherny-claude-code-setup/), read in a write-up because the original post could not be opened. Not taken over: doing without a separate verifier, since [Anthropic's own code review](https://claude.dev/blog/solving-code-review-at-anthropic/) separates finding from verifying. Searching: [search smuggling](https://www.danshapiro.com/blog/2026/12/search-smuggling/), one person's experiment with mostly one question, so weak. Trial runs (`eval/TASKS.md`): in both that have permission rules, the rule did not refuse where the work ran, and the user was told.

## 8.0.2 (2026-12-27)
- Changed: Fixes from the weekly check of 2026-12-27. No procedure, heading, path or number changed.
  - `AGENT_SETUP.md` names the eight template files, because a web address cannot list a folder; a test keeps the list complete.
  - claude.ai: upload the zip with 'Upload skill', and with 'Upload plugin' only where that is missing.
  - Sources: the AWS page on runbooks moved; the GDPR link is named as what it is, the UK edition, amended 2026-02-05.
- To do:
  - Plugin → `claude plugin update project-playbook`.
  - Copied files → nothing, unless a template is missing in `assets/`: then copy it.
  - Uploaded account skill, projects already set up, project documents in progress → nothing.
- Migration: Update the `Playbook` line when you take over the new files.
- Evidence: issue 46 (what was opened and tried). An agent that was given only the AGENT_SETUP.md address had to find the file list by a way the document does not name; https://claude.com/docs/skills/how-to.md for the menu; https://docs.aws.amazon.com/wellarchitected/latest/framework/ops_ready_to_support_use_runbooks.html; https://www.legislation.gov.uk/eur/2016/679/article/5

## 8.0.1 (2026-12-26)
- Changed: Places where an agent that had only the skill got stuck or could go wrong. No heading, path or number changed.
  - Moving between modes: from `principle only` to making something, a new request in the middle of building (study and design only for what is new in it), a changed Why (which documents and tasks to go through again), and finished work (no new study or design).
  - Without other agents: the review is offered to the user once and nobody waits for it, and the user is asked to use the result before the release, because the builder cannot judge the purpose.
  - An open `(human check)` does not stop a release the user has clearly said yes to; it gets a day.
  - What a silent user does not decide now includes a change to an existing test that merely looks wrong.
  - A finding that knocks out what the Why or a What stands on goes to the user at once, also in the middle of a task.
  - Programs, devices and habits that the user's own daily part depends on are asked, not guessed.
  - OPERATE.md alone is enough for a check round: when to stop, going back to what worked first, correcting instead of adding.
  - Uncommitted changes: which are the user's and which are the agent's own.
  - Sentences that had to be read twice.
- To do:
  - Plugin → `claude plugin update project-playbook`.
  - Copied files or an uploaded account skill → replace the whole `playbook` folder (or upload the new playbook.zip).
  - Projects already set up, project documents in progress → nothing.
- Migration: Update the `Playbook` line. If you like, replace the 'One round' lines at the top of OPERATE.md with those of the new form.
- Evidence: two trial runs on 2026-12-26 with nothing but the 8.0.0 skill (`eval/TASKS.md`, results log): a use-by list for a small restaurant from the first message to the release, and 15 situations answered from the files alone.

## 8.0.0 (2026-12-26)
- Changed: The 1-3-9 Principle, until now a skill of its own, and the playbook are one, reviewed again from zero.
  - **Reason first.** A project starts with five whys down to its real reason, and from there 1 Why, 3 Whats and 9 Hows, written in full everyday sentences without a length limit. They live in the instruction file, all work is held against them, and they change only on the user's yes (`principle.md`). The three Whats take the place of the root needs (N-numbers).
  - **Stages:** define → study → design → setup → build → operate. Setup comes after design, when it is known what the work needs. Operate is a stage of its own and includes what was retro ('Learn').
  - **On course while building.** After every item, not only at the end, what exists is held against the Why; what is off course is put right before anything is built on top.
  - **Guards instead of watching.** What will stop being right after release gets a guard that is built in: it refuses the wrong thing, corrects itself, or tells the person who has to act. Only what no guard can catch is looked at on a set day.
  - **Study looks from two sides.** For every question about how to do something: what already works elsewhere, and how it would be made if it were made new from the Why, written down before looking at the first. Side by side, the one that fits the Why best is taken, or the best parts of both. Until now proven ways came first and something new only where none fitted.
  - **The whole in one picture.** Design draws the parts, each with one job and a limit, and says on every line what goes across. Shared rules spell those lines out, and the order of the tasks follows from them. Every How has to show up somewhere in it.
  - **Every stage says what it starts from and what it leaves.** A test refuses a stage that starts from something no earlier stage left.
  - **Tasks are cut for agents.** Items (R) are what the user gets; tasks (T) are what one agent can finish from a fresh start and prove with its own check. Each says what it needs and what it may touch, so one line shows the order and what can run at the same time. The user chooses the pace. When agents work side by side, one leads: it hands out work orders that can be read alone and joins the results one by one.
  - **Risks run through.** Named in define, gone through again in design, where each gets an item, a task, a guard or is openly accepted; their signs are looked for after every item, and what is left moves to the watch list.
  - **Setup also finds the tools** the tasks need (connections, skills, accounts), with the least access, and tries each once.
  - **Documents** are written so that someone new understands them at first reading and an agent can act on them: headings in the user's language, section numbers fixed, PLAN.md within two pages. New: OPERATE.md for results that stay in use.
  - **The user is met four times** (start, end of define, end of design, before release); in between only what is theirs to decide.
  - **The purpose is judged by someone who uses the result first** and has not read the design. The reviewer moved into the skill, so every agent can use it.
  - **This playbook's own 1-3-9** is v2 (`AGENTS.md`): at the start, while making, once the project is over. The stages and forms were held against its nine Hows.
  - **Gone:** the question which environment this is (the agent finds out), dates for tasks, the lists 'Item progress' and 'Done', the 'Common excuses' blocks, the 500-token limit of the 1-3-9 block, the start-of-session hook of the separate 1-3-9 skill. The skill with the 1-3-9 folded in is 83 KB; the two apart were 80 KB.
- Tell outside: rules elsewhere that quote names of this playbook have to follow these.
  - New file: `OPERATE.md`. Moved: `agents/reviewer.md` → `skills/playbook/assets/reviewer.md`; `stages/retro.md` → `stages/operate.md`. The entry for agents without an installation is now `skills/playbook/SKILL.md` (before: `stages/setup.md`).
  - Headings: PLAN.md `1. Why`, `2. Scope`, `3. Risks`, `4. Items`. STUDY.md `1. What we decided`, `2. Where someone may doubt`, `3. Laws and terms`. DESIGN.md `1. The whole`, `2. Shared rules`, `3. Item by item`. PROGRESS.md `1. Now`, `2. Tasks`, `3. Decisions`, `4. Lessons`, `5. Checked`, `6. Safety check`. OPERATE.md `1. Check rounds`, `2. What to watch`, `3. How to`, `4. Log`, `5. When it ends`.
  - Filled documents have these headings in the user's language. Find a section by its number, not by its words. N-numbers are gone; R, T, O and S1-S6 stay.
- To do:
  - Plugin → `claude plugin update project-playbook`.
  - Copied files or an uploaded account skill → replace the whole `playbook` folder and `.claude/agents/reviewer.md` (or upload the new playbook.zip).
  - The separate 1-3-9 skill → remove it, or two skills answer to the same words: plugin `claude plugin uninstall 139-principle`, account skill `139-principle`, or its copied folder.
  - Projects already set up → take over the new 'Project' and 'Working rules' parts of `project-instructions.md`, set the 'Playbook' line to 8.0.0, keep the 'Apply' line (in a custom selection write `operate` for `retro`, and the new section numbers), and merge `claude-code-settings.project.json` again (new: `worktree.baseRef`, so that copies for agents that work side by side start from the current commit).
  - Project documents in progress → migrate now, or finish the current milestone with the old edition first; the 8.0.0 procedures find sections by their new numbers.
- Migration: move the text, keep the numbers R, T and O, and delete nothing a person wrote without asking.
  - **1-3-9.** A block made with the separate skill stays valid as it is; only the end of its Rule line changes from "139-principle skill" to "`principle.md` in the playbook skill". No block yet: build one from PLAN.md's purpose and root needs and have it confirmed; where an N-number stood, name the What it belongs to. `1-3-9: skip` becomes `Apply: skip` if the playbook is not used there either; otherwise ask once whether to set up a 1-3-9 now. A `PRINCIPLE-LOG.md` can stay where it is; in a project with documents, new entries go to PLAN.md section 1 (what the lines stand on) and PROGRESS.md section 3 (changes, exceptions).
  - **PLAN.md.** 0 Overview → 2 Scope (milestones: the 'By' column of section 4; what is needed after release: OPERATE.md). 1 Expectations and difficulties → 1 Why; its risk table → 3 Risks; quality needs → 2. 2 Root needs → 1 Why (the whys, how each What will be seen); 'Will not do' → 2. 3 Study conclusions → STUDY.md section 1. 4 Items and schedule → 4 Items ('Completion criteria' is now 'Done when'). 5 Links → where they are used.
  - **STUDY.md.** One row per question in section 1; what someone may doubt → 2; Laws → 3.
  - **DESIGN.md.** 1 Architecture → 1 The whole; what several tasks rely on → 2 Shared rules (new); 2 Feature design → 3 Item by item; 3 Changes → PROGRESS.md section 3, if it still matters; 4 Operations and lifecycle → OPERATE.md sections 1, 2 and 5.
  - **PROGRESS.md.** Current status → 1 Now; Tasks → 2, with the flow line and the columns 'Needs' and 'Touches' for what is still open; Decisions → 3; Lessons → 4; Verification → 5 Checked (rows for N become rows for the What they belong to); Security check → 6 Safety check; Operations check → OPERATE.md section 4. Item progress, Next / blocked and Done are covered by 1, 2 and 5.
- Evidence: user requests 2026-12-25 and 26 (one playbook, five whys before the 1-3-9, everything reviewed from zero; tasks set up for agents, with their order and what can run at the same time; the whole cycle including operations; every document in words people use; the 1-3-9 without its length limit).
  - Order and side by side: https://research.google/blog/towards-a-science-of-scaling-agent-systems-when-and-why-agent-systems-work/ (180 configurations: +80.9% with a lead agent where work can be split, 39-70% worse where each step builds on the last; mistakes amplified 17.2 times without a lead, 4.4 times with one). https://claude.com/resources/articles/building-multi-agent-systems-when-and-how-to-use-them (3 to 10 times the tokens; divide by content, not by role; the gain is thoroughness more than speed). https://www.anthropic.com/engineering/multi-agent-research-system (each agent needs an objective, an output format, tools and sources, clear boundaries). Markers in use elsewhere: https://www.mintlify.com/github/spec-kit/commands/tasks , https://www.mintlify.com/gsd-build/get-shit-done/advanced/wave-execution . Copies for agents: https://code.claude.com/docs/en/worktrees.md
  - The whole in one picture: https://c4model.com/diagrams/checklist (does every element say what it does, does every arrow have a label). That the order of the tasks follows from it is the repository owner's request of 2026-12-26; tried once, on the design of another project only (`eval/TASKS.md`).
  - Writing for people and agents: https://developers.openai.com/cookbook/articles/codex_exec_plans.md (self-contained, plain prose, acceptance a person can check). https://readme.com/resources/writing-for-humans-and-models (no separate style for agents; no measurement).
  - Looking from two sides: https://doi.org/10.1016/j.destud.2015.04.004 (experiments on design taken together, abstract read: seen examples lead to fewer kinds of ideas, and quality rises the more good examples are followed). https://hci.stanford.edu/publications/2010/parallel-prototyping/ParallelPrototyping2010-submitted.pdf (33 people: several versions side by side gave better results than one improved step by step). Both with people, not agents; the rule itself is the repository owner's decision of 2026-12-26.
  - Five whys and what speaks against them: https://qualitysafety.bmj.com/content/early/2016/09/02/bmjqs-2016-005849.full
  - Guards instead of watching: https://sre.google/sre-book/introduction/ (software does the interpreting, people are notified only when they have to act).
  - Runbooks for the check rounds: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ready_to_support_use_runbooks.html
  - Trials (`eval/TASKS.md`): three fixed tasks with and without the playbook, compared by an agent that did not know which was which. The playbook's results were preferred in all three (twice clearly, once moderately). They took 4 to 8 times the tokens of the runs without it, which the first message now says. Six parts built side by side took 16 minutes instead of 29 and 2.5 times the tokens. One run each, and agents played the user, so this is a sign, not proof. They were done before study looked from two sides, before the check after every item and before the guards. Each of these was tried once on its own since: the guards fired when they were tripped, and the check after an item found nothing off course, so what it is worth is still open.

## 7.4.0 (2026-12-24)
- Changed: The end now checks the problem, not only the items. At a milestone or project end a reviewer who did not build it judges each expectation and each root need (N) from the real deliverable, one 'Verification' row per N; what only real use can show goes to the user, and an unsolved need means the work is not done. PLAN.md section 2 has a column 'How it will show that it is solved', and define goes back to the final deliverable once the root needs are known. In operations the purpose itself is a row (O-1 in a new project), looked at first, and one possible answer is to end it; retro deletes O-rows that no longer matter. The build-only note asks for the real reason behind the request and the proven way that will be used, and custom selections keep the reason as part of the core. A test written in the same step may be corrected against the completion criteria; only earlier tests need a question. The playbook's own upkeep checks its purpose (O-6: the 1-3-9 Principle in AGENTS.md). Repeated sentences in the procedures were cut, so `skills/playbook/` and `agents/` together are no larger than in 7.3.1.
- To do: plugin → `claude plugin update project-playbook`. Copied files or an uploaded account skill → replace the `playbook` skill folder and `reviewer.md` (or upload the new playbook.zip). Projects already set up → change the 'Playbook' line to 7.4.0. Project documents in progress → optional: add the new column to PLAN.md section 2; if operations are ongoing, add the purpose as an O-row.
- Migration: existing O-numbers keep their numbers; add the purpose as the next free number and look at it first. Nothing in the external contract changed.
- Evidence: the check of 7.3.1 against the new 1-3-9 Principle (user approved all five fixes, 2026-12-24): no procedure asked at the end whether the root needs were solved, and the procedures had grown from 40,762 bytes (7.0.0) to 61,814 (7.3.1). Validation (was the right product made) is separate from verification and is done by the people who will use it where possible: https://www.nasa.gov/reference/5-4-product-validation . A program in use must be continually adapted or it becomes less satisfactory, and its complexity grows unless work is done to reduce it: https://www.cs.kent.edu/~jmaletic/cs63902/Papers/Lehman96.pdf . Trial runs on the two fixed tasks, with and without the playbook, judged by someone who did not know which was which (`eval/TASKS.md`): the playbook's results answered the user's real problem better in both. One run each, so this is a first sign, not proof. No controlled study was found that these checks improve results of work with AI agents.

## 7.3.1 (2026-12-20)
- Changed: Evidence only. The security principle now cites the Veracode 2026 report (about 44% of AI coding tasks introduced a risky vulnerability; pass rate 56%, 55% a year earlier; large models no better) instead of the 2025 figure, and the fitness function source points to the 2nd edition of Building Evolutionary Architectures. Rules, templates and procedures are unchanged.
- To do: nothing required. Plugin users can update with `claude plugin update project-playbook`; projects may change the 'Playbook' line to 7.3.1.
- Migration: none.
- Evidence: weekly check, issue 24 (https://github.com/LeoJung617/project_playbook/issues/24). https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk ; https://www.oreilly.com/library/view/building-evolutionary-architectures/9781492097532/ch02.html

## 7.3.0 (2026-12-20)
- Changed: Review has three tiers, used in order and recorded: independent (a subagent or new session given only the changed files or deliverable, R-number, completion criteria, design and the commands run with output; the `reviewer` agent now says what it needs from the caller), self-review marked 'self-review (not independent)' when none can be started, then a human check; the PROGRESS.md verification table has a 'Review' column. The apply choice is separate from the installed version: a new 'Apply' line (full / custom: ... / skip) in the project instruction file holds a choice made for the whole project; a choice for this job only goes in the report and ends with the job; a 'Playbook' line without 'Apply' means full; custom with project documents needs setup steps 1 and 3 when there is no instruction file. Permission rules carry more of the "never": the template also denies reading `*.pem`, `*.key`, `credentials.json`, `~/.aws/**` and editing `.claude/allow-test-edits` and `~/.claude/fast-check-approved`, and asks before editing `.claude/settings.json` or `.claude/fast-check`; setup adds the project's deploy, migrate, delete and publish commands to `ask`, and the user adds the fast check approval line themselves. Define asks open questions only for purpose, deliverable, deadline and what must be protected, drafts the rest of section 0 as an (inferred) table to correct in one reply, and notes quality needs (speed, accessibility, devices, languages) in PLAN.md section 1. Setup's steps now include what its checklist asked (user-like check, CI, stack proposal for a new project); plugin turn-off and branch protection are recommendations the user decides; the "applied by A or B" check is gone. Build starts with a table of cases (item / build only / non-code) instead of "read X as Y" sentences, asks the user to run and paste checks where commands cannot run, and states the unattended end condition and cost limit as a step. PROGRESS.md has a 'Decisions' table. The playbook's own upkeep runs weekly (Sunday early morning, with a second run two hours later that checks and reports), and a practitioner source is dropped after three months with nothing new.
- To do: plugin → `claude plugin update project-playbook`. Copied files or an uploaded account skill → replace the `playbook` skill folder and `reviewer.md` (or upload the new playbook.zip). Projects already set up → change the 'Playbook' line to 7.3.0 and add `- Apply: full` (or your custom selection) under it; merge the new deny rules from `claude-code-settings.project.json` into `.claude/settings.json` and add your deploy or delete commands to `ask`. Project documents in progress → optional: add the 'Review' column to the verification table, the 'Decisions' section to PROGRESS.md and the 'Quality needs' line to PLAN.md section 1.
- Migration: a custom selection written in the 'Playbook' line (7.2.0) moves to the 'Apply' line. The external contract gains `## Decisions` in PROGRESS.md (added, nothing renamed).
- Evidence: third-party expert review 2026-12-20 (independent review never ran in 8 trial runs, W1-4 failed each time; Playbook line mixed version, choice and scope; hook switch files and the fast check approval were writable by the agent; questions were the top friction in every trial; checklist items with no step). Agents grade their own work generously, so a separate reviewer is preferred and a self-review is marked as such: https://www.anthropic.com/engineering/harness-design-long-running-apps . Permission rule syntax (deny before ask before allow; Edit rules apply to every file-editing tool; `Bash(git push *)` also matches bare `git push`): https://code.claude.com/docs/en/permissions . `/doctor prompt-audit` exists (v2.1.283+): https://code.claude.com/docs/en/commands . Weekly upkeep schedule: user decision 2026-12-20.

## 7.2.0 (2026-12-19)
- Changed: The skill starts by itself: its description says to use it when the user starts, joins midway or wraps up a project, feature or deliverable, when a project already has the project documents or a Playbook line, or when a stage is named, and not for questions or one-line fixes (`disable-model-invocation` removed; `/playbook <stage>` still works). Unless a stage was named or the project already has a Playbook line, it first asks where the work is (new, under way, finished) and describes the full flow in one short line per stage, then asks once how to apply it: full (the stages; for work under way or finished it first shows the sources it will read, the documents it will write from them, marked inferred, and the gaps with the work that fills each, and starts after the user confirms), custom (the agent proposes which stages, documents and checks fit this project, with a reason each, and the user adjusts it; the core checks stay; the selection goes in the 'Playbook' line; the narrowest selection is build only, which replaces the small-job way and starts with a few lines of plan, study and design) or skip. The playbook does not define or judge how big a job is: the term 'small job' and size-based recommendations are gone, and study time is agreed with the user. If applied, setup first asks which environment this is (terminal or IDE agent / desktop app on a folder / chat without a folder) and tells the user what it will set up and what is left for them. The shallow parts of a whole project are filled in: PLAN.md section 1 has a risk table (likelihood, impact, response, signal; reviewed at each milestone and acted on when a signal shows); section 4 has a schedule buffer and a 'Release' line (how it goes out, approver, how to undo, check right after), which delivery follows and S5 tries once; 'Current status' in PROGRESS.md reports the schedule and a missed date is told to the user; define asks whether a cost and benefit check is wanted, and if so study estimates it and the user decides go / adjust / stop (section 3). Setup is once per project only: the global instruction template is gone, and its rules are the new 'Working rules' section at the end of the project instruction template, which setup copies as it is; the user-wide Claude Code permission template merged into the project one. Where the agent cannot write files (a chat app), setup shows the filled instruction file and asks the user to paste it into that app's instructions, and the skill treats a missing 'Playbook' line as not set up.
- To do: plugin → `claude plugin update project-playbook`. Copied files or an uploaded account skill → replace the `playbook` skill folder (or upload the new playbook.zip). Projects already set up → add the 'Working rules' section from `skills/playbook/assets/project-instructions.md` to the project instruction file and change `- Playbook: 7.1.1` to `- Playbook: 7.2.0`; merge `claude-code-settings.project.json` into `.claude/settings.json` if the secret and SSH read rules are not there. Chat apps without files → paste the filled instruction file into that app's project or account instructions. Project documents in progress → optional: add the risk table to PLAN.md section 1, the 'Cost and benefit check' line to section 0 and its result line to section 3, and the 'Schedule buffer' and 'Release' lines under section 4.
- Migration: the four sections the old setup put in the global instruction file (Communication, Verification, Project documents, Scope and safety) may be removed from it once each project has the Working rules; keep them if other work relies on them. Nothing in the external contract changed.
- Evidence: user decisions 2026-12-19 (the skill should run by default with the command kept, and a separate paste of common instructions is too much; in a desktop chat that cannot write them, the agent should say so in the chat; at any point of a project it should detect and ask whether to apply it in full, customized to the project or not at all, then guide setup by environment; small jobs also need planning, study and design thinking; the playbook provides the procedures and does not define or judge job size, the user chooses). Claude loads skills by their description: https://support.claude.com/en/articles/12512176-what-are-skills ; account-wide instructions live in the app's settings (Settings, Instructions): https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features . Automatic invocation is the agent's judgment and can be missed, so the command stays. Risk register with likelihood, consequence, owner and treatment, reviewed throughout: https://www.treasury.act.gov.au/capital-framework/prove/detailed-technical-guidance/risk-analysis/risk-analysis-process ; watch right after a release and roll back when it goes wrong: https://sre.google/workbook/canarying-releases/ . The coverage review the same day (user asked how much of a whole project the playbook covers) found schedule, risk and release shallow; the cost and benefit check has no outside evidence and is asked, not imposed (user decision).

## 7.1.1 (2026-12-19)
- Changed: README starts with a short English summary (what it is, how to install, what makes it different); the Korean explanation below and the page are unchanged. The skill's description line is English only (it was mixed with Korean stage names).
- To do: plugin → `claude plugin update project-playbook`. Copied files or an uploaded account skill → replace `skills/playbook/SKILL.md` (or upload the new playbook.zip). Project documents in progress → none; the 'Playbook' line may be changed to 7.1.1.
- Migration: none.
- Evidence: user decision 2026-12-19 (proposal 8 of the comparison with public playbooks, the in-repository part only; no listing in public directories). The comparison found the Korean-only README and description limit who can find and understand the playbook.

## 7.1.0 (2026-12-19)
- Changed: Each item starts in a new session that reads PROGRESS.md 'Current status' and the new '## Lessons' section and runs the full check first; finishing an item rewrites 'Current status' as a handoff and adds a lesson line when there was a pitfall (retro collects them). Every stage file has a short '## Common excuses' block (excuse → answer). PLAN.md section 0 has a 'Glossary' field. Setup has a path for an existing codebase and commits setup on its own; its check list says what does not apply to a non-code deliverable. The reviewer works without DESIGN.md (small jobs, non-code), and non-code references to DESIGN.md section 4 point to the O-number table in PROGRESS.md. New `eval/TASKS.md`: two fixed trial tasks, measures and a results log; README gained "다른 플레이북과 무엇이 다른가".
- To do: plugin → `claude plugin update project-playbook`. Copied files → replace the `playbook` skill folder and `.claude/agents/reviewer.md`. Project documents in progress → add `## Lessons` (after 'Next / blocked') to PROGRESS.md and a 'Glossary' line to PLAN.md section 0 when convenient; both are optional for existing documents. Change `- Playbook: 7.0.0` to `- Playbook: 7.1.0`.
- Migration: none. The external contract only gained `## Lessons` in the PROGRESS template; nothing was renamed.
- Evidence: comparison with public playbooks 2026-12-19 (user approved the proposals): Anthropic, effective harnesses for long-running agents (each session reads the progress file and git log and runs a basic end-to-end test before new work) https://anthropic.com/engineering/effective-harnesses-for-long-running-agents ; Compound Engineering (capture what you learned so the next plan reads it) https://github.com/EveryInc/compound-engineering-plugin ; agent-skills (a table of common excuses with counter-arguments in every skill) https://github.com/addyosmani/agent-skills ; Matt Pocock skills (a shared-language glossary) https://github.com/mattpocock/skills ; OpenSpec (built for brownfield) https://github.com/Fission-AI/OpenSpec . The 7.0.0 trial runs: the reviewer depended on a DESIGN.md that small and non-code jobs do not have, and setup had no guidance on committing separately.

## 7.0.0 (2026-12-19)
- Changed: Every agent-facing instruction is now in English: the stage procedures, SKILL.md, the four document templates, the global and project instruction templates, AGENT_SETUP.md, AGENTS.md, UPKEEP.md, hook messages, the plugin description and llms.txt. Agents talk to the user and write document content in the user's language; template headings, ids and numbers stay as they are. The Korean page and README stay Korean; the page's per-stage check lists are Korean translations kept in `catalog/playbook.json` (`checks`, `finish`), and the build fails if their item count differs from the procedure's 'Before you finish' list.
- Tell outside: the template section headings changed (external contract). PLAN: 0. 개요 → 0. Overview, 1. 기대와 어려움 → 1. Expectations and difficulties, 2. 근원 니즈 → 2. Root needs, 3. 조사 결론 → 3. Study conclusions, 4. 항목 목록과 일정 → 4. Items and schedule, 5. 링크 → 5. Links. DESIGN: 1. 전체 아키텍처 → 1. Architecture, 2. 기능 설계 → 2. Feature design, 3. 바뀐 곳 → 3. Changes, 4. 운영과 수명주기 → 4. Operations and lifecycle. PROGRESS: 지금 현황 → Current status, 항목 진도 → Item progress, 작업 → Tasks, 검증 → Verification, 보안 점검 → Security check, 완성한 것 → Done, 운영 점검 → Operations check. Paths, section numbers, `id:` and N/R/T/O numbers are unchanged. Rules elsewhere that quote the Korean headings need updating.
- To do: plugin → `claude plugin update project-playbook`. Copied files → replace the `playbook` skill folder, `.claude/agents/reviewer.md` and the hooks with this edition. Project documents in progress → optional: rename the headings with the table above (content stays). Old Korean headings still work, because the procedures refer to sections by number and meaning. Change the instruction file line `- 플레이북: <version>` to `- Playbook: 7.0.0`.
- Migration: rename headings only if you want (table above); never translate content the user wrote.
- Evidence: user request 2026-12-19 (agent-facing instructions in English; the explanation stays on the Korean page). The comparison with other public playbooks the same day found the Korean-only text limits who can use it.

## 6.0.3 (2026-12-19)
- 바뀐 것: 프로젝트 지시 파일을 쓰는 에이전트에 맞춰 하나만 만든다(Claude Code만 쓰면 CLAUDE.md, 그 밖이나 여럿이면 AGENTS.md, 이미 있는 쪽에 합침). 예전에는 늘 AGENTS.md를 만들고 Claude Code면 CLAUDE.md에 `@AGENTS.md` 한 줄을 더 만들었다. 시작하기 순서를 A 에이전트에게 맡기기, B 직접 설치로 바꿈.
- 해야 할 것: 플러그인 → 업데이트. 복사해 쓰는 사람 → `skills/playbook/stages/setup.md`를 새 판으로. 진행 중인 프로젝트 → 없음(이미 둔 AGENTS.md와 `@AGENTS.md` 한 줄짜리 CLAUDE.md는 그대로 둬도 된다. 정리하려면 Claude Code 2.1.277 이상에서 한 줄짜리 CLAUDE.md를 지운다).
- 옮기는 법: 없음.
- 근거: 사용자 요청 2026-12-19(불필요한 파일을 만들지 않게, 에이전트에게 맡기기를 먼저). Claude Code는 CLAUDE.md가 없으면 AGENTS.md를 읽는다(2.1.277 이상): https://code.claude.com/docs/en/memory.md#agents-md

## 6.0.2 (2026-12-19)
- 바뀐 것: 단계 규칙을 절차 파일 한 곳에: 각 `stages/*.md` 끝의 '끝내기 전 확인'(만들기·검증은 '마일스톤·프로젝트 끝에 확인'도) 목록을 화면이 그대로 읽는다(catalog의 checks·finish와 sync 테스트를 없앰, 문장은 그대로라 화면에 저장한 체크도 그대로). 화면이 단계 수에 기대지 않게(문장의 "여섯", 6칸 고정 단계 지도, 템플릿에 직접 쓴 상자·범례를 catalog로). 다크 모드 체크박스 색, 휴대폰 코드 상자의 복사 버튼 자리, 오래된 브라우저(light-dark 미지원)의 색.
- 해야 할 것: 플러그인 → 업데이트. 복사해 쓰는 사람 → `skills/playbook/stages/`를 새 판으로 바꿈(규칙은 같고 끝에 확인 목록이 붙음). 진행 중인 프로젝트 문서 → 없음.
- 옮기는 법: 없음. 플레이북을 고치는 사람은 화면 체크 항목을 catalog가 아니라 절차 파일의 '끝내기 전 확인'에서 고친다.
- 근거: 구조 점검 2026-12-19(사용자 요청 "고치거나 더해도 UI·구조가 흔들리지 않나, 너무 복잡하지 않나"): 같은 규칙을 절차 파일·catalog·README 세 곳에 씀, 복사본에서 단계를 하나 더하자 build와 검사는 통과했는데 단계 지도가 6칸 고정이라 새 칸이 혼자 떨어지고 "여섯 단계"가 다섯 곳에 남음. light-dark() 지원은 Chrome 123·Safari 17.5·Firefox 120부터: https://github.com/mdn/browser-compat-data/blob/main/css/types/color.json

## 6.0.1 (2026-12-19)
- 바뀐 것: claude.ai 대화에서 쓰는 길(릴리스마다 붙는 playbook.zip, 늘 최신을 가리키는 주소). 계정용 사본은 `node build.js --account`가 만들고 공개 스킬 규격에 없는 머리말 줄(argument-hint 등)과 description의 < >를 검사로 막는다.
- 해야 할 것: 플러그인 → 업데이트(바뀐 절차 없음). claude.ai → 옛 playbook-* 스킬을 지우고 playbook.zip 하나를 올림. 복사해 쓰는 사람·진행 중인 프로젝트 문서 → 없음('플레이북' 줄은 고쳐도 되고 그대로 둬도 됨).
- 옮기는 법: 없음.
- 근거: 사용자 지적 2026-12-19: 다른 사람이 쓸 때 zip을 손으로 만들어 올리는 것은 너무 수동적. gitleaks 8.28.0 로컬 실행(2026-12-19, 전체 기록) 결과 비밀값 없음(저장소는 GitHub 비밀값 검사·푸시 보호가 켜져 있어 CI 검사는 따로 두지 않음). 사용자 보고 2026-12-19: 6.0.0으로 만든 zip이 계정에 안 올라감. 공개 규격 검사기(agentskills skills-ref)는 규격 밖 머리말 줄을 오류로 본다: https://github.com/agentskills/agentskills/blob/main/skills-ref/src/skills_ref/validator.py

## 6.0.0 (2026-12-19)
- 바뀐 것: 스킬 여섯 개(playbook-setup 등)를 `playbook` 하나로 합침: `/playbook setup|define|study|design|build|retro`로 부르고, 단계 절차는 `skills/playbook/stages/`, 템플릿은 `skills/playbook/assets/` 한 곳. 단계를 여섯 개로(세팅 → 정의 → 조사 → 설계 → 만들기·검증 → 회고). 옛 4 항목 나누기 + 5 설계는 '설계', 옛 6 만들기 + 7 검증 + 8 내보내기는 '만들기·검증'(끝에 검증과 내보내기), 명령·뼈대는 '세팅'으로. 단계 번호를 없앰(번호는 계획서 장 번호에만). 버전 관리: 이 형식, 프로젝트 지시 파일 '플레이북' 줄, 고정 주소(버전 태그), AGENT_SETUP.md '업데이트'. 빠른 검사 훅은 사용자가 승인한 명령만 돌림. 다른 에이전트 설치(`npx skills add`)가 되도록 스킬 머리말을 따옴표로. 설치 없이 세팅해도 리뷰어를 복사. 작은 일의 끝(커밋, 완료 검사와 결과를 PR 설명에). 화면은 바깥 글꼴을 받지 않고, 저장소 작업 흐름이 검사·태그·화면 공개를 맡음. 플레이북 자신의 정기 점검 UPKEEP.md.
- 바깥에 알릴 것: 템플릿 경로가 `skills/playbook/assets/PLAN.md`(STUDY·DESIGN·PROGRESS 같음)로, 설치 없이 세팅의 시작 파일이 `skills/playbook/stages/setup.md`로 바뀜. 이 경로를 가리키는 바깥 규칙은 고쳐야 함. 장 제목·머리말 id·번호는 그대로.
- 해야 할 것: 플러그인 → `claude plugin update project-playbook`. 부르는 법이 `/playbook-build` → `/playbook build`로 바뀜. 계정이나 다른 곳에 올려 둔 옛 스킬 여섯 개는 지우고 `playbook` 하나를 올림. 빠른 검사를 켜 둔 프로젝트는 다음 턴 끝에 훅이 알려 주는 승인 줄을 `~/.claude/fast-check-approved`에 한 번 더함. 복사해 쓰는 사람 → 옛 `playbook-*` 폴더 여섯 개를 지우고 새 판 AGENT_SETUP.md의 2·3을 다시(`playbook` 폴더 하나, 리뷰어, 훅). 진행 중인 프로젝트 문서 → 바뀌는 것 없음. 프로젝트 지시 파일에 `- 플레이북: 6.0.0` 줄을 더함.
- 옮기는 법: 계획서·설계서·진행표의 장 제목과 번호(N/R/T/O)는 그대로라 문서는 옮기지 않음. 지시 파일에 옛 스킬 이름(`playbook-build` 등)을 적었다면 `/playbook build`로 고침. 문서나 지시 파일에 옛 단계 번호를 적어 두었다면 이렇게 읽음: 0~2 → 정의, 3 → 조사, 4·5 → 설계, 6·7·8 → 만들기·검증, 5의 명령·뼈대 → 세팅. 화면의 체크 상태는 단계가 바뀌어 새로 시작됨.
- 근거: 실제 사건(2026-12-18 점검, 2026-12-19 사용자 지적: 파일이 여러 개인 다른 스킬도 하나로 올리는데 여섯 개로 나뉘어 올리고 지우는 일이 여섯 번): `npx skills add`가 머리말 `description: … (setup): set up …`을 YAML 오류로 보고 스킬 6개를 모두 건너뜀. 화면은 9칸인데 스킬은 6개이고, 옛 5단계 설명이 다른 단계의 2~4배. 빠른 검사 훅이 저장소 파일의 명령을 묻지 않고 실행. 붙여 넣는 문장이 늘 최신 main을 따름. 원문 확인: YAML 1.2.2 "Plain scalars must never contain the ': ' and ' #' character combinations" https://github.com/yaml/yaml-spec/blob/main/spec/1.2.2/spec.md ; GitHub Pages 사용자 작업 흐름 https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages . 시운전: 아래 PR 설명.

## 5.2.0 (2026-12-18)
- 바뀐 것: 운영과 수명주기(새 단계 없이). 계획서 0장 '운영'·'관련 법령·약관', 설계서 4장 '운영과 수명주기'(낡는 것 O-번호), 검증의 운영 리허설, 내보내기의 운영 순환, 진행표 '운영 점검' 표, 조사에서 법령 현행 원문 확인과 보안 점검 S6.
- 해야 할 것: 플러그인 → 업데이트. 복사해 쓰는 사람 → 절차 다시 복사. 진행 중인 프로젝트 문서 → 계속 운영하는 것만 설계서에 `## 4. 운영과 수명주기`, 진행표에 `## 운영 점검` 표, 보안 점검 표에 S6 줄.
- 옮기는 법: 템플릿의 새 절을 그대로 더함. 기존 내용은 그대로.
- 근거: Vogels https://queue.acm.org/detail.cfm?id=1142065 ; Google SRE PRR https://sre.google/sre-book/evolving-sre-engagement-model/ ; toil https://sre.google/sre-book/eliminating-toil/ ; Sculley 외 https://proceedings.neurips.cc/paper/2015/file/86df7dcfd896fcaf2674f757a2463eba-Paper.pdf ; Majors https://www.infoq.com/articles/observability-driven-development/ ; 피트니스 함수 https://oreilly.com/library/view/building-evolutionary-architectures/9781491986356/ch02.html ; GDPR 5(1)(e) https://www.legislation.gov.uk/eur/2016/679/article/5 ; NIST SSDF PO.1·PW.4.4 https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-218.pdf . 통제 연구는 찾지 못함. 시운전 두 번에서 리허설이 실제 결함을 찾음.

## 5.1.1 (2026-12-18)
- 바뀐 것: 빠른 검사 훅이 이어진 턴(stop_hook_active)에서는 다시 막지 않음. 리뷰어는 통과한 증거(명령과 출력)를 확인. 회고에서 한 번도 채우지 않은 칸을 삭제 후보로. 독립성 금지어를 낱말 경계로. 스킬은 슬래시로만 부름(슬래시가 없는 에이전트는 절차 이름을 말함).
- 해야 할 것: 플러그인 → 업데이트. 복사해 쓰는 사람 → 훅과 절차 다시 복사.
- 옮기는 법: 없음.
- 근거: 훅 가이드 https://code.claude.com/docs/en/hooks-guide ; 스킬 작성 가이드 https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices ; https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html

## 5.1.0 (2026-12-18)
- 바뀐 것: 보안 점검(새 단계 없이): 계획서 0장 '지킬 것'과 보안 수준, 프로젝트 지시 파일 '보안 검사' 명령, 진행표 '보안 점검' 표 S1~S5. 다른 체계의 규칙은 더하기만 따름, 세팅 점검 표, README '바깥 약속' 표와 독립성 검사.
- 해야 할 것: 플러그인 → 업데이트. 진행 중인 프로젝트 문서 → 계획서 0장에 '지킬 것' 한 줄, 진행표에 `## 보안 점검` 표, 프로젝트 지시 파일에 '보안 검사' 줄.
- 옮기는 법: 템플릿의 새 줄·표를 더함.
- 근거: https://top10.owasp.org/2025/0x00_2025-Introduction/ ; https://genai.owasp.org/top-10-for-agentic-applications-2026/ ; https://csrc.nist.gov/projects/ssdf . 실제 사건: 바깥 규칙이 템플릿 경로·장 번호를 가리키는데 고정 목록이 없었음.

## 5.0.2 (2026-12-18)
- 바뀐 것: 코드 없는 결과물의 구성·양식은 계획서 4장 한 곳에만(폴더마다 안내 문서를 두지 않음).
- 해야 할 것: 진행 중인 프로젝트 문서 → 폴더 안내 문서가 있으면 내용을 계획서 4장으로 옮김.
- 옮기는 법: 옮긴 뒤 안내 문서를 지움(사람 확인).
- 근거: 실제 사건: 안내 문서 8개가 계획서와 같은 내용을 다시 써 용어를 바꿀 때마다 따로 고쳐야 했음.

## 5.0.1 (2026-12-18)
- 바뀐 것: 계획서 0장 큰 일정을 '마일스톤'으로, 진행표 검증 표는 R-번호로만 가리킴, 회고 소제목 '플레이북으로 되돌리기'.
- 해야 할 것: 진행 중인 프로젝트 문서 → 표 머리 이름만 맞춤(선택).
- 옮기는 법: 없음.
- 근거: 실제 사건: 용어 표 규칙과 어긋난 곳과 끊긴 참조.

## 5.0.0 (2026-12-18)
- 바뀐 것: 스킬 이름을 playbook-setup·define·study·design·build·retro로(옛 project-setup·define·study·plan·loop·retro), '계획 문서' → '프로젝트 문서', '개발 목록' → '항목 목록'. README '용어' 표.
- 해야 할 것: 플러그인 → 업데이트. 복사해 쓰는 사람 → 옛 `project-*` 폴더를 지우고 새로 복사. 지시 파일의 옛 스킬 이름을 고침.
- 옮기는 법: 이름 바꾸기만. 문서 내용은 그대로.
- 근거: 실제 사건: '계획'이 세 가지 뜻으로 쓰여 헷갈림.

## 4.0.0 (2026-12-18)
- 바뀐 것: 이름을 project_settings → project_playbook으로(저장소, 플러그인 project-playbook).
- 해야 할 것: 플러그인 → `claude plugin uninstall project-settings` 뒤 새 이름으로 설치.
- 옮기는 법: 없음(옛 주소는 GitHub가 넘겨 줌).
- 근거: 담긴 것이 설정값이 아니라 일하는 순서·문서 양식·검사 장치.

## 3.1.0 (2026-12-18)
- 바뀐 것: 코드 없는 결과물 길, 프로젝트 문서 원본은 한 곳('사본' 줄), 템플릿 머리말 id, 기록 도구는 '연결돼 있으면'만, 전역 지시 '# 연동'.
- 해야 할 것: 진행 중인 프로젝트 문서 → 문서마다 머리말 `id:`를 더함.
- 옮기는 법: id는 한 번 만들고 바꾸지 않음.
- 근거: 실제 사건: 같은 단계·양식이 다른 곳에 두 벌로 쓰였음.

## 3.0.0 (2026-12-17)
- 바뀐 것: 계획 문서를 PLAN·STUDY·DESIGN·PROGRESS 네 개로, 번호 N-1·R-01·T-01.
- 해야 할 것: 진행 중인 프로젝트 문서 → PLAN.md 하나를 네 문서로 나눔.
- 옮기는 법: 목록은 PLAN 4장, 설계는 DESIGN, 진도는 PROGRESS로.
- 근거: 계획(약속)과 진도(작업 일지)를 나눠 항목이 많아도 읽히게.

## 2.x 이하 (2026-12-16 ~ 17)
- 바뀐 것: 2.3.0 시작 방법 두 길(A 설치, B 에이전트에게 맡기기). 2.2.0 화면 순서, 에이전트 중립 용어. 2.1.0 플러그인·스킬 묶음, 작은 일 경로, 훅. 2.0.0 단계 재구성. 1.x 첫 판.
- 해야 할 것: 3.0.0 이상으로 새로 세팅.
- 옮기는 법: 없음.
- 근거: 각 판의 PR 설명.
