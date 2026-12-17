# AGENTS.md

이 저장소(project_settings)는 프로젝트 개발 세팅(체크리스트·템플릿·스킬)입니다. 사람용 설명은 README.md.

- 원본: `catalog/playbook.json`, `templates/`, `skills/`. `site/index.html`은 `node build.js`가 만들며 직접 고치지 않습니다.
- 바꾼 뒤 `node build.js`와 `node --test test/*.test.js`가 통과해야 합니다.
- 규칙을 더하거나 바꿀 때는 근거(원문을 열어 확인한 링크, 또는 실제 사건)를 `sources`와 CHANGELOG.md에 남깁니다.
- 특정 외부 도구·서비스를 전제로 한 내용은 넣지 않습니다. 어떤 프로젝트에서도 그대로 쓸 수 있어야 합니다.
- 같은 지시를 두 곳에 쓰지 않습니다. 전역 CLAUDE.md 템플릿은 20줄 안팎을 넘기지 않습니다.
