# project_settings

AI 에이전트로 시스템·게임을 개발할 때 쓰는 **개발 세팅과 단계별 체크리스트**입니다. 시스템·게임, 언어·엔진·OS, 쓰는 에이전트와 상관없이 같은 흐름이고, 특정 에이전트에만 있는 기능은 "Claude Code에서는"처럼 따로 표시합니다.

화면으로 보기: `site/index.html`을 브라우저로 엽니다. 위에서 아래로 시작하기(두 길) → 어떤 일인가요 → 단계 → 원칙·템플릿 순서입니다.

## 시작하기: 두 길 중 하나

**A. 설치해서 스킬로 쓰기**

| 환경 | 명령 | 깔리는 것 |
| --- | --- | --- |
| Claude Code (Mac·Windows·Linux) | `claude plugin install project-settings --marketplace LeoJung617/project_settings` | 스킬 6개, 리뷰어, 자동 검사 훅 2개 |
| Codex, Cursor, Gemini CLI 등 | `npx skills add LeoJung617/project_settings -g` | 스킬 6개 |

설치 뒤 `/project-setup`(처음엔 이 컴퓨터, 그다음 프로젝트마다) → 작은 일은 `/project-loop`, 여러 세션에 걸친 일은 `/project-define`부터. 업데이트 `claude plugin update project-settings`.

**B. 에이전트에게 맡기기 (설치 없이)**

쓰는 에이전트에게 이 문장을 붙여 넣습니다.

```
이 프로젝트에 project_settings를 세팅해 줘. 아래 문서를 읽고 그대로 따라 해.
https://raw.githubusercontent.com/LeoJung617/project_settings/main/AGENT_SETUP.md
```

에이전트가 [AGENT_SETUP.md](AGENT_SETUP.md)를 따라 지시 파일·권한·검사 명령을 두고 절차 6개를 프로젝트에 복사합니다. 이후 "project-loop 절차대로 진행해 줘"처럼 말로 부릅니다.

## 쓰는 법

| 일 | 어떻게 |
| --- | --- |
| 처음 한 번 (이 컴퓨터) | `/project-setup` → 전역 지시 파일과 권한 규칙 |
| 새 프로젝트 | `/project-setup` → 실행·전체 검사·테스트 하나 명령, 프로젝트 지시 파일, 빠른 검사 훅(선택) |
| 작은 일 (한 세션) | `/project-loop` 바로. 완료 검사 한 줄 → 실패하는 테스트 → 구현 → 리뷰 |
| 여러 세션에 걸친 일 | `/project-define` → `/project-study` → `/project-plan` → 항목(R)마다 `/project-loop` → `/project-retro` |

플러그인으로 설치하면 스킬 이름 앞에 `project-settings:`가 붙어 보일 수 있습니다(예: `/project-settings:project-loop`).

## 시스템과 게임

흐름은 같습니다. 게임은 AI가 "작동하는가"는 검사해도 재미·손맛은 못 보기 때문에, 단계 0~2·5·6·8에 "게임이면 더하기" 항목(핵심 재미 가설, 결정적 실행과 입력 리플레이, 직접 플레이 판정, 에셋 라이선스)이 붙습니다.

## 단계

준비 → 0~2 정의 → 3 조사 → 4 개발 목록 → 5 설계와 기반 → 6 개발(항목마다) → 7 검증 → 8 결과물 → 회고

계획 문서는 네 개이고, 프로젝트 지시 파일의 '계획 문서' 줄이 가리키는 폴더(기본 `docs/project/`)에 둡니다. 번호는 근원 니즈 N-1, 개발 목록 R-01, 작업 T-01.

| 문서 | 담는 것 |
| --- | --- |
| PLAN.md | 0 개요(목적·결과물·누구·기한), 1 기대와 어려움, 2 근원 니즈, 3 조사 결론, 4 개발 목록과 일정(R·완료 기준·우선순위·목표일), 5 링크 |
| STUDY.md | N-번호별 검증된 방법과 결론(그대로·고쳐서·새로) |
| DESIGN.md | 전체 아키텍처, R-번호별 기능 설계(동작 수준), 바뀐 곳 |
| PROGRESS.md | R별 진도, 작업 T 체크 목록과 기간, 검증 표, 완성한 것 |

PLAN은 "무엇을 언제까지"(약속), PROGRESS는 "어디까지 했나"(작업 일지)입니다. 완료 기준은 PLAN에만 쓰고 PROGRESS는 R-번호로 가리킵니다. 바꾼 이유는 계획 문서가 아니라 PR 설명(또는 쓰는 기억 도구)에 남깁니다.

| 단계 | 스킬 | 끝나면 남는 것 |
| --- | --- | --- |
| 준비 | project-setup | 전역 지시 파일, 권한 규칙 |
| 0~2 정의 | project-define | PLAN.md 0~2장: 목적·결과물·기한, 기대와 어려움, 근원 니즈, 하지 않을 것 |
| 3 조사 | project-study | STUDY.md, PLAN.md 3장 조사 결론 |
| 4 개발 목록 | project-plan | PLAN.md 4장: R-번호, 완료 기준, 우선순위, 목표일 |
| 5 설계와 기반 | project-plan, project-setup | DESIGN.md, PROGRESS.md 작업과 기간, 실행·검사 명령과 뼈대 |
| 6 개발 | project-loop | 항목별 코드·테스트·리뷰, PROGRESS.md 작업 체크 |
| 7 검증 | project-loop 7번, 화면 체크리스트 | PROGRESS.md 검증 표 |
| 8 결과물 | (화면 체크리스트) | 승인된 결과물, PROGRESS.md 완성한 것 |
| 회고 | project-retro | 지시 파일·권한·절차 변경 |

## 훅 (Claude Code 플러그인)

| 훅 | 하는 일 | 켜기 / 끄기 |
| --- | --- | --- |
| 테스트 보호 | git에 이미 있는 테스트 파일을 고치려 하면 사람에게 묻는다. 새 테스트는 그대로 | 기본 켜짐. 끄려면 프로젝트에 `.claude/allow-test-edits` 파일 |
| 빠른 검사 | 파일이 바뀐 턴이 끝날 때 빠른 검사를 돌리고, 실패하면 턴을 끝내지 못하게 한다 | 기본 꺼짐. 켜려면 `.claude/fast-check`에 명령 한 줄(타입·린트. 테스트는 넣지 않는다) |

훅은 bash로 돕니다. Windows는 Git Bash가 있어야 하고, 없으면 훅만 건너뜁니다.

## 다른 스킬과 함께 쓸 때

- 이 세팅의 스킬은 모두 직접 부를 때만 동작합니다. 자동으로 끼어들지 않으므로 다른 플러그인의 자동 스킬과 충돌하지 않습니다.
- 테스트 먼저·완료 전 검증·코드 리뷰를 다루는 다른 스킬이 있으면 `/project-loop`는 그 절차를 따르고, 계획 문서와 연결하는 일만 맡습니다.
- 세부 구현 계획(파일·함수 단위)은 항목을 구현할 때 그 항목만 만듭니다. DESIGN.md에는 동작 수준까지만 씁니다.

## 고치는 법

원본은 `catalog/playbook.json`(단계·원칙·출처), `skills/`, `agents/`, `hooks/`입니다. 고친 뒤:

```
node build.js                # 검사 후 site/index.html 생성
node --test test/*.test.js   # 검사 (훅 동작 포함)
claude plugin validate .     # 플러그인 형식 검사
```

`catalog/playbook.json`과 `.claude-plugin/plugin.json`의 `version`을 함께 올리고 `CHANGELOG.md`에 날짜·바뀐 것·이유를 한 줄 적습니다.
