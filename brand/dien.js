// Chuyển động dùng chung cho mọi tập. Mỗi khung hình chỉ phụ thuộc vào thời gian t (giây), nên vẽ lại bao nhiêu lần cũng y như nhau.
// Trang của một tập khai các cảnh bằng canh(...), rồi bộ này lo: giờ từng chữ, vật hiện ra và di chuyển, Vẹt thở và chớp mắt, máy quay trôi, chuyển cảnh.
import { THREE } from './sculpt.js'; import { CON } from './mascots.js';
import { MAU, ban, tamTrai, tuongDoNghe, keNghieng } from './workshop.js';
import { giuCanh } from './canh.js';
const { sin, cos, PI, min, max, floor, abs } = Math;
export const kep = u => u < 0 ? 0 : u > 1 ? 1 : u, muot = u => { u = kep(u); return u * u * (3 - 2 * u); }, cham = u => 1 - (1 - kep(u)) ** 3;
const no = u => { u = kep(u) - 1; return 1 + 2.1 * u * u * u + 1.1 * u * u; }, tron = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u), goc = w => w.toLowerCase().replace(/[^a-z0-9]/g, '');

// ---------- giờ của từng chữ ----------
let CHU = [], DAI = 0; export const napGiong = j => { CHU = j.chu.map(w => ({ ...w, g: goc(w.chu) })); DAI = j.dai; }, dai = () => DAI;
const tim = (cum, tu) => { const c = cum.split(/\s+/).map(goc).filter(Boolean); for (let i = tu; i <= CHU.length - c.length; i++) if (c.every((w, k) => CHU[i + k].g === w)) return i; throw new Error(`Không thấy "${cum}" trong lời, từ chữ thứ ${tu}`); };

// ---------- đồ nặn rồi thì dùng lại ----------
const KHO = new Map(), muon = (khoa, nan) => { if (!KHO.has(khoa)) KHO.set(khoa, nan()); return KHO.get(khoa).clone(true); };
export const banGo = (...a) => muon('ban' + a, () => ban(...a)), trai = (...a) => muon('trai' + a, () => tamTrai(...a)), tuongGo = c => { const g = muon('tuong' + JSON.stringify(c), () => tuongDoNghe(c)); return g; };

// ---------- một vật trong cảnh ----------
class Vat {
  constructor(o, p, r, s) { Object.assign(this, { o, p, r, s, buoc: [], an: null }); }
  // hiện ra lúc t. kieu 'no': nở ra tại chỗ; 'roi': rơi xuống; 'ha': hạ từ trên cao; 'bay': bay từ điểm tu tới
  hien(t, kieu = 'no', { d = { no: .55, roi: .5, ha: 1, bay: .9 }[kieu], tu, cao = 2.4 } = {}) { this.vao = { t, kieu, d, tu, cao }; return this; }
  bien(t, d = .4) { this.ra = { t, d }; return this; }
  di(t, d, { p, r, s }) { this.buoc.push({ t, d, p, r, s }); return this; }
  nhun(...ts) { (this.nh ??= []).push(...ts); return this; }
  rieng(f) { this.f = f; return this; }
  dat(t) {
    let { p, r, s } = this; for (const b of this.buoc) { const u = muot((t - b.t) / b.d); if (u <= 0) continue; if (b.p) p = tron(p, b.p, u); if (b.r) r = tron(r, b.r, u); if (b.s) s += (b.s - s) * u; }
    let hien = true; const v = this.vao; if (v) { const u = (t - v.t) / v.d; if (u <= 0) hien = false; else if (u < 1) {
      if (v.kieu === 'no') { s *= max(.001, no(u)); p = [p[0], p[1] + .16 * (1 - cham(u)), p[2]]; }
      if (v.kieu === 'roi') { const k = .62; p = [p[0], p[1] + (u < k ? v.cao * (1 - (u / k) ** 2) : .07 * sin((u - k) / (1 - k) * PI)), p[2]]; }
      if (v.kieu === 'ha') p = [p[0], p[1] + v.cao * (1 - cham(u)), p[2]];
      if (v.kieu === 'bay') { const k = muot(u), q = tron(v.tu, p, k); p = [q[0], q[1] + .5 * sin(k * PI), q[2]]; s *= .55 + .45 * k; } } }
    if (this.ra) { const u = (t - this.ra.t) / this.ra.d; if (u >= 1) hien = false; else if (u > 0) s *= max(.001, 1 - muot(u)); }
    for (const n of this.nh || []) { const u = (t - n) / .5; if (u > 0 && u < 1) s *= 1 + .13 * sin(u * PI); }
    this.o.visible = hien; this.o.position.set(...p); this.o.rotation.set(...r); this.o.scale.setScalar(s); this.f?.(t, this.o);
  }
}
// Vẹt: thở, chớp mắt, xoay đầu, và giơ cánh bằng cách thay khối nặn như phim đất sét
class Vet extends Vat {
  constructor(canh, p, r, s) { super(new THREE.Group(), p, r, s); this.canh = [[-1, canh]]; this.quay = []; this.khoi = {}; this.them(canh); }
  them(k) { if (this.khoi[k]) return; const [c, n] = k.split(':'), o = muon('vet' + k, () => CON.vet({ canh: c, ...(n && { nang: +n }) })); this.khoi[k] = o; this.o.add(o); this.matCu ??= {}; this.matCu[k] = []; o.traverse(m => m.userData.mat && this.matCu[k].push(m)); }
  gio(t, len = true) { const b = ['chi:0.2', 'chi:0.5', 'chi:0.8']; [...(len ? b : [...b].reverse()), len ? 'chi' : 'xuoi'].forEach((k, i) => { this.them(k); this.canh.push([t + i * .1, k]); }); return this; }
  // nhảy lên một cái, có nhún lúc chạm đất; mở to mắt từ t0 tới t1
  nhay(t, h = .32, d = .42) { (this.nhun2 ??= []).push({ t, h, d }); return this; }
  toMat(t0, t1, k = 1.28) { (this.to ??= []).push({ t0, t1, k }); return this; }
  nhin(t, { cui, xoay, nghieng }, d = .7) { this.quay.push({ t, d, v: [cui, xoay, nghieng] }); return this; }
  dat(t) { super.dat(t); let g = [0, 0, 0]; for (const q of this.quay) { const u = muot((t - q.t) / q.d); g = g.map((a, i) => q.v[i] === undefined ? a : a + (q.v[i] - a) * u); }
    this.o.rotation.x += g[0]; this.o.rotation.y += g[1]; this.o.rotation.z += g[2] + .008 * sin(t * 1.1); const tho = sin(t * 1.9); this.o.scale.y *= 1 + .007 * tho; this.o.scale.x *= 1 - .003 * tho;
    for (const n of this.nhun2 || []) { const u = (t - n.t) / n.d, v = (t - n.t - n.d) / .24; if (u > 0 && u < 1) { this.o.position.y += n.h * 4 * u * (1 - u); this.o.scale.y *= 1 + .07 * sin(u * PI); this.o.scale.x *= 1 - .04 * sin(u * PI); } else if (v >= 0 && v < 1) { const q = sin(v * PI); this.o.scale.y *= 1 - .11 * q; this.o.scale.x *= 1 + .06 * q; } }
    let mo = 1; for (const m of this.to || []) mo += (m.k - 1) * muot((t - m.t0) / .16) * (1 - muot((t - m.t1) / .25));
    const k = this.canh.filter(c => c[0] <= t).at(-1)[1]; for (const n in this.khoi) this.khoi[n].visible = n === k;
    // chớp mắt: cứ khoảng bốn giây một lần, lệch nhau nhưng cố định theo t
    const c = floor(t / 4.1), luc = c * 4.1 + .8 + (c * 7919 % 23) / 23 * 2.2, u = (t - luc) / .2, nham = u > 0 && u < 1 ? sin(u * PI) : 0; for (const m of this.matCu[k]) m.scale.set(mo, mo * (1 - .9 * nham), mo); }
}

// ---------- cảnh ----------
const CANH = []; export const TIENG = [];
// tu: mấy chữ đầu của câu mở cảnh. dung(S): đặt đồ. ve(x, t, S): vẽ chữ phẳng lên trên, hệ toạ độ 1920x1080 (khung dọc thì 1080x1920). may: máy quay lúc cuối cảnh. troi: máy lùi thêm bao nhiêu lúc đầu
export const canh = (ten, tu, { may, dung, ve, troi = .03 }) => { const i = tim(tu, CANH.length ? CANH.at(-1).chu + 1 : 0); CANH.push({ ten, chu: i, may, dung, ve, troi }); };
export function xepCanh() { CANH.forEach((c, k) => { const a = CHU[c.chu], b = CHU[c.chu - 1]; c.bd = k ? a.tu - min(.7, (a.tu - b.den) * .55) : 0; }); CANH.forEach((c, k) => { c.kt = CANH[k + 1]?.bd ?? DAI; }); return CANH.map(c => ({ ten: c.ten, bd: c.bd, kt: c.kt })); }
function moCanh(c) {
  if (c.S) return c.S; const K = giuCanh(), S = c.S = { K, vat: [], bd: c.bd, kt: c.kt, vat3: [],
    luc: (cum, k = 0, sau) => CHU[tim(cum, sau === undefined ? c.chu : tim(sau, c.chu)) + k].tu, het: (cum, sau) => CHU[tim(cum, sau === undefined ? c.chu : tim(sau, c.chu)) + cum.split(/\s+/).map(goc).filter(Boolean).length - 1].den,
    dat(o, p = [0, 0, 0], r = [0, 0, 0], s = 1) { const v = new Vat(o, p, r, s); K.g.add(o); S.vat.push(v); return v; },
    nam: (t, x, z, xoay = 0, s = 1, c) => S.dat(keNghieng(t, c), [x, 0, z], [0, xoay, 0], s),
    vet(canh = 'xuoi', p = [-2.6, 0, -.55], xoay = .16, s = .92, cui = 0) { const v = new Vet(canh, p, [cui, xoay, 0], s); K.g.add(v.o); S.vat.push(v); return v; },
    tieng(t, ten, to = 1) { TIENG.push({ t, ten, to }); }, nhac(t, to) { TIENG.push({ t, ten: 'nhac', to }); } };
  c.dung(S); return S;
}
// Máy quay đi qua nhiều góc: [[giây bắt đầu đi, góc máy, đi trong mấy giây], …]. Thêm 'hoa' ở cuối thì không đi mà hoà mờ sang góc mới:
// dùng khi đường đi lướt qua nhiều thẻ có sọc, vì lướt nhanh qua chúng là hình chớp quá ba lần một giây (đo bằng flash.py)
export const quay = (t, ds) => ds.reduce((a, [t0, b, d = .9, kieu]) => { if (kieu === 'hoa') return t < t0 ? a : { ...b, hoa: t < t0 + d ? [t0, d] : null }; const u = a ? muot((t - t0) / d) : 1; return u <= 0 ? a : { pos: tron(a?.pos ?? b.pos, b.pos, u), look: tron(a?.look ?? b.look, b.look, u), fov: (a?.fov ?? b.fov) + (b.fov - (a?.fov ?? b.fov)) * u }; }, null);
const MAY = new THREE.PerspectiveCamera(), mayLuc = (c, t) => { const m = typeof c.may === 'function' ? c.may(t, c.S) : c.may, u = kep((t - c.bd) / (c.kt - c.bd)), k = 1 + c.troi * (1 - muot(u)); return { ...m, pos: m.pos.map((v, i) => m.look[i] + (v - m.look[i]) * k) }; };
function veCanh(c, t, w, h, n, tm = t) {
  const S = moCanh(c), hoa = tm === t && mayLuc(c, t).hoa; if (hoa) { const a = veCanh(c, t, w, h, n, hoa[0] - .001), b = veCanh(c, t, w, h, n, t + 1e-9), x = a.getContext('2d'); x.globalAlpha = muot((t - hoa[0]) / hoa[1]); x.drawImage(b, 0, 0); x.globalAlpha = 1; return a; }
  for (const v of S.vat) v.dat(t); const m = mayLuc(c, tm), o = S.K.chup(m, w, h, n), x = o.getContext('2d');
  MAY.fov = m.fov; MAY.aspect = w / h; MAY.position.set(...m.pos); MAY.lookAt(...m.look); MAY.updateProjectionMatrix(); MAY.updateMatrixWorld();
  const [W0, H0] = w > h ? [1920, 1080] : [1080, 1920]; S.chieu = (...p) => { const v = new THREE.Vector3(...p).project(MAY); return [(v.x + 1) * W0 / 2, (1 - v.y) * H0 / 2]; };
  x.save(); x.scale(w / W0, h / H0); c.ve?.(x, t, S); x.restore(); return o;
}
const TAN = .55; // giây hoà hai cảnh vào nhau
export function khung(t, w = 1920, h = 1080, n = 32) {
  let k = CANH.findIndex(c => t < c.kt); if (k < 0) k = CANH.length - 1; const c = CANH[k], u = (t - c.bd) / TAN; CANH.forEach((q, i) => { if (q.S && (i < k - 1 || i > k + 1)) { delete q.S; } });
  if (!k || u >= 1) return veCanh(c, t, w, h, n); const a = veCanh(CANH[k - 1], t, w, h, n), b = veCanh(c, t, w, h, n), x = a.getContext('2d'); x.globalAlpha = muot(u); x.drawImage(b, 0, 0); return a;
}
export const moHet = () => CANH.forEach(moCanh);
// Chữ phẳng hiện ra lúc t0 (và mờ đi lúc t1): ve() được gọi với độ mờ và độ trượt đã đặt sẵn
export const hien = (x, t, t0, ve, { d = .4, len = 14, t1 = 1e9 } = {}) => { const a = cham((t - t0) / d) * (1 - muot((t - t1) / .35)); if (a <= .004) return; x.save(); x.globalAlpha *= a; x.translate(0, len * (1 - cham((t - t0) / d))); ve(a); x.restore(); };
