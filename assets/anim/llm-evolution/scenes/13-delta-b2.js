// 13-delta: 요소 생성 2 — 게이트, 묶음 괄호, 층 스택, 깊이 자, B 패널
// 게이트: 띠마다 메모 오른쪽 문 1개 → b6 에 세부 문 3개
for (let k = 0; k < 6; k++) { const y = E.bandY(k);
  E.gates.push(el('rect', { x:818, y:y - 22, width:14, height:44, rx:4, fill:C.dim, opacity:0 }, A1));
  for (let s = 0; s < 3; s++) E.sub.push(el('rect', { x:818 + s * 20, y:y - 22, width:12, height:44, rx:3, fill:C.cyan, opacity:0 }, A1)); }
E.gL = tx(A1, 'g', 825, 170, C.dim, 28, 'middle', 0);
// 4토큰 묶음 괄호
E.br = el('path', { d:'M150 724 L150 710 L670 710 L670 724', fill:'none', stroke:C.cyan, 'stroke-width':4, opacity:0 }, TOP);
E.brL = tx(TOP, '×4', 410, 696, C.cyan, 30, 'middle', 0);
E.tiles = [0,1,2,3].map(i => { const r = el('rect', { x:0, y:0, width:44, height:44, rx:8, fill:WC[i], opacity:0 }, TOP); gsap.set(r, { x:E.insX(i) + 38, y:680 }); return r; });

// 층 스택 4장 (k=0 Attn 위, k=1..3 메모 층)
for (let k = 0; k < 4; k++) { const g = el('g', { opacity:0 }, A0), att = k === 0;
  const r = el('rect', { x:0, y:0, width:440, height:96, rx:16, fill:C.card2, stroke:att ? C.steel : C.cyan, 'stroke-width':3 }, g);
  tx(g, att ? 'Attn' : 'Δ', 46, 60, att ? C.steel : C.cyan, att ? 26 : 36, 'middle');
  if (att) for (let j = 0; j < 8; j++) kvPair(g, 100 + j * 40, 24, 22, 48, WC[j % 6]);
  else for (let j = 0; j < 6; j++) el('rect', { x:100 + j * 54, y:36, width:44, height:24, rx:6, fill:WC[j], opacity:0.8 }, g);
  g._r = r; gsap.set(g, { x:200, y:150 + 118 * k }); E.layers.push(g); }
E.ruler = el('g', { opacity:0 }, A0);
E.rl = el('line', { x1:150, y1:150, x2:150, y2:600, stroke:C.dim, 'stroke-width':4 }, E.ruler);
E.ticks = [0,1,2,3].map(k => el('line', { x1:136, y1:198 + 118 * k, x2:164, y2:198 + 118 * k, stroke:C.dim, 'stroke-width':4 }, E.ruler));
E.rL = tx(E.ruler, 'L', 150, 136, C.dim, 30, 'middle');
E.ratio = tx(A0, '3 : 1', 760, 400, C.green, 64, 'middle', 0);

// B 패널
const BB = el('g', {}, B);
el('rect', { x:1320, y:70, width:540, height:630, rx:20, fill:C.card, stroke:C.line, 'stroke-width':2 }, BB);
E.oldB = el('g', {}, BB);    // 12 끝 B
tx(E.oldB, 'KV', 1370, 130, C.vio, 26); tx(E.oldB, 'memo', 1370, 260, C.cyan, 26);
el('line', { x1:1370, y1:380, x2:1830, y2:380, stroke:C.mute, 'stroke-width':2, 'marker-end':'url(#ah)' }, E.oldB);
tx(E.oldB, 'N', 1830, 412, C.dim, 24, 'end');
el('line', { x1:1340, y1:430, x2:1840, y2:430, stroke:C.line, 'stroke-width':2 }, E.oldB);
el('rect', { x:1460, y:110, width:340, height:28, rx:6, fill:C.vio }, E.oldB);
el('rect', { x:1460, y:240, width:120, height:28, rx:6, fill:C.cyan }, E.oldB);
for (let c = 0; c < 10; c++) el('rect', { x:1370 + c * 22, y:452, width:14, height:14, rx:3, fill:C.green }, E.oldB);
tx(E.oldB, 'N', 1620, 540, C.green, 44); tx(E.oldB, '≤×4000', 1840, 660, C.green, 44, 'end');
// B1 Δ 크기 (맞은 칸 vs 틀린 칸)
E.b1 = el('g', { opacity:0 }, BB);
tx(E.b1, 'Δ', 1350, 150, C.V, 40);
E.d1 = el('rect', { x:1410, y:110, width:0, height:26, rx:6, fill:C.V }, E.b1);
E.d2 = el('rect', { x:1410, y:150, width:0, height:26, rx:6, fill:C.V }, E.b1);
E.d1L = tx(E.b1, '✓', 1840, 132, C.green, 30, 'end', 0);
el('line', { x1:1340, y1:210, x2:1840, y2:210, stroke:C.line, 'stroke-width':2 }, E.b1);
// B2 묶음: 순차 4칸 vs 동시 4칸
E.b2 = el('g', { opacity:0 }, BB);
E.seq = [0,1,2,3].map(i => el('rect', { x:1350 + i * 60, y:240, width:48, height:40, rx:8, fill:WC[i], opacity:0.25 }, E.b2));
E.par = [0,1,2,3].map(i => el('rect', { x:1350, y:300 + i * 0, width:48, height:40, rx:8, fill:WC[i], opacity:0 }, E.b2));
E.b2L = tx(E.b2, 'GPU ×4', 1840, 334, C.cyan, 30, 'end', 0);
el('line', { x1:1340, y1:400, x2:1840, y2:400, stroke:C.line, 'stroke-width':2 }, E.b2);
// B3 하이브리드 결과
E.b3 = el('g', {}, BB); gsap.set(E.b3, { y:-300 });
E.kvc = tx(E.b3, 'KV −0%', 1350, 470, C.green, 44, 'start', 0);
E.x6 = tx(E.b3, '≤×6', 1840, 470, C.green, 44, 'end', 0);
E.ch1 = tx(E.b3, 'Kimi Linear', 1350, 560, C.dim, 20, 'start', 0);
E.ch2 = tx(E.b3, 'Qwen3-Next', 1350, 600, C.dim, 20, 'start', 0);
E.r31 = tx(E.b3, '3:1', 1840, 600, C.green, 56, 'end', 0);
