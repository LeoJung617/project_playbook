# Setup (once per project)

The templates are in this skill folder's `assets/`. Do not overwrite existing files; merge into them. Before changing anything, show a table of what goes where and get confirmation. The playbook's instructions go into the project instruction file: there is no separate instruction file for this computer and nothing for the user to paste, except where you cannot write files (below).

## Which environment
First ask the user which environment this is, with your guess, because what setup does and what they must do themselves differ. Then tell them, before any change, what you will set up and what is left for them:
- A terminal or IDE agent working on the project folder: you do all steps below. Left for them: confirm the setup table, add the fast check approval line (if they want the fast check), decide the recommendations in step 6, and run any command that cannot run where you are.
- A desktop app working on a project folder: the same steps, but only what that app supports (commands it cannot run are written as 'not run here' for them to run once; hooks and the fast check need an agent that supports them).
- A chat with no project folder: 'No file access' below. Left for them: paste the instruction file into the app's instructions, and keep the project documents.

## No file access
If you cannot write files (for example, a chat app with no project folder), you cannot make the instruction file. Tell the user so before any other stage. Do steps 1 and 3 below with them, but instead of writing the file, show the filled `assets/project-instructions.md` in one block (the table and confirmation above still apply) and ask them to paste it where their app keeps standing instructions for this work (that project's instructions, or the account-wide instructions in its settings). Until they have, follow it in this conversation, and keep the project documents in a form they can save (documents or files they keep); the 'Project documents' line says where they keep them. Skip steps 2 and 4-7, and mark permission rules 'not applicable (no file access)' in the setup check.

## This project
1. Look at the repository and find four commands. If missing, decide them with the user. If the deliverable is not code (writing, content, research), decide how completion is checked instead (a checklist, a reviewer who has not seen the conversation).
   - run command
   - full check command (tests + types + lint, same as CI)
   - single test command
   - security check command (secret scan, dependency vulnerability scan). Include it in the full check and CI
   If no suitable tool exists, write "none: reason" in that command's field and record it as missing in the setup check table. If there is no skeleton, build the smallest skeleton on which these commands actually run; if the test runner needs a test to pass, mark the placeholder test in a comment as disposable, so build can delete it without asking. For a new project with no stack yet, propose one that AI can verify easily (a typed language, tests that run without a screen, a standard test runner); the user decides.
   If the repository already has code (an existing codebase), take the commands it already uses and do not restructure it. When the project documents are started, DESIGN.md section 1 describes the current code as it is (marked `(inferred)` until the user confirms); later changes are new items, or build only if the user chooses.
   Also note the project's commands that are hard to undo: deploy, migrate, delete data, publish, send outside. Step 3 puts them under confirmation.
2. Code only: pick one way to check like a user (browser automation for the web, input replay for games) and write it in the 'Check like a user' line. Turn on git, and CI that runs the same full check where the repository host has CI (without CI, including the security check in the full check is enough).
3. Fill `assets/project-instructions.md` and keep it as one project instruction file. Copy its 'Working rules' section as it is. If another system the user relies on (repository rules, a memory tool, etc.) asks for lines in the instruction file, gather them under a `# Integrations` heading; do not add a line whose meaning is already there, nor lines that change the stages, the project document templates or the completion conditions (tell the user instead). Make only one file, matching the agents in use: Claude Code only → `CLAUDE.md`; other agents, or several together → `AGENTS.md` (Claude Code also reads `AGENTS.md` when there is no `CLAUDE.md`). If either already exists, merge into it instead of creating a new one. The 'Project documents' line is the folder for PLAN, STUDY, DESIGN and PROGRESS (default `docs/project/`; without a repository, the project folder). This folder is the original. If copies live elsewhere, write their location and refresh timing in the 'Copies' line. Write the playbook version you set up in the 'Playbook' line (the starting point for future updates), and the user's choice in the 'Apply' line (see SKILL.md). Only when using `AGENTS.md` with a Claude Code that cannot read it (old versions, etc.), put a single line `@AGENTS.md` in `CLAUDE.md`. Never write the same content in both files.
4. Put the permission rules into the agent's settings for this project (if it only has user-wide settings, there): no reading secret files, no editing the files that turn off the playbook's safeguards, confirmation before changing the permission settings and the fast check command, and confirmation before push and before each hard-to-undo command noted in step 1. For Claude Code, merge `assets/claude-code-settings.project.json` into `.claude/settings.json` and add those commands to `ask` (for example `Bash(npm run deploy *)`).
5. Ask whether to run a fast check automatically (ask this here only; recommend yes when the project has a type check or lint that finishes in tens of seconds, no for a non-code deliverable). If yes, pick a one-line command that finishes in tens of seconds (types, lint; no tests). With tests in it, the test-first step gets blocked. For Claude Code, whether installed as a plugin or with copied hooks, write it in `.claude/fast-check`. The hook does not trust a command just because it is in a repository file: on its first run it prints an approval line. Show the command and that line to the user; the user adds the line to their `~/.claude/fast-check-approved` themselves (the permission rules keep the agent from writing it). If the command changes, it must be approved again.
6. Recommend to the user, without changing these yourself (they are account or repository-host settings): turn off plugins, extensions and tool connections this project does not use (even idle, each costs context), and turn on main branch protection when several people share the repository or others follow it.
7. Commit the setup changes on their own, before the first job, so they can be reviewed and undone separately (without a repository, skip this).
8. Go on to the next stage as SKILL.md says for full (starting: `/playbook define`; under way or finished: as described there).

## Setup check (once, at the end)
Show the items below as a present / missing table. Give a one-line reason for each missing one. This table alone tells whether the playbook runs as intended without any other service.
- Permission rules (no reading secret files, no editing the safeguard files, confirm before push and hard-to-undo commands)
- Project instruction file: the working rules, the four commands (or, for a non-code deliverable, how completion is checked), the 'Project documents' folder
- The project documents folder exists and is writable

For a non-code deliverable, the stack, user-like check, fast check and CI items in 'Before you finish' do not apply: write 'not applicable (non-code)' instead of 'missing'. For an item a custom selection left out, write 'not applicable (left out by the custom selection)'. Without a repository host, CI is 'not applicable (no host)' when the full check holds the security check.

## Common excuses

- "The project is too small for a full check command." → Then the full check is one line. Without it, 'done' cannot be checked.
- "Permissions can wait; the instructions already say never." → Instructions do not enforce "never". Only permission rules do.
- "Commit the setup together with the first job." → Separate commits let you review and undo one without the other.

## Before you finish

- The project instruction file was made from the template, with its working rules (or, without file access, the user was shown it to paste).
- Reading secret files and editing the safeguard files are blocked by permission rules, and push and the project's hard-to-undo commands (deploy, migrate, delete, publish) require confirmation. "Never" is guaranteed only by permission rules, not by instructions.
- Turning off unused plugins, extensions and external tool connections was recommended to the user, who decides. Even when idle, a connection costs context every time.
- For a new project, the stack proposed favors what AI can verify easily: typed languages, tests that run without a screen, a standard test runner. (Not for a non-code deliverable.)
- The four commands are in the project instruction file: run, full check (tests + types + lint, same as CI), single test, security check. Tools (make, npm, gradle, engine CLI) fit the project. For a non-code deliverable, how completion is checked instead.
- One way to check like a user is chosen (browser automation for the web, input replay for games). (Not for a non-code deliverable.)
- If the user wanted it, a fast check (types, lint, tens of seconds) runs automatically each time the agent ends a turn. No tests in it (they block the test-first step). (Skip if the project has no type check or lint, and for a non-code deliverable.)
- git and CI (the same full check) are on. Main branch protection was recommended when several people share the repository or others follow it (the user decides; optional when working alone). The security check command (secret scan, dependency vulnerability scan) is in the project instruction file and in the full check and CI.
- Setup changes are committed on their own, before the first job. For an existing codebase, the commands came from what it already uses and nothing was restructured.
