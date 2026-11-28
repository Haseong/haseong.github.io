// 14-loop: 요소 생성 1 — 13 끝 상태 + 층 스택
const E = { ins:[], layers:[], cont:[], hatch:[], ghostL:[], kv1:[], kv2:[], ticks:[] };
const A0 = $('L-a0'), A1 = $('L-a1'), A2 = $('L-a2'), B = $('L-b'), TOP = $('L-top');
const tx = (p, t, x, y, c, fs, a = 'start', o = 1) => { const e = el('text', { x, y, fill:c, 'font-size':fs, class:'mono', 'text-anchor':a, opacity:o }, p); e.textContent = t; return e; };
E.M = meter(0.26);
E.R = rail(2025);
gsap.set(E.R.span, { attr:{ x:E.R.yx(2021), width:E.R.yx(2025) - E.R.yx(2021) } });

// 입력 칩 + 커서
E.insX = i => 150 + 140 * i;
for (let i = 0; i < 6; i++) { const c = chip(i, A2, { w:96, h:72 }); gsap.set(c, { x:E.insX(i), y:740, scale:1.25 }); E.ins.push(c); }
E.cur = el('rect', { x:0, y:0, width:8, height:90, rx:3, fill:C.cyan }, TOP); gsap.set(E.cur, { x:976, y:740 });

// 층 4장 (13 끝: 440×96 at 200,150+118k) — 내용 cont 는 퇴장, hatch 는 등장
for (let k = 0; k < 4; k++) { const g = el('g', {}, A1), att = k === 0;
  const r = el('rect', { x:0, y:0, width:440, height:96, rx:16, fill:C.card2, stroke:att ? C.steel : C.cyan, 'stroke-width':3 }, g);
  const ct = el('g', {}, g);
  tx(ct, att ? 'Attn' : 'Δ', 46, 60, att ? C.steel : C.cyan, att ? 26 : 36, 'middle');
  if (att) for (let j = 0; j < 8; j++) kvPair(ct, 100 + j * 40, 24, 22, 48, WC[j % 6]);
  else for (let j = 0; j < 6; j++) el('rect', { x:100 + j * 54, y:36, width:44, height:24, rx:6, fill:WC[j], opacity:0.8 }, ct);
  const h = el('g', { opacity:0 }, g);
  el('rect', { x:16, y:12, width:196, height:48, rx:8, fill:'url(#hatch)', opacity:0.8 }, h);
  el('rect', { x:228, y:12, width:196, height:48, rx:8, fill:'url(#hatch)', opacity:0.8 }, h);
  g._r = r; gsap.set(g, { x:200, y:150 + 118 * k }); E.layers.push(g); E.cont.push(ct); E.hatch.push(h); }
E.L3 = { y:k => 250 + 90 * k };
// 위로 더 쌓는 고스트 층 (b1)
[160, 70].forEach(y => { const g = el('g', { opacity:0 }, A0);
  el('rect', { x:0, y:0, width:440, height:72, rx:16, fill:'none', stroke:C.steel, 'stroke-width':3, 'stroke-dasharray':'10 8' }, g);
  gsap.set(g, { x:200, y }); E.ghostL.push(g); });

// 13 끝 잔여: 3:1, 깊이 자
E.ratio = tx(A0, '3 : 1', 760, 400, C.green, 64, 'middle');
E.ruler = el('g', {}, A0);
E.rl = el('line', { x1:150, y1:150, x2:150, y2:600, stroke:C.red, 'stroke-width':4 }, E.ruler);
for (let k = 0; k < 8; k++) E.ticks.push(el('line', { x1:136, y1:198 + 118 * k, x2:190, y2:198 + 118 * k, stroke:C.red, 'stroke-width':4, opacity:k < 4 ? 1 : 0 }, E.ruler));
E.rL = tx(E.ruler, 'L', 150, 136, C.red, 30, 'middle');

// 루프 상자 + 고리 화살 + ×2 + 28
E.loop = el('rect', { x:180, y:326, width:480, height:190, rx:22, fill:'none', stroke:C.cyan, 'stroke-width':4, 'stroke-dasharray':'12 8', opacity:0 }, A0);
E.loopA = el('path', { d:'M664 360 C760 360 760 490 664 490', fill:'none', stroke:C.cyan, 'stroke-width':6, 'marker-end':'url(#ahc)', opacity:0 }, A0);
E.x2 = tx(A0, '×2', 790, 440, C.cyan, 48, 'start', 0);
E.n28 = tx(A0, '28', 790, 500, C.dim, 30, 'start', 0);
// pulse 띠: 층을 위아래로 지나감
E.pulse = el('rect', { x:200, y:0, width:440, height:12, rx:6, fill:C.cyan, opacity:0, filter:'url(#glow)' }, TOP);
// 둘째 바퀴 문
E.gate = [0, 1].map(s => el('rect', { x:690 + s * 22, y:396, width:14, height:48, rx:4, fill:C.green, opacity:0 }, A0));
