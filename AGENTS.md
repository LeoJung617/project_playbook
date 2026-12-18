# AGENTS.md

이 저장소(project_playbook, 옛 이름 project_settings)는 프로젝트 플레이북입니다(코드 개발과 글·콘텐츠처럼 코드 없는 결과물). Claude Code 플러그인이자 스킬 묶음이며, 사람용 설명은 README.md.

- 원본: `catalog/playbook.json`, `skills/`(템플릿은 각 스킬의 `assets/`), `agents/`, `hooks/`, `.claude-plugin/`. `site/index.html`은 `node build.js`가 만들며 직접 고치지 않습니다.
- `AGENT_SETUP.md`는 설치 없이 에이전트에게 맡길 때 읽는 문서입니다. 스킬 내용을 옮겨 쓰지 않고 경로만 가리킵니다.
- 바꾼 뒤 `node build.js`, `node --test test/*.test.js`가 통과해야 합니다(node만 있으면 됩니다). Claude Code가 있으면 `claude plugin validate .`도.
- README의 '바깥 약속'(템플릿 경로, 장 제목, 머리말 id)은 다른 곳의 규칙이 기대는 것입니다. 바꾸면 메이저 버전을 올리고 CHANGELOG에 바깥에 알릴 것을 씁니다.
- 스킬은 단계에 연결하고(`phases[].skill`), 직접 부를 때만 동작하게 둡니다. 스킬이 가리키는 파일은 그 스킬 폴더 안에 둡니다.
- 규칙을 더하거나 바꿀 때는 근거(원문을 열어 확인한 링크, 또는 실제 사건)를 `sources`와 CHANGELOG.md에 남깁니다. 근거가 없으면 `note`에 없다고 씁니다.
- 특정 언어·엔진·OS·외부 서비스를 전제로 하지 않습니다. 명령은 역할(실행, 전체 검사, 테스트 하나)로 씁니다.
- 다른 체계(도구 설치 목록, 기억 도구, 저장소 규칙)에 기대지 않습니다. 연결은 "연결돼 있으면"으로만 쓰고, 그 도구의 이름을 넣지 않습니다.
- 용어는 README의 '용어' 표를 따릅니다. 한 낱말은 한 뜻으로만 쓰고, 새 낱말이 필요하면 먼저 그 표에 넣습니다. "계획"은 PLAN.md(계획서)에만 씁니다.
- 같은 지시를 두 곳에 쓰지 않습니다. 전역 지시 파일 템플릿은 20줄을 넘기지 않습니다.
