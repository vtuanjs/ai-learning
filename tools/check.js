#!/usr/bin/env node
// Validate course sources.
//   node tools/check.js                 everything (en, vi, upd, test)
//   node tools/check.js 3               chapter 3 only (lessons + meta, en + vi + upd)
//   node tools/check.js 5-1a 5-1b       single lessons
//   node tools/check.js --no-vi ...     skip the Vietnamese comparison (EN-only check)
// Errors (exit 1) are structural: VI must mirror EN exactly except for text.
// Warnings flag likely problems: untranslated text, lost tags, over-long labels.
'use strict';
const fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, '..', 'src');
const args = process.argv.slice(2), noVi = args.includes('--no-vi');
const want = args.filter(a => !a.startsWith('--'));
const errs = [], warns = [];
const E = (w, m) => errs.push(w + ': ' + m), W = (w, m) => warns.push(w + ': ' + m);
const rd = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { if (fs.existsSync(f)) E(path.relative(SRC, f), 'bad JSON: ' + e.message); return null; } };
const dg = rd(path.join(SRC, 'dg.json')) || {};

const KIND = { Problem: 'Vấn đề', Technique: 'Kỹ thuật', Solution: 'Giải pháp', Pitfall: 'Bẫy', Example: 'Ví dụ', Concept: 'Khái niệm', Summary: 'Tóm tắt', 'Update 2026': 'Cập nhật 2026' };
const LV = { Beginner: 'Cơ bản', Intermediate: 'Trung cấp', Advanced: 'Nâng cao' };
const TONES = ['good', 'bad', 'pu', 'or', 'bl', 'mid', 'te'], COLS = ['ae', 'am', 'rd', 'bl', 'pu', 'or', 'te', 'mu', 'ink'];
const VN = /[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/i;
const strip = s => String(s).replace(/<[^>]+>/g, '');
const words = s => strip(s).split(/\s+/).filter(Boolean).length;
const tags = s => (String(s).match(/<\/?(b|i|code|sub|sup|br)\b/g) || []).sort().join(',');
const isStr = x => typeof x === 'string';

// ---- scene validation (shape only) ----
const hiOk = (h, n) => h == null || h === 'all' || (Number.isInteger(h) && h >= 0 && h < n) || (Array.isArray(h) && h.every(i => (Number.isInteger(i) && i >= 0 && i < n) || isStr(i)));
function scene(w, s, nodes) {
  if (!s || typeof s !== 'object') return E(w, 'missing scene s');
  const need = (c, m) => { if (!c) E(w, `scene ${s.sc}: ${m}`); };
  switch (s.sc) {
    case 'graph': break;
    case 'term': need(Array.isArray(s.lines) && s.lines.length, 'lines[]'); (s.lines || []).forEach(l => need(isStr(l) || (Array.isArray(l) && isStr(l[0]) && ['ok', 'no', 'wa', 'hi', 'c', 'dim', ''].includes(l[1])), 'line must be "text" or ["text","ok|no|wa|hi|c|dim"]')); break;
    case 'table': need(Array.isArray(s.h) && s.h.length >= 2, 'h[] headers'); need(Array.isArray(s.r) && s.r.length, 'r[][] rows'); (s.r || []).forEach((r, i) => need(Array.isArray(r) && r.length === (s.h || []).length, `row ${i} has ${r && r.length} cells, headers ${(s.h || []).length}`)); need(hiOk(s.hi, (s.r || []).length), 'hi'); break;
    case 'cards': need([2, 3, 4].includes(s.n), 'n must be 2|3|4'); need(Array.isArray(s.items) && s.items.length >= 2 && s.items.length <= 8, 'items[2..8]'); (s.items || []).forEach(c => { need(isStr(c.h), 'item.h'); need(isStr(c.p) || Array.isArray(c.li), 'item.p or item.li'); need(!c.t || TONES.includes(c.t), 'item.t tone ' + TONES.join('|')); }); break;
    case 'ba': need(isStr(s.a) && isStr(s.b), 'a and b text'); ['at', 'bt'].forEach(k => need(s[k] == null || Array.isArray(s[k]), k + ' must be array')); break;
    case 'layers': case 'tline': need(Array.isArray(s.items) && s.items.length >= 2, 'items[] of [title, small]'); (s.items || []).forEach(it => need(Array.isArray(it) && isStr(it[0]), 'item [title, small]')); need(hiOk(s.hi, (s.items || []).length), 'hi'); break;
    case 'bars': need(Array.isArray(s.items) && s.items.length, 'items[]'); (s.items || []).forEach(b => { need(isStr(b.n) && typeof b.v === 'number' && isStr(b.t), 'bar {n, v:number, t}'); need(!b.c || COLS.includes(b.c), 'bar.c color'); }); if (s.max != null) need(typeof s.max === 'number', 'max number'); break;
    case 'quad': need(isStr(s.x) && isStr(s.y), 'x,y axis labels'); need(Array.isArray(s.cells) && s.cells.length === 4, 'cells[4] of [h,p,tone]'); break;
    case 'cycle': need(isStr(s.c), 'c center label'); need(Array.isArray(s.items) && s.items.length === 4, 'items[4] of [title, small]'); break;
    case 'meter': need(isStr(s.o), 'o title'); need(Array.isArray(s.krs) && s.krs.length, 'krs[]'); (s.krs || []).forEach(k => need(isStr(k.n) && (k.s == null || typeof k.s === 'number'), 'kr {n, s:0..1}')); break;
    default: E(w, 'unknown scene type ' + s.sc);
  }
}
function sameShape(w, a, b) { // EN scene vs VI scene: same type and same dimensions; term lines identical
  if (!a || !b) return;
  if (a.sc !== b.sc) return E(w, `scene type EN=${a.sc} VI=${b.sc}`);
  const len = (x, k) => (x[k] || []).length;
  if (a.sc === 'term') { if (JSON.stringify(a.lines) !== JSON.stringify(b.lines)) E(w, 'term lines must be identical to EN (code is not translated)'); }
  for (const k of ['items', 'r', 'h', 'cells', 'krs', 'at', 'bt']) if (len(a, k) !== len(b, k)) E(w, `scene ${k} length EN=${len(a, k)} VI=${len(b, k)}`);
  for (const k of ['n', 'hi', 'max', 'bad', 'on', 'flat', 'mark']) if (JSON.stringify(a[k]) !== JSON.stringify(b[k]) && k !== 'mark') E(w, `scene ${k} differs`);
  if (a.sc === 'bars') a.items.forEach((x, i) => { const y = b.items[i] || {}; if (x.v !== y.v || x.c !== y.c) E(w, `bar ${i} value/color differs`); });
}
function gsCheck(w, g, ids) {
  if (!g) return;
  for (const k of ['a', 'd', 'm']) (g[k] || []).forEach(id => { if (!ids.has(id)) E(w, `gs.${k} unknown id ${id}`); });
  Object.keys(g.bd || {}).forEach(id => { if (!ids.has(id)) E(w, `gs.bd unknown id ${id}`); });
}

// ---- text comparison helpers ----
function txt(w, en, vi, o = {}) {
  if (!isStr(vi) || (!vi.trim() && en.trim())) return E(w, 'missing text');
  if (tags(en) !== tags(vi)) W(w, `HTML tags differ EN[${tags(en)}] VI[${tags(vi)}]`);
  if (!o.free && words(en) >= 4 && strip(en) === strip(vi)) W(w, 'identical to EN (untranslated?)');
  else if (!o.free && words(en) >= 6 && !VN.test(vi)) W(w, 'no Vietnamese diacritics (untranslated?)');
  if (o.max && strip(vi).length > o.max) W(w, `too long (${strip(vi).length} > ${o.max}): ${strip(vi)}`);
  const nums = s => (strip(s).match(/\d+(?:[.,]\d+)*/g) || []).filter(n => n.length > 1 || /\d{2,}/.test(n)).sort().join(' ');
  if (!o.free && nums(en) !== nums(vi)) W(w, `numbers differ EN[${nums(en)}] VI[${nums(vi)}]`);
}
function arr(w, en, vi, o) { if (!Array.isArray(vi) || vi.length !== (en || []).length) return E(w, `array length EN=${(en || []).length} VI=${Array.isArray(vi) ? vi.length : 'none'}`); en.forEach((x, i) => txt(w + `[${i}]`, x, vi[i], o)); }
function sceneText(w, a, b) { // compare visible strings of two scenes
  const walk = (x, y, p) => {
    if (isStr(x)) { if (a.sc !== 'term') txt(w + p, x, y, { free: x.length < 40 }); return; }
    if (Array.isArray(x)) { (x || []).forEach((v, i) => walk(v, (y || [])[i], p + `[${i}]`)); return; }
    if (x && typeof x === 'object') for (const k of Object.keys(x)) if (!['sc', 't', 'c', 'tc', 'n'].includes(k) || (k === 'n' && isStr(x.n))) walk(x[k], (y || {})[k], p + '.' + k);
  };
  walk(a, b, '');
}

// ---- lesson ----
function lesson(id, lang) {
  const f = path.join(SRC, lang, id + '.json'), L = rd(f);
  if (!L) { E(`${lang}/${id}`, 'missing file'); return null; }
  const w = `${lang}/${id}`, g = dg[id];
  if (!g) E(w, 'no diagram geometry in dg.json');
  const ids = new Set([...(g ? g.nodes : []), ...(g ? g.edges : []), ...(g ? g.groups : [])].map(x => x.id));
  if (L.id !== id) E(w, 'id mismatch');
  ['t', 'sub'].forEach(k => { if (!isStr(L[k]) || !L[k]) E(w, 'missing ' + k); });
  if (!Array.isArray(L.steps) || L.steps.length < 3) E(w, 'steps[] missing');
  (L.steps || []).forEach((s, i) => {
    const sw = `${w} step ${i + 1}`;
    if (!isStr(s.t) || !s.t) E(sw, 'missing t');
    if (!Array.isArray(s.b) || !s.b.length) E(sw, 'missing b[]');
    scene(sw, s.s);
    if (s.s && s.s.sc === 'graph' && !s.gs) E(sw, 'graph scene needs gs');
    gsCheck(sw, s.gs, ids);
    if (lang === 'en' && !KIND[s.k]) E(sw, 'unknown kind ' + s.k);
    if (lang === 'vi' && !Object.values(KIND).includes(s.k)) E(sw, 'unknown VI kind ' + s.k);
  });
  const last = (L.steps || [])[L.steps.length - 1];
  if (last && !['Summary', 'Tóm tắt'].includes(last.k)) W(w, 'last step is not a Summary');
  return L;
}
function compareLesson(id) {
  const en = lesson(id, 'en'); if (noVi) return;
  const vi = lesson(id, 'vi'); if (!en || !vi) return;
  const w = 'vi/' + id;
  for (const k of ['m', 'min', 'pg']) if (en[k] !== vi[k]) E(w, `${k} must equal EN (${en[k]})`);
  if (LV[en.lv] !== vi.lv) E(w, `lv must be ${LV[en.lv]}`);
  txt(w + ' t', en.t, vi.t, { free: true, max: 60 }); txt(w + ' sub', en.sub, vi.sub);
  if ((en.chips || []).length !== (vi.chips || []).length) E(w, 'chips length');
  (en.chips || []).forEach((c, i) => { const v = (vi.chips || [])[i] || []; txt(w + ` chip ${i}`, c[0], v[0], { free: true, max: 30 }); if (strip(c[1]).match(/\d/) && !strip(v[1] || '').match(/\d/)) W(w + ` chip ${i}`, 'value lost its number'); });
  arr(w + ' learn', en.learn, vi.learn);
  const gk = (o, k) => Object.keys((o.gt || {})[k] || {}).sort().join();
  for (const k of ['n', 'e', 'g']) if (gk(en, k) !== gk(vi, k)) E(w, `gt.${k} keys differ`);
  for (const [nid, [lab, sub]] of Object.entries((vi.gt || {}).n || {})) {
    (lab || '').split('\n').forEach(x => { if (x.length > 16) W(w, `node ${nid} label line too long (${x.length} > 16): ${x}`); });
    if ((sub || '').length > 26) W(w, `node ${nid} sub too long (${sub.length} > 26): ${sub}`);
    if (!!(en.gt.n[nid] || [])[1] !== !!sub) W(w, `node ${nid} sub presence differs`);
  }
  for (const [eid, lab] of Object.entries((vi.gt || {}).e || {})) if (lab.length > 22) W(w, `edge ${eid} label too long (${lab.length} > 22): ${lab}`);
  if ((en.steps || []).length !== (vi.steps || []).length) return E(w, `steps EN=${en.steps.length} VI=${vi.steps.length}`);
  en.steps.forEach((a, i) => {
    const b = vi.steps[i], sw = `${w} step ${i + 1}`;
    if (KIND[a.k] !== b.k) E(sw, `k must be "${KIND[a.k]}" (EN ${a.k})`);
    txt(sw + ' t', a.t, b.t, { free: true, max: 70 });
    txt(sw + ' sh', a.sh, b.sh, { free: true, max: 16 });
    if (!!a.p !== !!b.p) E(sw, 'p (problem) presence differs'); else if (a.p) txt(sw + ' p', a.p, b.p);
    if (!!a.key !== !!b.key) E(sw, 'key presence differs'); else if (a.key) txt(sw + ' key', a.key, b.key);
    arr(sw + ' b', a.b, b.b);
    if (JSON.stringify((a.ch || []).map(x => x[0])) !== JSON.stringify((b.ch || []).map(x => x[0]))) E(sw, 'ch (changes) markers differ');
    else (a.ch || []).forEach((x, j) => txt(sw + ` ch${j}`, x[1], b.ch[j][1], { free: true }));
    if (JSON.stringify(a.cv) !== JSON.stringify(b.cv) && !(a.cv && b.cv && a.cv.length === b.cv.length)) E(sw, 'cv differs');
    if (!!a.gs !== !!b.gs) E(sw, 'gs presence differs');
    else if (a.gs) {
      for (const k of ['a', 'd', 'm']) if (JSON.stringify(a.gs[k]) !== JSON.stringify(b.gs[k])) E(sw, `gs.${k} must equal EN`);
      if (Object.keys(a.gs.bd || {}).sort().join() !== Object.keys(b.gs.bd || {}).sort().join()) E(sw, 'gs.bd keys must equal EN');
      for (const [k, v] of Object.entries(b.gs.bd || {})) if (v.length > 28) W(sw, `badge ${k} too long (${v.length} > 28): ${v}`);
    }
    sameShape(sw, a.s, b.s);
    if (a.s && b.s && a.s.sc === b.s.sc && a.s.sc !== 'graph') sceneText(sw + ' scene', a.s, b.s);
    if (JSON.stringify(a.src || null) !== JSON.stringify(b.src || null)) E(sw, 'src differs');
  });
}

// ---- chapter meta ----
function meta(n) {
  const nn = 'ch' + String(n).padStart(2, '0');
  const en = rd(path.join(SRC, 'en', nn + '.json'));
  if (!en) return E('en/' + nn, 'missing');
  (en.refs || []).forEach((r, i) => { if (!isStr(r) || r.length < 10) E(`en/${nn} refs[${i}]`, 'bad ref'); });
  en.quiz.forEach((q, i) => { if (!(q.a >= 0 && q.a < q.o.length)) E(`en/${nn} quiz ${i + 1}`, 'answer index'); });
  if (noVi) return en;
  const vi = rd(path.join(SRC, 'vi', nn + '.json'));
  if (!vi) { E('vi/' + nn, 'missing'); return en; }
  const w = 'vi/' + nn;
  if (vi.n !== en.n || JSON.stringify(vi.lessons) !== JSON.stringify(en.lessons)) E(w, 'n/lessons must equal EN');
  txt(w + ' name', en.name, vi.name, { free: true, max: 24 }); txt(w + ' full', en.full, vi.full, { free: true });
  if ((vi.quiz || []).length !== en.quiz.length) E(w, 'quiz length'); else en.quiz.forEach((q, i) => {
    const v = vi.quiz[i], qw = `${w} quiz ${i + 1}`;
    if (v.a !== q.a) E(qw, 'answer index must equal EN');
    txt(qw + ' q', q.q, v.q); arr(qw + ' o', q.o, v.o, { free: true }); txt(qw + ' e', q.e, v.e);
  });
  arr(w + ' thought', en.thought, vi.thought);
  if ((vi.cards || []).length !== en.cards.length) E(w, 'cards length'); else en.cards.forEach((c, i) => { txt(`${w} card ${i + 1} f`, c.f, vi.cards[i].f, { free: true }); txt(`${w} card ${i + 1} b`, c.b, vi.cards[i].b); });
  if ((vi.refs || []).length !== (en.refs || []).length) E(w, `refs length EN=${(en.refs || []).length} VI=${(vi.refs || []).length}`);
  return en;
}

// ---- research updates: src/upd/chNN.json = [{l, src:[[text,url]], en:{step}, vi:{step}}] ----
function upd(n) {
  const nn = 'ch' + String(n).padStart(2, '0'), f = path.join(SRC, 'upd', nn + '.json');
  if (!fs.existsSync(f)) return;
  const U = rd(f); if (!Array.isArray(U)) return E('upd/' + nn, 'must be an array');
  U.forEach((u, i) => {
    const w = `upd/${nn}[${i}] ${u.l}`;
    if (!fs.existsSync(path.join(SRC, 'en', u.l + '.json'))) E(w, 'unknown lesson ' + u.l);
    if (!Array.isArray(u.src) || !u.src.length) E(w, 'src[] required'); else u.src.forEach(s => { if (!Array.isArray(s) || !isStr(s[0]) || !/^https?:\/\//.test(s[1] || '')) E(w, 'src item must be ["citation", "https://…"]'); });
    const g = dg[u.l], ids = new Set([...(g ? g.nodes : []), ...(g ? g.edges : [])].map(x => x.id));
    for (const lg of ['en', 'vi']) {
      const s = u[lg]; if (!s) { E(w, 'missing ' + lg); continue; }
      if (s.k !== (lg === 'en' ? 'Update 2026' : 'Cập nhật 2026')) E(w, `${lg}.k must be ${lg === 'en' ? 'Update 2026' : 'Cập nhật 2026'}`);
      if (!isStr(s.t) || !Array.isArray(s.b) || !s.b.length) E(w, lg + ' needs t and b[]');
      scene(`${w} ${lg}`, s.s); if (s.s && s.s.sc === 'graph' && !s.gs) E(w, lg + ' graph scene needs gs'); gsCheck(`${w} ${lg}`, s.gs, ids);
    }
    if (u.en && u.vi) {
      sameShape(w, u.en.s, u.vi.s); arr(w + ' b', u.en.b, u.vi.b);
      if (!!u.en.key !== !!u.vi.key) E(w, 'key presence differs');
      if (u.en.s && u.vi.s && u.en.s.sc !== 'graph') sceneText(w + ' scene', u.en.s, u.vi.s);
    }
  });
}

// ---- self-test: src/test.json = {en:{...}, vi:{...}} ----
function test() {
  const f = path.join(SRC, 'test.json'); if (!fs.existsSync(f)) return;
  const T = rd(f); if (!T) return;
  const all = new Set(fs.readdirSync(path.join(SRC, 'en')).filter(x => !x.startsWith('ch')).map(x => x.replace('.json', '')));
  for (const lg of ['en', 'vi']) {
    const t = T[lg], w = 'test.' + lg; if (!t) { E(w, 'missing'); continue; }
    const ks = new Set((t.TD || []).map(d => d.k));
    if (ks.size < 3) E(w, 'TD needs 3-5 areas');
    (t.TD || []).forEach(d => { ['k', 'n', 's', 'd'].forEach(k => { if (!isStr(d[k])) E(w, `TD ${d.k} missing ${k}`); }); if ((d.lv || []).length !== 3) E(w, `TD ${d.k} lv[3]`); if (!(d.tips || []).length) E(w, `TD ${d.k} tips`); (d.ls || []).forEach(id => { if (!all.has(id)) E(w, `TD ${d.k} unknown lesson ${id}`); }); });
    (t.T1 || []).forEach((x, i) => { if (!ks.has(x[0]) || !isStr(x[1]) || ![0, 1].includes(x[2])) E(w, `T1[${i}] must be [area, text, 0|1]`); });
    (t.T2 || []).forEach((x, i) => { if (!ks.has(x.d) || !isStr(x.q) || !isStr(x.e) || (x.o || []).length !== 4 || !x.o.some(o => o[1] === 3)) E(w, `T2[${i}] must be {d,q,o:[[text,0..3]x4] with one 3,e}`); });
    for (const k of ['LK', 'SJL', 'TL', 'TS']) if (!Array.isArray(t[k])) E(w, 'missing ' + k);
    if (!isStr(t.TDISC)) E(w, 'missing TDISC');
  }
  if (T.en && T.vi) {
    if ((T.en.T1 || []).length !== (T.vi.T1 || []).length || (T.en.T2 || []).length !== (T.vi.T2 || []).length) E('test', 'EN/VI question counts differ');
    (T.en.T2 || []).forEach((x, i) => { const y = (T.vi.T2 || [])[i]; if (y && JSON.stringify(x.o.map(o => o[1])) !== JSON.stringify(y.o.map(o => o[1]))) E('test', `T2[${i}] scores differ EN/VI`); });
  }
}

// ---- run ----
const chs = fs.readdirSync(path.join(SRC, 'en')).filter(f => /^ch\d+\.json$/.test(f)).map(f => +f.slice(2, 4)).sort((a, b) => a - b);
const lessonIds = n => (rd(path.join(SRC, 'en', 'ch' + String(n).padStart(2, '0') + '.json')) || { lessons: [] }).lessons;
if (!want.length) { for (const n of chs) { meta(n); lessonIds(n).forEach(compareLesson); upd(n); } test(); }
else for (const a of want) { if (/^\d+$/.test(a)) { meta(+a); lessonIds(+a).forEach(compareLesson); upd(+a); } else if (a === 'test') test(); else compareLesson(a); }

const show = (h, a, max) => { if (!a.length) return; console.log(`\n${h} (${a.length})`); a.slice(0, max).forEach(x => console.log('  ' + x)); if (a.length > max) console.log(`  … ${a.length - max} more`); };
show('ERRORS', errs, 200); show('WARNINGS', warns, 150);
console.log(`\n${errs.length} errors, ${warns.length} warnings`);
process.exit(errs.length ? 1 : 0);
