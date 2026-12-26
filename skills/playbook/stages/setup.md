# Setup: a place where an agent can work and prove its work

**Starts from:** DESIGN.md 1-3, PROGRESS.md 2 (what the tasks need, and the pace).
**Leaves:** commands and permissions in the instruction file and the agent's settings.

Once per project, after design, when it is known what the work needs. Called earlier, do what can already be decided. Merge into files that exist, never overwrite them. The user agrees first, usually with the design message: a short list of what goes where and what is left for them.

1. **Commands.** An agent can only prove what it can run. Find or make these, try each one, and write them into the instruction file.
   - *Run* · *Full check* (tests, types, lint; the same as CI) · *Single test* · *Security check* (secrets, known holes in dependencies; part of the full check) · *Try it like a user* (a driven browser; for a game, recorded input replayed with a fixed seed and time step, so that every run comes out the same).
   - Keep what they print short: one line when all is well, the failing part when not. An agent reads everything that is printed.
   - What does not exist and is not worth making gets "none: <reason>".
   - A text has mostly the *Completion check* (see the template). What a command can settle there too, such as its length, its links or the commands it quotes, stays a command.
2. **A skeleton that runs.** New project: the smallest one on which these commands really run. If the tools are not chosen yet, choose those that show mistakes without a person looking (a typed language, tests that need no screen, the usual test runner; in a game, rules kept apart from drawing), and name them in the design message. Mark a placeholder test as disposable. Existing codebase: use the commands it has and do not restructure it.
3. **Instruction file.** Complete it (none yet: make it as `stages/define.md` says, 'The instruction file'). 'Only written here' takes what the files do not show: decisions, old patterns not to copy, traps. If another system that the user relies on wants lines in it, gather them under `## Integrations`. Leave out what is already said; a line that would change the stages, the documents or what counts as done is for the user to decide.
4. **Tools and connections.** Go through the tasks and list what each needs that is not here yet: a connector or MCP server, a skill, a command line tool, an account. Use what is already there first; add only what a task needs, with the least access that does the job (reading only, one project). For each that is missing, tell the user in a line what it is for, what it could reach and how to connect it: signing in and paying are theirs, `(user)` tasks. Then try each one once with something harmless. Write into the instruction file which one to use for what, and what to do without it. Check S2 and S4 of PROGRESS.md section 6 now, not only before release.
5. **Permissions.** An instruction asks; a permission rule enforces. In the agent's settings for this project: no reading of secret files; no editing of the files that switch safeguards off; ask before push, before changing the permissions themselves, and before every command of this project that is hard to undo (deploy, migrate, delete, publish, send). Claude Code: merge `assets/claude-code-settings.project.json` into `.claude/settings.json` and add those commands to `ask`, for example `Bash(npm run deploy *)`; without this playbook's hooks, leave out its lines on `allow-test-edits` and `fast-check`.
6. **Checks that run by themselves.** CI with the same full check, where the repository's host has CI. For Claude Code with this playbook's hooks (it is installed as a plugin, or `protect-tests.sh` is in `.claude/hooks/`), offer the fast check if a type check or lint takes seconds: its one-line command goes into `.claude/fast-check` (no tests in it, or writing the failing test first gets blocked). The hook then prints an approval line, which the user adds to `~/.claude/fast-check-approved` themselves.
7. **Room to work side by side** (pace: together). Every agent needs its own copy of the project, made from the latest commit (a git worktree or a branch). Make one and run the full check in it: what git ignores (local settings, installed packages) is missing there, so write down how to get it. Copies must not share a port, a database or an outside account. In Claude Code the settings file above makes copies start from the current commit instead of the default branch.
8. **Recommend, do not change**: switch off plugins and connections this project does not use, since each one takes up the agent's attention; protect the main branch when others work on it or rely on it.
9. **Commit** setup by itself, before the first task, so that it can be looked at and undone apart from the work.

At the end, PROGRESS.md section 1 says what now runs and what is missing. Write to the user only if something is left for them to do.

Next: `stages/build.md`.

## Before you finish

- Every command in the instruction file was run once here and works, and so was every tool and connection that the tasks need; what is missing has a reason.
- Reading secrets and switching off safeguards are blocked by permission rules; push and everything hard to undo asks first.
- The instruction file holds the 1-3-9, the project lines, the commands and the working rules, and says nothing twice.
- If the pace is together: a second copy was made from the latest commit and the full check passed in it.
- Setup is a commit of its own; nothing that existed was overwritten or restructured.
