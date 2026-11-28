// 01-attention: B (00 GPU·시간 막대 이어받기 + w0 막대 + 회전판) + 레일
(() => {
  const B = $('L-b'), gx = 1360, gy = 110;
  for (let k = 0; k < 9; k++) {
    el('rect', { x:gx+40+k*46, y:gy-18, width:16, height:18, fill:C.line }, B);
    el('rect', { x:gx+40+k*46, y:gy+400, width:16, height:18, fill:C.line }, B);
  }
  el('rect', { x:gx, y:gy, width:460, height:400, rx:26, fill:C.card, stroke:C.steel, 'stroke-width':4 }, B);
  E.cores = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++)
    E.cores.push(el('rect', { x:gx+42+c*48, y:gy+14+r*48, width:40, height:40, rx:6,
      fill:r + c ? C.card2 : C.cyan, stroke:C.mute, 'stroke-width':2 }, B));
  E.coreTxt = el('text', { x:gx+230, y:gy+470, fill:C.dim, 'font-size':34, class:'mono', 'text-anchor':'middle' }, B);
  E.nOn = { v:1 }; E.setCore = () => { E.coreTxt.textContent = Math.round(E.nOn.v) + ' / 64'; }; E.setCore();
  // 시간 막대 (00 끝: 6칸 red, ×6)
  const tx = 1360, ty = 640; E.tcells = [];
  E.tb = el('g', {}, B);
  for (let i = 0; i < 6; i++) {
    el('rect', { x:tx+i*78, y:ty, width:70, height:96, rx:10, fill:'none', stroke:C.line, 'stroke-width':2 }, E.tb);
    E.tcells.push(el('rect', { x:tx+i*78, y:ty, width:70, height:96, rx:10, fill:C.red }, E.tb));
  }
  E.clock = el('circle', { cx:tx-2, cy:ty-44, r:20, fill:'none', stroke:C.dim, 'stroke-width':4 }, B);
  E.tcount = el('text', { x:tx+460, y:ty-30, fill:C.fg, 'font-size':38, class:'mono', 'text-anchor':'end' }, B);
  E.tcount.textContent = '×6';
  E.ghost2 = el('g', { opacity:0.25 }, B);
  el('rect', { x:tx, y:ty+150, width:70, height:96, rx:8, fill:'none', stroke:C.cyan, 'stroke-width':4, 'stroke-dasharray':'10 8' }, E.ghost2);
  el('text', { x:tx+92, y:ty+214, fill:C.cyan, 'font-size':40, class:'mono' }, E.ghost2).textContent = '×1';
  E.qmark = el('text', { x:tx+330, y:ty+250, fill:C.cyan, 'font-size':150, class:'mono', 'text-anchor':'middle', opacity:0.25 }, B);
  E.qmark.textContent = '?';
  // w0 막대 (b6): 칩 w0 축소 + 막대
  E.w0 = el('g', { opacity:0 }, B); gsap.set(E.w0, { x:1360, y:800 });
  const c0 = chip(0, E.w0, { w:120, h:64, fs:22 }); c0.setAttribute('transform', 'translate(0 0)');
  el('rect', { x:140, y:12, width:300, height:40, rx:10, fill:C.card2, stroke:C.line, 'stroke-width':2 }, E.w0);
  E.w0bar = el('rect', { x:140, y:12, width:27, height:40, rx:10, fill:WC[0] }, E.w0);
  E.w0ok = el('text', { x:470, y:46, fill:C.green, 'font-size':44, class:'mono', 'text-anchor':'middle', opacity:0 }, E.w0);
  E.w0ok.textContent = '✓';
  // 회전판 (b8): 중심 1590,845 (w0 그룹과 교대로 보임)
  E.dial = el('g', { opacity:0 }, B); gsap.set(E.dial, { x:1590, y:845 });
  el('circle', { cx:0, cy:0, r:85, fill:C.card, stroke:C.line, 'stroke-width':3 }, E.dial);
  E.hands = [...Array(6)].map((_, i) => { const h = el('line', { x1:0, y1:0, x2:78 - i * 4, y2:0, stroke:WC[i],
    'stroke-width':5, 'stroke-linecap':'round' }, E.dial); return h; });
  el('circle', { cx:0, cy:0, r:7, fill:C.fg }, E.dial);
  E.rope = el('text', { x:-150, y:10, fill:C.cyan, 'font-size':28, class:'mono', 'text-anchor':'end' }, E.dial);
  E.rope.textContent = 'RoPE';
  E.R = rail(2017);
})();
