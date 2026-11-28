// 11-mtp: 요소 생성 2 — 입력 줄, KV 줄, B 패널
// 입력 칩 w0~w3 (큰 칩, 120×90) — out-row 가 이 자리로 커지며 옮겨 감
E.insX = i => 110 + 170 * i;
E.kvRow = el('g', {}, A1);
for (let k = 0; k < 14; k++) { const g = kvPair(E.kvRow, 100 + 86 * k, 860, 44, 60, WC[k % 6]);
  gsap.set(g, { opacity:0 }); E.kv.push(g); }
E.kvBad = E.kv.slice(12).map(g => el('rect', { x:-4, y:-4, width:52, height:78, rx:6, fill:'none',
  stroke:C.red, 'stroke-width':3, opacity:0 }, g));

// B1: 가중치 비교 (10 → 11)
const BB = el('g', {}, B);
el('rect', { x:1320, y:70, width:540, height:630, rx:20, fill:C.card, stroke:C.line, 'stroke-width':2 }, BB);
E.b1L = el('text', { x:1350, y:122, fill:C.dim, 'font-size':24, class:'mono' }, BB); E.b1L.textContent = 'w';
E.b1s = el('rect', { x:1400, y:100, width:300, height:56, rx:8, fill:'url(#hatch)' }, BB);
E.b1p = el('rect', { x:1400, y:170, width:150, height:56, rx:8, fill:C.pink, opacity:0.55 }, BB);
E.b1x = el('text', { x:1570, y:210, fill:C.pink, 'font-size':30, class:'mono' }, BB); E.b1x.textContent = '+';
el('line', { x1:1340, y1:260, x2:1840, y2:260, stroke:C.line, 'stroke-width':2 }, BB);
// B2: 통과 10칸
for (let k = 0; k < 10; k++) E.b2.push(el('rect', { x:1350 + 48 * k, y:300, width:40, height:40, rx:8,
  fill:C.card2, stroke:C.line, 'stroke-width':2 }, BB));
E.b2t = el('text', { x:1350, y:398, fill:C.green, 'font-size':44, class:'mono', opacity:0 }, BB);
E.ds = el('text', { x:1840, y:398, fill:C.dim, 'font-size':20, class:'mono', 'text-anchor':'end', opacity:0 }, BB);
E.ds.textContent = 'DeepSeek-V3';
el('line', { x1:1340, y1:440, x2:1840, y2:440, stroke:C.line, 'stroke-width':2 }, BB);
// B3: TPS 막대
E.tpsL = el('text', { x:1350, y:490, fill:C.dim, 'font-size':24, class:'mono' }, BB); E.tpsL.textContent = 'TPS';
E.t1 = el('rect', { x:1350, y:510, width:0, height:34, rx:8, fill:C.dim }, BB);
E.t2 = el('rect', { x:1350, y:566, width:0, height:34, rx:8, fill:C.green }, BB);
E.t2t = el('text', { x:1840, y:670, fill:C.green, 'font-size':48, class:'mono', 'text-anchor':'end', opacity:0 }, BB);
E.t2t.textContent = '×1.8';
E.t1t = el('text', { x:1350, y:670, fill:C.dim, 'font-size':30, class:'mono', opacity:0 }, BB); E.t1t.textContent = '×1';
