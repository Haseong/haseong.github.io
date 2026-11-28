// 08-mla: cache-row(압축 벡터 줄)·ghost-kv·B 저장량 비교·grow-arrow
const LX = k => 170 + k * 44, LY = 820, NG = 20;   // 줄 y820(끝에 -620 들어 y200), ghost 19개           // 압축 벡터 칸 왼쪽 위 (30×56)
(() => {
  const A0 = $('L-a0'), A1 = $('L-a1'), B = $('L-b');
  E.row = el('g', {}, A1);                          // 줄 전체(틀+칸) — b8 에서 축소·들림
  E.rowF = el('rect', { x:150, y:800, width:1100, height:96, rx:14, fill:'none', stroke:C.line, 'stroke-width':3, 'stroke-dasharray':'10 7', opacity:0 }, E.row);
  for (let k = 0; k < 48; k++) { const r = el('rect', { x:LX(k), y:LY, width:30, height:56, rx:6, fill:WC[k % 6], opacity:0 }, E.row); E.lat.push(r); }
  // ghost-kv: 같은 토큰 수만큼 원래 KV 기둥 윤곽 (줄 위)
  for (let k = 0; k < NG; k++) { const g = el('g', { opacity:0 }, A0);
    el('rect', { x:LX(k) - 3, y:440, width:36, height:165, rx:6, fill:'none', stroke:C.K, 'stroke-width':2.5, 'stroke-dasharray':'6 5' }, g);
    el('rect', { x:LX(k) - 3, y:615, width:36, height:165, rx:6, fill:'none', stroke:C.V, 'stroke-width':2.5, 'stroke-dasharray':'6 5' }, g);
    E.gh.push(g); }
  E.grow = el('path', { d:'M0 -24 L40 0 L0 24 Z', fill:C.red, opacity:0 }, A1);
  gsap.set(E.grow, { x:1240, y:848 });
  // B: 저장량 막대 2개 (바닥 y 400)
  E.bBox = el('rect', { x:1320, y:70, width:540, height:630, rx:20, fill:C.card, stroke:C.line, 'stroke-width':2 }, B); B.insertBefore(E.bBox, B.firstChild);
  el('line', { x1:1360, y1:400, x2:1820, y2:400, stroke:C.line, 'stroke-width':3, class:'bb', opacity:0 }, B);
  E.sbB = el('rect', { x:1400, y:400, width:120, height:0, rx:8, fill:C.vio, opacity:0.55 }, B);
  E.sbA = el('rect', { x:1620, y:400, width:120, height:0, rx:8, fill:C.vio }, B);
  E.c93 = el('text', { x:1680, y:200, fill:C.green, 'font-size':60, class:'mono', 'text-anchor':'middle', opacity:0 }, B);
  E.c93.textContent = '−93.3%';
  E.chB = el('text', { x:1460, y:440, fill:C.dim, 'font-size':20, 'text-anchor':'middle', opacity:0 }, B); E.chB.textContent = 'DeepSeek 67B';
  E.chA = el('text', { x:1680, y:440, fill:C.dim, 'font-size':20, 'text-anchor':'middle', opacity:0 }, B); E.chA.textContent = 'DeepSeek-V2';
  E.kvL = el('text', { x:1360, y:120, fill:C.dim, 'font-size':26, class:'mono', opacity:0 }, B); E.kvL.textContent = 'KV';
  // 처리량
  E.thL = el('line', { x1:1360, y1:500, x2:1820, y2:500, stroke:C.line, 'stroke-width':2, opacity:0 }, B);
  E.c576 = el('text', { x:1590, y:620, fill:C.green, 'font-size':72, class:'mono', 'text-anchor':'middle', opacity:0 }, B);
  E.c576.textContent = '×5.76';
  E.tok = el('text', { x:1360, y:560, fill:C.dim, 'font-size':24, class:'mono', opacity:0 }, B); E.tok.textContent = 'tok/s';
})();
