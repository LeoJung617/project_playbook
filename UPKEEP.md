# Playbook upkeep (UPKEEP)

This playbook is itself kept running, so it is looked after the way it asks other projects to be, and this file is its OPERATE.md. What a guard can refuse, the build, the tests and CI refuse at every change; the checks here are for what they cannot see. What goes stale has an O-number, its sign is looked for in every check, and only changes that a human approved are made. Each check asks: does it still serve its purpose, does it still work, did what it relies on change, is there a better way. The result is a GitHub issue that says what was looked at, what was found, why something should change and what is proposed. One scheduled run (see 'Scheduled run': every Sunday morning it does the check and then tells the owner the result in chat) only needs to be pointed at this file. The schedule, the prompt and the procedure live only here.

## Parts of each check

| Part | What it asks | O-numbers |
| --- | --- | --- |
| 0. Still on purpose | Does it still serve the Why and Whats of the 1-3-9 in AGENTS.md? | O-6 |
| 1. Still working | Does what exists still work as written? | O-1, O-5 |
| 2. What it relies on | Did a source, a tool or an agent feature this playbook relies on change? | O-2, O-3 |
| 3. A better way | Is there a better way, from official documentation and current practitioners? | O-4 |

## What goes stale

| O | What | Stale signal | Cycle | How to update and who approves |
| --- | --- | --- | --- | --- |
| O-6 | The purpose: the 1-3-9 Principle in AGENTS.md and its grounds in PRINCIPLE-LOG.md | A stage, template or rule that goes against a line or serves none; a trial, comparison or issue where the real reason was not met; the total size of `skills/playbook/` grew since the last check with nothing removed | weekly (what changed since the last check), quarterly (everything) | Propose to fix or delete, not to add around it. Repository owner approves |
| O-1 | Install paths: the two install commands in README, the release zip for claude.ai, the sentence that hands the playbook to an agent; the tool names and menu paths next to them (README and `start` in the catalog) | Running them as written in an empty folder fails or warns; a tool was renamed or ended, or a menu moved, in its maker's official documents | weekly | A fixing PR. Repository owner approves |
| O-5 | The playbook itself: `node build.js`, the tests, and the latest trial rows in `eval/TASKS.md` | The build or a test fails on main, or the last trial is older than the latest minor version | weekly | A fixing PR. Repository owner approves |
| O-2 | Evidence: `sources` in `catalog/playbook.json` | A new edition, a broken link, changed or retracted content | weekly (links), quarterly (content) | Propose the rows to change and new links. Repository owner approves |
| O-3 | Agent features: skill front-matter format and automatic invocation, hook input and output, permission settings format, starting several agents and giving each its own copy (worktree settings), scheduled runs, slash invocation, where chat apps keep instructions | The official changelog shows a feature this playbook uses changed or was removed | weekly | A PR to match. Repository owner approves |
| O-4 | Way of working: stages, checks, principles | A new approach confirmed in the original from the sources below, or something models now do by default so it no longer needs an instruction | skim weekly, change with the next version | Propose as add/remove candidates. Repository owner approves |

## Sources for improvements (O-4)

Not a fixed list of people. Two kinds of sources:
- Fixed: the official documentation of the agents in use (best practices, changelogs, engineering posts), and standards bodies (OWASP, NIST) for security.
- Current practitioners: found again at every check. Search for recent (last 6 months) writing on AI agent workflows, agent security and project practice that other practitioners or official sources cite, and add a person or site to 'Current practitioners' below when at least one of their pieces was opened and confirmed useful. Remove an entry that had nothing new or useful in the last three months, or that is no longer active. Say in the check's issue what was added and removed, with the reason.

### Current practitioners
(updated by each check; starting entries, to be replaced as better ones appear)
- Simon Willison's blog (agent security, tool use)
- The generative AI coding series on martinfowler.com (spec-driven development, harnesses)
- Instruction file conventions of other agents (AGENTS.md, etc.)
- Addy Osmani's blog (AI coding workflow: specs first, small steps, review by another model or a fresh session; added 2026-12-20, issue 24)
- Dan Shapiro's blog (measured trials of how agents search and answer; added 2026-12-27, issue 46)

## Scheduled run

The schedule and what the run does live here, so the run can be set up again in any environment that can run an agent on a schedule with access to this repository (read, open issues). The scheduler's own prompt only points to this section.

| Run | When (Asia/Seoul) | Prompt to give the scheduler |
| --- | --- | --- |
| Weekly check | Every Sunday 05:30 | "In the repository LeoJung617/project_playbook, read UPKEEP.md on main and do the run 'Weekly check' in 'Scheduled run'." |

**Weekly check:** two parts in one run, in this order.

1. Check: follow 'Check procedure' below from start to end. The only output is the issue from step 5. Change nothing in the repository and open no PR. If today's issue already exists, do not open a second one; go on to the report.
2. Report: when the issue is open, tell the owner in chat, briefly and in their language: the issue link, the summary lines, each proposal in one line (what and why), and what they need to decide.

Always send the report, also when nothing changed. If the check could not be done or finished (UPKEEP.md missing on main, no access, an error), change nothing else and tell the owner in chat what failed, how far it got and what was not checked.

To move to another environment: create the run above with that prompt and time, give it access to this repository, then delete the old one.

## Check procedure

0. Still on purpose (O-6): compare what changed since the last check (at the first check of a quarter, everything) with each line of the 1-3-9, and read new trial rows and issues for reasons that were not met. If the weakest ground in PRINCIPLE-LOG.md has new results, propose the line to update.
1. Still working (O-1, O-5): in two temporary folders, run the README install commands as written, and start an empty project with the sentence that hands the playbook to an agent. Download the release zip. Run `node build.js` and `node --test test/*.test.js` on main. Record failures and warnings as they are.
2. What it relies on (O-2): open every link in `sources`. Record those that do not open or have a new edition. At the first check of a quarter, also reread the content and check the playbook's quotes still hold.
3. What it relies on (O-3): read the official changelogs of the agents in use since the last check date and see whether the O-3 features changed.
4. A better way (O-4): refresh 'Current practitioners' as described above, then skim the fixed sources and the current practitioners since the last check date. Propose only what you confirmed by opening the original. If you could not open it, say so and do not propose it.
5. Open one GitHub issue titled `정기 점검 YYYY-MM-DD` (the date where the owner lives) with the label `upkeep`, written in the owner's language and in plain words, in this order:
   - Summary: one line per question above, each with the answer (fine / what changed / how many proposals).
   - What was looked at and what was found: one row per thing checked (what, how, result). Say plainly what could not be checked and why.
   - Proposals: one block each, with **what was looked at**, **what was found** (with the link), **why it should change** (what goes wrong or stays out of date if it is left: the reader or agent gets a wrong number, a dead link, a step that no longer works), **what to change** (files and the change in one or two lines), and **version impact** (patch / minor / major). For a removal, say why it is no longer needed. Something that was found but needs no change goes under 'found', not under proposals.
   - What the owner decides: one line per proposal (pick / skip).
   If nothing changed, the issue says so in the summary and has no proposals. Do not change rules, skills or the page, and do not open a PR.
6. Only proposals the repository owner picks in the issue are fixed in later work, following the rules in AGENTS.md (evidence, CHANGELOG, trial run). The issue is closed when every proposal is picked or skipped.

## Check log

From 2026-12-20 each check is an issue with the label `upkeep` (see step 5). Earlier checks:

| Date | Still working (O-1, O-5) | What it relies on (O-2, O-3) | A better way (O-4; practitioners added / removed) | PR |
| --- | --- | --- | --- | --- |
| 2026-12-18 | `npx skills add` failed (skill front matter) → fixed in 6.0.0 | unchanged | 0 | 6.0.0 PR |
