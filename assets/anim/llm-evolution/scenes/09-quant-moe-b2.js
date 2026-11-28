// 09-quant-moe: 전문가 격자·router·토큰칩·화살·후보 점·출력 줄
(() => {
  const A1 = $('L-a1'), A2 = $('L-a2');
  for (let i = 0; i < 16; i++) { const [x, y] = EXC(i), g = el('g', { opacity:0 }, A1);
    g._r = el('rect', { x:0, y:0, width:172, height:142, rx:12, fill:'url(#hatch)', stroke:C.steel, 'stroke-width':3 }, g);
    g._on = el('rect', { x:0, y:0, width:172, height:142, rx:12, fill:C.white, opacity:0 }, g);
    gsap.set(g, { x, y }); E.ex.push(g);
    E.dot.push(el('circle', { cx:x + 86, cy:y + 71, r:16, fill:C.cyan, opacity:0 }, A2)); }
  // 격자 전체를 감싸는 red 점선 + ↻
  E.box = el('rect', { x:100, y:140, width:800, height:662, rx:18, fill:'none', stroke:C.red, 'stroke-width':4, 'stroke-dasharray':'14 9', opacity:0 }, A2);
  E.loop = el('text', { x:880, y:850, fill:C.dim, 'font-size':48, 'text-anchor':'end', opacity:0 }, A2); E.loop.textContent = '↻';
  // router ◇
  E.rt = el('g', { opacity:0 }, A2);
  el('rect', { x:-34, y:-34, width:68, height:68, rx:8, fill:C.card2, stroke:C.fg, 'stroke-width':4, transform:'rotate(45)' }, E.rt);
  gsap.set(E.rt, { x:1070, y:560 });
  // 화살 (router → 전문가 칸 오른쪽 가장자리 근처), 쌍 3개
  const PICK = [[5, 10], [2, 13], [7, 8]];
  E.pick = PICK;
  PICK.forEach(pr => pr.forEach(i => { const [x, y] = EXC(i);
    E.path.push(el('line', { x1:1030, y1:560, x2:x + 172, y2:y + 71, stroke:C.cyan, 'stroke-width':4, 'marker-end':'url(#ahc)',
      'stroke-dasharray':900, 'stroke-dashoffset':900, opacity:0 }, A2)); }));
  // 들어오는 토큰칩 3개 (w0, w1, w2) — router 아래
  for (let k = 0; k < 3; k++) { const c = chip(k, A2, { w:150, h:76 }); gsap.set(c, { x:995, y:700, opacity:0 }); E.tin.push(c); }
  // 출력 줄 (A 하단 왼쪽) — 칩 3개 + 커서
  for (let k = 0; k < 3; k++) { const c = chip(k, A2, { w:120, h:72 }); gsap.set(c, { x:160 + k * 136, y:812, opacity:0 }); E.out.push(c); }
  E.cur = el('rect', { x:0, y:0, width:8, height:72, rx:3, fill:C.cyan, opacity:0 }, A2);
  gsap.set(E.cur, { x:160, y:812 });
  // steel 덩어리 (b8: 격자가 합쳐져 teacher 자리 1040,180 180×260 로)
  E.blob = el('rect', { x:WX, y:WY, width:WW, height:WH, rx:14, fill:'url(#hatch)', stroke:C.steel, 'stroke-width':4, opacity:0 }, A1);
})();
