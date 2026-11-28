// 03-kv-cache: B (02 끝 GPU·가림격자 → 작업량 막대), 모델칩, 기둥·사용자, 레일, M
(() => {
  const A0 = $('L-a0'), A1 = $('L-a1'), B = $('L-b');
  // 02 끝 B 재현
  E.gpu = el('g', { opacity:0.35 }, B); const gx = 1360, gy = 110;
  el('rect', { x:gx, y:gy, width:460, height:400, rx:26, fill:C.card, stroke:C.steel, 'stroke-width':4 }, E.gpu);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) el('rect', { x:gx+42+c*48, y:gy+14+r*48,
    width:40, height:40, rx:6, fill:C.cyan, stroke:C.mute, 'stroke-width':2 }, E.gpu);
  el('text', { x:gx+230, y:gy+470, fill:C.cyan, 'font-size':34, class:'mono', 'text-anchor':'middle' }, E.gpu).textContent = '64 / 64';
  E.mg = el('g', {}, B); gsap.set(E.mg, { x:1410, y:612, scale:0.76 });
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) el('rect', { x:c*68, y:r*68, width:62, height:62, rx:6,
    fill:c > r ? 'url(#hatch)' : WC[c], opacity:c > r ? 1 : 0.6 }, E.mg);
  // 작업량 막대: 스텝 i 에 다시 계산한 수 (i+1) — 칸 64px
  E.workG = el('g', { opacity:0 }, B);
  el('line', { x1:1360, y1:624, x2:1830, y2:624, stroke:C.line, 'stroke-width':3 }, E.workG);
  for (let i = 0; i < 6; i++) { const g = el('g', {}, E.workG);
    for (let k = 0; k <= i; k++) el('rect', { x:1372 + i * 76, y:560 - k * 72, width:62, height:62, rx:8,
      fill:k === i ? WC[i] : C.red, opacity:k === i ? 0.9 : 0.75 }, g);
    E.work.push(g); }
  E.workN = el('text', { x:1830, y:120, fill:C.red, 'font-size':38, class:'mono', 'text-anchor':'end', opacity:0 }, E.workG);
  E.workN.textContent = '∑ 21';
  E.workN2 = el('text', { x:1830, y:120, fill:C.green, 'font-size':38, class:'mono', 'text-anchor':'end', opacity:0 }, E.workG);
  E.workN2.textContent = '∑ 6';
  // 모델칩 + 320 KiB
  E.model = el('g', { opacity:0 }, A1); gsap.set(E.model, { x:1060, y:250 });
  el('rect', { x:0, y:0, width:200, height:40, rx:10, fill:C.card, stroke:C.line, 'stroke-width':2 }, E.model);
  el('text', { x:100, y:27, fill:C.dim, 'font-size':20, class:'mono', 'text-anchor':'middle' }, E.model).textContent = 'Llama 3 70B';
  E.per = el('text', { x:1060, y:340, fill:C.vio, 'font-size':48, class:'mono', opacity:0 }, A1); E.per.textContent = '320 KiB';
  E.perU = el('rect', { x:1062, y:362, width:28, height:6, rx:3, fill:C.fg, opacity:0 }, A1);
  // KV 기둥 4개 + 사용자
  for (let u = 0; u < 4; u++) { const g = el('g', { opacity:0 }, A0); gsap.set(g, { x:200 + 300 * u, y:250 });
    for (let k = 0; k < 30; k++) el('rect', { x:8, y:8 + k * 19.5, width:104, height:8, rx:2, fill:C.K, opacity:0.85 }, g),
      el('rect', { x:8, y:17 + k * 19.5, width:104, height:8, rx:2, fill:C.V, opacity:0.85 }, g);
    g._bd = el('rect', { x:0, y:0, width:120, height:600, rx:12, fill:'none', stroke:C.vio, 'stroke-width':3 }, g);
    E.cols.push(g);
    const us = el('g', { opacity:0 }, A0); gsap.set(us, { x:260 + 300 * u, y:150 });
    el('circle', { cx:0, cy:12, r:13, fill:C.fg }, us);
    el('path', { d:'M-24 56 Q-24 30 0 30 Q24 30 24 56 Z', fill:C.fg }, us); E.users.push(us); }
  E.colCur = el('rect', { x:204, y:254, width:112, height:22, rx:4, fill:'none', stroke:C.cyan, 'stroke-width':3, opacity:0 }, $('L-top'));
  E.nL = el('text', { x:1380, y:350, fill:C.fg, 'font-size':34, class:'mono', opacity:0 }, A1);
  E.nL.textContent = '× 128K';
  E.sz = el('text', { x:1380, y:450, fill:C.vio, 'font-size':72, class:'mono', opacity:0 }, A1);
  E.szV = { v:0 }; E.setSz = () => { E.sz.textContent = Math.round(E.szV.v) + ' GiB'; }; E.setSz();
  E.R = rail(2018);
  E.M = meter(0); gsap.set(E.M.g, { opacity:0 });
})();
