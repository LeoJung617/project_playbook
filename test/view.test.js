// 문서 화면과 앞뒤 연결 표를 만드는 view.js 검사. 영어 양식의 모양 그대로 쓴 작은 프로젝트로 돌려 본다.
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const { spawnSync } = require('node:child_process');
const script = path.join(__dirname, '..', 'skills/playbook/assets/view.js');

const PRIN = 'Why: Orders are late because the files are joined by hand.\n\n' + [1, 2, 3].map(w => `What ${w}: Goal ${w} is reached.\n` + [1, 2, 3].map(h => `- How ${w}.${h}: Way ${w}.${h} is kept.`).join('\n')).join('\n\n') + '\n';
const DOCS = {
  PLAN: '# Shop: plan\n\n> Why.\n\n## 1. Why\n1. Why is that wanted? To order on Monday.\n\n## 4. Items\n| No. | What the user gets | For which What | Comes from | Done when | Priority |\n| --- | --- | --- | --- | --- | --- |\n| R-01 | One table | 1 | ST-1 | The totals are right | must |\n| R-02 | A warning | 2 | added 2027-01-02: a shop changed its file | It warns | must |\n',
  STUDY: '# Shop: study\n\n> Found.\n\n## 1. What we decided\n| No. | Question | From | What already works elsewhere, and what speaks against it | How we would make it new | What we do, and why |\n| --- | --- | --- | --- | --- | --- |\n| ST-1 | Is a spreadsheet enough? | How 1.1, What 2 (guess) | yes, B | - | We write a small script |\n',
  DESIGN: '# Shop: design\n\n> How.\n\n## 1. The whole\n```mermaid\nflowchart LR\n  A(["shops"]) -->|files| P1["P-1 reading<br/>same lines"] --> P2["P-2 report"]\n  P2 --> O(["owner"]):::me\n  O -->|asks again| P1\n```\n\n| No. | Part | Its one job | Gets, from where | Hands on, to where | Must not; who alone may change it | For |\n| --- | --- | --- | --- | --- | --- | --- |\n| P-1 | reading | reads | files | lines | drop | R-01 |\n| P-2 | report | shows | lines | a page | guess | R-01, R-02 |\n\n### F-1 The owner looks (R-01)\n1. owner: opens it.\n2. report: shows the totals.\n',
  PROGRESS: '# Shop: progress\n\n> Now.\n\n## 1. Now (2027-01-02)\n- **What works now:**\n  - reading\n\n## 2. Tasks\n| Task | For | Needs | Touches | Done when | State |\n| --- | --- | --- | --- | --- | --- |\n| T-01 reading works | R-01 | nothing | src | test passes | done (test passed) |\n| T-02 warning | R-02 | T-01: the lines | src | it warns | ready |\n| T-03 (user) sends a file | R-01 | nothing | - | file is there | waiting |\n| T-04 finish | all | all tasks | docs | said yes | waiting |\n\n## 3. Decisions\nnone\n',
  OPERATE: '# Shop: operate\n\n> Keep.\n\n## 2. What to watch\n| No. | What | For | Sign that it is no longer right | Guard | What no guard catches | What to do then |\n| --- | --- | --- | --- | --- | --- | --- |\n| O-1 | The purpose | Why | not opened | writes | - | ask |\n| O-2 | The product list | R-01 | unknown | shows it | - | add it |\n',
};
function project(change = {}) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'view-')), docs = path.join(d, 'docs/project');
  fs.mkdirSync(docs, { recursive: true });
  fs.writeFileSync(path.join(d, 'AGENTS.md'), PRIN);
  for (const [n, t] of Object.entries({ ...DOCS, ...change })) if (t) fs.writeFileSync(path.join(docs, n + '.md'), t);
  const run = (...a) => spawnSync('node', [script, docs, '--out', path.join(d, 'page.html'), ...a], { encoding: 'utf8' });
  return { run, doc: n => fs.readFileSync(path.join(docs, n + '.md'), 'utf8'), page: () => fs.readFileSync(path.join(d, 'page.html'), 'utf8'), write: (n, t) => fs.writeFileSync(path.join(docs, n + '.md'), t) };
}
const block = t => t.match(/<!-- links:start[\s\S]*?<!-- links:end -->/)?.[0] || '';

test('문서마다 앞뒤 연결 표를 쓰고, 번호와 문장을 함께 적는다', () => {
  const p = project(), r = p.run();
  assert.equal(r.status, 0, r.stderr); assert.ok(!/To put right/.test(r.stdout), r.stdout);
  assert.match(block(p.doc('PLAN')), /\*\*How 1\.1\*\* Way 1\.1 is kept\. \| \*\*ST-1\*\* Is a spreadsheet enough\?/);
  assert.match(block(p.doc('STUDY')), /\*\*What 2\*\* Goal 2 is reached\. `\(guess\)`.*\*\*ST-1\*\*.*\*\*R-01\*\* One table/);
  assert.match(block(p.doc('DESIGN')), /added 2027-01-02.*\*\*R-02\*\* A warning<br>\*\*P-2\*\* report \| \*\*T-02\*\* warning \(ready\)/);
  assert.match(block(p.doc('PROGRESS')), /\*\*R-01\*\* One table<br>because: \*\*ST-1\*\*.*\*\*T-01\*\* reading works \(done\).*The totals are right<br>\*\*O-2\*\*/);
  assert.match(block(p.doc('OPERATE')), /\*\*Why\*\* Orders are late/);
  assert.ok(p.doc('PROGRESS').indexOf('links:start') > p.doc('PROGRESS').indexOf('T-04 finish'), 'PROGRESS의 1장이 맨 앞에 남아야 한다');
});

test('다시 돌려도 바뀌지 않고, --check는 아무것도 고치지 않고 오래된 표를 잡는다', () => {
  const p = project(); assert.equal(p.run('--check').status, 1); assert.equal(block(p.doc('PLAN')), '');
  p.run(); const a = p.doc('PROGRESS'); p.run(); assert.equal(p.doc('PROGRESS'), a);
  assert.equal(p.run('--check').status, 0);
  p.write('PROGRESS', a.replace('| it warns | ready |', '| it warns | done |'));
  assert.equal(p.run('--check').status, 1);
});

test('어디서 나왔는지 없는 줄, 없는 번호, 읽지 못한 그림 줄을 알린다', () => {
  const p = project({ PLAN: DOCS.PLAN.replace('| ST-1 |', '| |'), PROGRESS: DOCS.PROGRESS.replace('| R-02 | T-01', '| R-09 | T-01'), DESIGN: DOCS.DESIGN.replace('  P2 --> O', '  P2 -- text --> O') }), o = p.run().stdout;
  assert.match(o, /R-01 does not say where it comes from/); assert.match(o, /T-02 points to R-09/); assert.match(o, /could not be read/);
  assert.match(block(p.doc('DESIGN')), /not written/);
});

test('화면에는 문서 내용과 번호가 있고, 안에서 가리키는 곳이 모두 있다', () => {
  const p = project(); p.run('--user', 'owner'); const h = p.page();
  for (const s of ['Way 3.3 is kept.', 'We write a small script', 'same lines', 'asks again', 'The product list']) assert.ok(h.includes(s), s);
  for (const c of ['Why', 'What 1', 'How 1.1', 'ST-1', 'R-01', 'P-1', 'F-1', 'T-01', 'O-1']) assert.ok(h.includes(`<b class="cd">${c}</b>`), c);
  const ids = [...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]); assert.equal(new Set(ids).size, ids.length, '같은 id가 둘');
  const tabs = [...h.matchAll(/data-k="(\w+)"/g)].map(m => m[1]);
  for (const [, x] of h.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(x) || tabs.includes(x), '없는 곳 #' + x);
  assert.ok(!h.includes('href="#undefined"') && !h.includes('>undefined<'));
});

test('사용자를 부르는 말을 기억하고, 괄호 안의 그 말을 사용자가 할 일로 읽는다', () => {
  const ko = { ...Object.fromEntries(Object.keys(DOCS).map(k => [k, ''])), PROGRESS: '# 가게: 진행\n\n> 지금.\n\n## 2. 할 일\n| 할 일 | 위한 것 | 먼저 있어야 하는 것 | 고치는 곳 | 이러면 끝 | 상태 |\n| --- | --- | --- | --- | --- | --- |\n| T-01 주문을 적어 본다 (사장님) | 모두 | 없음 | 없음 | 답이 있다 | 기다림 |\n| T-02 표를 고친다 | 모두 | T-01: 사장님의 답 | 표 | 통과한다 | 기다림 |\n' };
  const p = project(ko); assert.match(p.run('--user', '사장님').stdout, /1 for 사장님/);
  assert.match(block(p.doc('PROGRESS')), /T-01\*\* 주문을 적어 본다 \(사장님\) \(사장님을 기다림\)<br>\*\*T-02\*\* 표를 고친다 \(앞일을 기다림\)/);
  assert.equal(p.run('--check').status, 0, '--user 없이도 같은 표여야 한다');
});

test('나중으로 미룬 항목은 할 일이 빠졌다고 하지 않고, 칸이 없으면 알린다', () => {
  const p = project({ PLAN: DOCS.PLAN + '| R-03 | Stock | 1 | ST-1 | shown | later |\n', STUDY: DOCS.STUDY.replace('| From |', '| Notes |').replace('| ST-1 | Is', '| ST-1 | Is').replace(/ \| How we would make it new/, '').replace(/\| - \| We/, '| We').replace('| --- | --- | --- | --- | --- | --- |', '| --- | --- | --- | --- | --- |') }), o = p.run().stdout;
  assert.match(block(p.doc('DESIGN')), /Stock \| left for later/); assert.match(o, /has no column that says where/);
});

test('확인이 남은 항목은 끝난 것으로 보이지 않고, 사용자가 정할 것이 맨 앞에 선다', () => {
  const P = DOCS.PROGRESS.replace('## 2.', '- **For the user to do or decide:**\n  - Compare the page with your numbers\n\n## 2.').replace('| file is there | waiting |', '| file is there | done |') + '\n## 5. Checked\n| What | Result |\n| --- | --- |\n| R-01 | only use can show: look on Monday |\n';
  const p = project({ PROGRESS: P }); p.run(); const h = p.page();
  assert.match(h, /tasks done, still to be confirmed/); assert.match(h, /1 wait for the user/); assert.ok(h.indexOf('Compare the page') < h.indexOf('Ready to start'));
});

test('할 일이 사라지면 옛 표도 지우고, 다른 말로 된 인용이 있어도 말이 바뀌지 않는다', () => {
  const p = project({ STUDY: DOCS.STUDY + '\n"공백 제외 2000자"\n' }); p.run(); assert.match(p.page(), /lang="en"/);
  p.write('PROGRESS', p.doc('PROGRESS').split('\n').filter(l => !/^\| T-0/.test(l)).join('\n')); p.run(); assert.equal(block(p.doc('PROGRESS')), '');
});

test('정의만 끝난 프로젝트에서도 돈다', () => {
  const p = project({ STUDY: '', DESIGN: '', OPERATE: '', PROGRESS: '# Shop: progress\n\n## 1. Now (2027-01-02)\n- **How far:** the why is settled\n', PLAN: DOCS.PLAN.split('## 4.')[0] }), r = p.run();
  assert.equal(r.status, 0, r.stderr); assert.equal(p.run('--check').status, 0);
});
