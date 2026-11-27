/* AI Agents in Depth — interactive course runtime */
(function () {
  'use strict';

  const CHAPTERS = [];
  const COLORS = ['#d8b27a', '#5fae5a', '#7a63d6', '#e58a4e', '#4f86d9', '#3fa7a0', '#d9566b', '#9aa84a', '#6d7a99', '#c27bc0', '#b08968'];
  const KIND = {
    llm: ['#ddd3f7', '#ad9be6'], context: ['#f7e2b5', '#e0b866'], tool: ['#f6cba6', '#df9659'],
    env: ['#d3e8bd', '#97c477'], user: ['#f0e3c8', '#d2bd93'], data: ['#cadcf6', '#8bb0e4'],
    process: ['#c3e7e1', '#78c2b7'], memory: ['#f6cfdb', '#e295ac'], eval: ['#f3eda5', '#d2c75a'],
    model: ['#cbd0f4', '#8c97dc'], warn: ['#f7c6c0', '#df857b'], neutral: ['#ebe7de', '#c6c0b2']
  };
  const INK = '#1d1c19';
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
    S('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: h / 2, fill: opts.fill || null }, g);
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

  function drawGrid(svg) {
    const g = S('g', { class: 'grid' }, svg);
    const step = 44, k = Math.tan(Math.PI / 6);
    for (let c = -1000; c < 1600; c += step) {
      S('line', { x1: c, y1: 0, x2: c + 560 / k, y2: 560, class: 'grid-line' }, g);
      S('line', { x1: c, y1: 560, x2: c + 560 / k, y2: 0, class: 'grid-line' }, g);
    }
  }

  function defs(svg) {
    const d = S('defs', null, svg);
    [['arr', 'var(--ink-2)'], ['arrA', 'var(--ink)'], ['arrD', 'var(--red)']].forEach(([id, c]) => {
      const m = S('marker', { id, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 z', style: 'fill:' + c }, m);
    });
  }

  function drawNode(parent, n) {
    const G = nodeGeom(n);
    const [face, ext] = KIND[n.kind] || KIND.neutral;
    const g = S('g', { class: 'g-node', 'data-id': n.id }, parent);
    const body = S('g', { class: 'body' }, g);
    const { x, y, w, h } = G;
    const L = x - w / 2, T = y - h / 2;

    if (G.shape === 'cyl') {
      const ry = 13, bodyH = h - ry * 2;
      S('path', { class: 'ext', d: `M${L},${T + ry + 6} v${bodyH} a${w / 2},${ry} 0 0 0 ${w},0 v-${bodyH} z`, fill: ext, stroke: INK, 'stroke-width': 1.6 }, body);
      S('path', { class: 'face', d: `M${L},${T + ry} v${bodyH} a${w / 2},${ry} 0 0 0 ${w},0 v-${bodyH} z`, fill: face, stroke: INK, 'stroke-width': 1.6 }, body);
      S('ellipse', { class: 'face', cx: x, cy: T + ry, rx: w / 2, ry, fill: shade(face, 1.04), stroke: INK, 'stroke-width': 1.6 }, body);
      const ink = S('g', { class: 'ink' }, body);
      placeIcon(ink, n.icon || 'database', x, y + 2, 22);
      if (n.label) textLines(ink, n.label, x, y + 30, { size: 12 });
    } else if (G.shape === 'people') {
      S('rect', { class: 'ext', x: L, y: T + 10, width: w, height: h, rx: 16, fill: ext, stroke: INK, 'stroke-width': 1.6 }, body);
      S('rect', { class: 'face', x: L, y: T, width: w, height: h, rx: 16, fill: face, stroke: INK, 'stroke-width': 1.6 }, body);
      const ink = S('g', { class: 'ink' }, body);
      const cols = Math.max(3, Math.floor((w - 20) / 22)), palette = ['#ad9be6', '#e0b866', '#97c477', '#8bb0e4', '#df9659'];
      for (let r = 0; r < 2; r++) for (let c = 0; c < cols; c++) {
        const px = L + 18 + c * ((w - 36) / (cols - 1)), py = T + 22 + r * 30;
        S('circle', { cx: px, cy: py - 6, r: 5, fill: '#fff', stroke: INK, 'stroke-width': 1.3 }, ink);
        S('rect', { x: px - 6, y: py, width: 12, height: 15, rx: 5, fill: palette[(r * cols + c) % 5], stroke: INK, 'stroke-width': 1.3 }, ink);
      }
      if (n.label) pillAt(ink, x, T + h + 26, n.label.replace(/\n/g, ' '), { icon: n.icon || 'users' });
    } else if (G.shape === 'doc') {
      const f = 20;
      S('path', { class: 'ext', d: `M${L},${T + 7} h${w - f} l${f},${f} v${h - f} h-${w} z`, transform: 'translate(0,7)', fill: ext, stroke: INK, 'stroke-width': 1.6 }, body);
      S('path', { class: 'face', d: `M${L},${T} h${w - f} l${f},${f} v${h - f} h-${w} z`, fill: face, stroke: INK, 'stroke-width': 1.6 }, body);
      S('path', { d: `M${L + w - f},${T} v${f} h${f}`, fill: 'none', stroke: INK, 'stroke-width': 1.4 }, body);
      const ink = S('g', { class: 'ink' }, body);
      placeIcon(ink, n.icon || 'file-text', x, T + 30, 20);
      if (n.label) textLines(ink, n.label, x, T + h - 26, { size: 12 });
    } else if (G.shape === 'chip') {
      S('rect', { class: 'ext', x: L, y: T + 5, width: w, height: h, rx: h / 2, fill: ext, stroke: INK, 'stroke-width': 1.5 }, body);
      S('rect', { class: 'face', x: L, y: T, width: w, height: h, rx: h / 2, fill: face, stroke: INK, 'stroke-width': 1.5 }, body);
      const ink = S('g', { class: 'ink' }, body);
      const lbl = (n.label || '').replace(/\n/g, ' ');
      if (n.icon) { placeIcon(ink, n.icon, L + 18, y, 14); textLines(ink, lbl, x + 8, y, { size: 11.5 }); }
      else textLines(ink, lbl, x, y, { size: 11.5 });
    } else {
      const depth = 9;
      S('rect', { class: 'ext', x: L, y: T + depth, width: w, height: h, rx: 14, fill: ext, stroke: INK, 'stroke-width': 1.6 }, body);
      S('rect', { class: 'face', x: L, y: T, width: w, height: h, rx: 14, fill: face, stroke: INK, 'stroke-width': 1.6 }, body);
      S('rect', { x: L + 5, y: T + 4, width: w - 10, height: 6, rx: 3, fill: '#fff', opacity: .35 }, body);
      const ink = S('g', { class: 'ink' }, body);
      const lines = String(n.label || '').split('\n').length;
      if (h < 64) {
        if (n.icon) { placeIcon(ink, n.icon, L + 22, y, 18); textLines(ink, n.label, x + 12, y, { size: 12.5 }); }
        else textLines(ink, n.label, x, y, { size: 12.5 });
      } else {
        const iconY = n.label ? y - 12 - (lines - 1) * 6 : y;
        if (n.icon) placeIcon(ink, n.icon, x, iconY, 24);
        if (n.label) textLines(ink, n.label, x, n.icon ? y + 18 + (lines - 1) * 1 : y, { size: 13 });
      }
    }
    // down marker
    const dx = S('g', { class: 'down-x', opacity: 0 }, body);
    S('path', { d: `M${x - 14},${T + 12} l28,28 M${x + 14},${T + 12} l-28,28`, stroke: '#c4473b', 'stroke-width': 4, 'stroke-linecap': 'round', transform: G.shape === 'box' && h >= 64 ? null : `translate(0,${(h - 52) / 2})` }, dx);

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

  function drawEdge(parent, e, nodes, labelLayer, lay) {
    const a = nodes[e.from], b = nodes[e.to];
    if (!a || !b || !lay) return null;
    const g = S('g', { class: 'g-edge' + (e.style === 'dashed' ? ' dashed' : ''), 'data-id': e.id }, parent);
    const d = lay.path.d;
    S('path', { class: 'line', d, 'marker-end': 'url(#arr)' }, g);
    const flow = S('g', { class: 'flow' }, g);
    for (let i = 0; i < 3; i++) {
      const c = S('circle', { r: 5, fill: '#f0a868', stroke: INK, 'stroke-width': 1.3 }, flow);
      S('animateMotion', { dur: '1.8s', repeatCount: 'indefinite', begin: (i * 0.6) + 's', path: d }, c);
    }
    if (e.label && lay.label) {
      const lg = pillAt(labelLayer, lay.label.pt[0], lay.label.pt[1], e.label, { size: 10.5 });
      lg.setAttribute('data-for', e.id);
    }
    return g;
  }

  function Diagram(svg, lesson) {
    svg.innerHTML = '';
    defs(svg); drawGrid(svg);
    const dg = lesson.diagram || {};
    const nodes = {}; (dg.nodes || []).forEach(n => { nodes[n.id] = n; });
    const gLayer = S('g', null, svg), eLayer = S('g', null, svg), nLayer = S('g', null, svg), lLayer = S('g', null, svg), bLayer = S('g', null, svg);
    const els = {};
    (dg.groups || []).forEach(gr => {
      const g = S('g', { class: 'g-group', 'data-id': gr.id }, gLayer);
      S('rect', { x: gr.x, y: gr.y, width: gr.w, height: gr.h, rx: 18 }, g);
      if (gr.label) { const t = S('text', { x: gr.x + 16, y: gr.y + 22 }, g); t.textContent = gr.label.toUpperCase(); }
      els[gr.id] = { el: g, at: gr.at || 1, type: 'group' };
    });
    const layout = GEOM.layoutLabels(dg);
    (dg.edges || []).forEach(e => { const el = drawEdge(eLayer, e, nodes, lLayer, layout[e.id]); if (el) els[e.id] = { el, at: e.at || 1, type: 'edge', e, lbl: lLayer.querySelector(`[data-for="${CSS.escape(e.id)}"]`) }; });
    (dg.nodes || []).forEach(n => { els[n.id] = { el: drawNode(nLayer, n), at: n.at || 1, type: 'node', n }; });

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
          const dx = o.el.querySelector('.down-x'); if (dx) dx.setAttribute('opacity', down.has(id) ? 1 : 0);
        } else if (o.type === 'edge') {
          const e = o.e;
          const isActive = active.has(id) || (!activeEdgesListed && active.has(e.from) && active.has(e.to));
          const isDown = down.has(id) || down.has(e.from) || down.has(e.to);
          cl.toggle('active', isActive && !isDown);
          cl.toggle('down', isDown);
          cl.toggle('dim', dim.has(id) || dim.has(e.from) || dim.has(e.to));
          if (o.lbl) { o.lbl.classList.toggle('hidden', hidden); o.lbl.style.opacity = hidden ? 0 : (cl.contains('dim') ? .3 : 1); }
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
        pillAt(bLayer, G.x, G.y - G.h / 2 - 20, txt, {
          cls: 'badge-pill', icon: bad ? 'triangle-alert' : ok ? 'check' : null, iconColor: bad ? '#c4473b' : INK,
          fill: bad ? '#f6d6d1' : ok ? '#d3e8bd' : '#f7e6bf'
        });
      });
      prev = num;
    }
    return { show };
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
      $('#timeline').innerHTML = l.steps.map((s, i) => `<button class="tl-step" data-i="${i}" title="${esc(s.title)}"><i>${i + 1}</i><span>${esc(s.short || ('Step ' + (i + 1)))}</span></button>`).join('');
      $('#timeline').addEventListener('click', e => { const b = e.target.closest('.tl-step'); if (b) { stopPlay(); go(+b.dataset.i); } });
      $('#stats').innerHTML = (l.stats || []).slice(0, 4).map(s => `<div class="stat"><small>${iconHTML(s.icon || 'gauge')}${esc(s.label)}</small><b>${esc(s.value)}</b></div>`).join('');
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
    let html = (s.body || []).map(p => `<p>${md(p)}</p>`).join('');
    if (s.code) html += `<pre><code>${esc(s.code)}</code></pre>`;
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
      if (base[j] != null && b.textContent !== String(base[j])) { b.textContent = base[j]; if (prevStep >= 0) { b.classList.remove('flash'); void b.offsetWidth; b.classList.add('flash'); } }
    });
    // timeline
    document.querySelectorAll('#timeline .tl-step').forEach((b, j) => { b.className = 'tl-step ' + (j < i ? 'past' : j === i ? 'cur' : 'future'); });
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
