// 00-rnn: 보조 무대 B(GPU·시간 막대)와 연도 레일 R
(() => {
  const B = $('L-b');
  // GPU 칩 1360,110 460×400 + 8×8 코어
  const gx = 1360, gy = 110;
  for (let k = 0; k < 9; k++) {                                   // 핀
    el('rect', { x:gx+40+k*46, y:gy-18, width:16, height:18, fill:C.line }, B);
    el('rect', { x:gx+40+k*46, y:gy+400, width:16, height:18, fill:C.line }, B);
  }
  E.gpu = el('rect', { x:gx, y:gy, width:460, height:400, rx:26, fill:C.card, stroke:C.steel, 'stroke-width':4 }, B);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++)
    E.cores.push(el('rect', { x:gx+42+c*48, y:gy+14+r*48, width:40, height:40, rx:6,
      fill:C.card2, stroke:C.mute, 'stroke-width':2 }, B));
  E.core0 = E.cores[0]; E.core0.setAttribute('fill', C.cyan);
  E.coreTxt = el('text', { x:gx+230, y:gy+470, fill:C.dim, 'font-size':34, class:'mono', 'text-anchor':'middle' }, B);
  E.coreTxt.textContent = '1 / 64';

  // 시간 막대: 6칸(70×56, 간격 8) — 처리 순서대로 채움
  const tx = 1360, ty = 640;
  E.clock = el('g', {}, B);
  el('circle', { cx:tx-2, cy:ty-44, r:20, fill:'none', stroke:C.dim, 'stroke-width':4 }, E.clock);
  E.hand = el('line', { x1:tx-2, y1:ty-44, x2:tx-2, y2:ty-58, stroke:C.dim, 'stroke-width':4, 'stroke-linecap':'round' }, E.clock);
  for (let i = 0; i < 6; i++) {
    el('rect', { x:tx+i*78, y:ty, width:70, height:96, rx:10, fill:'none', stroke:C.line, 'stroke-width':2 }, B);
    const f = el('rect', { x:tx+i*78, y:ty, width:70, height:96, rx:10, fill:C.fg, opacity:0 }, B);
    E.tcells.push(f);
  }
  E.tcount = el('text', { x:tx+460, y:ty-30, fill:C.fg, 'font-size':38, class:'mono', 'text-anchor':'end' }, B);
  E.tcount.textContent = '×0';
  // 한꺼번에(비교): 1칸 점선 + ?
  E.ghost = el('g', { opacity:0 }, B);
  el('rect', { x:tx, y:ty+150, width:70, height:96, rx:8, fill:'none', stroke:C.cyan, 'stroke-width':4,
    'stroke-dasharray':'10 8' }, E.ghost);
  for (let i = 0; i < 6; i++) el('rect', { x:tx+8, y:ty+162+i*12, width:54, height:6, rx:2, fill:C.cyan, opacity:0.7 }, E.ghost);
  el('text', { x:tx+92, y:ty+214, fill:C.cyan, 'font-size':40, class:'mono' }, E.ghost).textContent = '×1';
  E.qmark = el('text', { x:tx+330, y:ty+250, fill:C.cyan, 'font-size':150, class:'mono', 'text-anchor':'middle', opacity:0 }, B);
  E.qmark.textContent = '?';

  // 연도 레일 R: y=1000, 2014~2026
  const R = $('L-rail'), rx0 = 160, rx1 = 1760, yr = 1000;
  E.yx = y => rx0 + (y - 2014) * (rx1 - rx0) / 12;
  el('line', { x1:rx0, y1:yr, x2:rx1, y2:yr, stroke:C.line, 'stroke-width':3 }, R);
  for (let y = 2014; y <= 2026; y++) {
    const big = (y - 2014) % 3 === 0;
    el('line', { x1:E.yx(y), y1:yr-(big?12:7), x2:E.yx(y), y2:yr+(big?12:7), stroke:C.mute, 'stroke-width':2 }, R);
    if (big) el('text', { x:E.yx(y), y:yr+40, fill:C.mute, 'font-size':22, class:'mono', 'text-anchor':'middle' }, R).textContent = y;
  }
  E.ydot = el('circle', { cx:0, cy:yr, r:12, fill:C.cyan, filter:'url(#glow)' }, R);
  gsap.set(E.ydot, { attr:{ cx:E.yx(2014) } });
})();
