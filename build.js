#!/usr/bin/env node
// catalog/playbook.json + skills/ + agents/ → site/index.html (검사 후 생성). 외부 패키지 없음.
const fs = require('fs'), path = require('path');
const root = __dirname, r = p => fs.readFileSync(path.join(root, p), 'utf8');
const D = JSON.parse(r('catalog/playbook.json'));
const TPL = [
  ['PLAN.md', 'skills/playbook/assets/PLAN.md', '프로젝트 문서 폴더(기본 docs/project/)의 PLAN.md: 0 개요 · 1 기대와 어려움 · 2 근원 니즈 N · 3 조사 결론 · 4 항목 목록 R'],
  ['STUDY.md', 'skills/playbook/assets/STUDY.md', '프로젝트 문서 폴더의 STUDY.md: N-번호별 조사'],
  ['DESIGN.md', 'skills/playbook/assets/DESIGN.md', '프로젝트 문서 폴더의 DESIGN.md: 전체 아키텍처, R-번호별 기능 설계, 바뀐 곳'],
  ['PROGRESS.md', 'skills/playbook/assets/PROGRESS.md', '프로젝트 문서 폴더의 PROGRESS.md: R별 진도, 작업 T 체크 목록, 검증, 완성한 것'],
  ['전역 지시 파일', 'skills/playbook/assets/global-instructions.md', '에이전트의 전역 지시 파일 (Claude Code ~/.claude/CLAUDE.md, Codex ~/.codex/AGENTS.md)'],
  ['프로젝트 지시 파일', 'skills/playbook/assets/project-instructions.md', '프로젝트 루트 AGENTS.md (Claude Code도 쓰면 CLAUDE.md에 @AGENTS.md 한 줄)'],
  ['권한 설정 (Claude Code 전역)', 'skills/playbook/assets/claude-code-settings.user.json', '~/.claude/settings.json에 합친다. 다른 에이전트는 같은 뜻의 권한 설정을 둔다'],
  ['권한 설정 (Claude Code 프로젝트)', 'skills/playbook/assets/claude-code-settings.project.json', '프로젝트 .claude/settings.json에 합친다'],
  ['리뷰어 (Claude Code)', 'agents/reviewer.md', '플러그인에 포함. 수동이면 .claude/agents/reviewer.md'],
  ['빠른 검사 훅 (Claude Code)', 'hooks/fast-check.sh', '플러그인에 포함. 켜려면 프로젝트 .claude/fast-check에 명령 한 줄'],
  ['테스트 보호 훅 (Claude Code)', 'hooks/protect-tests.sh', '플러그인에 포함. 끄려면 프로젝트에 .claude/allow-test-edits 파일']
];
const errs = [];
const ids = new Set();
const skillDirs = fs.readdirSync(path.join(root, 'skills'));
const stageFiles = fs.readdirSync(path.join(root, 'skills/playbook/stages')).map(f => f.replace(/\.md$/, ''));
const usedStages = new Set();
D.phases.forEach((p, i) => {
  if (ids.has(p.id)) errs.push('중복 단계 id ' + p.id); ids.add(p.id);
  if (typeof p.n !== 'string' || !p.n) errs.push(`${p.id}: n(단계 표시) 없음`);
  if (D.phases.some((q, j) => j !== i && q.n === p.n)) errs.push(`${p.id}: 단계 표시 ${p.n} 중복`);
  for (const k of ['name', 'short', 'when', 'goal', 'action', 'setting']) if (!p[k]) errs.push(`${p.id}: ${k} 없음`);
  if (!p.checks?.length) errs.push(`${p.id}: checks 없음`);
  if (!(p.src || []).length && !p.note) errs.push(`${p.id}: 출처도 근거 없음 메모도 없음`);
  (p.src || []).forEach(s => { if (!D.sources[s]) errs.push(`${p.id}: 없는 출처 ${s}`) });
  if (!p.stage || !stageFiles.includes(p.stage)) errs.push(`${p.id}: 없는 단계 절차 ${p.stage}`); else usedStages.add(p.stage);
  if (!p.setting.includes('/playbook ' + p.stage)) errs.push(`${p.id}: setting에 /playbook ${p.stage} 없음`);
});
D.principles.forEach(x => { if (!D.grades[x.grade]) errs.push(`${x.id}: 모르는 등급 ${x.grade}`); x.src.forEach(s => { if (!D.sources[s]) errs.push(`${x.id}: 없는 출처 ${s}`) }) });
const usedSrc = new Set([...D.phases.flatMap(p => p.src || []), ...D.principles.flatMap(x => x.src)]);
Object.keys(D.sources).forEach(s => { if (!usedSrc.has(s)) errs.push('안 쓰는 출처 ' + s) });
if (skillDirs.join() !== 'playbook') errs.push('skills/에는 playbook 하나만 둔다: ' + skillDirs.join());
{
  const d = 'playbook', s = r(`skills/${d}/SKILL.md`);
  const name = (s.match(/^---\nname: (.+)/) || [])[1];
  if (name !== d) errs.push(`skills/${d}: name이 폴더와 다름`);
  if (!/\ndescription: /.test(s)) errs.push(`skills/${d}: description 없음`);
  // 엄격한 YAML 해석기(다른 에이전트의 설치 도구)도 읽게: 따옴표 없는 값에 ': '나 ' #'가 있거나 특수 문자로 시작하면 안 된다.
  for (const l of (s.match(/^---\n([\s\S]*?)\n---/) || [, ''])[1].split('\n')) {
    const v = (l.match(/^[\w-]+: (.*)$/) || [])[1];
    if (v === undefined) { errs.push(`skills/${d}: 머리말 줄 형식 ${l}`); continue }
    if (/^["']/.test(v)) { if (v[0] === '"') try { JSON.parse(v) } catch { errs.push(`skills/${d}: 머리말 따옴표 값이 깨짐`) } continue }
    if (/: | #|^[&*!|>%@`{\[\]]/.test(v)) errs.push(`skills/${d}: 머리말 값은 따옴표로 감싼다(엄격한 YAML) ${l.slice(0, 40)}`);
  }
  if (!/\ndisable-model-invocation: true\n/.test(s)) errs.push(`skills/${d}: 직접 부를 때만 동작해야 함(disable-model-invocation)`);
  for (const st of stageFiles) {
    if (!usedStages.has(st)) errs.push(`stages/${st}: 어느 단계에도 연결되지 않음`);
    if (!s.includes('`stages/' + st + '.md`')) errs.push(`SKILL.md: 단계 표에 stages/${st}.md 없음`);
  }
  for (const f of ['SKILL.md', ...stageFiles.map(x => `stages/${x}.md`)])
    for (const m of r(`skills/${d}/${f}`).matchAll(/`assets\/([^`]+)`/g)) if (!fs.existsSync(path.join(root, 'skills', d, 'assets', m[1]))) errs.push(`skills/${d}/${f}: 없는 파일 assets/${m[1]}`);
}
// claude.ai 계정에 올리는 사본(dist/playbook): 공개 스킬 규격(agentskills.io/specification)에 없는 머리말 줄(argument-hint, disable-model-invocation)과
// 슬래시 전용 $ARGUMENTS를 뺀다. 계정 업로드는 규격에 없는 줄이나 description의 <...>(태그로 읽힘)가 있으면 거부한다.
const ACCOUNT_KEYS = ['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools'];
const accountSkill = r('skills/playbook/SKILL.md')
  .replace(/^(argument-hint|disable-model-invocation): .*\n/gm, '')
  .replace('단계: $ARGUMENTS', '단계: 사용자가 말한 단계');
{
  const fm = (accountSkill.match(/^---\n([\s\S]*?)\n---/) || [, ''])[1];
  for (const l of fm.split('\n')) { const k = l.split(':')[0]; if (!ACCOUNT_KEYS.includes(k)) errs.push('계정 사본: 규격에 없는 머리말 ' + k) }
  const desc = (fm.match(/^description: (.*)$/m) || [, ''])[1];
  if (/[<>]/.test(desc)) errs.push('계정 사본: description에 < > 금지(태그로 읽힘)');
  if (JSON.parse(desc).length > 1024) errs.push('계정 사본: description 1024자 넘음');
  if (accountSkill.includes('$ARGUMENTS')) errs.push('계정 사본: $ARGUMENTS가 남음');
}
const plugin = JSON.parse(r('.claude-plugin/plugin.json'));
JSON.parse(r('.claude-plugin/marketplace.json'));
JSON.parse(r('hooks/hooks.json'));
for (const m of r('AGENT_SETUP.md').matchAll(/`((?:skills|hooks)\/[^`]+)`/g)) if (!fs.existsSync(path.join(root, m[1]))) errs.push('AGENT_SETUP.md: 없는 파일 ' + m[1]);
if (!r('AGENT_SETUP.md').includes('skills/playbook/')) errs.push('AGENT_SETUP.md: skills/playbook/ 복사 지시 없음');
if (plugin.version !== D.version) errs.push(`plugin.json 버전 ${plugin.version} ≠ 카탈로그 ${D.version}`);
// 버전이 적힌 곳(설치 없이 쓰는 주소, 세팅 버전 줄)은 카탈로그 버전과 같아야 한다.
const tag = 'project_playbook/v' + D.version + '/';
for (const f of ['AGENT_SETUP.md', 'README.md']) { const n = (r(f).match(/project_playbook\/(main|v[\d.]+)\//g) || []).filter(x => x !== tag); if (n.length) errs.push(`${f}: 고정 주소가 ${tag}가 아님 ${n[0]}`) }
if ((JSON.stringify(D.start).match(/project_playbook\/(main|v[\d.]+)\//g) || []).some(x => x !== tag)) errs.push('catalog start: 고정 주소가 ' + tag + '가 아님');
if (!r('skills/playbook/assets/project-instructions.md').includes('- 플레이북: ' + D.version + ' ')) errs.push('project-instructions.md: 플레이북 버전 줄이 ' + D.version + '가 아님');
if (!new RegExp('^## ' + D.version.replace(/\./g, '\\.') + ' ', 'm').test(r('CHANGELOG.md'))) errs.push('CHANGELOG.md: ## ' + D.version + ' 절 없음');
for (const k of ['바뀐 것', '해야 할 것', '옮기는 법', '근거']) if (!r('CHANGELOG.md').split(/^## /m)[1].includes(`- ${k}:`)) errs.push(`CHANGELOG.md: 최신 절에 '${k}' 없음`);
const T = TPL.map(([name, file, where]) => {
  let text = '';
  try { text = r(file) } catch { errs.push('템플릿 없음 ' + file) }
  if (file.endsWith('.json')) try { JSON.parse(text) } catch { errs.push('JSON 아님 ' + file) }
  return { name, where, text };
});
// 설치 없이 쓰는 사람을 위해 스킬 본문을 '절차'로도 보여 준다.
for (const p of D.phases) if (p.stage) T.push({ name: '절차 /playbook ' + p.stage, where: '설치 없이: 에이전트에게 붙여 넣고 "이 절차대로 진행해 줘". assets/ 파일은 위 템플릿 탭에 있다. 설치했다면 /playbook ' + p.stage + ' 한 줄', text: r(`skills/playbook/stages/${p.stage}.md`).trim() + '\n', proc: true });
if (errs.length) { console.error(errs.join('\n')); process.exit(1) }
const safe = o => JSON.stringify(o).replace(/</g, '\\u003c');
const out = r('site/template.html').replace('/*DATA*/null', () => safe(D)).replace('/*TEMPLATES*/null', () => safe(T));
fs.writeFileSync(path.join(root, 'site/index.html'), out);
if (process.argv.includes('--account')) {
  const dist = path.join(root, 'dist');
  fs.rmSync(dist, { recursive: true, force: true });
  fs.cpSync(path.join(root, 'skills/playbook'), path.join(dist, 'playbook'), { recursive: true });
  fs.writeFileSync(path.join(dist, 'playbook/SKILL.md'), accountSkill);
  console.log('dist/playbook 생성(claude.ai 계정용)');
}
console.log(`site/index.html 생성: 단계 ${D.phases.length}, 원칙 ${D.principles.length}, 단계 절차 ${stageFiles.length}, 템플릿 ${T.length}, v${D.version}`);
