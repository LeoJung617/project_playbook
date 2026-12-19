# Setup (once per project)

The templates are in this skill folder's `assets/`. Do not overwrite existing files; merge into them. Before changing anything, show a table of what goes where and get confirmation. The playbook's instructions go into the project instruction file: there is no separate instruction file for this computer and nothing for the user to paste, except where you cannot write files (below).

## Which environment
First ask the user which environment this is, with your guess, because what setup does and what they must do themselves differ. Then tell them, before any change, what you will set up and what is left for them:
- A terminal or IDE agent working on the project folder: you do all steps below. Left for them: confirm the setup table, approve the fast check command once (if they want it), and run any command that cannot run where you are.
- A desktop app working on a project folder: the same steps, but only what that app supports (commands it cannot run are written as 'not run here' for them to run once; hooks and the fast check need an agent that supports them).
- A chat with no project folder: 'No file access' below. Left for them: paste the instruction file into the app's instructions, and keep the project documents.

## No file access
If you cannot write files (for example, a chat app with no project folder), you cannot make the instruction file. Tell the user so before any other stage. Do steps 1 and 2 below with them, but instead of writing the file, show the filled `assets/project-instructions.md` in one block (the table and confirmation above still apply) and ask them to paste it where their app keeps standing instructions for this work (that project's instructions, or the account-wide instructions in its settings). Until they have, follow it in this conversation, and keep the project documents in a form they can save (documents or files they keep); the 'Project documents' line says where they keep them. Skip steps 3-5, and mark permission rules 'not applicable (no file access)' in the setup check.

## This project
1. Look at the repository and find four commands. If missing, decide them with the user. If the deliverable is not code (writing, content, research), decide how completion is checked instead (a checklist, a reviewer who has not seen the conversation).
   - run command
   - full check command (tests + types + lint, same as CI)
   - single test command
   - security check command (secret scan, dependency vulnerability scan). Include it in the full check and CI
   If no suitable tool exists, write "none: reason" in that command's field and record it as missing in the setup check table. Without CI, including it in the full check is enough. If there is no skeleton, build the smallest skeleton on which these commands actually run.
   If the repository already has code (an existing codebase), take the commands it already uses and do not restructure it. When the project documents are started, DESIGN.md section 1 describes the current code as it is (marked `(inferred)` until the user confirms); later changes are new items, or build only if the user chooses.
2. Fill `assets/project-instructions.md` and keep it as one project instruction file. Copy its 'Working rules' section as it is. If another system the user relies on (repository rules, a memory tool, etc.) asks for lines in the instruction file, gather them under a `# Integrations` heading; do not add a line whose meaning is already there, nor lines that change the stages, the project document templates or the completion conditions (tell the user instead). Make only one file, matching the agents in use: Claude Code only → `CLAUDE.md`; other agents, or several together → `AGENTS.md` (Claude Code also reads `AGENTS.md` when there is no `CLAUDE.md`). If either already exists, merge into it instead of creating a new one. The 'Project documents' line is the folder for PLAN, STUDY, DESIGN and PROGRESS (default `docs/project/`; without a repository, the project folder). This folder is the original. If copies live elsewhere, write their location and refresh timing in the 'Copies' line. Write the playbook version you set up in the 'Playbook' line (the starting point for future updates). Only when using `AGENTS.md` with a Claude Code that cannot read it (old versions, etc.), put a single line `@AGENTS.md` in `CLAUDE.md`. Never write the same content in both files.
3. Put "no reading secret files" and "confirm before push" into the agent's permission settings for this project (if it only has user-wide settings, there). For Claude Code, merge `assets/claude-code-settings.project.json` into `.claude/settings.json`.
4. Ask whether to run a fast check automatically (ask this here only; recommend yes when the project has a type check or lint that finishes in tens of seconds, no for a non-code deliverable). If yes, pick a one-line command that finishes in tens of seconds (types, lint; no tests). With tests in it, the test-first step gets blocked. For Claude Code, whether installed as a plugin or with copied hooks, write it in `.claude/fast-check`. The hook does not trust a command just because it is in a repository file: show the command to the user, get confirmation, then add the approval line the hook prints on its first run to the user's `~/.claude/fast-check-approved`. If the command changes, it must be approved again.
5. Commit the setup changes on their own, before the first job, so they can be reviewed and undone separately (without a repository, skip this).
6. Go on to the next stage as SKILL.md says for full (starting: `/playbook define`; under way or finished: as described there).

## Setup check (once, at the end)
Show the items below as a present / missing table. Give a one-line reason for each missing one. This table alone tells whether the playbook runs as intended without any other service.
- Permission rules (no reading secret files, confirm before push)
- Project instruction file: the working rules, the four commands (or, for a non-code deliverable, how completion is checked), the 'Project documents' folder
- The project documents folder exists and is writable

For a non-code deliverable, the stack, user-like check, fast check and CI items in 'Before you finish' do not apply: write 'not applicable (non-code)' instead of 'missing'.

## Common excuses

- "The project is too small for a full check command." → Then the full check is one line. Without it, 'done' cannot be checked.
- "Permissions can wait; the instructions already say never." → Instructions do not enforce "never". Only permission rules do.
- "Commit the setup together with the first job." → Separate commits let you review and undo one without the other.

## Before you finish

- The playbook was applied in one of two ways: AGENT_SETUP.md handed to an agent (A), or installed directly (B).
- The project instruction file was made from the template, with its working rules (or, without file access, the user was shown it to paste).
- Reading secret files is blocked by permission rules, and commands that go outside (such as push) require confirmation. "Never" is guaranteed only by permission rules, not by instructions.
- Unused plugins, extensions and external tool connections are turned off. Even when idle, a connection costs context every time.
- The stack favors what AI can verify easily: typed languages, tests that run without a screen, a standard test runner. (Not for a non-code deliverable.)
- The four commands are in the project instruction file: run, full check (tests + types + lint, same as CI), single test, security check. Tools (make, npm, gradle, engine CLI) fit the project. For a non-code deliverable, how completion is checked instead.
- One way to check like a user is chosen (browser automation for the web, input replay for games). (Not for a non-code deliverable.)
- A fast check (types, lint, tens of seconds) runs automatically each time the agent ends a turn. No tests in it (they block the test-first step). (Skip if the project has no type check or lint, and for a non-code deliverable.)
- git and CI (the same full check) are on. Main branch protection is on when several people share the repository or others follow it (optional when working alone). The security check command (secret scan, dependency vulnerability scan) is in the project instruction file and in the full check and CI.
- Setup changes are committed on their own, before the first job. For an existing codebase, the commands came from what it already uses and nothing was restructured.
