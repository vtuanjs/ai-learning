#!/usr/bin/env node
// Build the single-file course page:  node tools/build.js [--strict] [--out index.html]
// shell.html + data (src/en, src/vi, src/upd, src/test.json, src/sheet.json, src/dg.json) + engine.js -> index.html
// Without --strict, a lesson missing in Vietnamese falls back to English (for previews while translating).
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'src');
const argv = process.argv.slice(2), strict = argv.includes('--strict');
const OUT = path.resolve(ROOT, argv.includes('--out') ? argv[argv.indexOf('--out') + 1] : 'index.html');
const rd = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const has = f => fs.existsSync(f);
const warn = [];

const COLORS = ['var(--am)', 'var(--ae)', 'var(--pu)', 'var(--or)', 'var(--bl)', 'var(--rd)', 'var(--te)', 'var(--pk)', 'var(--ol)', 'var(--sl)', 'var(--br)'];
const RESPONSE_RE = /\b(response|result|results|reply|answer|return|returns|observation|output|feedback|reward|score|ok|done|html)\b/i;
const BAD_RE = /down|fail|error|block|reject|wrong|leak|denied|✗/i, OK_RE = /done|pass|ok|success|promoted|✓|hit|correct/i;
const linkify = s => String(s).replace(/(^|[^"'>=])(https?:\/\/[^\s<]+[^\s<.,;:)])/g, (m, a, u) => `${a}<a href="${u}" target="_blank" rel="noopener">${u}</a>`);

const DGJ = rd(path.join(SRC, 'dg.json'));
const chapters = fs.readdirSync(path.join(SRC, 'en')).filter(f => /^ch\d+\.json$/.test(f)).sort();
const C = { vi: { MODS: [], L: [], QZ: [], TH: [], FC: [], REFS: [] }, en: { MODS: [], L: [], QZ: [], TH: [], FC: [], REFS: [] } };
let nUpd = 0;

for (const cf of chapters) {
  const en = rd(path.join(SRC, 'en', cf));
  const viF = path.join(SRC, 'vi', cf), vi = has(viF) ? rd(viF) : null;
  if (!vi) { (strict ? (() => { throw new Error('missing vi/' + cf); })() : warn.push('vi/' + cf + ' missing, using EN')); }
  const metas = { en, vi: vi || en };
  const updF = path.join(SRC, 'upd', cf), upd = has(updF) ? rd(updF) : [];
  for (const lg of ['en', 'vi']) {
    const M = metas[lg], c = C[lg];
    c.MODS.push({ n: en.n, name: M.name, full: M.full, c: COLORS[(en.n - 1) % COLORS.length] });
    (M.quiz || []).forEach((q, i) => c.QZ.push({ id: `q${en.n}-${i + 1}`, m: en.n, q: q.q, o: q.o, a: q.a, e: q.e }));
    (M.thought || []).forEach(q => c.TH.push({ m: en.n, q }));
    (M.cards || []).forEach((x, i) => c.FC.push({ id: `f${en.n}-${i + 1}`, m: en.n, f: x.f, b: x.b }));
    (M.refs || []).forEach(r => c.REFS.push([en.n, linkify(r)]));
    const seen = new Set();
    upd.forEach(u => (u.src || []).forEach(s => { if (seen.has(s[1])) return; seen.add(s[1]); c.REFS.push([en.n, `${s[0]}. <a href="${s[1]}" target="_blank" rel="noopener">${s[1]}</a> <span class="en">${lg === 'vi' ? '(Cập nhật 2026)' : '(Update 2026)'}</span>`]); }));
  }
  for (const id of en.lessons) {
    const E = rd(path.join(SRC, 'en', id + '.json'));
    const vF = path.join(SRC, 'vi', id + '.json');
    let V = has(vF) ? rd(vF) : null;
    if (!V) { if (strict) throw new Error('missing vi/' + id); warn.push('vi/' + id + ' missing, using EN'); V = E; }
    // updates go before the Summary (last) step; book steps keep their reveal number n for the diagram
    const ups = upd.filter(u => u.l === id);
    nUpd += ups.length;
    const build = (X, lg) => {
      const steps = X.steps.map((s, i) => ({ ...s, n: i + 1 }));
      const last = steps.length - 1, before = steps.slice(0, last), sum = steps.slice(last);
      const extra = ups.map(u => ({ ...u[lg], n: last, src: u.src }));
      return { ...X, steps: [...before, ...extra, ...sum] };
    };
    const le = build(E, 'en'), lv = build(V, 'vi');
    // badge colours come from the English badge text, so both languages match
    le.steps.forEach((s, i) => {
      const bc = {};
      Object.entries((s.gs || {}).bd || {}).forEach(([k, v]) => { bc[k] = BAD_RE.test(v) ? 'bad' : OK_RE.test(v) ? 'ok' : ''; });
      s.bc = bc; if (lv.steps[i]) lv.steps[i].bc = bc;
    });
    C.en.L.push(le); C.vi.L.push(lv);
  }
}

// diagram geometry: mark response edges (green packets) from the English labels
const DG = {};
for (const [id, g] of Object.entries(DGJ)) {
  const enL = has(path.join(SRC, 'en', id + '.json')) ? rd(path.join(SRC, 'en', id + '.json')) : { gt: { e: {} } };
  DG[id] = { nodes: g.nodes, groups: g.groups, edges: g.edges.map(e => RESPONSE_RE.test((enL.gt.e || {})[e.id] || '') ? { ...e, r: 1 } : e) };
}

// lucide icons actually used
const want = new Set(['triangle-alert', 'check', 'users', 'database', 'file-text', 'box']);
Object.values(DGJ).forEach(g => g.nodes.forEach(n => n.icon && want.add(n.icon)));
const ctx = { window: {}, self: {} }; ctx.globalThis = ctx; vm.createContext(ctx);
const lucideSrc = [path.join(SRC, 'vendor/lucide.min.js'), path.join(ROOT, 'course/vendor/lucide.min.js')].find(has);
vm.runInContext(fs.readFileSync(lucideSrc, 'utf8'), ctx);
const LU = ctx.lucide.icons, pascal = n => n.split('-').map(p => p[0].toUpperCase() + p.slice(1)).join('');
const ICONS = {};
for (const name of want) {
  const node = LU[pascal(name)];
  if (!node) { warn.push('icon not found: ' + name); continue; }
  ICONS[name] = node[2].map(([tag, a]) => `<${tag} ${Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`).join('');
}

// self-check + summary extras
const D = { vi: {}, en: {} };
if (has(path.join(SRC, 'test.json'))) { const T = rd(path.join(SRC, 'test.json')); for (const lg of ['vi', 'en']) Object.assign(D[lg], T[lg] || {}); }
else warn.push('src/test.json missing: self-check tab empty');
if (has(path.join(SRC, 'sheet.json'))) { const SH = rd(path.join(SRC, 'sheet.json')); for (const lg of ['vi', 'en']) D[lg].SHEET = SH[lg]; }

const js = v => JSON.stringify(v).replace(/<\/(script)/gi, '<\\/$1').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const engine = fs.readFileSync(path.join(SRC, 'engine.js'), 'utf8');
const shell = fs.readFileSync(path.join(SRC, 'shell.html'), 'utf8');
const script = `<script>\n{\nconst C=${js(C)};\nconst D=${js(D)};\nconst DG=${js(DG)};\nconst ICONS=${js(ICONS)};\n${engine}\n}\n</script>`;
if (!shell.includes('<!--@SCRIPTS@-->')) throw new Error('shell.html has no <!--@SCRIPTS@--> marker');
const html = shell.replace('<!--@SCRIPTS@-->', () => script);
fs.writeFileSync(OUT, html);
const kb = n => (n / 1024).toFixed(0) + ' KB';
console.log(`built ${path.relative(ROOT, OUT)}: ${kb(Buffer.byteLength(html))} · ${C.en.L.length} lessons · ${C.en.L.reduce((a, l) => a + l.steps.length, 0)} steps (${nUpd} updates) · ${C.en.QZ.length} quiz · ${C.en.FC.length} cards · ${Object.keys(ICONS).length} icons`);
if (warn.length) { const vi = warn.filter(w => w.startsWith('vi/')); console.log(`${warn.length} warnings` + (vi.length ? ` (${vi.length} Vietnamese files missing)` : '')); warn.filter(w => !w.startsWith('vi/')).forEach(w => console.log('  ' + w)); }
