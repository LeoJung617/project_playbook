# project_playbook setup instructions (for agents)

The user gave you this document to set up or update the playbook. For setup, do 1-4 in order; for an update, do 'Update'. Read files by appending their path to `BASE`.

BASE = https://raw.githubusercontent.com/LeoJung617/project_playbook/v7.2.0/

BASE is pinned to a version tag, so you follow the same edition even if the original changes while you read. If you read this document from a local copy, a fork or an archive, BASE is the folder this document is in (or that repository's address). Setup works from that folder alone, even offline.

Talk to the user in the user's language. The procedures and templates are in English; the language rule for documents is at the end of `skills/playbook/SKILL.md`.

## 1. Setup
Read `skills/playbook/stages/setup.md` and follow it. The `assets/` files it mentions are under `skills/playbook/assets/`.
- `project-instructions.md` (the project instruction file, with the working rules every project shares)
- `claude-code-settings.project.json` (Claude Code only)

If you cannot write files in this app, the setup procedure says what to tell the user instead (No file access).

## 2. Put the procedures in the project
So the user can later call `/playbook <stage>`, copy the whole `skills/playbook/` folder into the project's skills folder under the same name. Claude Code: `.claude/skills/playbook/`; other agents: `.agents/skills/playbook/`. It contains:
- `skills/playbook/SKILL.md` (takes a stage name and points to its procedure file)
- one procedure file per stage under `skills/playbook/stages/` (setup, define, study, design, build, retro)
- the templates under `skills/playbook/assets/`

If the agent does not support skills, add one line to the project instruction file: "Stage procedures are in .agents/skills/playbook/stages/<stage>.md. When the user says 'playbook <stage>', read it and follow it."

## 3. Reviewer and automatic checks (Claude Code only)
- Reviewer: copy `agents/reviewer.md` to `.claude/agents/reviewer.md`.
- Hooks: copy `hooks/protect-tests.sh` (asks before existing tests are edited) and `hooks/fast-check.sh` (fast check at the end of a turn) to `.claude/hooks/`, and register them under `hooks` in `.claude/settings.json`. Use the format of `hooks/hooks.json`, replacing `${CLAUDE_PLUGIN_ROOT}/hooks/` with `${CLAUDE_PROJECT_DIR}/.claude/hooks/`. Whether to turn on the fast check was already decided in the setup procedure of step 1 (This project, step 4). If it is not turned on, that hook does nothing.

## 4. Report
Show a table of the files you created and changed, and tell the user how it runs next: the skill starts by itself when they begin a new project, feature or deliverable, and they can also call a stage directly: in Claude Code with a slash (`/playbook build`); in agents that cannot call skills with a slash, by naming the stage as below.
- Build only, without project documents: `/playbook build` or "follow the build stage of playbook"
- The whole flow: `/playbook define` → `/playbook study` → `/playbook design` → `/playbook build` for each item (R) → `/playbook retro` at the end. There are four project documents: PLAN, STUDY, DESIGN, PROGRESS.

## Update
When the user gives you this document and asks to update project_playbook:
1. Read the current version from the 'Playbook' line of the project instruction file (older versions wrote it as '플레이북'). If there is no such line, infer it from traces: skill folders named `project-*` → before 5.0.0; several `playbook-*` → before 6.0.0; no '보안 검사' (security check) line in the instruction file → before 5.1.0; no '운영 점검' (operations check) in the progress template or documents → before 5.2.0; all present → 5.2.0. If still unsure, ask the user.
2. From `CHANGELOG.md` in BASE, collect 'To do' and 'Migration' (in sections before 7.0.0: '해야 할 것' and '옮기는 법') of every newer version, oldest first.
3. Show the work as a table, get confirmation, then do it. Replace the copied skill folder, reviewer and hooks with the new edition (delete old folders with other names). In the project documents only add fields and tables, or rename headings as a migration says. If human-written content would have to be deleted or moved, ask separately. If something that setup should have decided is missing (whether to turn on the fast check, permission rules), ask now.
4. Update the 'Playbook' line to the new version and show a table of the changed files.

If installed as a plugin, first run `claude plugin update project-playbook` to update the procedures, then do only 2-4.
