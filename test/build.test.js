const { test } = require('node:test');
const assert = require('node:assert');
const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const root = path.join(__dirname, '..');
// 화면은 여러 페이지(catalog pages)다. 내용 검사는 모든 페이지를 합쳐서 본다.
const allPages = dir => JSON.parse(fs.readFileSync(path.join(dir, 'catalog/playbook.json'), 'utf8')).pages.map(g => fs.readFileSync(path.join(dir, 'site', g.file), 'utf8')).join('\n');
test('build passes validation and embeds data', () => {
  execFileSync('node', [path.join(root, 'build.js')]);
  const html = allPages(root);
  assert.ok(!/<!--@[\w-]+-->/.test(html), '채우지 않은 자리가 남음');
});
test('skill front matter is strict YAML (other agents\' installers parse it)', () => {
  for (const d of fs.readdirSync(path.join(root, 'skills'))) {
    const fm = fs.readFileSync(path.join(root, 'skills', d, 'SKILL.md'), 'utf8').match(/^---\n([\s\S]*?)\n---/)[1];
    const desc = fm.match(/^description: (.*)$/m)[1];
    assert.ok(desc.startsWith('"'), `${d}: description은 따옴표로`);
    assert.doesNotThrow(() => JSON.parse(desc), `${d}: description 따옴표가 깨짐`);
  }
});
test('project instruction template stays short', () => {
  const n = fs.readFileSync(path.join(root, 'skills/playbook/assets/project-instructions.md'), 'utf8').trim().split('\n').length;
  assert.ok(n <= 45, `프로젝트 지시 파일 템플릿 ${n}줄`);
});
test('site/index.html is up to date with catalog', () => {
  const p = JSON.parse(fs.readFileSync(path.join(root, 'catalog/playbook.json'), 'utf8'));
  const html = fs.readFileSync(path.join(root, 'site/index.html'), 'utf8');
  assert.ok(html.includes(`Project Playbook v${p.version}`));
});
// 웹 문서를 가져오는 에이전트는 대개 스크립트를 돌리지 않는다. 스크립트를 빼고 읽어도 설치 길·단계·체크 항목·적용 문서 주소가 다 있어야 한다.
test('site is readable without scripts (agents) and links the setup document', () => {
  const p = JSON.parse(fs.readFileSync(path.join(root, 'catalog/playbook.json'), 'utf8'));
  const un = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  const html = allPages(root).replace(/<script[\s\S]*?<\/script>/g, '');
  const text = un(html.replace(/<span class="nb">([^<]*)<\/span>/g, '$1').replace(/<[^>]+>/g, ' ')); // nb: 줄 끝에서 갈라지지 않게 묶기만 한 글
  const setup = `https://raw.githubusercontent.com/LeoJung617/project_playbook/v${p.version}/AGENT_SETUP.md`;
  assert.ok(html.includes(`href="${setup}"`), '적용 문서 링크 없음');
  for (const m of p.start) for (const s of m.steps) for (const [, c] of s.cmds || []) assert.ok(text.includes(c), '설치 명령 없음 ' + c.slice(0, 30));
  for (const ph of p.phases) {
    assert.ok(html.includes(`id="${ph.id}"`), '단계 없음 ' + ph.id);
    assert.ok(ph.checks.length, `${ph.id}: 화면 확인 목록 없음`);
    for (const t of [...ph.checks, ...(ph.finish || [])]) assert.ok(text.includes(t), `${ph.id}: 체크 항목 없음 ${t.slice(0, 30)}`);
  }
  const llms = fs.readFileSync(path.join(root, 'site/llms.txt'), 'utf8');
  assert.ok(llms.startsWith('# project_playbook') && llms.includes(setup), 'llms.txt에 적용 문서 주소 없음');
});

// 페이지를 오갈 수 있어야 한다: 모든 페이지에 같은 위 메뉴(지금 페이지 표시)와 이전/다음, 페이지 사이 링크가 실제 페이지를 가리킨다.
test('every page shares the same menu and links only to pages that exist', () => {
  const p = JSON.parse(fs.readFileSync(path.join(root, 'catalog/playbook.json'), 'utf8'));
  const files = p.pages.map(g => g.file);
  for (const g of p.pages) {
    const html = fs.readFileSync(path.join(root, 'site', g.file), 'utf8');
    const menu = html.match(/<nav class="top"[\s\S]*?<\/nav>/)[0];
    for (const f of files) assert.ok(menu.includes(`href="${f}"`), `${g.file}: 메뉴에 ${f} 없음`);
    assert.strictEqual((menu.match(/aria-current="page"/g) || []).length, 1, `${g.file}: 지금 페이지 표시`);
    assert.ok(menu.includes(`href="${g.file}" aria-current="page"`), `${g.file}: 지금 페이지가 아닌 곳을 표시`);
    assert.ok(/class="band pager"/.test(html), `${g.file}: 이전/다음 없음`);
    for (const [, f, h] of html.matchAll(/href="([\w-]+\.html)(?:#([\w-]+))?"/g)) {
      assert.ok(files.includes(f), `${g.file}: 없는 페이지 ${f}`);
      if (h) assert.ok(fs.readFileSync(path.join(root, 'site', f), 'utf8').includes(`id="${h}"`), `${g.file}: ${f}에 #${h} 없음`);
    }
  }
});

// 단계를 더하거나 빼도 구조가 버텨야 한다: 절차 파일 하나 + 단계 칸 + SKILL.md 표 한 줄이면 build가 통과하고 화면에 그대로 나온다.
test('adding a stage needs only its procedure file, catalog entry and SKILL.md row', () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'pb-'));
  fs.cpSync(root, d, { recursive: true, filter: s => !s.includes(`${path.sep}.git`) && !s.includes(`${path.sep}node_modules`) });
  const st = path.join(d, 'skills/playbook/stages');
  fs.writeFileSync(path.join(st, 'extra.md'), '# Trial stage\n\n1. Do it.\n\n## Before you finish\n\n- The trial stage check line\n');
  const sk = path.join(d, 'skills/playbook/SKILL.md');
  fs.writeFileSync(sk, fs.readFileSync(sk, 'utf8').replace('| operate |', '| extra | `stages/extra.md` | 시험 |\n| operate |'));
  const cf = path.join(d, 'catalog/playbook.json'), c = JSON.parse(fs.readFileSync(cf, 'utf8'));
  c.phases.push({ ...c.phases.at(-1), id: 'extra', n: '시험', name: '시험', stage: 'extra', setting: '/playbook extra', checks: ['시험 단계의 확인 줄'], finish: [] });
  fs.writeFileSync(cf, JSON.stringify(c));
  execFileSync('node', [path.join(d, 'build.js')], { stdio: 'pipe' });
  const html = fs.readFileSync(path.join(d, 'site/stages.html'), 'utf8');
  assert.strictEqual((html.match(/class="stp/g) || []).length, c.phases.length, '단계 지도 칸 수');
  assert.ok(html.includes('시험 단계의 확인 줄'), '확인 목록이 화면에');
  c.phases.at(-1).checks = []; fs.writeFileSync(cf, JSON.stringify(c));
  assert.throws(() => execFileSync('node', [path.join(d, 'build.js')], { stdio: 'pipe' }), '화면 목록과 절차 파일 목록 수가 다르면 build가 막는다');
  assert.ok(!/repeat\(\d+,/.test(html.match(/\.map\{[^}]*\}/)[0]), '단계 지도가 칸 수를 고정하지 않는다');
  assert.ok(fs.readFileSync(path.join(d, 'site/llms.txt'), 'utf8').includes('[Trial stage]('), 'llms.txt 단계 목록');
});

function repo() {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ps-'));
  const g = (...a) => execFileSync('git', ['-C', d, ...a], { stdio: 'ignore' });
  g('init', '-q'); g('config', 'user.email', 't@t'); g('config', 'user.name', 't');
  fs.mkdirSync(path.join(d, 'tests')); fs.writeFileSync(path.join(d, 'tests/a.test.js'), 'x');
  fs.writeFileSync(path.join(d, 'src.js'), 'x'); g('add', '.'); g('commit', '-qm', 'i');
  return d;
}
const hook = (name, d, input) => spawnSync('bash', [path.join(root, 'hooks', name)], { input: JSON.stringify(input), env: { ...process.env, CLAUDE_PROJECT_DIR: d, HOME: d + '-home' }, encoding: 'utf8' });
const sha = s => require('node:crypto').createHash('sha256').update(s).digest('hex');
const approve = (d, cmd) => { fs.mkdirSync(path.join(d + '-home', '.claude'), { recursive: true }); fs.appendFileSync(path.join(d + '-home', '.claude/fast-check-approved'), `${d} ${sha(cmd)}\n`) };

test('protect-tests asks for existing tests only', () => {
  const d = repo();
  const ask = hook('protect-tests.sh', d, { tool_input: { file_path: path.join(d, 'tests/a.test.js') } });
  assert.match(ask.stdout, /"permissionDecision":"ask"/);
  const fresh = hook('protect-tests.sh', d, { tool_input: { file_path: path.join(d, 'tests/b.test.js') } });
  assert.strictEqual(fresh.stdout, '');
  const src = hook('protect-tests.sh', d, { tool_input: { file_path: path.join(d, 'src.js') } });
  assert.strictEqual(src.stdout, '');
  fs.mkdirSync(path.join(d, '.claude')); fs.writeFileSync(path.join(d, '.claude/allow-test-edits'), '');
  assert.strictEqual(hook('protect-tests.sh', d, { tool_input: { file_path: path.join(d, 'tests/a.test.js') } }).stdout, '');
});

test('fast-check is off without config, runs only an approved command, skips clean trees, blocks on failure', () => {
  const d = repo();
  fs.writeFileSync(path.join(d, 'src.js'), 'changed');
  assert.strictEqual(hook('fast-check.sh', d, {}).status, 0, '설정 없으면 통과');
  fs.mkdirSync(path.join(d, '.claude')); fs.writeFileSync(path.join(d, '.claude/fast-check'), '# 빠른 검사\nexit 3\n');
  const unapproved = hook('fast-check.sh', d, {});
  assert.strictEqual(unapproved.status, 0, '승인 전에는 돌리지 않는다'); assert.match(unapproved.stdout, /systemMessage/);
  assert.ok(unapproved.stdout.includes(`${d} ${sha('exit 3')}`), '승인 줄을 알려 준다');
  assert.doesNotThrow(() => JSON.parse(unapproved.stdout));
  approve(d, 'exit 3');
  const fail = hook('fast-check.sh', d, {});
  assert.strictEqual(fail.status, 2); assert.match(fail.stderr, /Fast check failed/);
  assert.strictEqual(hook('fast-check.sh', d, { stop_hook_active: true }).status, 0, '이미 한 번 막았으면 통과');
  fs.writeFileSync(path.join(d, '.claude/fast-check'), 'true\n');
  assert.match(hook('fast-check.sh', d, {}).stdout, /systemMessage/, '명령이 바뀌면 다시 승인');
  approve(d, 'true');
  assert.strictEqual(hook('fast-check.sh', d, {}).status, 0);
  execFileSync('git', ['-C', d, 'add', '.']); execFileSync('git', ['-C', d, 'commit', '-qm', 'c']);
  fs.writeFileSync(path.join(d, '.claude/fast-check'), 'exit 3\n');
  execFileSync('git', ['-C', d, 'commit', '-qam', 'c2']);
  assert.strictEqual(hook('fast-check.sh', d, {}).status, 0, '바뀐 파일 없으면 건너뜀');
});
