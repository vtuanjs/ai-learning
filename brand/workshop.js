// Căn xưởng của kênh: mỗi đồ vật mang đúng một nghĩa ở mọi tập. Xanh dương = ngữ cảnh, xanh lá = tool, tím khói = bộ nhớ.
import { THREE, ell, cap, box, field, mesh, clay } from './sculpt.js';
import { kinh } from './mascots.js';
const PI = Math.PI;
export const MAU = { tuong: '#EBDFC6', go: '#C89B6C', giay: '#FFFBF0', muc: '#2A2433', nguCanh: '#4C86E8', tool: '#3FA66A', toolDam: '#2B7D4D', boNho: '#8E6B8A', hong: '#C8452F', model: '#F39A17' };
export const dat = (g, o, p = [0, 0, 0], r = [0, 0, 0], s = 1) => { o.position.set(...p); o.rotation.set(...r); o.scale.setScalar(s); g.add(o); return o; };
const khoi = (list, cell = .02, o = {}) => { const m = new THREE.Mesh(mesh(field(list), cell), clay('#fff', { vertexColors: true, ...o })); m.castShadow = m.receiveShadow = true; return m; };
// Chữ in lên đồ vật. dong là một dòng hoặc nhiều dòng; w, h là cỡ thật trong cảnh
export function chu(dong, w, h, { font = 'AMC Sans', nang = 800, mau = MAU.muc, co = .8 } = {}) {
  dong = [].concat(dong); const c = document.createElement('canvas'), k = 420; c.width = Math.round(w * k); c.height = Math.round(h * k); const x = c.getContext('2d'); let s = c.height / dong.length * co; const f = () => { x.font = `${nang} ${s}px "${font}"`; };
  f(); while (Math.max(...dong.map(d => x.measureText(d).width)) > c.width) { s *= .96; f(); }
  x.fillStyle = mau; x.textAlign = 'center'; x.textBaseline = 'middle'; dong.forEach((d, i) => x.fillText(d, c.width / 2, c.height / 2 + (i - (dong.length - 1) / 2) * s * 1.22 + s * .04));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: .85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.receiveShadow = true; return m;
}
// Thẻ ngữ cảnh: đứng trong gốc riêng; đặt nằm trên bàn bằng cách xoay x -90 độ
export function the(tieuDe, noiDung, { w = 1.36, h = 1.0, mau = MAU.nguCanh } = {}) {
  const g = new THREE.Group(); g.add(khoi([box([0, 0, 0], [w / 2, h / 2, .03], .028, { col: MAU.giay }), box([0, h * .345, .02], [w / 2, h * .155, .026], .024, { col: mau, k: .004 })], .013, { bump: .35 }));
  dat(g, chu(tieuDe, w * .88, h * .2, { font: 'AMC Mono', mau: '#fff', co: .86 }), [0, h * .335, .052]); dat(g, chu(noiDung, w * .9, h * .56, { nang: 700, co: .66 }), [0, -h * .16, .036]); return g;
}
export function ban(w = 13, d = 7.4) { return khoi([box([0, -.16, 0], [w / 2, .16, d / 2], .1, { col: MAU.go })], .05, { bump: .8 }); }
// Tường treo đồ nghề: kính lúp để tìm, máy tính để đổi tiền, màn hình để chạy code
export function tuongDoNghe() {
  const g = new THREE.Group(), lo = []; for (let i = -6; i <= 6; i++) for (let j = -3; j <= 3; j++) lo.push(new THREE.Vector3(i * .235, j * .25, .062));
  g.add(khoi([box([0, 0, -.05], [1.72, 1.02, .07], .06, { col: '#A97B4E' }), box([0, 0, .01], [1.6, .9, .05], .05, { col: '#DDBB8C', k: .01 })], .026));
  const l = new THREE.InstancedMesh(new THREE.CircleGeometry(.021, 16), new THREE.MeshStandardMaterial({ color: '#8E6539', roughness: 1 }), lo.length); lo.forEach((p, i) => l.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p.x, p.y, p.z))); l.receiveShadow = true; g.add(l);
  dat(g, kinh(), [-1.08, .16, .14], [0, 0, -.5], 1.45);
  { const q = new THREE.Group(), P = [box([0, 0, 0], [.33, .46, .06], .07, { col: MAU.tool }), box([0, .27, .05], [.25, .11, .03], .025, { col: '#E9F6DD' })]; for (let i = 0; i < 9; i++) P.push(box([-.17 + (i % 3) * .17, .03 - (i / 3 | 0) * .15, .065], [.058, .048, .03], .022, { col: i === 8 ? MAU.model : MAU.giay })); q.add(khoi(P, .012, { bump: .5 })); dat(q, chu('€ → $', .44, .17, { co: .82 }), [0, .27, .105]); dat(g, q, [0, .1, .13]); }
  { const q = new THREE.Group(); q.add(khoi([box([0, 0, 0], [.42, .33, .05], .06, { col: MAU.tool }), box([0, .01, .04], [.35, .25, .03], .03, { col: MAU.muc })], .012, { bump: .5 })); dat(q, chu('>_', .34, .3, { font: 'AMC Mono', mau: '#9FE8B8' }), [-.1, .04, .1]); dat(g, q, [1.06, .14, .13]); }
  for (const [t, x] of [['search', -1.06], ['convert', 0], ['run code', 1.06]]) { const q = new THREE.Group(); q.add(khoi([box([0, 0, 0], [.4, .11, .035], .035, { col: MAU.toolDam })], .014, { bump: .4 })); dat(q, chu(t, .7, .17, { font: 'AMC Mono', mau: '#fff', co: .74 }), [0, 0, .04]); dat(g, q, [x, -.62, .1]); }
  return g;
}
// Tủ ngăn kéo: bộ nhớ dài hạn, còn lại sau khi mặt bàn đã dọn
export function tu(nhan = ['about you', 'past work', 'lessons']) {
  const g = new THREE.Group(), P = [box([0, 1.05, 0], [.78, 1.05, .46], .09, { col: MAU.boNho }), box([0, 2.12, 0], [.86, .07, .52], .05, { col: '#A17E9D', k: .01 })]; nhan.forEach((_, i) => { const y = 1.72 - i * .64; P.push(box([0, y, .46], [.67, .27, .05], .05, { col: '#A98AA5' }), ell([0, y - .12, .55], [.09, .055, .06], { col: '#5E4660', k: .01 })); });
  g.add(khoi(P, .024)); nhan.forEach((t, i) => { const q = new THREE.Group(); q.add(khoi([box([0, 0, 0], [.46, .095, .015], .014, { col: MAU.giay })], .012, { bump: .3 })); dat(q, chu(t, .84, .16, { co: .82, nang: 700 }), [0, 0, .02]); dat(g, q, [0, 1.79 - i * .64, .525]); }); return g;
}
// Bàn xoay nặn đất: huấn luyện
export function banXoay() { const g = new THREE.Group(), tru = (r, h, y, c) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.03, h, 96), clay(c)); m.position.y = y; m.castShadow = m.receiveShadow = true; g.add(m); }; tru(1.32, .2, .1, MAU.boNho); tru(1.16, .08, .24, '#B79AB3'); return g; }
export const cucDat = (r, c = MAU.model) => { const m = khoi([ell([0, r * .62, 0], [r, r * .68, r * .9], { col: c }), ell([r * .4, r * .8, r * .1], [r * .5, r * .42, r * .5], { col: c, k: r * .3 })], r * .06); return m; };
export function daoNan() { return khoi([cap([0, -.55, 0], [0, .35, 0], .06, .075, { col: '#9A6B3F' }), box([0, .62, 0], [.13, .26, .022], .02, { col: '#D9C9A8', k: .04 })], .016); }
