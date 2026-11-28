// 02-autoregressive: A 생성 장치 (깔때기·커서·↻·KV 쌍·얇은 막대·카운터·틀)
(() => {
  const A0 = $('L-a0'), A1 = $('L-a1'), T = $('L-top');
  for (let i = 0; i < 6; i++) E.fun.push(el('line', { x1:CX(i)+80, y1:224, x2:630, y2:432, stroke:C.line,
    'stroke-width':3, opacity:0 }, A0));
  E.outL = el('line', { x1:890, y1:620, x2:956, y2:620, stroke:C.fg, 'stroke-width':4, 'marker-end':'url(#ah)', opacity:0 }, A0);
  E.loop = el('path', { d:'M1124 560 C1240 520 1240 280 1124 240', fill:'none', stroke:C.dim, 'stroke-width':4,
    'stroke-dasharray':'10 8', 'marker-end':'url(#ah)', opacity:0 }, A0);
  E.cursor = el('rect', { x:-6, y:-6, width:172, height:136, rx:20, fill:'none', stroke:C.cyan, 'stroke-width':4, opacity:0 }, T);
  gsap.set(E.cursor, { x:CX(2), y:96 });
  // KV 쌍 6개 (칩 아래 y=790)
  for (let i = 0; i < 6; i++) { const g = kvPair(A1, CX(i)+66, 790, 28, 60, WC[i]); gsap.set(g, { opacity:0 });
    g._rd = el('rect', { x:-6, y:-6, width:40, height:72, rx:6, fill:'none', stroke:C.red, 'stroke-width':4, opacity:0 }, g);
    E.kv.push(g); }
  // 얇은 막대 99개 (b7)
  E.denseG = el('g', { opacity:0 }, A1);
  for (let k = 0; k < 99; k++) { const x = 160 + k * 11;
    const g = el('g', { opacity:0 }, E.denseG);
    el('rect', { x, y:790, width:8, height:28, rx:2, fill:C.K }, g);
    el('rect', { x, y:822, width:8, height:28, rx:2, fill:C.V }, g);
    g._x = x; E.dense.push(g); }
  E.redw = el('rect', { x:150, y:780, width:0, height:80, rx:8, fill:'none', stroke:C.red, 'stroke-width':4, opacity:0 }, A1);
  E.cnt = el('text', { x:1250, y:910, fill:C.red, 'font-size':34, class:'mono', 'text-anchor':'end', opacity:0 }, A1);
  E.nRe = { v:9 }; E.setCnt = () => { const n = Math.round(E.nRe.v); E.cnt.textContent = `#${n + 1}  ↻${n}`;
    E.dense.forEach((g, k) => g.setAttribute('opacity', k < n ? 1 : 0)); };
  E.setCnt();
  // 보라 KV 틀 (b8)
  E.kvf = el('rect', { x:150, y:770, width:1100, height:110, rx:14, fill:'none', stroke:C.vio, 'stroke-width':3, opacity:0 }, A1);
  E.kvL = el('text', { x:128, y:835, fill:C.vio, 'font-size':24, class:'mono', 'text-anchor':'end', opacity:0 }, A1);
  E.kvL.textContent = 'KV';
  E.cur2 = el('rect', { x:1206, y:784, width:30, height:72, rx:6, fill:'none', stroke:C.cyan, 'stroke-width':4, opacity:0 }, T);
  // B: GPU (01 끝 64코어 cyan) + 회전판 잔상 + 레일
  const B = $('L-b'), gx = 1360, gy = 110; E.gpu = el('g', {}, B);
  for (let k = 0; k < 9; k++) { el('rect', { x:gx+40+k*46, y:gy-18, width:16, height:18, fill:C.line }, E.gpu);
    el('rect', { x:gx+40+k*46, y:gy+400, width:16, height:18, fill:C.line }, E.gpu); }
  el('rect', { x:gx, y:gy, width:460, height:400, rx:26, fill:C.card, stroke:C.steel, 'stroke-width':4 }, E.gpu);
  E.cores = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) E.cores.push(el('rect', { x:gx+42+c*48, y:gy+14+r*48,
    width:40, height:40, rx:6, fill:C.cyan, stroke:C.mute, 'stroke-width':2 }, E.gpu));
  E.coreTxt = el('text', { x:gx+230, y:gy+470, fill:C.cyan, 'font-size':34, class:'mono', 'text-anchor':'middle' }, E.gpu);
  E.coreTxt.textContent = '64 / 64';
  E.dial = el('g', { opacity:0.5 }, B); gsap.set(E.dial, { x:1590, y:845 });
  el('circle', { cx:0, cy:0, r:85, fill:C.card, stroke:C.line, 'stroke-width':3 }, E.dial);
  for (let i = 0; i < 6; i++) el('line', { x1:0, y1:0, x2:78 - i * 4, y2:0, stroke:WC[i], 'stroke-width':5,
    'stroke-linecap':'round', transform:`rotate(${-50 * i})` }, E.dial);
  E.R = rail(2017);
})();
