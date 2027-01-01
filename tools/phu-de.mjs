// Phụ đề CC của một tập, giờ lấy từ voice/nhip.json nên khớp từng chữ với giọng.
//   node tools/phu-de.mjs 001         tách lời thành câu: ghi phu-de/cue.json (để dịch), vi.json lấy từ cột Bản Việt, và upload/captions/en.srt
//   node tools/phu-de.mjs 001 ghep    ghép mọi bản dịch phu-de/<ngôn ngữ>.json (mảng chuỗi, cùng số câu với cue.json) thành upload/captions/<ngôn ngữ>.srt
//   node tools/phu-de.mjs 001 gio     nhip.json đổi sau khi đã dịch: lấy lại giờ cho cue.json, giữ nguyên câu và bản dịch, rồi ghép luôn
// Có voice/ngan.json (bản ngắn, do tools/cat.py ghi) thì ghep làm luôn phụ đề cho nó: upload/short/captions/<ngôn ngữ>.srt
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), [tap, viec] = process.argv.slice(2); if (!tap) { console.error('Cách dùng ở đầu file.'); process.exit(2); }
const D = path.join(REPO, 'episodes', tap), PD = path.join(D, 'phu-de'), CUE = path.join(PD, 'cue.json'), goc = w => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''), doc = f => JSON.parse(fs.readFileSync(f)); fs.mkdirSync(PD, { recursive: true });
const giay = t => { const ms = Math.round(t * 1000), p = (v, n = 2) => String(v).padStart(n, '0'); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
// Ngắt thành hai dòng gần bằng nhau; tiếng Nhật và Hàn không có hoặc ít khoảng trắng nên đếm theo chữ
const dong = (s, l) => { const max = l === 'ja' ? 22 : l === 'ko' ? 26 : 42; if (s.length <= max) return s; const cho = [...s].map((c, i) => i).filter(i => l === 'ja' ? /[、。？！」はがをにでと]/.test(s[i]) && !/[、。？！」]/.test(s[i + 1] ?? '') : s[i] === ' '), g = cho.reduce((a, i) => Math.abs(i - s.length / 2) - (/[,.:;?!、。]/.test(s[l === 'ja' ? i : i - 1]) ? 5 : 0) < Math.abs(a - s.length / 2) - (/[,.:;?!、。]/.test(s[l === 'ja' ? a : a - 1]) ? 5 : 0) ? i : a, cho[0]); return g === undefined ? s : l === 'ja' ? s.slice(0, g + 1) + '\n' + s.slice(g + 1) : s.slice(0, g) + '\n' + s.slice(g + 1); };
const ghi = (thu, l, cue, chu) => { const f = path.join(D, 'upload', thu, `${l}.srt`); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, cue.map((c, i) => `${i + 1}\n${giay(c.tu)} --> ${giay(c.den)}\n${dong(chu[i], l)}\n`).join('\n')); const nhanh = cue.map((c, i) => [chu[i].length / (c.den - c.tu), i + 1]).filter(x => x[0] > (l === 'ja' ? 11 : l === 'ko' ? 14 : 23)); console.log(`${path.relative(REPO, f)}: ${cue.length} câu${nhanh.length ? `, đọc hơi nhanh ở câu ${nhanh.map(x => x[1]).join(', ')}` : ''}`); };
const l2 = l => l === 'ja' ? '' : ' ', cau = (s, dich) => s.replace(/(\d)([.:])(?=\d)/g, (_, a, b) => a + (b === '.' ? '\u0001' : '\u0002')).match(dich ? /[^.?!:。？！：]+(?:[.?!:。？！：]+["”»」]?|$)/g : /[^.?!:]+(?:[.?!:]+["”]?|$)/g).map(x => x.replace(/\u0001/g, '.').replace(/\u0002/g, ':').trim()).filter(Boolean);
if (viec === 'gio') {
  const W = doc(path.join(D, 'voice/nhip.json')).chu, cue = doc(CUE); let k = 0;
  for (const c of cue) { const g = c.en.split(/\s+/).map(goc).filter(Boolean); if (!g.every((x, n) => goc(W[k + n]?.chu ?? '') === x)) throw new Error(`Câu ${c.so} không khớp giọng: "${c.en}". Lời đã đổi thì phải tách và dịch lại.`); c.tu = Math.max(0, W[k].tu - .05); c.den = W[k + g.length - 1].den + .5; k += g.length; }
  if (k !== W.length) throw new Error(`Phụ đề hết ở chữ ${k}, giọng có ${W.length} chữ`);
  cue.forEach((c, i) => { if (cue[i + 1]) c.den = Math.min(c.den, cue[i + 1].tu - .05); c.tu = +c.tu.toFixed(3); c.den = +c.den.toFixed(3); }); fs.writeFileSync(CUE, JSON.stringify(cue, null, 1));
}
if (viec === 'ghep' || viec === 'gio') {
  const cue = doc(CUE), ngan = path.join(D, 'voice/ngan.json'), doan = fs.existsSync(ngan) ? doc(ngan).doan : null;
  for (const f of ['en', ...fs.readdirSync(PD).filter(f => f !== 'cue.json' && f.endsWith('.json')).map(f => f.slice(0, -5))]) { const d = f === 'en' ? cue.map(c => c.en) : doc(path.join(PD, f + '.json')); if (d.length !== cue.length || d.some(s => typeof s !== 'string' || !s.trim())) { console.error(`${f}: có ${d.length} câu, cần ${cue.length}, hoặc còn câu trống`); process.exitCode = 1; continue; }
    ghi('captions', f, cue, d.map(s => s.trim()));
    // bản ngắn: tách từng câu trong phụ đề, câu nào có trong đoạn được cắt thì giữ, giờ lấy theo chữ của bản ngắn
    if (doan) { const c2 = [], d2 = [], C = doc(ngan).chu, co = new Set(); doan.forEach((q, k) => { const W = C.filter(w => w.tu >= q.o - .01 && w.tu < (doan[k + 1]?.o ?? 1e9) - .01); let vt = 0;
      cue.forEach((c, i) => { if (c.den < q.tu || c.tu > q.den) return; const e = cau(c.en), v = cau(d[i], true), khop = s => { const g = s.split(/\s+/).map(goc).filter(Boolean); for (let a = vt; a <= W.length - g.length; a++) if (g.every((x, n) => goc(W[a + n].chu) === x)) return [a, a + g.length - 1]; }; const ca = khop(c.en); let giu = null;
        if (ca) giu = [ca, d[i]]; else if (e.length === v.length) { const n = e.map(khop).map((m, a) => m && [m, v[a]]).filter(Boolean); if (n.length) giu = [[n[0][0][0], n.at(-1)[0][1]], n.map(x => x[1]).join(l2(f))]; } else console.error(`${f}: câu ${i + 1} vắt qua chỗ cắt mà không chia được, phải sửa tay`);
        if (giu) { W.slice(giu[0][0], giu[0][1] + 1).forEach(w => co.add(w)); c2.push({ tu: Math.max(0, W[giu[0][0]].tu - .05), den: W[giu[0][1]].den + .4 }); d2.push(giu[1].trim()); vt = giu[0][1] + 1; } }); });
      c2.forEach((c, i) => { if (c2[i + 1]) c.den = Math.min(c.den, c2[i + 1].tu - .05); });
      // đoạn cắt bắt đầu hoặc kết thúc giữa câu thì không khớp được câu nào: báo ra, đừng bỏ qua
      const sot = []; C.forEach((w, i) => { if (co.has(w)) return; if (i && !co.has(C[i - 1]) && sot.length) sot.at(-1).push(w); else sot.push([w]); }); if (sot.length) { console.error(`${f}: bản ngắn còn thiếu phụ đề, phải thêm tay: ${sot.map(x => `${x[0].tu.toFixed(2)}–${x.at(-1).den.toFixed(2)} giây "${x.map(w => w.chu).join(' ')}"`).join('; ')}`); process.exitCode = 1; }
      ghi('short/captions', f, c2, d2); } }
  process.exit();
}
const CHU = doc(path.join(D, 'voice/nhip.json')).chu;
const hang = fs.readFileSync(path.join(REPO, 'docs/loi', tap + '.md'), 'utf8').split('## Phủ kiến thức')[0].split('\n').filter(l => /^\|.*\|.*\|.*\|$/.test(l) && !/^\|\s*(Lời|-)/.test(l)).map(l => l.split('|').slice(1, 3).map(s => s.trim().replace(/[*_`]/g, '').replace(/\s*\([^)]*\)/g, '')));
// Câu dài hơn hai dòng thì tách ở dấu phẩy hoặc chữ nối gần giữa nhất
const tach = s => { if (s.length <= 80) return [s]; const w = s.split(' '); let b = 0, d = 1e9; w.forEach((x, i) => { if (!i) return; const t = w.slice(0, i).join(' ').length, k = Math.abs(t - s.length / 2) + (/,$/.test(w[i - 1]) ? 0 : /^(and|that|which|a|from)$/i.test(x) ? 14 : 60); if (k < d) { d = k; b = i; } }); return [w.slice(0, b).join(' '), w.slice(b).join(' ')]; };
let vt = 0; const cue = [], thieu = []; const lay = s => { const g = s.split(/\s+/).map(goc).filter(Boolean); if (!g.every((x, k) => goc(CHU[vt + k]?.chu ?? '') === x)) throw new Error(`Lời và giọng lệch nhau ở "${s}"`); const r = [CHU[vt].tu, CHU[vt + g.length - 1].den]; vt += g.length; return r; };
for (const [en, vi] of hang) { const e = cau(en), v = cau(vi), nhom = []; e.forEach((s, i) => { const p = tach(s); p.forEach((q, k) => { const [tu, den] = lay(q); nhom.push({ tu, den, en: q, vi: e.length === v.length ? (p.length === 1 ? v[i] : tach2(v[i], q.length / s.length, k)) : null }); }); }); if (e.length !== v.length) thieu.push([en, vi]);
  for (const c of nhom) { const a = cue.at(-1); if (a && nhom.includes(a.g) && a.en.length + c.en.length < 60 && c.tu - a.den < .8 && !/:$/.test(c.en) && (a.den - a.tu < 1.1 || c.den - c.tu < 1.1)) { a.en += ' ' + c.en; a.vi = a.vi && c.vi ? a.vi + ' ' + c.vi : null; a.den = c.den; a.g = c; } else cue.push({ ...c, g: c }); } }
function tach2(s, ti, k) { const w = s.split(' '); let b = 1, d = 1e9; const muc = s.length * (k ? 1 - ti : ti); w.forEach((x, i) => { if (!i) return; const q = Math.abs(w.slice(0, i).join(' ').length - muc) + (/,$/.test(w[i - 1]) ? 0 : 20); if (q < d) { d = q; b = i; } }); return (k ? w.slice(b) : w.slice(0, b)).join(' '); }
cue.forEach((c, i) => { c.tu = Math.max(0, c.tu - .05); c.den = Math.min(c.den + .5, cue[i + 1] ? cue[i + 1].tu - .1 : 1e9); delete c.g; });
fs.writeFileSync(CUE, JSON.stringify(cue.map((c, i) => ({ so: i + 1, tu: +c.tu.toFixed(3), den: +c.den.toFixed(3), en: c.en })), null, 1)); ghi('captions', 'en', cue, cue.map(c => c.en));
if (thieu.length) { console.log('Số câu Anh và Việt khác nhau, điền tay vào vi.json:'); thieu.forEach(t => console.log('  EN', t[0], '\n  VI', t[1])); } fs.writeFileSync(path.join(PD, 'vi.json'), JSON.stringify(cue.map(c => c.vi), null, 1));
