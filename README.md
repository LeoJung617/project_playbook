# project_playbook

> **In English.** A project playbook for AI agents: one `playbook` skill that takes a project through setup → define → study → design → build and verify → retro, with four project documents (PLAN, STUDY, DESIGN, PROGRESS). It works the same for code, games and non-code deliverables (writing, content, research), with any language, engine, OS or agent. It is a project layer on top of skill libraries: it asks why the work is needed (root needs), checks methods against their original sources with an evidence grade, sets security and legal checks, and plans what goes stale after delivery; test-first, debugging and code review are left to other skills if you have them. Agent-facing procedures and templates are in English, and agents write the documents in your language; this README and the [page](https://leojung617.github.io/project_playbook/) are in Korean.
>
> Install: Claude Code `claude plugin install project-playbook --marketplace LeoJung617/project_playbook` · other agents `npx skills add LeoJung617/project_playbook -g` · or give any agent this file and ask it to set up the playbook: https://raw.githubusercontent.com/LeoJung617/project_playbook/v7.3.1/AGENT_SETUP.md . Then `/playbook setup`, and `/playbook define` for the whole flow (`/playbook build` alone for build only, without documents). When it starts by itself, it asks whether to apply it in full, customized or not at all. Changes per version: [CHANGELOG.md](CHANGELOG.md). License: MIT.

> 버전마다 바뀐 것과 쓰던 프로젝트에서 할 일은 [CHANGELOG.md](CHANGELOG.md)에 있습니다(아래 '업데이트'). 옛 이름 project_settings로 설치한 플러그인은 `claude plugin uninstall project-settings` 뒤 다시 설치합니다.

AI 에이전트와 프로젝트를 할 때 쓰는 **프로젝트 플레이북**(일하는 순서, 프로젝트 문서 양식, 검사 장치)입니다. 시스템·게임 개발도, 글·콘텐츠처럼 코드 없는 결과물도 같은 흐름이고, 언어·엔진·OS·쓰는 에이전트와 상관없습니다. 특정 에이전트에만 있는 기능은 "Claude Code에서는"처럼 따로 표시합니다. 에이전트가 따르는 절차·템플릿·세팅 문서는 영어이고(문서 내용은 쓰는 사람의 언어로 씁니다), 사람용 설명은 한국어 화면과 이 README입니다.

화면으로 보기: **https://leojung617.github.io/project_playbook/** (main과 자동으로 맞춰집니다. 저장소를 받았다면 `site/index.html`을 브라우저로 열어도 같습니다). 첫 페이지에는 소개와 시작하기(두 길)만 있고, 적용 방식 · 단계 · 원칙·근거 · 템플릿·절차는 각자 페이지입니다. 모든 페이지 위의 같은 메뉴와 아래의 이전/다음으로 오갑니다. 내용은 스크립트 없이도 읽히게 미리 써 두어, 에이전트에게 화면 주소를 줘도 됩니다(에이전트용 요약은 같은 곳의 `llms.txt`).

## 시작하기: 두 길 중 하나

**A. 에이전트에게 맡기기 (가장 쉬움, 설치 없이)**

쓰는 에이전트에게 이 문장을 붙여 넣습니다.

```
이 프로젝트에 project_playbook을 세팅해 줘. 아래 문서를 읽고 그대로 따라 해.
https://raw.githubusercontent.com/LeoJung617/project_playbook/v7.3.1/AGENT_SETUP.md
```

에이전트가 [AGENT_SETUP.md](AGENT_SETUP.md)를 따라 아래 '어떻게 적용되나요'의 2~5를 진행합니다. 주소는 버전 태그로 고정돼 있어, 따라 하는 도중에 원본이 바뀌어도 같은 판을 따릅니다.

**B. 내가 직접 설치해서 스킬로 쓰기**

| 환경 | 명령 | 깔리는 것 |
| --- | --- | --- |
| Claude Code (Mac·Windows·Linux) | `claude plugin install project-playbook --marketplace LeoJung617/project_playbook` | playbook 스킬(단계마다 절차), 리뷰어, 자동 검사 훅 2개 |
| Codex, Cursor, Gemini CLI 등 | `npx skills add LeoJung617/project_playbook -g` | playbook 스킬 |
| Cowork (데스크톱 앱) | 설정 없이 화면에서: Customize → Plugins → Add marketplace에 `LeoJung617/project_playbook` → project-playbook 설치. 새 판은 그 마켓플레이스의 Update로 받습니다 | playbook 스킬(`/playbook <단계>`), 리뷰어, 훅 |
| claude.ai (웹·데스크톱·모바일 앱의 대화) | 명령으로 설치할 수 없습니다. [playbook.zip](https://github.com/LeoJung617/project_playbook/releases/latest/download/playbook.zip)을 받아 설정 → Capabilities → Skills에서 올립니다(늘 최신 판을 가리키는 주소). 대화에서는 "playbook의 define 단계 하자"처럼 말로 부릅니다 | playbook 스킬 |

설치 뒤에는 일을 말하면 아래 '어떻게 적용되나요'대로 시작합니다. 직접 부르려면 `/playbook setup`(프로젝트마다 한 번) → 전체 흐름은 `/playbook define`부터, 문서 없이 만들기만은 `/playbook build`. 업데이트 `claude plugin update project-playbook`.

**손으로 하나씩** 하려면 [압축 파일](https://github.com/LeoJung617/project_playbook/archive/refs/tags/v7.3.1.zip)을 받아 풀고, 화면의 '템플릿과 절차'에서 파일마다 적힌 놓는 곳에 둡니다. 순서는 AGENT_SETUP.md 1~3과 같습니다.

## 어떻게 적용되나요

1. **켜짐.** 프로젝트·기능·결과물을 시작하거나, 진행 중인 일에 적용하거나, 끝난 일을 정리하려 할 때 에이전트가 플레이북을 꺼냅니다. 질문이나 한 줄 수정에는 끼어들지 않습니다. `/playbook <단계>`로 직접 불러도 됩니다.
2. **상황 묻기.** 새로 시작인지, 진행 중인지, 끝난 일을 정리하는지 묻습니다. 파일만 보고 짐작하지 않습니다.
3. **흐름 설명과 선택.** 단계마다 하는 일을 한 줄씩 보여 주고 셋 중 하나와, 이번 일에만인지 프로젝트 전체인지를 고르게 합니다. 고르는 건 사람이고, 플레이북은 일의 크기를 판단하지 않습니다.
   - **전체 적용:** 모든 단계와 프로젝트 문서 네 개.
   - **커스텀:** 에이전트가 이 프로젝트에 맞는 단계·문서·검사 조합을 이유와 함께 제안하고, 사람이 고친 뒤 시작. 가장 좁게는 문서 없이 '만들기만'.
   - **안 씀:** 플레이북 없이 합니다. 프로젝트 전체로 고르면 Apply 줄에 남아 다시 묻지 않습니다.
4. **진행 중이거나 끝난 일이면** 바꾸기 전에 한 번에 보여 주고 확인받습니다: 참고할 자료, 그 자료로 채울 문서(추정 표시), 빠진 부분(완료 기준·테스트·보안 점검·위험 표·되돌리기 계획 등)과 그것을 메울 작업.
5. **환경 묻기와 세팅 안내.** 어디서 일하는지 묻고, 에이전트가 할 것과 사람이 할 것을 나눠 알려 줍니다.

   | 환경 | 에이전트가 하는 것 | 사람이 하는 것 |
   | --- | --- | --- |
   | CLI·IDE (프로젝트 폴더에서) | 프로젝트 지시 파일(일하는 규칙 포함), 권한 규칙, 검사 명령, 뼈대 | 세팅 표 확인, 빠른 검사 승인 줄 붙여 넣기(원하면), 안 쓰는 플러그인 끄기·브랜치 보호 같은 권고 결정 |
   | 폴더로 일하는 데스크톱 앱 | 위와 같되 그 앱이 지원하는 만큼 | 앱에서 못 돌리는 명령을 한 번 실행 |
   | 폴더 없는 대화 (claude.ai·데스크톱 대화) | 채운 프로젝트 지시 파일을 보여 줌 | 앱의 지침 칸(프로젝트 지침, 또는 설정 → 지침)에 붙여 넣기, 프로젝트 문서 보관 |

   공통 지침을 사람이 따로 붙여 넣을 일은 폴더 없는 대화 말고는 없습니다. 모든 프로젝트에 같은 일하는 규칙은 세팅이 프로젝트 지시 파일(CLAUDE.md 또는 AGENTS.md)에 넣습니다.
6. **단계 진행.** 고른 범위대로 정의 → 조사 → 설계 → 만들기·검증 → 회고. 프로젝트 전체로 고른 것은 프로젝트 지시 파일의 Apply 줄에 남아 다음 세션도 다시 묻지 않습니다. 이번 일에만 고른 것은 보고에만 적고 일이 끝나면 사라집니다.

## 업데이트

버전마다 [CHANGELOG.md](CHANGELOG.md)에 바뀐 것, 해야 할 것, 옮기는 법이 있습니다. 쓰는 버전은 프로젝트 지시 파일의 'Playbook' 줄(6.x까지는 '플레이북' 줄)에 적혀 있습니다.

- 플러그인: `claude plugin update project-playbook`, 그다음 아래 에이전트 문장으로 프로젝트 문서를 옮깁니다.
- 에이전트에게 맡기기: "project_playbook을 업데이트해 줘" + 새 버전의 AGENT_SETUP.md 주소. 에이전트가 'Playbook' 줄 다음 버전부터 To do(해야 할 것)와 Migration(옮기는 법)을 모아 표로 보여 주고, 확인받은 뒤 고칩니다.
- 손으로: 위 CHANGELOG에서 내 버전보다 새 절의 '해야 할 것'을 차례로 합니다.

## 쓰는 법

| 일 | 어떻게 |
| --- | --- |
| 새 프로젝트 | `/playbook setup` → 실행·전체 검사·테스트 하나·보안 검사 명령, 권한 규칙, 일하는 규칙이 들어간 프로젝트 지시 파일 하나(Claude Code만 쓰면 `CLAUDE.md`, 그 밖이나 여럿이면 `AGENTS.md`, 이미 있는 쪽에 합침), 빠른 검사 훅(선택) |
| 만들기만 (가장 좁은 커스텀) | `/playbook build` 바로. 계획·조사·설계 메모 몇 줄 확인 → 실패하는 테스트(글이면 체크리스트) → 구현 → 리뷰. 문서와 세팅 없음 |
| 전체 적용 | `/playbook define` → `/playbook study` → `/playbook design` → 항목(R)마다 `/playbook build` → `/playbook retro` |

스킬은 `playbook` 하나이고, 뒤에 단계 이름을 붙여 부릅니다(`/playbook setup`, `/playbook define`, `/playbook study`, `/playbook design`, `/playbook build`, `/playbook retro`). 단계 없이 `/playbook`만 부르면 위 '어떻게 적용되나요' 2~3처럼 상황과 적용 방식을 먼저 묻습니다. 플러그인으로 설치하면 앞에 `project-playbook:`가 붙어 보일 수 있습니다(예: `/project-playbook:playbook build`).

## 시스템, 게임, 코드 없는 결과물

흐름은 같습니다. 게임은 AI가 "작동하는가"는 검사해도 재미·손맛은 못 보기 때문에, 정의·세팅·설계·만들기·검증에 "게임이면 더하기" 항목(핵심 재미 가설, 매번 같은 결과가 나오는 실행과 입력 리플레이, 직접 플레이 판정, 에셋 라이선스)이 붙습니다.

글·콘텐츠·조사처럼 결과물이 코드가 아니면 "코드 없는 결과물이면" 항목을 따릅니다: DESIGN.md를 만들지 않고, 항목 하나 = 글·결과물 하나, 테스트 대신 체크리스트와 이전 대화를 모르는 검토자, 끝은 사람 확인. 프로젝트 문서 폴더는 저장소 대신 그 프로젝트 폴더입니다.

## 단계

세팅 → 정의 → 조사 → 설계 → 만들기·검증(항목마다, 끝에 검증과 내보내기) → 회고. 단계와 스킬이 하나씩 맞습니다. 계속 운영하면 내보낸 뒤 운영 점검 → 갱신 → 회고가 점검 주기마다 돕니다. 단계에는 번호를 붙이지 않습니다(번호는 계획서의 장 번호에만).

## 용어

한 낱말은 한 뜻으로만 씁니다. 특히 "계획"은 PLAN.md(계획서)에만 씁니다. 에이전트용 절차·템플릿은 영어이므로 영어 낱말도 이 표 하나로 맞춥니다(영어에서 "plan"은 PLAN.md에만).

| 말 | 영어 | 뜻 |
| --- | --- | --- |
| 플레이북 | playbook | 이 저장소 전체: 단계, 문서 양식, 스킬, 검사 장치 |
| 세팅 | setup | 프로젝트를 준비하는 단계(`/playbook setup`) |
| 만들기만 | build only | 커스텀 중 가장 좁은 선택. 프로젝트 문서와 세팅 없이 만들기·검증 단계만: 계획·조사·설계 메모를 한 번에 확인받고 → 완료 검사 → 만들기 → 리뷰. 메모와 결과는 PR 설명·커밋 메시지(저장소가 없으면 보고)에 |
| 적용 방식 | how to apply (full / custom / skip) | 스킬이 켜지면 처음에 묻는 것. 전체 적용 = 단계와 프로젝트 문서 모두, 커스텀 = 에이전트가 이 프로젝트에 맞게 단계·문서·검사 조합을 제안하고 사용자가 고침(가장 좁게는 만들기만: 문서 없이 계획·조사·설계 메모), 안 씀 = 플레이북 없이. 이번 일에만인지 프로젝트 전체인지도 묻고, 프로젝트 전체면 지시 파일의 Apply 줄에 적는다. 물을 때 단계마다 하는 일을 짧게 설명하고, 플레이북은 일의 크기를 판단하지 않는다 |
| Apply 줄 | Apply line | 프로젝트 지시 파일에서 Playbook(설치한 버전) 줄 아래. 프로젝트 전체로 고른 적용 방식(full / custom: … / skip)을 적어 다음 세션이 다시 묻지 않게 한다. 없으면 전체 적용으로 본다 |
| 리뷰 종류 | review (independent / self-review / human) | 독립 리뷰 = 작업을 못 본 리뷰어나 새 세션에 바뀐 파일·R-번호·완료 기준·실행한 명령과 출력만 넘김. 띄울 수 없으면 자기 검토(독립 아님)로 표시하고 사람 확인. 진행표 검증 표의 '리뷰' 칸 |
| 결정 | decisions | 진행표 '결정' 표. 이후 일이 기대는 결정(대안 중 고른 것, 계획 변경)을 날짜·버린 대안·이유와 한 줄씩 |
| 품질 요구 | quality needs | 계획서 1장. 속도·접근성·기기와 브라우저·언어 중 해당하는 것만(없으면 "없음") |
| 위험 표 | risk table | 계획서 1장. 위험마다 가능성·영향·대응·일어나고 있다는 신호. 만들기 중 신호가 보이면 알리고, 마일스톤마다 다시 본다 |
| 비용·수익 타당성 | cost and benefit check | 정의에서 원하는지 묻고, 원하면 조사에서 비용(만드는 시간·운영비·요금)과 기대 이익을 따져 계속·조정·중단을 사용자가 정한다. 계획서 3장 |
| 일하는 규칙 | working rules | 프로젝트 지시 파일 끝의 절(소통·검증·문서와 기록·범위와 안전). 모든 프로젝트에 같고 세팅이 그대로 넣는다. 7.1.1까지의 전역 지시 파일을 대신한다 |
| 프로젝트 문서 | project documents | 아래 네 문서를 함께 부르는 말. 프로젝트 지시 파일의 '프로젝트 문서' 줄이 가리키는 폴더(기본 `docs/project/`)에 둔다 |
| 계획서 | PLAN (PLAN.md) | PLAN.md. 무엇을 왜 언제까지 |
| 조사서 | STUDY (STUDY.md) | STUDY.md. 근원 니즈마다 검증된 방법 |
| 설계서 | DESIGN (DESIGN.md) | DESIGN.md. 아키텍처와 항목마다의 기능 설계 |
| 진행표 | PROGRESS (PROGRESS.md) | PROGRESS.md. 항목 진도, 작업 체크, 검증 표 |
| 근원 니즈 (N-1) | root need (N-1) | 요구가 생긴 진짜 이유. 계획서 2장 |
| 항목 (R-01) | item (R-01) | 사용자가 확인할 수 있는 결과물 한 단위(기능 하나, 글 한 편). 모은 것이 항목 목록, 계획서 4장 |
| 작업 (T-01) | task (T-01) | 항목을 만들기 위한 할 일. 진행표에만 |
| 완료 기준 | completion criteria | 항목이 끝났는지 통과/실패로 판정하는 문장. 계획서 4장에만 쓰고 다른 문서는 R-번호로 가리킨다 |
| 운영 | operations (one-off / ongoing) | 결과물을 내보낸 뒤에도 계속 돌리고 고치는 일(글·콘텐츠면 공개해 둔 채 고치는 일). 계획서 0장에서 '한 번 쓰고 끝 / 계속 운영'을 고른다 |
| 낡는 것 (O-1) | what goes stale (O-1) | 시간이 지나면 맞지 않게 되는 것(시스템·데이터·외부 기준). 설계서 4장에 신호·점검 주기·갱신 방법과 함께 |
| 운영 점검 | operations check | O-번호마다 신호를 보고 그대로·갱신·문제를 남기는 일. 진행표 '운영 점검' 표 |
| 용어집 | glossary | 계획서 0장에 이 프로젝트에서 특별한 뜻으로 쓰는 말을 한 뜻씩 적는 칸. 플레이북 자신의 말은 이 표에 |
| 배운 것 | lessons | 진행표 '배운 것'. 항목을 만들다 걸린 함정 중 다음 항목도 걸릴 것을 한 줄씩. 항목을 시작할 때 읽고 회고가 모은다 |
| 마일스톤 | milestone | 여러 항목을 묶은 중간 목표. 계획서 0장 큰 일정에 목표일과 끝나면 볼 수 있는 것을 적는다. 플레이북의 '단계'와 다른 말 |

스킬은 `playbook` 하나이고, 단계마다 절차 파일이 하나씩 있습니다(`skills/playbook/stages/`). 단계 이름은 영어로 부릅니다(setup 세팅, define 정의, study 조사, design 설계, build 만들기·검증, retro 회고). 하나로 묶은 것은 설치·업로드·업데이트를 한 번에 하려는 것이고, 단계마다 파일을 나눈 것은 부른 단계의 절차만 읽게 하려는 것입니다. 단계와 스킬에 번호를 붙이지 않는 것은 계획서 장 번호(0~5)와 섞이지 않게 하려는 것입니다.

| 단계 | 부르는 법 | 끝나면 남는 것 |
| --- | --- | --- |
| 세팅 | `/playbook setup` | 프로젝트 지시 파일(일하는 규칙·명령 네 개·플레이북 버전), 권한 규칙, 돌아가는 뼈대 |
| 정의 | `/playbook define` | 계획서 0~2장: 목적·결과물·기한, 지킬 것·관련 법령·운영, 기대와 어려움, 근원 니즈, 하지 않을 것 |
| 조사 | `/playbook study` | 조사서, 계획서 3장 조사 결론 |
| 설계 | `/playbook design` | 계획서 4장 항목 목록(R-번호, 완료 기준, 우선순위, 목표일), 설계서(계속 운영이면 4장 운영과 수명주기), 진행표의 작업과 기간 |
| 만들기·검증 | `/playbook build` | 항목마다: 결과물(코드·테스트 또는 글)과 리뷰, 진행표 작업 체크·검증 표. 마일스톤·프로젝트 끝에: 보안 점검 표(S1~S6), 운영 점검 리허설, 승인된 결과물과 '완성한 것', 운영 점검 첫 날짜 |
| 회고 | `/playbook retro` | 지시 파일·권한·절차 변경, 계속 운영이면 설계서 4장 고침 |

| 문서 | 담는 것 |
| --- | --- |
| PLAN.md (계획서) | 0 개요(목적·결과물·누구·기한·지킬 것·관련 법령·운영·용어집), 1 기대와 어려움, 2 근원 니즈, 3 조사 결론, 4 항목 목록과 일정(R·완료 기준·우선순위·목표일), 5 링크 |
| STUDY.md (조사서) | N-번호별 검증된 방법과 결론(그대로·고쳐서·새로) |
| DESIGN.md (설계서) | 전체 아키텍처, R-번호별 기능 설계(동작 수준), 바뀐 곳, 운영과 수명주기(O-번호, 계속 운영일 때) |
| PROGRESS.md (진행표) | 지금 현황(다음 세션에 넘기는 인수인계), 항목 진도, 작업 T 체크 목록과 기간, 배운 것, 검증 표, 보안 점검 표, 완성한 것, 운영 점검 표 |

계획서는 "무엇을 언제까지"(약속), 진행표는 "어디까지 했나"(작업 일지)입니다.

**원본은 한 곳입니다.** 코드가 있으면 저장소의 프로젝트 문서 폴더, 없으면 그 프로젝트 폴더가 원본입니다. 클라우드 드라이브 등에 사본을 두면 프로젝트 지시 파일의 '사본' 줄에 위치와 갱신 시점(예: PR 머지 때)을 적고, 사본 맨 위에 원본 위치를 적어 사본에서는 고치지 않습니다. 문서마다 머리말 `id`가 있어 옮기거나 사본을 만들어도 같은 문서로 알아봅니다. 저장 위치나 기록 도구의 규칙은 무언가를 보태는 것만 따릅니다(머리말 칸, 저장 위치, 더 엄격한 안전 규칙). 단계·문서 양식·완료 조건을 바꾸라는 규칙은 따르지 않고 사용자에게 묻습니다(일하는 규칙의 한 줄).

## 보안 점검

새 단계를 두지 않고 세 곳에 한 줄씩 있습니다. 계획서 0장에 '지킬 것'(새면 아픈 것)과 보안 수준(기본 / 높음), 프로젝트 지시 파일에 '보안 검사' 명령(비밀값·의존성 취약점), 만들기·검증의 끝(마일스톤·프로젝트 끝)에 진행표 '보안 점검' 표 S1~S6을 하나씩 확인합니다. 관련 법령·약관도 같은 식입니다: 정의에서 이 일에 걸리는 것과 대상 지역을 적고, 조사에서 현행 원문(시행일·최근 개정·곧 시행될 개정)을 확인해 설계에 넣고, 검증에서 S6으로 다시 확인합니다. 법률 판단은 사람 확인입니다. 기준은 그 표에만 있고, 근거는 OWASP Top 10:2025, OWASP 에이전트 Top 10, NIST SSDF(법령을 요구사항에 넣고 해마다 다시 보기)입니다. 보안 수준이 '높음'일 때만 설계서 신뢰 경계와 보안 리뷰를 더합니다.

## 운영과 수명주기

이것도 새 단계를 두지 않고 기존 단계에 들어 있습니다. 계획서 0장 '운영'이 '한 번 쓰고 끝'이면 모두 건너뜁니다.

| 단계 | 하는 일 |
| --- | --- |
| 정의 | 한 번 쓰고 끝인지, 계속 운영하는지(누가, 언제까지) |
| 설계 | 설계서 4장: 시간이 지나면 낡는 것을 O-번호로. 시스템(의존성·외부 API의 지원 종료), 데이터(만들기→보관→갱신→보관 기한→파기, 백업과 복구), 외부 기준(추적 목록·기준값·요금·법령). 줄마다 낡았다는 신호, 점검 주기, 갱신 방법과 승인자. 신호를 보는 장치가 필요하면 항목(R)으로 |
| 만들기·검증 (끝) | 리허설: O-번호마다 점검을 한 번 실제로 돌려 진행표 '운영 점검'에 남긴다 |
| 만들기·검증 (내보내기) | 맡는 사람과 첫 점검 날짜를 정해 일정이나 예약 실행에 넣는다 |
| 운영 중 | 점검 주기마다 신호를 본다 → 그대로면 다음 날짜만 / 갱신은 만들기만(`/playbook build`) / 목적·근원이 바뀌면 `/playbook define`부터 → 회고 4번으로 목록과 주기를 고친다 |

예: 증시 서비스가 종목 10개를 추적하면 "추적 종목 목록"이 O-1(외부 기준)입니다. 신호는 "거래대금 상위에서 빠진 종목이 생김", 주기는 매월, 갱신은 후보를 뽑아 사람이 승인. 근거는 Vogels "You build it, you run it", Google SRE의 출시 준비 검토(PRR)와 toil, Google ML 기술 부채 논문(세상이 바뀌는 것, 데이터 의존성), GDPR 보관 제한 원칙입니다(화면의 원칙 "끝난 뒤 돌릴 것까지 설계").

## 함부로 바꾸면 안 되는 부분

다른 곳의 규칙(클라우드 폴더의 운영 규칙, 다른 에이전트 설정 등)이 이 플레이북의 파일 경로와 제목을 그대로 가져다 씁니다. 그래서 아래 표에 있는 것을 바꾸면 그쪽이 깨집니다. 바꿔야 하면 메이저 버전을 올리고, 그 규칙을 쓰는 쪽에 알릴 것을 CHANGELOG에 적습니다. `test/independence.test.js`가 이 표대로 검사합니다. 반대로 이 플레이북은 다른 서비스나 저장소를 가리키지 않습니다(서비스 이름이 들어가면 같은 테스트가 실패).

| 무엇 | 파일 | 고정된 것 |
| --- | --- | --- |
| 계획서 템플릿 | `skills/playbook/assets/PLAN.md` | `id:` `## 0. Overview` `## 1. Expectations and difficulties` `## 2. Root needs` `## 3. Study conclusions` `## 4. Items and schedule` `## 5. Links` |
| 조사서 템플릿 | `skills/playbook/assets/STUDY.md` | `id:` |
| 설계서 템플릿 | `skills/playbook/assets/DESIGN.md` | `id:` `## 1. Architecture` `## 2. Feature design` `## 3. Changes` `## 4. Operations and lifecycle` |
| 진행표 템플릿 | `skills/playbook/assets/PROGRESS.md` | `id:` `## Current status` `## Item progress` `## Tasks` `## Decisions` `## Lessons` `## Verification` `## Security check` `## Done` `## Operations check` |
| 설치 없이 세팅 | `AGENT_SETUP.md` | `skills/playbook/stages/setup.md` |
| 번호 | `skills/playbook/assets/PLAN.md` | `N-1` `R-01` `T-01` |

## 훅 (Claude Code 플러그인)

| 훅 | 하는 일 | 켜기 / 끄기 |
| --- | --- | --- |
| 테스트 보호 | git에 이미 있는 테스트 파일을 고치려 하면 사람에게 묻는다. 기존 파일에 케이스를 더하는 것도 묻는다. 새 테스트 파일은 그대로. 편집 도구만 보므로 셸 명령(sed, rm 등)으로 바꾸는 것은 막지 못한다 | 기본 켜짐. 끄려면 프로젝트에 `.claude/allow-test-edits` 파일 |
| 빠른 검사 | 파일이 바뀐 턴이 끝날 때 빠른 검사를 돌리고, 실패하면 턴을 끝내지 못하게 한다. 한 번 막은 뒤 이어진 턴에서는 다시 막지 않는다(이번 일과 상관없는 실패로 되풀이되지 않게). 저장소 파일의 명령은 남이 넣었을 수도 있으므로 사용자가 승인한 명령만 돌린다 | 기본 꺼짐. 켜려면 `.claude/fast-check`에 명령 한 줄(타입·린트. 테스트는 넣지 않는다), 그리고 훅이 처음 알려 주는 승인 줄을 사용자가 직접 `~/.claude/fast-check-approved`에(권한 템플릿이 에이전트의 편집을 막음). 명령이 바뀌면 다시 승인 |

훅은 bash로 돕니다. Windows는 Git Bash가 있어야 하고, 없으면 훅만 건너뜁니다.

권한 템플릿이 막는 것은 편집·읽기 도구로 비밀 파일(`.env`, `*.pem`, `*.key`, `~/.ssh`, `~/.aws` 등)을 읽는 것과, 안전장치를 끄는 파일(`.claude/allow-test-edits`, `~/.claude/fast-check-approved`)을 편집 도구로 고치는 것입니다. push와 권한 설정·빠른 검사 명령 파일을 고치는 것은 확인받고, 세팅이 이 프로젝트의 배포·마이그레이션·삭제·게시 명령을 찾아 확인 목록에 더합니다. 셸 명령(`cat .env`, `touch`)까지 막지는 못하므로, 비밀값은 저장소 밖에 두는 것이 먼저입니다.

## 다른 스킬과 함께 쓸 때

- 이 플레이북의 스킬은 새 프로젝트·기능·결과물을 시작할 때 에이전트가 스스로 부릅니다(질문·한 줄 수정에는 끼어들지 않습니다). 자동 호출은 에이전트의 판단이라 가끔 놓칠 수 있으니, 그럴 때는 `/playbook <단계>`로 직접 부릅니다. 같은 때에 켜지는 다른 자동 스킬이 있으면 아래처럼 플레이북은 프로젝트 전체를 챙기는 일만 맡습니다.
- 테스트 먼저·완료 전 검증·코드 리뷰를 다루는 다른 스킬이 있으면 `/playbook build`는 그 절차를 따르고, 프로젝트 문서와 연결하는 일만 맡습니다.
- 세부 구현 방법(파일·함수 단위)은 항목을 구현할 때 그 항목만 만듭니다. DESIGN.md에는 동작 수준까지만 씁니다.
- 설계나 할 일 목록을 따로 만드는 스킬(브레인스토밍·작업 순서 작성 스킬 등)이 있어도 설계와 할 일 나누기는 프로젝트 문서 네 개에만 씁니다. 프로젝트 지시 파일 템플릿에 이 줄이 들어 있습니다.
- 기억·기록 도구는 필수가 아닙니다. 연결돼 있으면 그 도구의 지침대로 일의 시작·결정·끝을 남기고(프로젝트 지시 파일의 일하는 규칙 한 줄), PR 설명에는 그 기록의 링크나 id를 답니다. 이 플레이북은 특정 도구에 기대지 않습니다.
- 다른 체계가 지시 파일에 넣으라는 줄은 `/playbook setup`이 `# 연동` 제목 아래에 모읍니다.

## 다른 플레이북과 무엇이 다른가

공개된 코딩 에이전트용 플레이북·스킬 묶음(테스트 먼저·리뷰·작업 순서를 다루는 스킬 모음, 명세 중심 도구, 역할 에이전트 묶음 등)과 겹치는 부분이 있지만, 이 플레이북은 그것들을 대신하지 않고, **그 위에서 프로젝트 전체를 챙기는 역할**을 합니다. 코드 한 줄을 어떻게 쓰느냐보다 "무엇을 왜 언제까지, 끝난 뒤 누가 어떻게 돌리나"를 프로젝트 문서 네 개로 붙잡습니다.

| 이 플레이북이 맡는 것 | 다른 스킬에 맡기는 것 |
| --- | --- |
| 근원 니즈(N-번호)까지 내려가는 정의, 등급(A·B·C)을 매긴 조사 | 테스트 먼저, 완료 전 검증, 코드 리뷰의 세부 절차 |
| 항목·완료 기준·일정(계획서 4장)과 진행표의 인수인계·배운 것 | 브레인스토밍, 파일 단위 구현 계획 |
| 보안 점검 S1~S6과 관련 법령의 현행 원문 확인 | 언어·프레임워크별 요령 |
| 운영과 수명주기(O-번호), 코드 없는 결과물(글·콘텐츠·조사)과 게임 | |

**언제 다른 걸 쓰나.** 한두 시간짜리 버그 수정이나 기능 하나라면 이 플레이북의 만들기만(`/playbook build`)이나 다른 스킬 묶음 하나로 충분합니다. 여러 세션에 걸치고, 기한이 있고, 끝난 뒤에도 돌려야 하거나 코드가 아닌 결과물이 섞이면 이 플레이북을 쓰고 세부 절차는 다른 스킬에 맡깁니다. 효과는 `eval/TASKS.md`의 고정 과제(코드 하나, 코드 없는 것 하나)로 버전마다 같은 방식으로 재고 그 파일의 결과 기록에 남깁니다.

## 고치는 법

원본은 `catalog/playbook.json`(화면 설명·원칙·출처), `skills/`(단계 규칙, 영어. 화면의 '이 단계가 끝나면 확인할 것'은 절차 파일 끝의 'Before you finish' 목록을 한국어로 옮긴 것으로 catalog의 `checks`·`finish`에 있다. 한쪽을 고치면 다른 쪽도 고치고, 항목 수가 다르면 build가 막는다), `agents/`, `hooks/`입니다. 고친 뒤:

```
node build.js                # 검사 후 site/의 페이지(*.html)·site/llms.txt 생성
node --test test/*.test.js   # 검사 (훅 동작 포함)
claude plugin validate .     # 플러그인 형식 검사 (Claude Code가 있으면)
```

`catalog/playbook.json`과 `.claude-plugin/plugin.json`의 `version`을 함께 올리고, 버전이 적힌 곳(README·AGENT_SETUP.md의 고정 주소, 프로젝트 지시 파일 템플릿의 'Playbook' 줄)을 맞춥니다(`node build.js`가 확인). `CHANGELOG.md` 맨 위에 `## 버전 (날짜)` 절을 더하고 영어로 네 줄을 씁니다: Changed(3줄 안), To do(플러그인 사용자 / 복사해 쓰는 사람 / 진행 중인 프로젝트 문서), Migration(없으면 "none"), Evidence(링크. 긴 이유는 PR 설명에). main에 머지되면 저장소의 작업 흐름이 `v버전` 태그와 릴리스를 만들고 화면을 다시 올립니다. 시운전 과제와 결과 기록은 [eval/TASKS.md](eval/TASKS.md)에 있습니다. 플레이북 자신의 정기 점검은 [UPKEEP.md](UPKEEP.md)입니다.

## 정기 점검과 개선

플레이북도 만들고 끝이 아니라 계속 손보는 결과물이라, 다른 프로젝트에 요구하는 방식 그대로 매주 점검합니다(일요일 새벽에 예약 실행으로 점검하고, 두 시간 뒤 결과를 확인해 채팅으로 알립니다). 일정, 예약 실행에 줄 지시문, 절차는 모두 [UPKEEP.md](UPKEEP.md) 한 곳에 있어서, 다른 환경으로 옮겨도 그 파일대로 예약을 다시 만들면 됩니다.

| 묻는 것 | 보는 것 |
| --- | --- |
| ① 지금도 잘 돌아가나 | README의 설치 방법과 세팅 문장을 빈 폴더에서 그대로 해 보고, 빌드·검사가 통과하는지, 시운전 기록이 최신 판인지 |
| ② 기대고 있는 것이 바뀌었나 | 근거로 든 글·문서가 아직 열리는지, 새 판이 나왔는지. 에이전트 기능(스킬 형식·자동 호출·훅·권한·지침 칸)이 공식 변경 기록에서 바뀌었는지 |
| ③ 더 나은 방법이 나왔나 | 공식 문서와 지금 활발한 전문가 글. 전문가는 정해 두지 않습니다: 매번 최근 글을 찾아 쓸모가 확인된 사람·사이트를 넣고, 석 달 동안 새 내용이 없던 곳은 뺍니다 |

결과는 **GitHub 이슈 하나**(라벨 `upkeep`)로 옵니다. 고치자는 제안마다 **무엇을 봤고 → 무엇이 확인됐고 → 그대로 두면 무엇이 문제라서 고쳐야 하고 → 어느 파일을 어떻게 고치자는지**, 그리고 버전 영향(패치·마이너·메이저)과 근거 링크를 적습니다. 바뀐 게 없으면 "지난 점검 뒤 바뀐 것 없음"입니다. 점검은 아무것도 고치지 않고, 사람이 이슈에서 고른 제안만 이후 작업에서 고칩니다(근거·CHANGELOG·시운전). 머지하면 태그·릴리스 zip·화면이 자동으로 나갑니다.

## 라이선스

MIT ([LICENSE](LICENSE)).
