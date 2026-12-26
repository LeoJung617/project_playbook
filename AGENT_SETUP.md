# Use the project playbook in this project (for agents)

The user gave you this document to start using the playbook here, or to update it. To start, do 1-3 in order; for an update, go to 'Update'. Read files by appending their path to `BASE`.

BASE = https://raw.githubusercontent.com/LeoJung617/project_playbook/v8.0.0/

BASE is pinned to a version tag, so you follow the same edition even if the original changes while you read. If you read this document from a local copy, a fork or an archive, BASE is the folder it is in (or that repository's address); that works offline too.

Talk to the user in their language. The procedures and templates are in English; what language the documents are written in is said in `skills/playbook/SKILL.md`, 'Documents'.

## 1. Put the playbook where you will find it again
Copy the whole `skills/playbook/` folder into the project's skills folder, under the same name. Claude Code: `.claude/skills/playbook/`; other agents: `.agents/skills/playbook/`. It holds:
- `skills/playbook/SKILL.md`: how to start, when to meet the user, how documents are written
- `skills/playbook/principle.md`: the 1-3-9 principle: building it, defending it, changing it
- `skills/playbook/stages/`: one procedure per stage (define, study, design, setup, build, operate)
- `skills/playbook/assets/`: the templates

If the agent does not support skills, add one line to the project's instruction file: "The project playbook is in .agents/skills/playbook/SKILL.md. Read it and follow it when a project, feature or deliverable begins, or when the user names one of its stages."

If you cannot write files here, copy nothing: read the files from BASE when you need them, and tell the user that the next conversation needs this address again.

## 2. Reviewer and automatic checks (Claude Code only)
- Reviewer: copy `skills/playbook/assets/reviewer.md` to `.claude/agents/reviewer.md`.
- Hooks: copy `hooks/protect-tests.sh` (asks before an existing test is edited) and `hooks/fast-check.sh` (runs a fast check at the end of a turn; does nothing until it is switched on) to `.claude/hooks/`, and register them under `hooks` in `.claude/settings.json`: take `hooks/hooks.json` and replace `${CLAUDE_PLUGIN_ROOT}/hooks/` with `${CLAUDE_PROJECT_DIR}/.claude/hooks/`.

The permission rules come later, with the setup stage.

## 3. Start
Tell the user in two or three lines what you put where, and that from now on it is enough to say what they want: the playbook starts by itself, or a stage can be named (`/playbook build` in Claude Code, "follow the build stage of playbook" elsewhere). Then go on with 'Start' in `skills/playbook/SKILL.md`. Its first message asks for the reason behind the work and how much of the playbook to use; if there is no work to start yet, stop here.

## Update
When the user asks to update project_playbook:
1. Read the edition in use from the 'Playbook' line of the instruction file (before 7.0.0: '플레이북'). No such line: infer it. Skill folders named `project-*` → before 5.0.0; several `playbook-*` → before 6.0.0; no '보안 검사' line in the instruction file → before 5.1.0; no '운영 점검' in the progress document → before 5.2.0; all of that present → 5.2.0. Still unsure: ask.
2. From `CHANGELOG.md` in BASE, collect 'To do' and 'Migration' (before 7.0.0: '해야 할 것' and '옮기는 법') of every newer version, oldest first. Where a later version undoes an earlier step, do only the later one.
3. Show the work as a table and do it after the user's yes. Replace the copied skill folder, the reviewer and the hooks (delete old folders with other names). In the project documents, move text as the migration says and keep its numbers (R, T, O); do not delete anything a person wrote without asking for exactly that.
4. Update the 'Playbook' line and show which files changed.

Installed as a plugin: first run `claude plugin update project-playbook`, then do 1-4 without replacing the skill folder, the reviewer and the hooks.
