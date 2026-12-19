# Retro (at a milestone or project end; during operations, every check cycle)

1. Collect: the added/changed dates in PLAN.md section 4 and actual completion dates against target dates, DESIGN.md '3. Changes', delays and 'differs' results in PROGRESS.md, updates and problems in PROGRESS.md 'Operations check', reasons left in PR descriptions (if a record-keeping tool is connected, its decision and result records), and the places a human corrected. For a non-code deliverable, collect from the review records in the verification table and the places a human corrected instead of PRs and the design doc.
2. Put each into one class.
   - A mistake fixed twice or more → one line in the project instruction file (if it repeats in three projects, a candidate for the global file)
   - Something that must hold without exception → a permission rule or an automatic check (hook, CI)
   - A repeated procedure → a skill
   - An instruction or hook no longer needed → delete
3. Find stale instructions, references to missing files and conflicting instructions in the instruction files and add them (in Claude Code, `/doctor prompt-audit`). Also find fields and tables in the project documents that were never filled and add them as deletion candidates.
4. If operations are ongoing, look at DESIGN.md section 4 (for a non-code deliverable, the O-number table above 'Operations check' in PROGRESS.md): add missed changes as O-numbers, lengthen the cycle for rows that stayed 'unchanged' many times, and raise checks a human repeated by hand as candidates for automatic checks. When O-numbers change, record it with the date in DESIGN.md '3. Changes' (if none, PROGRESS.md 'Current status'). During operations, do only this step, briefly, every check cycle.
5. Show it as a table and apply only what the user confirms.

## Before you finish

- Four classes: fixed twice → one line in the instruction file / must hold without exception → permission rule or automatic check / repeated procedure → skill / no longer needed → delete.
- The gap between the PLAN.md deadline and the actual completion date was reviewed and the rule for setting the next schedule was adjusted.
- Stale instructions, references to missing files and conflicting instructions in the instruction files were looked for. Fields and tables in the project documents that were never filled were raised as deletion candidates.
- If operations are ongoing, DESIGN.md section 4 was updated: missed changes added as O-numbers, cycles lengthened for rows that stayed unchanged many times, checks repeated by hand raised as automatic-check candidates.
