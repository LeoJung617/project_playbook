# project_playbook

> **In English.** A playbook for running a project with AI agents, from the root reason to keeping the result right after release. One `playbook` skill: it digs with five whys, sets a **1-3-9 principle** (1 Why, 3 Whats, 9 Hows), weighs proven ways against making it new, designs what the user gets and the tasks behind it (what comes first, what can run at the same time), builds with checks and an independent review, and then keeps check rounds running. For code, games and results without code (writing, content, research); any language, engine, OS or agent. Procedures and templates are in English, the documents come out in your language; this README and the [page](https://leojung617.github.io/project_playbook/) are in Korean.
>
> Install: Claude Code `claude plugin install project-playbook --marketplace LeoJung617/project_playbook` · other agents `npx skills add LeoJung617/project_playbook -g` · or give any agent this file and ask it to use the playbook: https://raw.githubusercontent.com/LeoJung617/project_playbook/v8.3.0/AGENT_SETUP.md . Then say what you want, or call `/playbook define`. Changes per version: [CHANGELOG.md](CHANGELOG.md). License: MIT.

AI에게 일을 맡기면 시킨 것은 그럴듯하게 만들어 오는데, 정작 풀고 싶었던 문제는 해결되지 않을 때가 있습니다. 이 플레이북은 그럴 때 쓰는 일하는 순서와 문서 양식입니다. AI 에이전트가 읽고 그대로 따릅니다. **'이 일이 왜 필요한가'부터 묻고, 그 답에 맞게 설계하고 만들고, 끝난 뒤에도 목적에서 벗어나지 않게 해 주는 안전장치까지 넣습니다.** 사람은 중요한 질문에 답하고, 결과를 직접 써 보고, 내보낼지 정합니다.

일은 하나의 줄로 이어집니다. 뒤의 것은 언제나 앞의 것에서 나옵니다.

> '왜'를 여러 번 묻기 → 이유 하나(Why) → 이룰 것 셋(What) → 방향 아홉(How) → 알아볼 것(물음 ST)과 그래서 정한 것 → 받을 것(항목 R) → 전체 구조(부분 P, 사용자 흐름 F) → 에이전트가 할 일(작업 T)과 그 순서 → 내보낸 뒤 볼 것(O)

그림과 예로 보려면 화면이 낫습니다: **https://leojung617.github.io/project_playbook/** ([예로 보기](https://leojung617.github.io/project_playbook/example.html)). 저장소를 받았다면 `site/index.html`을 열어도 같습니다.

## 시작하기

**A. 에이전트에게 맡기기 (가장 쉬움, 설치 없이).** 프로젝트에서 쓰는 에이전트에게 이 문장을 붙여 넣으면, 에이전트가 플레이북 파일을 프로젝트 폴더에 넣고 시작합니다.

```
이 프로젝트에 project_playbook을 써 줘. 아래 문서를 읽고 그대로 따라 해.
https://raw.githubusercontent.com/LeoJung617/project_playbook/v8.3.0/AGENT_SETUP.md
```

주소가 버전에 고정돼 있어서, 따라 하는 도중에 원본이 바뀌어도 같은 판을 따릅니다. 끝까지 시험해 본 것은 Claude뿐이고, 다른 에이전트에서 해 본 기록은 아직 없습니다.

**B. 내가 설치하기.** 한 번 설치하면 모든 프로젝트에서 씁니다.

| 쓰는 곳 | 설치 | 깔리는 것 |
| --- | --- | --- |
| Claude Code | `claude plugin install project-playbook --marketplace LeoJung617/project_playbook` | 스킬, 검토 에이전트, 자동 검사 훅 둘 |
| Codex CLI, Antigravity CLI(예전 Gemini CLI), Grok Build(예전 Cursor) 등 | `npx skills add LeoJung617/project_playbook -g` | 스킬 |
| Claude 데스크톱 앱 | Customize → Plugins → Add → Add marketplace → Add from a repository에 `LeoJung617/project_playbook` → project-playbook 설치(새 메뉴에서는 Customize 대신 Plugins가 바로 보임) | 스킬, 검토 에이전트, 훅(대화만 할 때는 스킬만) |
| Claude 웹(claude.ai) | [playbook.zip](https://github.com/LeoJung617/project_playbook/releases/latest/download/playbook.zip)을 받아 Plugins → Add → Upload skill에 올리기(없으면 Upload plugin). 메뉴가 Customize로 보이면 Customize → Skills → + → Create skill → Upload a skill(주소는 늘 최신 판을 가리킴) | 스킬 |

그다음에는 하고 싶은 일을 말하면 됩니다. 에이전트가 플레이북을 꺼내 첫 질문을 합니다. 질문이나 한 줄 고치기에는 끼어들지 않습니다. 자동으로 꺼내는 것은 에이전트의 판단이라 가끔 놓치니, 그럴 때는 `/playbook define`처럼 직접 부릅니다(플러그인이면 `/project-playbook:playbook define`으로 보일 수 있고, 슬래시가 없는 에이전트에서는 "playbook의 define 단계 하자"라고 말합니다).

## 어떻게 적용되나요

**얼마나 쓸지는 사용자가 고릅니다.** 시작할 때 한 번 묻습니다. 에이전트는 '전부'를 추천하지만 따르지 않아도 됩니다. 한두 시간이면 끝날 고치기에는 *만들기만*으로 충분하고, 여러 날 걸리거나, 내보낸 뒤에도 계속 쓰거나, 코드가 아닌 결과물이면 *전부*가 맞습니다. 꼼꼼한 만큼 토큰은 더 듭니다. 작은 과제 셋으로 시험했을 때, 그냥 맡길 때의 4~8배를 썼습니다.

- **전부:** 이유부터 운영까지 모든 단계와 문서.
- **일부만:** 에이전트가 이 일에 맞는 단계와 문서를 까닭과 함께 제안하고 사용자가 고칩니다. 미리 준비된 좁은 선택이 둘 있습니다. *원칙만*(1-3-9 원칙만 세우고 끝)과 *만들기만*(문서 없이 짧은 메모로 맞추고 바로 만들기).
- **안 씀.**

프로젝트 전체에 쓰기로 하면 지시 파일에 적어 두고 다음부터 묻지 않습니다. 하던 일이나 끝난 일에 붙일 때는, 무엇을 읽고 어떤 문서를 채울지와 빠진 것을 먼저 보여 주고 확인받습니다.

**사용자와는 네 번 만납니다.** 시작할 때, 정의가 끝날 때(1-3-9 원칙과 범위), 설계가 끝날 때(받을 것, 순서, 속도), 내보내기 전. 그 사이에는 이유·범위·기한을 바꾸는 일, 돈이 드는 일, 되돌리기 어려운 일, 사람만 볼 수 있는 것만 묻습니다.

**쓰는 곳에 따라 달라지는 것**은 에이전트가 스스로 알아보고 한 줄로 알려 줍니다. 파일을 못 쓰는 대화 앱이면 채운 문서와 지시 파일을 대화에 보여 주고, 사용자가 저장하고 앱의 지침 칸에 붙여 넣습니다. 다른 에이전트를 못 띄우면 작업은 하나씩 하고, 검토는 새 대화에 지시서를 붙여 넣어 맡깁니다.

## 단계

| 단계 | 부르는 법 | 정하는 것 | 남는 것 |
| --- | --- | --- | --- |
| 정의 | `/playbook define` | 왜 하는지, 1-3-9 원칙, 범위, 위험 | 지시 파일의 1-3-9 원칙, PLAN.md 1~3 |
| 조사 | `/playbook study` | 효과가 검증된 방법과 새로 만든다면의 방법을 비교해, 무엇으로 할지 | STUDY.md |
| 설계 | `/playbook design` | 받을 것, 전체 구조(부분마다 맡은 일과 주고받는 것), 작업의 순서와 동시에 할 수 있는 것 | PLAN.md 4, DESIGN.md, PROGRESS.md 2, OPERATE.md |
| 세팅 | `/playbook setup` | 에이전트가 일하고 증명할 수 있는 자리 | 돌아가는 명령, 필요한 도구와 연결(커넥터, MCP, 스킬), 검사, 권한 규칙 |
| 만들기·검증 | `/playbook build` | 작업마다 만들고 증명하고 합치기. 항목마다 방향대로 가고 있는지, 끝에서 처음의 문제가 풀렸는지 | 결과물, 판정, 내보내기 |
| 운영 | `/playbook operate` | 끝난 뒤에도 안전장치로 목적을 지키기, 배운 것을 규칙과 문서에 적기 | 돌아가는 안전장치, 드문 점검 |

스킬은 `playbook` 하나이고, 단계마다 절차 파일이 하나씩 있습니다(`skills/playbook/stages/`). 1-3-9 원칙을 세우고 지키고 바꾸는 법은 `skills/playbook/principle.md`에 있습니다. 부른 단계의 글만 읽게 하려고 나눴습니다.

**게임**은 되는지는 에이전트가 검사해도 재미있는지는 모르니, 첫 항목을 해 볼 수 있는 작은 판으로 두고 사람이 해 봅니다. **글처럼 코드가 없는 결과물**은 글 한 편이 항목 하나이고, 테스트 대신 '이러면 끝'을 예/아니오 질문으로 확인하며, DESIGN.md는 여러 편이 같은 틀을 함께 쓸 때만 만듭니다.

## 문서

프로젝트 문서 폴더(기본 `docs/project/`)에 있고, 에이전트가 쓰고 고칩니다. **처음 보는 사람이 읽고 바로 알 수 있고, 앞의 대화를 모르는 에이전트도 그것만 보고 일할 수 있게** 씁니다. 제목까지 사용자의 언어로 쓰고, 번호와 몇 가지 이름표만 그대로 둡니다.

| 문서 | 담는 것 |
| --- | --- |
| 지시 파일 (`CLAUDE.md`나 `AGENTS.md`, 프로젝트마다 하나) | 1-3-9 원칙, 명령, 파일을 봐서는 모르는 것, 일하는 규칙. 에이전트가 매번 읽는다 |
| `PLAN.md` | 1 왜 하나 · 2 범위 · 3 위험 · 4 항목. 두 페이지를 넘기지 않는다 |
| `STUDY.md` | 1 정한 것과 까닭 · 2 의심할 만한 곳 · 3 법과 약관 |
| `DESIGN.md` | 1 전체 구조 · 2 여러 작업이 함께 지킬 약속 · 3 항목마다 움직이는 방식 |
| `PROGRESS.md` | 1 지금 · 2 작업과 순서 · 3 결정 · 4 배운 것 · 5 확인한 것 · 6 안전 확인 |
| `OPERATE.md` (계속 쓰는 것만) | 1 점검하는 날과 시작하는 법 · 2 볼 것 · 3 하는 법 · 4 기록 · 5 끝낼 때 |

**앞뒤가 번호로 이어집니다.** 줄마다 그것이 어디서 나왔는지를 앞 문서의 번호로 적습니다(예: T-03은 R-02를 만들려고, R-02는 ST-4에서 알아낸 것 때문에). 그것을 모아 문서마다 '앞뒤 연결' 표가 생기고, 표에는 번호와 문장이 함께 나옵니다.

**문서를 하나씩 열지 않아도 됩니다.** 단계가 끝날 때와 일을 멈출 때마다 에이전트가 문서들을 탭이 있는 화면 한 장으로 만들어 보여 줍니다. '한눈에' 탭에는 어디까지 왔고 다음에 무엇을 하는지가, 나머지 탭에는 앞 단계에서 온 것, 여기서 정한 것, 다음 단계로 간 것이 선으로 이어져 나옵니다. 화면은 문서에서 만들어지니 직접 고치지 않고, 나만 볼 수 있는 곳에 둡니다. 만드는 것은 `skills/playbook/assets/view.js`이고 Node만 있으면 됩니다.

원본은 한 곳입니다. 코드가 있으면 저장소가, 없으면 그 프로젝트 폴더가 원본입니다. 다른 곳에 사본을 두면 지시 파일의 `Documents` 줄에 어디에 있고 언제 새로 맞추는지 적고, 사본에서는 고치지 않습니다. 문서마다 머리말의 `id`가 있어 옮겨도 같은 문서로 알아봅니다.

## 용어

한 낱말은 한 뜻으로만, 한 가지는 한 이름으로만 씁니다. 절차가 영어라서 영어 낱말도 이 표 하나로 맞춥니다.

| 말 | 영어 | 뜻 |
| --- | --- | --- |
| 플레이북 | playbook | 이 저장소 전체: 단계, 문서 양식, 스킬, 검사 장치 |
| 왜를 여러 번 묻기 | five whys | 부탁에서 시작해 진짜 이유가 나올 때까지 묻는 것. 다섯은 어림수 |
| 1-3-9 원칙 | 1-3-9 principle | 일이 바뀌어도 놓치면 안 되는 것. 지시 파일에 적어 둔다. 줄을 바꾸거나 합칠 수는 있어도 늘리지 않는다 |
| Why | Why | 이 일을 하는 진짜 이유 하나. 해결책이 아니라 이유 |
| What | What | Why를 이루려면 꼭 되어야 할 것 셋. 할 일이 아니라 결과 |
| How | How | What마다 방향 셋. 무엇을 앞세우고 무엇을 지킬지. 도구나 순서가 아니다 |
| 검증된 방법 / 새로 만든다면 | proven / made new | 조사에서 나란히 놓는 두 가지. 남들이 이미 써서 효과를 아는 것, 그리고 처음의 이유에서 출발해 새로 만든다면 가장 좋을 것 |
| 추측 | guess | 믿지만 확인하지 않은 것. `(추측)`이라고 적는다. 누가 직접 본 것만 사실이다 |
| 계획 | plan | PLAN.md에만 쓰는 말 |
| 물음 (ST-1) | study question | 답에 따라 설계가 달라지는 것 하나와, 그래서 하기로 한 것. 조사에서 번호를 붙인다 |
| 항목 (R-01) | item | 사용자가 받아서 직접 확인할 수 있는 것 하나(기능 하나, 글 한 편) |
| 전체 구조 | the whole | 결과물이 어떤 부분으로 되어 있고 무엇을 주고받는지 한 장에 그린 것. DESIGN.md의 1 |
| 부분 (P-1) | part | 전체 구조에서 맡은 일 하나를 하는 것. 하지 않을 일도 정해 둔다 |
| 사용자 흐름 (F-1) | user flow | 쓰는 사람이 무엇을 하고 그때 어느 부분이 무엇을 하는지 차례로 적은 것. 작업의 순서인 '흐름'과 다르다 |
| 이러면 끝 | done when | 항목이나 작업이 끝났는지 가르는 한 문장. 사실이거나 아니거나 둘 중 하나 |
| 작업 (T-01) | task | 에이전트가 새로 시작해 한 번에 끝내고 스스로 검사할 수 있는 일 하나 |
| 먼저 있어야 할 것 | needs | 그것 없이는 작업을 정말 시작할 수 없는 것 |
| 건드리는 곳 | touches | 작업이 바꿔도 되는 파일, 폴더, 바깥의 것 |
| 흐름 | flow | 작업의 순서를 한 줄로 적은 것. `→`는 왼쪽이 끝나야 시작, `( · )`는 동시에 할 수 있음 |
| 속도 | pace | 하나씩, 또는 동시에 몇 개까지. 사용자가 고르고 도중에 바꿀 수 있다 |
| 지시서 | work order | 동시에 일하는 에이전트에게 주는 글. 그것만 읽고도 일할 수 있어야 한다 |
| 합치는 작업 | joining task | 동시에 만든 것을 하나씩 합치고 전체 검사를 돌리는 작업 |
| 마무리 | finish | 흐름의 마지막 작업: 남은 검토, 이유 확인, 안전 확인, 연습, 내보내기 |
| 검사 | check | 돌려 보면 되고 안 되고가 나오는 것(테스트, 명령, 예/아니오 질문) |
| 검토 에이전트 | reviewer | 그 결과물을 만들지 않은 다른 에이전트 |
| 검토 | review | 검토 에이전트가 결과를 살펴보는 것. 그럴 수 없으면 '독립 검토 아님'이라고 적고 사용자가 본다 |
| 안전 확인 (S1~S6) | safety check | 내보내기 전에 증거와 함께 답하는 여섯 가지. 원본은 PROGRESS.md 양식의 6 |
| 특별히 조심 | extra care | 결제, 개인정보, 이미 쓰이고 있는 시스템이 걸릴 때 더하는 확인 |
| 연습 | rehearsal | 내보내기 전에 점검과 되돌리기(이전 상태로 돌려놓기)를 한 번씩 해 보는 것 |
| 내보내기 | release | 쓰는 사람에게 닿게 하는 것(배포, 게시, 발송, 넘겨주기) |
| 볼 것 (O-1) | watch list | 시간이 지나면 안 맞게 되는 것. O-1은 늘 목적: 아직 필요한가, 아직 그 일을 하고 있나 |
| 안전장치 | guard | 쓰다가 어긋나는 것을 저절로 막거나 바로잡거나, 할 일이 있는 사람에게 알려 주는 것. 결과물을 만들 때 함께 만든다 |
| 점검 | check round | 안전장치로 알 수 없는 것을 정한 날에 보고, 적힌 대로 하고, 기록하는 것 |
| 방향 확인 | on course | 항목이 끝날 때마다, 지금까지 만든 것이 처음에 정한 이유에 맞게 가고 있는지 보는 것 |
| 배우기 (회고) | learn (retro) | 마일스톤이나 점검 끝에 배운 것을 규칙, 검사, 하는 법에 적어 다음에도 지키게 하는 것 |
| 앞뒤 연결 | links | 줄마다 어디서 나왔고 무엇으로 이어졌는지를 번호와 문장으로 모은 표. 문서마다 하나씩 저절로 만들어진다 |
| 화면 | page | 프로젝트 문서를 탭으로 나눠 한 장으로 보여 주는 것. 원본은 문서다 |
| 마일스톤 | milestone | 한 번 내보내고 마무리하는 단위. 프로젝트 하나에 여럿일 수 있다 |
| 원칙만 / 만들기만 | principle only / build only | 플레이북을 일부만 쓸 때 미리 준비된 좁은 선택 |
| Apply 줄 | Apply line | 지시 파일에서 이 프로젝트가 플레이북을 얼마나 쓰는지 적은 줄(full / custom: … / principle only / skip). `Playbook` 줄은 쓰고 있는 판 |

## 훅과 권한 (Claude Code)

| 훅 | 하는 일 | 켜기 / 끄기 |
| --- | --- | --- |
| 테스트 보호 | 이미 있던 테스트를 고치려 하면 사람에게 묻는다. 새 테스트는 그대로 둔다. 편집 도구만 보므로 셸 명령으로 바꾸는 것은 막지 못한다 | 켜져 있음. 끄려면 프로젝트에 `.claude/allow-test-edits` 파일 |
| 빠른 검사 | 파일을 바꾼 차례가 끝날 때 빠른 검사를 돌리고, 실패하면 한 번 붙잡는다. 저장소에 적힌 명령은 남이 넣었을 수도 있으니 사용자가 승인한 것만 돌린다 | 꺼져 있음. 켜려면 `.claude/fast-check`에 명령 한 줄(타입, 린트. 테스트는 넣지 않는다)을 적고, 훅이 알려 주는 승인 줄을 사용자가 직접 `~/.claude/fast-check-approved`에 넣는다 |

훅은 bash로 돕니다. Windows에서는 Git Bash가 있어야 하고, 없으면 훅만 건너뜁니다.

권한 규칙 양식은 비밀 파일을 읽는 것과 안전장치를 끄는 파일을 고치는 것을 막고, push와 설정 변경은 먼저 묻게 합니다. 세팅 단계가 이 프로젝트의 배포·삭제·발송 명령을 물어볼 목록에 더합니다. `cat .env`처럼 알아볼 수 있는 셸 명령은 함께 막지만, 파일을 스스로 여는 스크립트까지 막지는 못합니다. 그래서 비밀값은 저장소 밖에 두는 것이 먼저입니다.

클라우드에서는 이 규칙과 훅이 통하지 않을 때가 있습니다. Claude Code 프로젝트의 클라우드 스레드와, 저장소를 여럿 연 클라우드 세션은 저장소의 `.claude/settings.json`에 적은 권한 규칙과 훅을 쓰지 않습니다([공식 문서](https://code.claude.com/docs/en/settings#settings-in-cloud-sessions)). 그래서 세팅 단계는 실제로 일할 곳에서 규칙이 정말 막는지 한 번 봅니다. 막지 않으면 에이전트에게 키를 아예 주지 않거나 main 브랜치를 보호하는 것처럼, 에이전트가 넘을 수 없는 곳에서 막습니다.

## 함부로 바꾸면 안 되는 부분

다른 곳의 규칙(클라우드 폴더의 운영 규칙, 다른 에이전트 설정 등)이 이 플레이북의 파일 경로와 제목을 가져다 씁니다. 아래 표의 것을 바꾸면 그쪽이 깨지니, 바꿔야 하면 메이저 버전을 올리고 무엇을 고쳐야 하는지 CHANGELOG에 적습니다. `test/independence.test.js`가 이 표대로 검사합니다. 반대로 이 플레이북은 다른 서비스나 저장소를 가리키지 않습니다.

| 무엇 | 파일 | 고정된 것 |
| --- | --- | --- |
| PLAN 양식 | `skills/playbook/assets/PLAN.md` | `id:` `## 1. Why` `## 2. Scope` `## 3. Risks` `## 4. Items` `R-01` |
| STUDY 양식 | `skills/playbook/assets/STUDY.md` | `id:` `## 1. What we decided` `## 2. Where someone may doubt` `## 3. Laws and terms` |
| DESIGN 양식 | `skills/playbook/assets/DESIGN.md` | `id:` `## 1. The whole` `## 2. Shared rules` `## 3. Item by item` |
| PROGRESS 양식 | `skills/playbook/assets/PROGRESS.md` | `id:` `## 1. Now` `## 2. Tasks` `## 3. Decisions` `## 4. Lessons` `## 5. Checked` `## 6. Safety check` `T-01` `S1` |
| OPERATE 양식 | `skills/playbook/assets/OPERATE.md` | `id:` `## 1. Check rounds` `## 2. What to watch` `## 3. How to` `## 4. Log` `## 5. When it ends` `O-1` |
| 지시 파일 양식 | `skills/playbook/assets/project-instructions.md` | `## 1-3-9 Principle (v1)` `Why:` `What 1:` `How 1.1:` `- Documents:` `- Playbook:` `- Apply:` |
| 설치 없이 쓰기 | `AGENT_SETUP.md` | `skills/playbook/SKILL.md` `skills/playbook/stages/` |

채운 문서에서는 제목이 사용자의 언어로 바뀝니다. 바깥의 규칙은 제목의 글이 아니라 **번호**(PLAN.md의 4, R-01, O-1)와 지시 파일의 이름표로 찾아야 합니다.

## 다른 스킬과 함께 쓸 때

- 테스트 먼저, 끝내기 전 검증, 코드 리뷰를 다루는 스킬이 있으면 만드는 방법은 그쪽을 따릅니다. 이 플레이북은 무엇을 왜 만드는지, 어떤 순서로, 끝난 뒤 어떻게 돌볼지를 맡습니다.
- 설계나 할 일 목록을 따로 만드는 스킬이 있어도 원본은 프로젝트 문서 하나입니다. 지시 파일 양식에 그 규칙이 들어 있습니다.
- 저장 규칙이나 기억 도구가 연결돼 있으면, 보태는 것(저장 위치, 머리말 칸, 더 엄격한 안전 규칙)은 따릅니다. 단계나 문서, 끝났다고 보는 기준을 바꾸라고 하면 사용자에게 묻습니다.

## 다른 플레이북과 무엇이 다른가

공개된 스킬 묶음과 명세 도구는 대부분 **코드를 어떻게 잘 만드나**를 다룹니다. 이 플레이북은 그 위에서 **무엇을 왜 만들고, 어떤 순서로 나눠 맡기고, 끝난 뒤 어떻게 돌보나**를 맡습니다. 같이 쓰면 됩니다.

정말 나아지는지는 고정된 과제 셋을 플레이북을 쓰고 한 번, 안 쓰고 한 번 해 보고, 누가 만든 것인지 모르는 다른 에이전트에게 견주게 해서 잽니다. 8.0.0에서는 셋 다 플레이북을 쓴 결과가 문제를 더 잘 풀었습니다. 다만 짧고 보기 좋은 것은 안 쓴 쪽이었습니다. 한 번씩뿐이고 부탁한 사람 역할과 심사를 모두 AI가 했으니 아직 약한 근거입니다. 또 조사를 양쪽에서 하고, 만드는 중간에 방향을 확인하고, 안전장치를 넣도록 바꾸기 전에 해 본 것입니다([eval/TASKS.md](eval/TASKS.md)).

## 업데이트

쓰는 판은 지시 파일의 `Playbook` 줄에 있습니다. 에이전트에게 "project_playbook을 업데이트해 줘"와 새 버전의 AGENT_SETUP.md 주소를 주면, [CHANGELOG.md](CHANGELOG.md)에서 그 사이에 바뀐 것을 모아 표로 보여 주고 확인받은 뒤 옮깁니다. 플러그인은 먼저 `claude plugin update project-playbook`을 합니다. claude.ai 대화에서 쓰면 위의 playbook.zip을 다시 올립니다.

## 고치는 법

| 고칠 것 | 원본 |
| --- | --- |
| 단계 절차, 원칙, 양식 | `skills/playbook/` (영어) |
| 화면의 글, 원칙과 근거, 출처 | `catalog/playbook.json`, 화면 틀은 `site/template.html`과 `site/pages/` |
| 훅, 플러그인 | `hooks/`, `.claude-plugin/` |

`site/*.html`과 `site/llms.txt`는 만들어지는 파일이라 손으로 고치지 않습니다. 절차 끝의 'Before you finish' 목록을 고치면 화면에 나오는 한국어 목록(catalog의 `checks`, `finish`)도 고칩니다. 개수가 다르면 빌드가 막습니다.

```
node build.js                # 검사하고 화면을 만든다
node --test test/*.test.js   # 검사 (훅 동작 포함)
claude plugin validate .     # 플러그인 형식 검사 (Claude Code가 있으면)
```

버전을 올릴 때는 `catalog/playbook.json`과 `.claude-plugin/plugin.json`의 `version`, 이 파일과 AGENT_SETUP.md의 주소, 지시 파일 양식의 `Playbook` 줄을 맞추고(빌드가 확인합니다) `CHANGELOG.md` 맨 위에 절을 더합니다. main에 머지되면 태그와 릴리스, zip, 화면이 저절로 나갑니다. 그 밖의 규칙은 [AGENTS.md](AGENTS.md)에 있습니다.

## 정기 점검

플레이북도 계속 쓰는 결과물입니다. 빌드와 테스트로 막을 수 있는 것은 막고, 그것으로 알 수 없는 것은 매주 점검합니다. 아직 목적에 맞는지, 설치와 검사가 그대로 되는지, 근거로 든 글과 에이전트 기능이 바뀌었는지, 더 나은 방법이 나왔는지를 봅니다. 결과는 GitHub 이슈 하나(라벨 `upkeep`)로 오고, 고칠 것마다 무엇을 봤고, 무엇이 확인됐고, 그대로 두면 무엇이 문제인지가 적힙니다. 점검은 아무것도 고치지 않고, 사람이 고른 것만 다음 작업에서 고칩니다. 일정과 하는 법은 [UPKEEP.md](UPKEEP.md)에만 있습니다.

## 라이선스

MIT ([LICENSE](LICENSE)).
