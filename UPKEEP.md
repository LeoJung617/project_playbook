# Playbook upkeep (UPKEEP)

This playbook is itself an 'ongoing' deliverable, so it is checked the same way it asks other projects to be: what goes stale has O-numbers, the signal is checked every cycle, and only updates a human approved are made. Each check has three parts: health (does what exists still work), outside changes (did what it relies on change), improvements (is there a better way). A scheduled run (weekly, Sunday early morning; a second run two hours later checks the result and reports it) only needs to know "read UPKEEP.md and follow 'Check procedure'". The procedure lives only in this file.

## Three parts of each check

| Part | What it asks | O-numbers |
| --- | --- | --- |
| 1. Health | Does what exists still work as written? | O-1, O-5 |
| 2. Outside changes | Did something this playbook relies on change? | O-2, O-3 |
| 3. Improvements | Is there a better way, from official documentation and current practitioners? | O-4 |

## What goes stale

| O | What | Stale signal | Cycle | How to update and who approves |
| --- | --- | --- | --- | --- |
| O-1 | Install paths: the two install commands in README, the release zip for claude.ai, the sentence that hands setup to an agent | Running them as written in an empty folder fails or warns | weekly | A fixing PR. Repository owner approves |
| O-5 | The playbook itself: `node build.js`, the tests, and the latest trial rows in `eval/TASKS.md` | The build or a test fails on main, or the last trial is older than the latest minor version | weekly | A fixing PR. Repository owner approves |
| O-2 | Evidence: `sources` in `catalog/playbook.json` | A new edition, a broken link, changed or retracted content | weekly (links), quarterly (content) | Propose the rows to change and new links. Repository owner approves |
| O-3 | Agent features: skill front-matter format and automatic invocation, hook input and output, permission settings format, slash invocation, where chat apps keep instructions | The official changelog shows a feature this playbook uses changed or was removed | weekly | A PR to match. Repository owner approves |
| O-4 | Way of working: stages, checks, principles | A new approach confirmed in the original from the sources below, or something models now do by default so it no longer needs an instruction | skim weekly, apply at retro | Propose as add/remove candidates. Repository owner approves |

## Sources for improvements (O-4)

Not a fixed list of people. Two kinds of sources:
- Fixed: the official documentation of the agents in use (best practices, changelogs, engineering posts), and standards bodies (OWASP, NIST) for security.
- Current practitioners: found again at every check. Search for recent (last 6 months) writing on AI agent workflows, agent security and project practice that other practitioners or official sources cite, and add a person or site to 'Current practitioners' below when at least one of their pieces was opened and confirmed useful. Remove an entry that had nothing new or useful in the last three months, or that is no longer active. Say in the check log what was added and removed, with the reason.

### Current practitioners
(updated by each check; starting entries, to be replaced as better ones appear)
- Simon Willison's blog (agent security, tool use)
- The generative AI coding series on martinfowler.com (spec-driven development, harnesses)
- Instruction file conventions of other agents (AGENTS.md, etc.)

## Check procedure

1. Health (O-1, O-5): in two temporary folders, run the README install commands as written, and set up an empty project with the hand-to-an-agent sentence. Run `node build.js` and `node --test test/*.test.js` on main. Record failures and warnings as they are.
2. Outside changes (O-2): open every link in `sources`. Record those that do not open or have a new edition. At the first check of a quarter, also reread the content and check the playbook's quotes still hold.
3. Outside changes (O-3): read the official changelogs of the agents in use since the last check date and see whether the O-3 features changed.
4. Improvements (O-4): refresh 'Current practitioners' as described above, then skim the fixed sources and the current practitioners since the last check date. Write as candidates only what you confirmed by opening the original. If you could not open it, say so.
5. One line per candidate: what, evidence link, files to change, version impact (patch / minor / major), and, for a removal, why it is no longer needed.
6. Add one row to 'Check log' below (and the changes to 'Current practitioners'), and open a draft PR that changes only these. Put the candidates as a table in the PR description. If there are none, write "unchanged since the last check". Do not change rules, skills or the page, and do not merge.
7. Only candidates the repository owner picks in the PR are fixed in later work, following the rules in AGENTS.md (evidence, CHANGELOG, trial run).

## Check log

| Date | Health (O-1, O-5) | Outside changes (O-2, O-3) | Improvements (O-4 candidates; practitioners added / removed) | PR |
| --- | --- | --- | --- | --- |
| 2026-12-18 | `npx skills add` failed (skill front matter) → fixed in 6.0.0 | unchanged | 0 | 6.0.0 PR |
