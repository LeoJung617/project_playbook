# Playbook upkeep (UPKEEP)

This playbook is itself an 'ongoing' deliverable, so it is checked the same way it asks other projects to be: what goes stale has O-numbers, the signal is checked every cycle, and only updates a human approved are made. A scheduled run (monthly) only needs to know "read UPKEEP.md and follow 'Check procedure'". The procedure lives only in this file.

## What goes stale

| O | What | Stale signal | Cycle | How to update and who approves |
| --- | --- | --- | --- | --- |
| O-1 | Install paths: the two install commands in README, the release zip for claude.ai, the sentence that hands setup to an agent | Running them as written in an empty folder fails or warns | monthly | A fixing PR. Repository owner approves |
| O-2 | Evidence: `sources` in `catalog/playbook.json` | A new edition, a broken link, changed or retracted content | monthly (links), quarterly (content) | Propose the rows to change and new links. Repository owner approves |
| O-3 | Agent features: skill front-matter format, hook input and output, permission settings format, slash invocation | The official changelog shows a feature this playbook uses changed or was removed | monthly | A PR to match. Repository owner approves |
| O-4 | Way of working: stages, checks, principles | A new approach confirmed in the original among the reading list below, or something models now do by default so it no longer needs an instruction | skim monthly, apply at retro | Propose as add/remove candidates. Repository owner approves |

## Reading list (O-4)

The repository owner edits this. At retro, delete what was not useful and add new ones.
- Official documentation of the agents in use: best practices, changelogs, engineering posts
- Simon Willison's blog (agent security, tool use)
- The generative AI coding series on martinfowler.com (spec-driven development, harnesses)
- OWASP GenAI Security Project, new editions of NIST secure software development guidance
- Instruction file conventions of other agents (AGENTS.md, etc.)

## Check procedure

1. O-1: in two temporary folders, run the README install commands as written, and set up an empty project with the hand-to-an-agent sentence. Record failures and warnings as they are.
2. O-2: open every link in `sources`. Record those that do not open or have a new edition. In the first month of a quarter, also reread the content and check the playbook's quotes still hold.
3. O-3: read the official changelogs of the agents in use since the last check date and see whether the O-3 features changed.
4. O-4: skim the reading list since the last check date. Write as candidates only what you confirmed by opening the original. If you could not open it, say so.
5. One line per candidate: what, evidence link, files to change, version impact (patch / minor / major), and, for a removal, why it is no longer needed.
6. Add one row to 'Check log' below, and open a draft PR that changes only that row. Put the candidates as a table in the PR description. If there are none, write "unchanged this month". Do not change rules, skills or the page, and do not merge.
7. Only candidates the repository owner picks in the PR are fixed in later work, following the rules in AGENTS.md (evidence, CHANGELOG, trial run).

## Check log

| Date | O-1 | O-2 | O-3 | O-4 candidates | PR |
| --- | --- | --- | --- | --- | --- |
| 2026-12-18 | `npx skills add` failed (skill front matter) → fixed in 6.0.0 | unchanged | unchanged | 0 | 6.0.0 PR |
