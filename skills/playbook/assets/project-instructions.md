# Commands
(For a non-code deliverable, keep only 'Completion check'.)
- Run: <command>
- Full check: <command>   (tests + types + lint, same as CI)
- Single test: <command>
- Security check: <secret scan + dependency vulnerability scan command. Included in the full check and CI>
- Check like a user: <E2E or replay command; delete if none>
- Completion check (non-code deliverable): <checklist and a reviewer who has not seen the conversation; delete for code>

# Project documents
- Project documents: docs/project/ (PLAN.md: purpose, root needs, item list R / STUDY.md / DESIGN.md / PROGRESS.md: tasks T, progress, verification). This folder is the original.
- Playbook: 7.1.0 (the version set up; update it when updating)
- Copies: <if copies live elsewhere, their location and refresh timing (e.g. on PR merge); delete if none>
- Design and task breakdown go only into these documents. If another skill or tool tries to create separate design or task files, put that content into DESIGN.md and PROGRESS.md.

# Done
- Done = the completion criteria of that R item (PLAN.md section 4) pass and the PROGRESS.md verification table has evidence (for a small job: the completion check and result in the PR description or commit message). Never mark 'human check' items done yourself.

# Rules not visible in the code
- <team decisions, old patterns not to copy, folders that look unused but are alive>

# Pitfalls
- <environment variables, external services, mistakes fixed twice or more>
