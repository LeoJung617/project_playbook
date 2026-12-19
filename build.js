#!/usr/bin/env node
// catalog/playbook.json + skills/ + agents/ → site/index.html, site/llms.txt (검사 후 생성). 외부 패키지 없음.
const fs = require('fs'), path = require('path');
const root = __dirname, r = p => fs.readFileSync(path.join(root, p), 'utf8');
const D = JSON.parse(r('catalog/playbook.json'));
const TPL = [
  ['PLAN.md', 'skills/playbook/assets/PLAN.md', '프로젝트 문서 폴더(기본 docs/project/)의 PLAN.md: 0 개요 · 1 기대와 어려움 · 2 근원 니즈 N · 3 조사 결론 · 4 항목 목록 R'],
  ['STUDY.md', 'skills/playbook/assets/STUDY.md', '프로젝트 문서 폴더의 STUDY.md: N-번호별 조사'],
  ['DESIGN.md', 'skills/playbook/assets/DESIGN.md', '프로젝트 문서 폴더의 DESIGN.md: 전체 아키텍처, R-번호별 기능 설계, 바뀐 곳'],
  ['PROGRESS.md', 'skills/playbook/assets/PROGRESS.md', '프로젝트 문서 폴더의 PROGRESS.md: R별 진도, 작업 T 체크 목록, 검증, 완성한 것'],
  ['전역 지시 파일', 'skills/playbook/assets/global-instructions.md', '에이전트의 전역 지시 파일 (Claude Code ~/.claude/CLAUDE.md, Codex ~/.codex/AGENTS.md)'],
  ['프로젝트 지시 파일', 'skills/playbook/assets/project-instructions.md', '프로젝트 루트에 하나만: Claude Code만 쓰면 CLAUDE.md, 그 밖이나 여럿이면 AGENTS.md (이미 있는 쪽에 합친다)'],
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
// 화면 체크리스트는 단계 절차 파일의 '## 끝내기 전 확인'(과 '## 마일스톤·프로젝트 끝에 확인') 목록을 그대로 읽는다. 규칙은 절차 파일 한 곳에만 쓴다.
const CHECK_H = '끝내기 전 확인', FINISH_H = '마일스톤·프로젝트 끝에 확인';
const listUnder = (text, head) => { const m = text.match(new RegExp('^## ' + head + '\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))', 'm')); return m ? m[1].split('\n').filter(l => l.startsWith('- ')).map(l => l.slice(2).trim()) : [] };
const stageChecks = st => { let t = ''; try { t = r(`skills/playbook/stages/${st}.md`) } catch { } return { checks: listUnder(t, CHECK_H), finish: listUnder(t, FINISH_H) } };
D.phases.forEach((p, i) => {
  if (ids.has(p.id)) errs.push('중복 단계 id ' + p.id); ids.add(p.id);
  if (typeof p.n !== 'string' || !p.n) errs.push(`${p.id}: n(단계 표시) 없음`);
  if (D.phases.some((q, j) => j !== i && q.n === p.n)) errs.push(`${p.id}: 단계 표시 ${p.n} 중복`);
  for (const k of ['name', 'short', 'when', 'goal', 'action', 'setting']) if (!p[k]) errs.push(`${p.id}: ${k} 없음`);
  Object.assign(p, stageChecks(p.stage));
  if (!p.checks.length) errs.push(`${p.id}: stages/${p.stage}.md에 '## ${CHECK_H}' 목록 없음`);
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
// 단계 수를 문장에 박지 않는다: 단계를 더하거나 빼도 화면·안내가 어긋나지 않게(README의 지난 버전 안내는 예외).
for (const f of ['site/template.html', 'catalog/playbook.json', 'AGENT_SETUP.md', 'build.js', 'skills/playbook/SKILL.md']) { const m = r(f).match(/(다섯|여섯|일곱|여덟)\s?단계|단계\s?(다섯|여섯|일곱|여덟)/); if (m) errs.push(`${f}: 단계 수를 문장에 박지 않는다 '${m[0]}'`) }
const T = TPL.map(([name, file, where]) => {
  let text = '';
  try { text = r(file) } catch { errs.push('템플릿 없음 ' + file) }
  if (file.endsWith('.json')) try { JSON.parse(text) } catch { errs.push('JSON 아님 ' + file) }
  return { name, file, where, text };
});
// 설치 없이 쓰는 사람을 위해 스킬 본문을 '절차'로도 보여 준다.
for (const p of D.phases) if (p.stage) { const file = `skills/playbook/stages/${p.stage}.md`; T.push({ name: '절차 /playbook ' + p.stage, file, where: '설치 없이: 에이전트에게 붙여 넣고 "이 절차대로 진행해 줘". assets/ 파일은 위 템플릿 탭에 있다. 설치했다면 /playbook ' + p.stage + ' 한 줄', text: r(file).trim() + '\n', proc: true }) }
if (errs.length) { console.error(errs.join('\n')); process.exit(1) }

// 화면: 내용을 모두 HTML로 미리 쓴다. 스크립트를 돌리지 않고 읽는 에이전트(웹 문서 가져오기)도 사람과 같은 내용을 본다.
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const REPO = plugin.repository.replace(/\/$/, '');
const RAW = REPO.replace('https://github.com/', 'https://raw.githubusercontent.com/') + '/v' + D.version + '/';
const BLOB = REPO + '/blob/v' + D.version + '/';
const h = t => { let x = 5381; for (const c of t) x = (x * 33 ^ c.codePointAt(0)) >>> 0; return x.toString(36) }; // 체크 id: 옛 화면과 같아 저장된 체크가 이어진다
const link = k => { const s = D.sources[k]; return s ? `<a href="${esc(s[1])}">${esc(s[0])}</a>` : '' };
const code = (c, lab = '') => `<div class="code"><button class="btn copy" type="button"${lab ? ` aria-label="${esc(lab)} 복사"` : ''}>복사</button><pre>${/^https:\/\/\S+$/.test(c) ? `<a href="${esc(c)}">${esc(c)}</a>` : esc(c)}</pre></div>`;
const ul = a => (a || []).map(x => `<li>${esc(x)}</li>`).join('');
const box = (t, inner, cls = 'box') => `<div class="${cls}"><h3>${t}</h3>${inner}</div>`;
const P = D.phases;
const S = {};
S.flow = `<p class="flow-line" aria-label="단계 순서">${P.map((p, i) => `${i ? '<span aria-hidden="true">→</span>' : ''}<a href="#${p.id}">${esc(p.name)}</a>`).join('')}</p>`;
S['repo-link'] = `<a href="${REPO}">GitHub 저장소</a>`;
S.agent = `<p class="agent"><b>에이전트라면</b>: 이 화면은 사람용 요약입니다. 적용은 <a href="${RAW}AGENT_SETUP.md">AGENT_SETUP.md</a>를 읽고 그대로 따릅니다. 단계 절차 원본은 <a href="${REPO}/tree/v${D.version}/skills/playbook/stages">skills/playbook/stages/</a>, 템플릿은 <a href="${REPO}/tree/v${D.version}/skills/playbook/assets">skills/playbook/assets/</a>, 짧은 텍스트 요약은 <a href="llms.txt">llms.txt</a>.</p>`;
S.modes = D.start.map(m => `<div class="mode"><h3>${esc(m.title)}</h3><p>${esc(m.sub)}</p><ol>${m.steps.map(x => `<li><b>${esc(x.t)}</b>${(x.cmds || []).map(([w, c]) => `${w ? `<div class="who">${esc(w)}</div>` : ''}${code(c, w || x.t)}`).join('')}<p>${esc(x.d)}</p></li>`).join('')}</ol></div>`).join('');
S.kinds = D.kinds.map(k => `<div class="path"><h3>${esc(k.title)}</h3><ol>${ul(k.steps)}</ol><p class="where">${esc(k.note)}</p></div>`).join('');
S.legend = D.legend.map(x => `<span>${esc(x)}</span>`).join('');
S['flow-text'] = esc(P.map(p => p.name).join(' → '));
S.map = P.map(p => `<a class="stp${p.key ? ' key' : ''}${p.loop ? ' loop' : ''}" href="#${p.id}" aria-current="false"><b>${esc(p.n)}</b><span${p.name.includes(p.n) ? ' hidden' : ''}>${esc(p.name)}</span><small>${esc(p.short)}</small><i><u></u></i></a>`).join('');
S.stages = P.map((p, i) => {
  const items = [...p.checks, ...p.finish];
  const checks = items.map((t, j) => (j === p.checks.length ? `<li class="sub">마일스톤·프로젝트 끝에</li>` : '') + `<li><label><input type="checkbox" data-id="${p.id}-${h(t)}"><span>${esc(t)}</span></label></li>`).join('');
  const prev = P[i - 1], next = P[i + 1];
  const nav = `<div class="nav">${prev ? `<a class="btn" href="#${prev.id}">이전: ${esc(prev.name)}</a>` : ''}${next ? `<a class="btn pri" href="#${next.id}">다음: ${esc(next.name)}</a>` : ''}<button class="btn reset" type="button" hidden>이 단계 체크 지우기</button></div>`;
  const src = p.src.map(link).join('<br>') + (p.note ? `${p.src.length ? '<br>' : ''}<span style="color:var(--mute)">${esc(p.note)}</span>` : '');
  return `<article class="stage-art" id="${p.id}" aria-labelledby="${p.id}-h"><div><div class="shead"><h2 class="n" id="${p.id}-h">${esc(p.name)}</h2><p class="when">${esc(p.when)}</p></div><p class="goal">${esc(p.goal)}</p><ul class="chk">${checks}</ul>${nav}</div><aside>`
    + box('내가 할 일', `<p>${esc(p.action)}</p>`, 'box me') + box('나오는 것', `<p>${esc(p.out)}</p>`)
    + box('부를 절차', `<p><code>${esc(p.setting)}</code> · <a href="${BLOB}skills/playbook/stages/${p.stage}.md">절차 원본</a></p>`)
    + (p.game?.length ? box('게임이면 더하기', `<ul>${ul(p.game)}</ul>`) : '') + (p.doc?.length ? box('코드 없는 결과물이면', `<ul>${ul(p.doc)}</ul>`) : '')
    + (p.cc?.length ? box('Claude Code에서는', `<ul>${ul(p.cc)}</ul>`, 'box cc') : '') + box('근거', `<p>${src}</p>`) + `</aside></article>`;
}).join('\n');
S.principles = D.principles.map(x => `<div><h3><span class="g ${x.grade}">${x.grade}</span>${esc(x.title)}</h3><p>${esc(x.why)} ${x.src.map(link).join(' · ')}</p></div>`).join('');
S.grades = '근거 강도: ' + esc(Object.entries(D.grades).map(([k, v]) => k + ' ' + v).join(' · '));
S.records = D.records.map(x => `<tr><td data-l="어디"><b>${esc(x[0])}</b></td><td data-l="무엇을">${esc(x[1])}</td><td data-l="규칙">${esc(x[2])}</td></tr>`).join('');
const tabBtn = (t, i) => `<button type="button" aria-pressed="false" aria-controls="tpl-${i}">${esc(t.name)}</button>`;
S.templates = `<div class="tabs" id="tabs" role="group" aria-label="템플릿 고르기"><div class="tgroup">파일</div>${T.map((t, i) => t.proc ? '' : tabBtn(t, i)).join('')}<div class="tgroup">절차 (설치 없이 쓸 때 붙여 넣는다)</div>${T.map((t, i) => t.proc ? tabBtn(t, i) : '').join('')}</div>`
  + T.map((t, i) => `<div class="pane" id="tpl-${i}"><h3>${esc(t.name)}</h3>${code(t.text, t.name)}<p class="where">놓는 곳: ${esc(t.where)} · <a href="${RAW}${t.file}">원본 파일</a></p></div>`).join('');
S.dont = D.dont.map(x => `<tr><td><b>${esc(x[0])}</b><br><span style="color:var(--mute)">${esc(x[1])}</span></td></tr>`).join('');
S.upkeep = D.upkeep.map(x => `<tr><td data-l="시점"><b>${esc(x[0])}</b></td><td data-l="할 일">${esc(x[1])}</td></tr>`).join('');
S.sources = Object.values(D.sources).map(s => `<li><a href="${esc(s[1])}">${esc(s[0])}</a> <span style="color:var(--mute)">${esc(s[2])}</span></li>`).join('');
S.foot = `<nav aria-label="저장소 문서"><a href="${REPO}">GitHub</a><a href="${BLOB}README.md">README</a><a href="${RAW}AGENT_SETUP.md">AGENT_SETUP.md</a><a href="${BLOB}CHANGELOG.md">CHANGELOG</a><a href="llms.txt">llms.txt</a><a href="${BLOB}LICENSE">MIT</a></nav><p>project_playbook v${esc(D.version)} · 근거 확인 ${esc(D.checked)} · 체크 상태는 이 브라우저에만 저장됩니다.</p>`;
let out = r('site/template.html');
for (const [k, v] of Object.entries(S)) { if (!out.includes(`<!--@${k}-->`)) errs.push('template.html: 자리 없음 ' + k); out = out.replace(`<!--@${k}-->`, () => v) }
if (/<!--@[\w-]+-->/.test(out)) errs.push('template.html: 채우지 않은 자리 ' + out.match(/<!--@[\w-]+-->/)[0]);
if (errs.length) { console.error(errs.join('\n')); process.exit(1) }
fs.writeFileSync(path.join(root, 'site/index.html'), out);
// 에이전트용 짧은 요약(llms.txt 관례). 같은 원본(catalog·plugin)에서 만들어 따로 고칠 곳이 없다.
const md = s => String(s).replace(/\n/g, ' ');
const llms = [`# project_playbook`, '', `> ${plugin.description}. v${D.version}.`, '',
  `AI 에이전트와 프로젝트를 단계별로(${P.map(p => p.name).join(' → ')}) 진행하는 플레이북이다. 코드 개발과 코드 없는 결과물(글·콘텐츠) 모두. 사람용 화면: index.html.`, '',
  `에이전트가 이 플레이북을 프로젝트에 적용하라는 요청을 받았다면, 설치 없이 아래 문서를 읽고 그대로 따른다(버전 태그로 고정된 주소):`, `${RAW}AGENT_SETUP.md`, '',
  `## 설치`, ...D.start.find(m => m.install).steps[0].cmds.map(([w, c]) => `- ${md(w)}: \`${c}\``), `- 설치 뒤: \`/playbook setup\`, 작은 일은 \`/playbook build\`, 여러 세션에 걸친 일은 \`/playbook define\`부터. 슬래시로 스킬을 부를 수 없으면 "playbook의 <단계> 단계대로 진행해 줘".`, '',
  `## 단계 (순서대로)`, ...P.map((p, i) => `${i + 1}. ${p.name} (\`/playbook ${p.stage}\`): ${md(p.goal)} 절차: ${RAW}skills/playbook/stages/${p.stage}.md`), '',
  `## 템플릿`, ...T.filter(t => !t.proc).map(t => `- [${t.name}](${RAW}${t.file}): ${md(t.where)}`), '',
  `## 더 보기`, `- [README](${BLOB}README.md)`, `- [CHANGELOG](${BLOB}CHANGELOG.md): 버전마다 바뀐 것·해야 할 것·옮기는 법`, ''].join('\n');
fs.writeFileSync(path.join(root, 'site/llms.txt'), llms);
if (process.argv.includes('--account')) {
  const dist = path.join(root, 'dist');
  fs.rmSync(dist, { recursive: true, force: true });
  fs.cpSync(path.join(root, 'skills/playbook'), path.join(dist, 'playbook'), { recursive: true });
  fs.writeFileSync(path.join(dist, 'playbook/SKILL.md'), accountSkill);
  console.log('dist/playbook 생성(claude.ai 계정용)');
}
console.log(`site/index.html 생성: 단계 ${D.phases.length}, 원칙 ${D.principles.length}, 단계 절차 ${stageFiles.length}, 템플릿 ${T.length}, v${D.version}`);
