#!/usr/bin/env node
// One-off migration: course/data/chNN.js (old app) -> src/ (smart-format JSON).
//   src/dg.json            diagram geometry, shared by both languages, keyed by lesson id
//   src/en/<id>.json       one lesson (text + step scenes), English
//   src/en/chNN.json       chapter meta: module name, quiz, thought questions, flashcards, refs
// Usage: node tools/extract.js   (refuses to overwrite src/en unless --force)
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const OLD = path.join(ROOT, 'course/data');
const OUT = path.join(ROOT, 'src');
if (fs.existsSync(path.join(OUT, 'en')) && !process.argv.includes('--force')) { console.error('src/en exists; pass --force'); process.exit(1); }

const chs = [];
global.COURSE = { register(c) { chs.push(c); } };
for (const f of fs.readdirSync(OLD).filter(f => /^ch\d+\.js$/.test(f)).sort()) require(path.join(OLD, f));
chs.sort((a, b) => a.num - b.num);

const esc = s => String(s == null ? '' : s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
const lid = id => id.replace('.', '-');

// corpus casing for chip labels ("MCP RELEASED" -> "MCP released", "OPUS 4" -> "Opus 4")
const corpus = {};
for (const c of chs) for (const l of c.lessons) for (const s of l.steps) for (const p of [s.title, ...(s.body || []), s.key || '']) {
  for (const w of String(p).match(/[A-Za-z][A-Za-z0-9.\-]*/g) || []) { const k = w.toLowerCase(); (corpus[k] = corpus[k] || {})[w] = (corpus[k][w] || 0) + 1; }
}
function caseWord(w) {
  const m = w.match(/^([^A-Za-z0-9]*)([A-Za-z0-9][A-Za-z0-9.\-]*?)([^A-Za-z0-9]*)$/);
  if (!m) return w.toLowerCase();
  const [, a, core, b] = m, forms = corpus[core.toLowerCase()];
  if (!forms) return a + (/[a-z]/.test(core) ? core : (core.length <= 4 && /[A-Z]/.test(core) ? core : core.toLowerCase())) + b;
  const best = Object.entries(forms).sort((x, y) => y[1] - x[1])[0][0];
  // prefer an all-caps form if the corpus uses it (acronyms); else the most common non-sentence-start form
  const caps = forms[core.toUpperCase()] || 0, low = forms[core.toLowerCase()] || 0;
  if (caps >= low && caps > 0) return a + core.toUpperCase() + b;
  return a + (low ? core.toLowerCase() : best) + b;
}
const CHIP_FIX = { 'React stages': 'ReAct stages', 'Iterations W/ TODO': 'Iterations w/ TODO', 'SKILL.md BODY': 'SKILL.md body', 'Opus 4 W/ retrieval': 'Opus 4 w/ retrieval',
  'IMPL techniques': 'Impl. techniques', 'SINGLE-RUN p': 'Single-run p', 'RE-Bench 2H': 'RE-Bench 2h', 'Τ³-voice #1': 'τ³-voice #1', 'OP categories': 'Op categories',
  'Llm-as-env levels': 'LLM-as-env levels', 'COMM mechanisms': 'Comm mechanisms', 'MetaGPT ROLES': 'MetaGPT roles', 'K&k target': 'K&K target' };
function chipLabel(label) {
  const r = chipLabel0(label); return CHIP_FIX[r] || r;
}
function chipLabel0(label) {
  if (/[a-z]/.test(label)) return label; // already mixed case (e.g. "SKILL.md BODY" handled below)
  const out = label.split(/(\s+)/).map(t => /\s/.test(t) ? t : caseWord(t)).join('');
  return out.charAt(0).toUpperCase() + out.slice(1);
}

const KIND_EN = { PROBLEM: 'Problem', TECHNIQUE: 'Technique', SOLUTION: 'Solution', PITFALL: 'Pitfall', EXAMPLE: 'Example', CONCEPT: 'Concept', RECAP: 'Summary' };
const LV = { Beginner: 'Beginner', Intermediate: 'Intermediate', Advanced: 'Advanced' };
const termLines = code => String(code).split('\n').map(l => {
  const t = l.trim();
  return /^(#|\/\/|--|\/\*|\*)/.test(t) ? [esc(l), 'c'] : esc(l);
});

// pretty JSON, but arrays without objects stay on one line
function J(v, ind = '') {
  if (Array.isArray(v)) {
    if (v.every(x => x === null || typeof x !== 'object' || (Array.isArray(x) && x.every(y => typeof y !== 'object')))) return JSON.stringify(v);
    return '[\n' + v.map(x => ind + ' ' + J(x, ind + ' ')).join(',\n') + '\n' + ind + ']';
  }
  if (v && typeof v === 'object') {
    const ks = Object.keys(v); if (!ks.length) return '{}';
    if (ks.every(k => typeof v[k] !== 'object' || v[k] === null) && JSON.stringify(v).length < 110) return JSON.stringify(v);
    return '{\n' + ks.map(k => ind + ' ' + JSON.stringify(k) + ': ' + J(v[k], ind + ' ')).join(',\n') + '\n' + ind + '}';
  }
  return JSON.stringify(v);
}
module.exports = { J };
const dg = {};
fs.mkdirSync(path.join(OUT, 'en'), { recursive: true });
let nL = 0, nS = 0;
for (const c of chs) {
  const ids = [];
  for (const l of c.lessons) {
    const id = lid(l.id); ids.push(id); nL++;
    const d = l.diagram || {};
    dg[id] = {
      nodes: (d.nodes || []).map(n => ({ id: n.id, icon: n.icon, kind: n.kind, shape: n.shape, x: n.x, y: n.y, w: n.w, h: n.h, at: n.at })),
      edges: (d.edges || []).map(e => ({ id: e.id, from: e.from, to: e.to, style: e.style, bend: e.bend, at: e.at })),
      groups: (d.groups || []).map(g => ({ id: g.id, x: g.x, y: g.y, w: g.w, h: g.h, at: g.at }))
    };
    const gt = { n: {}, e: {}, g: {} };
    (d.nodes || []).forEach(n => { gt.n[n.id] = [n.label || '', n.sub || '']; });
    (d.edges || []).forEach(e => { if (e.label) gt.e[e.id] = e.label; });
    (d.groups || []).forEach(g => { if (g.label) gt.g[g.id] = g.label; });
    const steps = l.steps.map(s => {
      nS++;
      const o = { k: KIND_EN[s.tag] || s.tag, sh: s.short || '', t: md(s.title) };
      if (s.problem) o.p = md(s.problem);
      o.b = (s.body || []).map(md);
      if (s.key) o.key = md(s.key);
      if (s.changes && s.changes.length) o.ch = s.changes.map(x => [x.t, md(x.text)]);
      if (s.stats) o.cv = s.stats;
      o.gs = { a: s.active || [], d: s.down || [], m: s.dim || [], bd: Object.fromEntries(Object.entries(s.badges || {}).map(([k, v]) => [k, v])) };
      if (s.code) o.s = { sc: 'term', title: '', lines: termLines(s.code) };
      else if (s.tag === 'RECAP' && s.pst && s.pst.length) o.s = { sc: 'table', h: ['Problem', 'Technique / solution'], r: s.pst.map(r => r.map(md)) };
      else o.s = { sc: 'graph' };
      return o;
    });
    const out = {
      id, m: c.num, t: md(l.title), sub: md(l.subtitle), min: l.minutes, lv: LV[l.level] || l.level, pg: l.pages,
      chips: (l.stats || []).map(s => [chipLabel(s.label), String(s.value)]),
      learn: (l.learn || []).map(md), gt, steps
    };
    fs.writeFileSync(path.join(OUT, 'en', id + '.json'), J(out) + '\n');
  }
  const p = c.practice || {};
  const meta = {
    n: c.num, name: c.title, full: c.fullTitle, lessons: ids,
    quiz: (p.quiz || []).map(q => ({ q: md(q.q), o: q.options.map(md), a: q.answer, e: md(q.why) })),
    thought: (p.thought || []).map(md),
    cards: (c.cheatsheet || []).map(x => ({ f: md(x.term), b: md(x.def) })),
    refs: []
  };
  fs.writeFileSync(path.join(OUT, 'en', 'ch' + String(c.num).padStart(2, '0') + '.json'), J(meta) + '\n');
}
fs.writeFileSync(path.join(OUT, 'dg.json'), JSON.stringify(dg) + '\n');
console.log(`extracted ${chs.length} chapters, ${nL} lessons, ${nS} steps -> src/en, src/dg.json`);
