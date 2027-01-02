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
const DOCS = [['PLAN', '왜, 무엇을', 'why'], ['PROGRESS', '할 일과 기록', 'work'], ['STUDY', '알아낸 것', 'study'], ['DESIGN', '어떻게 돌아가나', 'design'], ['OPERATE', '돌린 뒤 지킬 것', 'operate']];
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
    if (h) { cur = { title: h[1].replace(/^\d+\.\s*/, ''), no: +(h[1].match(/^(\d+)\./) || [])[1] || 0, lines: [] }; secs.push(cur); }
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
    else if (/^\s*```/.test(l)) { endP(); endL(); const c = []; while (++i < lines.length && !/^\s*```/.test(lines[i])) c.push(lines[i]); h += `<div class="scroll"><pre>${draw(c.join('\n'))}</pre></div>`; }
    else if (m = l.match(/^(#{3,6}) (.+)/)) { endP(); endL(); h += `<h3${rowId(m[2])}>${inline(m[2])}</h3>`; }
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
const isUser = s => s.includes(user) || /\(user\)|사용자/.test(s);
const tasks = [];
const workSec = sec('PROGRESS', 2);
for (const t of tables(workSec?.lines)) {
  const need = col(t, /먼저|Needs/i), st = col(t, /상태|State/i), fo = col(t, /^(항목|For)/i);
  for (const r of t.rows) {
    const id = plain(r[0]).match(/^[A-Z]{1,3}-\d+/)?.[0]; if (!id) continue;
    const tail = plain(r[0]).slice(id.length).replace(/[()]/g, '').trim(), state = [tail, st > -1 ? plain(r[st]) : ''].filter(Boolean).join(' · ');
    const done = /^(끝|완료|done)/i.test(state), fors = (r[fo] || '').replace(/([A-Z]+-)(\d+)\s*~\s*(?:[A-Z]+-)?(\d+)/g, (_, p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => p + String(+a + i).padStart(a.length, '0')).join(' '));
    tasks.push({ id, name: r[1], state, done, mine: !done && (isUser(tail) || isUser(state) || (need > -1 && isUser(r[need]))), fors: fors.match(ID) || [], rest: t.head.map((h, i) => [h, r[i]]).filter(([, v], i) => i > 1 && v) });
  }
}
const items = tables(sec('PLAN', 4)?.lines).flatMap(t => t.rows.map(r => ({ id: plain(r[0]), name: r[1], by: col(t, /언제|^By/i) > -1 ? r[col(t, /언제|^By/i)] : '', ts: tasks.filter(x => x.fors.includes(plain(r[0]))) }))).filter(i => /^[A-Z]+-\d+/.test(i.id));
const now = sec('PROGRESS', 1), todo = [], state = [];
const nowL = now?.lines || [];
for (let i = 0; i < nowL.length; i++) {
  const m = nowL[i].match(/^[-*] (.+)/); if (!m) continue;
  const c = m[1].match(/^(.{2,40}?)[:：](?:\*\*)?\s*(.*)/);
  if (!c || !isUser(c[1]) || !/기다|정할|할 |준비|답|확인|decide/.test(c[1])) { state.push(m[1]); continue; }
  const sub = []; while (/^\s+[-*] /.test(nowL[i + 1] || '')) sub.push(nowL[++i].replace(/^\s+[-*] /, ''));
  const list = sub.length ? sub : /^(없음|nothing)?$/i.test(plain(c[2])) ? [] : c[2].replace(/\.$/, '').split(/(?<=\))\s*,\s*/);
  const g = todo.find(g => g.h === plain(c[1])) || (todo.push({ h: plain(c[1]), list: [] }), todo.at(-1)); g.list.push(...list);
}
const mineN = () => todo.reduce((a, g) => a + g.list.length, 0);
if (!mineN() && tasks.some(t => t.mine)) todo.push({ h: `${user}가 할 일`, list: tasks.filter(t => t.mine).map(t => `${t.name} (${t.id})`) });

// ---- page
const dropIds = s => { const ids = (s.match(ID) || []).filter(i => home.has(i)); return { ids, s: s.replace(/\s*\((?:[A-Z]{1,3}-\d+[,~\s]*)+\)/g, '') }; };
// Under each thing the user has to do: the task that waits for it. Without a number, the task that names it.
const more = (ids, s) => { const t = tasks.find(t => ids.includes(t.id)) || tasks.find(t => t.mine && t.rest.some(([, v]) => plain(v).includes(plain(s)))); return t ? `<a class="go" href="#${t.id}">걸린 일: ${esc(plain(t.name))}</a>` : ''; };
const first = s => { const m = s.match(/^(.+?(?:[다요]\.|\?))\s+(.+)$/); return m ? [m[1], m[2]] : [s, '']; };
const fold = (title, body, open, n) => `<details class="sec"${open ? ' open' : ''}><summary><h2>${inline(title)}</h2>${n ? `<small>${n}</small>` : ''}</summary><div class="body">${body}</div></details>`;
const count = s => { const t = tables(s.lines).reduce((a, t) => a + t.rows.length, 0), b = s.lines.filter(l => /^([-*]|\d+\.) /.test(l)).length; return t + b > 3 ? `${t + b}줄` : ''; };
const prin = read(opt.principle || ''), why = prin.match(/^Why: (.+)/m)?.[1] || '';
const whats = [...prin.matchAll(/^What \d+: (.+)\n((?:- How .+\n?)*)/gm)].map(m => ({ w: m[1], h: [...m[2].matchAll(/^- How [\d.]+: (.+)/gm)].map(x => x[1]) }));
const title = plain(docs.PROGRESS?.lead.title || docs.PLAN.lead.title || '').split(/[:：]/)[0];
const date = now?.title.match(/\d{4}-\d{2}-\d{2}/)?.[0] || '';
const doneN = tasks.filter(t => t.done).length;

const taskRow = t => `<details class="task" id="${t.id}"><summary><span class="dot ${t.done ? 'd' : t.mine ? 'm' : ''}"></span><span>${inline(t.name)}</span><small>${esc(t.state)}</small></summary><dl><dt>번호</dt><dd>${t.id}</dd>${t.rest.map(([k, v]) => `<dt>${inline(k)}</dt><dd>${inline(v)}</dd>`).join('')}</dl></details>`;
const group = (h, l, open) => l.length ? `<details class="sec" ${open ? 'open' : ''}><summary><h2>${h}</h2><small>${l.length}개</small></summary><div class="body">${l.map(taskRow).join('')}</div></details>` : '';
tasks.forEach(t => seen.add(t.id));

const glance = `<div class="two"><section class="mine">${todo.filter(g => g.list.length).map(g => `<h2>${inline(g.h)}</h2><ul>${g.list.map(x => { const d = dropIds(x), [a, b] = first(d.s); return `<li><b>${inline(a)}</b>${b ? `<span>${inline(b)}</span>` : ''}${more(d.ids, d.s)}</li>`; }).join('')}</ul>`).join('') || `<h2>${esc(user)}가 할 일</h2><p>지금은 없습니다.</p>`}</section>
<section><h2>어디까지 왔나</h2><div class="items">${items.map(i => { const d = i.ts.filter(t => t.done).length, n = i.ts.length; return `<a href="#${i.id}"><span>${inline(i.name).replace(/<\/?a[^>]*>/g, '')}</span><small>${n ? (d === n ? '할 일 모두 끝' : `${n}개 중 ${d}개 끝`) : '아직 할 일 없음'}</small><i>${[...i.ts].sort((a, b) => b.done - a.done).map(t => `<b class="${t.done ? 'd' : t.mine ? 'm' : ''}"></b>`).join('') || '<b></b>'}</i></a>`; }).join('')}</div>
<p class="key"><span class="dot d"></span>끝 <span class="dot m"></span>${esc(user)} 차례 <span class="dot"></span>남음</p></section></div>
<section class="st"><h2>지금 상태</h2><div class="state">${state.map(s => { const [a, b] = first(s); return b ? `<details><summary>${inline(a)}</summary><p>${inline(b)}</p></details>` : `<p>${inline(a)}</p>`; }).join('')}</div></section>`;

const pan = {
  why: () => (whats.length ? `<section class="prin"><p class="whytext">${inline(why)}</p><div class="three">${whats.map(w => `<div><h3>${inline(w.w)}</h3><ul>${w.h.map(h => `<li>${inline(h)}</li>`).join('')}</ul></div>`).join('')}</div></section>` : '') + docs.PLAN.secs.map((s, i) => fold(s.title, md(s.lines), s.no === 4, count(s))).join(''),
  work: () => {
    let rest = ''; if (workSec) { const cut = new Set(); for (const t of tables(workSec.lines)) if (t.rows.some(r => tasks.some(x => plain(r[0]).startsWith(x.id)))) for (let i = t.from; i < t.to; i++) cut.add(i); rest = md(workSec.lines.filter((_, i) => !cut.has(i))); }
    return group(`${esc(user)} 차례`, tasks.filter(t => t.mine), 1) + group('남은 일', tasks.filter(t => !t.done && !t.mine), 1) + group('끝난 일', tasks.filter(t => t.done)) + (rest ? fold('일의 흐름', rest) : '') + docs.PROGRESS.secs.filter(s => s !== workSec && s !== now).map(s => fold(s.title, md(s.lines), 0, count(s))).join('');
  },
};
const intro = n => md(docs[n].lead.filter(l => /^>/.test(l)));
const tabs = [['now', '한눈에', glance], ...DOCS.filter(([n]) => docs[n]).map(([n, t, k]) => [k, t, intro(n) + (pan[k] ? pan[k]() : docs[n].secs.map((s, i) => fold(s.title, md(s.lines), !i, count(s))).join(''))])];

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
.mine{background:var(--lime);border-radius:16px;padding:22px 24px;align-self:start}.mine ul{list-style:none;margin:10px 0 0;padding:0}.mine li{padding:11px 0;border-top:1px solid #00463c26;font-size:17px;line-height:1.5}.mine li:first-child{border:0}.mine li b{display:block;font-weight:600}.mine li span{display:block;font-size:15px;line-height:1.55;margin:3px 0}.mine ul+h2{margin-top:22px}.go{display:block;font-size:14px}
.items a{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:5px 14px;padding:11px 0;border-bottom:1px solid var(--line);color:inherit;text-decoration:none}.items a:hover span{text-decoration:underline}.items small,.sec small,.task small{color:var(--mute);font-size:14px}
.items i{grid-column:1/-1;display:flex;gap:3px}.items i b{flex:1;height:8px;border-radius:2px;background:#d3ddd8}.items i b.d,.dot.d{background:var(--acc)}.items i b.m,.dot.m{background:var(--coral)}
.dot{display:inline-block;flex:none;width:10px;height:10px;border-radius:50%;background:#b7c5be}.key{font-size:14px;color:var(--mute);margin:12px 0 0}.key .dot{margin:0 4px 0 12px}.key .dot:first-child{margin-left:0}
.state>*{border-bottom:1px solid var(--line);padding:12px 0;margin:0}.state p{max-width:76ch}.state summary{list-style-position:outside;margin-left:18px}.state>p{padding-left:18px}.state details p{margin:8px 0 2px 18px;color:var(--mute)}
summary{cursor:pointer}summary:focus-visible,button:focus-visible,a:focus-visible{outline:3px solid var(--coral);outline-offset:2px}
.all{display:block;margin:0 0 12px auto;font:inherit;font-size:14px;font-weight:600;background:none;border:1px solid var(--line);border-radius:10px;min-height:44px;padding:0 14px;color:var(--ink);cursor:pointer}
.sec{border:1px solid var(--line);border-radius:14px;margin-bottom:12px}.sec>summary{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px 20px;list-style:none}.sec>summary::-webkit-details-marker,.task>summary::-webkit-details-marker{display:none}.sec>summary h2{font-size:18px;flex:1}.sec>summary::after{content:"";flex:none;width:9px;height:9px;border:solid var(--mute);border-width:0 2px 2px 0;transform:rotate(45deg)}.sec[open]>summary::after{transform:rotate(225deg)}
.body{padding:0 20px 18px}.body>p,.body>ul,.body>ol{max-width:78ch}.body li{margin:7px 0}.body ul,.body ol{padding-left:22px}.note{color:var(--mute)}main [role=tabpanel]>.note{max-width:78ch;margin:0 0 16px}
.task{border-top:1px solid var(--line)}.task>summary{display:grid;grid-template-columns:10px minmax(0,1fr) auto;gap:12px;align-items:baseline;padding:12px 0;list-style:none}.task small{max-width:15em;text-align:right}.task dl{display:grid;grid-template-columns:8em minmax(0,1fr);gap:8px 14px;margin:0 0 14px;padding:14px 16px;background:var(--card);border-radius:10px;font-size:15px}dt{color:var(--mute)}dd{margin:0}
.scroll{overflow-x:auto;margin:12px 0}table{border-collapse:collapse;width:100%;font-size:15px}th,td{text-align:left;vertical-align:top;padding:10px 14px 10px 0;border-bottom:1px solid var(--line)}th{color:var(--mute);font-size:14px}td:first-child{min-width:5.5em}
pre{margin:0;padding:16px;background:var(--card);border-radius:10px;font:14px/1.45 ui-monospace,Menlo,Consolas,"DejaVu Sans Mono",monospace;width:max-content;min-width:100%}pre i,pre u{display:inline-block;width:1ch;font-style:normal;text-decoration:none;white-space:nowrap}pre i{width:2ch}code{font:.9em/1.4 ui-monospace,Menlo,Consolas,monospace;background:var(--card);border-radius:4px;padding:1px 4px}.mark{font-size:13px;background:#fdebe6;color:#8f2b18;border-radius:5px;padding:1px 6px;white-space:normal}.id{white-space:nowrap}
.prin{background:var(--lime);border-radius:16px;padding:24px;margin-bottom:20px}.whytext{font-size:19px;font-weight:600;margin:0;max-width:62ch}.three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;margin-top:20px;border-top:1px solid #00463c33}.three ul{margin:0;padding-left:18px;font-size:15px}.three li{margin:6px 0}
:target,.hit{background:#fff6cf}
@media(max-width:800px){.two,.three{grid-template-columns:minmax(0,1fr);gap:28px}.three{gap:0}
.stack thead{display:none}.stack tr{display:block;padding:12px 0;border-bottom:1px solid var(--line)}.stack td{display:block;border:0;padding:3px 0}.stack td:first-child{font-weight:600}.stack td:not(:first-child)::before{content:attr(data-l);display:block;font-size:13px;color:var(--mute);margin-top:4px}.stack td:empty{display:none}
.task>summary{grid-template-columns:10px minmax(0,1fr)}.task small{grid-column:2;text-align:left;max-width:none}.task dl{grid-template-columns:minmax(0,1fr);gap:2px}.task dd{margin-bottom:8px}.sec>summary{padding:14px 16px}.body{padding:0 16px 14px}.mine{padding:20px}}`;
const js = `{const tabs=[...document.querySelectorAll('[role=tab]')],pans=[...document.querySelectorAll('[role=tabpanel]')];
const show=k=>{tabs.forEach(t=>{const on=t.dataset.k===k;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;if(on)t.scrollIntoView({block:'nearest',inline:'center'})});pans.forEach(p=>p.hidden=p.id!=='p-'+k);const w=document.getElementById('why1');if(w)w.hidden=k!=='now'};
const go=()=>{const h=location.hash.slice(1),el=h&&document.getElementById(h);document.querySelectorAll('.hit').forEach(e=>e.classList.remove('hit'));if(el&&el.closest('[role=tabpanel]')){show(el.closest('[role=tabpanel]').id.slice(2));for(let e=el;e;e=e.parentElement)if(e.tagName==='DETAILS')e.open=true;el.classList.add('hit');el.scrollIntoView({block:'center'})}else{show(tabs.some(t=>t.dataset.k===h)?h:'now');scrollTo(0,0)}};
tabs.forEach((t,i)=>{t.onclick=()=>{location.hash===('#'+t.dataset.k)?go():location.hash=t.dataset.k};t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=tabs[(i+d+tabs.length)%tabs.length];n.focus();n.click()}}});
document.querySelectorAll('.all').forEach(b=>b.onclick=()=>{const l=[...b.parentElement.querySelectorAll('.sec')],o=l.some(d=>!d.open);l.forEach(d=>d.open=o);b.textContent=o?'모두 접기':'모두 펼치기'});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash){e.preventDefault();go()}});
addEventListener('hashchange',go);go()}`;
const html = `<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} 한눈에</title>
<meta name="claude:search" content="프로젝트 문서를 탭으로 나눠 한 화면에서 보는 페이지. 할 일, 진행 상황, 이유와 원칙, 알아낸 것, 설계, 운영을 읽는다. 초록색 머리와 탭이 있는 프로젝트 현황판.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Noto+Sans+KR:wght@400;600;700&display=swap"><style>${css}</style></head><body>
<header><h1>${esc(title)}</h1>${tasks.length ? `<strong>할 일 ${tasks.length}개 중 ${doneN}개가 끝났고, 지금 ${esc(user)}가 할 일은 ${mineN()}개입니다.</strong>` : ''}${why ? `<p id="why1">${inline(why)}</p>` : ''}<small>${date ? date + ' 기준. ' : ''}문서에서 자동으로 만든 화면</small></header>
<nav><div role="tablist">${tabs.map(([k, t]) => `<button role="tab" id="t-${k}" data-k="${k}" aria-controls="p-${k}">${t}</button>`).join('')}</div></nav>
<main>${tabs.map(([k, , b]) => `<div role="tabpanel" id="p-${k}" aria-labelledby="t-${k}"${k === 'now' ? '' : ' hidden'}>${k === 'now' ? '' : '<button class="all" type="button">모두 펼치기</button>'}${b}</div>`).join('\n')}</main>
<script>${js}</script></body></html>
`;
fs.writeFileSync(out, html);
console.log(`${out}: ${tabs.length} tabs, ${tasks.length} tasks (${doneN} done), ${items.length} items, ${mineN()} for ${user}`);
