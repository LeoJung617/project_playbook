#!/usr/bin/env node
// Turns a project's documents (md) into one page with tabs, for people to read, and keeps the link tables in the documents.
// The md files stay the original; never edit the page or a link table by hand.
//   node view.js <documents folder> [--principle <instruction file>] [--user <name>] [--out <file.html>]
//   node view.js <documents folder> --check      changes nothing; fails when a link table is old, or a row does not say where it comes from
'use strict';
const fs = require('fs'), path = require('path');
const arg = process.argv.slice(2), opt = {};
let dir;
for (let i = 0; i < arg.length; i++) arg[i] === '--check' ? (opt.check = true) : arg[i].startsWith('--') ? (opt[arg[i].slice(2)] = arg[++i]) : (dir = arg[i]);
if (!dir) { console.error('usage: node view.js <documents folder> [--principle file] [--user name] [--out file.html] [--check]'); process.exit(2); }
const file = n => path.join(dir, n + '.md');
const read = f => f && fs.existsSync(f) ? fs.readFileSync(f, 'utf8').replace(/\r/g, '') : '';
const MARK = /\n?<!-- links:start[\s\S]*?<!-- links:end -->\n?/;
const raw = Object.fromEntries(['PLAN', 'STUDY', 'DESIGN', 'PROGRESS', 'OPERATE'].map(n => [n, read(file(n))]));
if (!raw.PROGRESS && !raw.PLAN) { console.error('no PLAN.md or PROGRESS.md in ' + dir); process.exit(1); }
const heads = Object.values(raw).join('\n').match(/^#{1,2} .+/gm) || [], KO = heads.filter(h => /[가-힣]/.test(h)).length * 2 >= heads.length; // by the headings: a quote in another language changes nothing
const T = (ko, en) => KO ? ko : en; // the page speaks Korean for Korean documents, otherwise English
// whom the documents call the user: given once with --user, then remembered in the link tables
const user = opt.user || Object.values(raw).join('\n').match(/<!-- links:start[^\n]*\buser="([^"]+)"/)?.[1] || T('사용자', 'the user'), out = opt.out || 'project-view.html';
const DOCS = [['PLAN', T('왜, 무엇을', 'Why and what'), 'why'], ['STUDY', T('스터디', 'Study'), 'study'], ['DESIGN', T('디자인', 'Design'), 'design'], ['PROGRESS', T('할 일', 'Tasks'), 'work'], ['OPERATE', T('운영', 'Operate'), 'operate']];
const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const plain = s => s.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*`]/g, '').trim();
const ID = /\b[A-Z]{1,3}-\d{1,3}\b/g, AT = /^[A-Z]{1,3}-\d{1,3}\b/;
const idOf = s => plain(s || '').match(AT)?.[0];
const cells = l => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|'));
const problems = [], bare = new Set(); // bare: codes in a table that has no column for where a row comes from; the table is named once, not every row

// ---- reading
function parse(name) {
  const t = raw[name].replace(/^---\n[\s\S]*?\n---\n/, '').replace(MARK, '\n');
  if (!t) return null;
  const secs = [], lead = []; let cur = null, fence = false;
  for (const l of t.split('\n')) {
    if (/^\s*```/.test(l)) fence = !fence;
    const h = !fence && l.match(/^## (.+)/);
    if (h) { cur = { title: h[1].replace(/^\d+(-\d+)?\.\s*/, ''), no: +(h[1].match(/^(\d+)\./) || [])[1] || 0, lines: [] }; secs.push(cur); }
    else if (!fence && /^# /.test(l)) lead.title = l.slice(2);
    else (cur ? cur.lines : lead).push(l);
  }
  if (lead.some(l => l.trim() && !/^>/.test(l))) secs.unshift({ title: T('먼저 볼 것', 'First'), no: 0, lines: lead.filter(l => !/^>/.test(l)) });
  return { name, lead, secs: secs.filter(s => s.title !== 'Changes' && s.lines.join('').trim()) };
}
const docs = Object.fromEntries(DOCS.map(([n]) => [n, parse(n)]));
const sec = (d, n) => docs[d]?.secs.find(s => s.no === n);
function tables(lines = []) {
  const r = [];
  for (let i = 0; i < lines.length; i++) if (/^\s*\|/.test(lines[i]) && /^\s*\|[\s:|-]+$/.test(lines[i + 1] || '')) {
    const t = { from: i, head: cells(lines[i]), rows: [] };
    for (i += 2; i < lines.length && /^\s*\|/.test(lines[i]); i++) t.rows.push(cells(lines[i]));
    t.to = i; r.push(t);
  }
  return r;
}
// The tables whose rows start with a code. A column is found by its heading, or else by its place in the template.
const coded = d => (docs[d]?.secs || []).flatMap(s => tables(s.lines).filter(t => t.rows.some(r => idOf(r[0]))).map(t => ({ ...t, sec: s })));
const col = (t, re) => t.head.findIndex(h => re.test(plain(h)));
const OTHER = /끝$|Done when|^상태|^State|먼저|^Needs|언제|^By$|^꼭|^Priority|건드리|고치는 곳|^Touches|^Sign|알아채/i; // a heading that says it is another column
const at = (t, re, place, len) => { const i = col(t, re), k = i > -1 ? i : [len].flat().includes(t.head.length) && !OTHER.test(plain(t.head[place])) ? place : -1; if (k < 0 && (re === FROM || re === FOR)) { for (const r of t.rows) bare.add(idOf(r[0])); problems.push(T(`'${plain(t.head.join(' | '))}' 표에서 어디서 나왔는지 적는 칸을 찾지 못했다(양식의 칸과 차례를 그대로 둔다)`, `the table '${plain(t.head.join(' | '))}' has no column that says where a row comes from (keep the columns of the template, in their order)`)); } return k; };
const home = new Map(); // code -> tab that holds its row
for (const [n, , tab] of DOCS) for (const t of coded(n)) for (const r of t.rows) { const id = idOf(r[0]); if (id && !home.has(id)) home.set(id, { tab, name: plain(r[1] || '') }); }

// ---- the links: every row says in one column where it comes from, by code. (guess)/(짐작) after a code marks a link that is only a guess.
const span = s => s.replace(/([A-Z]+-)(\d+)\s*[~–]\s*(?:[A-Z]+-)?(\d+)/g, (_, p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => p + String(+a + i).padStart(a.length, '0')).join(' '));
const LATE = /(?:^|[\s,.;])(?:나중에 더함|나중에 더한 것|added\b)[\s\S]*$/i;
const late = c => plain(c || '').match(LATE)?.[0].replace(/^[\s,.;]+/, '') || '';
const refs = c => [...span(plain(c || '').replace(LATE, '')).matchAll(/(?:(?:How|방법)\s*(\d\.\d)|(?:What|이룰 것)\s*(\d)|(\bWhy\b)|(\b[A-Z]{1,3}-\d{1,3}\b))(\s*\((?:짐작|guess)[^)]*\))?/g)].map(m => ({ id: m[1] ? 'H' + m[1] : m[2] ? 'W' + m[2] : m[3] ? 'Y' : m[4], g: !!m[5] }));
const code = id => id === 'Y' ? 'Why' : /^H\d/.test(id) ? 'How ' + id.slice(1) : /^W\d/.test(id) ? 'What ' + id.slice(1) : id;
const need = (ok, doc, what) => ok || problems.push(`${doc}.md: ${what}`);

// the 1-3-9 is in the instruction file, in the documents folder or above it
const findPrin = () => { for (let d = path.resolve(dir); ; d = path.dirname(d)) { for (const n of ['AGENTS.md', 'CLAUDE.md', 'GEMINI.md']) { const t = read(path.join(d, n)); if (/^Why: /m.test(t) && /^What 1: /m.test(t)) return t; } if (d === path.dirname(d)) return ''; } };
const prin = opt.principle ? read(opt.principle) : findPrin(), why = prin.match(/^Why: (.+)/m)?.[1] || '';
const whats = [...prin.matchAll(/^What \d+: (.+)\n((?:- How .+\n?)*)/gm)].map(m => ({ w: m[1], h: [...m[2].matchAll(/^- How [\d.]+: (.+)/gm)].map(x => x[1]) }));
need(whats.length, 'PLAN', T('1-3-9를 찾지 못했다(--principle로 지시 파일을 알려 준다)', 'the 1-3-9 was not found (name the instruction file with --principle)'));
const ws = (sec('PLAN', 1)?.lines || []).map(l => l.match(/^\d+\.\s+(.+?\?)\s+(.+)/)).filter(Boolean);

const josa = w => { const c = w.charCodeAt(w.length - 1) - 0xac00; return w + (c >= 0 && c < 11172 && c % 28 ? '을' : '를'); }; // 사장님을, 친구를
const isUser = s => s.includes(user) || /\((user|사용자)\)|사용자/.test(s);
const FROM = /^(어디서|왜 알아|Comes from|From$)/i, FOR = /^(항목|무엇을 위|위한|어느 항목|어느 것을 지키|For\b)/i, OPEN = /^(알아본 것|물음|Question)/i;
const stTables = coded('STUDY').filter(t => t.rows.some(r => /^ST-/.test(plain(r[0]))));
const studies = stTables.flatMap(t => {
  const q = at(t, OPEN, 1, 6), so = at(t, /^(그래서|정한 것|What we do)/i, 5, 6), fr = at(t, FROM, 2, 6);
  return t.rows.map(r => ({ id: idOf(r[0]), q: r[q] || r[1], so: r[so] || '', found: t.head.map((h, i) => [h, r[i]]).filter(([, v], i) => i > 0 && ![q, so, fr].includes(i) && v && v !== '-'), from: refs(r[fr]) })).filter(x => x.id);
});
if (docs.STUDY) need(studies.length, 'STUDY', T('ST-1처럼 번호가 붙은 줄이 없다', 'no row has a code such as ST-1'));
const items = coded('PLAN').filter(t => t.sec.no === 4).flatMap(t => {
  const wh = at(t, /^For which|^What$|이룰 것/i, 2, [6, 7]), fr = at(t, FROM, 3, [6, 7]), end = at(t, /끝$|Done when/i, 4, [6, 7]);
  return t.rows.map(r => ({ id: idOf(r[0]), name: r[1], what: plain(r[wh] || ''), from: refs(r[fr]), added: late(r[fr]), end: r[end] || '', later: r.some((c, i) => i > 3 && /^(later|나중|나중에)$/i.test(plain(c))) })).filter(i => i.id);
});
const fromTable = (d, re, pos, len, pre) => coded(d).filter(t => pre.test(plain(t.rows[0][0]))).flatMap(t => { const k = at(t, re, pos, len); return t.rows.map(r => ({ id: idOf(r[0]), name: r[1], from: refs(r[k]), more: t.head.map((h, i) => [h, r[i]]).filter(([, v], i) => i > 1 && i !== k && v) })).filter(x => x.id); });
const parts = fromTable('DESIGN', FOR, 6, 7, /^P-/), keeps = fromTable('OPERATE', FOR, 2, 7, /^O-/);
// a user flow is a heading with a code and, in brackets, the items it serves: ### F-1 She looks at the totals (R-01)
const flows = (docs.DESIGN?.secs || []).flatMap(s => s.lines).map(l => l.match(/^#{3,4} (F-\d+)[.:]? (.+?)\s*(?:\(([^()]*(?:\((?:짐작|guess)\)[^()]*)*)\))?\s*$/)).filter(Boolean).map(m => ({ id: m[1], name: m[2], from: refs(m[3]) }));
const tasks = [], workSec = sec('PROGRESS', 2);
for (const t of tables(workSec?.lines)) {
  const nd = at(t, /먼저|Needs/i, 2, 6), end = at(t, /끝$|Done when/i, 4, 6), st0 = at(t, /상태|State/i, 5, 6), st = st0 === end ? -1 : st0, fo = at(t, FOR, 1, 6), tc = at(t, /건드리|고치는 곳|Touches/i, 3, 6), one = fo === 1;
  for (const r of t.rows) {
    const id = idOf(r[0]); if (!id) continue;
    const rest = r[0].replace(/[*]/g, '').replace(id, '').trim(), tail = one ? '' : plain(rest).replace(/^\(|\)$/g, ''), name = one ? rest : r[1];
    const state = [tail, plain(r[st] || '')].filter(Boolean).join(' · '), done = /^(끝|완료|다 됨|done)/i.test(state), need0 = r[nd] || '', own = need0.split(/,\s+/).filter(x => !idOf(x)).join(', '); // what another task hands over is not the user's to give
    const say = plain(r[st] || ''), note = /^(기다림|waiting|ready|준비|준비됨|할 수 있음|하는 중|진행 중|in work|끝|완료|done)[.]?$/i.test(say) ? '' : r[st] || '';
    tasks.push({ id, name, need: need0, ask: need0.split(/,\s+/).filter(isUser).join(', ') || (isUser(tail) || isUser(rest) ? T(`${user}가 직접 하는 일`, `only ${user} can do it`) : tail), end: r[end] || '', touch: r[tc] || '', note, done, work: /^(하는 중|진행 중|in work)/i.test(state), stuck: /^(막힘|stuck)/i.test(state),
      mine: !done && (isUser(tail) || isUser(state) || isUser(own) || (one && (rest.match(/\([^()]*\)/g) || []).some(x => [user, 'user', '사용자'].includes(x.slice(1, -1).trim())))), all: /^(all|모두|전부|전체)/i.test(plain(r[fo] || '')), from: refs(r[fo]) });
  }
}
// an item whose tasks are all done is not finished while PROGRESS.md section 5 still waits for something
const checkedOpen = id => tables(sec('PROGRESS', 5)?.lines).flatMap(t => t.rows).some(r => idOf(r[0]) === id && /not met|waits?\b|waiting|only use|\bopen\b|기다|써 봐야|아직|남았|남음|안 됨/i.test(plain(r[1] || '')));
for (const i of items) { i.ts = tasks.filter(t => t.from.some(f => f.id === i.id)); i.late = !!i.added; i.open = i.ts.length > 0 && i.ts.every(t => t.done) && checkedOpen(i.id); i.ps = parts.flatMap(p => p.from.filter(f => f.id === i.id).map(f => ({ ...p, g: f.g }))); i.fs = flows.filter(f => f.from.some(x => x.id === i.id)); }
// ready: everything it needs is done. The rest waits, for the user or for something else.
const doneId = id => tasks.find(t => t.id === id)?.done;
for (const t of tasks) { const n = span(plain(t.need)), ids = n.match(ID) || []; t.ready = !t.done && !t.mine && !t.work && !t.stuck && !t.all && (ids.length ? ids.every(doneId) : /^(없음|nothing|none|-)?[.]?$/i.test(n)); }

const known = new Set(['Y', ...whats.flatMap((w, i) => ['W' + (i + 1), ...w.h.map((_, j) => `H${i + 1}.${j + 1}`)]), ...[studies, items, parts, flows, tasks, keeps].flat().map(x => x.id)]);
for (const [doc, l] of [['STUDY', studies], ['PLAN', items], ['DESIGN', parts], ['DESIGN', flows], ['PROGRESS', tasks], ['OPERATE', keeps]]) {
  const ids = l.map(x => x.id);
  for (const x of l) {
    need(x.from.length || x.added || x.all || bare.has(x.id), doc, T(`${x.id}: 어디서 나왔는지 안 적혀 있다`, `${x.id} does not say where it comes from`));
    for (const f of x.from) need(known.has(f.id) || (/^[HW]/.test(f.id) && !whats.length), doc, T(`${x.id}: 여기서 가리키는 ${code(f.id)} 줄이 없다`, `${x.id} points to ${code(f.id)}, which does not exist`));
  }
  for (const id of new Set(ids.filter((x, i) => ids.indexOf(x) !== i))) need(false, doc, T(`번호 ${id}를 두 번 썼다`, `the code ${id} is used twice`));
}
// A drawing is mermaid text (GitHub draws it too), one arrow in a line. Parts declared before the first subgraph stand on top, each subgraph is a
// column, parts after the last one stand below; without a subgraph the columns follow the arrows. :::me is where the user is, :::todo is not there yet.
function drawing(src) {
  const N = new Map(), E = [], groups = [], top = [], low = [], bad = []; let g = null;
  const node = s => {
    const m = s.trim().match(/^([\w-]+?)(?:\s*[\[({]+(?:"([^"]+)"|([^"\])}]+))[\])}]+)?\s*(?::::(\w+))?$/); if (!m) { bad.push(s.trim()); return null; }
    const [, id, q, w, c] = m, [n, ...d] = (q || w || id).split(/<br\s*\/?>/);
    if (!N.has(id)) (g ? g.ids : groups.length ? low : top).push(id);
    if (!N.has(id) || q || w) N.set(id, { id: idOf(n), n: n.replace(AT, '').trim(), d: d.join(' '), c: c || N.get(id)?.c || '', in: [], out: [] }); else if (c) N.get(id).c = c;
    return id;
  };
  for (const l of src.split('\n')) {
    let m;
    if (/^\s*(flowchart|graph|classDef|class|linkStyle|style|direction)\b|^\s*(%%.*)?$/.test(l)) continue;
    if (m = l.match(/^\s*subgraph\s+([\w-]+)(?:\s*\["?([^"\]]+)"?\])?/)) { groups.push(g = { t: m[2] || m[1], ids: [] }); continue; }
    if (/^\s*end\s*$/.test(l)) { g = null; continue; }
    const s = l.replace(/;\s*$/, '').split(/\s*(<?(?:-->|-\.->|==>|---))\s*(?:\|"?([^|"]*)"?\|)?\s*/), ids = [];
    for (let i = 0; i < s.length; i += 3) ids.push(node(s[i]));
    for (let i = 1; i < s.length; i += 3) { const a = ids[(i - 1) / 3], b = ids[(i + 2) / 3]; if (a && b) E.push({ a, b, t: s[i + 1] || '', two: s[i][0] === '<', dot: s[i].includes('-.->') }); }
  }
  if (!groups.length) { // columns by how many arrows lead to a part; an arrow that goes back does not count
    const lv = new Map(), walk = (id, on = new Set()) => { if (lv.has(id)) return lv.get(id); const v = 1 + Math.max(-1, ...E.filter(e => e.b === id && e.a !== id && !on.has(e.a)).map(e => walk(e.a, new Set([...on, id])))); if (!on.size) lv.set(id, v); return v; };
    for (const id of top.splice(0)) { const v = walk(id); while (groups.length <= v) groups.push({ t: '', ids: [] }); groups[v].ids.push(id); }
  }
  return { N, E, groups: groups.filter(x => x.ids.length), top, low, bad };
}
const drawings = (docs.DESIGN?.secs || []).flatMap(s => s.lines.join('\n').match(/```mermaid\n[\s\S]*?```/g) || []).map(s => drawing(s.replace(/```(mermaid\n)?/g, '')));
for (const d of drawings) for (const b of d.bad) need(false, 'DESIGN', T(`그림에서 읽지 못한 줄: ${b}`, `a line of the drawing could not be read: ${b}`));
if (drawings.length) {
  const drawn = new Set(drawings.flatMap(d => [...d.N.values()].map(n => n.id)).filter(Boolean));
  for (const p of parts) need(drawn.has(p.id), 'DESIGN', T(`${p.id}: 표에는 있는데 그림에 없다`, `${p.id} is in the table but not in the drawing`));
  for (const id of drawn) need(parts.some(p => p.id === id), 'DESIGN', T(`${id}: 그림에는 있는데 표에 없다`, `${id} is in the drawing but not in the table`));
}

const from = id => [...studies, ...items].flatMap(x => x.from.filter(f => f.id === id).map(f => ({ x, g: f.g })));
const keptBy = id => keeps.flatMap(k => k.from.filter(f => f.id === id).map(f => ({ x: k, g: f.g })));
const studyOf = id => studies.find(x => x.id === id), itemOf = id => items.find(i => i.id === id);
const first = t => t.split(/(?<=[.])\s/)[0];
const howText = id => id === 'Y' ? why : /^W/.test(id) ? whats[id[1] - 1]?.w || '' : first(whats[id[1] - 1]?.h[id[3] - 1] || '');
const stateOf = t => t.done ? T('끝', 'done') : t.mine ? T(`${josa(user)} 기다림`, `waits for ${user}`) : t.work ? T('하는 중', 'in work') : t.stuck ? T('막힘', 'stuck') : t.ready ? T('할 수 있음', 'ready') : T('앞일을 기다림', 'waits for other tasks');

// ---- the link table in each document: where a row comes from -> what it is -> what it leads to
const links = (() => {
  const no = t => `**${T('안 적힘', 'not written')}:** ${t}`, G = g => g ? T(' `(짐작)`', ' `(guess)`') : '', br = l => l.join('<br>'), c = (id, s, g) => `**${code(id)}** ${plain(s || '')}${G(g)}`;
  const src = f => studyOf(f.id) ? c(f.id, studyOf(f.id).so, f.g) : itemOf(f.id) ? c(f.id, itemOf(f.id).name, f.g) : c(f.id, howText(f.id), f.g);
  const next = l => l.map(({ x, g }) => c(x.id, x.q || x.name, g));
  const up = x => x.from.length || x.added ? br([...x.from.map(src), ...(x.added ? [plain(x.added)] : [])]) : no(T('어디서 나왔는지', 'where it comes from'));
  const r = {};
  if (whats.length) r.PLAN = [[T('이루려는 것', 'What we want to reach'), T('그 방법', 'How'), T('그래서 알아본 것과 만들 것', 'What was looked into or made for it')], whats.flatMap((w, i) => [
    ...w.h.map((h, j) => { const id = `H${i + 1}.${j + 1}`; return [j ? `**What ${i + 1}**` : c('W' + (i + 1), w.w), c(id, first(h)), br(next(from(id))) || (studies.length ? no(T('이 방법에서 나온 것', 'what came of it')) : '')]; }),
    ...(from('W' + (i + 1)).length ? [[`**What ${i + 1}**`, T('(이 목표 전체)', '(the whole of it)'), br(next(from('W' + (i + 1))))]] : [])])];
  r.STUDY = [[T('왜 알아봤나', 'Why we looked'), T('알아본 것과 그래서 정한 것', 'What we asked, and what we do'), T('그래서 만들 것', 'What gets made from it')], studies.map(x => [up(x), `${c(x.id, x.q)}<br>→ ${plain(x.so)}`, br(next(from(x.id))) || (items.length ? no(T('무엇으로 이어졌는지', 'what it led to')) : '')])];
  r.DESIGN = [[T('왜 만드나', 'Why it is made'), T('만들 것과 맡는 부분', 'What gets made, and by which parts'), T('그것을 만드는 할 일', 'The tasks that make it')], items.filter(i => i.ps.length || i.fs.length || i.ts.length || parts.length).map(i => [up(i), br([c(i.id, i.name), ...i.ps.map(p => c(p.id, p.name, p.g)), ...i.fs.map(f => c(f.id, f.name))]), br(i.ts.map(t => `${c(t.id, t.name)} (${stateOf(t)})`)) || (i.later ? T('나중에 하기로 함', 'left for later') : tasks.length ? no(T('할 일', 'a task')) : '')])];
  const all = tasks.filter(t => t.all), line = t => `${c(t.id, t.name)} (${stateOf(t)})`;
  r.PROGRESS = [[T('무엇을 위해', 'What for'), T('하는 일과 지금', 'Tasks and their state'), T('이러면 끝, 그다음 지킬 것', 'Done when, and what to keep right after')], [...items.filter(i => i.ts.length).map(i => [br([c(i.id, i.name), ...(i.from.length || i.added ? [i.from.length ? `${T('까닭', 'because')}: ${up(i)}` : up(i)] : [])]), br(i.ts.map(line)), br([plain(i.end), ...next(keptBy(i.id))].filter(Boolean))]), ...(all.length ? [[T('만들 것 모두', 'everything above'), br(all.map(line)), br(all.map(t => plain(t.end)))]] : [])]];
  r.OPERATE = [[T('무엇을 지키려고', 'What it protects'), T('지킬 것', 'What to watch'), T('어긋나면', 'If it is no longer right')], keeps.map(k => [k.from.length ? br(k.from.map(f => itemOf(f.id)?.end ? `${src(f)}<br>${T('기준', 'done when')}: ${plain(itemOf(f.id).end)}` : src(f))) : up(k), c(k.id, k.name), plain(k.more.at(-1)?.[1] || '')])];
  return r;
})();
function withLinks(n) {
  const t = raw[n], [h, rows] = links[n] || [, []]; if (!t) return t; if (!rows.length) return t.replace(MARK, '\n');
  const block = `<!-- links:start (${T('아래 표는 view.js가 쓴다. 손으로 고치지 않는다', 'view.js writes this table; do not edit it')}; user="${user.replace(/["\n]|--/g, '')}") -->\n**${T('앞뒤 연결', 'How it hangs together')}**\n\n| ${h.join(' → | ')} |\n| ${h.map(() => '---').join(' | ')} |\n${rows.map(r => `| ${r.map(x => x.replace(/\|/g, '\\|').replace(/<(?!br>)/g, '&lt;')).join(' | ')} |`).join('\n')}\n<!-- links:end -->`;
  if (MARK.test(t)) return t.replace(MARK, () => `\n${block}\n`);
  const i = n === 'PROGRESS' && /\n## 3\./.test(t) ? t.search(/\n## 3\./) : t.search(/\n## /);
  return i < 0 ? `${t.trimEnd()}\n\n${block}\n` : `${t.slice(0, i).trimEnd()}\n\n${block}\n${t.slice(i)}`;
}
for (const [n] of DOCS) {
  const t = withLinks(n); if (t === raw[n]) continue;
  if (opt.check) problems.push(`${n}.md: ${T('앞뒤 연결 표가 지금 내용과 다르다. --check 없이 한 번 돌린다', 'the link table is not up to date; run once without --check')}`); else fs.writeFileSync(file(n), /\r\n/.test(fs.readFileSync(file(n), 'utf8')) ? t.replace(/\n/g, '\r\n') : t);
}
if (opt.check) { console.log(problems.length ? problems.join('\n') : 'links ok'); process.exit(problems.length ? 1 : 0); }

// ---- the drawing in DESIGN.md
function picture(src) {
  const { N, E, groups, top, low } = drawing(src);
  const nm = p => (p.id ? p.id + ' ' : '') + p.n;
  for (const e of E) { const w = e.t ? `: ${e.t}` : ''; N.get(e.a).out.push(nm(N.get(e.b)) + w); N.get(e.b).in.push(nm(N.get(e.a)) + w); if (e.two) { N.get(e.b).out.push(nm(N.get(e.a)) + w); N.get(e.a).in.push(nm(N.get(e.b)) + w); } }
  const colOf = id => groups.findIndex(g => g.ids.includes(id)), near = id => Math.max(0, colOf(E.filter(e => e.a === id || e.b === id).map(e => e.a === id ? e.b : e.a).find(x => colOf(x) > -1)));
  const io = (h, l) => l.length ? `<dt>${h}</dt><dd>${l.map(esc).join('<br>')}</dd>` : '';
  const card = (id, st = '') => { const p = N.get(id), x = parts.find(x => x.id === p.id), own = p.id && !seen.has(p.id); if (own) seen.add(p.id); return `<div class="part ${p.c}" data-id="${id}"${own ? ` id="${p.id}"` : ''}${st}>${p.id ? cd(p.id) : ''}<b>${esc(p.n)}</b><span>${esc(p.d)}</span>${p.c === 'todo' ? `<em>${T('아직 없음', 'not there yet')}</em>` : ''}${(x?.from || []).map(f => `<a class="for${f.g ? ' g' : ''}" href="#m-${f.id}"><b class="cd">${code(f.id)}</b> ${esc(plain(itemOf(f.id)?.name || howText(f.id)))}${f.g ? T(' (짐작)', ' (guess)') : ''}</a>`).join('')}</div>`; };
  return `<p class="hint">${T('그림은 옆으로 밀어서 봅니다.', 'Slide the drawing sideways.')}</p><div class="pan"><div class="arch" style="--n:${groups.length}${groups.length > 5 ? `;min-width:${groups.length * 230}px` : ''}" data-e="${esc(JSON.stringify(E))}"><svg aria-hidden="true"></svg><div class="row">${top.map(id => card(id)).join('')}</div><div class="cols">${groups.map(g => `<div class="col">${g.t ? `<h3>${esc(g.t)}</h3>` : ''}${g.ids.map(id => card(id)).join('')}</div>`).join('')}</div><div class="cols low">${low.map(id => card(id, ` style="grid-column:${near(id) + 1}"`)).join('')}</div></div></div>${fold(T('부분마다 받는 것과 주는 것', 'What each part gets and hands on'), `<div class="ios">${[...N.values()].map(p => `<div><b>${esc(nm(p))}</b><dl>${io(T('받는 것', 'gets'), p.in)}${io(T('주는 것', 'hands on'), p.out)}</dl></div>`).join('')}</div>`, 0)}`;
}

// ---- md to html
function inline(s) {
  const keep = [], hold = h => `\u0001${keep.push(h) - 1}\u0001`;
  s = s.replace(/`([^`]+)`/g, (_, c) => hold(/^\(.*\)$/.test(c) ? `<span class="mark">${esc(c.slice(1, -1))}</span>` : `<code>${esc(c)}</code>`));
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => {
    const d = DOCS.find(([n]) => u.split('#')[0].endsWith(n + '.md') && docs[n]);
    return hold(d ? `<a href="#${d[2]}">${esc(d[1])}</a>` : /^https?:/.test(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(plain(t))}</a>` : esc(plain(t)));
  });
  s = esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(ID, id => home.has(id) ? `<a class="id" href="#${id}" title="${esc(home.get(id).name)}">${id}</a>` : id).replace(/\b(How (\d\.\d)|What (\d))\b/g, (m, _, h, w) => whats.length ? `<a class="id" href="#n-${h ? 'H' + h : 'W' + w}">${m}</a>` : m);
  for (let n = 0; n < 3; n++) s = s.replace(/\u0001(\d+)\u0001/g, (_, i) => keep[i]);
  return s;
}
// Fixed cell widths, so that a drawing keeps its shape in any font: Hangul and CJK take two cells, lines and arrows one.
const draw = s => [...s].map(c => /[\u1100-\u11ff\u3000-\u9fff\uac00-\ud7ff\uff00-\uffef]/.test(c) ? `<i>${c}</i>` : c > '\x7f' ? `<u>${c}</u>` : esc(c)).join('');
const WHO = /^\d+\. ([^:*`]{1,24}): (.+)/;
const seen = new Set();
const cd = id => `<b class="cd">${code(id)}</b>`;
function rowId(c) { const id = plain(c).match(/^[A-Z]{1,3}-\d+/)?.[0]; if (!id || seen.has(id)) return ''; seen.add(id); return ` id="${id}"`; }
function table(t) {
  return `<div class="scroll"><table class="${t.head.length > 2 ? 'stack' : ''}"><thead><tr>${t.head.map(h => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${
    t.rows.map(r => `<tr${rowId(r[0])}>${t.head.map((h, i) => `<td data-l="${esc(plain(h))}">${inline(r[i] || '')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function md(lines) {
  const tb = new Map(tables(lines).map(t => [t.from, t])); let h = '', list = [], para = [];
  const endP = () => { if (para.length) h += `<p>${inline(para.join(' '))}</p>`; para = []; };
  const endL = (d = 0) => { while (list.length > d) h += `</li></${list.pop().k}>`; };
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]; let m;
    if (tb.has(i)) { endP(); endL(); h += table(tb.get(i)); i = tb.get(i).to - 1; }
    else if (/^\s*```/.test(l)) { endP(); endL(); const mer = /mermaid/.test(l), c = []; while (++i < lines.length && !/^\s*```/.test(lines[i])) c.push(lines[i]); h += mer ? picture(c.join('\n')) : `<div class="scroll"><pre>${draw(c.join('\n'))}</pre></div>`; }
    else if (m = l.match(/^(#{3,6}) (.+)/)) { endP(); endL(); const f = flows.find(x => m[2].startsWith(x.id + ' ') || m[2].startsWith(x.id + '.') || m[2].startsWith(x.id + ':')); h += f ? `<h3${rowId(f.id)}>${cd(f.id)} ${inline(f.name)}</h3>${f.from.length ? `<p class="sub">${T('이 흐름을 만드는 것', 'What makes this flow')}: ${f.from.map(x => `<a href="#m-${x.id}">${code(x.id)} ${esc(plain(itemOf(x.id)?.name || ''))}</a>`).join(', ')}</p>` : ''}` : `<h3${rowId(m[2])}>${inline(m[2])}</h3>`; }
    else if (WHO.test(l)) {
      endP(); endL(); const st = []; for (; WHO.test(lines[i] || ''); i++) st.push(lines[i].match(WHO)); i--;
      h += `<ol class="flow${st.length > 4 ? ' long' : ''}">${st.map(([, who, t]) => { const not = /\(아직|\(not yet/i.test(t); return `<li class="${isUser(who) ? 'me' : ''}${not ? ' not' : ''}"><b>${inline(who)}</b>${inline(t)}</li>`; }).join('')}</ol>`;
    }
    else if (m = l.match(/^(\s*)(?:([-*])|\d+\.) (.+)/)) {
      endP(); const k = m[2] ? 'ul' : 'ol', ind = m[1].length;
      while (list.length && (list.at(-1).ind > ind || (list.at(-1).ind === ind && list.at(-1).k !== k))) endL(list.length - 1);
      if (list.length && list.at(-1).ind === ind) h += '</li>'; else { list.push({ k, ind }); h += `<${k}>`; }
      h += `<li>${inline(m[3])}`;
    }
    else if (/^>/.test(l)) { endP(); endL(); h += `<p class="note">${inline(l.replace(/^>\s?/, ''))}</p>`; }
    else if (!l.trim()) { endP(); if (!/^\s*([-*]|\d+\.) /.test(lines[i + 1] || '')) endL(); }
    else if (list.length && /^\s/.test(l)) h += ' ' + inline(l.trim());
    else { endL(); para.push(l.trim()); }
  }
  endP(); endL(); return h;
}

// ---- what stands in PROGRESS.md section 1: lists under a short heading, and the rest
const now = sec('PROGRESS', 1), lists = [], memo = [];
{ const L = now?.lines || []; for (let i = 0; i < L.length; i++) {
  const m = L[i].match(/^[-*] \*{0,2}([^:*]{2,40})[:：]\*{0,2}\s*$/), sub = [];
  while (m && /^\s+[-*] /.test(L[i + 1] || '')) sub.push(L[++i].replace(/^\s+[-*] /, ''));
  m && sub.length ? lists.push({ h: m[1], sub }) : memo.push(L[i]);
} }
// what the user has to do or decide stands first in 'what comes next'; the other lists stand below
const mineI = lists.findIndex(l => isUser(l.h)), forUser = mineI > -1 ? lists.splice(mineI, 1)[0] : null; if (forUser) forUser.sub = forUser.sub.filter(x => !/^(nothing|none|없음|없다)[.]?$/i.test(plain(x)));

// ---- page
const fold = (title, body, open, n) => `<details class="sec"${open ? ' open' : ''}><summary><h2>${inline(title)}</h2>${n ? `<small>${n}</small>` : ''}</summary><div class="body">${body}</div></details>`;
const count = s => { const t = tables(s.lines).reduce((a, t) => a + t.rows.length, 0), b = s.lines.filter(l => /^([-*]|\d+\.) /.test(l)).length; return t + b > 3 ? T(`${t + b}줄`, `${t + b} lines`) : ''; };
const title = plain((docs.PROGRESS || docs.PLAN).lead.title || '').split(/[:：]/)[0];
const date = now?.title.match(/\d{4}-\d{2}-\d{2}/)?.[0] || '';
const doneN = tasks.filter(t => t.done).length, tone = t => t.done ? 'd' : t.mine || t.stuck ? 'm' : t.ready || t.work ? 'r' : '';
const noA = h => h.replace(/<\/?a\b[^>]*>/g, '');
const taskRow = t => { const id = seen.has(t.id) ? '' : ` id="${t.id}"`, sub = (h, v) => v ? `<p class="sub">${h}${inline(v)}</p>` : ''; seen.add(t.id);
  return `<div class="task ${tone(t)}"${id}>${cd(t.id)}<div><p>${inline(t.name)}</p>${sub(T('먼저 있어야 하는 것: ', 'Needs: '), t.done ? '' : t.need)}${sub(T('이러면 끝: ', 'Done when: '), t.end)}${sub(T('고치는 곳: ', 'Touches: '), t.touch)}${sub(t.done ? '' : T('언제, 상태: ', 'State: '), t.note)}</div><small>${esc(stateOf(t))}</small></div>`; };
const bar = ts => `<i class="bar">${[...ts].sort((a, b) => b.done - a.done || b.mine - a.mine).map(t => `<b class="${t.done ? 'd' : t.mine || t.stuck ? 'm' : ''}"></b>`).join('') || '<b></b>'}</i>`;
const nItem = i => i.open ? T('할 일은 끝, 확인이 남음', 'tasks done, still to be confirmed') : nOf(i.ts), barItem = i => i.open ? '<i class="bar"><b class="d"></b><b class="m"></b></i>' : bar(i.ts);
const key = `<p class="key"><span class="dot d"></span>${T('끝', 'done')} <span class="dot m"></span>${esc(T(`${josa(user)} 기다림`, `waits for ${user}`))} <span class="dot"></span>${T('남음', 'left')}</p>`;
const nOf = ts => ts.length ? T(`${ts.length}개 중 ${ts.filter(t => t.done).length}개 끝`, `${ts.filter(t => t.done).length} of ${ts.length} done`) : T('아직 할 일 없음', 'no task yet');

// ---- first tab: the whole way in one strip, then how far each item is and what comes next
const nb = s => `<span class="nb">${s}</span>`, range = l => l.length ? nb(l.length > 1 ? `${l[0].id}~${l.at(-1).id}` : l[0].id) : '', leftN = tasks.length - doneN;
const way = [['why', T('왜, 무엇을', 'Why and what'), whats.length ? ['Why', 'What 1~3', 'How 1.1~3.3'].map(nb).join(', ') : '', T('진짜 이유에서 이룰 것과 방법을 정한다', 'the real reason, what to reach, and how')],
  ['study', T('스터디', 'Study'), range(studies), T('그 방법이 통하는지 알아보고 무엇을 할지 정한다', 'looks into each how and settles what we do')],
  ['design', T('디자인', 'Design'), [range(items), range(parts), range(flows)].filter(Boolean).join(', '), T('그래서 만들 것과, 그것을 맡을 부분을 정한다', 'what gets made, and which parts carry it')],
  ['work', T('할 일', 'Tasks'), range(tasks), tasks.length ? T(`그것을 만든다. ${nOf(tasks)}`, `makes it. ${nOf(tasks)}`) : T('그것을 만든다', 'makes it'), tasks.length ? bar(tasks) : ''],
  ['operate', T('운영', 'Operate'), range(keeps), T('만든 것이 계속 맞게 돌도록 지킨다', 'keeps what was made right')]].filter(([k]) => DOCS.some(([n, , t]) => t === k && docs[n]));
const strip = `<ol class="stages" style="--n:${way.length}">${way.map(([k, h, ids, d, b]) => `<li class="${k === (leftN || !docs.OPERATE ? 'work' : 'operate') ? 'on' : ''}"><a href="#${k}"><b>${h}</b><span>${d}</span>${ids ? `<small>${ids}</small>` : ''}${b || ''}</a></li>`).join('')}</ol>`;
const line = t => { const w = t.mine ? t.ask : t.need; return `<li><a href="#${t.id}">${cd(t.id)} ${noA(inline(t.name))}</a>${t.from.length ? `<small>${T('위한 것', 'for')}: ${t.from.map(f => `${code(f.id)} ${esc(plain(itemOf(f.id)?.name || howText(f.id)))}`).join(', ')}</small>` : ''}${t.done || t.ready || t.work || !w ? '' : `<small>${T('기다리는 것', 'waits for')}: ${noA(inline(w))}</small>`}</li>`; };
const next = [[T('지금 하는 일', 'In work'), tasks.filter(t => t.work || t.stuck), 'r'], [T('바로 할 수 있는 일', 'Ready to start'), tasks.filter(t => t.ready), 'r'], [T(`${josa(user)} 기다리는 일`, `Waits for ${user}`), tasks.filter(t => t.mine && !t.work && !t.stuck), 'm'], [T('앞일을 기다리는 일', 'Waits for other tasks'), tasks.filter(t => !t.done && !t.mine && !t.ready && !t.work && !t.stuck), '']];
const glance = `${strip}<div class="two"><section><h2>${T('만들 것마다 어디까지 했나', 'How far each item is')}</h2><div class="items">${items.map(i => `<a href="#g-${i.id}"><span>${cd(i.id)} ${noA(inline(i.name))}</span><small>${nItem(i)}</small>${barItem(i)}</a>`).join('')}</div>${key}</section>
<section><h2>${T('이제 할 일', 'What comes next')}</h2>${forUser?.sub.length ? `<h3 class="nx"><span class="dot m"></span>${inline(forUser.h)} ${forUser.sub.length}${T('개', '')}</h3><ul class="next">${forUser.sub.map(x => `<li>${inline(x)}</li>`).join('')}</ul>` : ''}${next.filter(n => n[1].length).map(([h, l, c]) => `<h3 class="nx"><span class="dot ${c}"></span>${esc(h)} ${l.length}${T('개', '')}</h3><ul class="next">${l.map(line).join('')}</ul>`).join('') || `<p>${T('에이전트가 할 일은 남지 않았습니다.', 'No task is left.')}</p>`}</section></div>
${lists.length ? `<div class="two able">${lists.map(l => `<section><h2>${inline(l.h)}</h2><ul>${l.sub.map(x => `<li>${inline(x)}</li>`).join('')}</ul></section>`).join('')}</div>` : memo.join('').trim() ? `<section class="able"><h2>${T('지금 상태', 'Where it stands')}</h2>${md(memo)}</section>` : ''}`;

const secsOf = (n, skip = [], open = s => false) => docs[n].secs.filter(s => !skip.includes(s)).map(s => fold(s.title, md(s.lines), open(s), count(s))).join('');
const without = (s, rows) => { const ids = new Set(rows.map(x => x.id)), cut = new Set(); for (const t of tables(s.lines)) if (t.rows.some(r => ids.has(idOf(r[0])))) for (let i = t.from; i < t.to; i++) cut.add(i); return { ...s, cut: cut.size, lines: s.lines.filter((_, i) => !cut.has(i)) }; };

// ---- every other tab is read as: what came from the stage before -> what was settled here -> what it became in the next one.
// A group is { l: cards, ms: [{ m: card, r: cards }] }; the style sheet joins them with lines, so they show from the start.
const box = (k, id, h, b = '', o = {}) => `<div class="c ${o.c || ''}${o.g ? ' g' : ''}"${o.id ? ` id="${o.id}"` : ''}>${k || id ? `<small>${id ? cd(id) + ' ' : ''}${k}${o.g ? ` <i>${T('짐작으로 이음', 'a guess')}</i>` : ''}</small>` : ''}${o.to ? `<a href="#${o.to}">${noA(inline(h))}</a>` : `<b>${inline(h)}</b>`}${b}</div>`;
const none = t => `<div class="c no"><small>${T('안 적힘', 'not written')}</small>${t}</div>`;
const groups3 = (heads, gs) => `<div class="links"><div class="lh">${heads.map(([t, d, to], i) => `<div class="${i === 1 ? 'here' : ''}"><b>${to ? `<a href="#${to}">${t}</a>` : t}</b><span>${d}</span></div>`).join('')}</div>${gs.map(g => `<div class="g3"><div class="ls" data-h="${heads[0][0]}">${g.l.join('')}</div><div class="ms">${g.ms.map((x, n) => `<div class="mr"><div class="mid" data-h="${n ? T('위와 같은 곳에서 이어진 것', 'From the same place') : heads[1][0]}">${x.m}</div><div class="rs" data-h="${heads[2][0]}">${x.r.join('')}</div></div>`).join('')}</div></div>`).join('')}</div>`;
const howBox = (id, g) => id === 'Y' ? box(T('진짜 이유', 'the real reason'), 'Y', why, '', { g, to: 'n-Y' }) : /^W/.test(id) ? box(T('이룰 것', 'what to reach'), id, howText(id) || code(id), '', { g, to: 'n-' + id }) : box(T('방법', 'how'), id, howText(id) || code(id), whats[id[1] - 1] ? `<p>What ${id[1]}: ${inline(whats[id[1] - 1].w)}</p>` : '', { g, to: 'n-' + id });
const soBox = (x, g) => box(T('스터디 결론', 'settled in the study'), x.id, x.so, `<p>${T('물음', 'asked')}: ${inline(x.q)}</p>`, { g, to: x.id });
const srcBox = f => studyOf(f.id) ? soBox(studyOf(f.id), f.g) : howBox(f.id, f.g);
const partBoxes = i => i.ps.map(p => `<span class="pt">${cd(p.id)} ${esc(plain(p.name))}${p.g ? T(' (짐작)', ' (guess)') : ''}</span>`).join('');
const itemBox = (i, g, to) => box(T('만들 것', 'gets made'), i.id, i.name, i.ps.length ? `<p>${partBoxes(i)}</p>` : '', { g, to });
const taskBox = t => box(esc(stateOf(t)), t.id, t.name, '', { c: 'tk ' + tone(t), to: t.id });
const lateBox = i => box(T('처음에는 없던 것', 'not there at first'), '', i.added);
const more = `<h2 class="big">${T('자세한 내용', 'Details')}</h2>`, gap = t => `<em class="gap">${t}</em>`;
const pan = {
  why: () => {
    const s1 = sec('PLAN', 1), rest = s1 && ws.length ? { ...s1, lines: s1.lines.filter(l => !/^\d+\.\s+.+?\?\s/.test(l)) } : s1, started = studies.length || items.length;
    const look = id => from(id).map(({ x, g }) => x.q ? box(T('알아본 것', 'looked into'), x.id, x.q, `<p>${T('그래서', 'so')}: ${inline(x.so)}</p>`, { g, to: x.id }) : itemBox(x, g, 'm-' + x.id));
    const gs = whats.map((w, i) => { const W = 'W' + (i + 1);
      return { l: [box(T('이룰 것', 'what to reach'), W, w.w, '', { id: 'n-' + W, c: 'big1' })], ms: [...w.h.map((h, j) => { const id = `H${i + 1}.${j + 1}`, k = look(id), t = first(h); return { m: box(T('방법', 'how'), id, t, h.length > t.length ? `<p>${inline(h.slice(t.length).trim())}</p>` : '', { id: 'n-' + id }), r: k.length ? k : [started && !studies.length ? box('', '', T('이것만을 위해 따로 만든 것은 없습니다.', 'Nothing was made for this alone.')) : started ? none(T('이 방법에서 무엇이 나왔는지 문서에 없습니다.', 'The documents do not say what came of this.')) : box('', '', T('아직 알아보기 전입니다.', 'Not looked into yet.'))] }; }),
        ...(from(W).length ? [{ m: box('', '', T(`방법 하나가 아니라 What ${i + 1} 전체를 위해`, `For What ${i + 1} as a whole`)), r: look(W) }] : [])] }; });
    return (ws.length ? `<h2 class="big">${T('왜를 거듭 물어 찾은 이유', 'Asked why, again and again')}</h2><ol class="whys">${ws.map(w => `<li><b>${inline(w[1])}</b><span>${inline(w[2])}</span></li>`).join('')}</ol>` : '') +
      (whats.length ? `<section class="prin" id="n-Y"><small>${cd('Y')} ${T('그래서 진짜 이유', 'so the real reason is')}</small><p class="whytext">${inline(why)}</p></section><p class="down">${T(`이 이유에서 이룰 것 ${whats.length}가지가 나왔습니다`, 'What has to be reached for it')}</p>` + groups3([[T('이룰 것', 'What to reach'), T('진짜 이유에서 나온 목표', 'comes from the real reason')], [T('그것을 이루는 방법', 'How'), T('이 탭에서 정한 것', 'settled in this tab')], studies.length || !items.length ? [T('스터디로 간 것', 'Went to the study'), T('방법이 통하는지 알아본 것', 'whether the how works'), docs.STUDY ? 'study' : ''] : [T('만들 것으로 간 것', 'Went to what gets made'), T('그래서 이것을 만든다', 'so this gets made'), docs.DESIGN ? 'design' : 'work']], gs) : '') + more + docs.PLAN.secs.map(s => s === s1 ? rest : s).map(s => fold(s.title, md(s.lines), 0, count(s))).join('');
  },
  study: () => {
    if (!studies.length) return secsOf('STUDY', [], s => s === docs.STUDY.secs[0]);
    const gs = studies.map(x => ({ l: x.from.length ? x.from.map(srcBox) : [none(T('왜 알아봤는지 문서에 없습니다.', 'The documents do not say why this was looked into.'))], ms: [{ m: box(T('알아본 것', 'looked into'), x.id, x.q, `${x.found.map(([h, v]) => `<p>${x.found.length > 1 ? `<small>${inline(h)}</small>` : ''}${inline(v)}</p>`).join('')}<p class="so"><small>${T('그래서', 'so we do this')}</small>${inline(x.so)}</p>`, { id: x.id }), r: from(x.id).length ? from(x.id).map(({ x: i, g }) => itemBox(i, g, 'm-' + i.id)) : [items.length ? none(T('무엇으로 이어졌는지 문서에 없습니다.', 'The documents do not say what it led to.')) : box('', '', T('아직 설계 전입니다.', 'Not designed yet.'))] }] }));
    const rest = docs.STUDY.secs.map(s => without(s, studies)).filter(s => s.lines.join('').trim());
    return groups3([[T('왜, 무엇을에서 온 것', 'From why and what'), T('이 방법이 통하는지 알아야 했다', 'we had to know whether this works'), 'why'], [T('알아보고 정한 것', 'Looked into, and settled'), T('이 탭에서 정한 것', 'settled in this tab')], [T('디자인으로 간 것', 'Went to the design'), T('그래서 이것을 만들기로 했다', 'so this gets made'), 'design']], gs) + more + rest.map(s => fold(s.title, md(s.lines), 0, count(s))).join('');
  },
  design: () => {
    const pics = docs.DESIGN.secs.filter(s => s.lines.some(l => /^```mermaid/.test(l) || WHO.test(l)));
    const gs = items.map(i => ({ l: i.from.length || i.added ? [...i.from.map(srcBox), ...(i.added ? [lateBox(i)] : [])] : [none(T('어디서 나왔는지 문서에 없습니다.', 'The documents do not say where this comes from.'))],
      ms: [{ m: box(T('만들 것', 'gets made'), i.id, i.name, `${i.what ? `<p>${T('이루려는 것', 'serves')}: ${(i.what.match(/\d/g) || []).map(n => `<a href="#n-W${n}">What ${n}</a>`).join(', ')}</p>` : ''}${i.ps.length ? `<p>${T('그림에서 맡는 부분', 'parts in the drawing')}</p><p>${partBoxes(i)}</p>` : parts.length ? gap(T('어느 부분인지 안 적힘', 'no part named')) : ''}${i.fs.length ? `<p>${T('쓰는 흐름', 'how it is used')}: ${i.fs.map(f => `<a href="#${f.id}">${f.id} ${esc(plain(f.name))}</a>`).join(', ')}</p>` : ''}`, { id: 'm-' + i.id }), r: i.ts.length ? i.ts.map(taskBox) : [i.later ? box('', '', T('나중에 하기로 했습니다.', 'Left for later.')) : none(T('아직 할 일이 없습니다.', 'No task yet.'))] }] }));
    return (items.length ? `<h2 class="big">${T('스터디 결론이 무엇이 되고, 어떤 할 일로 갔나', 'What the study became, and the tasks for it')}</h2>${pics.length ? `<p class="jump">${pics.map((s, n) => `<a href="#pic-${n}">${esc(plain(s.title).split(/[:：]/)[0].replace(/\s*그림$/, ''))} ${T('그림 보기', '(drawing)')}</a>`).join('')}</p>` : ''}` + groups3([[T('스터디에서 온 것', 'From the study'), T('그래서 하기로 한 것', 'so we do this'), 'study'], [T('만들 것과 시스템의 부분', 'What gets made, and its parts'), T('이 탭에서 정한 것', 'settled in this tab')], [T('할 일로 간 것', 'Went to the tasks'), T('만들려고 하는 일과 지금 상태', 'the work for it, and its state'), 'work']], gs) : '') +
      pics.map((s, n) => `<section class="pic" id="pic-${n}"><h2 class="big">${inline(s.title)}</h2>${md(without(s, parts).lines)}</section>`).join('') + more + docs.DESIGN.secs.filter(s => !pics.includes(s) || without(s, parts).cut).map(s => pics.includes(s) ? { ...s, title: T('부분마다 맡은 일', 'What each part does'), lines: tables(s.lines).filter(t => t.rows.some(r => parts.some(p => p.id === idOf(r[0])))).flatMap(t => s.lines.slice(t.from, t.to)) } : s).map(s => fold(s.title, md(s.lines), 0, count(s))).join('');
  },
  work: () => {
    const rest = workSec ? md(without(workSec, tasks).lines) : '', own = new Set(items.flatMap(i => i.ts)), left = tasks.filter(t => !own.has(t));
    const gs = items.map(i => { const k = keptBy(i.id), a = [...i.from].sort((x, y) => x.g - y.g)[0];
      return { l: [box(T('만들 것', 'gets made'), i.id, i.name, `${i.ps.length ? `<p>${partBoxes(i)}</p>` : ''}${a ? `<p>${T('까닭', 'because')}: ${code(a.id)} ${inline(studyOf(a.id)?.so || howText(a.id))}${a.g ? T(' (짐작)', ' (guess)') : ''}</p>` : i.added ? `<p>${T('까닭', 'because')}: ${inline(i.added)}</p>` : ''}`, { id: 'g-' + i.id, to: 'm-' + i.id })],
        ms: [{ m: `<div class="c tl">${i.ts.map(taskRow).join('') || T('아직 할 일이 없습니다.', 'No task yet.')}</div>`, r: [box(`${T('다 됐다고 볼 기준', 'done when')} · ${nItem(i)}`, i.id, i.end || i.name, barItem(i)), ...(docs.OPERATE ? k.length ? k.map(({ x, g }) => box(T('쓰는 동안 지킬 것', 'to keep right'), x.id, x.name, '', { g, to: x.id })) : [none(T('쓰는 동안 지킬 것이 문서에 없습니다.', 'Nothing to keep right is named.'))] : [])] }] }; });
    return groups3([[T('디자인에서 온 것', 'From the design'), T('이것을 만들려고', 'to make this'), 'design'], [T('할 일과 지금 상태', 'Tasks and their state'), T('이 탭에서 하는 것', 'done in this tab')], [T('결과물과 운영으로 간 것', 'Went to the result and its upkeep'), T('이렇게 되면 끝이고, 그다음 이것을 지킨다', 'done when this is true; then this is kept right'), docs.OPERATE ? 'operate' : '']], gs) +
      (left.length ? `<section class="grp"><div class="gh"><h2>${T('그 밖의 일', 'Other tasks')}</h2></div>${left.map(taskRow).join('')}</section>` : '') + `<h2 class="big">${T('기록', 'Records')}</h2>` + (rest ? fold(T('일의 차례', 'The order of the work'), rest) : '') + (memo.join('').trim() && lists.length ? fold(T('지금 상태 메모', 'Notes on where it stands'), md(memo)) : '') + secsOf('PROGRESS', [workSec, now]);
  },
  operate: () => {
    if (!keeps.length) return secsOf('OPERATE', [], s => s === docs.OPERATE.secs[0]);
    const kBox = k => ({ m: box(T('지킬 것', 'to watch'), k.id, k.name, k.more.slice(0, -1).map(([h, v]) => `<p><small>${inline(h)}</small>${inline(v)}</p>`).join(''), { id: k.id }), r: k.more.slice(-1).map(([h, v]) => `<div class="c"><small>${inline(h)}</small>${inline(v)}</div>`) });
    const res = f => { const i = itemOf(f.id); return i ? box(`${T('결과물', 'result')} · ${nItem(i)}`, i.id, i.name, `<p>${T('기준', 'done when')}: ${inline(i.end)}</p>`, { g: f.g, to: 'g-' + i.id }) : srcBox(f); };
    const gs = [], by = new Map(), lone = keeps.filter(k => !k.from.length), bare = items.filter(i => !keptBy(i.id).length);
    for (const k of keeps) if (k.from.length) { const q = k.from.map(f => f.id + f.g).join(); by.set(q, [...(by.get(q) || []), k]); }
    for (const ks of by.values()) gs.push({ l: ks[0].from.map(res), ms: ks.map(kBox) });
    if (lone.length) gs.push({ l: [none(T('어느 결과물을 지키려는 것인지 문서에 없습니다.', 'The documents do not say what this protects.'))], ms: lone.map(kBox) });
    if (bare.length) gs.push({ l: bare.map(i => res({ id: i.id })), ms: [{ m: none(T('이 결과물들은 쓰는 동안 무엇을 지켜야 하는지 문서에 없습니다.', 'The documents do not say what to watch for these.')), r: [none(T('어긋났을 때 할 일도 없습니다.', 'Nor what to do then.'))] }] });
    const secs = docs.OPERATE.secs.map(s => without(s, keeps)).map(s => s.cut ? { ...s, title: T('그 밖에 살피는 것', 'Also looked at') } : s).filter(s => s.lines.join('').trim());
    return groups3([[T('할 일에서 온 것', 'From the tasks'), T('만들어진 결과물', 'what was made'), 'work'], [T('쓰는 동안 지킬 것', 'What to watch while it is used'), T('이 탭에서 정한 것', 'settled in this tab')], [T('어긋나면 하는 것', 'If it is no longer right'), T('고치고 다시 앞 단계로', 'put it right, then back to the stage it belongs to')]], gs) + more + secs.map(s => fold(s.title, md(s.lines), 1, count(s))).join('');
  },
};
const intro = n => md(docs[n].lead.filter(l => /^>/.test(l)));
const tabs = [['now', T('한눈에', 'At a glance'), glance], ...DOCS.filter(([n]) => docs[n]).map(([n, t, k]) => [k, t, intro(n) + pan[k]()])];

const css = `
:root{color-scheme:light;--deep:#00463c;--lime:#e6f5c8;--coral:#e8553d;--bg:#fff;--ink:#14201c;--mute:#4f5f59;--line:#dde5e1;--card:#f5f8f6;--acc:#00704f}
*{box-sizing:border-box;min-width:0}html{scroll-padding-top:150px}[hidden]{display:none!important}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.65 Inter,"Noto Sans KR",system-ui,sans-serif;word-break:keep-all;overflow-wrap:anywhere;overflow-x:clip}
h1,h2,h3{line-height:1.25;margin:0;text-wrap:pretty}h2{font-size:21px}h3{font-size:17px;margin:24px 0 8px}a{color:var(--acc)}
header,nav>div,main{padding-inline:max(16px,calc(50vw - 560px))}
header{background:var(--deep);color:#fff;padding-block:30px 26px}h1{font-size:clamp(30px,5vw,44px)}
header strong{display:block;font-size:20px;line-height:1.45;margin-top:12px}header p{margin:10px 0 0;max-width:72ch;color:var(--lime)}header small{display:block;margin-top:14px;font-size:14px;color:#cfe3d9}
nav{position:sticky;top:0;z-index:5;background:#fff;border-bottom:1px solid var(--line)}nav>div{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none}
nav button{flex:none;font:inherit;font-weight:600;color:var(--mute);background:none;border:0;border-bottom:3px solid transparent;padding:0 12px;min-height:52px;cursor:pointer}nav button[aria-selected=true]{color:var(--deep);border-color:var(--deep)}
main{padding-block:28px 72px}.two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:36px;margin-bottom:36px}
.items a{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:5px 14px;padding:11px 0;border-bottom:1px solid var(--line);color:inherit;text-decoration:none}.items a:hover span{text-decoration:underline}.items small,.sec small,.sub,small{color:var(--mute);font-size:14px}
.items .bar{grid-column:1/-1}.bar{display:flex;gap:3px}.bar b{flex:1;height:8px;border-radius:2px;background:#d3ddd8}.bar b.d,.dot.d{background:var(--acc)}.bar b.m,.dot.m{background:var(--coral)}.dot.r{background:#8fce3c}
.dot{display:inline-block;flex:none;width:10px;height:10px;border-radius:50%;background:#b7c5be}.key{font-size:14px;color:var(--mute);margin:12px 0 0}.key .dot{margin:0 4px 0 12px}.key .dot:first-child{margin-left:0}
summary{cursor:pointer}summary:focus-visible,button:focus-visible,a:focus-visible{outline:3px solid var(--coral);outline-offset:2px}
.all{display:block;margin:0 0 12px auto;font:inherit;font-size:14px;font-weight:600;background:none;border:1px solid var(--line);border-radius:10px;min-height:44px;padding:0 14px;color:var(--ink);cursor:pointer}
.sec{border:1px solid var(--line);border-radius:14px;margin-bottom:12px}.sec>summary{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px 20px;list-style:none}.sec>summary::-webkit-details-marker,.task>summary::-webkit-details-marker{display:none}.sec>summary h2{font-size:18px;flex:1}.sec>summary::after{content:"";flex:none;width:9px;height:9px;border:solid var(--mute);border-width:0 2px 2px 0;transform:rotate(45deg)}.sec[open]>summary::after{transform:rotate(225deg)}
.body{padding:0 20px 18px}.body>p,.body>ul,.body>ol{max-width:78ch}.body li{margin:7px 0}.body ul,.body ol{padding-left:22px}.note{color:var(--mute)}main [role=tabpanel]>.note{max-width:78ch;margin:0 0 16px}
.scroll{overflow-x:auto;margin:12px 0}table{border-collapse:collapse;width:100%;font-size:15px}th,td{text-align:left;vertical-align:top;padding:10px 14px 10px 0;border-bottom:1px solid var(--line)}th{color:var(--mute);font-size:14px}td:first-child{min-width:5.5em}
pre{margin:0;padding:16px;background:var(--card);border-radius:10px;font:14px/1.45 ui-monospace,Menlo,Consolas,"DejaVu Sans Mono",monospace;width:max-content;min-width:100%}pre i,pre u{display:inline-block;width:1ch;font-style:normal;text-decoration:none;white-space:nowrap}pre i{width:2ch}code{font:.9em/1.4 ui-monospace,Menlo,Consolas,monospace;background:var(--card);border-radius:4px;padding:1px 4px}.mark{font-size:13px;background:#fdebe6;color:#8f2b18;border-radius:5px;padding:1px 6px;white-space:normal}.id{white-space:nowrap}
.prin{background:var(--lime);border-radius:16px;padding:24px;margin:0 0 20px}.prin small{color:#2c5a4e}.whytext{font-size:20px;line-height:1.55;font-weight:600;margin:2px 0 0;max-width:62ch}
.big{margin:38px 0 14px;font-size:22px}.all+.big,.note+.big,.note+.pic>.big{margin-top:0}.sub{margin:3px 0 0}
.stages{list-style:none;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:22px;margin:0 0 38px;padding:0}.stages li{position:relative}.stages li+li::before{content:"";position:absolute;left:-16px;top:50%;width:8px;height:8px;border:solid var(--mute);border-width:2px 2px 0 0;transform:translateY(-50%) rotate(45deg)}.stages a{display:block;height:100%;padding:14px 16px;border-radius:12px;background:var(--card);color:inherit;text-decoration:none}.stages a:hover b{text-decoration:underline}.stages b{display:block;font-size:17px}.stages span{font-size:14px;color:var(--mute)}.stages small{display:block;margin-top:8px;font-weight:600;color:var(--acc)}.stages .on a{background:var(--lime)}.stages .bar{margin-top:8px;gap:2px}.stages .bar b{border-radius:1px}
.nx{display:flex;align-items:center;gap:8px;margin:18px 0 2px;font-size:16px}section>h2+.nx{margin-top:12px}.next{list-style:none;margin:0;padding:0}.next li{padding:8px 0 8px 18px;border-bottom:1px solid var(--line);line-height:1.5}.next a{color:inherit;text-decoration:none}.next a:hover{text-decoration:underline}.next small{display:block}
.able ul{margin:10px 0 0;padding-left:20px}.able li{margin:8px 0}
.whys{list-style:none;margin:0 0 20px;padding:0}.whys li{position:relative;padding:0 0 22px 28px;max-width:84ch}.whys li::before{content:"";position:absolute;left:4px;top:8px;width:10px;height:10px;border-radius:50%;background:var(--acc)}.whys li::after{content:"";position:absolute;left:8px;top:22px;bottom:-4px;width:2px;background:var(--line)}.whys b,.whys span{display:block}
.pic>p{max-width:78ch}.arch{position:relative;border:1px solid var(--line);border-radius:14px;padding:22px 24px;margin:14px 0}.arch svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}.arch path{fill:none;stroke:#6d7f78;stroke-width:1.5}.arch path.dot{stroke-dasharray:5 4;stroke:var(--coral);background:none}.arch text{font-size:13px;fill:var(--ink);text-anchor:middle;}.arch .off{opacity:.12}.arch path.hot{stroke:var(--acc);stroke-width:2.5}
.row{display:flex;justify-content:space-around;gap:24px;margin-bottom:84px}.row .part{flex:0 1 220px}.cols{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));column-gap:78px}.cols.low{margin-top:64px}.col{position:relative;display:flex;flex-direction:column;justify-content:space-evenly;gap:52px;background:var(--card);border-radius:12px;padding:44px 12px 18px}.col h3{position:absolute;top:12px;left:14px;margin:0;font-size:14px;color:var(--mute)}
.part{position:relative;z-index:2;background:#fff;border:1.5px solid var(--acc);border-radius:10px;padding:10px 12px;line-height:1.4;cursor:pointer}.part b{display:block}.part span{display:block;font-size:14px;color:var(--mute)}.part em{font-style:normal;font-size:13px;color:#b5391f}.part.me{background:var(--lime);border-color:var(--deep)}.part.todo{border:1.5px dashed var(--coral)}.hint{display:none}.pan{overflow-x:auto;margin:14px 0}.pan .arch{margin:0}.ios{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:18px 28px}.ios dl{display:grid;grid-template-columns:4em minmax(0,1fr);gap:4px 10px;margin:4px 0 0;font-size:14px}
.flow{list-style:none;counter-reset:f;display:flex;flex-wrap:wrap;gap:12px 26px;margin:10px 0 26px;padding:0}.flow li{counter-increment:f;position:relative;flex:1 1 190px;border:1.5px solid var(--line);border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.5}.flow.long li{flex-basis:30%}.flow li b{display:block;font-size:14px;color:var(--mute)}.flow li b::before{content:counter(f) ". "}.flow li.me{background:var(--lime);border-color:var(--lime)}.flow li.me b{color:var(--deep)}.flow li.not{border:1.5px dashed var(--coral)}.flow li+li::before{content:"";position:absolute;left:-18px;top:50%;width:8px;height:8px;border:solid var(--mute);border-width:2px 2px 0 0;transform:translateY(-50%) rotate(45deg)}
.grp{margin:0 0 34px}.gh{display:flex;justify-content:space-between;align-items:baseline;gap:16px;margin-bottom:8px}.gh>small{flex:none}.task{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;padding:11px 0;border-bottom:1px solid var(--line)}.task p{margin:0}.task .sub{font-size:14px;margin-top:3px}.task>small{font-weight:600}.task.d{color:var(--mute)}.task.m>small{color:#b5391f}.task.r>small,.task.d>small{color:var(--acc)}
.gap{margin-left:14px}.gap{display:inline-block;font-style:normal;font-size:13px;line-height:1.4;color:#a5331b;border:1px dashed var(--coral);border-radius:6px;padding:0 6px;margin-top:5px}
.links{--gl:22px;margin:0 0 30px;font-size:15px;line-height:1.5}.lh,.g3{display:grid;grid-template-columns:minmax(0,29fr) minmax(0,71fr)}.lh{grid-template-columns:29fr 42.5fr 28.5fr;position:sticky;top:53px;z-index:4;background:#fff;border-bottom:2px solid var(--deep);padding:10px 0;margin-bottom:18px}.lh>div{padding-right:22px}.lh>div+div{padding-left:22px}.lh b{display:block;font-size:17px}.lh span{font-size:14px;color:var(--mute)}.lh .here b{color:var(--deep)}
.g3{padding:16px 0;border-bottom:1px solid var(--line)}.ls,.rs{display:flex;flex-direction:column;justify-content:center;gap:10px}.ls{padding-right:var(--gl)}.ms{display:flex;flex-direction:column;justify-content:center}.mr{position:relative;display:grid;grid-template-columns:42.5fr 28.5fr;align-items:center;padding:6px 0 6px var(--gl)}.mid{padding-right:var(--gl)}.rs{padding-left:var(--gl)}
.c{position:relative;border:1.5px solid #b9c7c0;border-radius:10px;padding:10px 13px;background:#fff}.ls>.c{background:var(--card)}.mid>.c{background:var(--lime);border-color:#9fbf7a}.c small{display:block;font-size:13px}.c small i{font-style:normal;border:1px dashed #7d9087;border-radius:5px;padding:0 5px;margin-left:4px}.c>b,.c>a{display:block;font-weight:600}.c>a{color:var(--ink);text-decoration-color:#9db3a9;text-underline-offset:3px}.c p{margin:5px 0 0}.ls .c p,.rs .c p{font-size:14px;color:var(--mute)}.c.g{border-style:dashed}.c.no,.mid>.c.no{border:1.5px dashed var(--coral);background:#fff;color:#a5331b}.c.no small{color:#a5331b;font-weight:600}.c .bar{margin-top:8px}.c .so{background:#fff;border-radius:8px;padding:7px 10px;font-weight:600}.c .so small{font-weight:400}.big1>b{font-size:17px}
.ls>.c::after,.mid>.c::after{content:"";position:absolute;left:calc(100% + 1.5px);top:calc(50% - 1px);width:var(--gl);border-top:2px solid #006b4d}.ls>.c.g::after{border-top-style:dashed}.ls>.c:not(:only-child)::before,.rs>.c:not(:only-child)::before,.mr:not(:only-child)::after{content:"";position:absolute;top:-7px;bottom:-7px;border-left:2px solid #006b4d}.ls>.c::before{right:calc(-1.5px - var(--gl))}.rs>.c::before{left:calc(-1.5px - var(--gl))}.mr::after{left:-1px;top:0!important;bottom:0!important}.ls>.c:first-child::before,.rs>.c:first-child::before,.mr:first-child::after{top:50%!important}.ls>.c:last-child::before,.rs>.c:last-child::before,.mr:last-child::after{bottom:50%!important}
.mr::before,.rs>.c::after{content:"";position:absolute;top:calc(50% - 6px);width:22px;height:12px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='12'%3E%3Cpath d='M0 6H15' stroke='%23006b4d' stroke-width='2'/%3E%3Cpath d='M13 1L22 6L13 11z' fill='%23006b4d'/%3E%3C/svg%3E")}.mr::before{left:0}.rs>.c::after{left:-23.5px}.rs>.c.tk::after{left:-28px}.rs>.c.tk::before{left:calc(-6px - var(--gl))}.rs>.c.g::after,.rs>.c.no::after{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='12'%3E%3Cpath d='M0 6H15' stroke='%23006b4d' stroke-width='2' stroke-dasharray='4 3'/%3E%3Cpath d='M13 1L22 6L13 11z' fill='%23006b4d'/%3E%3C/svg%3E")}
.pt{display:inline-block;background:#fff;border:1.5px solid var(--acc);border-radius:7px;padding:1px 8px;margin:0 5px 4px 0;font-size:14px;color:var(--ink)}.c.tk{padding:7px 11px;border-left-width:6px}.tk.d{border-color:var(--acc)}.tk.d>a{font-weight:400;color:var(--mute)}.tk.m{border-color:var(--coral)}.tk.r{border-color:#6fae1f;background:#f6fbe9}.c.tl{background:#fff;padding:2px 13px}.tl .task:last-child{border:0}.tl .task{grid-template-columns:minmax(0,1fr) auto}.tl .task>div{grid-column:1/-1;grid-row:2}.tl .task>small{text-align:right}.tl .task{gap:2px 10px}
.down{text-align:center;font-weight:600;margin:-8px 0 20px}.down::after{content:"";display:block;width:10px;height:10px;margin:2px auto 0;border:solid #006b4d;border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}.jump{display:flex;flex-wrap:wrap;gap:8px;margin:-4px 0 10px}.jump a{font-weight:600;font-size:15px;line-height:42px;padding:0 15px;border:1px solid var(--line);border-radius:10px;text-decoration:none}.part .for{display:block;font-size:13px;line-height:1.35;margin-top:5px}
@media(max-width:920px){.lh{display:none}.links{--gl:0px}.g3,.mr{display:block;padding:0}.g3{padding:20px 0}.ls,.mid,.rs{padding:0}.ls::before,.mid::before,.rs::before{content:attr(data-h);display:block;font-size:14px;font-weight:600;color:var(--deep)}.mid::before,.rs::before{padding:6px 0 6px 34px;margin-bottom:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='34'%3E%3Cpath d='M7 0V26' stroke='%23006b4d' stroke-width='2'/%3E%3Cpath d='M1 24L7 34L13 24z' fill='%23006b4d'/%3E%3C/svg%3E") 10px 50% no-repeat}.mid::before{margin-bottom:0}.rs::before{margin-bottom:-10px}.ms>.mr+.mr{margin-top:22px;padding-top:4px;border-top:1px dashed #b9c7c0}.ls>.c::after,.ls>.c::before,.mid>.c::after,.rs>.c::before,.rs>.c::after,.mr::before,.mr::after{display:none!important}}
.stages .nb{font:inherit;color:inherit;white-space:nowrap}.cd{display:inline-block!important;font-size:13px;font-weight:700;line-height:20px;padding:0 7px;border-radius:5px;background:#fff;color:var(--deep);border:1px solid var(--deep);white-space:nowrap;vertical-align:1px}.mid>.c>small .cd,.task>.cd,.prin .cd{background:var(--deep);color:#fff}.c>small{margin-bottom:4px}.pt .cd,.for .cd{font-size:12px;line-height:17px;padding:0 5px;border-color:#9db3a9}.task>.cd{justify-self:start;align-self:start;margin-top:3px}
:target,.hit{background:#fff6cf}
@media(max-width:920px){.pan{margin-inline:-16px;padding-inline:16px}.pan .arch{width:940px;padding:18px}.hint{display:block;font-size:14px;color:var(--mute);margin:0}.two{grid-template-columns:minmax(0,1fr)}.two{gap:30px}
.stages{grid-template-columns:minmax(0,1fr);gap:8px}.stages li+li::before{display:none}.stages small{grid-column:2;margin-top:0}.stages a{display:grid;grid-template-columns:6.5em minmax(0,1fr);align-items:baseline;padding:10px 14px}.stages .bar{grid-column:1/-1}
.flow{flex-direction:column;gap:20px}.flow li{flex:none}.flow li+li::before{left:22px;top:-15px;transform:rotate(135deg)}
.task{grid-template-columns:auto minmax(0,1fr)}.task>small{grid-column:2}
.stack thead{display:none}.stack tr{display:block;padding:12px 0;border-bottom:1px solid var(--line)}.stack td{display:block;border:0;padding:3px 0}.stack td:first-child{font-weight:600}.stack td:not(:first-child)::before{content:attr(data-l);display:block;font-size:13px;color:var(--mute);margin-top:4px}.stack td:empty{display:none}
.sec>summary{padding:14px 16px}.body{padding:0 16px 14px}.prin{padding:20px}}`;
const js = `{const wire=()=>document.querySelectorAll('.arch').forEach(A=>{const R=A.getBoundingClientRect(),S=A.querySelector('svg');if(!R.width||getComputedStyle(S).display==='none')return;
const box=id=>{const el=A.querySelector('[data-id="'+id+'"]'),r=el.getBoundingClientRect(),c=el.closest('.col');return{x:r.left-R.left,y:r.top-R.top,w:r.width,h:r.height,cx:r.left-R.left+r.width/2,cy:r.top-R.top+r.height/2,c,i:c?[...c.children].indexOf(el):-1}},E=JSON.parse(A.dataset.e),L=E.map(e=>({e,a:box(e.a),b:box(e.b)})),ends={};
// pick the side each line leaves and enters by, then spread the lines that share a side
L.forEach(l=>{const{a,b}=l;if(a.c&&a.c===b.c)[l.p,l.q]=b.i===a.i+1?['b','t']:b.i===a.i-1?['t','b']:['r','r'];else if(a.y+a.h+30<b.y&&!(a.c&&b.c))[l.p,l.q]=a.c&&a.i<a.c.children.length-1?['r','t']:!b.c||b.i===1||!a.c?['b','t']:['b','l'];else if(b.y+b.h+30<a.y&&!(a.c&&b.c))[l.p,l.q]=['t','b'];else[l.p,l.q]=a.cx<b.cx?['r','l']:['l','r'];for(const[id,s,o]of[[l.e.a,l.p,b],[l.e.b,l.q,a]])(ends[id+s]=ends[id+s]||[]).push({l,o,s})});
for(const k in ends){const v=ends[k],s=k.slice(-1),h=s==='t'||s==='b';v.sort((m,n)=>h?m.o.cx-n.o.cx:m.o.cy-n.o.cy).forEach((m,i)=>{const own=m.o===m.l.a?m.l.b:m.l.a,f=s==='t'&&own.c&&own.i===1?.45+.5*(i+1)/(v.length+1):(i+1)/(v.length+1),pt=h?[own.x+own.w*f,s==='t'?own.y:own.y+own.h]:[s==='l'?own.x:own.x+own.w,own.y+own.h*f];m.l[m.o===m.l.a?'Q':'P']=pt})}
const D={t:[0,-1],b:[0,1],l:[-1,0],r:[1,0]};S.innerHTML='<defs><marker id="ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0L8 4L0 8z" style="fill:#4f5f59;stroke:none"/></marker></defs>'+L.map(({e,p,q,P,Q})=>{const k=Math.max(26,Math.min(110,Math.hypot(P[0]-Q[0],P[1]-Q[1])*.42)),c=[P[0]+D[p][0]*k,P[1]+D[p][1]*k],d=[Q[0]+D[q][0]*k,Q[1]+D[q][1]*k];const g=!box(e.a).c&&q==='t'&&box(e.b).c,y=g&&g.getBoundingClientRect().top-R.top,w=g?P+'C'+P[0]+' '+(y-4)+' '+Q[0]+' '+(P[1]+4)+' '+Q[0]+' '+y+'L'+Q:P+'C'+c+' '+d+' '+Q;return '<path data-a="'+e.a+'" data-b="'+e.b+'" class="'+(e.dot?'dot':'')+'" marker-end="url(#ar)"'+(e.two?' marker-start="url(#ar)"':'')+' d="M'+w+'"/>'}).join('');
[...S.querySelectorAll('path[data-a]')].forEach((h,i)=>{const t=L[i].e.t;if(!t)return;const m=h.getPointAtLength(h.getTotalLength()*(L[i].b.c&&!L[i].a.c?.38:L[i].a.c&&L[i].b.c&&Math.abs(L[i].a.cx-L[i].b.cx)>L[i].a.w*1.9?.12:.5)),x=document.createElementNS(S.namespaceURI,'text');x.textContent=t;x.dataset.a=L[i].e.a;x.dataset.b=L[i].e.b;x.setAttribute('x',m.x);x.setAttribute('y',m.y+4);S.append(x);const q=x.getBBox(),z=document.createElementNS(S.namespaceURI,'rect');for(const[k,v]of Object.entries({x:q.x-3,y:q.y,width:q.width+6,height:q.height,rx:3,fill:'#fff'}))z.setAttribute(k,v);z.dataset.a=x.dataset.a;z.dataset.b=x.dataset.b;S.insertBefore(z,x)});
A.querySelectorAll('.part').forEach(n=>{n.onmouseenter=n.onclick=()=>S.querySelectorAll('[data-a]').forEach(h=>{const on=h.dataset.a===n.dataset.id||h.dataset.b===n.dataset.id;h.classList.toggle('off',!on);h.classList.toggle('hot',on)});n.onmouseleave=()=>S.querySelectorAll('[data-a]').forEach(h=>h.classList.remove('off','hot'))})});
addEventListener('resize',wire);document.fonts.ready.then(wire);const tabs=[...document.querySelectorAll('[role=tab]')],pans=[...document.querySelectorAll('[role=tabpanel]')];
const show=k=>{tabs.forEach(t=>{const on=t.dataset.k===k;t.setAttribute('aria-selected',on);if(on&&k==='design')requestAnimationFrame(wire);t.tabIndex=on?0:-1;if(on)t.scrollIntoView({block:'nearest',inline:'center'})});pans.forEach(p=>p.hidden=p.id!=='p-'+k);const w=document.getElementById('why1');if(w)w.hidden=k!=='now'};
const go=()=>{const h=location.hash.slice(1),el=h&&document.getElementById(h);document.querySelectorAll('.hit').forEach(e=>e.classList.remove('hit'));if(el&&el.closest('[role=tabpanel]')){show(el.closest('[role=tabpanel]').id.slice(2));for(let e=el;e;e=e.parentElement)if(e.tagName==='DETAILS')e.open=true;el.classList.add('hit');el.scrollIntoView({block:el.offsetHeight>innerHeight*.7?'start':'center'})}else{show(tabs.some(t=>t.dataset.k===h)?h:'now');scrollTo(0,0)}};
tabs.forEach((t,i)=>{t.onclick=()=>{location.hash===('#'+t.dataset.k)?go():location.hash=t.dataset.k};t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=tabs[(i+d+tabs.length)%tabs.length];n.focus();n.click()}}});
document.querySelectorAll('.all').forEach(b=>b.onclick=()=>{const l=[...b.parentElement.querySelectorAll('.sec')],o=l.some(d=>!d.open);l.forEach(d=>d.open=o);b.textContent=o?'${T('모두 접기', 'Close all')}':'${T('모두 펼치기', 'Open all')}'});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash){e.preventDefault();go()}});
addEventListener('hashchange',go);go()}`;
const html = `<!DOCTYPE html>
<html lang="${T('ko', 'en')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} ${T('한눈에', 'at a glance')}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Noto+Sans+KR:wght@400;600;700&display=swap"><style>${css}</style></head><body>
<header><h1>${esc(title)}</h1>${tasks.length ? `<strong>${esc(T(`할 일 ${tasks.length}개 중 ${doneN}개가 끝났습니다. 바로 할 수 있는 일이 ${tasks.filter(t => t.ready).length}개, ${josa(user)} 기다리는 일이 ${forUser ? forUser.sub.length : tasks.filter(t => t.mine).length}개입니다.`, `${doneN} of ${tasks.length} tasks are done. ${tasks.filter(t => t.ready).length} can start now, ${forUser ? forUser.sub.length : tasks.filter(t => t.mine).length} wait for ${user}.`))}</strong>` : ''}${why ? `<p id="why1">${inline(why)}</p>` : ''}<small>${date ? T(`${date} 기준. `, `As of ${date}. `) : ''}${T('문서에서 자동으로 만든 화면', 'Made from the project documents')}</small></header>
<nav><div role="tablist">${tabs.map(([k, t]) => `<button role="tab" id="t-${k}" data-k="${k}" aria-controls="p-${k}">${t}</button>`).join('')}</div></nav>
<main>${tabs.map(([k, , b]) => `<div role="tabpanel" id="p-${k}" aria-labelledby="t-${k}"${k === 'now' ? '' : ' hidden'}>${k === 'now' ? '' : `<button class="all" type="button">${T('모두 펼치기', 'Open all')}</button>`}${b}</div>`).join('\n')}</main>
<script>${js}</script></body></html>
`;
fs.writeFileSync(out, html);
if (problems.length) console.log(`${T('고칠 것', 'To put right')}:\n  ${problems.join('\n  ')}`);
console.log(`${out}: ${tabs.length} tabs, ${tasks.length} tasks (${doneN} done), ${items.length} items, ${tasks.filter(t => t.mine).length} for ${user}`);
