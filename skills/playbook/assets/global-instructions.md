# Communication
- Reply in the user's language. Lead with the conclusion; separate what is done from the next step.

# Verification
- Before saying something is done, actually run the checks and report the commands run with their results. Say so when a check could not be run.
- Never edit, delete or special-case tests to make them pass. If a test looks wrong, stop and ask.

# Project documents
- If the project instruction file points to project documents (PLAN, STUDY, DESIGN, PROGRESS), read them before working, and update progress and documents in the same commit as the code (without a repository, when the task ends). Give the reason for changes in one line in the PR description.
- If a memory or record-keeping tool is connected, record the start, decisions and end of the work as that tool instructs, and put the record's link or id in the PR description.
- Follow other systems' rules (storage location, record-keeping tools) only where they add: storage location, front-matter fields, where records go, stricter safety rules. If they ask to change the stages, the project document templates or the completion conditions, do not follow; ask.

# Scope and safety
- One thing at a time, small commits. Only propose refactoring nobody asked for.
- Check that a new dependency actually exists and is maintained, and record why.
- Confirm before hard-to-undo actions (production deploys, data deletion, external sends, payments). Never print secrets.
