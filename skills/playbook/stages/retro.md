# Retro (at a milestone or project end; during operations, every check cycle)

1. Collect: the added/changed dates in PLAN.md section 4 and actual completion dates against target dates and the buffer, risks in PLAN.md section 1 that happened or were missed, whether the release went as its 'Release' line said (and the cost and benefit estimate against what happened, if there was one), DESIGN.md '3. Changes', delays, 'differs' results and 'Lessons' in PROGRESS.md, updates and problems in PROGRESS.md 'Operations check', reasons left in PR descriptions (if a record-keeping tool is connected, its decision and result records), and the places a human corrected. For a non-code deliverable, collect from the review records in the verification table and the places a human corrected instead of PRs and the design doc.
2. Put each into one class.
   - A mistake fixed twice or more → one line in the project instruction file (if it repeats in three projects, a candidate for the playbook's working rules)
   - Something that must hold without exception → a permission rule or an automatic check (hook, CI)
   - A repeated procedure → a skill
   - An instruction or hook no longer needed → delete
3. Find stale instructions, references to missing files and conflicting instructions in the instruction files and add them (in Claude Code, `/doctor prompt-audit`). Also find fields and tables in the project documents that were never filled and add them as deletion candidates.
4. If operations are ongoing, look at DESIGN.md section 4 (for a non-code deliverable, the O-number table above 'Operations check' in PROGRESS.md): add missed changes as O-numbers, lengthen the cycle for rows that stayed 'unchanged' many times, and raise checks a human repeated by hand as candidates for automatic checks. When O-numbers change, record it with the date in DESIGN.md '3. Changes' (if none, PROGRESS.md 'Current status'). During operations, do only this step, briefly, every check cycle.
5. Show it as a table and apply only what the user confirms.

## Common excuses

- "Nothing went wrong, so skip the retro." → Look at the date gaps and the places a human corrected. They show what to change.
- "Add a rule for every problem." → Only a mistake fixed twice becomes a line. One-off problems do not.
- "Keep old instructions just in case." → Stale instructions cost context every session and conflict with new ones. Delete them.

## Before you finish

- Four classes: fixed twice → one line in the instruction file / must hold without exception → permission rule or automatic check / repeated procedure → skill / no longer needed → delete. Each line in PROGRESS.md 'Lessons' was put into a class or kept as it is.
- The gap between the PLAN.md deadline and the actual completion date was reviewed and the rule for setting the next schedule was adjusted.
- Stale instructions, references to missing files and conflicting instructions in the instruction files were looked for. Fields and tables in the project documents that were never filled were raised as deletion candidates.
- If operations are ongoing, DESIGN.md section 4 was updated: missed changes added as O-numbers, cycles lengthened for rows that stayed unchanged many times, checks repeated by hand raised as automatic-check candidates.
