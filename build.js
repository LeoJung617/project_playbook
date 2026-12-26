#!/usr/bin/env node
// catalog/playbook.json + skills/ + hooks/ → site/*.html(페이지마다 하나), site/llms.txt (검사 후 생성). 외부 패키지 없음.
// 페이지 목록·제목은 catalog의 pages, 공통 틀(메뉴·스타일·스크립트)은 site/template.html, 페이지 본문은 site/pages/<파일>.
const fs = require('fs'), path = require('path');
const root = __dirname, r = p => fs.readFileSync(path.join(root, p), 'utf8');
const D = JSON.parse(r('catalog/playbook.json'));
const A = 'skills/playbook/assets/';
const TPL = [
  ['PLAN.md', A + 'PLAN.md', '프로젝트 문서 폴더(기본 docs/project/). 1 왜 하나 · 2 범위 · 3 위험 · 4 항목(R)'],
  ['STUDY.md', A + 'STUDY.md', '프로젝트 문서 폴더. 1 정한 것과 까닭 · 2 의심할 만한 곳 · 3 법과 약관'],
  ['DESIGN.md', A + 'DESIGN.md', '프로젝트 문서 폴더. 1 전체 모양 · 2 여러 작업이 함께 지킬 약속 · 3 항목마다 움직이는 방식'],
  ['PROGRESS.md', A + 'PROGRESS.md', '프로젝트 문서 폴더. 1 지금 · 2 작업(T)과 순서 · 3 결정 · 4 배운 것 · 5 확인한 것 · 6 안전 확인'],
  ['OPERATE.md', A + 'OPERATE.md', '프로젝트 문서 폴더. 내보낸 뒤 계속 쓰는 것만. 1 점검하는 날과 시작하는 법 · 2 볼 것(O) · 3 하는 법 · 4 기록 · 5 끝낼 때'],
  ['지시 파일', A + 'project-instructions.md', '프로젝트 맨 위 폴더에 하나만. Claude Code만 쓰면 CLAUDE.md, 다른 에이전트를 쓰거나 여럿이면 AGENTS.md(이미 있으면 거기에 합친다). 1-3-9 원칙을 여기에 적어 둔다. 파일을 쓸 수 없는 대화 앱이면 에이전트가 채워서 보여 주고, 내가 그 앱의 지침 칸에 붙여 넣는다'],
  ['권한 규칙 (Claude Code)', A + 'claude-code-settings.project.json', '프로젝트의 .claude/settings.json에 합친다. 다른 에이전트에는 같은 뜻의 설정을 둔다'],
  ['검토 에이전트', A + 'reviewer.md', '만들지 않은 에이전트에게 이 글을 주고 검토를 맡긴다. Claude Code 플러그인에는 들어 있고, 손으로 놓으려면 .claude/agents/reviewer.md'],
  ['빠른 검사 훅 (Claude Code)', 'hooks/fast-check.sh', '플러그인에 들어 있다. 켜려면 프로젝트의 .claude/fast-check에 명령 한 줄'],
  ['테스트 보호 훅 (Claude Code)', 'hooks/protect-tests.sh', '플러그인에 들어 있다. 끄려면 프로젝트에 .claude/allow-test-edits 파일을 둔다']
];
const errs = [];
const ids = new Set();
const skillDirs = fs.readdirSync(path.join(root, 'skills'));
const stageFiles = fs.readdirSync(path.join(root, 'skills/playbook/stages')).map(f => f.replace(/\.md$/, ''));
const usedStages = new Set();
// 절차 파일(영어)의 '## Before you finish'(와 '## At a milestone or project end') 목록이 원본이다. 화면은 catalog의 checks·finish(한국어 번역)를 보여 주고, 항목 수가 같은지 여기서 검사한다.
const CHECK_H = 'Before you finish', FINISH_H = 'At a milestone or project end';
const listUnder = (text, head) => { const m = text.match(new RegExp('^## ' + head + '\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))', 'm')); return m ? m[1].split('\n').filter(l => l.startsWith('- ')).map(l => l.slice(2).trim()) : [] };
const stageChecks = st => { let t = ''; try { t = r(`skills/playbook/stages/${st}.md`) } catch { } return { checks: listUnder(t, CHECK_H), finish: listUnder(t, FINISH_H) } };
D.phases.forEach((p, i) => {
  if (ids.has(p.id)) errs.push('중복 단계 id ' + p.id); ids.add(p.id);
  if (typeof p.n !== 'string' || !p.n) errs.push(`${p.id}: n(단계 표시) 없음`);
  if (D.phases.some((q, j) => j !== i && q.n === p.n)) errs.push(`${p.id}: 단계 표시 ${p.n} 중복`);
  for (const k of ['name', 'short', 'when', 'goal', 'steps', 'action', 'setting']) if (!p[k]) errs.push(`${p.id}: ${k} 없음`);
  const en = stageChecks(p.stage); p.checks = p.checks || []; p.finish = p.finish || [];
  if (!en.checks.length) errs.push(`${p.id}: stages/${p.stage}.md에 '## ${CHECK_H}' 목록 없음`);
  if (en.checks.length !== p.checks.length) errs.push(`${p.id}: 화면 checks ${p.checks.length}개 ≠ stages/${p.stage}.md '${CHECK_H}' ${en.checks.length}개 (둘 다 고친다)`);
  if (en.finish.length !== p.finish.length) errs.push(`${p.id}: 화면 finish ${p.finish.length}개 ≠ stages/${p.stage}.md '${FINISH_H}' ${en.finish.length}개 (둘 다 고친다)`);
  for (const k of ['do', 'leaves']) if (!(p.map || {})[k]) errs.push(`${p.id}: map.${k}(전체 흐름 그림) 없음`);
  if (!(p.src || []).length && !p.note) errs.push(`${p.id}: 출처도 근거 없음 메모도 없음`);
  (p.src || []).forEach(s => { if (!D.sources[s]) errs.push(`${p.id}: 없는 출처 ${s}`) });
  if (!p.stage || !stageFiles.includes(p.stage)) errs.push(`${p.id}: 없는 단계 절차 ${p.stage}`); else usedStages.add(p.stage);
  if (!p.setting.includes('/playbook ' + p.stage)) errs.push(`${p.id}: setting에 /playbook ${p.stage} 없음`);
});
D.principles.forEach(x => { if (!x.plain) errs.push(`${x.id}: plain(쉬운 설명) 없음`); if (!D.grades[x.grade]) errs.push(`${x.id}: 모르는 등급 ${x.grade}`); x.src.forEach(s => { if (!D.sources[s]) errs.push(`${x.id}: 없는 출처 ${s}`) }) });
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
  // 큰 일을 시작할 때 에이전트가 스스로 부른다(description이 언제 쓰는지 말한다). 직접 부르기만 허용하는 줄은 두지 않는다.
  if (/\ndisable-model-invocation:/.test(s)) errs.push(`skills/${d}: 자동 호출을 막지 않는다(disable-model-invocation 빼기)`);
  if (!/Not for questions or one-line fixes/.test(s)) errs.push(`skills/${d}: description에 질문·한 줄 수정에는 끼어들지 않는다는 말이 없음`);
  for (const st of stageFiles) {
    if (!usedStages.has(st)) errs.push(`stages/${st}: 어느 단계에도 연결되지 않음`);
    if (!s.includes('`stages/' + st + '.md`')) errs.push(`SKILL.md: 단계 표에 stages/${st}.md 없음`);
  }
  // 스킬 글이 가리키는 파일(양식, 다른 절차, 원칙)이 모두 그 폴더 안에 있어야 한다.
  for (const f of ['SKILL.md', 'principle.md', ...stageFiles.map(x => `stages/${x}.md`), ...fs.readdirSync(path.join(root, 'skills', d, 'assets')).filter(x => x.endsWith('.md')).map(x => 'assets/' + x)])
    for (const m of r(`skills/${d}/${f}`).matchAll(/`((?:assets|stages)\/[^`]+|principle\.md)`/g)) if (!fs.existsSync(path.join(root, 'skills', d, m[1]))) errs.push(`skills/${d}/${f}: 없는 파일 ${m[1]}`);
}
// claude.ai 계정에 올리는 사본(dist/playbook): 공개 스킬 규격(agentskills.io/specification)에 없는 머리말 줄(argument-hint, disable-model-invocation)과
// 슬래시 전용 $ARGUMENTS를 뺀다. 계정 업로드는 규격에 없는 줄이나 description의 <...>(태그로 읽힘)가 있으면 거부한다.
const ACCOUNT_KEYS = ['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools'];
const accountSkill = r('skills/playbook/SKILL.md')
  .replace(/^(argument-hint|disable-model-invocation): .*\n/gm, '')
  .replace('Stage: $ARGUMENTS', 'Stage: the stage the user named');
{
  const fm = (accountSkill.match(/^---\n([\s\S]*?)\n---/) || [, ''])[1];
  for (const l of fm.split('\n')) { const k = l.split(':')[0]; if (!ACCOUNT_KEYS.includes(k)) errs.push('계정 사본: 규격에 없는 머리말 ' + k) }
  const desc = (fm.match(/^description: (.*)$/m) || [, ''])[1];
  if (/[<>]/.test(desc)) errs.push('계정 사본: description에 < > 금지(태그로 읽힘)');
  if (JSON.parse(desc).length > 1024) errs.push('계정 사본: description 1024자 넘음');
  if (accountSkill.includes('$ARGUMENTS')) errs.push('계정 사본: $ARGUMENTS가 남음');
}
const plugin = JSON.parse(r('.claude-plugin/plugin.json'));
for (const a of plugin.agents || []) if (!fs.existsSync(path.join(root, a))) errs.push('plugin.json agents: 없는 파일 ' + a);
JSON.parse(r('.claude-plugin/marketplace.json'));
JSON.parse(r('hooks/hooks.json'));
for (const m of r('AGENT_SETUP.md').matchAll(/`((?:skills|hooks)\/[^`]+)`/g)) if (!fs.existsSync(path.join(root, m[1]))) errs.push('AGENT_SETUP.md: 없는 파일 ' + m[1]);
if (!r('AGENT_SETUP.md').includes('skills/playbook/')) errs.push('AGENT_SETUP.md: skills/playbook/ 복사 지시 없음');
if (plugin.version !== D.version) errs.push(`plugin.json 버전 ${plugin.version} ≠ 카탈로그 ${D.version}`);
// 버전이 적힌 곳(설치 없이 쓰는 주소, 세팅 버전 줄)은 카탈로그 버전과 같아야 한다.
const tag = 'project_playbook/v' + D.version + '/';
for (const f of ['AGENT_SETUP.md', 'README.md']) { const n = (r(f).match(/project_playbook\/(main|v[\d.]+)\//g) || []).filter(x => x !== tag); if (n.length) errs.push(`${f}: 고정 주소가 ${tag}가 아님 ${n[0]}`) }
if ((JSON.stringify(D.start).match(/project_playbook\/(main|v[\d.]+)\//g) || []).some(x => x !== tag)) errs.push('catalog start: 고정 주소가 ' + tag + '가 아님');
if (!r('skills/playbook/assets/project-instructions.md').includes('- Playbook: ' + D.version + ' ')) errs.push('project-instructions.md: 플레이북 버전 줄이 ' + D.version + '가 아님');
if (!new RegExp('^## ' + D.version.replace(/\./g, '\\.') + ' ', 'm').test(r('CHANGELOG.md'))) errs.push('CHANGELOG.md: ## ' + D.version + ' 절 없음');
for (const k of ['Changed', 'To do', 'Migration', 'Evidence']) if (!r('CHANGELOG.md').split(/^## /m)[1].includes(`- ${k}:`)) errs.push(`CHANGELOG.md: 최신 절에 '${k}' 없음`);
// 단계 수를 문장에 박지 않는다: 단계를 더하거나 빼도 화면·안내가 어긋나지 않게(README의 지난 버전 안내는 예외).
for (const f of ['site/template.html', ...fs.readdirSync(path.join(root, 'site/pages')).map(x => 'site/pages/' + x), 'catalog/playbook.json', 'AGENT_SETUP.md', 'AGENTS.md', 'skills/playbook/SKILL.md']) { const m = r(f).match(/(다섯|여섯|일곱|여덟)\s?단계|단계\s?(다섯|여섯|일곱|여덟)|\b(five|six|seven|eight) stages\b/i); if (m) errs.push(`${f}: 단계 수를 문장에 박지 않는다 '${m[0]}'`) }
const T = TPL.map(([name, file, where]) => {
  let text = '';
  try { text = r(file) } catch { errs.push('템플릿 없음 ' + file) }
  if (file.endsWith('.json')) try { JSON.parse(text) } catch { errs.push('JSON 아님 ' + file) }
  return { name, file, where, text };
});
// 설치 없이 쓰는 사람을 위해 스킬 본문을 '절차'로도 보여 준다.
const proc = (name, f, call) => T.push({ name, file: 'skills/playbook/' + f, where: `설치 없이: 에이전트에게 붙여 넣고 "이 절차대로 해 줘". 글에 나오는 assets/ 파일은 위의 양식에 있다. 설치했다면 ${call}`, text: r('skills/playbook/' + f).trim() + '\n', proc: true });
proc('1-3-9 원칙 (principle)', 'principle.md', '"1-3-9부터 잡아 줘"라고 말한다');
for (const p of D.phases) if (p.stage) proc(`${p.name} (${p.stage})`, `stages/${p.stage}.md`, `/playbook ${p.stage}`);
if (errs.length) { console.error(errs.join('\n')); process.exit(1) }

// 화면: 내용을 모두 HTML로 미리 쓴다. 스크립트를 돌리지 않고 읽는 에이전트(웹 문서 가져오기)도 사람과 같은 내용을 본다.
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const REPO = plugin.repository.replace(/\/$/, '');
const RAW = REPO.replace('https://github.com/', 'https://raw.githubusercontent.com/') + '/v' + D.version + '/';
const BLOB = REPO + '/blob/v' + D.version + '/';
const link = k => { const s = D.sources[k]; return s ? `<a href="${esc(s[1])}">${esc(s[0])}</a>` : '' };
const code = (c, lab = '') => `<div class="code"><button class="btn copy" type="button"${lab ? ` aria-label="${esc(lab)} 복사"` : ''}>복사</button><pre>${/^https:\/\/\S+$/.test(c) ? `<a href="${esc(c)}">${esc(c)}</a>` : esc(c)}</pre></div>`;
const ul = a => (a || []).map(x => `<li>${esc(x)}</li>`).join('');
const box = (t, inner, cls = 'box') => `<div class="${cls}"><h3>${t}</h3>${inner}</div>`;
const P = D.phases;
const S = {};
// 전체 흐름 한 장: 부탁에서 운영까지. 단계마다 하는 일, 넘기는 것, 내가 답하는 때(ask), 되돌아가는 때(loop). 원본은 catalog의 phases[].map.
const head = g => g ? `<small class="when-g">${esc(g)}</small>` : '';
// 휴대폰에서는 그림이 한 화면을 넘으니, 맨 위에 단계 이름만 이은 짧은 줄을 먼저 보여 준다.
const runs = P.reduce((a, p) => (p.map?.group || !a.length ? a.push([p.map?.group || '시작할 때', [p.name]]) : a[a.length - 1][1].push(p.name), a), []);
S.overview = `<div class="ov-line" aria-hidden="true">${runs.map(([g, n]) => `<p><small>${esc(g)}</small>${n.map(esc).join(' <i>→</i> ')}</p>`).join('')}</div><ol class="ov"><li class="grp">${head('시작할 때')}<div class="ask first"><b>내가 답하기</b>무엇을 원하는지, 왜 필요한지, 언제까지인지</div></li>${P.map(p => {
  const m = p.map || {};
  return `<li${m.group ? ' class="grp"' : ''}>${head(m.group)}<a class="st" href="stages.html#${p.id}"><b>${esc(p.name)}</b><em>${esc(m.leaves)}</em><span>${esc(m.do)}</span>${m.loop ? `<span class="loop">${esc(m.loop)}</span>` : ''}</a>${m.ask ? `<div class="ask"><b>내가 답하기</b>${esc(m.ask)}</div>` : ''}</li>`;
}).join('')}</ol>`;
S.agent = `<p class="agent"><b>에이전트라면</b>: 이 화면은 사람용 요약입니다. 적용은 <a href="${RAW}AGENT_SETUP.md">AGENT_SETUP.md</a>를 읽고 그대로 따릅니다. 단계 절차 원문은 <a href="${REPO}/tree/v${D.version}/skills/playbook/stages">skills/playbook/stages/</a>, 양식은 <a href="${REPO}/tree/v${D.version}/skills/playbook/assets">skills/playbook/assets/</a>, 짧은 텍스트 요약은 <a href="llms.txt">llms.txt</a>.</p>`;
S.words = D.words.map(([t, x]) => `<div><dt>${esc(t)}</dt><dd>${esc(x)}</dd></div>`).join('');
S.points = D.points.map(([t, x]) => `<div><h3>${esc(t)}</h3><p>${esc(x)}</p></div>`).join('');
S.modes = D.start.map(m => `${m.install ? '<details class="mode"><summary>' : '<div class="mode">'}<h3>${esc(m.title)}</h3>${m.install ? '</summary>' : ''}<p>${esc(m.sub)}</p><ol>${m.steps.map(x => `<li><b>${esc(x.t)}</b>${(x.cmds || []).map(([w, c, how]) => `${w ? `<div class="who">${esc(w)}</div>` : ''}${how ? `<p class="how">${esc(how)}</p>` : ''}${code(c, w || x.t)}`).join('')}<p>${esc(x.d)}</p></li>`).join('')}</ol>${m.install ? '</details>' : '</div>'}`).join('');
S.kinds = D.kinds.map(k => `<div class="path"><h3>${esc(k.title)}</h3><ul>${ul(k.steps)}</ul><p class="where">${esc(k.note)}</p></div>`).join('');
S.map = P.map(p => `<a class="stp" href="#${p.id}" aria-current="false"><b>${esc(p.n)}</b><span${p.name.includes(p.n) ? ' hidden' : ''}>${esc(p.name)}</span><small>${esc(p.short)}</small></a>`).join('');
S.stages = P.map((p, i) => {
  const items = [...p.checks, ...p.finish];
  const checks = items.map((t, j) => (j === p.checks.length ? `<li class="sub">중간에 한 번 내보낼 때나 프로젝트가 끝날 때</li>` : '') + `<li>${esc(t)}</li>`).join('');
  const prev = P[i - 1], next = P[i + 1];
  const nav = `<div class="nav">${prev ? `<a class="btn" href="#${prev.id}">이전 단계: ${esc(prev.name)}</a>` : ''}${next ? `<a class="btn pri" href="#${next.id}">다음 단계: ${esc(next.name)}</a>` : ''}</div>`;
  const src = (p.note ? `<span class="note">${esc(p.note)}</span>` : '') + p.src.map(k => `<span>${link(k)}</span>`).join('');
  const me = [].concat(p.action);
  // 사람이 할 일(답할 질문·승인)을 앞에, 에이전트가 스스로 확인하는 목록은 접어 둔다(내용은 HTML에 그대로 있어 스크립트 없이도 읽힌다).
  return `<article class="stage-art" id="${p.id}" aria-labelledby="${p.id}-h"><div><div class="shead"><h2 class="n" id="${p.id}-h">${esc(p.name)}</h2><p class="when">${esc(p.when)}</p></div><p class="goal">${esc(p.goal)}</p><h3 class="mid">에이전트(일을 맡은 AI)가 하는 일</h3><ol class="does">${p.steps.map(([t, x]) => `<li><b>${esc(t)}</b><span>${esc(x)}</span></li>`).join('')}</ol>`
    + `<div class="me"><h3>내가 할 일</h3><ul>${ul(me)}</ul></div>`
    + `<details class="agent-chk"><summary>에이전트가 확인하고 넘어가는 것 (${items.length}개)</summary><p class="chk-note">이 단계를 끝내기 전에 에이전트가 스스로 확인합니다. 내가 하나씩 볼 필요는 없습니다. 내가 정할 것은 에이전트가 물어봅니다.</p><ul class="chk">${checks}</ul></details>${nav}</div><aside>`
    + box('앞에서 이것을 받아', `<p>${esc(p.in)}</p>`) + box('다음으로 이것을 넘깁니다', `<p>${esc(p.out)}</p>`)
    + box('직접 부르려면', `<p><code>${esc(p.setting)}</code> · <a href="${BLOB}skills/playbook/stages/${p.stage}.md">절차 원문</a></p>`)
    + (p.game?.length ? box('게임이면', `<ul>${ul(p.game)}</ul>`) : '') + (p.doc?.length ? box('글처럼 코드가 없는 결과물이면', `<ul>${ul(p.doc)}</ul>`) : '')
    + (p.cc?.length ? box('Claude Code를 쓴다면', `<ul>${ul(p.cc)}</ul>`, 'box cc') : '') + `<details class="box why"><summary>근거</summary><p>${src}</p></details></aside></article>`;
}).join('\n');
const oneP = x => `<div><h3><span class="g ${x.grade}" title="${esc(D.grades[x.grade].basis)}">${x.grade} ${esc(D.grades[x.grade].name)}</span>${esc(x.title)}</h3><p>${esc(x.plain)}</p><details class="src"><summary>근거와 출처 ${x.src.length}개</summary><p>${esc(x.why)}</p><ul>${x.src.map(k => `<li>${link(k)}</li>`).join('')}</ul></details></div>`;
// 플레이북 자신의 1-3-9는 AGENTS.md 끝의 블록이 원본이다. 화면은 그것을 그대로 읽어 보여 주고, 일하는 방식을 What마다 묶는다.
const OWN = r('AGENTS.md').split(/^## 1-3-9 Principle/m)[1] || '';
const own = k => { const m = OWN.match(new RegExp('^(?:- )?' + k.replace('.', '\\.') + ': (.+)$', 'm')); if (!m) errs.push('AGENTS.md: 1-3-9 줄 없음 ' + k); return m ? esc(m[1]) : '' };
S['own-why'] = own('Why');
S['own-whats'] = [1, 2, 3].map(n => `<div><b class="lab">What ${n}</b><h3>${own('What ' + n)}</h3><ul>${[1, 2, 3].map(j => `<li><b>How ${n}.${j}</b> ${own(`How ${n}.${j}`)}</li>`).join('')}</ul></div>`).join('');
D.principles.forEach(x => { if (![1, 2, 3].includes(x.what)) errs.push(`${x.id}: what(1~3) 없음`) });
S.principles = [[1, '시작할 때'], [2, '만드는 동안'], [3, '끝난 뒤']].map(([n, t]) => `<h3 class="mid">${t}</h3><div class="pr">${D.principles.filter(x => x.what === n).map(oneP).join('')}</div>`).join('');
S.grades = `<b>근거 표시</b>: 아래의 일하는 방식마다 출처 원문을 읽고, 근거가 얼마나 단단한지 매겼습니다. ` + Object.entries(D.grades).map(([k, v]) => `<span class="g ${k}">${k} ${esc(v.name)}</span> ${esc(v.basis)}`).join(' · ');
const row = (cells, labels) => `<tr>${cells.map((c, i) => `<td data-l="${esc(labels[i])}">${i ? esc(c) : `<b>${esc(c)}</b>`}</td>`).join('')}</tr>`;
S.meetings = D.meetings.map(x => row(x, ['언제', '정하는 것'])).join('');
S.traits = D.traits.map(x => row(x, ['에이전트는', '그래서'])).join('');
// 예로 보기: 부탁 → 왜 → 1-3-9 → 받을 것 → 작업 순서 → 검토 → 점검표가 한 줄로 이어지는 모습. 원본은 catalog의 example 하나.
const X = D.example;
S['ex-glance'] = `<ol class="gl">${X.glance.map(([id, t, x]) => `<li><a href="#${esc(id)}"><b>${esc(t)}</b><span>${esc(x)}</span></a></li>`).join('')}</ol>`;
S['ex-note'] = esc(X.note);
S['ex-why'] = `<div class="chain"><div><blockquote>${esc(X.asked)}</blockquote><dl>${X.whys.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl></div><div class="whybox"><b>그래서 진짜 이유는 (Why)</b><p>${esc(X.why)}</p></div></div>`;
S['ex-whats'] = X.whats.map(([w, hows], i) => `<div><b class="lab">What ${i + 1}</b><h3>${esc(w)}</h3><ul>${hows.map((h, j) => `<li><b>How ${i + 1}.${j + 1}</b> ${esc(h)}</li>`).join('')}</ul></div>`).join('');
S['ex-study'] = X.study.map(x => row(x, ['질문', '검증된 방법', '새로 만든다면', '고른 것'])).join('');
S['ex-items'] = X.items.map(([id, name, what, done]) => row([`${id} ${name}`, what, done], ['항목', '무엇을 위해', '이러면 끝'])).join('');
S['ex-whole'] = `<ol class="tf whole">${X.whole.map(st => `<li>${st.map(([n, out]) => `<div class="t"><b>${esc(n)}</b>넘기는 것: ${esc(out)}</div>`).join('')}</li>`).join('')}</ol>`;
S['ex-parts'] = X.parts.map(x => row(x, ['부분', '맡은 일', '받는 것', '넘기는 것', '하지 않는 일'])).join('');
S['ex-legend'] = esc(X.legend);
S['ex-flow'] = `<ol class="tf">${X.flow.map(st => { const t = st.map(([id, n]) => `<div class="t"><b>${esc(id)}</b> ${esc(n)}</div>`).join(''); return st.length > 1 ? `<li class="par"><small>동시에 할 수 있음</small><div class="g2">${t}</div></li>` : `<li>${t}</li>` }).join('')}</ol>`;
S['ex-rules'] = ul(X.rules);
S['ex-pace'] = X.pace.map(c => `<tr>${c.map((v, i) => `<td>${i ? esc(v) : `<b>${esc(v)}</b>`}</td>`).join('')}</tr>`).join('');
S['ex-pace-note'] = esc(X['pace-note']);
S['ex-review'] = esc(X.review);
S['ex-watch'] = X.watch.map(([id, ...c]) => row([`${id} ${c[0]}`, ...c.slice(1)], ['볼 것', '이런 일이 생기면', '이렇게 알게 되고', '이렇게 합니다'])).join('');
S.records = D.records.map(x => `<tr><td data-l="어디"><b>${esc(x[0])}</b></td><td data-l="무엇을"><ul class="lines">${ul([].concat(x[1]))}</ul></td></tr>`).join('');
const tabBtn = (t, i) => `<button type="button" aria-pressed="false" aria-controls="tpl-${i}">${esc(t.name)}</button>`;
S.templates = `<div class="tabs" id="tabs" role="group" aria-label="볼 글 고르기"><div class="tgroup">양식과 파일</div>${T.map((t, i) => t.proc ? '' : tabBtn(t, i)).join('')}<div class="tgroup">절차</div>${T.map((t, i) => t.proc ? tabBtn(t, i) : '').join('')}</div>`
  + T.map((t, i) => `<div class="pane" id="tpl-${i}"><h3>${esc(t.name)}</h3>${code(t.text, t.name)}<p class="where">놓는 곳: ${esc(t.where)} · <a href="${RAW}${t.file}">원문</a></p></div>`).join('');
S.dont = D.dont.map(x => `<tr><td><b>${esc(x[0])}</b><br><span style="color:var(--mute)">${esc(x[1])}</span></td></tr>`).join('');
S.upkeep = D.upkeep.map(x => `<tr><td data-l="시점"><b>${esc(x[0])}</b></td><td data-l="할 일">${esc(x[1])}</td></tr>`).join('');
S.sources = Object.values(D.sources).map(s => `<li><a href="${esc(s[1])}">${esc(s[0])}</a> <span style="color:var(--mute)">${esc(s[2])}</span></li>`).join('');
S['source-count'] = `출처 ${Object.keys(D.sources).length}개 모두 보기`;
S.foot = `<nav aria-label="저장소 문서"><a href="${REPO}">GitHub</a><a href="${BLOB}README.md">README</a><a href="${RAW}AGENT_SETUP.md">AGENT_SETUP.md</a><a href="${BLOB}CHANGELOG.md">CHANGELOG</a><a href="llms.txt">llms.txt</a><a href="${BLOB}LICENSE">MIT</a></nav><p>Project Playbook v${esc(D.version)} · 근거 확인 ${esc(D.checked)}</p>`;
// 페이지마다 같은 틀: 위 메뉴(지금 페이지 표시), 페이지 머리, 본문, 아래 이전/다음.
const PG = D.pages || [];
if (!PG.length || PG[0].file !== 'index.html') errs.push('catalog pages: 첫 페이지는 index.html');
for (const g of PG) for (const k of ['file', 'nav', 'title', 'desc']) if (!g[k]) errs.push(`catalog pages ${g.file}: ${k} 없음`);
S.cards = PG.slice(1).map(g => `<a class="card" href="${g.file}"><b>${esc(g.nav)}</b><span>${esc(g.desc)}</span><em>보기 →</em></a>`).join('');
// 한 장짜리 화면 시절의 주소(index.html#단계 등)로 들어오면 새 페이지로 옮긴다.
const MOVED = { kind: 'how.html', records: 'how.html#records', stages: 'stages.html', 'stage-sec': 'stages.html', principles: 'principles.html', upkeep: 'principles.html#upkeep', templates: 'templates.html' };
for (const p of P) MOVED[p.id] = 'stages.html#' + p.id;
MOVED.retro = 'stages.html#operate'; // 7.x의 회고 단계는 8.0.0부터 운영 안에 있다.
const frame = r('site/template.html'), used = new Set(), pages = [];
PG.forEach((g, i) => {
  let body = '';
  try { body = r('site/pages/' + g.file) } catch { errs.push('페이지 본문 없음 site/pages/' + g.file) }
  const prev = PG[i - 1], next = PG[i + 1];
  const F = {
    title: esc(i ? `${g.title} · Project Playbook` : g.title),
    desc: esc(i ? g.desc : `AI 에이전트가 왜 필요한지부터 찾고, 그 이유에 맞게 설계하고 만들고, 내보낸 뒤까지 돌보게 하는 플레이북(${P.map(p => p.name).join(' → ')}). 에이전트에게 맡기려면 AGENT_SETUP.md를 읽게 한다.`),
    page: g.file.replace(/\.html$/, ''),
    moved: i ? '' : ` data-moved="${esc(JSON.stringify(MOVED))}"`,
    topnav: `<nav class="top" aria-label="페이지"><div class="wrap"><a class="brand" href="index.html">Project Playbook</a><div class="links">${PG.map(x => `<a href="${x.file}"${x === g ? ' aria-current="page"' : ''}>${esc(x.nav)}</a>`).join('')}</div></div></nav>`,
    pagehead: i ? `<header class="band pagehead"><div class="wrap"><p class="crumb"><a href="index.html">처음</a> › ${esc(g.nav)}</p><h1>${esc(g.title)}</h1><p class="sub">${esc(g.desc)}</p></div></header>` : '',
    main: body,
    pager: `<nav class="band pager" aria-label="이전·다음 페이지"><div class="wrap">${prev ? `<a class="prev" href="${prev.file}"><small>← 이전 페이지</small><b>${esc(prev.nav)}</b></a>` : ''}${next ? `<a class="next" href="${next.file}"><small>다음 페이지 →</small><b>${esc(next.nav)}</b></a>` : ''}</div></nav>`,
    foot: S.foot
  };
  let out = frame;
  for (const [k, v] of Object.entries(F)) { if (!out.includes(`<!--@${k}-->`)) errs.push('template.html: 자리 없음 ' + k); out = out.replace(`<!--@${k}-->`, () => v) }
  for (const [k, v] of Object.entries(S)) if (out.includes(`<!--@${k}-->`)) { used.add(k); out = out.split(`<!--@${k}-->`).join(v) }
  // '1-3-9'가 줄 끝에서 하이픈 뒤로 갈라지지 않게 묶는다(태그 사이의 글에서만).
  out = out.replace(/>([^<>]*1-3-9[^<>]*)</g, (_, t) => `>${t.replaceAll('1-3-9', '<span class="nb">1-3-9</span>')}<`);
  if (/<!--@[\w-]+-->/.test(out)) errs.push(`${g.file}: 채우지 않은 자리 ` + out.match(/<!--@[\w-]+-->/)[0]);
  pages.push([g.file, out]);
});
for (const k of Object.keys(S)) if (k !== 'foot' && !used.has(k)) errs.push('어느 페이지에도 자리 없음 ' + k);
for (const f of fs.readdirSync(path.join(root, 'site/pages'))) if (!PG.some(g => g.file === f)) errs.push('catalog pages에 없는 본문 site/pages/' + f);
if (errs.length) { console.error(errs.join('\n')); process.exit(1) }
for (const f of fs.readdirSync(path.join(root, 'site'))) if (f.endsWith('.html') && f !== 'template.html' && !PG.some(g => g.file === f)) fs.rmSync(path.join(root, 'site', f));
for (const [f, out] of pages) fs.writeFileSync(path.join(root, 'site', f), out);
// 에이전트용 짧은 요약(llms.txt 관례, 영어). 같은 원본(plugin·절차 파일 제목)에서 만들어 따로 고칠 곳이 없다.
const title = st => (r(`skills/playbook/stages/${st}.md`).match(/^# (.+)$/m) || [, st])[1];
const llms = [`# project_playbook`, '', `> ${plugin.description}. v${D.version}.`, '',
  `A playbook for running a project with AI agents, from the root reason to keeping the result right after release (${P.map(p => p.stage).join(' → ')}). For code and for results without code (writing, content, research); any language, engine, OS or agent. Procedures and templates are in English, the documents come out in the user's language, and the pages for people (index.html and the pages it links to) are in Korean.`, '',
  `The chain: five whys → 1 Why → 3 Whats → 9 Hows → items R (what the user gets) → tasks T (what an agent does, with what has to come first and what can run at the same time) → watch list O (what to keep right after release).`, '',
  `If you were asked to use this playbook in a project, read and follow this document without installing anything (pinned to a version tag):`, `${RAW}AGENT_SETUP.md`, '',
  `## Install`, `- Claude Code: \`claude plugin install project-playbook --marketplace LeoJung617/project_playbook\``, `- Other agents (Codex CLI, Antigravity CLI (formerly Gemini CLI), Grok Build (formerly Cursor), ...): \`npx skills add LeoJung617/project_playbook -g\``, `- After installing, the skill starts by itself when a new project, feature or deliverable begins (not for questions or one-line fixes). It asks once why the work is wanted and how much of the playbook to use: all, some parts, or none. To call a stage directly: \`/playbook define\` to start, \`/playbook build\` alone for build only. If the agent cannot call skills with a slash, say "follow the <stage> stage of playbook".`, '',
  `## Start here`, `- ${RAW}skills/playbook/SKILL.md: how it starts, when it meets the user, how documents are written`, `- ${RAW}skills/playbook/principle.md: how the 1-3-9 principle is built, defended and changed`, '',
  `## Stages (in order)`, ...P.map(p => `- [${title(p.stage)}](${RAW}skills/playbook/stages/${p.stage}.md)`), '',
  `## Templates`, ...fs.readdirSync(path.join(root, A)).filter(f => f.endsWith('.md')).map(f => `- ${RAW}${A}${f}`), '',
  `## More`, `- [CHANGELOG](${BLOB}CHANGELOG.md): per version, what changed, what to do, how to migrate`, `- [README (Korean)](${BLOB}README.md)`, ''].join('\n');
fs.writeFileSync(path.join(root, 'site/llms.txt'), llms);
if (process.argv.includes('--account')) {
  const dist = path.join(root, 'dist');
  fs.rmSync(dist, { recursive: true, force: true });
  fs.cpSync(path.join(root, 'skills/playbook'), path.join(dist, 'playbook'), { recursive: true });
  fs.writeFileSync(path.join(dist, 'playbook/SKILL.md'), accountSkill);
  console.log('dist/playbook 생성(claude.ai 계정용)');
}
console.log(`site/ 페이지 ${PG.length}개 생성: 단계 ${D.phases.length}, 원칙 ${D.principles.length}, 단계 절차 ${stageFiles.length}, 템플릿 ${T.length}, v${D.version}`);
