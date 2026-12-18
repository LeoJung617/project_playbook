---
name: project-setup
description: Set up this computer (once) or the current project (once per project) with the project_playbook baseline - short instruction files, permission rules, check commands, optional fast check. Use only when the user runs /project-setup.
disable-model-invocation: true
---
# 세팅 (준비, 5단계 기반)

이 스킬 폴더의 `assets/`에 템플릿이 있다. 기존 파일은 덮어쓰지 않고 합친다. 바꾸기 전에 무엇을 어디에 쓸지 표로 보여 주고 확인받는다.

## 이 컴퓨터 (처음 한 번)
1. `assets/global-instructions.md`를 지금 쓰는 에이전트의 전역 지시 파일에 합친다(Claude Code는 `~/.claude/CLAUDE.md`, Codex는 `~/.codex/AGENTS.md`, 그 밖은 그 에이전트의 문서를 따른다).
2. 비밀 파일 읽기 금지와 push 확인을 그 에이전트의 권한 설정에 둔다. Claude Code면 `assets/claude-code-settings.user.json`을 `~/.claude/settings.json`에 합친다.
3. 사용자가 쓰는 다른 체계(저장소 규칙, 기억 도구 등)가 전역 지시 파일에 넣으라는 줄이 있으면 `# 연동` 제목 아래에 모은다. 같은 뜻의 줄이 이미 있으면 더하지 않는다.

## 이 프로젝트
1. 저장소를 보고 명령 세 개를 찾는다. 없으면 사용자와 정한다. 결과물이 코드가 아니면(글·콘텐츠·조사) 명령 대신 완료를 확인하는 방법(체크리스트, 이전 대화를 모르는 검토자)을 정한다.
   - 실행 명령
   - 전체 검사 명령(테스트+타입+린트, CI와 같은 것)
   - 테스트 하나만 돌리는 명령
2. `assets/project-instructions.md`를 채워 프로젝트 루트 `AGENTS.md`로 둔다. '계획 문서' 줄은 PLAN·STUDY·DESIGN·PROGRESS를 둘 폴더(기본 `docs/project/`, 저장소가 없으면 그 프로젝트 폴더). 이 폴더가 원본이다. 사본을 다른 곳에 두면 '사본' 줄에 위치와 갱신 시점을 적는다. Claude Code도 쓰면 `CLAUDE.md`에 `@AGENTS.md` 한 줄.
3. Claude Code면 `assets/claude-code-settings.project.json`을 `.claude/settings.json`에 합친다.
4. 빠른 검사를 자동으로 돌릴지 묻는다. 쓰면 몇십 초 안에 끝나는 명령 한 줄(타입·린트, 테스트 제외)을 정한다. Claude Code 플러그인이면 `.claude/fast-check`에 적는다. 테스트를 넣으면 테스트를 먼저 쓰는 단계에서 막힌다.
5. 여러 세션에 걸친 일이면 `/project-define`으로 계획 문서를 시작하라고 안내한다. 작은 일이면 바로 `/project-loop`.
