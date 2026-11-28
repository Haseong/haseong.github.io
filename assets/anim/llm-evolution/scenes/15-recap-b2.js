// 15-recap: 요소 생성 2 — 14 끝 무대(축소용), 입력 칩, 꺾은선, B, M
E.M = meter(0.26);
E.R = rail(2026);
gsap.set(E.R.span, { attr:{ x:E.R.yx(2018), width:E.R.yx(2026) - E.R.yx(2018) } });
E.V = [0, 0, 0, 0.55, 0.70, 0.95, 0.72, 0.72, 0.42, 0.38, 0.46, 0.48, 0.20, 0.26, 0.26];
// 14 끝 무대 (한 묶음 g, 아이콘 14 자리로 축소)
E.st = el('g', {}, A0);
for (let k = 0; k < 4; k++) { R_(E.st, 200, 250 + 90 * k, 440, 72, C.card2, { rx:16, stroke:C.steel, 'stroke-width':3 });
  R_(E.st, 216, 262 + 90 * k, 196, 48, 'url(#hatch)', { rx:8, opacity:0.8 }); R_(E.st, 428, 262 + 90 * k, 196, 48, 'url(#hatch)', { rx:8, opacity:0.8 }); }
el('rect', { x:180, y:326, width:480, height:190, rx:22, fill:'none', stroke:C.cyan, 'stroke-width':4, 'stroke-dasharray':'12 8' }, E.st);
el('path', { d:'M664 360 C760 360 760 490 664 490', fill:'none', stroke:C.cyan, 'stroke-width':6, 'marker-end':'url(#ahc)' }, E.st);
tx(E.st, '×2', 790, 440, C.cyan, 48); tx(E.st, '28', 790, 500, C.dim, 30);
for (let j = 0; j < 6; j++) kvPair(E.st, 890 + 56 * j, 300, 32, 64, WC[j]);
[4, 5].forEach(j => kvPair(E.st, 890 + 56 * j, 470, 32, 64, WC[j]));
el('rect', { x:1106, y:460, width:116, height:92, rx:12, fill:'none', stroke:C.green, 'stroke-width':3 }, E.st);
L_(E.st, 150, 250, 150, 700, C.cyan, 4);
for (let k = 0; k < 8; k++) L_(E.st, 136, 278 + 56 * k, 190, 278 + 56 * k, C.cyan, 4);
tx(E.st, 'L', 150, 236, C.dim, 30, 'middle');
tx(E.st, 'KV', 860, 340, C.dim, 24, 'end');
el('path', { d:'M664 452 C760 452 820 360 882 340', fill:'none', stroke:C.green, 'stroke-width':4, 'stroke-dasharray':'8 6', 'marker-end':'url(#ah)' }, E.st);
R_(E.st, 680, 396, 14, 48, C.green, { rx:4 }); R_(E.st, 722, 396, 14, 48, C.green, { rx:4 });
// 입력 칩 + 커서
E.insX = i => 150 + 140 * i;
for (let i = 0; i < 6; i++) { const c = chip(i, A2, { w:96, h:72 }); gsap.set(c, { x:E.insX(i), y:740, scale:1.25 }); E.ins.push(c); }
E.cur = el('rect', { x:0, y:0, width:8, height:90, rx:3, fill:C.cyan }, TOP); gsap.set(E.cur, { x:976, y:740 });
// 꺾은선 (y = 680 − 380v) + 아이콘별 세로 칸(아이콘 ↔ 점 연결)
E.py = v => 680 - 380 * v; E.px = i => E.icx(i) + 35;
E.lane = []; for (let i = 0; i < 15; i++) E.lane.push(R_(A0, E.icx(i), 280, 70, 420, C.card, { rx:12, stroke:C.line, 'stroke-width':1.5, opacity:0 }));
E.base = L_(A0, 80, 680, 1270, 680, C.line, 2); gsap.set(E.base, { opacity:0 });
E.top = el('line', { x1:80, y1:E.py(0.95), x2:1270, y2:E.py(0.95), stroke:C.red, 'stroke-width':2, 'stroke-dasharray':'6 8', opacity:0 }, A0);
E.seg = []; for (let i = 1; i < 15; i++) E.seg.push(el('line', { x1:E.px(i - 1), y1:E.py(E.V[i - 1]), x2:E.px(i - 1), y2:E.py(E.V[i - 1]),
  stroke:C.vio, 'stroke-width':4, 'stroke-linecap':'round', opacity:0 }, A0));
E.V.forEach((v, i) => E.dots.push(el('circle', { cx:E.px(i), cy:E.py(v), r:7, fill:i === 5 ? C.red : i === 10 ? C.pink : C.vio, opacity:0 }, A0)));
E.gh14 = el('circle', { cx:E.px(14), cy:E.py(0.52), r:7, fill:'none', stroke:C.vio, 'stroke-width':2.5, 'stroke-dasharray':'4 3', opacity:0 }, A0);

// B 패널
const BB = el('g', {}, B);
el('rect', { x:1320, y:70, width:540, height:630, rx:20, fill:C.card, stroke:C.line, 'stroke-width':2 }, BB);
E.oldB = el('g', {}, BB);
tx(E.oldB, 'w', 1350, 132, C.dim, 26); R_(E.oldB, 1400, 110, 260, 30, 'url(#hatch)', { rx:6 }); tx(E.oldB, '✓', 1840, 136, C.green, 36, 'end');
tx(E.oldB, 'depth', 1350, 232, C.dim, 26); R_(E.oldB, 1460, 210, 300, 30, C.cyan, { rx:6 }); tx(E.oldB, '×2', 1840, 236, C.green, 34, 'end');
R_(E.oldB, 1350, 310, 252, 40, C.dim, { rx:8 }); R_(E.oldB, 1350, 370, 400, 40, C.green, { rx:8 });
tx(E.oldB, '19.2', 1840, 342, C.dim, 32, 'end'); tx(E.oldB, '30.4', 1840, 402, C.green, 32, 'end');
tx(E.oldB, '30B', 1350, 456, C.dim, 26); tx(E.oldB, 'GLM-5.4', 1350, 560, C.dim, 22); tx(E.oldB, '750B', 1350, 650, C.fg, 40); tx(E.oldB, '?', 1500, 650, C.dim, 48);
// 사슬 단계 4개 (2×2) + 질문 + 동사칩 6개 (2×3)
E.stg = ['RNN', 'Attn', 'KV', 'HBM'].map((s, i) => { const g = el('g', { opacity:0 }, BB);
  el('rect', { x:0, y:0, width:230, height:64, rx:14, fill:C.card2, stroke:C.line, 'stroke-width':2 }, g);
  g._t = tx(g, s, 115, 43, C.dim, 30, 'middle'); g._r = g.firstChild;
  gsap.set(g, { x:1350 + (i % 2) * 260, y:100 + Math.floor(i / 2) * 84 }); return g; });
E.qq = tx(BB, 'M ↓   ×↑', 1590, 324, C.cyan, 40, 'middle', 0);
E.vb = ['GQA', 'MLA', 'INT4·MoE', 'SPEC·MTP', 'LIN·Δ', '↻'].map((s, i) => { const g = el('g', { opacity:0 }, BB);
  el('rect', { x:0, y:0, width:230, height:64, rx:14, fill:C.card2, stroke:C.line, 'stroke-width':2 }, g);
  g._t = tx(g, s, 115, 43, C.dim, 28, 'middle'); g._r = g.firstChild;
  gsap.set(g, { x:1350 + (i % 2) * 260, y:380 + Math.floor(i / 2) * 104 }); return g; });
