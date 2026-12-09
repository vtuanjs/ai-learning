#!/usr/bin/env node
/*
 * Restructure lessons as Problem → Technique → Solution from a plan file, without losing content.
 *
 *   node tools/pst.js plans/ch02.json          apply (writes data/chNN.js)
 *   node tools/pst.js plans/ch02.json --dry    validate only
 *
 * Plan file: { "chapter": 2, "lessons": [ { "id": "2.3", "steps": [ ...entries ] } ] }
 * Each entry is either
 *   { "from": 4, ...patch }          an old step (1-based), or
 *   { "from": [4, 5], ...patch }     several old steps merged in that order, or
 *   { "new": { title, short, tag, body, key?, active?, badges? } }   a new step (e.g. the opening PROBLEM)
 * Patch fields (all optional): title, short, tag, problem, changes, pst, body, key, active, dim, down, badges.
 *   body / key, if given, must still contain every original paragraph / key verbatim (checked).
 *   pst: [["problem", "technique or solution"], ...]  the problem → solution table, used on the RECAP step.
 *
 * Checks (any failure → nothing is written):
 *   every old step used exactly once; every original paragraph, key and code block present verbatim;
 *   6–13 steps; first step tag PROBLEM; last step RECAP with a pst table; every technique/solution step has a problem line;
 *   tags from the allowed set; ids referenced by a step exist (diagram reveal order is recomputed to fit).
 */
const fs = require('fs');
const path = require('path');

const TAGS = new Set(['PROBLEM', 'TECHNIQUE', 'SOLUTION', 'PITFALL', 'EXAMPLE', 'CONCEPT', 'RECAP']);
const NEEDS_PROBLEM = new Set(['TECHNIQUE', 'SOLUTION', 'CONCEPT']);
const clone = o => JSON.parse(JSON.stringify(o));
const jsonText = t => JSON.stringify(t).slice(1, -1);

function loadChapter(num) {
  const file = path.join(__dirname, '../data/ch' + String(num).padStart(2, '0') + '.js');
  let ch; global.COURSE = { register(c) { ch = c; } };
  delete require.cache[require.resolve(file)];
  require(file);
  return { file, ch };
}

function refsOf(s) {
  return [...(s.active || []), ...(s.down || []), ...(s.dim || []), ...Object.keys(s.badges || {})];
}

function applyLesson(lesson, plan) {
  const errs = [];
  const old = lesson.steps.map(clone);
  const used = new Map();
  const newSteps = [];
  const origin = [];            // for each new step: list of old step numbers it came from

  plan.steps.forEach((ent, i) => {
    if (ent.new) {
      const s = clone(ent.new);
      newSteps.push(s); origin.push([]);
      return;
    }
    const from = [].concat(ent.from);
    from.forEach(k => {
      if (!old[k - 1]) errs.push(`entry ${i + 1}: no old step ${k}`);
      used.set(k, (used.get(k) || 0) + 1);
    });
    const parts = from.map(k => clone(old[k - 1] || {}));
    const s = parts[0];
    if (parts.length > 1) {
      s.body = parts.flatMap(p => p.body || []);
      const keys = parts.map(p => p.key).filter(Boolean);
      if (keys.length) s.key = keys[0];
      keys.slice(1).forEach(k => s.body.push('**Key idea:** ' + k));
      const codes = parts.map(p => p.code).filter(Boolean);
      if (codes.length) s.code = codes.join('\n\n');
      ['active', 'down', 'dim'].forEach(f => { const u = [...new Set(parts.flatMap(p => p[f] || []))]; if (u.length) s[f] = u; else delete s[f]; });
      const badges = Object.assign({}, ...parts.map(p => p.badges || {}));
      if (Object.keys(badges).length) s.badges = badges;
      const changes = parts.flatMap(p => p.changes || []);
      if (changes.length) s.changes = changes; else delete s.changes;
      const stats = [];
      parts.forEach(p => (p.stats || []).forEach((v, j) => { if (v != null) stats[j] = v; }));
      if (stats.length) s.stats = Array.from(stats, v => v === undefined ? null : v); else delete s.stats;
    }
    for (const f of ['title', 'short', 'tag', 'problem', 'changes', 'pst', 'body', 'key', 'active', 'dim', 'down', 'badges']) {
      if (f in ent) { if (ent[f] === null) delete s[f]; else s[f] = clone(ent[f]); }
    }
    newSteps.push(s); origin.push(from);
  });

  old.forEach((_, i) => {
    const n = used.get(i + 1) || 0;
    if (n !== 1) errs.push(`old step ${i + 1} used ${n} times`);
  });

  // content coverage
  const text = JSON.stringify(newSteps);
  old.forEach((s, i) => [...(s.body || []), s.key, s.code].filter(Boolean).forEach(t => {
    if (!text.includes(jsonText(t))) errs.push(`old step ${i + 1} lost text: “${t.slice(0, 70)}…”`);
  }));

  // shape
  if (newSteps.length < 6 || newSteps.length > 13) errs.push(`${newSteps.length} steps (want 6–13)`);
  newSteps.forEach((s, i) => {
    if (!s.title || !s.short) errs.push(`step ${i + 1}: needs title and short`);
    if (s.title && s.title.length > 48) errs.push(`step ${i + 1}: title over 48 chars`);
    if (s.short && s.short.length > 14) errs.push(`step ${i + 1}: short over 14 chars`);
    if (!TAGS.has(s.tag)) errs.push(`step ${i + 1}: tag ${s.tag} not allowed`);
    if (!(s.body || []).length) errs.push(`step ${i + 1}: empty body`);
    if (NEEDS_PROBLEM.has(s.tag) && !s.problem) errs.push(`step ${i + 1} (${s.tag}): needs a problem line`);
    if (s.problem && s.problem.length > 160) errs.push(`step ${i + 1}: problem line over 160 chars`);
  });
  if (newSteps[0] && newSteps[0].tag !== 'PROBLEM') errs.push('first step must be PROBLEM');
  const last = newSteps[newSteps.length - 1];
  if (!last || last.tag !== 'RECAP') errs.push('last step must be RECAP');
  else if (!Array.isArray(last.pst) || last.pst.length < 2 || last.pst.some(r => !Array.isArray(r) || r.length !== 2 || !r[0] || !r[1]))
    errs.push('RECAP needs pst: [[problem, solution], …] with ≥2 rows');

  // diagram reveal order: map each element's old reveal step to its new position, then pull it earlier if a step needs it sooner
  const dg = lesson.diagram || {};
  const all = [...(dg.nodes || []), ...(dg.edges || []), ...(dg.groups || [])];
  const ids = new Map(all.map(o => [o.id, o]));
  const posOfOld = k => { const j = origin.findIndex(o => o.includes(k)); return j < 0 ? 1 : j + 1; };
  const at = new Map();
  all.forEach(o => {
    const oa = o.at || 1;
    // revealed in old step oa → appears at the earliest new step holding any old step ≥ … simply: position of old step oa
    at.set(o.id, posOfOld(oa));
  });
  // elements an old step introduced must not appear before a new step that uses them; earliest reference wins
  newSteps.forEach((s, i) => refsOf(s).forEach(id => {
    if (!ids.has(id)) errs.push(`step ${i + 1}: unknown diagram id ${id}`);
    else if (at.get(id) > i + 1) at.set(id, i + 1);
  }));
  // a new opening PROBLEM step shows only what it references (plus nodes of edges it references)
  // edges need both ends visible: pull nodes earlier when needed
  for (const e of dg.edges || []) {
    const a = at.get(e.id);
    [e.from, e.to].forEach(n => { if (at.has(n) && at.get(n) > a) at.set(n, a); });
  }
  all.forEach(o => { const v = at.get(o.id); if (v === 1) delete o.at; else o.at = v; });
  if (errs.length) return { errs };
  lesson.steps = newSteps;
  lesson.pst = true;
  return { errs: [] };
}

function main() {
  const [planFile, flag] = process.argv.slice(2);
  if (!planFile) { console.error('usage: node tools/pst.js plans/chNN.json [--dry]'); process.exit(2); }
  const plan = JSON.parse(fs.readFileSync(planFile, 'utf8'));
  const { file, ch } = loadChapter(plan.chapter);
  let bad = 0, done = 0, skipped = 0;
  for (const lp of plan.lessons) {
    const lesson = ch.lessons.find(l => l.id === lp.id);
    if (!lesson) { console.error(`✗ ${lp.id}: no such lesson`); bad++; continue; }
    if (lesson.pst) { skipped++; continue; }
    const { errs } = applyLesson(lesson, lp);
    if (errs.length) { bad++; console.error(`✗ ${lp.id}\n  - ` + errs.join('\n  - ')); }
    else { done++; console.log(`✓ ${lp.id}: ${lesson.steps.length} steps`); }
  }
  const missing = ch.lessons.filter(l => !l.pst).map(l => l.id);
  if (missing.length) console.log(`not yet restructured in ch${plan.chapter}: ${missing.join(', ')}`);
  if (bad) { console.error(`\n${bad} lesson(s) failed — nothing written.`); process.exit(1); }
  if (flag === '--dry') { console.log(`dry run ok (${done} would change, ${skipped} already done)`); return; }
  fs.writeFileSync(file, 'COURSE.register(' + JSON.stringify(ch, null, 1) + ');\n');
  console.log(`wrote ${path.basename(file)} (${done} changed, ${skipped} already done)`);
}

if (require.main === module) main();
module.exports = { applyLesson };
