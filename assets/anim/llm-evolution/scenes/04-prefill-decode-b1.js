// 04-prefill-decode: A — 03 끝 기둥·사용자 + 칩 줄·W·GPU·KV·통로
const CX = i => 115 + 196 * i;
const E = { chips:[], drops:[], cols:[], users:[], cores:[] };
const TXT = LANG === 'en' ? { pre:'Prefill', dec:'Decode' } : { pre:'프리필', dec:'디코드' };
(() => {
  const A0 = $('L-a0'), A1 = $('L-a1'), A2 = $('L-a2');
  // 03 끝: 기둥 4개 + 사용자
  const stripes = (g, w, h, n) => { for (let k = 0; k < n; k++) {
    el('rect', { x:8, y:8 + k * (h - 16) / n, width:w - 16, height:(h - 16) / n * 0.42, rx:2, fill:C.K, opacity:0.85 }, g);
    el('rect', { x:8, y:8 + k * (h - 16) / n + (h - 16) / n * 0.47, width:w - 16, height:(h - 16) / n * 0.42, rx:2, fill:C.V, opacity:0.85 }, g); } };
  for (let u = 0; u < 4; u++) { const g = el('g', {}, A0); gsap.set(g, { x:200 + 300 * u, y:250 });
    g._s = el('g', {}, g); stripes(g._s, 120, 600, 30);
    g._bd = el('rect', { x:0, y:0, width:120, height:600, rx:12, fill:'none', stroke:C.vio, 'stroke-width':3 }, g);
    E.cols.push(g);
    const us = el('g', {}, A0); gsap.set(us, { x:260 + 300 * u, y:150 });
    el('circle', { cx:0, cy:12, r:13, fill:C.fg }, us); el('path', { d:'M-24 56 Q-24 30 0 30 Q24 30 24 56 Z', fill:C.fg }, us);
    E.users.push(us); }
  // 새 KV 기둥 kvc 980,340 120×420 (기둥0 이 변형되어 이 자리로)
  E.kvc = el('g', { opacity:0 }, A1); gsap.set(E.kvc, { x:980, y:340 });
  E.kvS = el('g', {}, E.kvc); stripes(E.kvS, 120, 420, 21);
  el('rect', { x:0, y:0, width:120, height:420, rx:12, fill:'none', stroke:C.vio, 'stroke-width':3 }, E.kvc);
  el('text', { x:60, y:460, fill:C.vio, 'font-size':26, class:'mono', 'text-anchor':'middle' }, E.kvc).textContent = 'KV';
  // 칩 줄
  E.slot5 = el('rect', { x:CX(5), y:96, width:160, height:124, rx:16, fill:'none', stroke:C.mute, 'stroke-width':3,
    'stroke-dasharray':'10 8', opacity:0 }, A0);
  for (let i = 0; i < 6; i++) { const g = chip(i, A2, { stroke:WC[i] }); gsap.set(g, { x:CX(i), y:96, opacity:0 }); E.chips.push(g);
    const d = el('text', { x:0, y:0, fill:WC[i], 'font-size':28, 'font-weight':700, 'text-anchor':'middle', opacity:0 }, $('L-top'));
    d.textContent = WORDS[i]; gsap.set(d, { x:CX(i) + 80, y:170 }); E.drops.push(d); }
  // W 가중치
  E.W = el('g', { opacity:0 }, A1); gsap.set(E.W, { x:110, y:340 });
  el('rect', { x:0, y:0, width:200, height:420, rx:16, fill:'url(#hatch)', stroke:C.steel, 'stroke-width':3 }, E.W);
  el('text', { x:100, y:460, fill:C.steel, 'font-size':30, class:'mono', 'text-anchor':'middle' }, E.W).textContent = 'W';
  // GPU 480,340 400×420, 6×6 코어 + SRAM
  E.gpu = el('g', { opacity:0 }, A1); gsap.set(E.gpu, { x:480, y:340 });
  el('rect', { x:0, y:0, width:400, height:420, rx:24, fill:C.card, stroke:C.steel, 'stroke-width':4 }, E.gpu);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) E.cores.push(el('rect', { x:44 + c * 54, y:24 + r * 54,
    width:46, height:46, rx:6, fill:C.card2, stroke:C.mute, 'stroke-width':2 }, E.gpu));
  E.sram = el('rect', { x:20, y:350, width:360, height:52, rx:10, fill:C.card2, stroke:C.cyan, 'stroke-width':2.5 }, E.gpu);
  el('text', { x:200, y:385, fill:C.cyan, 'font-size':24, class:'mono', 'text-anchor':'middle' }, E.gpu).textContent = 'SRAM';
  el('text', { x:200, y:460, fill:C.steel, 'font-size':26, class:'mono', 'text-anchor':'middle' }, E.gpu).textContent = 'GPU';
  // 통로 (높이 12 → b9 40), 흐름 막대(통로 안 이동)
  E.busW = el('rect', { x:310, y:544, width:170, height:12, rx:6, fill:C.vio, opacity:0 }, A0);
  E.busK = el('rect', { x:880, y:544, width:100, height:12, rx:6, fill:C.vio, opacity:0 }, A0);
  E.flW = el('rect', { x:310, y:540, width:40, height:20, rx:6, fill:C.white, opacity:0 }, A0);
  E.flK = el('rect', { x:940, y:540, width:40, height:20, rx:6, fill:C.white, opacity:0 }, A0);
  E.scW = el('rect', { x:114, y:344, width:192, height:18, rx:4, fill:C.white, opacity:0 }, A1);
  E.scK = el('rect', { x:984, y:344, width:112, height:18, rx:4, fill:C.white, opacity:0 }, A1);
  // 단계 라벨
  E.pre = el('text', { x:600, y:312, fill:C.cyan, 'font-size':34, 'font-weight':700, 'text-anchor':'middle', opacity:0 }, A1);
  E.pre.textContent = TXT.pre;
  E.dec = el('text', { x:760, y:312, fill:C.vio, 'font-size':34, 'font-weight':700, 'text-anchor':'middle', opacity:0 }, A1);
  E.dec.textContent = TXT.dec;
  E.cur = el('rect', { x:CX(5) - 6, y:90, width:172, height:136, rx:20, fill:'none', stroke:C.cyan, 'stroke-width':4, opacity:0 }, $('L-top'));
})();
