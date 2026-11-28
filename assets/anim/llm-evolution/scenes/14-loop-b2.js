// 14-loop: 요소 생성 2 — KV 줄(바퀴1/바퀴2), 공유 화살, 최근 칸, B 패널
for (let j = 0; j < 6; j++) {
  const a = kvPair(A2, 890 + 56 * j, 300, 32, 64, WC[j]); gsap.set(a, { opacity:0 }); E.kv1.push(a);
  const g = el('g', { opacity:0 }, A2);
  el('rect', { x:0, y:0, width:32, height:30, rx:4, fill:'none', stroke:C.red, 'stroke-width':2.5, 'stroke-dasharray':'5 4' }, g);
  el('rect', { x:0, y:34, width:32, height:30, rx:4, fill:'none', stroke:C.red, 'stroke-width':2.5, 'stroke-dasharray':'5 4' }, g);
  gsap.set(g, { x:890 + 56 * j, y:470 }); E.kv2.push(g); }
E.rec = [4, 5].map(j => { const a = kvPair(A2, 890 + 56 * j, 470, 32, 64, WC[j]); gsap.set(a, { opacity:0 }); return a; });
E.recBox = el('rect', { x:1106, y:460, width:116, height:92, rx:12, fill:'none', stroke:C.green, 'stroke-width':3, opacity:0 }, A2);
// 장면 중엔 큰 배치(×1.75, x860+70j, 위 y130·아래 y560), 47.7~49.2 에 handoff 좌표로 복귀
E.BX = j => 850 + 72 * j;
E.kv1.forEach((a, j) => gsap.set(a, { x:E.BX(j), y:110, scaleX:2.1, scaleY:2.6 }));
E.kv2.forEach((a, j) => gsap.set(a, { x:E.BX(j), y:470, scaleX:2.1, scaleY:2.6 }));
E.rec.forEach((a, i) => gsap.set(a, { x:E.BX(4 + i), y:470, scaleX:2.1, scaleY:2.6 }));
gsap.set(E.recBox, { attr:{ x:1130, y:458, width:156, height:204 } });
E.kvL1 = tx(A2, "KV", 838, 200, C.dim, 30, 'end', 0);
E.share = el('path', { d:'M664 452 C760 452 780 240 836 222', fill:'none', stroke:C.green, 'stroke-width':4, 'stroke-dasharray':'8 6', 'marker-end':'url(#ah)', opacity:0 }, A2);

// B 패널 — 13 끝 잔여 + 14 내용
const BB = el('g', {}, B);
el('rect', { x:1320, y:70, width:540, height:630, rx:20, fill:C.card, stroke:C.line, 'stroke-width':2 }, BB);
E.oldB = el('g', {}, BB);
tx(E.oldB, 'KV −75%', 1350, 170, C.green, 44); tx(E.oldB, '≤×6', 1840, 170, C.green, 44, 'end');
tx(E.oldB, 'Kimi Linear', 1350, 260, C.dim, 20); tx(E.oldB, 'Qwen3-Next', 1350, 300, C.dim, 20);
tx(E.oldB, '3:1', 1840, 300, C.green, 56, 'end');
E.nb = el('g', { opacity:0 }, BB);
// B1 가중치 w
tx(E.nb, 'w', 1350, 132, C.dim, 26);
E.wBar = el('rect', { x:1400, y:110, width:260, height:30, rx:6, fill:'url(#hatch)' }, E.nb);
E.wOk = tx(E.nb, '✓', 1840, 136, C.green, 36, 'end', 0);
el('line', { x1:1340, y1:180, x2:1840, y2:180, stroke:C.line, 'stroke-width':2 }, E.nb);
// B2 깊이
tx(E.nb, 'depth', 1350, 232, C.dim, 26);
E.dBar = el('rect', { x:1460, y:210, width:150, height:30, rx:6, fill:C.cyan }, E.nb);
E.dTx = tx(E.nb, '×1', 1840, 236, C.cyan, 34, 'end');
E.dTx2 = tx(E.nb, '×2', 1840, 236, C.green, 34, 'end', 0);
el('line', { x1:1340, y1:280, x2:1840, y2:280, stroke:C.line, 'stroke-width':2 }, E.nb);
// B3 점수 막대
E.s1 = el('rect', { x:1350, y:310, width:0, height:40, rx:8, fill:C.dim }, E.nb);
E.s2 = el('rect', { x:1350, y:370, width:0, height:40, rx:8, fill:C.green }, E.nb);
E.s1t = tx(E.nb, '19.2', 1840, 342, C.dim, 32, 'end', 0);
E.s2t = tx(E.nb, '30.4', 1840, 402, C.green, 32, 'end', 0);
E.b30 = tx(E.nb, '30B', 1350, 456, C.dim, 26, 'start', 0);
el('line', { x1:1340, y1:490, x2:1840, y2:490, stroke:C.line, 'stroke-width':2 }, E.nb);
// B4 고유명 칩 + 750B ?
E.chUT = tx(E.nb, 'Universal Transformer', 1350, 560, C.dim, 22, 'start', 0);
E.chGLM = tx(E.nb, 'GLM-5.4', 1350, 560, C.dim, 22, 'start', 0);
E.b750 = tx(E.nb, '750B', 1350, 650, C.fg, 40, 'start', 0);
E.q750 = tx(E.nb, '?', 1500, 650, C.dim, 48, 'start', 0);
