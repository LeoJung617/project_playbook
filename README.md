# project_settings

Claude Code로 시스템·게임을 개발할 때 프로젝트마다 쓰는 **개발 세팅과 단계별 체크리스트**입니다. 어떤 프로젝트에도 그대로 가져다 쓸 수 있도록 다른 도구나 서비스에 묶이지 않게 만들었습니다.

## 쓰는 법

| 하려는 일 | 어떻게 |
| --- | --- |
| 단계 보며 체크하기 | `site/index.html`을 열고 단계를 눌러 체크. 프로젝트 이름을 적으면 따로 저장 |
| 새 컴퓨터 세팅 (0단계) | `templates/CLAUDE.global.md` → `~/.claude/CLAUDE.md`, `templates/settings.user.json`을 `~/.claude/settings.json`에 합치기, `skills/*`를 `~/.claude/skills/`에 복사 |
| 새 프로젝트 시작 | `templates/PLAN.md`, `CLAUDE.project.md`(→ `CLAUDE.md`), `settings.project.json`(→ `.claude/settings.json`), `agents/reviewer.md`(→ `.claude/agents/`)를 복사 → `/define` → `/study` |
| 항목 개발 | `/feature-loop` |
| 끝내고 회고 | `/retro` |

## 단계

0 환경 준비 → 1 정의 → 2 조사 → 3 계획 → 4 기반 → 5 구현 루프(항목마다) → 6 인수와 출시 → 7 회고

| 단계 | 끝나면 남는 것 |
| --- | --- |
| 1 정의 | 목적·결과물·기한, 기대와 어려움, 근원, 하지 않을 것 |
| 2 조사 | 질문별 판정(채택 / 변형 / 새로 만듦)과 근거 |
| 3 계획 | 얇은 기능 단위 목록, 항목별 기능 설계·완료 검사·우선순위·기한 |
| 4 기반 | 아키텍처 결정, 한 명령 실행·검사, 검증 장치 |
| 5 구현 루프 | 항목별 코드·테스트·리뷰, PLAN.md 상태 갱신 |
| 6 인수와 출시 | 정의 대비 판정, 승인된 결과물 |
| 7 회고 | CLAUDE.md·훅·스킬·템플릿 변경 |

## 고치는 법

원본은 `catalog/playbook.json`(단계·원칙·출처), `templates/`, `skills/`입니다. 고친 뒤:

```
node build.js                # 검사 후 site/index.html 생성
node --test test/*.test.js   # 검사
```

`catalog/playbook.json`의 `version`을 올리고 `CHANGELOG.md`에 날짜·바뀐 것·이유(근거 링크 또는 실제 사건)를 한 줄 적습니다.
