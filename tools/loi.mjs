#!/usr/bin/env node
// Soát lời các tập trong docs/loi/.
//   node tools/loi.mjs 001          soát một tập: độ dài, câu dài, số viết bằng chữ số, dòng thiếu nguồn, bước còn sót
//   node tools/loi.mjs 001 gui      ghi lời đọc ra episodes/001/voice/loi.txt, mỗi cảnh một đoạn
//   node tools/loi.mjs 001 tag      so voice/loi-gui.txt (bản có tag) với lời đã duyệt, đếm ký tự bị tính tiền
//   node tools/loi.mjs phu [mùa]    bước nào của khoá học chưa có tập nào nói tới
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), LOI = path.join(ROOT, 'docs/loi'), TU_PHUT = 140, PHAN_LOI = .75;
const o = l => l.trim().replace(/^\||\|$/g, '').split('|').map(x => x.trim()), chet = m => { console.error(m); process.exit(2); };
function doc(id) {
  const f = path.join(LOI, `${id}.md`); if (!fs.existsSync(f)) chet(`Không có ${path.relative(ROOT, f)}`);
  const t = fs.readFileSync(f, 'utf8'), canh = [], nguon = new Set(), phu = []; let bang = null, bai = null, phan = '';
  t.split('\n').forEach((l, i) => {
    let m;
    if (m = l.match(/^## (.+)/)) { phan = m[1]; bang = null; } else if (m = l.match(/^\*\*(\d+[a-z]\..+?)\*\*/)) phan = m[1];
    if (m = l.match(/^- \*\*([A-Z]\d*):\*\*/)) nguon.add(m[1]);
    if (!l.startsWith('|')) { bang = null; return; }
    const c = o(l);
    if (!bang) { bang = c[0] === 'Lời' ? 'loi' : (m = c[0].match(/^Bước của bài (\S+)/)) ? (bai = m[1], 'phu') : 'khac'; if (bang === 'loi') canh.push({ ten: phan, dong: [] }); return; }
    if (/^-+$/.test(c[0])) return;
    if (bang === 'loi') canh.at(-1).dong.push({ so: i + 1, en: c[0], vi: c[1], nguon: c[2], cot: c.length });
    if (bang === 'phu' && (m = c[0].match(/^(\d+)\b/))) phu.push([bai, +m[1]]);
  });
  return { canh, nguon, phu };
}
// Số bước giống lúc hiện trên trang: các bước Cập nhật 2026 nằm ngay trước bước Tóm tắt. Bước Tóm tắt không phải kiến thức mới.
function cacBuoc(mua) {
  const R = {}, rd = f => JSON.parse(fs.readFileSync(f, 'utf8'));
  for (const f of fs.readdirSync(path.join(ROOT, 'src/en')).filter(f => !f.startsWith('ch'))) {
    const d = rd(path.join(ROOT, 'src/en', f)); if (mua && String(d.m) !== String(mua)) continue;
    const u = rd(path.join(ROOT, 'src/upd', `ch${String(d.m).padStart(2, '0')}.json`)).filter(x => x.l === d.id), cuoi = d.steps.at(-1).k === 'Summary';
    R[d.id] = [...(cuoi ? d.steps.slice(0, -1) : d.steps).map(s => s.t), ...u.map(x => `${x.en.t} (cập nhật)`)];
  }
  return R;
}
const boTag = s => s.replace(/\[[^\]]*\]\s*/g, ''), gon = s => s.replace(/\s+/g, ' ').trim(), [viec, lenh] = process.argv.slice(2);
if (!viec) chet('Cách dùng ở đầu file.');
if (viec === 'phu') {
  const co = new Set(fs.readdirSync(LOI).filter(f => f.endsWith('.md')).flatMap(f => doc(f.slice(0, -3)).phu.map(([b, n]) => `${b}#${n}`))), B = cacBuoc(lenh); let tong = 0, xong = 0;
  for (const [b, ds] of Object.entries(B).sort((x, y) => x[0].localeCompare(y[0], 'en', { numeric: true }))) { const sot = ds.map((t, i) => [i + 1, t]).filter(([n]) => !co.has(`${b}#${n}`)); tong += ds.length; xong += ds.length - sot.length; if (sot.length && sot.length < ds.length) { console.log(`${b}: còn sót ${sot.length}/${ds.length}`); sot.forEach(([n, t]) => console.log(`   ${n} · ${t}`)); } else if (sot.length) console.log(`${b}: chưa làm (${ds.length} bước)`); else console.log(`${b}: đủ`); }
  console.log(`Đã phủ ${xong}/${tong} bước.`); process.exit(0);
}
const { canh, nguon, phu } = doc(viec), V = path.join(ROOT, 'episodes', viec, 'voice'), loi = canh.map(c => c.dong.map(d => d.en).join(' ')).join('\n\n') + '\n';
if (lenh === 'gui') { fs.mkdirSync(V, { recursive: true }); fs.writeFileSync(path.join(V, 'loi.txt'), loi); console.log(`episodes/${viec}/voice/loi.txt: ${canh.length} đoạn, ${loi.length} ký tự`); process.exit(0); }
if (lenh === 'tag') {
  const f = path.join(V, 'loi-gui.txt'); if (!fs.existsSync(f)) chet(`Không có episodes/${viec}/voice/loi-gui.txt`); const g = fs.readFileSync(f, 'utf8'), a = gon(boTag(g)), b = gon(loi);
  if (a !== b) { let i = 0; while (a[i] === b[i]) i++; console.error(`KHÁC lời trong docs/loi/${viec}.md:\n  bản gửi: …${a.slice(Math.max(0, i - 40), i + 60)}\n  lời    : …${b.slice(Math.max(0, i - 40), i + 60)}`); process.exit(1); }
  console.log(`Khớp lời đã duyệt. ${g.trim().length} ký tự bị tính tiền, trong đó tag ${g.trim().length - loi.trim().length}.`); process.exit(0);
}
if (lenh) chet('Cách dùng ở đầu file.');
const loiSai = [], nhac = []; let tu = 0;
for (const c of canh) {
  const n = c.dong.reduce((a, d) => a + d.en.split(/\s+/).length, 0); tu += n; console.log(`${String(Math.round(n / TU_PHUT / PHAN_LOI * 60)).padStart(4)} giây  ${c.ten}`);
  for (const d of c.dong) {
    const w = `dòng ${d.so}`; if (d.cot !== 3) { loiSai.push(`${w}: cần đúng 3 cột, đang có ${d.cot}`); continue; }
    if (!d.vi) loiSai.push(`${w}: thiếu bản Việt`); if (!d.nguon) loiSai.push(`${w}: thiếu nguồn (câu dẫn thì ghi –)`);
    for (const s of d.nguon.split(',').map(s => s.trim()).filter(s => s && s !== '–')) if (!nguon.has(s)) loiSai.push(`${w}: nguồn ${s} không có trong mục Nguồn`);
    if (/[$%€£]|\d[\d.,]*\d{3}|\d+\.\d/.test(d.en.replace(/\b(19|20)\d\d\b/g, ''))) nhac.push(`${w}: viết số bằng chữ cho giọng đọc đúng: ${d.en}`); if (/[[\]]/.test(d.en)) loiSai.push(`${w}: đừng để tag trong lời`);
    for (const s of d.en.split(/(?<=[.?!:])\s+/)) if (s.split(/\s+/).length > 22) nhac.push(`${w}: câu ${s.split(/\s+/).length} từ, nên tách: ${s}`);
  }
}
if (!canh.length) loiSai.push('không thấy bảng lời nào (dòng đầu phải là | Lời | Bản Việt | Nguồn |)'); if (!phu.length) loiSai.push('thiếu bảng phủ kiến thức (| Bước của bài X | Ở phần |)');
console.log(`Tổng ${tu} từ, ${loi.trim().length} ký tự, khoảng ${(tu / TU_PHUT / PHAN_LOI).toFixed(1).replace('.', ',')} phút (${TU_PHUT} từ mỗi phút, ${PHAN_LOI * 100}% là lời).`);
nhac.forEach(x => console.log('Nên xem  ' + x)); loiSai.forEach(x => console.log('LỖI      ' + x)); console.log(`${loiSai.length} lỗi, ${nhac.length} chỗ nên xem.`); process.exitCode = loiSai.length ? 1 : 0;
