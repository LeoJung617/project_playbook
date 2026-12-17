const { test } = require('node:test');
const assert = require('node:assert');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '..');
test('build passes validation and embeds data', () => {
  execFileSync('node', [path.join(root, 'build.js')]);
  const html = fs.readFileSync(path.join(root, 'site/index.html'), 'utf8');
  assert.ok(!html.includes('/*DATA*/null'));
  assert.ok(!html.includes('/*TEMPLATES*/null'));
});
test('global CLAUDE.md stays short', () => {
  const n = fs.readFileSync(path.join(root, 'templates/CLAUDE.global.md'), 'utf8').trim().split('\n').length;
  assert.ok(n <= 25, `전역 CLAUDE.md ${n}줄`);
});
test('site/index.html is up to date with catalog', () => {
  const p = JSON.parse(fs.readFileSync(path.join(root, 'catalog/playbook.json'), 'utf8'));
  const html = fs.readFileSync(path.join(root, 'site/index.html'), 'utf8');
  assert.ok(html.includes(`"version":"${p.version}"`));
});
