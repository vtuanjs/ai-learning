/* AI Agents in Depth — interactive course runtime */
(function () {
  'use strict';

  const CHAPTERS = [];
  const COLORS = ['#d8b27a', '#5fae5a', '#7a63d6', '#e58a4e', '#4f86d9', '#3fa7a0', '#d9566b', '#9aa84a', '#6d7a99', '#c27bc0', '#b08968'];
  // top-face colour of each node kind; side faces are derived (left a bit darker, right darker still)
  const KIND = {
    llm: '#dcd1f4', context: '#f6dc98', tool: '#f7c79c', env: '#d2e7b6', user: '#efe9e0', data: '#c4d7f3',
    process: '#c2e5de', memory: '#f5cfda', eval: '#efe9a6', model: '#cdd2f3', warn: '#f5c4bc', neutral: '#e7e2d9'
  };
  const INK = '#1d1b18';
  const T30 = Math.tan(Math.PI / 6);
  const RESPONSE_RE = /\b(response|result|results|reply|answer|return|returns|observation|output|feedback|reward|score|ok|done|html)\b/i;
  const SVGNS = 'http://www.w3.org/2000/svg';

  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
  const pad = n => String(n).padStart(2, '0');
  const pascal = n => String(n || '').split('-').map(p => p ? p[0].toUpperCase() + p.slice(1) : '').join('');

  /* ---------- storage ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };
  let progress = store.get('aiad-progress', {});
  const lessonKey = (ch, l) => ch.num + ':' + l.id;

  /* ---------- icons ---------- */
  function iconEl(name, size, color) {
    const node = (window.lucide && (lucide.icons[pascal(name)] || lucide.icons.Box));
    const svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', color || 'currentColor'); svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round');
    if (size) { svg.setAttribute('width', size); svg.setAttribute('height', size); }
    svg.classList.add('lucide');
    if (node) (node[2] || []).forEach(([tag, attrs]) => {
      const el = document.createElementNS(SVGNS, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      svg.appendChild(el);
    });
    return svg;
  }
  const iconHTML = (name) => iconEl(name).outerHTML;
  const refreshIcons = () => window.lucide && lucide.createIcons();

  /* ---------- SVG helpers ---------- */
  function S(tag, attrs, parent) {
    const el = document.createElementNS(SVGNS, tag);
    if (attrs) for (const k in attrs) if (attrs[k] != null) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  }
  function textLines(parent, str, x, y, opts = {}) {
    const lines = String(str || '').split('\n');
    const lh = opts.lh || 15;
    const t = S('text', { x, y: y - ((lines.length - 1) * lh) / 2, 'text-anchor': opts.anchor || 'middle', 'dominant-baseline': 'central',
      'font-size': opts.size || 13, 'font-weight': opts.weight || 700, fill: opts.fill || INK, class: opts.cls || null }, parent);
    lines.forEach((ln, i) => { const ts = S('tspan', { x, dy: i ? lh : 0 }, t); ts.textContent = ln; });
    return t;
  }
  function pillAt(parent, x, y, label, opts = {}) {
    const g = S('g', { class: opts.cls || 'lbl-pill' }, parent);
    const fs = opts.size || 11.5;
    const w = Math.max(28, String(label).length * fs * 0.62 + (opts.icon ? 34 : 18));
    const h = fs + 11;
    S('rect', { class: 'shd', x: x - w / 2 + 1.5, y: y - h / 2 + 2.5, width: w, height: h, rx: h / 2 }, g);
    S('rect', { class: 'bg', x: x - w / 2, y: y - h / 2, width: w, height: h, rx: h / 2, fill: opts.fill || null }, g);
    let tx = x;
    if (opts.icon) {
      const ic = iconEl(opts.icon, 12, opts.iconColor || INK);
      ic.setAttribute('x', x - w / 2 + 8); ic.setAttribute('y', y - 6);
      g.appendChild(ic); tx = x + 8;
    }
    const t = S('text', { x: tx, y: y + 0.5, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g);
    t.textContent = label;
    return g;
  }

  /* ---------- diagram renderer ---------- */
  const nodeGeom = n => GEOM.nodeGeom(n);

  /* isometric floor: one huge rect filled with a 30° grid pattern, so the camera can pan anywhere */
  function drawGrid(svg, d) {
    const s = 26, w = s * 2, h = s * 2 * T30;
    const p = S('pattern', { id: 'isoGrid', width: w, height: h, patternUnits: 'userSpaceOnUse' }, d);
    S('path', { d: `M0,0 L${w},${h} M0,${h} L${w},0`, class: 'grid-line' }, p);
    S('rect', { x: -4000, y: -4000, width: 9000, height: 9000, fill: 'url(#isoGrid)', class: 'stage-grid' }, svg);
  }

  function defs(svg) {
    const d = S('defs', null, svg);
    [['arr', 'var(--ink-2)'], ['arrA', 'var(--ink)'], ['arrD', 'var(--red)']].forEach(([id, c]) => {
      const m = S('marker', { id, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 z', style: 'fill:' + c }, m);
    });
    const grad = (id, stops, x2, y2) => {
      const g = S('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, d);
      stops.forEach(([o, c]) => S('stop', { offset: o, 'stop-color': c }, g));
    };
    Object.entries(KIND).forEach(([k, c]) => {
      grad(`k-${k}-t`, [[0, shade(c, 1.05)], [1, c]], 1, 1);
      grad(`k-${k}-l`, [[0, shade(c, .93)], [1, shade(c, .86)]], 0, 1);
      grad(`k-${k}-r`, [[0, shade(c, .83)], [1, shade(c, .76)]], 0, 1);
      grad(`k-${k}-c`, [[0, shade(c, .84)], [.32, shade(c, 1.03)], [.55, c], [1, shade(c, .74)]], 1, 0);
    });
    return d;
  }

  const poly = pts => 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' L') + ' Z';
  const off = (p, dy) => [p[0], p[1] + dy];

  // isometric cube that fits inside the node's 2-D footprint (so the validated layout stays valid)
  function cubeDims(G) {
    const T = G.h + 22;                       // vertical budget: block + extrusion + a little headroom
    const top = G.y - G.h / 2 - 6;
    let H = Math.max(24, T * 0.3), D = T - H, W = D / T30;
    if (W > G.w * 0.92) { W = G.w * 0.92; D = W * T30; H = T - D; }
    return { W, D, H, top, cx: G.x };
  }
  function cubeFaces(c) {
    const { W, D, H, top, cx } = c;
    const t = [cx, top], r = [cx + W / 2, top + D / 2], b = [cx, top + D], l = [cx - W / 2, top + D / 2];
    return { t, r, b, l, top: [t, r, b, l], left: [l, b, off(b, H), off(l, H)], right: [b, r, off(r, H), off(b, H)],
      hull: [t, r, off(r, H), off(b, H), off(l, H), l] };
  }
  // green diamond on the floor under an active node
  function haloPath(n) {
    const G = nodeGeom(n);
    let cx = G.x, cy, hw, hh;
    if (G.shape === 'box' && G.h >= 64) { const c = cubeDims(G); cy = c.top + c.H + c.D / 2; hw = c.W / 2 + 14; hh = c.D / 2 + 8; }
    else { cy = G.y + G.h / 2 + 4; hw = G.w / 2 + 14; hh = Math.min(34, (G.w / 2 + 14) * T30); }
    return poly([[cx, cy - hh], [cx + hw, cy], [cx, cy + hh], [cx - hw, cy]]);
  }

  function drawNode(parent, n) {
    const G = nodeGeom(n);
    const k = KIND[n.kind] ? n.kind : 'neutral', base = KIND[k];
    const F = s => `url(#k-${k}-${s})`;
    const g = S('g', { class: 'g-node k-' + k, 'data-id': n.id }, parent);
    const body = S('g', { class: 'body' }, g);
    const { x, y, w, h } = G;
    const L = x - w / 2, T = y - h / 2;
    let mid = [x, y];

    if (G.shape === 'cyl') {
      const rx = w / 2 * 0.96, ry = rx * 0.46;
      const y1 = T + ry - 4, y2 = T + h + 8 - ry;
      S('ellipse', { class: 'shadow', cx: x + 4, cy: y2 + 5, rx: rx + 2, ry: ry + 1 }, body);
      S('path', { class: 'face side', d: `M${x - rx},${y1} V${y2} A${rx},${ry} 0 0 0 ${x + rx},${y2} V${y1} Z`, fill: F('c'), stroke: INK, 'stroke-width': 1.6 }, body);
      S('ellipse', { class: 'face top', cx: x, cy: y1, rx, ry, fill: F('t'), stroke: INK, 'stroke-width': 1.6 }, body);
      S('path', { d: `M${x - rx * .62},${y1 + ry * .32} A${rx * .7},${ry * .55} 0 0 0 ${x + rx * .3},${y1 + ry * .62}`, fill: 'none', stroke: '#fff', 'stroke-width': 2, opacity: .45, 'stroke-linecap': 'round' }, body);
      const ink = S('g', { class: 'ink' }, body);
      const iy = (y1 + y2) / 2 + ry * 0.55 - (n.label ? 9 : 0);
      placeIcon(ink, n.icon || 'database', x, iy, 22);
      mid = [x, iy];
      if (n.label) textLines(ink, n.label, x, iy + 24, { size: 12 });
    } else if (G.shape === 'people') {
      // a slab with a small crowd standing on it
      const sw = w, D = Math.min(h * 0.62, sw * T30), th = 11;
      const top = T + h - D - th + 4;
      const t = [x, top], r = [x + sw / 2, top + D / 2], b = [x, top + D], l = [x - sw / 2, top + D / 2];
      S('path', { class: 'face side', d: poly([l, b, off(b, th), off(l, th)]), fill: F('l'), stroke: INK, 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, body);
      S('path', { class: 'face side', d: poly([b, r, off(r, th), off(b, th)]), fill: F('r'), stroke: INK, 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, body);
      S('path', { class: 'face top', d: poly([t, r, b, l]), fill: F('t'), stroke: INK, 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, body);
      const ink = S('g', { class: 'ink' }, body);
      const palette = ['#c9b8ee', '#f3c58f', '#b9dc9c', '#a9c4ee', '#f2b2a6', '#f1dd8a'];
      const N = Math.max(3, Math.min(5, Math.round(sw / 34))), spots = [];
      for (let i = 0; i < N; i++) for (let j = 0; j < 2; j++) {
        const a = 0.2 + 0.6 * (i / (N - 1)), bb = 0.32 + 0.36 * j;
        // point on the diamond: walk a along t→r edge direction, bb along t→l direction
        spots.push([t[0] + a * (r[0] - t[0]) + bb * (l[0] - t[0]), t[1] + a * (r[1] - t[1]) + bb * (l[1] - t[1]), (i * 2 + j)]);
      }
      spots.sort((p, q) => p[1] - q[1]).forEach(([px, py, ci]) => {
        S('ellipse', { cx: px, cy: py + 1, rx: 6, ry: 2.6, fill: '#000', opacity: .12 }, ink);
        S('rect', { x: px - 5, y: py - 15, width: 10, height: 15, rx: 5, fill: palette[ci % palette.length], stroke: INK, 'stroke-width': 1.3 }, ink);
        S('circle', { cx: px, cy: py - 19, r: 4.2, fill: '#fff', stroke: INK, 'stroke-width': 1.3 }, ink);
      });
      mid = [x, top + D / 2];
      if (n.label) pillAt(ink, x, T + h + 26, n.label.replace(/\n/g, ' '), { icon: n.icon || 'users' });
    } else if (G.shape === 'doc') {
      // a sheet with visible thickness and a page behind it
      const f = 20, dx = 7, dy = -6;
      const page = (ox, oy) => `M${L + ox},${T + oy} h${w - f} l${f},${f} v${h - f} h-${w} z`;
      S('path', { class: 'shadow', d: page(5, 7) }, body);
      S('path', { class: 'face side', d: page(dx, dy), fill: F('r'), stroke: INK, 'stroke-width': 1.5 }, body);
      S('path', { class: 'face top', d: page(0, 0), fill: F('t'), stroke: INK, 'stroke-width': 1.6 }, body);
      S('path', { d: `M${L + w - f},${T} v${f} h${f}`, fill: shade(base, .88), stroke: INK, 'stroke-width': 1.4, 'stroke-linejoin': 'round' }, body);
      const ink = S('g', { class: 'ink' }, body);
      for (let i = 0; i < 2; i++) S('rect', { x: L + 14, y: T + 12 + i * 7, width: (w - f - 24) * (i ? .6 : 1), height: 3, rx: 1.5, fill: INK, opacity: .14 }, ink);
      placeIcon(ink, n.icon || 'file-text', x, T + 38, 20);
      mid = [x, T + 38];
      if (n.label) textLines(ink, n.label, x, T + h - 24, { size: 12 });
    } else if (G.shape === 'chip' || h < 64) {
      // flat plate / pill with an extruded edge
      const rx = G.shape === 'chip' ? h / 2 : 12;
      S('rect', { class: 'shadow', x: L + 4, y: T + 9, width: w, height: h, rx }, body);
      S('rect', { class: 'face side', x: L, y: T + 6, width: w, height: h, rx, fill: F('r'), stroke: INK, 'stroke-width': 1.5 }, body);
      S('rect', { class: 'face top', x: L, y: T, width: w, height: h, rx, fill: F('t'), stroke: INK, 'stroke-width': 1.5 }, body);
      const ink = S('g', { class: 'ink' }, body);
      const lbl = G.shape === 'chip' ? (n.label || '').replace(/\n/g, ' ') : n.label;
      const fs = G.shape === 'chip' ? 11.5 : 12.5;
      if (n.icon) { placeIcon(ink, n.icon, L + 20, y, G.shape === 'chip' ? 14 : 18); textLines(ink, lbl, x + 9, y, { size: fs }); }
      else textLines(ink, lbl, x, y, { size: fs });
    } else {
      const c = cubeDims(G), fc = cubeFaces(c);
      S('path', { class: 'shadow', d: poly(fc.hull.map(p => [p[0] + 5, p[1] + 6])) }, body);
      S('path', { class: 'face side', d: poly(fc.left), fill: F('l') }, body);
      S('path', { class: 'face side', d: poly(fc.right), fill: F('r') }, body);
      S('path', { class: 'face top', d: poly(fc.top), fill: F('t') }, body);
      // inner edges, then the silhouette on top so it reads as one solid block
      S('path', { d: `M${fc.l[0]},${fc.l[1]} L${fc.b[0]},${fc.b[1]} L${fc.r[0]},${fc.r[1]} M${fc.b[0]},${fc.b[1]} V${fc.b[1] + c.H}`, fill: 'none', stroke: INK, 'stroke-width': 1.3, 'stroke-linejoin': 'round' }, body);
      S('path', { d: poly(fc.hull), fill: 'none', stroke: INK, 'stroke-width': 1.8, 'stroke-linejoin': 'round' }, body);
      S('path', { d: `M${fc.l[0] + 10},${fc.l[1]} L${fc.t[0]},${fc.t[1] + 5} L${fc.r[0] - 10},${fc.r[1]}`, fill: 'none', stroke: '#fff', 'stroke-width': 1.6, opacity: .55, 'stroke-linejoin': 'round' }, body);
      const ink = S('g', { class: 'ink' }, body);
      const lines = String(n.label || '').split('\n').length;
      const cy = c.top + c.D / 2;
      const iconY = n.label ? cy - 13 - (lines - 1) * 4 : cy;
      if (n.icon) placeIcon(ink, n.icon, x, iconY, 22);
      if (n.label) textLines(ink, n.label, x, n.icon ? iconY + 23 + (lines - 1) * 7.5 : cy + (lines - 1) * 4, { size: 13, cls: 'node-label' });
      mid = [x, cy];
    }
    // down marker
    const dx = S('g', { class: 'down-x', opacity: 0 }, body);
    S('path', { d: `M${mid[0] - 13},${mid[1] - 13} l26,26 M${mid[0] + 13},${mid[1] - 13} l-26,26`, stroke: '#c4473b', 'stroke-width': 4, 'stroke-linecap': 'round' }, dx);

    if (n.sub && G.shape !== 'people') {
      const sy = T + h + (G.shape === 'cyl' ? 18 : G.shape === 'chip' ? 18 : 26);
      pillAt(g, x, sy, n.sub, { size: 10.5 });
    }
    return g;
  }
  function placeIcon(parent, name, cx, cy, size) {
    const ic = iconEl(name, size, INK);
    ic.setAttribute('x', cx - size / 2); ic.setAttribute('y', cy - size / 2);
    parent.appendChild(ic);
  }
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    const c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(v * f))));
    return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
  }


  function drawEdge(parent, e, nodes, labelLayer, lay, packetLayer) {
    const a = nodes[e.from], b = nodes[e.to];
    if (!a || !b || !lay) return null;
    const g = S('g', { class: 'g-edge' + (e.style === 'dashed' ? ' dashed' : ''), 'data-id': e.id }, parent);
    const d = lay.path.d;
    S('path', { class: 'line', d, 'marker-end': 'url(#arr)' }, g);
    // packets travel above every block; orange = request, green = response
    const flow = S('g', { class: 'flow' + (RESPONSE_RE.test(e.label || '') ? ' resp' : ''), 'data-for': e.id }, packetLayer);
    const len = Math.hypot(lay.path.t[0] - lay.path.s[0], lay.path.t[1] - lay.path.s[1]);
    const dur = Math.max(1.1, Math.min(2.4, len / 170));
    for (let i = 0; i < 2; i++) {
      const c = S('circle', { r: 5.5, class: 'packet', 'stroke-width': 1.4 }, flow);
      S('animateMotion', { dur: dur + 's', repeatCount: 'indefinite', begin: (i * dur / 2) + 's', path: d, calcMode: 'spline', keyTimes: '0;1', keySplines: '.45 0 .55 1' }, c);
    }
    if (e.label && lay.label) {
      const lg = pillAt(labelLayer, lay.label.pt[0], lay.label.pt[1], e.label, { size: 10.5 });
      lg.setAttribute('data-for', e.id);
    }
    return { g, flow };
  }

  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  function Diagram(svg, lesson) {
    svg.innerHTML = '';
    const d = defs(svg); drawGrid(svg, d);
    const dg = lesson.diagram || {};
    const nodes = {}; (dg.nodes || []).forEach(n => { nodes[n.id] = n; });
    const L = cls => S('g', { class: cls }, svg);
    const gLayer = L('layer-floor'), hLayer = L('layer-halo'), eLayer = L('layer-links'), nLayer = L('layer-ents'),
      pLayer = L('layer-packets'), lLayer = L('layer-labels'), bLayer = L('layer-over');
    const els = {};
    (dg.groups || []).forEach(gr => {
      const g = S('g', { class: 'g-group', 'data-id': gr.id }, gLayer);
      S('rect', { x: gr.x, y: gr.y, width: gr.w, height: gr.h, rx: 18 }, g);
      if (gr.label) { const t = S('text', { x: gr.x + 16, y: gr.y + 22 }, g); t.textContent = gr.label.toUpperCase(); }
      els[gr.id] = { el: g, at: gr.at || 1, type: 'group' };
    });
    const layout = GEOM.layoutLabels(dg);
    (dg.edges || []).forEach(e => {
      const r = drawEdge(eLayer, e, nodes, lLayer, layout[e.id], pLayer);
      if (r) els[e.id] = { el: r.g, flow: r.flow, at: e.at || 1, type: 'edge', e, lbl: lLayer.querySelector(`[data-for="${CSS.escape(e.id)}"]`) };
    });
    // painter's order: blocks lower on screen are nearer, so draw them last
    [...(dg.nodes || [])].sort((p, q) => p.y - q.y).forEach(n => {
      const halo = S('path', { class: 'halo', d: haloPath(n) }, hLayer);
      els[n.id] = { el: drawNode(nLayer, n), halo, at: n.at || 1, type: 'node', n };
    });

    /* camera: ease the viewBox so the visible part of the diagram fills the stage */
    let vb = null, raf = 0;
    const setVB = v => { vb = v; svg.setAttribute('viewBox', `${v[0].toFixed(1)} ${v[1].toFixed(1)} ${v[2].toFixed(1)} ${v[3].toFixed(1)}`); };
    function target() {
      const r = svg.getBoundingClientRect();
      if (!r.width || !r.height) return null;
      let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
      const add = el => { try { const b = el.getBBox(); if (!b.width && !b.height) return; x1 = Math.min(x1, b.x); y1 = Math.min(y1, b.y); x2 = Math.max(x2, b.x + b.width); y2 = Math.max(y2, b.y + b.height); } catch (e) { /* not rendered */ } };
      Object.values(els).forEach(o => { if (!o.el.classList.contains('hidden')) { add(o.el); if (o.lbl) add(o.lbl); } });
      [...bLayer.children].forEach(add);
      if (!isFinite(x1)) { x1 = 0; y1 = 0; x2 = 1000; y2 = 560; }
      // the stat tiles float over the top of the stage: keep the content below them
      const top = svg.closest('.stage') && svg.closest('.stage').querySelector('.stage-top');
      const inset = top && getComputedStyle(top).position === 'absolute' ? Math.min(r.height * 0.4, top.offsetHeight + 14) : 0;
      const pad = 26, bw = x2 - x1 + pad * 2, bh = y2 - y1 + pad * 2;
      const s = Math.min(r.width / bw, (r.height - inset) / bh, 1.35);   // px per unit, capped so one block is not huge
      const w = r.width / s, h = r.height / s;
      return [(x1 + x2) / 2 - w / 2, (y1 + y2) / 2 - (h + inset / s) / 2, w, h];
    }
    function fit(instant) {
      const to = target(); if (!to) return;
      cancelAnimationFrame(raf);
      if (instant || !vb || matchMedia('(prefers-reduced-motion: reduce)').matches) return setVB(to);
      const from = vb.slice(), t0 = performance.now(), dur = 750;
      const tick = now => {
        const k = ease(Math.min(1, (now - t0) / dur));
        setVB(from.map((v, i) => v + (to[i] - v) * k));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }
    const ro = window.ResizeObserver ? new ResizeObserver(() => { if (svg.isConnected) fit(true); }) : null;
    if (ro) ro.observe(svg);

    let prev = 0;
    function show(stepIdx) {
      const step = lesson.steps[stepIdx] || {};
      const num = stepIdx + 1;
      const active = new Set(step.active || []), down = new Set(step.down || []), dim = new Set(step.dim || []);
      const activeEdgesListed = [...active].some(id => els[id] && els[id].type === 'edge');
      Object.entries(els).forEach(([id, o]) => {
        const hidden = o.at > num;
        const cl = o.el.classList;
        const wasHidden = cl.contains('hidden');
        cl.toggle('hidden', hidden);
        if (o.type === 'node') {
          cl.toggle('enter', !hidden && (wasHidden || o.at === num) && num > prev);
          cl.toggle('active', active.has(id));
          cl.toggle('down', down.has(id));
          cl.toggle('dim', dim.has(id));
          o.halo.classList.toggle('on', !hidden && active.has(id) && !down.has(id));
          const dx = o.el.querySelector('.down-x'); if (dx) dx.setAttribute('opacity', down.has(id) ? 1 : 0);
        } else if (o.type === 'edge') {
          const e = o.e;
          const isActive = active.has(id) || (!activeEdgesListed && active.has(e.from) && active.has(e.to));
          const isDown = down.has(id) || down.has(e.from) || down.has(e.to);
          cl.toggle('active', isActive && !isDown);
          cl.toggle('down', isDown);
          cl.toggle('dim', dim.has(id) || dim.has(e.from) || dim.has(e.to));
          o.flow.classList.toggle('on', !hidden && isActive && !isDown);
          if (o.lbl) { o.lbl.classList.toggle('hidden', hidden); o.lbl.classList.toggle('active', isActive && !isDown); o.lbl.style.opacity = hidden ? 0 : (cl.contains('dim') ? .3 : 1); }
          const p = o.el.querySelector('path.line');
          p.setAttribute('marker-end', isDown ? 'url(#arrD)' : isActive ? 'url(#arrA)' : 'url(#arr)');
        }
      });
      // badges
      bLayer.innerHTML = '';
      const badges = Object.assign({}, step.badges || {});
      down.forEach(id => { if (nodes[id] && !badges[id]) badges[id] = 'DOWN'; });
      Object.entries(badges).forEach(([id, txt]) => {
        const n = nodes[id]; if (!n || (n.at || 1) > num) return;
        const G = nodeGeom(n);
        const bad = down.has(id) || /down|fail|error|block|reject|wrong|leak|denied|✗/i.test(txt);
        const ok = /done|pass|ok|success|promoted|✓|hit|correct/i.test(txt);
        pillAt(bLayer, G.x, G.y - G.h / 2 - 24, txt, {
          cls: 'badge-pill' + (bad ? ' bad' : ok ? ' ok' : ''), icon: bad ? 'triangle-alert' : ok ? 'check' : null, iconColor: bad ? '#b23a2e' : INK,
          fill: bad ? '#f7d4cd' : ok ? '#d5eac0' : '#f9e7c0'
        });
      });
      fit(prev === 0);
      prev = num;
    }
    return { show, fit };
  }

  /* ---------- app state ---------- */
  const state = { view: 'learn', ch: null, lesson: null, step: 0, playing: null, diagram: null, practiceCh: 1, quiz: store.get('aiad-quiz', {}) };
  const allLessons = () => CHAPTERS.flatMap(ch => ch.lessons.map(l => ({ ch, l })));
  const findLesson = (num, id) => { const ch = CHAPTERS.find(c => String(c.num) === String(num)); return ch && { ch, l: ch.lessons.find(l => l.id === id) || ch.lessons[0] }; };

  function register(ch) {
    if (!ch || !Array.isArray(ch.lessons)) return;
    ch.lessons = ch.lessons.filter(l => l && Array.isArray(l.steps) && l.steps.length);
    CHAPTERS.push(ch);
  }

  /* ---------- sidebar ---------- */
  const openMods = new Set(store.get('aiad-open', []));
  function renderTree() {
    CHAPTERS.sort((a, b) => a.num - b.num);
    const tree = $('#tree');
    tree.innerHTML = CHAPTERS.map(ch => {
      const done = ch.lessons.filter(l => progress[lessonKey(ch, l)] && progress[lessonKey(ch, l)].done).length;
      const isOpen = openMods.has(ch.num) || (state.ch === ch && state.view === 'learn');
      return `<div class="mod-row ${isOpen ? 'open' : ''}" data-ch="${ch.num}" title="${esc(ch.fullTitle || ch.title)}">
          ${iconHTML('chevron-right').replace('class="lucide"', 'class="lucide chev"')}
          <span class="folder" style="background:${COLORS[(ch.num - 1) % COLORS.length]}"></span>
          <span class="name">${pad(ch.num)}. ${esc(ch.title)}</span><span class="count">${done}/${ch.lessons.length}</span></div>
        <div class="lessons">${ch.lessons.map(l => {
          const p = progress[lessonKey(ch, l)];
          const on = state.view === 'learn' && state.lesson === l;
          return `<a class="lesson-link ${on ? 'on' : ''} ${p && p.done ? 'done' : ''}" href="#/learn/${ch.num}/${encodeURIComponent(l.id)}">
            ${iconHTML(p && p.done ? 'check-circle-2' : 'file').replace('class="lucide"', 'class="lucide ic"')}
            <span>${esc(l.title)}</span></a>`;
        }).join('')}</div>`;
    }).join('');
    const total = allLessons().length;
    const doneAll = allLessons().filter(({ ch, l }) => progress[lessonKey(ch, l)] && progress[lessonKey(ch, l)].done).length;
    $('#lessonCount').textContent = total + ' lessons';
    $('#progressText').textContent = doneAll + ' / ' + total;
    $('#progressBar').style.width = (total ? (doneAll / total) * 100 : 0) + '%';
    const on = tree.querySelector('.lesson-link.on');
    if (on) on.scrollIntoView({ block: 'nearest' });
  }
  $('#tree').addEventListener('click', e => {
    const row = e.target.closest('.mod-row');
    if (row) {
      const n = +row.dataset.ch;
      row.classList.toggle('open');
      row.classList.contains('open') ? openMods.add(n) : openMods.delete(n);
      store.set('aiad-open', [...openMods]);
    }
    if (e.target.closest('.lesson-link')) $('#layout').classList.remove('side-open');
  });
  $('#progressFoot').addEventListener('click', e => {
    e.preventDefault();
    const next = allLessons().find(({ ch, l }) => !(progress[lessonKey(ch, l)] || {}).done);
    if (next) location.hash = `#/learn/${next.ch.num}/${encodeURIComponent(next.l.id)}`;
  });

  /* ---------- learn view ---------- */
  function renderLearn(num, id, stepNo) {
    const found = (num && findLesson(num, id)) || (() => {
      const last = store.get('aiad-last', null);
      return (last && findLesson(last.ch, last.id)) || (CHAPTERS[0] && { ch: CHAPTERS[0], l: CHAPTERS[0].lessons[0] });
    })();
    const main = $('#main');
    if (!found || !found.l) { main.innerHTML = '<div class="page"><h1>No lessons loaded</h1><p class="lead">Lesson data files in <code>data/</code> are missing.</p></div>'; return; }
    const { ch, l } = found;
    const sameLesson = state.lesson === l && $('#diagram');
    state.ch = ch; state.lesson = l;
    store.set('aiad-last', { ch: ch.num, id: l.id });
    if (!sameLesson) {
      stopPlay();
      main.innerHTML = '';
      main.appendChild($('#learnTpl').content.cloneNode(true));
      const idx = ch.lessons.indexOf(l);
      $('#crumbs').innerHTML = `${pad(ch.num)}. ${esc(ch.title)}<span>/</span>Lesson ${idx + 1} of ${ch.lessons.length}<span>/</span>§${esc(l.id)} · PDF p.${esc(l.pages || '')}`;
      $('#lessonTitle').textContent = l.title;
      $('#lessonSub').textContent = l.subtitle || '';
      $('#pills').innerHTML = `<span class="pill amber">${iconHTML('clock')}${l.minutes || 10} min</span>
        <span class="pill green">${iconHTML('bar-chart-3')}${esc(l.level || 'Intermediate')}</span>
        <span class="pill purple">${iconHTML('list-checks')}${l.steps.length} steps</span>`;
      $('#learnList').innerHTML = (l.learn || []).map(t => `<li>${md(t)}</li>`).join('');
      $('#timeline').innerHTML = l.steps.map((s, i) => `<button class="tl-step" data-i="${i}" data-tag="${esc((s.tag || 'CONCEPT').toUpperCase())}" title="${esc((s.tag || '') + ' · ' + s.title)}"><i>${i + 1}</i><span>${esc(s.short || ('Step ' + (i + 1)))}</span></button>`).join('');
      $('#timeline').addEventListener('click', e => { const b = e.target.closest('.tl-step'); if (b) { stopPlay(); go(+b.dataset.i); } });
      $('#stats').innerHTML = (l.stats || []).slice(0, 4).map(s => `<div class="stat" title="${esc(s.label)}"><small>${iconHTML(s.icon || 'gauge')}${esc(s.label)}</small><b>${esc(s.value)}</b></div>`).join('');
      $('#backBtn').onclick = () => { stopPlay(); go(state.step - 1); };
      $('#nextBtn').onclick = () => { stopPlay(); next(); };
      $('#replayBtn').onclick = () => { go(0, true); startPlay(); };
      $('#playBtn').onclick = () => state.playing ? stopPlay() : startPlay();
      state.diagram = Diagram($('#diagram'), l);
      refreshIcons();
      state.step = -1;
    }
    const s = Math.max(0, Math.min(l.steps.length - 1, (stepNo || 1) - 1));
    showStep(s);
    renderTree();
  }

  function showStep(i) {
    const l = state.lesson, ch = state.ch;
    const s = l.steps[i];
    const prevStep = state.step;
    state.step = i;
    state.diagram.show(i);
    $('#stepNum').textContent = `STEP ${i + 1} / ${l.steps.length}`;
    const tag = (s.tag || 'CONCEPT').toUpperCase();
    $('#stepTag').textContent = tag; $('#stepTag').className = 'tag ' + tag;
    $('#stepTitle').textContent = s.title;
    let html = s.problem ? `<div class="problem"><small>THE PROBLEM</small>${md(s.problem)}</div>` : '';
    html += (s.body || []).map(p => `<p>${md(p)}</p>`).join('');
    if (s.code) html += `<pre><code>${esc(s.code)}</code></pre>`;
    if (s.pst && s.pst.length) html += `<b class="mini-title">PROBLEM → TECHNIQUE / SOLUTION</b><div class="pst">${s.pst.map(([p, f]) =>
      `<div class="pst-p">${md(p)}</div><div class="pst-a">${iconHTML('arrow-right')}</div><div class="pst-s">${md(f)}</div>`).join('')}</div>`;
    if (s.key) html += `<div class="key"><span class="kic">${iconHTML('sparkles')}</span><div><small>KEY IDEA</small>${md(s.key)}</div></div>`;
    if (s.changes && s.changes.length) html += `<b class="mini-title">WHAT CHANGED</b><ul class="changes">${s.changes.map(c => {
      const k = c.t === '+' ? 'add' : c.t === '-' ? 'del' : 'mod';
      return `<li><i class="${k}">${c.t === '+' ? '+' : c.t === '-' ? '−' : '~'}</i><span>${md(c.text)}</span></li>`;
    }).join('')}</ul>`;
    $('#stepBody').innerHTML = html;
    $('#stepScroll').scrollTop = 0;
    // stats: cumulative overrides up to this step
    const base = (l.stats || []).map(x => x.value);
    for (let k = 0; k <= i; k++) (l.steps[k].stats || []).forEach((v, j) => { if (v != null) base[j] = v; });
    document.querySelectorAll('#stats .stat b').forEach((b, j) => {
      if (base[j] == null || b.dataset.v === String(base[j])) return;
      const from = b.dataset.v; b.dataset.v = base[j];
      if (prevStep < 0) { b.textContent = base[j]; return; }
      countTo(b, from, String(base[j]));
      const card = b.closest('.stat'); card.classList.remove('changed'); void card.offsetWidth; card.classList.add('changed');
    });
    $('#stepScroll').classList.remove('in'); void $('#stepScroll').offsetWidth; $('#stepScroll').classList.add('in');
    // timeline
    document.querySelectorAll('#timeline .tl-step').forEach((b, j) => { b.classList.remove('past', 'cur', 'future'); b.classList.add(j < i ? 'past' : j === i ? 'cur' : 'future'); });
    const cur = document.querySelector('#timeline .tl-step.cur'); if (cur) cur.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    $('#tlCount').textContent = `Step ${i + 1} of ${l.steps.length}`;
    // learn checklist
    const items = document.querySelectorAll('#learnList li');
    items.forEach((li, j) => li.classList.toggle('on', i + 1 >= Math.ceil(((j + 1) * l.steps.length) / items.length)));
    // nav
    $('#backBtn').disabled = i === 0 && !prevLesson();
    const last = i === l.steps.length - 1;
    const nl = nextLesson();
    $('#nextLabel').textContent = !last ? `Next: ${l.steps[i + 1].short || 'Step ' + (i + 2)}` : nl ? `Next lesson: ${nl.l.title}` : 'Course complete';
    $('#nextBtn').disabled = last && !nl;
    // progress
    const key = lessonKey(ch, l), p = progress[key] || { max: 0 };
    p.max = Math.max(p.max || 0, i + 1);
    const becameDone = last && !p.done;
    if (last) p.done = true;
    progress[key] = p; store.set('aiad-progress', progress);
    if (becameDone) renderTree();
    history.replaceState(null, '', `#/learn/${ch.num}/${encodeURIComponent(l.id)}/${i + 1}`);
  }

  // count a stat up/down when old and new values share the same shape ("20 ms" → "60 ms"); else swap text
  const NUM_RE = /^(\D*?)(-?\d[\d,]*(?:\.\d+)?)(.*)$/;
  function countTo(b, from, to) {
    cancelAnimationFrame(+b.dataset.raf || 0);
    const a = NUM_RE.exec(from || ''), z = NUM_RE.exec(to);
    if (!a || !z || a[1] !== z[1] || a[3] !== z[3] || matchMedia('(prefers-reduced-motion: reduce)').matches) { b.textContent = to; return; }
    const n0 = parseFloat(a[2].replace(/,/g, '')), n1 = parseFloat(z[2].replace(/,/g, ''));
    const dec = (z[2].split('.')[1] || '').length, comma = z[2].includes(',');
    const fmt = v => { const s = v.toFixed(dec); return comma ? Number(s).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : s; };
    const t0 = performance.now(), dur = 650;
    const tick = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      b.textContent = k < 1 ? z[1] + fmt(n0 + (n1 - n0) * e) + z[3] : to;
      if (k < 1) b.dataset.raf = requestAnimationFrame(tick);
    };
    b.dataset.raf = requestAnimationFrame(tick);
  }

  function go(i, force) {
    const l = state.lesson;
    if (i < 0) { const p = prevLesson(); if (p) location.hash = `#/learn/${p.ch.num}/${encodeURIComponent(p.l.id)}/${p.l.steps.length}`; return; }
    if (i >= l.steps.length) return;
    if (i !== state.step || force) showStep(i);
  }
  function next() {
    const l = state.lesson;
    if (state.step < l.steps.length - 1) return go(state.step + 1);
    const n = nextLesson();
    if (n) location.hash = `#/learn/${n.ch.num}/${encodeURIComponent(n.l.id)}`;
  }
  function nextLesson() { const all = allLessons(); const i = all.findIndex(x => x.l === state.lesson); return all[i + 1]; }
  function prevLesson() { const all = allLessons(); const i = all.findIndex(x => x.l === state.lesson); return i > 0 ? all[i - 1] : null; }
  function startPlay() {
    stopPlay();
    if (state.step >= state.lesson.steps.length - 1) go(0, true);
    state.playing = setInterval(() => {
      if (!state.lesson || state.step >= state.lesson.steps.length - 1) return stopPlay();
      go(state.step + 1);
    }, 5200);
    setPlayBtn(true);
  }
  function stopPlay() { if (state.playing) clearInterval(state.playing); state.playing = null; setPlayBtn(false); }
  function setPlayBtn(on) {
    const b = $('#playBtn'); if (!b) return;
    b.innerHTML = iconHTML(on ? 'pause' : 'play') + `<span>${on ? 'Pause' : 'Play'}</span>`;
  }

  /* ---------- practice ---------- */
  function renderPractice(num) {
    stopPlay(); state.lesson = null;
    const PCH = CHAPTERS.filter(c => c.practice && ((c.practice.quiz || []).length || (c.practice.thought || []).length));
    const ch = PCH.find(c => String(c.num) === String(num)) || PCH.find(c => c.num === state.practiceCh) || PCH[0];
    if (!ch) return;
    state.practiceCh = ch.num;
    const pr = ch.practice || {}, quiz = pr.quiz || [];
    const answers = state.quiz[ch.num] || (state.quiz[ch.num] = {});
    const score = Object.entries(answers).filter(([i, a]) => quiz[i] && quiz[i].answer === a).length;
    $('#main').innerHTML = `<div class="page card">
      <h1>Practice</h1>
      <p class="lead">Check your understanding chapter by chapter, then work through the book's thought questions.</p>
      <div class="chip-row">${PCH.map(c => `<a class="chip ${c === ch ? 'on' : ''}" href="#/practice/${c.num}">${pad(c.num)}. ${esc(c.title)}</a>`).join('')}</div>
      <div class="score pill green">${iconHTML('trophy')} ${score} / ${quiz.length} correct · ${Object.keys(answers).length} answered</div>
      <div class="quiz">${quiz.map((q, i) => {
        const a = answers[i];
        return `<div class="q card"><h3><small>Q${i + 1}</small>${md(q.q)}</h3><div class="opts">${q.options.map((o, j) => {
          let c = '';
          if (a != null) { if (j === q.answer) c = 'right'; else if (j === a) c = 'wrong'; }
          return `<button class="opt ${c}" data-q="${i}" data-o="${j}" ${a != null ? 'disabled' : ''}>${String.fromCharCode(65 + j)}. ${md(o)}</button>`;
        }).join('')}</div>${a != null ? `<div class="why">${a === q.answer ? '✓ Correct. ' : '✗ Not quite. '}${md(q.why || '')}</div>` : ''}</div>`;
      }).join('')}</div>
      ${(pr.thought || []).length ? `<div class="thought"><h2>Thought questions</h2><ol>${pr.thought.map(t => `<li>${md(t)}</li>`).join('')}</ol></div>` : ''}
      <p style="margin-top:24px"><button class="btn" id="resetQuiz">${iconHTML('rotate-ccw')}Reset answers</button></p>
    </div>`;
    $('#main .quiz').addEventListener('click', e => {
      const b = e.target.closest('.opt'); if (!b) return;
      answers[b.dataset.q] = +b.dataset.o;
      store.set('aiad-quiz', state.quiz);
      const py = $('#main .page').scrollTop, wy = window.scrollY;
      renderPractice(ch.num);
      $('#main .page').scrollTop = py; window.scrollTo(0, wy);
    });
    $('#resetQuiz').onclick = () => { state.quiz[ch.num] = {}; store.set('aiad-quiz', state.quiz); renderPractice(ch.num); };
    renderTree();
  }

  /* ---------- cheatsheets ---------- */
  function renderSheets() {
    stopPlay(); state.lesson = null;
    $('#main').innerHTML = `<div class="page card">
      <h1>Cheatsheets</h1>
      <p class="lead">The book on one page per chapter — the terms and rules of thumb worth remembering.</p>
      <div class="sheets">${CHAPTERS.filter(ch => (ch.cheatsheet || []).length).map(ch => `<section class="sheet card" id="sheet-${ch.num}">
        <header><span class="folder" style="background:${COLORS[(ch.num - 1) % COLORS.length]}"></span><h3>${pad(ch.num)}. ${esc(ch.fullTitle || ch.title)}</h3></header>
        <dl>${(ch.cheatsheet || []).map(c => `<div><dt>${md(c.term)}</dt><dd>${md(c.def)}</dd></div>`).join('')}</dl>
      </section>`).join('')}</div></div>`;
    renderTree();
  }

  /* ---------- search ---------- */
  let index = null;
  function buildIndex() {
    index = allLessons().map(({ ch, l }) => ({
      ch, l, title: l.title.toLowerCase(),
      text: [l.subtitle, ...(l.learn || []), ...l.steps.map(s => s.title + ' ' + (s.body || []).join(' ') + ' ' + (s.key || ''))].join(' ').toLowerCase()
    }));
  }
  let sel = -1;
  function doSearch(q) {
    const box = $('#searchResults');
    q = q.trim().toLowerCase();
    if (!q) { box.hidden = true; return; }
    if (!index) buildIndex();
    const terms = q.split(/\s+/);
    const res = index.map(r => {
      let sc = 0;
      for (const t of terms) { if (r.title.includes(t)) sc += 5; const m = r.text.split(t).length - 1; if (!m && !r.title.includes(t)) return null; sc += Math.min(m, 5); }
      return { r, sc };
    }).filter(Boolean).sort((a, b) => b.sc - a.sc).slice(0, 12);
    sel = -1;
    box.innerHTML = res.length ? res.map(({ r }) => {
      const stepI = r.l.steps.findIndex(s => (s.title + ' ' + (s.body || []).join(' ')).toLowerCase().includes(terms[0]));
      return `<a href="#/learn/${r.ch.num}/${encodeURIComponent(r.l.id)}/${Math.max(1, stepI + 1)}">${esc(r.l.title)}<small>${pad(r.ch.num)}. ${esc(r.ch.title)} · §${esc(r.l.id)}${stepI >= 0 ? ' · step ' + (stepI + 1) + ': ' + esc(r.l.steps[stepI].title) : ''}</small></a>`;
    }).join('') : '<div class="empty">No matches</div>';
    box.hidden = false;
  }
  const si = $('#search');
  si.addEventListener('input', () => doSearch(si.value));
  si.addEventListener('keydown', e => {
    const items = [...document.querySelectorAll('#searchResults a')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items.forEach((a, i) => a.classList.toggle('sel', i === sel));
    } else if (e.key === 'Enter') { const a = items[sel] || items[0]; if (a) { location.hash = a.getAttribute('href'); closeSearch(); } }
    else if (e.key === 'Escape') closeSearch();
  });
  function closeSearch() { $('#searchResults').hidden = true; si.value = ''; si.blur(); }
  document.addEventListener('click', e => { if (!e.target.closest('.search')) $('#searchResults').hidden = true; else if (e.target.closest('#searchResults a')) closeSearch(); });

  /* ---------- global keys / theme ---------- */
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); si.focus(); return; }
    if (e.target.closest('input, textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (!state.lesson || !$('#diagram')) return;
    if (e.key === 'ArrowRight') { stopPlay(); next(); }
    else if (e.key === 'ArrowLeft') { stopPlay(); go(state.step - 1); }
    else if (e.key === 'r' || e.key === 'R') { go(0, true); startPlay(); }
    else if (e.key === ' ') { e.preventDefault(); state.playing ? stopPlay() : startPlay(); }
  });
  function isDark() {
    const t = document.documentElement.dataset.theme;
    return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function setThemeIcon() { $('#themeToggle').innerHTML = iconHTML(isDark() ? 'sun' : 'moon'); }
  $('#themeToggle').onclick = () => {
    const t = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = t; store.set('aiad-theme-v', t);
    try { localStorage.setItem('aiad-theme', t); } catch (e) { /* ignore */ }
    setThemeIcon();
  };
  $('#sidebarToggle').onclick = () => $('#layout').classList.toggle('side-open');

  /* ---------- router ---------- */
  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    const view = parts[0] || 'learn';
    state.view = view;
    document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.view === view));
    if (view === 'practice') renderPractice(parts[1]);
    else if (view === 'cheatsheets') renderSheets();
    else renderLearn(parts[1], parts[2], +parts[3] || 1);
  }

  window.COURSE = {
    register,
    start() {
      setThemeIcon();
      refreshIcons();
      window.addEventListener('hashchange', route);
      route();
    }
  };
})();
