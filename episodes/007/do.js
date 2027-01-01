// Đồ và bộ máy riêng của tập 007: chồng thẻ có mẩu ghi, cái khay, sợi chỉ, và cách chúng đi lại.
// Luật của tập nằm ở đây: mẩu ghi bám theo thẻ của nó; thẻ đổi thì cảnh gọi roiTu(...) để mẩu từ thẻ đó trở lên rơi hết.
import { MAU, dat, dongChu, theNam } from '/brand/workshop.js';
import { THREE, ell, cap, box, field, mesh, clay } from '/brand/sculpt.js';
import { muot, cham, kep } from '/brand/dien.js';
const { sin, cos, PI, min, max } = Math;
const nan = (list, cell = .02, b = {}) => { const m = new THREE.Mesh(mesh(field(list), cell), clay('#fff', { vertexColors: true, ...b })); m.castShadow = m.receiveShadow = true; return m; };
const KHO = new Map(), kho = (k, f) => { if (!KHO.has(k)) KHO.set(k, f()); return KHO.get(k).clone(); };

// ---------- mẩu ghi: hai nửa, KEY bên trái, VALUE bên phải. cham: có chấm đất của cái đồng hồ nằm bên trong ----------
export const TW = 1.86, TH = .36, TK = .7, VANG = '#F5B51E';
export function mauGhi(key, val, { cham: c = false, w = TW, k = TK, co = .142 } = {}) {
  const g = new THREE.Group(), h = TH; g.add(kho(`mau ${w} ${k}`, () => nan([box([-w / 2 + k / 2, 0, 0], [k / 2, h / 2, .06], .05, { col: '#6E6880' }), box([k / 2, 0, 0], [(w - k) / 2, h / 2, .06], .05, { col: '#E4E1EA', k: .004 }), cap([-w / 2 + k, -h, .075], [-w / 2 + k, h, .075], .016, .016, { op: -1, k: .012 })], .014, { bump: .35 })));
  if (key) dat(g, dongChu(key, co, { nang: 800, mau: '#fff', giua: true, sang: .25 }), [-w / 2 + k / 2, 0, .066]); if (val) dat(g, dongChu(val, co, { nang: 800, giua: true }), [k / 2 - (c ? .08 : 0), 0, .066]);
  if (c) { const b = new THREE.Mesh(new THREE.SphereGeometry(.062, 20, 14), clay(VANG, { bump: .2 })); b.scale.z = .6; b.position.set(w / 2 - .11, 0, .06); b.castShadow = true; b.name = 'cham'; g.add(b); } return g;
}
// ---------- khay: giá gỗ nhiều ngăn, mỗi ngăn cao bằng một thẻ, nên mẩu ghi trượt ngang là về đúng thẻ ----------
export const W = 3.95, H = .46, DAY = 1.1, KHE = .02, NHIP = H + KHE;
export function khayGo(n = 5, w = TW) { return kho(`khay ${n} ${w}`, () => { const h = n * NHIP + .06, c = '#A97B4E', P = [box([0, h / 2, -.16], [w / 2 + .12, h / 2, .04], .03, { col: '#C79A66' })]; for (const s of [-1, 1]) P.push(box([s * (w / 2 + .12), h / 2, 0], [.055, h / 2 + .03, .2], .04, { col: c, k: .01 })); for (let i = 0; i <= n; i++) P.push(box([0, .03 + i * NHIP, 0], [w / 2 + .12, .03, .2], .025, { col: c, k: .01 })); return nan(P, .024, { bump: .6 }); }); }
export const oKhay = i => .06 + i * NHIP + H / 2 - .02;

export const theChong = (ten, dong = [], o = {}) => theNam(ten, dong, { w: W, h: H, d: DAY, bTen: 1.2, co: .168, coTen: .155, ...o });
const tron = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u), cong = (a, b) => a.map((v, i) => v + b[i]);
const rung = id => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 997; return h / 997 - .5; };

// Một dãy dời chỗ có thật: [{t, d, v:[x,y,z]}] cộng dồn vào vị trí
const doi = (ds, t) => ds.reduce((p, q) => { const u = muot((t - q.t) / q.d); return u > 0 ? cong(p, q.v.map(k => k * u)) : p; }, [0, 0, 0]);
// Nhô ra rồi về: [{t, d, v}]; giữ: [{t0, t1, v}]
const nhoTong = (c, t) => { let p = [0, 0, 0]; for (const q of c.nho) { const u = (t - q.t) / q.d; if (u > 0 && u < 1) p = cong(p, q.v.map(k => k * sin(u * PI))); } for (const q of c.giu) { const u = muot((t - q.t0) / .35) * (1 - muot((t - q.t1) / .35)); if (u > 0) p = cong(p, q.v.map(k => k * u)); } return p; };

export function chongThe(S, { x = -1.75, z = .3, y = .06, s = 1, mo = [1.3, 2.0, .2] } = {}) {
  const st = { the: {}, ghi: [], kf: [], dich: [], x, y, z, s, S, mo };
  st.goc = t => cong([x, y, z], doi(st.dich, t));
  // thẻ mới. id là tên gọi trong cảnh
  st.them = (id, o) => { const c = { id, o, h: o.userData.h + KHE, co: [], nho: [], giu: [], lech: [], kf0: [] }; c.v = S.dat(o).rieng(t => dungThe(c, t)); st.the[id] = c; return c; };
  // từ lúc t, chồng xếp theo thứ tự ids (từ đáy lên), các thẻ trôi tới chỗ mới trong d giây
  st.xep = (t, ids, d = .45) => { let yy = 0; const Y = {}; for (const i of ids) { Y[i] = yy; yy += st.the[i].h; } st.kf.push({ t, d, Y, ids, cao: yy }); return st; };
  const caoThe = (c, t) => { let v = null; for (const k of st.kf) { if (!(c.id in k.Y)) continue; if (v === null) v = k.Y[c.id]; else v += (k.Y[c.id] - v) * muot((t - k.t) / k.d); } return v ?? 0; };
  st.cao = t => { let v = 0, dau = true; for (const k of st.kf) { if (dau) { v = k.cao; dau = false; } else v += (k.cao - v) * muot((t - k.t) / k.d); } return v; };
  // có mặt: vao(t, kieu) và ra(t, kieu). kieu: 'roi' rơi từ trên, 'len' nhấc lên, 'trai' / 'phai' trượt ngang, 'truoc' trượt từ phía người xem, 'san' có sẵn, 'no' nở ra
  st.vao = (id, t, kieu = 'roi', d = .5) => { st.the[id].co.push({ t, kieu, d }); return st; };
  st.ra = (id, t, kieu = 'len', d = .5) => { const c = st.the[id].co; if (!c.length) c.push({ t: -9, kieu: 'san', d: .01 }); c.at(-1).ra = { t, kieu, d }; return st; };
  const HUONG = { roi: [0, 4.8, 0], len: [0, 4.8, 0], trai: [-7.5, 0, 0], phai: [8, 0, 0], truoc: [-1.2, 0, 4.6], san: [0, 0, 0], no: [0, 0, 0] };
  const viThe = (c, t) => { let p = cong(st.goc(t), [rung(c.id) * .06, caoThe(c, t) * s, 0]); p = cong(p, doi(c.lech, t)); p = cong(p, nhoTong(c, t)); let hien = c.co.length === 0, sc = 1; const k = c.co.filter(q => t >= q.t).at(-1); if (k) { hien = true; const u = (t - k.t) / k.d; if (u < 1 && k.kieu !== 'san') { if (k.kieu === 'no') sc = max(.001, cham(u)); else { const e = k.kieu === 'roi' ? (u < .72 ? 1 - (u / .72) ** 2 : -.008 * sin((u - .72) / .28 * PI)) : 1 - muot(u); p = cong(p, HUONG[k.kieu].map(v => v * e)); } } if (k.ra && t >= k.ra.t) { const r = (t - k.ra.t) / k.ra.d; if (r >= 1) hien = false; else if (k.ra.kieu === 'no') sc = 1 - muot(r); else p = cong(p, HUONG[k.ra.kieu].map(v => v * (k.ra.kieu === 'len' ? r * r : muot(r)))); } } return { p, hien, sc }; };
  st.viThe = (id, t) => viThe(st.the[id], t);
  const dungThe = (c, t) => { const { p, hien, sc } = viThe(c, t); c.o.visible = hien; c.o.position.set(...p); c.o.rotation.set(0, rung(c.id) * .012, 0); c.o.scale.setScalar(s * sc); c.f?.(t, c.o); };
  // cả chồng được đưa vào một lần nữa: nhấc cả khối lên, rồi thả từng thẻ từ dưới lên
  st.nhac = (t, ids, d = .5, kieu = 'len') => { ids.forEach(i => st.ra(i, t, kieu, d)); S.tieng(t + .05, 'quet', .6); return st; };
  // cach 0: thả cả khối một lần. Thả từng thẻ cách nhau dưới .3 giây thì bóng từng thẻ quét sọc trên tường, đo ra chớp
  st.tha = (t, ids, cach = 0, kieu = 'roi', d = .5) => { ids.forEach((i, k) => { st.vao(i, t + k * cach, kieu, d); if (!cach && k) return; S.tieng(t + k * cach + (kieu === 'roi' ? .36 : d - .08), 'dat', .7); }); return st; };
  // gửi lại cả chồng: khối thẻ trượt ngang ra rồi trượt vào. Đi ngang thì mép ngang của các thẻ không quét qua tường nên không chớp
  st.gui = (t, ids, nghi = .15) => { st.nhac(t, ids, .7, 'trai'); return st.tha(t + .7 + nghi, ids, 0, 'trai', .7); };
  st.nhun = (id, t, v = [0, 0, .35], d = .6) => { st.the[id].nho.push({ t, d, v }); return st; };
  st.keo = (id, t0, t1, v = [0, 0, .5]) => { st.the[id].giu.push({ t0, t1, v }); return st; };
  // ---------- mẩu ghi ----------
  const canh = (id, t) => { const { p, hien } = viThe(st.the[id], t), h = st.the[id].o.userData.nay ?? H; return { p: cong(p, [((st.the[id].o.userData.w ?? W) / 2 + TW / 2 - .1) * s, h / 2 * s, (DAY / 2 - .02) * s]), r: [0, 0, 0], s, hien }; };
  st.canh = canh;
  // nặn một mẩu cho thẻ id lúc t: hiện ra ở miệng Vẹt rồi về mép phải thẻ
  st.nan = (id, key, val, t, { cham: c = false, tu = st.mo, d = .5, im, san, o, co } = {}) => {
    const g = { id, moc: [], o: o || mauGhi(key, val, { cham: c, ...(co && { co }) }), t }; if (san) g.moc.push({ t: -9, d: .01, f: q => canh(id, q) }); else g.moc.push({ t: t - .01, d: .01, f: () => ({ p: tu, r: [0, 0, 0], s: s * .55 }) }, { t: t + d * .4, d: d * .6, f: q => canh(id, q), vong: [0, .12, .35] });
    g.v = S.dat(g.o).rieng((q, o) => dungGhi(g, q, o)); st.ghi.push(g); if (!san && !im) { S.tieng(t, 'pop', .6); S.tieng(t + d, 'cham', .6); } return g; };
  const dungGhi = (g, t, o) => { if (t < (g.moc[0].t)) { o.visible = false; return; } let a = null; for (const m of g.moc) { const u = (t - m.t) / m.d; if (u <= 0 && a) break; const b = m.f(t); if (!a || u >= 1) { a = b; continue; } if (m.roi) { const e = u * u, k = min(1, u * 1.25), z = b.p; a = { p: [a.p[0] + (z[0] - a.p[0]) * u, a.p[1] + (z[1] - a.p[1]) * (k * k) + (k >= 1 ? .06 * sin((u - .8) / .2 * PI) : 0), a.p[2] + (z[2] - a.p[2]) * cham(u)], r: tron(a.r, b.r, muot(u)), s: b.s, hien: true }; } else { const k = muot(u); a = { p: cong(tron(a.p, b.p, k), (m.vong || [0, 0, 0]).map(v => v * sin(k * PI))), r: tron(a.r, b.r, k), s: a.s + (b.s - a.s) * k, hien: a.hien }; } }
    let sc = a.s; const u0 = (t - g.t) / .22; if (g.moc[0].t > -1 && u0 < 1) sc *= max(.001, cham(u0)); if (g.mat) { const u = (t - g.mat.t) / g.mat.d; if (u >= 1) { o.visible = false; return; } if (u > 0) sc *= 1 - muot(u); } for (const n of g.nhun || []) { const u = (t - n) / .5; if (u > 0 && u < 1) sc *= 1 + .16 * sin(u * PI); }
    let lac = 0; for (const n of g.lac || []) { const u = (t - n.t) / n.d; if (u > 0 && u < 1) lac = .09 * sin(u * PI * 4) * sin(u * PI); }
    o.visible = a.hien !== false; o.position.set(...a.p); o.rotation.set(a.r[0], a.r[1], a.r[2] + lac); o.scale.setScalar(max(.001, sc)); g.f?.(t, o); };
  // rơi xuống trước chồng thẻ. k: mẩu thứ mấy trong đống, để không đè nhau
  st.roi = (g, t, k = 0, { x: x1 = 2.8, z: z1 = 0, d = .62, cot = 1, buoc = .42 } = {}) => { const q = rung('r' + g.id + k), p = [x1 + (k % cot) * 1.62 + ((k / cot | 0) % 2) * .3 + q * .1, .13, z1 + (k / cot | 0) * buoc + .05 * (k % 2)], r = [-.95, 0, q * .22]; g.moc.push({ t, d, roi: true, f: () => ({ p, r, s: s * .82 }) }); S.tieng(t + d * .8, 'goc', .55); return g; };
  st.toi = (g, t, f, d = .5, vong) => { g.moc.push({ t, d, f: typeof f === 'function' ? f : () => f, vong }); return g; }; // tới một chỗ bất kỳ
  st.cat = (g, t, kh, i, d = .5) => { g.moc.push({ t, d, f: q => kh.o(i, q), vong: [0, 0, .25] }); S.tieng(t + d - .05, 'goc', .5); return g; }; // cất vào ngăn thứ i của khay
  st.ve = (g, t, d = .5, id = g.id) => { g.moc.push({ t, d, f: q => canh(id, q), vong: [0, 0, .25] }); S.tieng(t + d - .05, 'cham', .6); return g; }; // từ khay trượt về thẻ
  st.mat = (g, t, d = .3) => { g.mat = { t, d }; return g; };
  st.lac = (g, t, d = .5) => { (g.lac ??= []).push({ t, d }); return g; };
  st.nhunGhi = (g, ...t) => { (g.nhun ??= []).push(...t); return g; };
  return st;
}
// Khay trong cảnh. o(i, t): chỗ của ngăn i lúc t
export function khay(S, { x = 3.25, z = .62, y = 0, n = 5, s = 1 } = {}) { const k = { dich: [], x, z }; const p = t => cong([x, y, z], doi(k.dich, t)); k.p = p; k.v = S.dat(khayGo(n)).rieng((t, o) => { o.position.set(...p(t)); o.scale.setScalar(s); k.f?.(t, o); }); k.o = (i, t) => ({ p: cong(p(t), [0, oKhay(i) * s, .1 * s]), r: [0, 0, 0], s }); return k; }

// ---------- sợi chỉ: từ mắt Vẹt xuống một mẩu ghi. ve(u) vẽ tới đâu ----------
export function soiChi(a, b, r = .02, mau = '#FFB020', giua) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), M = giua ? new THREE.Vector3(...giua) : A.clone().lerp(B, .5).add(new THREE.Vector3(0, .2, .35)); const c = new THREE.QuadraticBezierCurve3(A, M, B), m = new THREE.Mesh(new THREE.TubeGeometry(c, 40, r, 10), new THREE.MeshStandardMaterial({ color: mau, emissive: mau, emissiveIntensity: .75, roughness: .6 })), n = m.geometry.index.count; m.userData.ve = (u, tu = 0) => { m.visible = u > .02 && u > tu; const i = Math.floor(u * 40) * 60, j = Math.floor(tu * 40) * 60; m.geometry.setDrawRange(j, max(0, min(n, i) - j)); }; m.userData.cong = c; return m; }
// Bục gỗ cho Vẹt đứng
export const buc = (h = .5, w = 1.5) => kho(`buc ${h} ${w}`, () => nan([box([0, h / 2, .12], [w / 2, h / 2, .67], .05, { col: '#A97B4E' })], .03, { bump: .6 }));

// ---------- chữ lật trên một thẻ, như lịch lật: ds = [[lúc, chữ], …], cái đầu có sẵn. Dùng cho giờ của thẻ CLOCK ----------
export function chuLat(c, ds, { co = .168, i = 0 } = {}) { const D = c.o.userData.dong[i], M = ds.map(([t, s], k) => { const m = dongChu(s, co); m.position.copy(D.position); c.o.add(m); return [k ? t : -9, m]; }), f0 = c.f; D.visible = false; c.f = (t, o) => { f0?.(t, o); M.forEach(([a, m], k) => { const b = M[k + 1]?.[0] ?? 1e9, vao = kep((t - a - .13) / .14), ra = kep((t - b) / .13), y = vao * (1 - ra); m.visible = y > .02; m.scale.y = max(.02, y); }); }; return M.map(m => m[1]); }
// Vệt sáng sau một cụm chữ trên mesh dongChu m, từ t0 tới t1
export function sangChu(c, m, cum, t0, t1 = 1e9, mau = '#FFD04A') { const [a, b] = m.userData.cho(cum), co = m.userData.co, q = new THREE.Mesh(new THREE.PlaneGeometry(1, co * 1.3).translate(.5, 0, 0), new THREE.MeshStandardMaterial({ color: mau, roughness: .9, polygonOffset: true, polygonOffsetFactor: -1, transparent: true, depthWrite: false })); q.renderOrder = 1; q.position.set(a - .03, 0, -.003); m.add(q); const f0 = c.f; c.f = (t, o) => { f0?.(t, o); const u = muot((t - t0) / .35) * (1 - muot((t - t1) / .3)); q.visible = u > .01; q.scale.x = max(.001, (b - a + .06) * u); }; return q; }
// Lớp men trong phủ lên thẻ: u là phủ tới đâu, từ trái sang phải
export function men(w = W, h = H) { const m = new THREE.Mesh(new THREE.BoxGeometry(w + .09, h + .035, DAY + .1).translate((w + .09) / 2, 0, 0), new THREE.MeshPhysicalMaterial({ color: '#9FDCFB', transparent: true, opacity: .19, roughness: .04, clearcoat: 1, clearcoatRoughness: .02, depthWrite: false })); m.renderOrder = 5; const g = new THREE.Group(); g.add(m); m.position.set(-(w + .09) / 2, h / 2, 0); g.userData.phu = u => { g.visible = u > .01; m.scale.x = max(.001, u); }; return g; }
// Một nửa của mẩu ghi, đứng riêng (cho cảnh tách đôi). nua: 0 là KEY, 1 là VALUE. Gốc trùng gốc của cả mẩu, nên đặt cạnh nhau là khít
export function nuaGhi(chu, nua, { cham: c = false, co = .142 } = {}) { const g = new THREE.Group(), h = TH, x0 = nua ? -TW / 2 + TK : -TW / 2, w = nua ? TW - TK : TK; g.add(kho('nua' + nua, () => nan([box([x0 + w / 2, 0, 0], [w / 2, h / 2, .06], .05, { col: nua ? '#E4E1EA' : '#6E6880' })], .014, { bump: .35 }))); dat(g, dongChu(chu, co, { nang: 800, giua: true, ...(nua ? {} : { mau: '#fff', sang: .25 }) }), [x0 + w / 2, 0, .066]); return g; }
// Mẩu ghi nhỏ cho một mẩu chữ (token)
export function mauNho(chu) { const g = new THREE.Group(); g.add(kho('nho', () => nan([box([0, 0, 0], [.21, TH / 2, .06], .05, { col: '#E4E1EA' }), box([-.17, 0, 0], [.045, TH / 2, .062], .03, { col: '#6E6880', k: .004 })], .014, { bump: .35 }))); dat(g, dongChu(chu, .115, { nang: 800, giua: true }), [.025, 0, .066]); return g; }
// Món đồ nghề của thẻ TOOLS trong lượt chạy thật: viên đất xanh lá có tên. xaoTool: ds = [[lúc, [món nào ở chỗ 0, 1, 2]], …], cái đầu có sẵn
export const vienTool = (chu, co = .182, w = 1.09) => { const g = new THREE.Group(); g.add(kho('vien' + w, () => nan([box([0, 0, 0], [w / 2, .155, .06], .06, { col: MAU.toolDam })], .014, { bump: .4 }))); dat(g, dongChu(chu, co, { nang: 800, mau: '#fff', giua: true, sang: .25 }), [0, 0, .066]); return g; };
export function xaoTool(c, ten, ds, { d = .7, b = 1.0, w = 1.09, co } = {}) { const U = c.o.userData, M = ten.map(n => { const m = vienTool(n, co, w); c.o.add(m); return m; }), x0 = -U.w / 2 + b + w / 2 + .045, cho = i => x0 + i * (w + .03), f0 = c.f; c.f = (t, o) => { f0?.(t, o); M.forEach((m, k) => { let x = cho(ds[0][1].indexOf(k)), z = 0, y = 0; ds.slice(1).forEach(([a, tt]) => { const u = (t - a) / d, x1 = cho(tt.indexOf(k)); if (u <= 0) return; const di = x1 - x; x += di * muot(u); if (u < 1 && Math.abs(di) > .01) { z += .5 * sin(u * PI) * (1 + .5 * k); y += .16 * sin(u * PI) * (k - 1); } }); m.position.set(x, U.nay / 2 + y, DAY / 2 + .02 + z); }); }; return M; }

// ---------- đồng tiền xếp chồng: chiều cao của mỗi đồng đúng bằng giá của nó. DV: cao bao nhiêu cho giá 1 ----------
export const DV = .13; export const dong = (gia, r = .62, dv = DV, col = '#E9AE2E') => { const h = max(.012, gia * dv - .008), b = min(.03, h / 3), m = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [r - b, 0], [r, b], [r, h - b], [r - b, h], [0, h]].map(p => new THREE.Vector2(...p)), 72), clay(col, { bump: .25 })); m.castShadow = m.receiveShadow = true; return m; };
// Đồng hồ cát. chinhCat(o, u): cát đã chảy tới đâu
export const chinhCat = (o, u) => { const a = o.getObjectByName('tren'), b = o.getObjectByName('duoi'), c = o.getObjectByName('dong'); a.scale.setScalar(max(.001, (1 - u) ** .5)); b.scale.setScalar(max(.001, u ** .5)); c.visible = u > .01 && u < .985; return o; };
export function dongCat() { const g = new THREE.Group(), go = '#A97B4E', L = (P, m) => { const q = new THREE.Mesh(new THREE.LatheGeometry(P.map(p => new THREE.Vector2(...p)), 48), m); q.castShadow = true; g.add(q); return q; }, cat = clay('#E3B257', { bump: .3 }); for (const y of [0, 1.22]) L([[0, y], [.4, y], [.42, y + .04], [.4, y + .1], [0, y + .1]], clay(go)); for (let i = 0; i < 3; i++) { const a = i / 3 * PI * 2 + .5, m = new THREE.Mesh(new THREE.CylinderGeometry(.028, .028, 1.14, 12), clay(go)); m.position.set(cos(a) * .35, .66, sin(a) * .35); m.castShadow = true; g.add(m); }
  const kinh = L([[.27, .1], [.29, .22], [.25, .42], [.045, .66], [.25, .9], [.29, 1.1], [.27, 1.22]], new THREE.MeshPhysicalMaterial({ color: '#DDEFF5', transparent: true, opacity: .32, roughness: .05, side: THREE.DoubleSide, depthWrite: false })); kinh.castShadow = false; const tren = L([[0, 0], [.22, .22], [0, .22]], cat), duoi = L([[0, .3], [.25, .02], [.25, 0], [0, 0]], cat), dg = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .5, 8), cat); tren.name = 'tren'; tren.position.y = .67; duoi.name = 'duoi'; duoi.position.y = .11; dg.name = 'dong'; dg.position.y = .42; g.add(dg); return chinhCat(g, 0); }
// Dây buộc quanh chồng thẻ, phía trước: hai vòng dọc. userData.dut(u): đứt và rơi ra
export function dayBuoc(w, h, d) { const g = new THREE.Group(), M = clay('#8A5A2E', { bump: .6 }), S1 = [];  for (const s of [-1, 1]) { const x = w * (s < 0 ? -.2 : .42), P = [[x, .0, d / 2 + .03], [x, h + .03, d / 2 + .03], [x, h + .03, -d / 2]], cv = new THREE.CurvePath(); for (let i = 0; i < 2; i++) cv.add(new THREE.LineCurve3(new THREE.Vector3(...P[i]), new THREE.Vector3(...P[i + 1]))); const m = new THREE.Mesh(new THREE.TubeGeometry(cv, 60, .035, 10), M), n = new THREE.Mesh(new THREE.SphereGeometry(.075, 18, 12), M); n.position.set(x, h * .97, d / 2 + .05); for (const o of [m, n]) { o.castShadow = true; g.add(o); } S1.push([m, n, s]); } g.userData.dut = u => { for (const [m, n, s] of S1) { for (const o of [m]) { o.position.set(s * .5 * u, -.1 * u - 1.2 * u * u, .55 * u); o.rotation.z = -s * .5 * u; } n.position.y = h * .97 - 1.6 * u * u; n.position.z = d / 2 + .05 + .8 * u; } g.visible = u < 1; }; return g; }
// Công tắc gạt. userData.gat(u): 0 là trái, 1 là phải
export function congTac(co = 1) { const g = new THREE.Group(); g.add(kho('ct', () => nan([box([0, 0, 0], [.13, .075, .03], .03, { col: '#4A4458' })], .012, { bump: .3 }))); const k = new THREE.Mesh(new THREE.SphereGeometry(.062, 20, 14), clay('#FFD04A', { bump: .2 })); k.position.z = .035; k.castShadow = true; g.add(k); g.scale.setScalar(co); g.userData.gat = u => { k.position.x = -.062 + .124 * u; }; g.userData.gat(0); return g; }
export const rungSo = i => ((i * 7919 + 13) % 101) / 101 * 2 - 1;
