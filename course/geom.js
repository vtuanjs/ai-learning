/* Diagram geometry shared by the browser renderer (app.js) and the Node validator. */
(function (root) {
  'use strict';
  const SIZES = { box: [140, 84], cyl: [110, 96], people: [150, 90], doc: [120, 96], chip: [120, 36] };
  const LABEL_FS = 10.5;

  function nodeGeom(n) {
    const shape = n.shape || 'box';
    const d = SIZES[shape] || SIZES.box;
    return { shape, w: n.w || d[0], h: n.h || d[1], x: n.x, y: n.y };
  }
  // extra space below a node taken by its caption pill
  function captionDrop(n) {
    const shape = n.shape || 'box';
    if (shape === 'people') return n.label ? 36 : 0;
    return n.sub ? 26 : 0;
  }
  // bounding rect of a node's block (incl. extrusion) and, separately, of its caption pill
  function nodeRects(n) {
    const G = nodeGeom(n);
    const rects = [{ x1: G.x - G.w / 2, y1: G.y - G.h / 2, x2: G.x + G.w / 2, y2: G.y + G.h / 2 + 10 }];
    const shape = G.shape;
    let cap = null;
    if (shape === 'people' && n.label) cap = { y: G.y + G.h / 2 + 26, text: n.label.replace(/\n/g, ' '), fs: 11.5, icon: true };
    else if (n.sub) cap = { y: G.y + G.h / 2 + (shape === 'cyl' || shape === 'chip' ? 18 : 26), text: n.sub, fs: 10.5 };
    if (cap) {
      const s = pillSize(cap.text, cap.fs, cap.icon);
      rects.push({ x1: G.x - s.w / 2, y1: cap.y - s.h / 2, x2: G.x + s.w / 2, y2: cap.y + s.h / 2 });
    }
    return rects;
  }
  function pillSize(label, fs, icon) {
    fs = fs || LABEL_FS;
    return { w: Math.max(28, String(label).length * fs * 0.62 + (icon ? 34 : 18)), h: fs + 11 };
  }
  function rayBox(cx, cy, hw, hh, tx, ty, extraBottom) {
    const dx = tx - cx, dy = ty - cy;
    if (extraBottom && dy > 0) hh += extraBottom;
    if (!dx && !dy) return [cx, cy];
    const t = Math.min(dx ? hw / Math.abs(dx) : Infinity, dy ? hh / Math.abs(dy) : Infinity);
    return [cx + dx * t, cy + dy * t];
  }
  function edgePath(e, a, b) {
    const A = nodeGeom(a), B = nodeGeom(b);
    const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
    const bend = e.bend || 0;
    let cx = mx, cy = my;
    if (bend) {
      const len = Math.hypot(B.x - A.x, B.y - A.y) || 1;
      cx = mx + (-(B.y - A.y) / len) * bend; cy = my + ((B.x - A.x) / len) * bend;
    }
    const s = rayBox(A.x, A.y, A.w / 2 + 6, A.h / 2 + 8, bend ? cx : B.x, bend ? cy : B.y, captionDrop(a));
    const t = rayBox(B.x, B.y, B.w / 2 + 8, B.h / 2 + 10, bend ? cx : A.x, bend ? cy : A.y, captionDrop(b));
    const d = bend ? `M${s[0]},${s[1]} Q${cx},${cy} ${t[0]},${t[1]}` : `M${s[0]},${s[1]} L${t[0]},${t[1]}`;
    return { s, c: [cx, cy], t, bend, d };
  }
  function pointAt(p, u) {
    if (!p.bend) return [p.s[0] + (p.t[0] - p.s[0]) * u, p.s[1] + (p.t[1] - p.s[1]) * u];
    const v = 1 - u;
    return [v * v * p.s[0] + 2 * v * u * p.c[0] + u * u * p.t[0], v * v * p.s[1] + 2 * v * u * p.c[1] + u * u * p.t[1]];
  }
  const overlap = (r, q, pad) => r.x1 < q.x2 + pad && r.x2 > q.x1 - pad && r.y1 < q.y2 + pad && r.y2 > q.y1 - pad;
  function rectAround(pt, size) { return { x1: pt[0] - size.w / 2, y1: pt[1] - size.h / 2, x2: pt[0] + size.w / 2, y2: pt[1] + size.h / 2 }; }

  // choose where along the path to put the label pill: avoid node blocks/captions and already placed pills
  function placeLabel(p, label, obstacles, placed) {
    const size = pillSize(label);
    const cands = [0.5, 0.42, 0.58, 0.34, 0.66, 0.27, 0.73];
    let best = null, bestScore = Infinity;
    for (const u of cands) {
      const pt = pointAt(p, u), r = rectAround(pt, size);
      let score = Math.abs(u - 0.5);
      for (const o of obstacles) if (overlap(r, o, 2)) score += 10;
      for (const o of placed) if (overlap(r, o, 3)) score += 10;
      if (score < bestScore) { bestScore = score; best = { pt, rect: r, clash: score >= 10 }; }
    }
    return best;
  }

  // layout every label of a diagram once (deterministic, in edge order)
  function layoutLabels(diagram) {
    const nodes = {}; (diagram.nodes || []).forEach(n => { nodes[n.id] = n; });
    const obstacles = []; (diagram.nodes || []).forEach(n => nodeRects(n).forEach(r => obstacles.push(r)));
    const placed = [], out = {};
    (diagram.edges || []).forEach(e => {
      const a = nodes[e.from], b = nodes[e.to];
      if (!a || !b) return;
      const p = edgePath(e, a, b);
      out[e.id] = { path: p };
      if (e.label) {
        const L = placeLabel(p, e.label, obstacles, placed);
        placed.push(L.rect);
        out[e.id].label = L;
      }
    });
    return out;
  }

  const api = { SIZES, nodeGeom, nodeRects, captionDrop, pillSize, rayBox, edgePath, pointAt, overlap, layoutLabels };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.GEOM = api;
})(typeof window !== 'undefined' ? window : this);
