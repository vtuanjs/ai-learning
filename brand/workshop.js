// Căn xưởng của kênh: mỗi đồ vật mang đúng một nghĩa ở mọi tập. Xanh dương = ngữ cảnh, xanh lá = tool, tím khói = bộ nhớ.
import { THREE, ell, cap, box, field, mesh, clay } from './sculpt.js';
import { kinh } from './mascots.js';
const { PI, sin } = Math;
export const MAU = { tuong: '#EBDFC6', go: '#C89B6C', giay: '#FFFBF0', muc: '#2A2433', nguCanh: '#2F6BDB', tool: '#3FA66A', toolDam: '#2B7D4D', boNho: '#8E6B8A', hong: '#C8452F', model: '#F39A17' };
export const dat = (g, o, p = [0, 0, 0], r = [0, 0, 0], s = 1) => { o.position.set(...p); o.rotation.set(...r); o.scale.setScalar(s); g.add(o); return o; };
// Nặn một khối tốn cả giây, nên khối nào trùng cỡ, trùng màu thì dùng lại lưới đã nặn
const DA_NAN = new Map(), nhoLuoi = (khoa, nan) => { const m = DA_NAN.get(khoa) || DA_NAN.set(khoa, nan()).get(khoa); return m.clone(); };
const khoi = (list, cell = .02, o = {}) => { const m = new THREE.Mesh(mesh(field(list), cell), clay('#fff', { vertexColors: true, ...o })); m.castShadow = m.receiveShadow = true; return m; };
// Chữ in lên đồ vật. dong là một dòng hoặc nhiều dòng; w, h là cỡ thật trong cảnh
export function chu(dong, w, h, { font = 'AMC Sans', nang = 800, mau = MAU.muc, co = .8 } = {}) {
  dong = [].concat(dong); const c = document.createElement('canvas'), k = 420; c.width = Math.round(w * k); c.height = Math.round(h * k); const x = c.getContext('2d'); let s = c.height / dong.length * co; const f = () => { x.font = `${nang} ${s}px "${font}"`; };
  f(); while (Math.max(...dong.map(d => x.measureText(d).width)) > c.width) { s *= .96; f(); }
  x.fillStyle = mau; x.textAlign = 'center'; x.textBaseline = 'middle'; dong.forEach((d, i) => x.fillText(d, c.width / 2, c.height / 2 + (i - (dong.length - 1) / 2) * s * 1.22 + s * .04));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: .85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.receiveShadow = true; return m;
}
// Đèn trong xưởng làm màu nhạt đi, nên đầu thẻ dùng bản đậm và no màu hơn để chữ trắng đọc rõ
const dam = c => { const q = new THREE.Color(c), h = q.getHSL({}); return '#' + q.setHSL(h.h, 1, h.l * .8).getHexString(); };
// Thẻ ngữ cảnh: đứng trong gốc riêng; đặt nằm trên bàn bằng cách xoay x -90 độ
export function the(tieuDe, noiDung, { w = 1.36, h = 1.0, mau = MAU.nguCanh } = {}) {
  const g = new THREE.Group(); g.add(nhoLuoi(`the ${w} ${h} ${mau}`, () => khoi([box([0, 0, 0], [w / 2, h / 2, .03], .028, { col: MAU.giay }), box([0, h * .345, .02], [w / 2, h * .155, .026], .024, { col: dam(mau), k: .004 })], .013, { bump: .35 })));
  dat(g, chu(tieuDe, w * .88, h * .2, { font: 'AMC Mono', mau: '#fff', co: .86 }), [0, h * .335, .052]); if ([].concat(noiDung).some(d => d.trim())) dat(g, chu(noiDung, w * .9, h * .56, { nang: 700, co: .66 }), [0, -h * .16, .036]); return g;
}
export function ban(w = 13, d = 7.4) { return khoi([box([0, -.16, 0], [w / 2, .16, d / 2], .1, { col: MAU.go })], .05, { bump: .8 }); }
// Từng món đồ nghề. Gốc ở giữa món đồ, mặt quay về +z
export const DO_NGHE = {
  'search'() { const g = new THREE.Group(); dat(g, kinh(), [0, .06, .01], [0, 0, -.5], 1.45); return g; },
  'convert'() { const q = new THREE.Group(), P = [box([0, 0, 0], [.33, .46, .06], .07, { col: MAU.tool }), box([0, .27, .05], [.25, .11, .03], .025, { col: '#E9F6DD' })]; for (let i = 0; i < 9; i++) P.push(box([-.17 + (i % 3) * .17, .03 - (i / 3 | 0) * .15, .065], [.058, .048, .03], .022, { col: i === 8 ? MAU.model : MAU.giay })); q.add(khoi(P, .012, { bump: .5 })); dat(q, chu('€ → $', .44, .17, { co: .82 }), [0, .27, .105]); return q; },
  'run code'() { const q = new THREE.Group(), g = new THREE.Group(); q.add(khoi([box([0, 0, 0], [.42, .33, .05], .06, { col: MAU.tool }), box([0, .01, .04], [.35, .25, .03], .03, { col: MAU.muc })], .012, { bump: .5 })); dat(q, chu('>_', .34, .3, { font: 'AMC Mono', mau: '#9FE8B8' }), [-.1, .04, .1]); dat(g, q, [0, .04, 0]); return g; },
  // Bàn tính: làm một phép tính
  'calculate'() { const P = [], k = '#E9F6DD'; for (const s of [-1, 1]) P.push(box([s * .38, 0, 0], [.045, .36, .06], .03, { col: MAU.tool, k: .02 }), box([0, s * .33, 0], [.4, .045, .06], .03, { col: MAU.tool, k: .02 })); [[-.26, -.15, .2], [-.26, .02, .13], [-.2, .09, .22]].forEach((h, i) => { const y = .19 - i * .19; P.push(cap([-.36, y, 0], [.36, y, 0], .016, .016, { col: MAU.toolDam, k: .01 })); for (const x of h) for (const d of [0, .1]) P.push(ell([x + d - (x > 0 ? .02 : 0), y, 0], [.047, .075, .075], { col: x > .1 ? MAU.model : k, k: .004 })); }); const g = new THREE.Group(); g.add(khoi(P, .012, { bump: .4 })); return g; },
  // Tờ tài liệu
  'read PDF'() { const g = new THREE.Group(); g.add(khoi([box([0, 0, 0], [.31, .42, .035], .035, { col: MAU.tool }), box([0, -.02, .03], [.25, .34, .02], .018, { col: MAU.giay, k: .004 })], .012, { bump: .4 })); dat(g, chu('PDF', .4, .18, { mau: MAU.toolDam }), [0, .15, .056]); dat(g, chu(['— — —', '— — —', '— —'], .4, .3, { mau: '#A79DAE', co: .7 }), [0, -.13, .056]); return g; },
};
// Tường treo đồ nghề. trong: chỉ còn móc treo, đồ đã bị lấy đi
export function tuongDoNghe({ do: ds = ['search', 'convert', 'run code'], trong = false } = {}) {
  const g = new THREE.Group(), lo = [], b = ds.length * 1.07 / 2, mong = -.5325 * (ds.length - 1); for (let i = -Math.round(b / .235) + 1; i < Math.round(b / .235); i++) for (let j = -3; j <= 3; j++) lo.push(new THREE.Vector3(i * .235, j * .25, .062));
  g.add(khoi([box([0, 0, -.05], [b + .115, 1.02, .07], .06, { col: '#A97B4E' }), box([0, 0, .01], [b - .005, .9, .05], .05, { col: '#DDBB8C', k: .01 })], .026));
  const l = new THREE.InstancedMesh(new THREE.CircleGeometry(.021, 16), new THREE.MeshStandardMaterial({ color: '#8E6539', roughness: 1 }), lo.length); lo.forEach((p, i) => l.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p.x, p.y, p.z))); l.receiveShadow = true; g.add(l); g.userData = { cho: {}, do: {} };
  ds.forEach((t, i) => { const x = mong + i * 1.065; g.userData.cho[t] = [x, .1, .13];
    if (trong) { g.add(khoi([cap([x, .42, .06], [x, .4, .2], .035, .035, { col: '#7A5A3A' }), cap([x, .4, .2], [x, .49, .23], .035, .03, { col: '#7A5A3A', k: .02 })], .014, { bump: .4 })); return; }
    dat(g, g.userData.do[t] = DO_NGHE[t](), [x, .1, .13]); const q = new THREE.Group(); q.add(khoi([box([0, 0, 0], [.4, .11, .035], .035, { col: MAU.toolDam })], .014, { bump: .4 })); dat(q, chu(t, .7, .17, { font: 'AMC Mono', mau: '#fff', co: .74 }), [0, 0, .04]); dat(g, q, [x, -.62, .1]); });
  return g;
}
// Tấm trải trên bàn: ranh giới của ngữ cảnh. Thứ gì nằm trên tấm này thì model thấy
export const tamTrai = (w = 6.4, d = 2.3) => khoi([box([0, .02, 0], [w / 2, .03, d / 2], .028, { col: '#9DBCEF' }), box([0, .035, 0], [w / 2 - .09, .025, d / 2 - .09], .02, { col: '#BFD4F6', k: .004 })], .03, { bump: .5 });
// Thẻ kê nghiêng về phía người xem cho dễ đọc, có một nêm đất phía sau
export const NGHIENG = .5; export const keNghieng = (o, { h = 1, nem = MAU.nguCanh, nghieng = NGHIENG } = {}) => { const q = new THREE.Group(); dat(q, o, [0, sin(nghieng) * h / 2 + .03, 0], [nghieng - PI / 2, 0, 0]); for (const s of [-1, 1]) dat(q, cucDat(.17, nem), [s * .42, 0, -.3 * h]); return q; };
// Cuốn sách dựng đứng: nguồn của một lượt chạy. Gốc ở chân sách, bìa quay về +z
export function sach(ten, tacGia, col = '#3E6E8E') { const g = new THREE.Group(); g.add(khoi([box([0, .92, 0], [.68, .9, .13], .05, { col }), box([.05, .92, 0], [.65, .84, .1], .02, { col: '#F6EBD3', k: .004 }), box([0, .92, .115], [.68, .9, .03], .03, { col, k: .004 })], .02, { bump: .5 })); dat(g, chu(ten, 1.14, .82, { font: 'AMC Title', mau: '#FFF6E0', co: .86 }), [0, 1.18, .15]); dat(g, chu(tacGia, 1.0, .2, { nang: 700, mau: '#FFE3A6', co: .8 }), [0, .42, .15]); return g; }
// Thẻ câu hỏi có một dòng cuối là điều kiện, tô sáng hoặc gỡ ra được. userData.to(u): tô sáng tới đâu; userData.go(u): gỡ dòng đó ra tới đâu
export function theDieuKien(tieuDe, dong, dieuKien, { w = 2.1, h = 1.42, mau = MAU.nguCanh } = {}) {
  const n = dong.length + 1, g = the(tieuDe, [...dong, ' '], { w, h, mau }), s = h * .56 / n * .66, q = new THREE.Group(), m = new THREE.Mesh(new THREE.PlaneGeometry(w * .8, s * 1.3), new THREE.MeshStandardMaterial({ color: '#FFD04A', roughness: .9, polygonOffset: true, polygonOffsetFactor: -1 })), y = -h * .16 - (n - 1) / 2 * s * 1.22;
  dat(q, m, [0, 0, .001]); dat(q, chu(dieuKien, w * .8, s * 1.5, { nang: 800, co: .66 }), [0, 0, .004]); dat(g, q, [0, y, .036]); m.scale.x = .001; m.visible = false;
  g.userData.to = u => { m.visible = u > .01; m.scale.x = Math.max(.001, u); }; g.userData.go = u => { q.visible = u < .99; q.position.set(1.5 * u * u, y + 1.1 * u, .036 + .5 * u); q.rotation.z = -.5 * u; q.scale.setScalar(1 - .5 * u); }; return g;
}
// Đồng tiền
export function dongTien(ky, col = '#EFB73A') { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.CylinderGeometry(.36, .36, .1, 72), clay(col)), v = new THREE.Mesh(new THREE.TorusGeometry(.33, .045, 18, 72), clay(col)); m.rotation.x = PI / 2; v.position.z = .05; for (const o of [m, v]) { o.castShadow = o.receiveShadow = true; g.add(o); } dat(g, chu(ky, .5, .5, { font: 'AMC Title', mau: '#5B3A0C', co: .95 }), [0, .02, .056]); return g; }
// Bàn chải dọn bàn
export function banChai() { const P = [box([0, .34, 0], [.62, .09, .17], .07, { col: '#A97B4E' }), cap([.5, .4, 0], [1.25, .82, 0], .085, .1, { col: '#A97B4E', k: .08 })]; for (let i = 0; i < 9; i++) for (const z of [-.08, .08]) P.push(cap([-.52 + i * .13, .27, z], [-.58 + i * .13, .03, z * 1.3], .05, .042, { col: '#EAD9B4', k: .012 })); return khoi(P, .018, { bump: .6 }); }
// Bong bóng lời: chữ model viết ra. duoi: phía có đuôi, -1 là bên trái
export function bongNoi(dong, { w = 2.2, h = 1.05, duoi = -1, co = .7, nang = 700 } = {}) { const g = new THREE.Group(); g.add(khoi([box([0, 0, 0], [w / 2, h / 2, .07], .2, { col: MAU.giay }), cap([duoi * w * .46, -h * .24, -.05], [duoi * (w * .5 + .28), -h * .52, -.05], .1, .02, { col: MAU.giay, k: .05 })], .02, { bump: .5 })); dat(g, chu(dong, w * .86, h * .78, { nang, co }), [0, 0, .078]); return g; }
// Mũi tên bằng đất đi theo đường cong. userData.ve(u): vẽ tới phần u của đường, 0 là chưa có gì, 1 là đủ (dùng cho chuyển động)
export function muiTen(pts, col = MAU.model, r = .055) { const cv = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), a = cv.getPointAt(.9), z = cv.getPointAt(1), g = new THREE.Group(), th = []; for (let i = 0; i <= 40; i++) th.push(cv.getPointAt(i / 40 * .9)); const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(th), 60, r, 16), clay(col, { bump: .5 })), n = new THREE.Mesh(new THREE.ConeGeometry(r * 2.7, a.distanceTo(z) + r * 2, 28), m.material), d = z.clone().sub(a).normalize(), s = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), m.material); const LEN = new THREE.Vector3(0, 1, 0), dai = a.distanceTo(z) / 2, dayDu = m.geometry.index.count; n.position.copy(a).lerp(z, .5); n.quaternion.setFromUnitVectors(LEN, d); s.position.copy(th[0]); for (const o of [m, n, s]) { o.castShadow = o.receiveShadow = true; g.add(o); }
  g.userData.ve = u => { g.visible = u > .02; m.geometry.setDrawRange(0, u >= 1 ? dayDu : Math.floor(u * 60) * 96); if (u >= 1) { n.position.copy(a).lerp(z, .5); n.quaternion.setFromUnitVectors(LEN, d); return; } const k = Math.max(.001, u * .9), p = cv.getPointAt(k), h = cv.getTangentAt(k); n.position.copy(p).addScaledVector(h, dai); n.quaternion.setFromUnitVectors(LEN, h); }; return g; }
// Cửa xưởng: trong cửa là xưởng, ngoài cửa là thế giới
export function cua(ngoai = '#CFE6F2') { const g = new THREE.Group(), k = '#A97B4E'; g.add(khoi([box([-.78, 1.25, 0], [.1, 1.3, .13], .06, { col: k }), box([.78, 1.25, 0], [.1, 1.3, .13], .06, { col: k }), box([0, 2.52, 0], [.9, .11, .15], .06, { col: k, k: .03 })], .026)); const t = new THREE.Mesh(new THREE.PlaneGeometry(1.46, 2.46), new THREE.MeshBasicMaterial({ color: ngoai, toneMapped: true })); t.position.set(0, 1.23, -.05); g.add(t); g.add(khoi([ell([-.25, .1, 0], [.5, .62, .05], { col: '#C9C98A' }), ell([.34, .02, .02], [.4, .5, .05], { col: '#B4B874', k: .02 }), box([.3, .62, .04], [.13, .12, .03], .02, { col: '#F3E3C4', k: .004 }), cap([.12, .76, .04], [.3, .9, .04], .035, .035, { col: '#C98F55', k: .01 }), cap([.3, .9, .04], [.48, .76, .04], .035, .035, { col: '#C98F55', k: .01 }), box([.3, .8, .04], [.11, .06, .02], .015, { col: '#F3E3C4', k: .004 }), ell([-.28, 1.98, 0], [.17, .17, .05], { col: '#FFD98A', k: .004 })], .014, { bump: .5 })); const c = new THREE.Group(); c.add(khoi([box([.68, 1.22, 0], [.68, 1.18, .05], .05, { col: '#C98F55' }), box([.68, 1.78, .04], [.5, .46, .03], .04, { col: '#D9A56C', k: .01 }), box([.68, .68, .04], [.5, .46, .03], .04, { col: '#D9A56C', k: .01 }), ell([1.2, 1.2, .11], [.07, .07, .07], { col: '#5B3A0C', k: .01 })], .024)); dat(g, c, [-.68, 0, .1], [0, -1.9, 0]); return g; }
// Tủ ngăn kéo: bộ nhớ dài hạn, còn lại sau khi mặt bàn đã dọn
export function tu(nhan = ['about you', 'past work', 'lessons']) {
  const g = new THREE.Group(), P = [box([0, 1.05, 0], [.78, 1.05, .46], .09, { col: MAU.boNho }), box([0, 2.12, 0], [.86, .07, .52], .05, { col: '#A17E9D', k: .01 })]; nhan.forEach((_, i) => { const y = 1.72 - i * .64; P.push(box([0, y, .46], [.67, .27, .05], .05, { col: '#A98AA5' }), ell([0, y - .12, .55], [.09, .055, .06], { col: '#5E4660', k: .01 })); });
  g.add(khoi(P, .024)); nhan.forEach((t, i) => { const q = new THREE.Group(); q.add(khoi([box([0, 0, 0], [.46, .095, .015], .014, { col: MAU.giay })], .012, { bump: .3 })); dat(q, chu(t, .84, .16, { co: .82, nang: 700 }), [0, 0, .02]); dat(g, q, [0, 1.79 - i * .64, .525]); }); return g;
}
// Bàn xoay nặn đất: huấn luyện
export function banXoay() { const g = new THREE.Group(), tru = (r, h, y, c) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.03, h, 96), clay(c)); m.position.y = y; m.castShadow = m.receiveShadow = true; g.add(m); }; tru(1.32, .2, .1, MAU.boNho); tru(1.16, .08, .24, '#B79AB3'); return g; }
export const cucDat = (r, c = MAU.model) => { const m = khoi([ell([0, r * .62, 0], [r, r * .68, r * .9], { col: c }), ell([r * .4, r * .8, r * .1], [r * .5, r * .42, r * .5], { col: c, k: r * .3 })], r * .06); return m; };
export function daoNan() { return khoi([cap([0, -.55, 0], [0, .35, 0], .06, .075, { col: '#9A6B3F' }), box([0, .62, 0], [.13, .26, .022], .02, { col: '#D9C9A8', k: .04 })], .016); }
