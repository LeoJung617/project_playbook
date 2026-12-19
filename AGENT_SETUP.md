# project_playbook 세팅 지시 (에이전트용)

사용자가 이 문서를 주며 세팅이나 업데이트를 맡겼다. 세팅이면 1~4, 업데이트면 '업데이트'를 순서대로 진행한다. 파일은 `BASE` 뒤에 경로를 붙여 읽는다.

BASE = https://raw.githubusercontent.com/LeoJung617/project_playbook/v6.0.2/

BASE는 버전 태그로 고정돼 있어, 읽는 도중에 원본이 바뀌어도 같은 판을 따른다. 이 문서를 로컬 사본이나 포크, 압축 파일에서 읽었다면 BASE는 이 문서가 있는 폴더(또는 그 저장소 주소)다. 네트워크가 막혀도 그 폴더만으로 세팅할 수 있다.

## 1. 세팅
`skills/playbook/stages/setup.md`를 읽고 그 절차를 따른다. 그 절차가 말하는 `assets/` 파일은 `skills/playbook/assets/` 아래에 있다.
- `global-instructions.md`, `project-instructions.md`
- `claude-code-settings.user.json`, `claude-code-settings.project.json` (Claude Code일 때만)

이 컴퓨터 세팅이 이미 돼 있으면 건너뛰고 프로젝트 세팅만 한다.

## 2. 절차를 프로젝트에 두기
나중에 사용자가 `/playbook 단계`로 부를 수 있게 `skills/playbook/` 폴더 하나를 통째로 프로젝트의 스킬 폴더에 같은 이름으로 복사한다. Claude Code는 `.claude/skills/playbook/`, 그 밖의 에이전트는 `.agents/skills/playbook/`. 들어 있는 것:
- `skills/playbook/SKILL.md` (단계 이름을 받아 절차 파일로 보내는 안내)
- `skills/playbook/stages/` 아래 단계마다 절차 파일 하나(setup·define·study·design·build·retro)
- `skills/playbook/assets/` 아래 템플릿 여덟 개

스킬을 지원하지 않는 에이전트면 프로젝트 지시 파일에 한 줄을 더한다: "단계 절차는 .agents/skills/playbook/stages/<단계>.md에 있다. 사용자가 'playbook의 <단계>'를 말하면 읽고 따른다."

## 3. 리뷰어와 자동 검사 (Claude Code일 때만)
- 리뷰어: `agents/reviewer.md`를 `.claude/agents/reviewer.md`로 복사한다.
- 훅: `hooks/protect-tests.sh`(기존 테스트 수정 시 묻기)와 `hooks/fast-check.sh`(턴 끝 빠른 검사)를 `.claude/hooks/`에 복사하고, `.claude/settings.json`의 `hooks`에 등록한다. 등록 형식은 `hooks/hooks.json`을 따르되 `${CLAUDE_PLUGIN_ROOT}/hooks/`를 `${CLAUDE_PROJECT_DIR}/.claude/hooks/`로 바꾼다. 빠른 검사를 켤지는 1의 세팅 절차(이 프로젝트 4번)에서 이미 정했다. 켜지 않았으면 그 훅은 아무것도 하지 않는다.

## 4. 알리기
만든 파일과 바꾼 파일을 표로 보여 주고, 다음에 이렇게 부르면 된다고 알린다. Claude Code면 슬래시로(`/playbook build`), 슬래시로 스킬을 부를 수 없는 에이전트면 아래처럼 단계 이름을 말한다.
- 작은 일: `/playbook build` 또는 "playbook의 build 단계대로 진행해 줘"
- 여러 세션에 걸친 일: `/playbook define` → `/playbook study` → `/playbook design` → 항목(R)마다 `/playbook build` → 끝나면 `/playbook retro`. 프로젝트 문서는 PLAN(계획서)·STUDY(조사서)·DESIGN(설계서)·PROGRESS(진행표) 네 개다.

## 업데이트
사용자가 "project_playbook을 업데이트해 줘"라며 이 문서를 주면:
1. 프로젝트 지시 파일의 '플레이북' 줄에서 지금 버전을 읽는다. 줄이 없으면 흔적으로 가린다: 스킬 폴더가 `project-*`이면 5.0.0 전, `playbook-*` 여러 개이면 6.0.0 전, 지시 파일에 '보안 검사' 줄이 없으면 5.1.0 전, 진행표 템플릿이나 문서에 '운영 점검'이 없으면 5.2.0 전, 다 있으면 5.2.0. 그래도 모르겠으면 사용자에게 묻는다.
2. BASE의 `CHANGELOG.md`에서 그보다 새 버전들의 '해야 할 것'과 '옮기는 법'을 오래된 버전부터 모은다.
3. 할 일을 표로 보여 주고 확인받은 뒤 그대로 한다. 복사해 둔 스킬 폴더·리뷰어·훅은 새 판으로 바꿔 넣고(옛 폴더 이름이 다르면 지운다), 프로젝트 문서는 칸·표를 더하기만 한다. 사람이 쓴 내용을 지우거나 옮겨야 하면 따로 묻는다. 세팅 때 정했어야 할 것(빠른 검사를 켤지, 권한 규칙)이 없으면 이때 묻는다.
4. '플레이북' 줄을 새 버전으로 고치고, 바꾼 파일을 표로 보여 준다.

플러그인으로 설치했으면 먼저 `claude plugin update project-playbook`으로 절차를 바꾸고, 2~4만 한다.
