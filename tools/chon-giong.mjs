#!/usr/bin/env node
// Trang chọn giọng: nghe từng cảnh ở mỗi bản, đứng cạnh lời.
//   node tools/chon-giong.mjs 001   ->  episodes/001/voice/chon.html
// Cần ban-1.json, ban-2.json… do tools/nghe.py ghi ra.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const id = process.argv[2]; if (!id) { console.error('Cách dùng ở đầu file.'); process.exit(2); }
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), D = path.join(ROOT, 'episodes', id, 'voice');
const canh = []; let ten = '', trong = false;
for (const l of fs.readFileSync(path.join(ROOT, `docs/loi/${id}.md`), 'utf8').split('\n')) {
  const m = l.match(/^## (.+)/) || l.match(/^\*\*(\d+[a-z]\..+?)\*\*/); if (m) ten = m[1];
  if (!l.startsWith('|')) { trong = false; continue; }
  const c = l.replace(/^\||\|$/g, '').split('|').map(x => x.trim());
  if (c[0] === 'Lời') { trong = true; canh.push({ ten, cau: [] }); } else if (trong && !/^-+$/.test(c[0])) canh.at(-1).cau.push(c);
}
const ban = fs.readdirSync(D).filter(f => /^ban-\d+\.mp3$/.test(f)).sort().map(f => {
  const j = JSON.parse(fs.readFileSync(path.join(D, f.replace('.mp3', '.json')), 'utf8')), so = f.match(/\d+/)[0];
  const moc = canh.map((_, k) => { const w = j.chu.filter(x => x.doan === k); if (!w.length) throw new Error(`${f}: không có lời của cảnh ${k}`); return [Math.max(0, w[0].tu - .15), w.at(-1).den + .35]; });
  if (j.chu.at(-1).doan !== canh.length - 1) throw new Error(`${f}: số cảnh không khớp với lời`);
  return { f, so, dai: j.dai, moc };
});
if (!ban.length) { console.error('Chưa có ban-1.mp3 và ban-1.json.'); process.exit(1); }
const e = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;'), gio = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
fs.writeFileSync(path.join(D, 'chon.html'), `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Chọn giọng · tập ${id}</title><style>
body{margin:0;background:#F6EFE0;color:#2A2433;font:17px/1.55 system-ui,sans-serif}main{max-width:900px;margin:auto;padding:32px 24px 80px}h1{font-size:30px;margin:0 0 4px}h2{font-size:21px;margin:0}
.ca{display:flex;flex-wrap:wrap;gap:20px;margin:22px 0 34px}.ca label{flex:1 1 320px;font-weight:600}audio{width:100%;display:block;margin-top:6px}
section{border-top:1px solid #DCD0B8;padding:20px 0}header{display:flex;flex-wrap:wrap;gap:10px;align-items:center}header h2{flex:1 1 240px}
button{font:600 16px system-ui,sans-serif;color:#2A2433;background:#FFFBF0;border:2px solid #2A2433;border-radius:10px;padding:7px 14px;cursor:pointer}button:hover{background:#F2E4C4}button.on{background:#2A2433;color:#fff}button:focus-visible{outline:3px solid #2F6BDB;outline-offset:2px}
p{margin:10px 0 0}.vi{color:#6A6172;font-size:16px;margin-top:1px}</style></head><body><main><h1>Chọn giọng · tập ${id}</h1><p>Bấm nút ở mỗi cảnh để nghe cùng một đoạn ở từng bản. Muốn nghe trọn thì dùng thanh phát dưới đây.</p>
<div class="ca">${ban.map(b => `<label>Bản ${b.so} · ${gio(b.dai)}<audio id="a${b.so}" src="${b.f}" controls preload="metadata"></audio></label>`).join('')}</div>
${canh.map((c, k) => `<section><header><h2>${e(c.ten)}</h2>${ban.map(b => `<button data-b="${b.so}" data-tu="${b.moc[k][0].toFixed(2)}" data-den="${b.moc[k][1].toFixed(2)}">▶ Bản ${b.so} · ${Math.round(b.moc[k][1] - b.moc[k][0])} giây</button>`).join('')}</header>${c.cau.map(x => `<p>${e(x[0])}</p><p class="vi">${e(x[1])}</p>`).join('')}</section>`).join('\n')}
</main><script>
let nut = null, het = 0; const A = [...document.querySelectorAll('audio')], tat = () => { nut?.classList.remove('on'); nut = null; };
document.onclick = v => { const b = v.target.closest('button'); if (!b) return; const lai = b === nut; A.forEach(a => a.pause()); tat(); if (lai) return; const a = document.getElementById('a' + b.dataset.b); a.currentTime = +b.dataset.tu; het = +b.dataset.den; nut = b; b.classList.add('on'); a.play(); };
A.forEach(a => { a.ontimeupdate = () => { if (nut && a.id === 'a' + nut.dataset.b && a.currentTime >= het) { a.pause(); tat(); } }; a.onplay = () => A.forEach(o => o !== a && o.pause()); });
</script></body></html>`);
console.log(`episodes/${id}/voice/chon.html: ${ban.length} bản, ${canh.length} cảnh`);
