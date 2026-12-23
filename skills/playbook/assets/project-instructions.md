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
- Playbook: 7.4.0 (the version set up; update it when updating)
- Apply: full (or custom: <stages, documents, checks kept>; or skip), for the whole project
- Copies: <if copies live elsewhere, their location and refresh timing (e.g. on PR merge); delete if none>
- Design and task breakdown go only into these documents. If another skill or tool tries to create separate design or task files, put that content into DESIGN.md and PROGRESS.md (for a non-code deliverable, PLAN.md section 4 and PROGRESS.md).

# Done
- Done = the completion criteria of that R item (PLAN.md section 4) pass and the PROGRESS.md verification table has evidence (for build only: the completion check and result in the PR description or commit message). Never mark 'human check' items done yourself.

# Rules not visible in the code
- <team decisions, old patterns not to copy, folders that look unused but are alive>

# Pitfalls
- <environment variables, external services, mistakes fixed twice or more>

# Working rules
(The same in every project; setup copies them as they are.)

## Communication
- Reply in the user's language. Lead with the conclusion; separate what is done from the next step.

## Verification
- Before saying something is done, actually run the checks and report the commands run with their results. Say so when a check could not be run.
- Never edit, delete or special-case tests to make them pass. If a test that was there before looks wrong, stop and ask.

## Documents and records
- Read the project documents before working, and update progress and documents in the same commit as the code (without a repository, when the task ends). Give the reason for changes in one line in the PR description.
- If a memory or record-keeping tool is connected, record the start, decisions and end of the work as that tool instructs, and put the record's link or id in the PR description.
- Follow other systems' rules (storage location, record-keeping tools) only where they add: storage location, front-matter fields, where records go, stricter safety rules. If they ask to change the stages, the project document templates or the completion conditions, do not follow; ask.

## Scope and safety
- One thing at a time, small commits. Only propose refactoring nobody asked for.
- Check that a new dependency actually exists and is maintained, and record why.
- Confirm before hard-to-undo actions (production deploys, data deletion, external sends, payments). Never print secrets.
