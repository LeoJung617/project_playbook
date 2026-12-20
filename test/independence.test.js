// 플레이북이 바깥 서비스에 기대지 않는지, 다른 곳이 기대는 부분(README '함부로 바꾸면 안 되는 부분' 표)이 지켜지는지 검사한다.
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '..');
const r = p => fs.readFileSync(path.join(root, p), 'utf8');
const walk = d => fs.readdirSync(path.join(root, d), { withFileTypes: true })
  .flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);

// 특정 저장소·기록 서비스 이름. 이 플레이북은 "연결돼 있으면"으로만 쓴다.
// 영어 이름은 낱말 경계로 본다('test-driven' 같은 일반 낱말에 걸리지 않게).
const banned = /\b(google|drive|notion|obsidian|dropbox|onedrive|icloud|slack|jira|confluence|muninn|supabase|vercel)\b|드라이브|노션|무닌/i;

test('금지어는 서비스 이름에만 걸린다', () => {
  for (const t of ['Google Drive', 'drive 폴더', '노션에', 'Slack']) assert.ok(banned.test(t), t);
  for (const t of ['test-driven', 'Spec-Driven-Development', 'driver', 'slacking']) assert.ok(!banned.test(t), t);
});

test('플레이북 본문에 특정 서비스 이름이 없다', () => {
  const D = JSON.parse(r('catalog/playbook.json'));
  delete D.sources; // 근거 출처의 기관명은 예외
  const texts = [['catalog/playbook.json', JSON.stringify(D)], ['AGENT_SETUP.md', r('AGENT_SETUP.md')],
    ...[...walk('skills'), ...walk('agents'), ...walk('hooks')].map(f => [f, r(f)])];
  const hits = texts.filter(([, t]) => banned.test(t)).map(([f, t]) => `${f}: ${t.match(banned)[0]}`);
  assert.deepStrictEqual(hits, []);
});

test("README '함부로 바꾸면 안 되는 부분' 표대로 파일과 고정된 것이 있다", () => {
  const sec = r('README.md').split('## 함부로 바꾸면 안 되는 부분')[1].split('\n## ')[0];
  const rows = sec.split('\n').filter(l => /^\| [^-]/.test(l)).slice(1);
  assert.ok(rows.length >= 5, '함부로 바꾸면 안 되는 부분 표가 비었다');
  for (const row of rows) {
    const [, , file, fixed] = row.split('|').map(c => c.trim());
    const f = file.replace(/`/g, '');
    assert.ok(fs.existsSync(path.join(root, f)), '없는 파일 ' + f);
    const text = r(f);
    for (const m of fixed.matchAll(/`([^`]+)`/g)) {
      const ok = m[1] === 'id:' ? /^---\nid: /.test(text) : text.includes(m[1]);
      assert.ok(ok, `${f}: '${m[1]}' 없음`);
    }
  }
});
