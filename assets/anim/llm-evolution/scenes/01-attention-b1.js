// 01-attention: A 기본 요소 (00 끝 배치 재현 → 칩·그물·잔상)
const CX = i => 115 + 196 * i;
const E = { chips:[], net:[], pairs:[], vq:[], vk:[], vv:[], cells:[], layers:[] };
(() => {
  const A0 = $('L-a0'), A1 = $('L-a1'), defs = document.querySelector('svg defs');
  // 00 잔상(셀·기억 띠, y+60, opacity 0.15)
  E.ghost = el('g', { opacity:0.15 }, A0);
  for (let i = 0; i < 6; i++) {
    el('rect', { x:CX(i), y:390, width:160, height:160, rx:24, fill:C.card, stroke:C.fg, 'stroke-width':3 }, E.ghost);
    el('rect', { x:CX(i), y:744, width:160, height:250, rx:16, fill:C.card, stroke:C.line, 'stroke-width':2 }, E.ghost);
    el('rect', { x:CX(i)+48, y:832+(i?60:120), width:64, height:i?100:20, rx:6, fill:WC[i] }, E.ghost);
  }
  el('line', { x1:110, y1:728, x2:1260, y2:728, stroke:C.line, 'stroke-width':2 }, E.ghost);
  // 그물선 15개 (칩 중심 따라감)
  for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) {
    const gid = 'ag' + i + j, gr = el('linearGradient', { id:gid, gradientUnits:'userSpaceOnUse' }, defs);
    el('stop', { offset:'0', 'stop-color':WC[i] }, gr); el('stop', { offset:'1', 'stop-color':WC[j] }, gr);
    E.net.push(el('line', { stroke:`url(#${gid})`, 'stroke-width':3.5, opacity:0.5 }, A1));
    E.pairs.push([i, j, gr]);
  }
  // 칩 6개 (HP, 테두리 단어색)
  for (let i = 0; i < 6; i++) {
    const g = chip(i, $('L-a2'), { stroke:WC[i] });
    const p = { x:HP[i][0], y:HP[i][1], r:0 }; g._p = p;
    gsap.set(g, { x:p.x, y:p.y }); E.chips.push(g);
  }
  E.syncNet = () => E.pairs.forEach(([i, j, gr], k) => {
    const a = E.chips[i], b = E.chips[j];
    const x1 = gsap.getProperty(a, 'x') + 80, y1 = gsap.getProperty(a, 'y') + 62;
    const x2 = gsap.getProperty(b, 'x') + 80, y2 = gsap.getProperty(b, 'y') + 62;
    for (const n of [E.net[k], gr]) { n.setAttribute('x1', x1); n.setAttribute('y1', y1);
      n.setAttribute('x2', x2); n.setAttribute('y2', y2); }
  });
  E.syncNet();
  // 모델명 칩
  E.model = el('g', { opacity:0 }, A1);
  el('rect', { x:0, y:0, width:170, height:40, rx:10, fill:C.card, stroke:C.line, 'stroke-width':2 }, E.model);
  el('text', { x:85, y:27, fill:C.dim, 'font-size':20, class:'mono', 'text-anchor':'middle' }, E.model).textContent = 'Transformer';
  gsap.set(E.model, { x:90, y:880 });
  // Q K V 벡터 (칩 아래 y=250)
  for (let i = 0; i < 6; i++) {
    E.vq.push(vec(A1, C.cyan, CX(i)+30, 250)); E.vk.push(vec(A1, C.K, CX(i)+71, 250));
    E.vv.push(vec(A1, C.V, CX(i)+112, 250));
  }
  E.qkvL = ['Q','K','V'].map((s, k) => { const t = el('text', { x:CX(0)+39+41*k, y:366, fill:[C.cyan,C.K,C.V][k],
    'font-size':26, class:'mono', 'text-anchor':'middle', opacity:0 }, A1); t.textContent = s; return t; });
  gsap.set([...E.vq, ...E.vk, ...E.vv], { opacity:0 });
})();
