const { test } = require('node:test');
const assert = require('node:assert');
const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const root = path.join(__dirname, '..');
test('build passes validation and embeds data', () => {
  execFileSync('node', [path.join(root, 'build.js')]);
  const html = fs.readFileSync(path.join(root, 'site/index.html'), 'utf8');
  assert.ok(!html.includes('/*DATA*/null'));
  assert.ok(!html.includes('/*TEMPLATES*/null'));
});
test('global instruction file stays short', () => {
  const n = fs.readFileSync(path.join(root, 'skills/playbook-setup/assets/global-instructions.md'), 'utf8').trim().split('\n').length;
  assert.ok(n <= 20, `전역 지시 파일 ${n}줄`);
});
test('site/index.html is up to date with catalog', () => {
  const p = JSON.parse(fs.readFileSync(path.join(root, 'catalog/playbook.json'), 'utf8'));
  const html = fs.readFileSync(path.join(root, 'site/index.html'), 'utf8');
  assert.ok(html.includes(`"version":"${p.version}"`));
});

function repo() {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ps-'));
  const g = (...a) => execFileSync('git', ['-C', d, ...a], { stdio: 'ignore' });
  g('init', '-q'); g('config', 'user.email', 't@t'); g('config', 'user.name', 't');
  fs.mkdirSync(path.join(d, 'tests')); fs.writeFileSync(path.join(d, 'tests/a.test.js'), 'x');
  fs.writeFileSync(path.join(d, 'src.js'), 'x'); g('add', '.'); g('commit', '-qm', 'i');
  return d;
}
const hook = (name, d, input) => spawnSync('bash', [path.join(root, 'hooks', name)], { input: JSON.stringify(input), env: { ...process.env, CLAUDE_PROJECT_DIR: d }, encoding: 'utf8' });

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

test('fast-check is off without config, skips clean trees, blocks on failure', () => {
  const d = repo();
  fs.writeFileSync(path.join(d, 'src.js'), 'changed');
  assert.strictEqual(hook('fast-check.sh', d, {}).status, 0, '설정 없으면 통과');
  fs.mkdirSync(path.join(d, '.claude')); fs.writeFileSync(path.join(d, '.claude/fast-check'), '# 빠른 검사\nexit 3\n');
  const fail = hook('fast-check.sh', d, {});
  assert.strictEqual(fail.status, 2); assert.match(fail.stderr, /빠른 검사 실패/);
  assert.strictEqual(hook('fast-check.sh', d, { stop_hook_active: true }).status, 0, '이미 한 번 막았으면 통과');
  fs.writeFileSync(path.join(d, '.claude/fast-check'), 'true\n');
  assert.strictEqual(hook('fast-check.sh', d, {}).status, 0);
  execFileSync('git', ['-C', d, 'add', '.']); execFileSync('git', ['-C', d, 'commit', '-qm', 'c']);
  fs.writeFileSync(path.join(d, '.claude/fast-check'), 'exit 3\n');
  execFileSync('git', ['-C', d, 'commit', '-qam', 'c2']);
  assert.strictEqual(hook('fast-check.sh', d, {}).status, 0, '바뀐 파일 없으면 건너뜀');
});
