---
name: project-setup
description: Set up this computer (once) or the current project (once per project) with the project_settings baseline - short CLAUDE.md, deny rules, check commands, optional fast-check hook. Use only when the user runs /project-setup.
disable-model-invocation: true
---
# 세팅 (0단계 환경 준비, 4단계 기반)

이 스킬 폴더의 `assets/`에 템플릿이 있다. 기존 파일은 덮어쓰지 않고 합친다. 바꾸기 전에 무엇을 어디에 쓸지 표로 보여 주고 확인받는다.

## 이 컴퓨터 (처음 한 번)
1. `assets/CLAUDE.global.md`를 사용자 전역 지시 파일에 합친다. Claude Code는 `~/.claude/CLAUDE.md`, 다른 에이전트는 그 에이전트의 전역 지시 파일.
2. `assets/settings.user.json`의 deny·ask 규칙을 `~/.claude/settings.json`에 합친다(Claude Code만).

## 이 프로젝트
1. 무엇으로 실행·검사하는지 저장소를 보고 찾는다. 없으면 사용자와 정한다. 역할은 세 가지다.
   - 실행 명령 하나
   - 전체 검사 명령 하나(테스트+타입+린트, CI와 같은 것)
   - 테스트 하나만 돌리는 명령
2. `assets/CLAUDE.project.md`를 채워 프로젝트 지시 파일로 둔다. 여러 에이전트를 쓰면 내용은 `AGENTS.md`에, `CLAUDE.md`에는 `@AGENTS.md` 한 줄.
3. `assets/settings.project.json`을 `.claude/settings.json`에 합친다.
4. 빠른 검사 훅을 쓸지 묻는다. 쓰면 `.claude/fast-check`에 몇십 초 안에 끝나는 명령 한 줄(타입·린트, 테스트 제외)을 쓴다. 테스트를 넣으면 테스트를 먼저 쓰는 단계에서 턴이 막힌다.
5. 여러 세션에 걸친 일이면 `/project-define`으로 PLAN.md를 시작하라고 안내한다. 작은 일이면 바로 `/project-loop`.
