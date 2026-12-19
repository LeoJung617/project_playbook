// 단계 규칙은 SKILL.md(에이전트가 따르는 원본)와 catalog의 단계 설명(화면) 두 곳에 있다.
// 한쪽만 고쳐 어긋나지 않도록, 두 곳에 함께 있어야 할 핵심 문장을 본다. 규칙을 바꾸면 이 목록도 고친다.
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '..');
const D = JSON.parse(fs.readFileSync(path.join(root, 'catalog/playbook.json'), 'utf8'));

const shared = {
  'playbook-define': ['두세 번 거슬러 물어', '(추론)', '계속 운영'],
  'playbook-study': ['30분', '원문을 열어', '곧 시행될 개정'],
  'playbook-design': ['세션 하나 = PR 하나', '가장 위험한 가설', 'R-번호로 가리킨다', '동작 수준', '낡았다는 신호', 'R 항목으로 더한다'],
  'playbook-build': ['실패하는 테스트', '구현한 대화를 모르는', '리허설', '사본에서', '작은 일로', '첫 점검 날짜', '종료 기한과 실제 완료일'],
  'playbook-retro': ['오래된 지시, 없는 파일 참조, 서로 충돌하는 지시', '한 번도 채우지 않은 칸·표', '점검 주기마다'],
};

for (const [skill, phrases] of Object.entries(shared)) {
  test(`${skill}: 스킬과 화면 설명에 같은 핵심 문장`, () => {
    const screen = JSON.stringify(D.phases.filter(p => p.skill === skill || (p.setting || '').includes('/' + skill)));
    const agent = fs.readFileSync(path.join(root, 'skills', skill, 'SKILL.md'), 'utf8');
    for (const p of phrases) {
      assert.ok(screen.includes(p), `화면 설명(catalog)에 '${p}' 없음`);
      assert.ok(agent.includes(p), `SKILL.md에 '${p}' 없음`);
    }
  });
}
