# Setup: a place where an agent can work and prove its work

Once per project, after design, when it is known what the work needs. Called earlier, do what can already be decided. Merge into files that exist, never overwrite them. Before changing anything, show in one table what goes where and what is left for the user, and get a yes, unless design already got it.

1. **Commands.** An agent can only prove what it can run. Find or make these, try each one, and write them into the instruction file.
   - *Run* · *Full check* (tests, types, lint; the same as CI) · *Single test* · *Security check* (secrets, known holes in dependencies; part of the full check) · *Try it like a user* (a driven browser; replayed input for a game).
   - Keep what they print short: one line when all is well, the failing part when not. An agent reads everything that is printed.
   - What does not exist and is not worth making gets "none: <reason>".
   - For a result without code there is one line instead, *Completion check*: the list of yes/no questions, and that someone who has not seen the conversation goes through it.
2. **A skeleton that runs.** New project: the smallest one on which these commands really run. If the tools are not chosen yet, propose those that show mistakes without a person looking: a typed language, tests that need no screen, the usual test runner. The user decides. Mark a placeholder test as disposable. Existing codebase: use the commands it has and do not restructure it.
3. **Instruction file.** Complete it (none yet: make it as `stages/define.md` says, 'The instruction file'). 'Only written here' takes what the files do not show: decisions, old patterns not to copy, traps. If another system that the user relies on wants lines in it, gather them under `## Integrations`. Leave out what is already said; a line that would change the stages, the documents or what counts as done is for the user to decide.
4. **Permissions.** An instruction asks; a permission rule enforces. In the agent's settings for this project: no reading of secret files; no editing of the files that switch safeguards off; ask before push, before changing the permissions themselves, and before every command of this project that is hard to undo (deploy, migrate, delete, publish, send). Claude Code: merge `assets/claude-code-settings.project.json` into `.claude/settings.json` and add those commands to `ask`, for example `Bash(npm run deploy *)`.
5. **Checks that run by themselves.** CI with the same full check, where the repository's host has CI. For Claude Code with this playbook's hooks, offer the fast check if a type check or lint takes seconds: its one-line command goes into `.claude/fast-check` (no tests in it, or writing the failing test first gets blocked). The hook then prints an approval line, which the user adds to `~/.claude/fast-check-approved` themselves.
6. **Room to work side by side** (pace: together). Every agent needs its own copy of the project, made from the latest commit (a git worktree or a branch). Make one and run the full check in it: what git ignores (local settings, installed packages) is missing there, so write down how to get it. Copies must not share a port, a database or an outside account. In Claude Code the settings file above makes copies start from the current commit instead of the default branch.
7. **Recommend, do not change**: switch off plugins and connections this project does not use, since each one takes up the agent's attention; protect the main branch when others work on it or rely on it.
8. **Commit** setup by itself, before the first task, so that it can be looked at and undone apart from the work.

At the end, show one table: each command, the permissions, the instruction file, the documents folder, CI; and for each present, missing (why), or does not apply.

Next: `stages/build.md`.

## Before you finish

- Every command in the instruction file was run once here and works; what is missing has a reason.
- Reading secrets and switching off safeguards are blocked by permission rules; push and everything hard to undo asks first.
- The instruction file holds the 1-3-9, the project lines, the commands and the working rules, and says nothing twice.
- If the pace is together: a second copy was made from the latest commit and the full check passed in it.
- Setup is a commit of its own; nothing that existed was overwritten or restructured.
