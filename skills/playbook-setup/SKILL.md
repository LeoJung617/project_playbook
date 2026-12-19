---
name: playbook-setup
description: "Playbook stage 세팅 (setup): set up this computer once, then each project once - short instruction files, permission rules, check commands and a runnable skeleton, optional fast check. Use only when the user runs /playbook-setup or names this procedure."
disable-model-invocation: true
---
# 세팅 (이 컴퓨터 한 번, 프로젝트마다 한 번)

이 스킬 폴더의 `assets/`에 템플릿이 있다. 기존 파일은 덮어쓰지 않고 합친다. 바꾸기 전에 무엇을 어디에 쓸지 표로 보여 주고 확인받는다.

## 이 컴퓨터 (처음 한 번)
1. `assets/global-instructions.md`를 지금 쓰는 에이전트의 전역 지시 파일에 합친다(Claude Code는 `~/.claude/CLAUDE.md`, Codex는 `~/.codex/AGENTS.md`, 그 밖은 그 에이전트의 문서를 따른다).
2. 비밀 파일 읽기 금지와 push 확인을 그 에이전트의 권한 설정에 둔다. Claude Code면 `assets/claude-code-settings.user.json`을 `~/.claude/settings.json`에 합친다.
3. 사용자가 쓰는 다른 체계(저장소 규칙, 기억 도구 등)가 전역 지시 파일에 넣으라는 줄이 있으면 `# 연동` 제목 아래에 모은다. 같은 뜻의 줄이 이미 있으면 더하지 않는다. 단계·프로젝트 문서 양식·완료 조건을 바꾸는 줄은 넣지 않고 사용자에게 알린다.

## 이 프로젝트
1. 저장소를 보고 명령 네 개를 찾는다. 없으면 사용자와 정한다. 결과물이 코드가 아니면(글·콘텐츠·조사) 명령 대신 완료를 확인하는 방법(체크리스트, 이전 대화를 모르는 검토자)을 정한다.
   - 실행 명령
   - 전체 검사 명령(테스트+타입+린트, CI와 같은 것)
   - 테스트 하나만 돌리는 명령
   - 보안 검사 명령(비밀값 검사, 의존성 취약점 검사). 전체 검사와 CI에 넣는다
   맞는 도구가 없으면 그 명령 칸에 "없음: 이유"를 적고 세팅 점검 표에 없음으로 남긴다. CI가 없으면 전체 검사에 넣는 것으로 충분하다. 뼈대가 없으면 이 명령들이 실제로 도는 가장 작은 뼈대를 만든다.
2. `assets/project-instructions.md`를 채워 프로젝트 루트 `AGENTS.md`로 둔다. '프로젝트 문서' 줄은 PLAN·STUDY·DESIGN·PROGRESS를 둘 폴더(기본 `docs/project/`, 저장소가 없으면 그 프로젝트 폴더). 이 폴더가 원본이다. 사본을 다른 곳에 두면 '사본' 줄에 위치와 갱신 시점을 적는다. '플레이북' 줄에는 세팅한 플레이북 버전을 적는다(업데이트할 때 어디서부터 옮길지 정하는 기준). Claude Code도 쓰면 `CLAUDE.md`에 `@AGENTS.md` 한 줄.
3. Claude Code면 `assets/claude-code-settings.project.json`을 `.claude/settings.json`에 합친다.
4. 빠른 검사를 자동으로 돌릴지 묻는다(이 질문은 여기 한 곳에서만 한다). 쓰면 몇십 초 안에 끝나는 명령 한 줄(타입·린트, 테스트 제외)을 정한다. 테스트를 넣으면 테스트를 먼저 쓰는 단계에서 막힌다. Claude Code면 플러그인이든 설치 없이 훅을 복사했든 `.claude/fast-check`에 적는다. 훅은 저장소 파일에 적힌 명령을 그대로 믿지 않으므로, 명령을 사용자에게 보여 주고 확인받은 뒤 훅이 처음 돌 때 알려 주는 승인 줄을 사용자의 `~/.claude/fast-check-approved`에 더한다. 명령이 바뀌면 다시 승인해야 돈다.
5. 여러 세션에 걸친 일이면 `/playbook-define`으로 프로젝트 문서를 시작하라고 안내한다. 작은 일이면 바로 `/playbook-build`.

## 세팅 점검 (끝에 한 번)
아래를 있음 / 없음 표로 보여 준다. 없음은 이유를 한 줄로 적는다. 이 표만으로 다른 서비스 없이 플레이북이 기준대로 도는지 판단한다.
- 전역 지시 파일, 권한 규칙(비밀 파일 읽기 금지, push 확인)
- 프로젝트 지시 파일: 명령 네 개(또는 코드 없는 결과물의 확인 방법), '프로젝트 문서' 폴더
- 프로젝트 문서 폴더가 실제로 있고 쓸 수 있다
