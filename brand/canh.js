// Phòng chụp dùng chung cho mọi tập: nạp phông, dựng tường và đèn, chụp một cảnh, vẽ nhãn và bảng phẳng lên trên.
import { THREE, studio, phong } from './sculpt.js';
import { MAU } from './workshop.js';
for (const [n, f] of [['AMC Sans', 'Inter.ttf'], ['AMC Mono', 'JetBrainsMono.ttf'], ['AMC Title', 'Baloo2.ttf']]) document.fonts.add(await new FontFace(n, `url(/brand/fonts/${f})`, { weight: '100 900' }).load());
export const S = 'AMC Sans', M = 'AMC Mono', T = 'AMC Title', NHAT = '#5C5466';
const W = studio({ exposure: 1.1 }), nen = phong(MAU.tuong, { w: 60, z: -2.5, r: 1.2 }); nen.position.y = -.34; W.scene.add(nen);
// dung(g) đặt đồ vào nhóm g; trả về khung 1920x1080 để vẽ chữ lên
export function chup(dung, may) { const g = new THREE.Group(); W.scene.add(g); try { dung(g); return W.shoot(1920, 1080, { n: window.NHANH ? 14 : 72, span: 6.5, ...may }); } finally { W.scene.remove(g); g.traverse(o => o.geometry?.dispose()); } }
// Giữ một cảnh lại để chụp nhiều khung liên tiếp (chuyển động). chup(may, w, h, n) trả về khung hình
export const giuCanh = () => { const g = new THREE.Group(); return { g, chup(may, w, h, n) { W.scene.add(g); try { return W.shoot(w, h, { span: 6.5, ...may, n }); } finally { W.scene.remove(g); } } }; };
// Điểm trong cảnh -> chỗ trên khung hình, theo lần chụp gần nhất
export const chieu = (...p) => { const v = new THREE.Vector3(...p).project(W.camera); return [(v.x + 1) * 960, (1 - v.y) * 540]; };
export const chuPhang = (x, s, X, Y, f, col = MAU.muc, al = 'left') => { x.font = f; x.fillStyle = col; x.textAlign = al; x.textBaseline = 'middle'; x.fillText(s, X, Y); return x.measureText(s).width; };
export const o = (x, X, Y, w, h, r, col) => { x.fillStyle = col; x.beginPath(); x.roundRect(X, Y, w, h, r); x.fill(); };
export const bong = (x, ve, d = 1) => { x.save(); x.shadowColor = `rgba(70,45,20,${.28 * d})`; x.shadowBlur = 44 * d; x.shadowOffsetY = 16 * d; ve(); x.restore(); };
// Nhãn góc màn hình
export const nhan = (x, s, col = s.startsWith('REAL') ? MAU.toolDam : s.startsWith('BOOK') ? '#8A5A1E' : MAU.boNho) => { x.font = `800 24px "${M}"`; const w = x.measureText(s).width; o(x, 54, 48, w + 44, 50, 14, col); chuPhang(x, s, 76, 74, x.font, '#fff'); };
// Bảng phẳng đứng yên, để đọc số cho chính xác
export const bang = (x, X, Y, w, h, tieuDe) => { bong(x, () => o(x, X, Y, w, h, 34, MAU.giay)); if (tieuDe) chuPhang(x, tieuDe, X + 58, Y + 68, `800 48px "${T}"`); };
// Tên của một món đồ: viên chữ nền giấy, tâm ở X, Y
export const ten = (x, s, X, Y, col = MAU.muc, { co = 44, nen = MAU.giay } = {}) => { x.font = `800 ${co}px "${T}"`; const w = x.measureText(s).width + co * 1.3, h = co * 1.65; bong(x, () => o(x, X - w / 2, Y - h / 2, w, h, h * .32, nen), .5); chuPhang(x, s, X, Y + co * .07, x.font, col, 'center'); };
