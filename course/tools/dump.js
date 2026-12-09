#!/usr/bin/env node
// Print a chapter's lessons compactly for planning:  node tools/dump.js 2 [lessonId]
const path = require('path');
const [num, only] = process.argv.slice(2);
let ch; global.COURSE = { register(c) { ch = c; } };
require(path.join(__dirname, '../data/ch' + String(num).padStart(2, '0') + '.js'));
for (const l of ch.lessons) {
  if (only && l.id !== only) continue;
  console.log(`\n######## ${l.id} ${l.title}${l.pst ? '  [already restructured]' : ''}\n${l.subtitle}`);
  console.log('learn: ' + (l.learn || []).join(' | '));
  console.log('nodes: ' + l.diagram.nodes.map(n => `${n.id}(${(n.label || '').replace(/\n/g, ' ')},at${n.at || 1})`).join(' '));
  console.log('edges: ' + l.diagram.edges.map(e => `${e.id}:${e.from}→${e.to}${e.label ? '“' + e.label + '”' : ''},at${e.at || 1}`).join(' '));
  l.steps.forEach((s, i) => {
    console.log(`\n-- old ${i + 1} [${s.tag}] ${s.title}  (short: ${s.short})`);
    if (s.problem) console.log('   problem: ' + s.problem);
    (s.body || []).forEach(p => console.log('   ' + p));
    if (s.key) console.log('   KEY: ' + s.key);
    if (s.code) console.log('   CODE: ' + s.code.split('\n').length + ' lines');
    if (s.changes) console.log('   changes: ' + s.changes.map(c => c.t + ' ' + c.text).join(' ; '));
    console.log(`   active: ${(s.active || []).join(',')}  down: ${(s.down || []).join(',')}  badges: ${JSON.stringify(s.badges || {})}`);
  });
}
