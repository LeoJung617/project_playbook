#!/usr/bin/env node
// Turns a project's documents (md) into one page with tabs, for people to read.
// The md files stay the original; never edit the page by hand.
// node view.js <documents folder> --principle <instruction file> --user <name> --out <file.html>
'use strict';
const fs = require('fs'), path = require('path');
const arg = process.argv.slice(2), opt = {};
let dir;
for (let i = 0; i < arg.length; i++) arg[i].startsWith('--') ? (opt[arg[i].slice(2)] = arg[++i]) : (dir = arg[i]);
if (!dir) { console.error('usage: node view.js <documents folder> [--principle file] [--user name] [--out file.html]'); process.exit(2); }
const user = opt.user || '사용자', out = opt.out || 'project-view.html';
const DOCS = [['PLAN', '왜, 무엇을', 'why'], ['STUDY', '스터디', 'study'], ['DESIGN', '디자인', 'design'], ['PROGRESS', '할 일', 'work'], ['OPERATE', '운영', 'operate']];
const read = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8').replace(/\r/g, '') : '';
const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const plain = s => s.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*`]/g, '').trim();
const ID = /\b[A-Z]{1,3}-\d{1,3}\b/g;
const cells = l => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|'));

// ---- reading
function parse(name) {
  let t = read(path.join(dir, name + '.md')).replace(/^---\n[\s\S]*?\n---\n/, '');
  if (!t) return null;
  const secs = [], lead = []; let cur = null, fence = false;
  for (const l of t.split('\n')) {
    if (/^\s*```/.test(l)) fence = !fence;
    const h = !fence && l.match(/^## (.+)/);
    if (h) { cur = { title: h[1].replace(/^\d+(-\d+)?\.\s*/, ''), no: +(h[1].match(/^(\d+)\./) || [])[1] || 0, lines: [] }; secs.push(cur); }
    else if (!fence && /^# /.test(l)) lead.title = l.slice(2);
    else (cur ? cur.lines : lead).push(l);
  }
  if (lead.some(l => l.trim() && !/^>/.test(l))) secs.unshift({ title: '먼저 볼 것', no: 0, lines: lead.filter(l => !/^>/.test(l)) });
  return { name, lead, secs: secs.filter(s => s.title !== 'Changes' && s.lines.join('').trim()) };
}
const docs = Object.fromEntries(DOCS.map(([n]) => [n, parse(n)]));
if (!docs.PROGRESS && !docs.PLAN) { console.error('no PLAN.md or PROGRESS.md in ' + dir); process.exit(1); }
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
const home = new Map(); // id -> tab that holds its row
for (const [n, , tab] of DOCS) for (const s of docs[n]?.secs || []) for (const t of tables(s.lines)) for (const r of t.rows) {
  const id = plain(r[0]).match(/^[A-Z]{1,3}-\d+/)?.[0]; if (id && !home.has(id)) home.set(id, { tab, name: plain(r[1] || '') });
}

// A drawing is mermaid text (GitHub draws it too), kept simple: parts first declared before the first subgraph stand on top,
// each subgraph is a column, parts after the last one stand below. :::me is where the user is, :::todo is not there yet.
function picture(src) {
  const N = new Map(), E = [], groups = [], top = [], low = []; let g = null;
  for (const l of src.split('\n')) {
    let m;
    if (m = l.match(/^\s*subgraph\s+\w+(?:\s*\["?([^"\]]+)"?\])?/)) groups.push(g = { t: m[1] || '', ids: [] });
    else if (/^\s*end\s*$/.test(l)) g = null;
    else if (m = l.match(/^\s*(\w+)[\[({]+"?([^"\])}]+)"?[\])}]+\s*(?::::(\w+))?\s*$/)) { const [n, ...d] = m[2].split(/<br\s*\/?>/); N.set(m[1], { n, d: d.join(' '), c: m[3] || '', in: [], out: [] }); (g ? g.ids : groups.length ? low : top).push(m[1]); }
    else if (m = l.match(/^\s*(\w+)\s*(<?)(-->|-\.->|---)\s*(?:\|([^|]*)\|)?\s*(\w+)\s*$/)) E.push({ a: m[1], b: m[5], t: m[4] || '', two: !!m[2], dot: m[3] === '-.->' });
  }
  for (const e of E) { if (!N.has(e.a) || !N.has(e.b)) throw Error(`drawing: unknown part in ${e.a} -> ${e.b}`); const w = e.t ? `: ${e.t}` : ''; N.get(e.a).out.push(N.get(e.b).n + w); N.get(e.b).in.push(N.get(e.a).n + w); if (e.two) { N.get(e.b).out.push(N.get(e.a).n + w); N.get(e.a).in.push(N.get(e.b).n + w); } }
  const colOf = id => groups.findIndex(g => g.ids.includes(id)), near = id => Math.max(0, colOf(E.filter(e => e.a === id || e.b === id).map(e => e.a === id ? e.b : e.a).find(x => colOf(x) > -1)));
  const io = (h, l) => l.length ? `<dt>${h}</dt><dd>${l.map(esc).join('<br>')}</dd>` : '';
  const card = (id, st = '') => { const p = N.get(id); return `<div class="part ${p.c}" data-id="${id}"${st}><b>${esc(p.n)}</b><span>${esc(p.d)}</span>${p.c === 'todo' ? '<em>아직 없음</em>' : ''}</div>`; };
  return `<p class="hint">그림은 옆으로 밀어서 봅니다.</p><div class="pan"><div class="arch" style="--n:${groups.length}" data-e="${esc(JSON.stringify(E))}"><svg aria-hidden="true"></svg><div class="row">${top.map(id => card(id)).join('')}</div><div class="cols">${groups.map(g => `<div class="col"><h3>${esc(g.t)}</h3>${g.ids.map(id => card(id)).join('')}</div>`).join('')}</div><div class="cols low">${low.map(id => card(id, ` style="grid-column:${near(id) + 1}"`)).join('')}</div></div></div>${fold('부분마다 받는 것과 주는 것', `<div class="ios">${[...N.values()].map(p => `<div><b>${esc(p.n)}</b><dl>${io('받는 것', p.in)}${io('주는 것', p.out)}</dl></div>`).join('')}</div>`, 0)}`;
}

// ---- md to html
function inline(s) {
  const keep = [], hold = h => `\u0001${keep.push(h) - 1}\u0001`;
  s = s.replace(/`([^`]+)`/g, (_, c) => hold(/^\(.*\)$/.test(c) ? `<span class="mark">${esc(c.slice(1, -1))}</span>` : `<code>${esc(c)}</code>`));
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => {
    const d = DOCS.find(([n]) => u.split('#')[0].endsWith(n + '.md') && docs[n]);
    return hold(d ? `<a href="#${d[2]}">${esc(d[1])}</a>` : /^https?:/.test(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(plain(t))}</a>` : esc(plain(t)));
  });
  s = esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(ID, id => home.has(id) ? `<a class="id" href="#${id}" title="${esc(home.get(id).name)}">${id}</a>` : id);
  for (let n = 0; n < 3; n++) s = s.replace(/\u0001(\d+)\u0001/g, (_, i) => keep[i]);
  return s;
}
// Fixed cell widths, so that a drawing keeps its shape in any font: Hangul and CJK take two cells, lines and arrows one.
const draw = s => [...s].map(c => /[\u1100-\u11ff\u3000-\u9fff\uac00-\ud7ff\uff00-\uffef]/.test(c) ? `<i>${c}</i>` : c > '\x7f' ? `<u>${c}</u>` : esc(c)).join('');
const WHO = /^\d+\. ([^:*`]{1,14}): (.+)/;
const isUser = s => s.includes(user) || /\(user\)|사용자/.test(s);
const seen = new Set();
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
    else if (m = l.match(/^(#{3,6}) (.+)/)) { endP(); endL(); h += `<h3${rowId(m[2])}>${inline(m[2])}</h3>`; }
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

// ---- tasks, items, what the user has to do
const col = (t, re) => t.head.findIndex(h => re.test(h));
const tasks = [];
const workSec = sec('PROGRESS', 2);
const span = s => s.replace(/([A-Z]+-)(\d+)\s*~\s*(?:[A-Z]+-)?(\d+)/g, (_, p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => p + String(+a + i).padStart(a.length, '0')).join(' '));
for (const t of tables(workSec?.lines)) {
  const need = col(t, /먼저|Needs/i), st = col(t, /상태|State/i), fo = col(t, /^(항목|For)/i);
  for (const r of t.rows) {
    const id = plain(r[0]).match(/^[A-Z]{1,3}-\d+/)?.[0]; if (!id) continue;
    const tail = plain(r[0]).slice(id.length).replace(/[()]/g, '').trim(), state = [tail, st > -1 ? plain(r[st]) : ''].filter(Boolean).join(' · ');
    const done = /^(끝|완료|done)/i.test(state), fors = span(r[fo] || '');
    const need0 = need > -1 ? r[need] : '';
    tasks.push({ id, need: need0, ask: need0.split(/,\s+/).filter(isUser).join(', ') || (tail === user ? `${user}가 직접 하는 일` : tail), end: r[col(t, /끝$|Done when/i)] || '', touch: r[col(t, /건드리|Touches/i)] || '', note: done || st < 0 || /^(기다림|waiting|ready|준비|진행 중|in work)$/i.test(plain(r[st])) ? (done && /\(|새 /.test(r[st] || '') ? r[st] : '') : r[st], name: r[1], state, done, mine: !done && (isUser(tail) || isUser(state) || (need > -1 && isUser(r[need]))), fors: fors.match(ID) || [], rest: t.head.map((h, i) => [h, r[i]]).filter(([, v], i) => i > 1 && v) });
  }
}
const items = tables(sec('PLAN', 4)?.lines).flatMap(t => t.rows.map(r => ({ id: plain(r[0]), name: r[1], what: plain(r[col(t, /What/)] || ''), end: r[col(t, /끝$|Done when/i)] || '', by: col(t, /언제|^By/i) > -1 ? r[col(t, /언제|^By/i)] : '', ts: tasks.filter(x => x.fors.includes(plain(r[0]))) }))).filter(i => /^[A-Z]+-\d+/.test(i.id));
// ready: everything it needs is done. The rest waits, for the user or for something else.
const doneId = id => tasks.find(t => t.id === id)?.done;
for (const t of tasks) { const n = span(t.need), ids = n.match(ID) || []; t.ready = !t.done && !t.mine && (ids.length ? ids.every(doneId) : /^(없음|nothing|-)?$/i.test(plain(n))); }
const now = sec('PROGRESS', 1), lists = [], memo = [];
{ const L = now?.lines || []; for (let i = 0; i < L.length; i++) {
  const m = L[i].match(/^[-*] \*{0,2}([^:*]{2,40})[:：]\*{0,2}\s*$/), sub = [];
  while (m && /^\s+[-*] /.test(L[i + 1] || '')) sub.push(L[++i].replace(/^\s+[-*] /, ''));
  m && sub.length ? lists.push({ h: m[1], sub }) : memo.push(L[i]);
} }

// ---- page
const fold = (title, body, open, n) => `<details class="sec"${open ? ' open' : ''}><summary><h2>${inline(title)}</h2>${n ? `<small>${n}</small>` : ''}</summary><div class="body">${body}</div></details>`;
const count = s => { const t = tables(s.lines).reduce((a, t) => a + t.rows.length, 0), b = s.lines.filter(l => /^([-*]|\d+\.) /.test(l)).length; return t + b > 3 ? `${t + b}줄` : ''; };
const prin = read(opt.principle || ''), why = prin.match(/^Why: (.+)/m)?.[1] || '';
const whats = [...prin.matchAll(/^What \d+: (.+)\n((?:- How .+\n?)*)/gm)].map(m => ({ w: m[1], h: [...m[2].matchAll(/^- How [\d.]+: (.+)/gm)].map(x => x[1]) }));
const title = plain(docs.PROGRESS?.lead.title || docs.PLAN.lead.title || '').split(/[:：]/)[0];
const date = now?.title.match(/\d{4}-\d{2}-\d{2}/)?.[0] || '';
const doneN = tasks.filter(t => t.done).length;

const pill = t => `<a class="pill ${t.done ? 'd' : t.mine ? 'm' : ''}" href="#${t.id}" title="${esc(plain(t.name))}">${t.id}</a>`;
const st = t => t.done ? '끝' : t.mine ? `${user}를 기다림` : t.ready ? '할 수 있음' : '앞일을 기다림';
const taskRow = t => { const id = seen.has(t.id) ? '' : ` id="${t.id}"`; seen.add(t.id); return `<div class="task ${t.done ? 'd' : t.mine ? 'm' : t.ready ? 'r' : ''}"${id}><b>${t.id}</b><div><p>${inline(t.name)}</p>${t.need && !t.done ? `<p class="sub">먼저 있어야 하는 것: ${inline(t.need)}</p>` : ''}${t.end ? `<p class="sub">이러면 끝: ${inline(t.end)}</p>` : ''}${t.touch ? `<p class="sub">고치는 곳: ${inline(t.touch)}</p>` : ''}${t.note ? `<p class="sub">${t.done ? '' : '언제: '}${inline(t.note)}</p>` : ''}</div><small>${esc(st(t))}</small></div>`; };
const bar = ts => `<i class="bar">${[...ts].sort((a, b) => b.done - a.done || b.mine - a.mine).map(t => `<b class="${t.done ? 'd' : t.mine ? 'm' : ''}"></b>`).join('') || '<b></b>'}</i>`;
const key = `<p class="key"><span class="dot d"></span>끝 <span class="dot m"></span>${esc(user)}를 기다림 <span class="dot"></span>남음</p>`;
const nOf = ts => ts.length ? `${ts.length}개 중 ${ts.filter(t => t.done).length}개 끝` : '아직 할 일 없음';
const findSec = docs.STUDY?.secs.find(s => tables(s.lines).some(t => /그래서|What we do/i.test(t.head.at(-1)))), findings = findSec ? tables(findSec.lines)[0].rows.length : 0;

const stages = [['why', '왜, 무엇을', whats.length ? `이유 1, 이룰 것 ${whats.length}, 방법 ${whats.reduce((a, w) => a + w.h.length, 0)}` : '', docs.PLAN], ['study', '스터디', findings ? `알아본 것 ${findings}가지` : '', docs.STUDY], ['design', '디자인', items.length ? `만들 것 ${items.length}가지` : '', docs.DESIGN], ['work', '만들기', nOf(tasks), tasks.length], ['operate', '운영', docs.OPERATE ? `지킬 것 ${[...home.keys()].filter(k => /^O-/.test(k)).length}가지` : '', docs.OPERATE]].filter(x => x[3]);
const line = t => `<li><a href="#${t.id}"><b>${t.id}</b> ${inline(t.name).replace(/<\/?a[^>]*>/g, '')}</a>${t.done || t.ready || !(t.mine ? t.ask : t.need) ? '' : `<small>${t.mine ? '' : '기다리는 것: '}${inline(t.mine ? t.ask : t.need).replace(/<\/?a[^>]*>/g, '')}</small>`}</li>`;
const next = [['바로 할 수 있는 일', tasks.filter(t => t.ready), 'r'], [`${user}를 기다리는 일`, tasks.filter(t => t.mine), 'm'], ['앞일을 기다리는 일', tasks.filter(t => !t.done && !t.mine && !t.ready), '']];
const glance = `<ol class="stages">${stages.map(([k, n, c]) => `<li class="${k === 'work' && doneN < tasks.length ? 'on' : ''}"><a href="#${k}"><b>${n}</b><span>${c}</span>${k === 'work' ? bar(tasks) : ''}</a></li>`).join('')}</ol>
<div class="two"><section><h2>만들 것마다 어디까지 했나</h2><div class="items">${items.map(i => `<a href="#g-${i.id}"><span>${inline(i.name).replace(/<\/?a[^>]*>/g, '')}</span><small>${nOf(i.ts)}</small>${bar(i.ts)}</a>`).join('')}</div>${key}</section>
<section><h2>이제 할 일</h2>${next.filter(n => n[1].length).map(([h, l, c]) => `<h3 class="nx"><span class="dot ${c}"></span>${esc(h)} ${l.length}개</h3><ul class="next">${l.map(line).join('')}</ul>`).join('') || '<p>남은 일이 없습니다.</p>'}</section></div>
${lists.length ? `<div class="two able">${lists.map(l => `<section><h2>${inline(l.h)}</h2><ul>${l.sub.map(x => `<li>${inline(x)}</li>`).join('')}</ul></section>`).join('')}</div>` : ''}`;

const secsOf = (n, skip = [], open = s => false) => docs[n].secs.filter(s => !skip.includes(s)).map(s => fold(s.title, md(s.lines), open(s), count(s))).join('');
const pan = {
  why: () => {
    const s1 = sec('PLAN', 1), ws = (s1?.lines || []).map(l => l.match(/^\d+\.\s+(.+?\?)\s+(.+)/)).filter(Boolean);
    const rest = s1 && ws.length ? { ...s1, title: s1.title, lines: s1.lines.filter(l => !/^\d+\.\s+.+?\?\s/.test(l)) } : s1;
    const made = items.length ? `<h2 class="big">그래서 만드는 것과 할 일</h2><div class="made">${items.map(i => `<div><span><b>${i.id}</b> ${inline(i.name)}${i.what ? `<small>이룰 것 ${esc(i.what)}</small>` : ''}</span><span>${i.ts.map(pill).join(' ') || '<small>아직 할 일 없음</small>'}</span></div>`).join('')}</div>${key}` : '';
    return (ws.length ? `<h2 class="big">왜를 거듭 물어 찾은 이유</h2><ol class="whys">${ws.map(w => `<li><b>${inline(w[1])}</b><span>${inline(w[2])}</span></li>`).join('')}</ol>` : '') +
      (whats.length ? `<section class="prin"><small>그래서 진짜 이유(Why)</small><p class="whytext">${inline(why)}</p><div class="three">${whats.map((w, i) => `<div><small>이룰 것 ${i + 1}(What)</small><h3>${inline(w.w)}</h3><ol>${w.h.map((h, j) => `<li><small>${i + 1}.${j + 1}</small>${inline(h)}</li>`).join('')}</ol></div>`).join('')}</div></section>` : '') + made +
      '<h2 class="big">자세한 내용</h2>' + docs.PLAN.secs.map(s => s === s1 ? rest : s).map(s => fold(s.title, md(s.lines), 0, count(s))).join('');
  },
  study: () => {
    const s1 = findSec, t = s1 && tables(s1.lines)[0];
    return (t ? `<div class="find">${t.rows.map(r => `<div>${r.map((c, i) => `<p><small>${inline(t.head[i])}</small>${inline(c)}</p>`).join('')}</div>`).join('')}</div><h2 class="big">자세한 내용</h2>` : '') + secsOf('STUDY', t ? [s1] : []);
  },
  design: () => { const pics = docs.DESIGN.secs.filter(s => s.lines.some(l => /^```mermaid/.test(l) || WHO.test(l))); return pics.map(s => `<section class="pic"><h2 class="big">${inline(s.title)}</h2>${md(s.lines)}</section>`).join('') + '<h2 class="big">자세한 내용</h2>' + secsOf('DESIGN', pics); },
  work: () => {
    let rest = ''; if (workSec) { const cut = new Set(); for (const t of tables(workSec.lines)) if (t.rows.some(r => tasks.some(x => plain(r[0]).startsWith(x.id)))) for (let i = t.from; i < t.to; i++) cut.add(i); rest = md(workSec.lines.filter((_, i) => !cut.has(i))); }
    const own = new Set(items.flatMap(i => i.ts)), left = tasks.filter(t => !own.has(t));
    return items.map(i => `<section class="grp" id="g-${i.id}"><div class="gh"><h2><small>${i.id}</small> ${inline(i.name)}</h2><small>${nOf(i.ts)}</small></div>${bar(i.ts)}${i.end ? `<p class="sub">다 됐다고 보는 때: ${inline(i.end)}</p>` : ''}${i.ts.map(taskRow).join('')}</section>`).join('') +
      (left.length ? `<section class="grp"><div class="gh"><h2>그 밖의 일</h2></div>${left.map(taskRow).join('')}</section>` : '') + '<h2 class="big">기록</h2>' + (rest ? fold('일의 차례', rest) : '') + (memo.join('').trim() ? fold('지금 상태 메모', md(memo)) : '') + secsOf('PROGRESS', [workSec, now]);
  },
};
const intro = n => md(docs[n].lead.filter(l => /^>/.test(l)));
const tabs = [['now', '한눈에', glance], ...DOCS.filter(([n]) => docs[n]).map(([n, t, k]) => [k, t, intro(n) + (pan[k] ? pan[k]() : secsOf(n, [], s => s === docs[n].secs[0]))])];

const css = `
:root{color-scheme:light;--deep:#00463c;--lime:#e6f5c8;--coral:#e8553d;--bg:#fff;--ink:#14201c;--mute:#4f5f59;--line:#dde5e1;--card:#f5f8f6;--acc:#00704f}
*{box-sizing:border-box;min-width:0}html{scroll-padding-top:76px}[hidden]{display:none!important}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.65 Inter,"Noto Sans KR",system-ui,sans-serif;word-break:keep-all;overflow-wrap:anywhere;overflow-x:clip}
h1,h2,h3{line-height:1.25;margin:0;text-wrap:pretty}h2{font-size:21px}h3{font-size:17px;margin:24px 0 8px}a{color:var(--acc)}
header,nav>div,main{padding-inline:max(16px,calc(50vw - 560px))}
header{background:var(--deep);color:#fff;padding-block:30px 26px}h1{font-size:clamp(30px,5vw,44px)}
header strong{display:block;font-size:20px;line-height:1.45;margin-top:12px}header p{margin:10px 0 0;max-width:72ch;color:var(--lime)}header small{display:block;margin-top:14px;font-size:14px;color:#cfe3d9}
nav{position:sticky;top:0;z-index:2;background:#fff;border-bottom:1px solid var(--line)}nav>div{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none}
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
.prin{background:var(--lime);border-radius:16px;padding:24px;margin:0 0 20px}.prin small{color:#2c5a4e}.whytext{font-size:20px;line-height:1.55;font-weight:600;margin:2px 0 0;max-width:62ch}.three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;margin-top:20px;padding-top:18px;border-top:1px solid #00463c33}.three h3{margin:2px 0 10px}.three ol{list-style:none;margin:0;padding:0;font-size:15px}.three li small{flex:none}.three li{margin:9px 0;display:flex;gap:10px}
.big{margin:38px 0 14px;font-size:22px}.all+.big,.note+.big,.note+.pic>.big{margin-top:0}.sub{margin:3px 0 0}
.stages{list-style:none;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:22px;margin:0 0 38px;padding:0}.stages li{position:relative}.stages li+li::before{content:"";position:absolute;left:-16px;top:50%;width:8px;height:8px;border:solid var(--mute);border-width:2px 2px 0 0;transform:translateY(-50%) rotate(45deg)}.stages a{display:block;height:100%;padding:14px 16px;border-radius:12px;background:var(--card);color:inherit;text-decoration:none}.stages a:hover b{text-decoration:underline}.stages b{display:block;font-size:17px}.stages span{font-size:14px;color:var(--mute)}.stages .on a{background:var(--lime)}.stages .bar{margin-top:8px;gap:2px}.stages .bar b{border-radius:1px}
.nx{display:flex;align-items:center;gap:8px;margin:18px 0 2px;font-size:16px}section>h2+.nx{margin-top:12px}.next{list-style:none;margin:0;padding:0}.next li{padding:8px 0 8px 18px;border-bottom:1px solid var(--line);line-height:1.5}.next a{color:inherit;text-decoration:none}.next a:hover{text-decoration:underline}.next b,.made b,.task>b{color:var(--acc);font-size:14px;white-space:nowrap}.next small{display:block}
.able ul{margin:10px 0 0;padding-left:20px}.able li{margin:8px 0}
.whys{list-style:none;margin:0 0 20px;padding:0}.whys li{position:relative;padding:0 0 22px 28px;max-width:84ch}.whys li::before{content:"";position:absolute;left:4px;top:8px;width:10px;height:10px;border-radius:50%;background:var(--acc)}.whys li::after{content:"";position:absolute;left:8px;top:22px;bottom:-4px;width:2px;background:var(--line)}.whys b,.whys span{display:block}
.made>div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;padding:11px 0;border-bottom:1px solid var(--line)}.made small{margin-left:8px}.pill{display:inline-block;font-size:14px;font-weight:600;line-height:28px;padding:0 9px;border-radius:7px;background:#e3eae7;color:var(--ink);text-decoration:none;margin:0 2px 4px 0}.pill.d{background:var(--acc);color:#fff}.pill.m{background:#fbd9d1;color:#7a2413}
.find>div{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,5fr) minmax(0,4fr);gap:30px;padding:18px 0;border-bottom:1px solid var(--line)}.find p{margin:0;position:relative}.find p:first-child{font-weight:600;font-size:17px}.find p:last-child{background:var(--lime);border-radius:10px;padding:10px 14px;align-self:start}.find small{display:block;font-weight:400}
.pic>p{max-width:78ch}.arch{position:relative;border:1px solid var(--line);border-radius:14px;padding:22px 24px;margin:14px 0}.arch svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}.arch path{fill:none;stroke:#6d7f78;stroke-width:1.5}.arch path.dot{stroke-dasharray:5 4;stroke:var(--coral);background:none}.arch text{font-size:13px;fill:var(--ink);text-anchor:middle;}.arch .off{opacity:.12}.arch path.hot{stroke:var(--acc);stroke-width:2.5}
.row{display:flex;justify-content:space-around;gap:24px;margin-bottom:84px}.row .part{flex:0 1 220px}.cols{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));column-gap:78px}.cols.low{margin-top:64px}.col{position:relative;display:flex;flex-direction:column;justify-content:space-evenly;gap:52px;background:var(--card);border-radius:12px;padding:44px 12px 18px}.col h3{position:absolute;top:12px;left:14px;margin:0;font-size:14px;color:var(--mute)}
.part{position:relative;z-index:2;background:#fff;border:1.5px solid var(--acc);border-radius:10px;padding:10px 12px;line-height:1.4;cursor:pointer}.part b{display:block}.part span{display:block;font-size:14px;color:var(--mute)}.part em{font-style:normal;font-size:13px;color:#b5391f}.part.me{background:var(--lime);border-color:var(--deep)}.part.todo{border:1.5px dashed var(--coral)}.hint{display:none}.pan{overflow-x:auto;margin:14px 0}.pan .arch{margin:0}.ios{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:18px 28px}.ios dl{display:grid;grid-template-columns:4em minmax(0,1fr);gap:4px 10px;margin:4px 0 0;font-size:14px}
.flow{list-style:none;counter-reset:f;display:flex;flex-wrap:wrap;gap:12px 26px;margin:10px 0 26px;padding:0}.flow li{counter-increment:f;position:relative;flex:1 1 190px;border:1.5px solid var(--line);border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.5}.flow.long li{flex-basis:30%}.flow li b{display:block;font-size:14px;color:var(--mute)}.flow li b::before{content:counter(f) ". "}.flow li.me{background:var(--lime);border-color:var(--lime)}.flow li.me b{color:var(--deep)}.flow li.not{border:1.5px dashed var(--coral)}.flow li+li::before{content:"";position:absolute;left:-18px;top:50%;width:8px;height:8px;border:solid var(--mute);border-width:2px 2px 0 0;transform:translateY(-50%) rotate(45deg)}
.grp{margin:0 0 34px}.gh{display:flex;justify-content:space-between;align-items:baseline;gap:16px;margin-bottom:8px}.gh>small{flex:none}.task{display:grid;grid-template-columns:3.8em minmax(0,1fr) auto;gap:10px;padding:11px 0;border-bottom:1px solid var(--line)}.task p{margin:0}.task .sub{font-size:14px;margin-top:3px}.task>small{font-weight:600}.task.d{color:var(--mute)}.task.m>small{color:#b5391f}.task.r>small,.task.d>small{color:var(--acc)}
:target,.hit{background:#fff6cf}
@media(max-width:920px){.pan{margin-inline:-16px;padding-inline:16px}.pan .arch{width:940px;padding:18px}.hint{display:block;font-size:14px;color:var(--mute);margin:0}.two,.three,.find>div,.made>div{grid-template-columns:minmax(0,1fr)}.two{gap:30px}.find>div,.made>div{gap:8px}
.stages{grid-template-columns:minmax(0,1fr);gap:8px}.stages li+li::before{display:none}.stages a{display:grid;grid-template-columns:6.5em minmax(0,1fr);align-items:baseline;padding:10px 14px}.stages .bar{grid-column:1/-1}
.flow{flex-direction:column;gap:20px}.flow li{flex:none}.flow li+li::before{left:22px;top:-15px;transform:rotate(135deg)}
.task{grid-template-columns:3.6em minmax(0,1fr)}.task>small{grid-column:2}
.stack thead{display:none}.stack tr{display:block;padding:12px 0;border-bottom:1px solid var(--line)}.stack td{display:block;border:0;padding:3px 0}.stack td:first-child{font-weight:600}.stack td:not(:first-child)::before{content:attr(data-l);display:block;font-size:13px;color:var(--mute);margin-top:4px}.stack td:empty{display:none}
.sec>summary{padding:14px 16px}.body{padding:0 16px 14px}.prin{padding:20px}}`;
const js = `{const wire=()=>document.querySelectorAll('.arch').forEach(A=>{const R=A.getBoundingClientRect(),S=A.querySelector('svg');if(!R.width||getComputedStyle(S).display==='none')return;
const box=id=>{const el=A.querySelector('[data-id="'+id+'"]'),r=el.getBoundingClientRect(),c=el.closest('.col');return{x:r.left-R.left,y:r.top-R.top,w:r.width,h:r.height,cx:r.left-R.left+r.width/2,cy:r.top-R.top+r.height/2,c,i:c?[...c.children].indexOf(el):-1}},E=JSON.parse(A.dataset.e),L=E.map(e=>({e,a:box(e.a),b:box(e.b)})),ends={};
// pick the side each line leaves and enters by, then spread the lines that share a side
L.forEach(l=>{const{a,b}=l;if(a.c&&a.c===b.c)[l.p,l.q]=b.i===a.i+1?['b','t']:b.i===a.i-1?['t','b']:['r','r'];else if(a.y+a.h+30<b.y&&!(a.c&&b.c))[l.p,l.q]=a.c&&a.i<a.c.children.length-1?['r','t']:!b.c||b.i===1||!a.c?['b','t']:['b','l'];else if(b.y+b.h+30<a.y&&!(a.c&&b.c))[l.p,l.q]=['t','b'];else[l.p,l.q]=a.cx<b.cx?['r','l']:['l','r'];for(const[id,s,o]of[[l.e.a,l.p,b],[l.e.b,l.q,a]])(ends[id+s]=ends[id+s]||[]).push({l,o,s})});
for(const k in ends){const v=ends[k],s=k.slice(-1),h=s==='t'||s==='b';v.sort((m,n)=>h?m.o.cx-n.o.cx:m.o.cy-n.o.cy).forEach((m,i)=>{const own=m.o===m.l.a?m.l.b:m.l.a,f=s==='t'&&own.c&&own.i===1?.45+.5*(i+1)/(v.length+1):(i+1)/(v.length+1),pt=h?[own.x+own.w*f,s==='t'?own.y:own.y+own.h]:[s==='l'?own.x:own.x+own.w,own.y+own.h*f];m.l[m.o===m.l.a?'Q':'P']=pt})}
const D={t:[0,-1],b:[0,1],l:[-1,0],r:[1,0]};S.innerHTML='<defs><marker id="ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0L8 4L0 8z" style="fill:#4f5f59;stroke:none"/></marker></defs>'+L.map(({e,p,q,P,Q})=>{const k=Math.max(26,Math.min(110,Math.hypot(P[0]-Q[0],P[1]-Q[1])*.42)),c=[P[0]+D[p][0]*k,P[1]+D[p][1]*k],d=[Q[0]+D[q][0]*k,Q[1]+D[q][1]*k];const g=!box(e.a).c&&q==='t'&&box(e.b).c,y=g&&g.getBoundingClientRect().top-R.top,w=g?P+'C'+P[0]+' '+(y-4)+' '+Q[0]+' '+(P[1]+4)+' '+Q[0]+' '+y+'L'+Q:P+'C'+c+' '+d+' '+Q;return '<path data-a="'+e.a+'" data-b="'+e.b+'" class="'+(e.dot?'dot':'')+'" marker-end="url(#ar)"'+(e.two?' marker-start="url(#ar)"':'')+' d="M'+w+'"/>'}).join('');
[...S.querySelectorAll('path[data-a]')].forEach((h,i)=>{const t=L[i].e.t;if(!t)return;const m=h.getPointAtLength(h.getTotalLength()*(L[i].b.c&&!L[i].a.c?.38:.5)),x=document.createElementNS(S.namespaceURI,'text');x.textContent=t;x.dataset.a=L[i].e.a;x.dataset.b=L[i].e.b;x.setAttribute('x',m.x);x.setAttribute('y',m.y+4);S.append(x);const q=x.getBBox(),z=document.createElementNS(S.namespaceURI,'rect');for(const[k,v]of Object.entries({x:q.x-3,y:q.y,width:q.width+6,height:q.height,rx:3,fill:'#fff'}))z.setAttribute(k,v);z.dataset.a=x.dataset.a;z.dataset.b=x.dataset.b;S.insertBefore(z,x)});
A.querySelectorAll('.part').forEach(n=>{n.onmouseenter=n.onclick=()=>S.querySelectorAll('[data-a]').forEach(h=>{const on=h.dataset.a===n.dataset.id||h.dataset.b===n.dataset.id;h.classList.toggle('off',!on);h.classList.toggle('hot',on)});n.onmouseleave=()=>S.querySelectorAll('[data-a]').forEach(h=>h.classList.remove('off','hot'))})});
addEventListener('resize',wire);document.fonts.ready.then(wire);const tabs=[...document.querySelectorAll('[role=tab]')],pans=[...document.querySelectorAll('[role=tabpanel]')];
const show=k=>{tabs.forEach(t=>{const on=t.dataset.k===k;t.setAttribute('aria-selected',on);if(on&&k==='design')requestAnimationFrame(wire);t.tabIndex=on?0:-1;if(on)t.scrollIntoView({block:'nearest',inline:'center'})});pans.forEach(p=>p.hidden=p.id!=='p-'+k);const w=document.getElementById('why1');if(w)w.hidden=k!=='now'};
const go=()=>{const h=location.hash.slice(1),el=h&&document.getElementById(h);document.querySelectorAll('.hit').forEach(e=>e.classList.remove('hit'));if(el&&el.closest('[role=tabpanel]')){show(el.closest('[role=tabpanel]').id.slice(2));for(let e=el;e;e=e.parentElement)if(e.tagName==='DETAILS')e.open=true;el.classList.add('hit');el.scrollIntoView({block:el.offsetHeight>innerHeight*.7?'start':'center'})}else{show(tabs.some(t=>t.dataset.k===h)?h:'now');scrollTo(0,0)}};
tabs.forEach((t,i)=>{t.onclick=()=>{location.hash===('#'+t.dataset.k)?go():location.hash=t.dataset.k};t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=tabs[(i+d+tabs.length)%tabs.length];n.focus();n.click()}}});
document.querySelectorAll('.all').forEach(b=>b.onclick=()=>{const l=[...b.parentElement.querySelectorAll('.sec')],o=l.some(d=>!d.open);l.forEach(d=>d.open=o);b.textContent=o?'모두 접기':'모두 펼치기'});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash){e.preventDefault();go()}});
addEventListener('hashchange',go);go()}`;
const html = `<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} 한눈에</title>
<meta name="claude:search" content="프로젝트 문서를 탭으로 나눠 한 화면에서 보는 페이지. 할 일, 진행 상황, 이유와 원칙, 알아낸 것, 설계, 운영을 읽는다. 초록색 머리와 탭이 있는 프로젝트 현황판.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Noto+Sans+KR:wght@400;600;700&display=swap"><style>${css}</style></head><body>
<header><h1>${esc(title)}</h1>${tasks.length ? `<strong>할 일 ${tasks.length}개 중 ${doneN}개가 끝났습니다. 바로 할 수 있는 일이 ${next[0][1].length}개, ${esc(user)}를 기다리는 일이 ${next[1][1].length}개입니다.</strong>` : ''}${why ? `<p id="why1">${inline(why)}</p>` : ''}<small>${date ? date + ' 기준. ' : ''}문서에서 자동으로 만든 화면</small></header>
<nav><div role="tablist">${tabs.map(([k, t]) => `<button role="tab" id="t-${k}" data-k="${k}" aria-controls="p-${k}">${t}</button>`).join('')}</div></nav>
<main>${tabs.map(([k, , b]) => `<div role="tabpanel" id="p-${k}" aria-labelledby="t-${k}"${k === 'now' ? '' : ' hidden'}>${k === 'now' ? '' : '<button class="all" type="button">모두 펼치기</button>'}${b}</div>`).join('\n')}</main>
<script>${js}</script></body></html>
`;
fs.writeFileSync(out, html);
console.log(`${out}: ${tabs.length} tabs, ${tasks.length} tasks (${doneN} done), ${items.length} items, ${tasks.filter(t => t.mine).length} for ${user}`);
