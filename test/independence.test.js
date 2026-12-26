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
    ...[...walk('skills'), ...walk('hooks')].map(f => [f, r(f)])];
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

// 단계가 앞뒤로 이어지는지: 'Starts from'에 적힌 것은 모두 앞 단계의 'Leaves'에 있어야 한다.
const STAGES = ['define', 'study', 'design', 'setup', 'build', 'operate'];
const THINGS = ['the 1-3-9 in the instruction file', 'commands and permissions', 'the released result', "the user's request"];
const ends = (stage, label) => {
  const m = r(`skills/playbook/stages/${stage}.md`).match(new RegExp(`^\\*\\*${label}:\\*\\* (.+)$`, 'm'));
  assert.ok(m, `${stage}.md: '${label}' 줄 없음`);
  const out = new Set(THINGS.filter(t => m[1].includes(t)));
  for (const [, doc, a, b] of m[1].matchAll(/([A-Z]+\.md) (\d)(?:-(\d))?/g)) for (let n = +a; n <= +(b || a); n++) out.add(`${doc} ${n}`);
  assert.ok(out.size, `${stage}.md: '${label}' 줄에서 읽은 것이 없다`);
  return out;
};

test('단계마다 앞 단계가 남긴 것에서 시작하고, 남긴 것은 뒤에서 쓰인다', () => {
  const left = new Set(["the user's request"]), used = new Set();
  for (const s of STAGES) {
    for (const x of ends(s, 'Starts from')) { assert.ok(left.has(x), `${s}: '${x}'를 남긴 앞 단계가 없다`); used.add(x); }
    for (const x of ends(s, 'Leaves')) left.add(x);
  }
  assert.deepStrictEqual([...left].filter(x => !used.has(x)), [], '남겼는데 아무 단계도 쓰지 않는 것');
});

test('시작과 남기는 것에 적힌 문서의 장이 양식에 있다', () => {
  for (const s of STAGES) for (const l of ['Starts from', 'Leaves']) for (const x of ends(s, l)) {
    const m = x.match(/^([A-Z]+\.md) (\d)$/);
    if (m) assert.match(r(`skills/playbook/assets/${m[1]}`), new RegExp(`^## ${m[2]}\\. `, 'm'), `${s}: ${x}`);
  }
});

// 웹 주소로는 폴더 안의 목록을 볼 수 없으니, 설치 안내가 양식 파일 이름을 빠짐없이 적어야 한다.
test('AGENT_SETUP.md에 assets/의 파일 이름이 모두 있다', () => {
  const line = r('AGENT_SETUP.md').split('\n').find(l => l.startsWith('- `skills/playbook/assets/`')) || '';
  const named = [...line.matchAll(/`([\w.-]+\.\w+)`/g)].map(m => m[1]).sort();
  assert.deepStrictEqual(named, walk('skills/playbook/assets').map(f => path.basename(f)).sort());
});
