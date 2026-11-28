// 02-autoregressive: A — 01 끝 배치 재현 (칩·층 8장·점수표·모델칩)
const CX = i => 115 + 196 * i;
const E = { chips:[], slots:[], layers:[], kv:[], dense:[], fun:[] };
(() => {
  const A0 = $('L-a0'), A1 = $('L-a1'), A2 = $('L-a2');
  // 빈 칸 점선(생성 대상 자리) — b1 에서 등장
  for (let i = 0; i < 6; i++) E.slots.push(el('rect', { x:CX(i), y:96, width:160, height:124, rx:16, fill:'none',
    stroke:C.mute, 'stroke-width':3, 'stroke-dasharray':'10 8', opacity:0 }, A0));
  for (let i = 0; i < 6; i++) { const g = chip(i, A2, { stroke:WC[i] }); gsap.set(g, { x:CX(i), y:96 }); E.chips.push(g); }
  // 층 8장 (01 끝: x=110, y=400+60k)
  for (let k = 0; k < 8; k++) {
    const g = el('g', {}, A0); gsap.set(g, { x:110, y:400 + 60 * k });
    el('rect', { x:0, y:0, width:520, height:52, rx:16, fill:C.card, stroke:C.line, 'stroke-width':2 }, g);
    g._a = el('rect', { x:14, y:8, width:236, height:36, rx:8, fill:C.card2, stroke:C.cyan, 'stroke-width':2 }, g);
    g._f = el('rect', { x:270, y:8, width:236, height:36, rx:8, fill:C.card2, stroke:C.steel, 'stroke-width':2 }, g);
    el('text', { x:132, y:34, fill:C.cyan, 'font-size':22, class:'mono', 'text-anchor':'middle' }, g).textContent = 'Attn';
    el('text', { x:388, y:34, fill:C.steel, 'font-size':22, class:'mono', 'text-anchor':'middle' }, g).textContent = 'FFN';
    E.layers.push(g);
  }
  E.tagE = el('text', { x:370, y:420, fill:C.dim, 'font-size':26, class:'mono', 'text-anchor':'middle', opacity:0 }, A0);
  E.tagE.textContent = 'ENC';
  E.tagD = el('text', { x:960, y:420, fill:C.dim, 'font-size':26, class:'mono', 'text-anchor':'middle', opacity:0 }, A0);
  E.tagD.textContent = 'DEC';
  // 모델칩 Transformer → GPT (110,340)
  const mk = s => { const g = el('g', {}, A1); gsap.set(g, { x:110, y:340 });
    el('rect', { x:0, y:0, width:170, height:40, rx:10, fill:C.card, stroke:C.line, 'stroke-width':2 }, g);
    el('text', { x:85, y:27, fill:C.dim, 'font-size':20, class:'mono', 'text-anchor':'middle' }, g).textContent = s; return g; };
  E.mT = mk('Transformer'); E.mG = mk('GPT'); gsap.set(E.mG, { opacity:0 });
  // 점수표 (01 끝: 720,420, 12×12, red 테두리) → b1 에서 B 로 축소 이동, 6×6 가림 격자
  E.grid = el('g', {}, A1); gsap.set(E.grid, { x:720, y:420 });
  E.gframe = el('rect', { x:-10, y:-10, width:422, height:422, rx:14, fill:'none', stroke:C.red, 'stroke-width':3 }, E.grid);
  const S = (r, c) => r === c ? 0.95 : 0.15 + 0.8 * Math.abs(Math.sin(r * 1.7 + c * 2.3));
  E.g12 = el('g', {}, E.grid); const s12 = (402 - 44) / 12;
  for (let r = 0; r < 12; r++) for (let c = 0; c < 12; c++) el('rect', { x:c*(s12+4), y:r*(s12+4), width:s12, height:s12,
    rx:3, fill:WC[c % 6], opacity:0.15 + 0.6 * S(r % 6, c % 6) * (r === c ? 1 : 0.7) }, E.g12);
  E.g6 = []; E.mask = []; E.g6g = el('g', { opacity:0 }, E.grid);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) {
    const q = el('rect', { x:c*68, y:r*68, width:62, height:62, rx:6, fill:WC[c], opacity:0.12 }, E.g6g);
    q._r = r; q._c = c; q._v = S(r, c); E.g6.push(q);
    if (c > r) E.mask.push(el('rect', { x:c*68, y:r*68, width:62, height:62, rx:6, fill:'url(#hatch)', opacity:0 }, E.g6g));
  }
  E.x4 = el('text', { x:430, y:150, fill:C.red, 'font-size':64, class:'mono' }, E.grid); E.x4.textContent = '×4';
  E.n2 = el('text', { x:430, y:250, fill:C.red, 'font-size':64, class:'mono' }, E.grid); E.n2.textContent = 'N²';
  E.nL2 = el('text', { x:201, y:450, fill:C.fg, 'font-size':30, class:'mono', 'text-anchor':'middle' }, E.grid);
  E.nL2.textContent = '2N';
})();
