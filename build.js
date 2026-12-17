#!/usr/bin/env node
// catalog/playbook.json + skills/ + agents/ → site/index.html (검사 후 생성). 외부 패키지 없음.
const fs = require('fs'), path = require('path');
const root = __dirname, r = p => fs.readFileSync(path.join(root, p), 'utf8');
const D = JSON.parse(r('catalog/playbook.json'));
const TPL = [
  ['PLAN.md', 'skills/project-define/assets/PLAN.md', '프로젝트 루트 PLAN.md (여러 세션에 걸친 일만)'],
  ['전역 지시 파일', 'skills/project-setup/assets/CLAUDE.global.md', '~/.claude/CLAUDE.md (다른 에이전트는 그 에이전트의 전역 지시 파일)'],
  ['프로젝트 지시 파일', 'skills/project-setup/assets/CLAUDE.project.md', '프로젝트 루트 CLAUDE.md (여러 에이전트를 쓰면 AGENTS.md에 두고 CLAUDE.md는 @AGENTS.md 한 줄)'],
  ['전역 settings.json', 'skills/project-setup/assets/settings.user.json', '~/.claude/settings.json (기존 내용에 합친다)'],
  ['프로젝트 settings.json', 'skills/project-setup/assets/settings.project.json', '프로젝트 .claude/settings.json (기존 내용에 합친다)'],
  ['reviewer 에이전트', 'agents/reviewer.md', '플러그인에 포함. 수동이면 .claude/agents/reviewer.md'],
  ['빠른 검사 훅', 'hooks/fast-check.sh', '플러그인에 포함. 켜려면 프로젝트 .claude/fast-check에 명령 한 줄'],
  ['테스트 보호 훅', 'hooks/protect-tests.sh', '플러그인에 포함. 끄려면 프로젝트에 .claude/allow-test-edits 파일']
];
const errs = [];
const ids = new Set();
const skillDirs = fs.readdirSync(path.join(root, 'skills'));
const usedSkills = new Set();
D.phases.forEach((p, i) => {
  if (ids.has(p.id)) errs.push('중복 단계 id ' + p.id); ids.add(p.id);
  if (p.n !== i) errs.push(`${p.id}: n=${p.n}, 순서 ${i}`);
  for (const k of ['name', 'short', 'when', 'goal', 'action', 'setting']) if (!p[k]) errs.push(`${p.id}: ${k} 없음`);
  if (!p.checks?.length) errs.push(`${p.id}: checks 없음`);
  if (!(p.src || []).length && !p.note) errs.push(`${p.id}: 출처도 근거 없음 메모도 없음`);
  (p.src || []).forEach(s => { if (!D.sources[s]) errs.push(`${p.id}: 없는 출처 ${s}`) });
  if (p.skill) { usedSkills.add(p.skill); if (!skillDirs.includes(p.skill)) errs.push(`${p.id}: 없는 스킬 ${p.skill}`) }
});
D.principles.forEach(x => { if (!D.grades[x.grade]) errs.push(`${x.id}: 모르는 등급 ${x.grade}`); x.src.forEach(s => { if (!D.sources[s]) errs.push(`${x.id}: 없는 출처 ${s}`) }) });
const usedSrc = new Set([...D.phases.flatMap(p => p.src || []), ...D.principles.flatMap(x => x.src)]);
Object.keys(D.sources).forEach(s => { if (!usedSrc.has(s)) errs.push('안 쓰는 출처 ' + s) });
for (const d of skillDirs) {
  const s = r(`skills/${d}/SKILL.md`);
  const name = (s.match(/^---\nname: (.+)/) || [])[1];
  if (name !== d) errs.push(`skills/${d}: name이 폴더와 다름`);
  if (!/\ndescription: /.test(s)) errs.push(`skills/${d}: description 없음`);
  if (!/\ndisable-model-invocation: true\n/.test(s)) errs.push(`skills/${d}: 직접 부를 때만 동작해야 함(disable-model-invocation)`);
  if (!usedSkills.has(d)) errs.push(`skills/${d}: 어느 단계에도 연결되지 않음`);
  for (const m of s.matchAll(/`assets\/([^`]+)`/g)) if (!fs.existsSync(path.join(root, 'skills', d, 'assets', m[1]))) errs.push(`skills/${d}: 없는 파일 assets/${m[1]}`);
}
const plugin = JSON.parse(r('.claude-plugin/plugin.json'));
JSON.parse(r('.claude-plugin/marketplace.json'));
JSON.parse(r('hooks/hooks.json'));
if (plugin.version !== D.version) errs.push(`plugin.json 버전 ${plugin.version} ≠ 카탈로그 ${D.version}`);
const T = TPL.map(([name, file, where]) => {
  let text = '';
  try { text = r(file) } catch { errs.push('템플릿 없음 ' + file) }
  if (file.endsWith('.json')) try { JSON.parse(text) } catch { errs.push('JSON 아님 ' + file) }
  return { name, where, text };
});
if (errs.length) { console.error(errs.join('\n')); process.exit(1) }
const safe = o => JSON.stringify(o).replace(/</g, '\\u003c');
const out = r('site/template.html').replace('/*DATA*/null', () => safe(D)).replace('/*TEMPLATES*/null', () => safe(T));
fs.writeFileSync(path.join(root, 'site/index.html'), out);
console.log(`site/index.html 생성: 단계 ${D.phases.length}, 원칙 ${D.principles.length}, 스킬 ${skillDirs.length}, 템플릿 ${T.length}, v${D.version}`);
