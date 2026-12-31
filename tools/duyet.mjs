#!/usr/bin/env node
// Trang duyệt hình: mỗi hình đứng cạnh những câu được đọc trong lúc hình đó hiện ra.
//   node tools/duyet.mjs 001   ->  episodes/001/duyet.html
// episodes/<tập>/hinh.json ghi mỗi hình bắt đầu ở câu nào (vài chữ đầu của câu). Báo lỗi khi thiếu hình, sai câu hoặc sai thứ tự.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const id = process.argv[2]; if (!id) { console.error('Cách dùng ở đầu file.'); process.exit(2); }
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), D = path.join(ROOT, 'episodes', id), H = JSON.parse(fs.readFileSync(path.join(D, 'hinh.json'), 'utf8')), md = fs.readFileSync(path.join(ROOT, `docs/loi/${id}.md`), 'utf8');
const cau = []; let phan = '', trong = false; for (const l of md.split('\n')) { const m = l.match(/^## (.+)/) || l.match(/^\*\*(\d+[a-z]\..+?)\*\*/); if (m) phan = m[1]; if (!l.startsWith('|')) { trong = false; continue; } const c = l.replace(/^\||\|$/g, '').split('|').map(x => x.trim()); if (c[0] === 'Lời') trong = true; else if (trong && !/^-+$/.test(c[0])) cau.push({ phan, en: c[0], vi: c[1] }); }
const loi = [], K = Object.entries(H).map(([n, b]) => { const i = cau.findIndex(c => c.en.startsWith(b)); if (i < 0) loi.push(`${n}: không có câu nào bắt đầu bằng "${b}"`); if (!fs.existsSync(path.join(D, 'hinh', `${n}.jpg`))) loi.push(`${n}: chưa có hinh/${n}.jpg`); return { n, i }; });
K.forEach((k, j) => { if (j && k.i <= K[j - 1].i) loi.push(`${k.n}: đứng sai thứ tự so với ${K[j - 1].n}`); }); if (K[0].i !== 0) loi.push('câu đầu tiên chưa có hình');
for (const f of fs.readdirSync(path.join(D, 'hinh'))) if (f.endsWith('.jpg') && !(f.slice(0, -4) in H)) loi.push(`hinh/${f} không có trong hinh.json`);
if (loi.length) { console.error(loi.join('\n')); process.exit(1); }
const e = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); let truoc = '';
const than = K.map((k, j) => { const ds = cau.slice(k.i, K[j + 1]?.i ?? cau.length), p = cau[k.i].phan, dau = p !== truoc ? `<h2>${e(p)}</h2>` : ''; truoc = p; return `${dau}<section><a href="hinh/${k.n}.jpg"><img src="hinh/${k.n}.jpg" alt="Hình ${k.n}" loading="lazy"></a><div><b class="so">${k.n}</b>${ds.map(c => `<p>${e(c.en)}</p><p class="vi">${e(c.vi)}</p>`).join('')}</div></section>`; }).join('\n');
fs.writeFileSync(path.join(D, 'duyet.html'), `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Duyệt hình · tập ${id}</title><style>
body{margin:0;background:#F6EFE0;color:#2A2433;font:17px/1.55 system-ui,sans-serif}main{max-width:1360px;margin:auto;padding:32px 24px 80px}h1{font-size:30px;margin:0 0 4px}h2{font-size:22px;margin:44px 0 14px}
section{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:26px;margin:0 0 26px;align-items:start}img{width:100%;aspect-ratio:16/9;border-radius:12px;display:block}.so{display:inline-block;background:#2A2433;color:#fff;border-radius:8px;padding:2px 11px;font-size:15px}p{margin:10px 0 0}.vi{color:#6A6172;margin-top:1px;font-size:16px}
@media(max-width:820px){section{grid-template-columns:1fr;gap:10px}}</style></head><body><main><h1>Duyệt hình · tập ${id}</h1><p>${K.length} hình. Góp ý thì gọi theo số hình, ví dụ “5a1: bỏ bàn chải”. Bấm vào hình để xem cỡ thật.</p>
${than}</main></body></html>`); console.log(`episodes/${id}/duyet.html: ${K.length} hình, ${cau.length} câu`);
