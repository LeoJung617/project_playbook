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

// Links between the stages are columns in the documents: names or numbers with commas, (guess)/(짐작) after one that is only a guess.
const refs = c => (c || '').split(/,\s+/).filter(x => plain(x)).map(x => { const g = /짐작|guess/i.test(x), t = plain(x).replace(/\s*\((짐작|guess)\)/i, ''), m = t.match(/^(?:방법|How)\s*(\d\.\d)$/i), w = t.match(/^(?:이룰 것|What)\s*(\d)$/i); return { t, g, id: m ? 'H' + m[1] : w ? 'W' + w[1] : t }; });
const inPart = new Map(), inFlow = new Map(), partsOf = new Map(); // part or flow -> items, item -> parts
for (const s of docs.DESIGN?.secs || []) for (const t of tables(s.lines)) if (/^(항목|Item)$/i.test(t.head[0]) && /부분|Part/i.test(t.head[1])) for (const r of t.rows) {
  partsOf.set(plain(r[0]), refs(r[1]));
  for (const [m, c] of [[inPart, r[1]], [inFlow, r[2]]]) for (const x of refs(c)) m.set(x.t, [...(m.get(x.t) || []), { id: plain(r[0]), g: x.g }]);
}
const nameOf = id => plain(items.find(i => i.id === id)?.name || id);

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
  const card = (id, st = '') => { const p = N.get(id); return `<div class="part ${p.c}" data-id="${id}"${st}><b>${esc(p.n)}</b><span>${esc(p.d)}</span>${p.c === 'todo' ? '<em>아직 없음</em>' : ''}${(inPart.get(p.n) || []).map(x => `<a class="for${x.g ? ' g' : ''}" href="#m-${x.id}">${esc(nameOf(x.id))}${x.g ? ' (짐작)' : ''}</a>`).join('')}</div>`; };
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
    else if (m = l.match(/^(#{3,6}) (.+)/)) { endP(); endL(); h += `<h3${rowId(m[2])}>${inline(m[2])}</h3>${inFlow.has(plain(m[2])) ? `<p class="sub">이 흐름을 만드는 것: ${inFlow.get(plain(m[2])).map(x => `<a href="#m-${x.id}">${esc(nameOf(x.id))}</a>`).join(', ')}</p>` : ''}`; }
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
const items = tables(sec('PLAN', 4)?.lines).flatMap(t => t.rows.map(r => ({ id: plain(r[0]), name: r[1], late: col(t, /더한|^Added/i) > -1, added: r[col(t, /더한|^Added/i)] || '', what: plain(r[col(t, /What/)] || ''), end: r[col(t, /끝$|Done when/i)] || '', by: col(t, /언제|^By/i) > -1 ? r[col(t, /언제|^By/i)] : '', ts: tasks.filter(x => x.fors.includes(plain(r[0]))) }))).filter(i => /^[A-Z]+-\d+/.test(i.id));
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
const findSec = docs.STUDY?.secs.find(s => tables(s.lines).some(t => /그래서|What we do/i.test(t.head[2] || ''))), findings = findSec ? tables(findSec.lines)[0].rows.length : 0;


// ---- the thread from the reason to keeping it right: nodes in six columns, lines only where a document links them
const ws = (sec('PLAN', 1)?.lines || []).map(l => l.match(/^\d+\.\s+(.+?\?)\s+(.+)/)).filter(Boolean);
const studies = findSec ? tables(findSec.lines)[0].rows.map((r, i) => ({ id: 'S' + (i + 1), q: r[0], found: r[1], so: r[2], from: refs(r[3]), to: refs(r[4]) })) : [];
const keeps = (docs.OPERATE?.secs || []).flatMap(s => tables(s.lines)).filter(t => /^(번호|No\.?)$/i.test(t.head[0])).flatMap(t => { const k = col(t, /항목|^Item/i); return t.rows.map(r => ({ id: plain(r[0]), name: r[1], more: t.head.map((h, i) => [h, r[i]]).filter(([, v], i) => i > 1 && i !== k && v), from: k > -1 ? refs(r[k]) : [] })); });
const E = [], V = []; // drawn, and only followed when something is picked
for (const x of studies) { for (const f of x.from) E.push([f.id, x.id, f.g]); for (const t of x.to) E.push([x.id, t.id, t.g]); }
for (const [i, w] of whats.entries()) w.h.forEach((_, j) => V.push(['W' + (i + 1), `H${i + 1}.${j + 1}`]));
for (const i of items) { for (const n of i.what.match(/\d/g) || []) V.push(['W' + n, i.id]); V.push([i.id, 'R-' + i.id]); for (const t of i.ts) E.push([i.id, t.id], [t.id, 'R-' + i.id]); if (!i.ts.length) E.push([i.id, 'R-' + i.id]); }
for (const k of keeps) for (const f of k.from) E.push(['R-' + f.id, k.id, f.g]);
// keep each column in the order of what leads into it, so that the lines cross little
const place = new Map(); whats.forEach((w, i) => { place.set('W' + (i + 1), i * 3 + 1); w.h.forEach((_, j) => place.set(`H${i + 1}.${j + 1}`, i * 3 + j)); });
const order = (l, id = x => x.id, more = () => []) => { const k = new Map(l.map((x, n) => { const v = [...E.filter(e => e[1] === id(x)).map(e => e[0]), ...more(x)].map(a => place.get(a)).filter(v => v !== undefined); return [x, v.length ? v.reduce((a, b) => a + b, 0) / v.length : 90 + n]; })), o = [...l].sort((a, b) => k.get(a) - k.get(b)); o.forEach((x, n) => place.set(id(x), n * 9 / o.length)); return o; };
const gap = t => `<em class="gap">${t}</em>`, nd = (id, c, b) => `<div class="nd ${c}" data-id="${id}" id="f-${id}">${b}</div>`, pk = t => `<button type="button">${inline(t).replace(/<\/?a[^>]*>/g, '')}</button>`;
const short = s => { const h = plain(s).split(/[:：]/)[0]; return h.length > 7 ? h : s; };
const has = (id, k) => E.some(e => e[k] === id);
const colW = whats.map((w, i) => nd('W' + (i + 1), 'w', `<small>이룰 것 ${i + 1}</small>${pk(w.w)}${w.h.map((h, j) => { const id = `H${i + 1}.${j + 1}`; return nd(id, 'h', `<small>방법 ${i + 1}.${j + 1}</small>${pk(h.split(/(?<=[.])\s/)[0])}${has(id, 0) ? '' : gap('알아본 것이 안 적힘')}`); }).join('')}`)).join('');
const colS = order(studies).map(x => nd(x.id, 's', `<a href="#s-${x.id}">스터디 ${x.id.slice(1)}</a>${pk(x.q)}<p>${inline(x.so)}</p>${x.from.length ? '' : gap('왜 알아봤는지 안 적힘')}${x.to.length ? '' : gap('무엇으로 이어졌는지 안 적힘')}`)).join('');
const colI = order(items, x => x.id, x => has(x.id, 1) ? [] : (x.what.match(/\d/g) || []).slice(0, 1).map(n => 'W' + n)).map(x => nd(x.id, 'i' + (x.late ? ' late' : ''), `<a href="#g-${x.id}">${x.id}</a><small class="r">이룰 것 ${esc(x.what)}</small>${pk(x.name)}${partsOf.get(x.id)?.length ? `<small>부분: ${partsOf.get(x.id).map(p => esc(p.t) + (p.g ? '(짐작)' : '')).join(', ')}</small>` : ''}${x.late ? (x.added ? `<p>나중에 더함. ${inline(x.added)}</p>` : '<p>나중에 더함.</p>' + gap('더한 까닭이 안 적힘')) : has(x.id, 1) ? '' : gap('앞선 스터디가 안 적힘')}`)).join('');
const colT = order(tasks).map(t => nd(t.id, 't ' + (t.done ? 'd' : t.mine ? 'm' : t.ready ? 'r' : ''), `<a href="#${t.id}">${t.id}</a><small class="r">${esc(st(t))}</small>${pk(short(t.name))}`)).join('');
const colR = order(items, x => 'R-' + x.id).map(x => nd('R-' + x.id, 'o', `<small>${x.id} · ${nOf(x.ts)}</small>${bar(x.ts)}${pk(x.end || x.name)}${!docs.OPERATE || has('R-' + x.id, 0) ? '' : gap('쓰는 동안 지킬 것이 안 적힘')}`)).join('');
const colO = order(keeps).map(k => nd(k.id, 'k', `<a href="#${k.id}">${k.id}</a>${pk(k.name)}${k.from.length ? '' : gap('어느 것을 지키는지 안 적힘')}`)).join('');
const cols = [['이룰 것과 방법', '이유에서 나온다', colW], ['알아본 것', '그 방법이 통하는지 묻고, 그래서 무엇을 할지 정한다', colS], ['만들 것', '알아본 결과로 정하고, 시스템의 부분이 된다', colI], ['할 일과 지금', '끝, 할 수 있음, 기다림', colT], ['다 됐다고 볼 기준', '어떤 결과물이 나와야 하고 어디까지 왔나', colR], ['쓰는 동안 지킬 것', '나온 결과물이 계속 맞게 돌도록', colO]].filter(c => c[2]);
const gaps = cols.reduce((a, c) => a + c[2].split('class="gap"').length - 1, 0), guesses = E.filter(e => e[2]).length, focus = tasks.filter(t => t.ready);
const flow = `<h2 class="big top">왜 하나</h2><ol class="chain">${ws.map(w => `<li><b>${inline(w[1])}</b><span>${inline(w[2].split(/(?<=[.])\s/)[0])}</span></li>`).join('')}${why ? `<li class="me"><b>그래서 진짜 이유</b><span>${inline(why)}</span></li>` : ''}</ol>
<h2 class="big">그 이유가 결과물과 운영까지 이어지는 길</h2><p class="lead">하나를 누르면 그것이 어디서 나왔고 어디로 이어지는지만 남습니다.${focus.length ? ` 지금 집중할 일은 ${focus.map(t => `<button type="button" class="lk" data-go="${t.id}">${t.id} ${esc(plain(short(t.name)))}</button>`).join(', ')}입니다.` : ''}</p>
<div class="pick">${[['', '전체'], ...whats.map((_, i) => ['W' + (i + 1), '이룰 것 ' + (i + 1)])].map(([k, t]) => `<button type="button" data-go="${k}" aria-pressed="${!k}">${t}</button>`).join('')}</div>
<p class="key"><i class="ln"></i>문서에 적힌 연결 <i class="ln g"></i>짐작으로 이은 것 ${guesses}곳 ${gap(`안 적힘`)} 문서에 연결이 없는 곳 ${gaps}곳</p>
<div class="map" style="--n:${cols.length}" data-e="${esc(JSON.stringify(E.map(e => e[2] ? [e[0], e[1], 1] : [e[0], e[1]])))}" data-v="${esc(JSON.stringify(V))}"><svg aria-hidden="true"></svg>${cols.map(([h, d, b], i) => `<section><header><h3><i>${i + 1}</i>${h}</h3><p>${d}</p></header><div>${b}</div></section>`).join('')}</div>`;
const line = t => `<li><a href="#${t.id}"><b>${t.id}</b> ${inline(t.name).replace(/<\/?a[^>]*>/g, '')}</a>${t.done || t.ready || !(t.mine ? t.ask : t.need) ? '' : `<small>${t.mine ? '' : '기다리는 것: '}${inline(t.mine ? t.ask : t.need).replace(/<\/?a[^>]*>/g, '')}</small>`}</li>`;
const next = [['바로 할 수 있는 일', tasks.filter(t => t.ready), 'r'], [`${user}를 기다리는 일`, tasks.filter(t => t.mine), 'm'], ['앞일을 기다리는 일', tasks.filter(t => !t.done && !t.mine && !t.ready), '']];
const glance = `<div class="two"><section><h2>만들 것마다 어디까지 했나</h2><div class="items">${items.map(i => `<a href="#g-${i.id}"><span>${inline(i.name).replace(/<\/?a[^>]*>/g, '')}</span><small>${nOf(i.ts)}</small>${bar(i.ts)}</a>`).join('')}</div>${key}</section>
<section><h2>이제 할 일</h2>${next.filter(n => n[1].length).map(([h, l, c]) => `<h3 class="nx"><span class="dot ${c}"></span>${esc(h)} ${l.length}개</h3><ul class="next">${l.map(line).join('')}</ul>`).join('') || '<p>남은 일이 없습니다.</p>'}</section></div>
${lists.length ? `<div class="two able">${lists.map(l => `<section><h2>${inline(l.h)}</h2><ul>${l.sub.map(x => `<li>${inline(x)}</li>`).join('')}</ul></section>`).join('')}</div>` : ''}`;

const secsOf = (n, skip = [], open = s => false) => docs[n].secs.filter(s => !skip.includes(s)).map(s => fold(s.title, md(s.lines), open(s), count(s))).join('');

// ---- every tab is read as: what came from the stage before -> what was settled here -> what it became in the next one.
// A group is { l: cards, ms: [{ m: card, r: cards }] }; the style sheet joins them with lines, so they show from the start.
const noA = h => h.replace(/<\/?a\b[^>]*>/g, ''), first = t => t.split(/(?<=[.])\s/)[0];
const box = (k, h, b = '', o = {}) => `<div class="c ${o.c || ''}${o.g ? ' g' : ''}"${o.id ? ` id="${o.id}"` : ''}>${k ? `<small>${k}${o.g ? ' <i>짐작으로 이음</i>' : ''}</small>` : ''}${o.to ? `<a href="#${o.to}">${noA(inline(h))}</a>` : `<b>${inline(h)}</b>`}${b}</div>`;
const none = t => `<div class="c no"><small>안 적힘</small>${t}</div>`;
const groups3 = (heads, gs) => `<div class="links"><div class="lh">${heads.map(([t, d, to], i) => `<div class="${i === 1 ? 'here' : ''}"><b>${to ? `<a href="#${to}">${t}</a>` : t}</b><span>${d}</span></div>`).join('')}</div>${gs.map(g => `<div class="g3"><div class="ls" data-h="${heads[0][0]}">${g.l.join('')}</div><div class="ms">${g.ms.map((x, n) => `<div class="mr"><div class="mid" data-h="${n ? '위와 같은 곳에서 이어진 것' : heads[1][0]}">${x.m}</div><div class="rs" data-h="${heads[2][0]}">${x.r.join('')}</div></div>`).join('')}</div></div>`).join('')}</div>`;
const into = id => E.filter(e => e[1] === id), from = id => E.filter(e => e[0] === id), studyOf = id => studies.find(x => x.id === id), itemOf = id => items.find(i => i.id === id);
const howBox = (id, g) => { const w = whats[id[1] - 1]; return /^W/.test(id) ? box(`이룰 것 ${id[1]}`, w?.w || id, '', { g, to: 'n-' + id }) : box(`방법 ${id.slice(1)}`, first(w?.h[id.slice(3) - 1] || id), w ? `<p>이룰 것: ${inline(w.w)}</p>` : '', { g, to: 'n-' + id }); };
const soBox = (x, g) => box('스터디 결론', x.so, `<p>물음: ${inline(x.q)}</p>`, { g, to: 's-' + x.id });
const partBoxes = id => (partsOf.get(id) || []).map(p => `<span class="pt">${esc(p.t)}${p.g ? ' (짐작)' : ''}</span>`).join('');
const itemBox = (i, g, to) => box(`만들 것 ${i.id}`, i.name, partBoxes(i.id) ? `<p>시스템의 부분: ${partBoxes(i.id)}</p>` : '', { g, to });
const taskBox = t => box(`${t.id} · ${esc(st(t))}`, short(t.name), '', { c: 'tk ' + (t.done ? 'd' : t.mine ? 'm' : t.ready ? 'r' : ''), to: t.id });
const endBox = i => box(`다 됐다고 볼 기준 · ${nOf(i.ts)}`, i.end || i.name, bar(i.ts));
const more = '<h2 class="big">자세한 내용</h2>';
const pan = {
  why: () => {
    const s1 = sec('PLAN', 1), rest = s1 && ws.length ? { ...s1, lines: s1.lines.filter(l => !/^\d+\.\s+.+?\?\s/.test(l)) } : s1;
    const look = id => from(id).map(e => { const x = studyOf(e[1]); return box('알아본 것', x.q, `<p>그래서: ${inline(x.so)}</p>`, { g: e[2], to: 's-' + x.id }); });
    const gs = whats.map((w, i) => { const W = 'W' + (i + 1), now = items.filter(x => !into(x.id).some(e => /^S/.test(e[0])) && x.what.match(/\d/)?.[0] === String(i + 1));
      return { l: [box(`이룰 것 ${i + 1}`, w.w, '', { id: 'n-' + W, c: 'big1' })], ms: [...w.h.map((h, j) => { const id = `H${i + 1}.${j + 1}`, k = look(id), t = first(h); return { m: box(`방법 ${i + 1}.${j + 1}`, t, h.length > t.length ? `<p>${inline(h.slice(t.length).trim())}</p>` : '', { id: 'n-' + id }), r: k.length ? k : [none('이 방법이 통하는지 무엇을 알아봤는지 문서에 없습니다.')] }; }),
        ...(from(W).length ? [{ m: box('방법 하나가 아니라', '이 목표 전체를 위해'), r: look(W) }] : []), ...(now.length ? [{ m: box('스터디를 거치지 않고', '이 목표에서 바로 만들기로 한 것'), r: now.map(x => box(`만들 것 ${x.id}`, x.name, '', { to: 'm-' + x.id })) }] : [])] }; });
    return (ws.length ? `<h2 class="big">왜를 거듭 물어 찾은 이유</h2><ol class="whys">${ws.map(w => `<li><b>${inline(w[1])}</b><span>${inline(w[2])}</span></li>`).join('')}</ol>` : '') +
      (whats.length ? `<section class="prin"><small>그래서 진짜 이유(Why)</small><p class="whytext">${inline(why)}</p></section><p class="down">이 이유에서 이룰 것 ${whats.length}가지가 나왔습니다</p>` + groups3([['이룰 것', '진짜 이유에서 나온 목표'], ['그것을 이루는 방법', '이 탭에서 정한 것'], ['스터디로 간 것', '방법이 통하는지 알아본 것', 'study']], gs) : '') + more + docs.PLAN.secs.map(s => s === s1 ? rest : s).map(s => fold(s.title, md(s.lines), 0, count(s))).join('');
  },
  study: () => {
    if (!studies.length) return secsOf('STUDY');
    const gs = order(studies).map(x => ({ l: x.from.length ? x.from.map(f => howBox(f.id, f.g)) : [none('왜 알아봤는지 문서에 없습니다.')], ms: [{ m: box(`알아본 것 ${x.id.slice(1)}`, x.q, `<p>${inline(x.found)}</p><p class="so"><small>그래서</small>${inline(x.so)}</p>`, { id: 's-' + x.id }), r: x.to.length ? x.to.map(t => itemOf(t.id) ? itemBox(itemOf(t.id), t.g, 'm-' + t.id) : box('', t.t, '', t)) : [none('무엇으로 이어졌는지 문서에 없습니다.')] }] }));
    const lost = whats.flatMap((w, i) => w.h.map((_, j) => `H${i + 1}.${j + 1}`)).filter(h => !from(h).length);
    if (lost.length) gs.push({ l: lost.map(h => howBox(h)), ms: [{ m: none('이 방법들은 무엇을 알아보고 정했는지 문서에 없습니다.'), r: [none('그래서 무엇으로 이어졌는지도 알 수 없습니다.')] }] });
    return groups3([['왜, 무엇을에서 온 것', '이 방법이 통하는지 알아야 했다', 'why'], ['알아보고 정한 것', '이 탭에서 정한 것'], ['디자인으로 간 것', '그래서 이것을 만들기로 했다', 'design']], gs) + more + secsOf('STUDY', [findSec]);
  },
  design: () => {
    const pics = docs.DESIGN.secs.filter(s => s.lines.some(l => /^```mermaid/.test(l) || WHO.test(l)));
    const gs = order(items, x => x.id, x => into(x.id).length ? [] : (x.what.match(/\d/g) || []).slice(0, 1).map(n => 'W' + n)).map(i => { const a = into(i.id).filter(e => studyOf(e[0])), fl = [...inFlow].filter(([, v]) => v.some(x => x.id === i.id)).map(([k]) => k), pt = partBoxes(i.id);
      return { l: a.length ? a.map(e => soBox(studyOf(e[0]), e[2])) : i.added ? [box('나중에 더한 까닭', i.added)] : [none(i.late ? '나중에 더했지만 까닭이 문서에 없습니다.' : '어떤 스터디에서 나왔는지 문서에 없습니다.')],
        ms: [{ m: box(`만들 것 ${i.id}`, i.name, `${pt ? `<p>그림에서 맡는 부분</p><p>${pt}</p>` : gap('어느 부분인지 안 적힘')}${fl.length ? `<p>쓰는 흐름: ${fl.map(esc).join(', ')}</p>` : ''}`, { id: 'm-' + i.id }), r: i.ts.length ? i.ts.map(taskBox) : [none('아직 할 일이 없습니다.')] }] }; });
    return (items.length ? `<h2 class="big">스터디 결론이 무엇이 되고, 어떤 할 일로 갔나</h2><p class="jump">${pics.map((s, n) => `<a href="#pic-${n}">${esc(plain(s.title).split(/[:：]/)[0])} 그림 보기</a>`).join('')}</p>` + groups3([['스터디에서 온 것', '그래서 하기로 한 것', 'study'], ['만들 것과 시스템의 부분', '이 탭에서 정한 것'], ['할 일로 간 것', '만들려고 하는 일과 지금 상태', 'work']], gs) : '') +
      pics.map((s, n) => `<section class="pic" id="pic-${n}"><h2 class="big">${inline(s.title)}</h2>${inPart.size && s.lines.some(l => /^```mermaid/.test(l)) ? '<p>부분마다 밑줄 친 글은 그 부분이 있어야 하는 까닭, 곧 위에서 이은 만들 것입니다.</p>' : ''}${md(s.lines)}</section>`).join('') + more + secsOf('DESIGN', pics);
  },
  work: () => {
    let rest = ''; if (workSec) { const cut = new Set(); for (const t of tables(workSec.lines)) if (t.rows.some(r => tasks.some(x => plain(r[0]).startsWith(x.id)))) for (let i = t.from; i < t.to; i++) cut.add(i); rest = md(workSec.lines.filter((_, i) => !cut.has(i))); }
    const own = new Set(items.flatMap(i => i.ts)), left = tasks.filter(t => !own.has(t));
    const gs = items.map(i => { const k = from('R-' + i.id).map(e => [keeps.find(x => x.id === e[1]), e[2]]), a = into(i.id).filter(e => studyOf(e[0])).sort((x, y) => !!x[2] - !!y[2]);
      return { l: [box(`만들 것 ${i.id}`, i.name, `${partBoxes(i.id) ? `<p>시스템의 부분: ${partBoxes(i.id)}</p>` : ''}${a.length ? `<p>까닭: ${inline(studyOf(a[0][0]).so)}${a[0][2] ? ' (짐작)' : ''}</p>` : i.added ? `<p>까닭: ${inline(i.added)}</p>` : ''}`, { id: 'g-' + i.id, to: 'm-' + i.id })],
        ms: [{ m: `<div class="c tl">${i.ts.map(taskRow).join('') || '아직 할 일이 없습니다.'}</div>`, r: [endBox(i) , ...(docs.OPERATE ? k.length ? k.map(([x, g]) => box(`쓰는 동안 지킬 것 ${x.id}`, x.name, '', { g, to: x.id })) : [none('쓰는 동안 지킬 것이 문서에 없습니다.')] : [])] }] }; });
    return groups3([['디자인에서 온 것', '이것을 만들려고', 'design'], ['할 일과 지금 상태', '이 탭에서 하는 것'], ['결과물과 운영으로 간 것', '이렇게 되면 끝이고, 그다음 이것을 지킨다', docs.OPERATE ? 'operate' : '']], gs) +
      (left.length ? `<section class="grp"><div class="gh"><h2>그 밖의 일</h2></div>${left.map(taskRow).join('')}</section>` : '') + '<h2 class="big">기록</h2>' + (rest ? fold('일의 차례', rest) : '') + (memo.join('').trim() ? fold('지금 상태 메모', md(memo)) : '') + secsOf('PROGRESS', [workSec, now]);
  },
  operate: () => {
    if (!keeps.length) return secsOf('OPERATE', [], s => s === docs.OPERATE.secs[0]);
    const kBox = k => ({ m: box(`지킬 것 ${k.id}`, k.name, k.more.slice(0, -1).map(([h, v]) => `<p><small>${inline(h)}</small>${inline(v)}</p>`).join(''), { id: k.id }), r: k.more.slice(-1).map(([h, v]) => `<div class="c"><small>${inline(h)}</small>${inline(v)}</div>`) });
    const res = (i, g) => box(`결과물 ${i.id} · ${nOf(i.ts)}`, i.name, `<p>기준: ${inline(i.end)}</p>`, { g, to: 'g-' + i.id }), gs = [], lone = keeps.filter(k => !k.from.length), bare = items.filter(i => !from('R-' + i.id).length);
    for (const i of items) for (const g of [undefined, true]) { const ks = keeps.filter(k => k.from[0]?.id === i.id && !!k.from[0].g === !!g); if (ks.length) gs.push({ l: [res(i, g)], ms: ks.map(kBox) }); }
    if (lone.length) gs.push({ l: [none('어느 결과물을 지키려는 것인지 문서에 없습니다.')], ms: lone.map(kBox) });
    if (bare.length) gs.push({ l: bare.map(i => res(i)), ms: [{ m: none('이 결과물들은 쓰는 동안 무엇을 지켜야 하는지 문서에 없습니다.'), r: [none('어긋났을 때 할 일도 없습니다.')] }] });
    const ids = new Set(keeps.map(k => k.id)), secs = docs.OPERATE.secs.map(s => { const cut = new Set(); for (const t of tables(s.lines)) if (t.rows.some(x => ids.has(plain(x[0])))) for (let i = t.from; i < t.to; i++) cut.add(i); return { ...s, title: cut.size ? '그 밖에 살피는 것' : s.title, lines: s.lines.filter((_, i) => !cut.has(i)) }; }).filter(s => s.lines.join('').trim());
    return groups3([['할 일에서 온 것', '만들어진 결과물', 'work'], ['쓰는 동안 지킬 것', '이 탭에서 정한 것'], ['어긋나면 하는 것', '고치고 다시 앞 단계로']], gs) + more + secs.map(s => fold(s.title, md(s.lines), 1, count(s))).join('');
  },
};
const intro = n => md(docs[n].lead.filter(l => /^>/.test(l)));
const tabs = [['flow', '이어지는 흐름', flow], ['now', '한눈에', glance], ...DOCS.filter(([n]) => docs[n]).map(([n, t, k]) => [k, t, intro(n) + (pan[k] ? pan[k]() : secsOf(n, [], s => s === docs[n].secs[0]))])];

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
.top{margin-top:0!important}.chain{list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:26px;margin:0;padding:0}.chain li{position:relative;border:1.5px solid var(--line);border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.5}.chain b{display:block}.chain .me{background:var(--lime);border-color:var(--lime)}.chain li+li::before{content:"";position:absolute;left:-19px;top:50%;width:8px;height:8px;border:solid var(--mute);border-width:2px 2px 0 0;transform:translateY(-50%) rotate(45deg)}
.lead{max-width:84ch;margin:0 0 14px}.lk{font:inherit;color:var(--acc);font-weight:600;background:none;border:0;padding:0;cursor:pointer;text-decoration:underline;text-align:left}.pick{display:flex;flex-wrap:wrap;gap:8px}.pick button{font:inherit;font-size:15px;font-weight:600;min-height:44px;padding:0 16px;border-radius:10px;border:1px solid var(--line);background:#fff;color:var(--ink);cursor:pointer}.pick [aria-pressed=true]{background:var(--deep);color:#fff;border-color:var(--deep)}
.ln{display:inline-block;width:26px;border-top:2px solid #6d7f78;vertical-align:middle;margin:0 5px 0 0}.ln.g{border-top-style:dashed;margin-left:14px}.key .gap{margin-left:14px}.gap{display:inline-block;font-style:normal;font-size:13px;line-height:1.4;color:#a5331b;border:1px dashed var(--coral);border-radius:6px;padding:0 6px;margin-top:5px}
.map{position:relative;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));column-gap:38px;width:min(100vw - 56px,1500px);margin:22px 0 0 calc(50% - min(100vw - 56px,1500px)/2)}.map svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.map path{fill:none;stroke:#4f7468;stroke-width:1.8}.map path.g{stroke-dasharray:5 4}.map path.hot{stroke:var(--acc);stroke-width:2.5}.map path.off{opacity:.1}
.map section{display:flex;flex-direction:column}.map section>header{padding:0 0 14px;background:none;color:inherit}.map section>header h3{margin:0;font-size:16px;display:flex;gap:7px;align-items:center}.map section>header i{flex:none;font-style:normal;font-size:13px;width:22px;height:22px;line-height:22px;text-align:center;border-radius:50%;background:var(--deep);color:#fff}.map section>header p{margin:4px 0 0;font-size:13px;line-height:1.45;color:var(--mute);min-height:57px}.map section>div{flex:1;display:flex;flex-direction:column;justify-content:space-around;gap:12px}
.nd{position:relative;background:#fff;border:1.5px solid #b9c7c0;border-radius:10px;padding:9px 11px;font-size:14px;line-height:1.45;cursor:pointer;transition:opacity .15s}.nd button{all:unset;display:block;cursor:pointer;font-weight:600}.nd button:focus-visible{outline:3px solid var(--coral);outline-offset:2px}.nd small{font-size:13px}.nd>a{font-size:13px;font-weight:600}.nd .r{float:right}.nd p{margin:5px 0 0}.nd.w{background:var(--lime);border-color:var(--lime)}.nd.h{margin:9px -3px 0;border-color:#00463c26}.nd.h button,.nd.o button,.nd.k button{font-weight:400}.nd.s p{background:var(--lime);border-radius:7px;padding:6px 8px}.nd.late{border-style:dashed}.nd.late p{color:var(--mute);font-size:13px}.nd.t{border-left-width:6px}.nd.t.d{border-color:var(--acc);color:var(--mute)}.nd.t.d button{font-weight:400}.nd.t.m{border-color:var(--coral)}.nd.t.r{border-color:#6fae1f;background:#f6fbe9}.nd.t .r{font-weight:600}.nd .bar{margin:4px 0 6px}.nd .bar b{height:6px}.nd .bar b.m{background:#f3b5a8}.nd.off{opacity:.22}.nd .nd.off{opacity:.35}.nd.sel{border-color:var(--deep);box-shadow:0 0 0 2px var(--deep)}
.rel{background:#fff;border:1px solid #b9c7c0;line-height:24px;font-size:13px}.rel.g{border-style:dashed}.find .via{grid-column:1/-1;background:none!important;padding:0!important;font-weight:400;font-size:15px;display:flex;flex-wrap:wrap;gap:6px 28px}.find .via small{display:inline;margin-right:6px}.from{margin:8px 0 4px;font-size:14px;color:var(--mute)}.part small{display:block;margin-top:5px}.part .rel{line-height:20px;padding:0 6px;margin-bottom:2px}h3 .rel{margin-left:6px}
@media(max-width:1060px){.map{display:block;width:auto;margin:18px 0 0}.map svg{display:none}.map section>header p{min-height:0}.map section>div{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));align-items:start}.map section+section{position:relative;margin-top:22px;padding-top:30px;border-top:0}.map section+section::before{content:"";position:absolute;left:10px;top:0;width:9px;height:9px;border:solid var(--acc);border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}.nd,.nd small,.nd .gap,.nd>a{font-size:15px}.nd small,.nd>a{font-size:14px}.nd.off{display:none}.chain li+li::before{left:20px;top:-17px;transform:rotate(135deg)}.chain{grid-template-columns:minmax(0,1fr)}}
.links{--gl:22px;margin:0 0 30px;font-size:15px;line-height:1.5}.lh,.g3{display:grid;grid-template-columns:minmax(0,29fr) minmax(0,71fr)}.lh{grid-template-columns:29fr 42.5fr 28.5fr;position:sticky;top:53px;z-index:4;background:#fff;border-bottom:2px solid var(--deep);padding:10px 0;margin-bottom:18px}.lh>div{padding-right:22px}.lh>div+div{padding-left:22px}.lh b{display:block;font-size:17px}.lh span{font-size:14px;color:var(--mute)}.lh .here b{color:var(--deep)}
.g3{padding:16px 0;border-bottom:1px solid var(--line)}.ls,.rs{display:flex;flex-direction:column;justify-content:center;gap:10px}.ls{padding-right:var(--gl)}.ms{display:flex;flex-direction:column;justify-content:center}.mr{position:relative;display:grid;grid-template-columns:42.5fr 28.5fr;align-items:center;padding:6px 0 6px var(--gl)}.mid{padding-right:var(--gl)}.rs{padding-left:var(--gl)}
.c{position:relative;border:1.5px solid #b9c7c0;border-radius:10px;padding:10px 13px;background:#fff}.ls>.c{background:var(--card)}.mid>.c{background:var(--lime);border-color:#9fbf7a}.c small{display:block;font-size:13px}.c small i{font-style:normal;border:1px dashed #7d9087;border-radius:5px;padding:0 5px;margin-left:4px}.c>b,.c>a{display:block;font-weight:600}.c>a{color:var(--ink);text-decoration-color:#9db3a9;text-underline-offset:3px}.c p{margin:5px 0 0}.ls .c p,.rs .c p{font-size:14px;color:var(--mute)}.c.g{border-style:dashed}.c.no,.mid>.c.no{border:1.5px dashed var(--coral);background:#fff;color:#a5331b}.c.no small{color:#a5331b;font-weight:600}.c .bar{margin-top:8px}.c .so{background:#fff;border-radius:8px;padding:7px 10px;font-weight:600}.c .so small{font-weight:400}.big1>b{font-size:17px}
.ls>.c::after,.mid>.c::after{content:"";position:absolute;left:calc(100% + 1.5px);top:calc(50% - 1px);width:var(--gl);border-top:2px solid #006b4d}.ls>.c.g::after{border-top-style:dashed}.ls>.c:not(:only-child)::before,.rs>.c:not(:only-child)::before,.mr:not(:only-child)::after{content:"";position:absolute;top:-7px;bottom:-7px;border-left:2px solid #006b4d}.ls>.c::before{right:calc(-1.5px - var(--gl))}.rs>.c::before{left:calc(-1.5px - var(--gl))}.mr::after{left:-1px;top:0!important;bottom:0!important}.ls>.c:first-child::before,.rs>.c:first-child::before,.mr:first-child::after{top:50%!important}.ls>.c:last-child::before,.rs>.c:last-child::before,.mr:last-child::after{bottom:50%!important}
.mr::before,.rs>.c::after{content:"";position:absolute;top:calc(50% - 6px);width:22px;height:12px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='12'%3E%3Cpath d='M0 6H15' stroke='%23006b4d' stroke-width='2'/%3E%3Cpath d='M13 1L22 6L13 11z' fill='%23006b4d'/%3E%3C/svg%3E")}.mr::before{left:0}.rs>.c::after{left:-23.5px}.rs>.c.tk::after{left:-28px}.rs>.c.tk::before{left:calc(-6px - var(--gl))}.rs>.c.g::after,.rs>.c.no::after{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='12'%3E%3Cpath d='M0 6H15' stroke='%23006b4d' stroke-width='2' stroke-dasharray='4 3'/%3E%3Cpath d='M13 1L22 6L13 11z' fill='%23006b4d'/%3E%3C/svg%3E")}
.pt{display:inline-block;background:#fff;border:1.5px solid var(--acc);border-radius:7px;padding:1px 8px;margin:0 5px 4px 0;font-size:14px;color:var(--ink)}.c.tk{padding:7px 11px;border-left-width:6px}.tk.d{border-color:var(--acc)}.tk.d>a{font-weight:400;color:var(--mute)}.tk.m{border-color:var(--coral)}.tk.r{border-color:#6fae1f;background:#f6fbe9}.c.tl{background:#fff;padding:2px 13px}.tl .task:last-child{border:0}.tl .task{grid-template-columns:minmax(0,1fr) auto}.tl .task>div{grid-column:1/-1;grid-row:2}.tl .task>small{text-align:right}.tl .task{gap:2px 10px}
.down{text-align:center;font-weight:600;margin:-8px 0 20px}.down::after{content:"";display:block;width:10px;height:10px;margin:2px auto 0;border:solid #006b4d;border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}.jump{display:flex;flex-wrap:wrap;gap:8px;margin:-4px 0 10px}.jump a{font-weight:600;font-size:15px;line-height:42px;padding:0 15px;border:1px solid var(--line);border-radius:10px;text-decoration:none}.part .for{display:block;font-size:13px;line-height:1.35;margin-top:5px}
@media(max-width:920px){.lh{display:none}.links{--gl:0px}.g3,.mr{display:block;padding:0}.g3{padding:20px 0}.ls,.mid,.rs{padding:0}.ls::before,.mid::before,.rs::before{content:attr(data-h);display:block;font-size:14px;font-weight:600;color:var(--deep)}.mid::before,.rs::before{padding:6px 0 6px 34px;margin-bottom:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='34'%3E%3Cpath d='M7 0V26' stroke='%23006b4d' stroke-width='2'/%3E%3Cpath d='M1 24L7 34L13 24z' fill='%23006b4d'/%3E%3C/svg%3E") 10px 50% no-repeat}.mid::before{margin-bottom:0}.rs::before{margin-bottom:-10px}.ms>.mr+.mr{margin-top:22px;padding-top:4px;border-top:1px dashed #b9c7c0}.ls>.c::after,.ls>.c::before,.mid>.c::after,.rs>.c::before,.rs>.c::after,.mr::before,.mr::after{display:none!important}}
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
const M=document.querySelector('.map'),ME=JSON.parse(M.dataset.e),MV=JSON.parse(M.dataset.v),nds=[...M.querySelectorAll('.nd')],byId=new Map(nds.map(n=>[n.dataset.id,n]));let cur='';
const lines=()=>{const S=M.querySelector('svg'),R=M.getBoundingClientRect();if(!R.width||getComputedStyle(S).display==='none')return;const P=ME.filter(e=>byId.has(e[0])&&byId.has(e[1])).map(e=>{const a=byId.get(e[0]).getBoundingClientRect(),b=byId.get(e[1]).getBoundingClientRect();return{e,a,b}}),ys=(k,o,side)=>{const g={};P.forEach(p=>(g[p.e[side]]=g[p.e[side]]||[]).push(p));for(const l of Object.values(g))l.sort((x,y)=>x[o].top-y[o].top).forEach((p,i)=>{const h=Math.min(p[k].height-16,l.length*9);p['y'+k]=p[k].top-R.top+p[k].height/2-h/2+h*(i+.5)/l.length})};ys('a','b',0);ys('b','a',1);
S.innerHTML=P.map(({e,a,b,ya,yb})=>{const x=a.right-R.left,z=b.left-R.left,m=(z-x)/2;return'<path data-a="'+e[0]+'" data-b="'+e[1]+'" class="'+(e[2]?'g':'')+'" d="M'+x+' '+ya+'C'+(x+m)+' '+ya+' '+(z-m)+' '+yb+' '+z+' '+yb+'"/>'}).join('');paint()};
let on=null;const paint=()=>{nds.forEach(n=>{n.classList.toggle('off',!!on&&!on.has(n.dataset.id));n.classList.toggle('sel',n.dataset.id===cur)});M.querySelectorAll('path').forEach(p=>{const y=on&&on.has(p.dataset.a)&&on.has(p.dataset.b);p.classList.toggle('off',!!on&&!y);p.classList.toggle('hot',!!y)});M.classList.toggle('picked',!!on)};
const pick=id=>{cur=id;if(!id)on=null;else{on=new Set([id]);const all=ME.concat(MV);for(const[f,t]of[[0,1],[1,0]]){const q=[id],s=new Set(q);while(q.length){const c=q.pop();if(c!==id&&byId.get(c)?.classList.contains('t'))continue;for(const e of all)if(e[f]===c&&!s.has(e[t])){s.add(e[t]);on.add(e[t]);q.push(e[t])}}}}document.querySelectorAll('.pick button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.go===id));paint();requestAnimationFrame(lines)};
M.addEventListener('click',e=>{const n=e.target.closest('.nd');if(!n||e.target.closest('a'))return;const y=n.getBoundingClientRect().top;pick(cur===n.dataset.id?'':n.dataset.id);scrollBy(0,n.getBoundingClientRect().top-y)});document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{pick(b.dataset.go);if(b.className==='lk')byId.get(b.dataset.go).scrollIntoView({block:'center'})});
if(innerWidth<1060)pick('W1');addEventListener('resize',lines);document.fonts.ready.then(lines);
addEventListener('resize',wire);document.fonts.ready.then(wire);const tabs=[...document.querySelectorAll('[role=tab]')],pans=[...document.querySelectorAll('[role=tabpanel]')];
const show=k=>{tabs.forEach(t=>{const on=t.dataset.k===k;t.setAttribute('aria-selected',on);if(on&&k==='design')requestAnimationFrame(wire);t.tabIndex=on?0:-1;if(on)t.scrollIntoView({block:'nearest',inline:'center'})});pans.forEach(p=>p.hidden=p.id!=='p-'+k);const w=document.getElementById('why1');if(w)w.hidden=k!=='now';if(k==='flow')requestAnimationFrame(lines)};
const go=()=>{const h=location.hash.slice(1),el=h&&document.getElementById(h);document.querySelectorAll('.hit').forEach(e=>e.classList.remove('hit'));if(el&&el.classList.contains('nd')){show('flow');pick(el.dataset.id);el.scrollIntoView({block:'center'})}else if(el&&el.closest('[role=tabpanel]')){show(el.closest('[role=tabpanel]').id.slice(2));for(let e=el;e;e=e.parentElement)if(e.tagName==='DETAILS')e.open=true;el.classList.add('hit');el.scrollIntoView({block:el.offsetHeight>innerHeight*.7?'start':'center'})}else{show(tabs.some(t=>t.dataset.k===h)?h:'flow');scrollTo(0,0)}};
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
<main>${tabs.map(([k, , b]) => `<div role="tabpanel" id="p-${k}" aria-labelledby="t-${k}"${k === 'flow' ? '' : ' hidden'}>${k === 'now' || k === 'flow' ? '' : '<button class="all" type="button">모두 펼치기</button>'}${b}</div>`).join('\n')}</main>
<script>${js}</script></body></html>
`;
fs.writeFileSync(out, html);
console.log(`${out}: ${tabs.length} tabs, ${tasks.length} tasks (${doneN} done), ${items.length} items, ${tasks.filter(t => t.mine).length} for ${user}`);
