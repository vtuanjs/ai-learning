// Hình tĩnh lấy thẳng từ trang chuyển động, để mỗi cảnh chỉ phải dựng một lần.
//   node tools/hinh.mjs 002 [gia|nhip] [tên hình…]   episodes/002/index.html -> episodes/002/hinh/*.jpg, 1920x1080
// episodes/<tập>/hinh.json ghi mỗi hình bắt đầu ở câu nào. Hình chụp ngay trước khi hình kế tiếp bắt đầu, lúc mọi thứ của đoạn đó đã hiện đủ.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), [tap, gio = 'gia', ...chon] = process.argv.slice(2); if (!tap) { console.error('Cách dùng ở đầu file.'); process.exit(2); }
const D = path.join(REPO, 'episodes', tap), H = Object.entries(JSON.parse(fs.readFileSync(path.join(D, 'hinh.json'), 'utf8'))), { chu, dai } = JSON.parse(fs.readFileSync(path.join(D, 'voice', `${gio}.json`), 'utf8')), goc = w => w.toLowerCase().replace(/[^a-z0-9]/g, '');
let vt = 0; const luc = H.map(([n, b]) => { const c = b.split(/\s+/).map(goc).filter(Boolean); for (let i = vt; i <= chu.length - c.length; i++) if (c.every((w, k) => goc(chu[i + k].chu) === w || (k === c.length - 1 && goc(chu[i + k].chu).startsWith(w)))) { vt = i + 1; return i; } throw new Error(`${n}: không thấy "${b}" trong lời, sau hình trước đó`); });
const T = H.map(([n], k) => [n, k + 1 < H.length ? Math.max(chu[luc[k]].tu + .3, chu[luc[k + 1] - 1].den - .05) : Math.min(dai - .3, chu.at(-1).den + .3)]).filter(([n]) => !chon.length || chon.includes(n));
const ra = execFileSync('node', [path.join(REPO, 'tools/dung.mjs'), tap, '--that', '--mau', '16', '--trang', `index.html?gio=${gio}`, '--anh', ...T.map(t => t[1].toFixed(2))], { encoding: 'utf8', maxBuffer: 1e8 }).trim().split('\n');
const anh = ra.filter(l => l.includes('/anh-')).map(l => l.slice(l.indexOf('/'))); if (anh.length !== T.length) throw new Error(ra.join('\n')); fs.mkdirSync(path.join(D, 'hinh'), { recursive: true });
T.forEach(([n, t], i) => { fs.copyFileSync(anh[i], path.join(D, 'hinh', `${n}.jpg`)); console.log(`hinh/${n}.jpg  giây ${t.toFixed(2)}`); });
