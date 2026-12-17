#!/usr/bin/env node
// catalog/playbook.json + templates/ → site/index.html (검사 후 생성). 외부 패키지 없음.
const fs = require('fs'), path = require('path');
const root = __dirname, r = p => fs.readFileSync(path.join(root, p), 'utf8');
const D = JSON.parse(r('catalog/playbook.json'));
const TPL = [
  ['전역 CLAUDE.md', 'templates/CLAUDE.global.md', '~/.claude/CLAUDE.md'],
  ['프로젝트 CLAUDE.md', 'templates/CLAUDE.project.md', '프로젝트 루트 CLAUDE.md (Codex·Gemini도 쓰면 AGENTS.md에 두고 CLAUDE.md는 @AGENTS.md 한 줄)'],
  ['PLAN.md', 'templates/PLAN.md', '프로젝트 루트 PLAN.md'],
  ['프로젝트 settings.json', 'templates/settings.project.json', '프로젝트 .claude/settings.json'],
  ['전역 settings.json', 'templates/settings.user.json', '~/.claude/settings.json (기존 내용에 합친다)'],
  ['reviewer 에이전트', 'templates/agents/reviewer.md', '.claude/agents/reviewer.md'],
  ['feature_list.json', 'templates/feature_list.json', '장시간 무인 실행 프로젝트 루트']
];
const errs = [];
const ids = new Set();
D.phases.forEach((p, i) => {
  if (ids.has(p.id)) errs.push('중복 단계 id ' + p.id); ids.add(p.id);
  if (p.n !== i) errs.push(`${p.id}: n=${p.n}, 순서 ${i}`);
  for (const k of ['name', 'short', 'when', 'goal', 'action', 'setting']) if (!p[k]) errs.push(`${p.id}: ${k} 없음`);
  if (!p.checks?.length) errs.push(`${p.id}: checks 없음`);
  (p.src || []).forEach(s => { if (!D.sources[s]) errs.push(`${p.id}: 없는 출처 ${s}`) });
});
D.principles.forEach(x => { if (!D.grades[x.grade]) errs.push(`${x.id}: 모르는 등급 ${x.grade}`); x.src.forEach(s => { if (!D.sources[s]) errs.push(`${x.id}: 없는 출처 ${s}`) }) });
const T = TPL.map(([name, file, where]) => {
  let text = '';
  try { text = r(file) } catch { errs.push('템플릿 없음 ' + file) }
  if (file.endsWith('.json')) try { JSON.parse(text) } catch { errs.push('JSON 아님 ' + file) }
  return { name, where, text };
});
for (const d of fs.readdirSync(path.join(root, 'skills'))) {
  const s = r(`skills/${d}/SKILL.md`);
  if (!/^---\nname: /.test(s) || !/\ndescription: /.test(s)) errs.push(`skills/${d}: frontmatter 없음`);
}
if (errs.length) { console.error(errs.join('\n')); process.exit(1) }
const safe = o => JSON.stringify(o).replace(/</g, '\\u003c');
const out = r('site/template.html').replace('/*DATA*/null', () => safe(D)).replace('/*TEMPLATES*/null', () => safe(T));
fs.writeFileSync(path.join(root, 'site/index.html'), out);
console.log(`site/index.html 생성: 단계 ${D.phases.length}, 원칙 ${D.principles.length}, 템플릿 ${T.length}, v${D.version}`);
