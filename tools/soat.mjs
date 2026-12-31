#!/usr/bin/env node
// Sổ soát: lời tập nào đã được agent nguoi-soat xem, kết luận gì. Đổi một chữ trong lời là phải soát lại.
//   node tools/soat.mjs                     xem sổ
//   node tools/soat.mjs 001 dat|chua        ghi kết luận: ĐẠT hay CHƯA ĐẠT
//   node tools/soat.mjs 001 cho "lý do"     còn lỗi nhưng phải chờ người dùng quyết
// File lời đang viết dở thì ghi "đang viết dở" ở năm dòng đầu, sổ sẽ bỏ qua nó.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), LOI = path.join(REPO, 'docs/loi'), SO = path.join(REPO, 'docs/soat/so.json');
const so = fs.existsSync(SO) ? JSON.parse(fs.readFileSync(SO, 'utf8')) : {};
const doc = id => { const md = fs.readFileSync(path.join(LOI, `${id}.md`), 'utf8'), cau = []; let trong = false; for (const l of md.split('\n')) { if (!l.startsWith('|')) { trong = false; continue; } const c = l.replace(/^\||\|$/g, '').split('|')[0].trim(); if (c === 'Lời') trong = true; else if (trong && !/^-+$/.test(c)) cau.push(c); } return { cau: cau.length, dau: crypto.createHash('sha1').update(cau.join('\n')).digest('hex').slice(0, 12), do: /đang viết dở/i.test(md.split('\n').slice(0, 5).join(' ')) }; };
const tinh = () => fs.readdirSync(LOI).filter(f => /^[N\d]\d*\.md$/.test(f)).map(f => { const id = f.slice(0, -3), d = doc(id), s = so[id], moi = !s || s.loi !== d.dau; return { id, ...d, ket: !d.cau || d.do ? 'dở' : moi ? 'mới' : s.ket, ly: s?.ly }; });
const [a, ket, ly] = process.argv.slice(2);
if (!a) { for (const t of tinh()) console.log(`${t.id}  ${{ 'dở': 'đang viết dở', 'mới': 'CHƯA SOÁT', dat: 'ĐẠT', chua: 'CHƯA ĐẠT', cho: 'chờ người dùng: ' + t.ly }[t.ket]}`); process.exit(0); }
if (!fs.existsSync(path.join(LOI, `${a}.md`)) || !['dat', 'chua', 'cho'].includes(ket) || (ket === 'cho' && !ly)) { console.error('Cách dùng ở đầu file.'); process.exit(2); }
so[a] = { loi: doc(a).dau, ket, luc: new Date().toISOString(), ...(ly && { ly }) }; fs.mkdirSync(path.dirname(SO), { recursive: true }); fs.writeFileSync(SO, JSON.stringify(so, null, 2) + '\n'); console.log(`${a}: ${ket}`);
