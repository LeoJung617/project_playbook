# project_playbook 세팅 지시 (에이전트용)

사용자가 이 문서를 주며 세팅을 맡겼다. 아래를 순서대로 진행한다. 파일은 `BASE` 뒤에 경로를 붙여 읽는다.

BASE = https://raw.githubusercontent.com/LeoJung617/project_playbook/main/

이 문서를 로컬 사본이나 포크에서 읽었다면 BASE는 이 문서가 있는 폴더(또는 그 저장소 주소)다. 네트워크가 막혀도 그 폴더만으로 세팅할 수 있다.

## 1. 세팅
`skills/playbook-setup/SKILL.md`를 읽고 그 절차를 따른다. 그 절차가 말하는 `assets/` 파일은 `skills/playbook-setup/assets/` 아래에 있다.
- `global-instructions.md`, `project-instructions.md`
- `claude-code-settings.user.json`, `claude-code-settings.project.json` (Claude Code일 때만)

이 컴퓨터 세팅이 이미 돼 있으면 건너뛰고 프로젝트 세팅만 한다.

## 2. 절차를 프로젝트에 두기
나중에 사용자가 이름으로 부를 수 있게 아래 6개 폴더를 프로젝트의 스킬 폴더에 같은 이름으로 복사한다. Claude Code는 `.claude/skills/`, 그 밖의 에이전트는 `.agents/skills/`.
- `skills/playbook-setup/SKILL.md` (+ `assets/` 4개 파일)
- `skills/playbook-define/SKILL.md` (+ `assets/PLAN.md`)
- `skills/playbook-study/SKILL.md` (+ `assets/STUDY.md`)
- `skills/playbook-design/SKILL.md` (+ `assets/DESIGN.md`, `assets/PROGRESS.md`)
- `skills/playbook-build/SKILL.md`
- `skills/playbook-retro/SKILL.md`

스킬을 지원하지 않는 에이전트면 프로젝트 지시 파일에 한 줄을 더한다: "단계 절차는 .agents/skills/<이름>/SKILL.md에 있다. 사용자가 이름을 부르면 읽고 따른다."

## 3. 자동 검사 (Claude Code일 때만, 사용자에게 묻고)
`hooks/protect-tests.sh`(기존 테스트 수정 시 묻기)와 `hooks/fast-check.sh`(턴 끝 빠른 검사)를 `.claude/hooks/`에 복사하고, `.claude/settings.json`의 `hooks`에 등록한다. 등록 형식은 `hooks/hooks.json`을 따르되 `${CLAUDE_PLUGIN_ROOT}/hooks/`를 `${CLAUDE_PROJECT_DIR}/.claude/hooks/`로 바꾼다.

## 4. 알리기
만든 파일과 바꾼 파일을 표로 보여 주고, 다음에 이렇게 부르면 된다고 알린다. Claude Code면 슬래시로(`/playbook-build`), 슬래시로 스킬을 부를 수 없는 에이전트면 아래처럼 절차 이름을 말한다.
- 작은 일: "playbook-build 절차대로 진행해 줘"
- 여러 세션에 걸친 일: "playbook-define 절차대로 시작해 줘" → playbook-study → playbook-design → 항목(R)마다 playbook-build → 끝나면 playbook-retro. 프로젝트 문서는 PLAN(계획서)·STUDY(조사서)·DESIGN(설계서)·PROGRESS(진행표) 네 개다.
