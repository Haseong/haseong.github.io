// 05-memory-wall: A — 04 끝 재현(칩 줄·W·GPU·kvc·통로) + hbm 적층·기판·복제
const CX = i => 115 + 196 * i;
const E = { chips:[], cores:[], layers:[], ghosts:[] };
(() => {
  const A0 = $('L-a0'), A1 = $('L-a1'), A2 = $('L-a2');
  for (let i = 0; i < 6; i++) { const g = chip(i, A2, { stroke:WC[i] }); gsap.set(g, { x:CX(i), y:96 }); E.chips.push(g); }
  E.model = el('g', {}, A1); gsap.set(E.model, { x:110, y:290 });
  el('rect', { x:0, y:0, width:200, height:40, rx:10, fill:C.card, stroke:C.line, 'stroke-width':2 }, E.model);
  el('text', { x:100, y:27, fill:C.dim, 'font-size':20, class:'mono', 'text-anchor':'middle' }, E.model).textContent = 'Llama 3 70B';
  // W + kvc (04 끝) — b1 에서 먼 메모리 블록으로 합쳐짐
  E.W = el('g', {}, A1); gsap.set(E.W, { x:110, y:340 });
  el('rect', { x:0, y:0, width:200, height:420, rx:16, fill:'url(#hatch)', stroke:C.steel, 'stroke-width':3 }, E.W);
  E.kvc = el('g', {}, A1); gsap.set(E.kvc, { x:980, y:340 });
  for (let k = 0; k < 21; k++) { el('rect', { x:8, y:8 + k * 19.4, width:104, height:8, rx:2, fill:C.K, opacity:0.85 }, E.kvc);
    el('rect', { x:8, y:17 + k * 19.4, width:104, height:8, rx:2, fill:C.V, opacity:0.85 }, E.kvc); }
  el('rect', { x:0, y:0, width:120, height:420, rx:12, fill:'none', stroke:C.vio, 'stroke-width':3 }, E.kvc);
  // GPU (04: 480,340 400×420, dim 0.6)
  E.gpu = el('g', { opacity:0.6 }, A1); gsap.set(E.gpu, { x:480, y:340 });
  el('rect', { x:0, y:0, width:400, height:420, rx:24, fill:C.card, stroke:C.steel, 'stroke-width':4 }, E.gpu);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) E.cores.push(el('rect', { x:44 + c * 54, y:24 + r * 54,
    width:46, height:46, rx:6, fill:r * 6 + c === 14 ? C.cyan : C.card2, stroke:C.mute, 'stroke-width':2 }, E.gpu));
  el('rect', { x:20, y:350, width:360, height:52, rx:10, fill:C.card2, stroke:C.cyan, 'stroke-width':2.5 }, E.gpu);
  el('text', { x:200, y:460, fill:C.steel, 'font-size':26, class:'mono', 'text-anchor':'middle' }, E.gpu).textContent = 'GPU';
  // 통로 (04 끝: 높이 40) — 하나의 관으로 사용
  E.busW = el('rect', { x:310, y:530, width:170, height:40, rx:6, fill:C.vio, opacity:0.55 }, A0);
  E.busK = el('rect', { x:880, y:530, width:100, height:40, rx:6, fill:C.vio, opacity:0.55 }, A0);
  // 기판
  E.sub = el('rect', { x:160, y:672, width:840, height:24, rx:8, fill:C.card2, stroke:C.line, 'stroke-width':2, opacity:0 }, A0);
  // 먼 메모리 블록 (b1) → 4층으로 갈라져 hbm (b2)
  E.far = el('rect', { x:900, y:560, width:360, height:80, rx:12, fill:C.card2, stroke:C.vio, 'stroke-width':3, opacity:0 }, A1);
  E.hbm = el('g', {}, A1); gsap.set(E.hbm, { x:620, y:300 });
  for (let k = 0; k < 4; k++) E.layers.push(el('rect', { x:0, y:258 - k * 86, width:360, height:74, rx:10,
    fill:C.card2, stroke:C.vio, 'stroke-width':3, opacity:0 }, E.hbm));
  E.pins = el('g', { opacity:0 }, E.hbm);
  for (let k = 0; k < 8; k++) el('rect', { x:24 + k * 42, y:338, width:16, height:20, fill:C.vio, opacity:0.6 }, E.pins);
  E.hL = el('text', { x:180, y:-20, fill:C.vio, 'font-size':34, class:'mono', 'text-anchor':'middle', opacity:0 }, E.hbm);
  E.hL.textContent = 'HBM';
  // 곱절 복제 6개 (hbm 뒤 오른쪽 위)
  for (let k = 0; k < 6; k++) { const g = el('rect', { x:1000 + 36 * (k % 3), y:300 + 130 * Math.floor(k / 3) - 20 * (k % 3),
    width:190, height:110, rx:10, fill:'none', stroke:C.vio, 'stroke-width':2.5, 'stroke-dasharray':'9 7', opacity:0 }, A0);
    E.ghosts.push(g); }
  // 끝 배치용 GPU 미니 + 통로 미니
  E.gm = el('g', { opacity:0 }, A1); gsap.set(E.gm, { x:80, y:90 });
  el('rect', { x:0, y:0, width:120, height:96, rx:12, fill:C.card, stroke:C.steel, 'stroke-width':3 }, E.gm);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) el('rect', { x:16 + c * 23, y:8 + r * 21, width:17, height:16, rx:3,
    fill:C.card2, stroke:C.mute, 'stroke-width':1.5 }, E.gm);
  el('text', { x:60, y:126, fill:C.steel, 'font-size':22, class:'mono', 'text-anchor':'middle' }, E.gm).textContent = 'GPU';
  E.bm = el('rect', { x:200, y:130, width:30, height:16, rx:4, fill:C.vio, opacity:0 }, A0);
})();
