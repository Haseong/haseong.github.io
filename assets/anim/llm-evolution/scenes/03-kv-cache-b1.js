// 03-kv-cache: A — 02 끝 배치 재현 (칩·DEC·GPT·KV 6쌍·틀) + Q 읽기선
const CX = i => 115 + 196 * i;
const E = { chips:[], kv:[], pins:[], rd:[], decks:[], cols:[], users:[], work:[] };
(() => {
  const A0 = $('L-a0'), A1 = $('L-a1'), A2 = $('L-a2'), T = $('L-top');
  E.slot5 = el('rect', { x:CX(5), y:96, width:160, height:124, rx:16, fill:'none', stroke:C.mute, 'stroke-width':3,
    'stroke-dasharray':'10 8', opacity:0 }, A0);
  for (let i = 0; i < 6; i++) { const g = chip(i, A2, { stroke:WC[i] }); gsap.set(g, { x:CX(i), y:96 }); E.chips.push(g); }
  // DEC 4장 + GPT (02 끝)
  E.dec = el('g', {}, A0);
  for (let k = 0; k < 4; k++) { const g = el('g', {}, E.dec); gsap.set(g, { x:370, y:440 + 80 * k });
    el('rect', { x:0, y:0, width:520, height:52, rx:16, fill:C.card, stroke:C.line, 'stroke-width':2 }, g);
    el('rect', { x:14, y:8, width:236, height:36, rx:8, fill:C.card2, stroke:C.cyan, 'stroke-width':2 }, g);
    el('rect', { x:270, y:8, width:236, height:36, rx:8, fill:C.card2, stroke:C.steel, 'stroke-width':2 }, g);
    el('text', { x:132, y:34, fill:C.cyan, 'font-size':22, class:'mono', 'text-anchor':'middle' }, g).textContent = 'Attn';
    el('text', { x:388, y:34, fill:C.steel, 'font-size':22, class:'mono', 'text-anchor':'middle' }, g).textContent = 'FFN'; }
  E.tagD = el('text', { x:630, y:420, fill:C.dim, 'font-size':26, class:'mono', 'text-anchor':'middle' }, E.dec);
  E.tagD.textContent = 'DEC';
  E.mG = el('g', {}, A1); gsap.set(E.mG, { x:110, y:340 });
  el('rect', { x:0, y:0, width:170, height:40, rx:10, fill:C.card, stroke:C.line, 'stroke-width':2 }, E.mG);
  el('text', { x:85, y:27, fill:C.dim, 'font-size':20, class:'mono', 'text-anchor':'middle' }, E.mG).textContent = 'GPT';
  // 캐시 덱 뒤 겹 7장 (b5) — 앞 틀보다 먼저 그림
  for (let k = 7; k >= 1; k--) E.decks[k - 1] = el('rect', { x:150 - 14 * k, y:770 - 40 * k, width:1100, height:110, rx:14,
    fill:C.card, stroke:C.vio, 'stroke-width':2, opacity:0 }, A1);
  E.kvf = el('rect', { x:150, y:770, width:1100, height:110, rx:14, fill:C.card, 'fill-opacity':0.6, stroke:C.vio, 'stroke-width':3 }, A1);
  E.kvL = el('text', { x:128, y:835, fill:C.vio, 'font-size':24, class:'mono', 'text-anchor':'end' }, A1); E.kvL.textContent = 'KV';
  for (let i = 0; i < 6; i++) { const g = kvPair(A1, CX(i)+66, 790, 28, 60, WC[i]); E.kv.push(g);
    E.pins.push(el('rect', { x:CX(i)+66, y:740, width:28, height:6, rx:3, fill:C.vio, opacity:0 }, A1)); }
  gsap.set(E.kv[5], { opacity:0 });
  // 헤드 8가닥 (kv0 자리)
  E.hd = el('g', { opacity:0 }, A1);
  for (let h = 0; h < 8; h++) { el('rect', { x:CX(0)+44+h*10, y:790, width:6, height:28, rx:2, fill:C.K }, E.hd);
    el('rect', { x:CX(0)+44+h*10, y:822, width:6, height:28, rx:2, fill:C.V }, E.hd); }
  E.lyrL = el('text', { x:1262, y:690, fill:C.vio, 'font-size':30, class:'mono', opacity:0 }, A1); E.lyrL.textContent = '×80';
  E.hdL = el('text', { x:CX(0)+60, y:910, fill:C.vio, 'font-size':30, class:'mono', 'text-anchor':'middle', opacity:0 }, A1);
  E.hdL.textContent = '×8';
  // w5 의 Q 와 읽기선
  E.qv = vec(A1, C.cyan, CX(5)+71, 600); gsap.set(E.qv, { opacity:0 });
  for (let i = 0; i < 5; i++) E.rd.push(el('line', { x1:CX(5)+80, y1:600, x2:CX(i)+80, y2:780, stroke:C.cyan,
    'stroke-width':3, opacity:0 }, A1));
  E.cur2 = el('rect', { x:1206, y:784, width:30, height:72, rx:6, fill:'none', stroke:C.cyan, 'stroke-width':4 }, T);
})();
