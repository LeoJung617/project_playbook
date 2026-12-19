# Design (item list, feature design, tasks)

1. Read PLAN.md sections 0-3 and STUDY.md.
2. Split into items: cut the item list into thin feature units the user can check. One item = one session = one PR. If the deliverable is not code, one piece of writing or one deliverable is one item. Each item has an R-number, what, basis (N-number), completion criteria (pass/fail), priority (must / nice to have / later), and target date.
3. The first item (R-01) is the thinnest version that runs end to end through the riskiest hypothesis (the 'build new' conclusion from study, if any).
4. Calculate and show whether the 'must' items alone fit before the deadline, leaving a schedule buffer agreed with the user (skip it when there is no deadline). Put the riskiest items early. Fill the 'Release' line: how it goes out, who approves, how to undo it (roll back, unpublish, correct) and what is checked right after it goes out. After the user confirms, write PLAN.md section 4.
5. Design doc: if the deliverable is not code, do not create DESIGN.md (structure and format go into 'what' and the completion criteria of the items in PLAN.md section 4). Read only the O-number note at the end of this step and go to 6. If the project documents folder has no DESIGN.md, copy `assets/DESIGN.md` from this skill folder and give it a new front-matter id. Write section 1 architecture (for an existing codebase, first the current code as it is) and section 2 feature design per R-number. Write down to behavior level only, not code level (files, functions). If a check cannot decide it, 'Human check: yes'. If the PLAN.md section 0 security level is 'high', write trust boundaries in section 1. If PLAN.md section 0 operations is 'ongoing', write in section 4 what goes stale over time (systems, data, external standards) as O-numbers: the signal that it is stale, check cycle, how to update and who approves. If a new mechanism to watch the signal (a check, an alert) or a new update procedure is needed, add it as an R item in PLAN.md section 4 ('must' if needed before the first check date, 'nice to have' if a manual check can cover it). For an ongoing non-code deliverable, write what goes stale (figures, links, laws) in the same O-number table above 'Operations check' in PROGRESS.md.
6. If there is no PROGRESS.md, copy `assets/PROGRESS.md` and give it a new front-matter id. For each R write one 'Item progress' row and tasks T-01... as a checklist with dates. Do not copy completion criteria; refer to the R-number.
7. If the run and check commands and the skeleton do not exist yet, do 'This project' of `/playbook setup` before building. After the first item, look at the result and review the list again.

## Common excuses

- "Split it by layer first: data, server, screen." → The user cannot check a layer. Cut thin slices that each run end to end.
- "Start with the easy items to build momentum." → R-01 goes through the riskiest hypothesis so problems show early.
- "Decide files and functions now to save time later." → Code-level decisions are made when the item is built; written here they go stale.

## Before you finish

- Items are thin feature units the user can check (vertical slices). One item = one session = one PR.
- The first item (R-01) is the thinnest version that runs end to end through the riskiest hypothesis. Seeing it run early, adjust the rest of the list.
- Each item's completion criteria can be judged pass/fail. What a check cannot decide is marked 'human check'.
- Priority (must / nice to have / later) and target dates are attached, with a schedule buffer, and the 'Release' line (how it goes out, approver, how to undo, check right after) is filled. When the deadline slips, drop 'later' items before moving dates. When the list grows or changes later, the added/changed date is written in place.
- DESIGN.md section 1 architecture: major parts and connections, data flow, technologies and external services used. No folder structure or implementation details.
- If the PLAN.md section 0 security level is "high", DESIGN.md section 1 has trust boundaries: where external input enters, where secrets live, who can do what.
- DESIGN.md section 2 feature design: per R-number, the usage flow, input and output, rules and exceptions, stored data, how the completion criteria are checked. Code level (files, functions) is decided when that item is built.
- If ongoing, DESIGN.md section 4 operations and lifecycle: what goes stale over time (systems: end of support for dependencies, runtimes, external APIs / data: create → keep → update → retention limit → delete, backup and restore / external standards: tracked lists, thresholds, prices, laws) is written as O-numbers with the stale signal, check cycle, how to update and who approves. A new mechanism to watch the signal (check, alert) or a new update procedure is added as an R item in PLAN.md section 4 ('must' if needed before the first check date, 'nice to have' if a manual check can cover it). External standard values are kept out of code and tests, as settings or data.
- PROGRESS.md: per R, tasks T-01... are split into a checklist with dates. Completion criteria are not copied; the R-number is referenced.
