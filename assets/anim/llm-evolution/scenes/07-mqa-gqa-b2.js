// 07-mqa-gqa: B 저장량 막대·품질 눈금, A 품질 띠·카운터·라벨
(() => {
  const B = $('L-b'), A2 = $('L-a2'), TP = $('L-top');
  el('rect', { x:1320, y:70, width:540, height:630, rx:20, fill:C.card, stroke:C.line, 'stroke-width':2 }, B);
  el('line', { x1:1350, y1:480, x2:1830, y2:480, stroke:C.line, 'stroke-width':3 }, B);
  E.sbar = [1380, 1540, 1700].map((x, k) => {
    const g = el('g', { opacity:0 }, B);
    const r = el('rect', { x, y:480, width:90, height:0, rx:8, fill:C.vio }, g);
    const t = el('text', { x:x + 45, y:524, fill:C.dim, 'font-size':26, class:'mono', 'text-anchor':'middle' }, g);
    t.textContent = ['', 'MQA', 'GQA'][k];
    if (k === 0) for (let j = 0; j < 8; j++) {            // MHA 대신 미니 그림: 헤드8:기둥8
      el('circle', { cx:x + 6 + j * 11, cy:500, r:4, fill:C.cyan }, g);
      el('rect', { x:x + 3 + j * 11, y:510, width:7, height:18, rx:2, fill:C.K }, g); }
    return { g, r }; });
  E.dial = [1380, 1540, 1700].map(x => el('rect', { x, y:580, width:90, height:16, rx:6, fill:C.green, opacity:0 }, B));
  E.dialF = el('rect', { x:1350, y:620, width:480, height:0, opacity:0 }, B);
  // A 품질 띠 qband (110,860) 1130×40 — 오른쪽 끝 높이 = 품질
  E.qb = el('path', { d:'', fill:C.green, opacity:0 }, A2);
  E.qbBase = el('line', { x1:250, y1:910, x2:1240, y2:910, stroke:C.line, 'stroke-width':3, opacity:0 }, A2);
  E.qv = { h:40 };
  E.cnt = el('text', { x:80, y:916, fill:C.fg, 'font-size':60, class:'mono', opacity:0 }, A2);
  E.ttl = el('text', { x:675, y:104, fill:C.fg, 'font-size':40, class:'mono', 'text-anchor':'middle', opacity:0 }, TP);
  E.chip = el('g', { opacity:0 }, TP);
  el('rect', { x:-90, y:-24, width:180, height:40, rx:10, fill:'none', stroke:C.mute, 'stroke-width':2 }, E.chip);
  el('text', { x:0, y:4, fill:C.dim, 'font-size':20, class:'mono', 'text-anchor':'middle' }, E.chip).textContent = 'Llama 3 70B';
  gsap.set(E.chip, { x:1130, y:96 });
  E.n64 = el('text', { x:675, y:150, fill:C.cyan, 'font-size':40, class:'mono', 'text-anchor':'middle', opacity:0 }, TP);
  E.n64.textContent = '64';
  E.kib = el('g', { opacity:0 }, TP);
  el('rect', { x:-100, y:-36, width:200, height:60, rx:12, fill:C.card2, stroke:C.vio, 'stroke-width':3 }, E.kib);
  el('text', { x:0, y:6, fill:C.vio, 'font-size':32, class:'mono', 'text-anchor':'middle' }, E.kib).textContent = '320 KiB';
  gsap.set(E.kib, { x:1590, y:640 });
  E.leg = el('g', { opacity:0 }, A2);
  el('text', { x:72, y:290, fill:C.K, 'font-size':30, class:'mono' }, E.leg).textContent = 'K';
  el('text', { x:72, y:330, fill:C.V, 'font-size':30, class:'mono' }, E.leg).textContent = 'V';
})();
function drawQ() { const h = E.qv.h;
  E.qb.setAttribute('d', `M250 910 L250 870 L${1240 - 220} 870 Q1212 870 1240 ${910 - h} L1240 910 Z`); }
