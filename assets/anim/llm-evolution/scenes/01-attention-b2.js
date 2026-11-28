// 01-attention: A 점수표·Q선·층 카드·N² 라벨
(() => {
  const A0 = $('L-a0'), A1 = $('L-a1');
  E.S = (r, c) => r === c ? 0.95 : 0.15 + 0.8 * Math.abs(Math.sin(r * 1.7 + c * 2.3));
  // 점수표 g (위치 500,420 → b9 720,420)
  E.grid = el('g', { opacity:0 }, A1); gsap.set(E.grid, { x:420, y:420 });
  E.gframe = el('rect', { x:-10, y:-10, width:422, height:422, rx:14, fill:'none', stroke:C.line, 'stroke-width':3 }, E.grid);
  E.g6 = []; E.g12 = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) {
    const q = el('rect', { x:c*68, y:r*68, width:62, height:62, rx:6, fill:WC[c], opacity:0.08 }, E.grid);
    q._r = r; q._c = c; E.g6.push(q);
  }
  E.rbar = [...Array(6)].map((_, r) => el('rect', { x:-26, y:r*68, width:10, height:62, rx:4, fill:WC[r] }, E.grid));
  E.cbar = [...Array(6)].map((_, c) => el('rect', { x:c*68, y:-26, width:62, height:10, rx:4, fill:WC[c] }, E.grid));
  const s12 = (402 - 11 * 4) / 12;
  E.g12g = el('g', { opacity:0 }, E.grid);
  for (let r = 0; r < 12; r++) for (let c = 0; c < 12; c++)
    E.g12.push(el('rect', { x:c*(s12+4), y:r*(s12+4), width:s12, height:s12, rx:3,
      fill:WC[c % 6], opacity:0.15 + 0.6 * E.S(r % 6, c % 6) * (r === c ? 1 : 0.7) }, E.g12g));
  E.cur = el('rect', { x:-4, y:-4, width:70, height:70, rx:8, fill:'none', stroke:C.cyan, 'stroke-width':4, opacity:0 }, E.grid);
  E.nL = el('text', { x:201, y:450, fill:C.fg, 'font-size':30, class:'mono', 'text-anchor':'middle', opacity:0 }, E.grid);
  E.nL.textContent = 'N';
  E.nL2 = el('text', { x:201, y:450, fill:C.fg, 'font-size':30, class:'mono', 'text-anchor':'middle', opacity:0 }, E.grid);
  E.nL2.textContent = '2N';
  E.x4 = el('text', { x:430, y:150, fill:C.red, 'font-size':64, class:'mono', opacity:0 }, E.grid); E.x4.textContent = '×4';
  E.n2 = el('text', { x:430, y:250, fill:C.red, 'font-size':64, class:'mono', opacity:0 }, E.grid); E.n2.textContent = 'N²';
  // Q선: w5 의 Q → 각 단어 K (벡터 아래 호)
  E.qline = [...Array(6)].map((_, j) => {
    const x1 = CX(5)+39, x2 = CX(j)+80, m = (x1 + x2) / 2, h = 30 + 6 * (5 - j);
    return el('path', { d:`M${x1} 336 Q${m} ${336 + 2*h} ${x2} 336`, fill:'none', stroke:C.cyan,
      'stroke-width':2 + 8 * E.S(5, j), 'stroke-linecap':'round', opacity:0 }, A1); });
  // ∑ 출력 벡터 (격자 행5 오른쪽)
  E.outV = vec(A1, WC[5], 850, 760, 18); gsap.set(E.outV, { opacity:0 });
  E.sig = el('text', { x:880, y:810, fill:C.fg, 'font-size':40, class:'mono', opacity:0 }, A1); E.sig.textContent = '∑';
  // 층 카드 8장 (b9)
  for (let k = 0; k < 8; k++) {
    const g = el('g', { opacity:0 }, A0); gsap.set(g, { x:110, y:400 + 60 * k });
    el('rect', { x:0, y:0, width:520, height:52, rx:16, fill:C.card, stroke:C.line, 'stroke-width':2 }, g);
    el('rect', { x:14, y:8, width:236, height:36, rx:8, fill:C.card2, stroke:C.cyan, 'stroke-width':2 }, g);
    el('rect', { x:270, y:8, width:236, height:36, rx:8, fill:C.card2, stroke:C.steel, 'stroke-width':2 }, g);
    el('text', { x:132, y:34, fill:C.cyan, 'font-size':22, class:'mono', 'text-anchor':'middle' }, g).textContent = 'Attn';
    el('text', { x:388, y:34, fill:C.steel, 'font-size':22, class:'mono', 'text-anchor':'middle' }, g).textContent = 'FFN';
    E.layers.push(g);
  }
})();
