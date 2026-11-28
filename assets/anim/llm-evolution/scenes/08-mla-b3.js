// 08-mla: 07 끝 잔상(제목·칩·64/8·K V·품질 띠·B 막대 3개) — t=0 에 그대로 두고 b1 에서 0.6초 안에 빠짐
E.old = []; E.oldB = [];
(() => {
  const A2 = $('L-a2'), B = $('L-b'), TP = $('L-top'), o = (e, a) => { E.old.push(e); if (a != null) e.setAttribute('opacity', a); return e; };
  const tx = (p, s, a) => { const t = el('text', a, p); t.textContent = s; return t; };
  o(tx(TP, 'GQA', { x:675, y:130, fill:C.fg, 'font-size':40, class:'mono', 'text-anchor':'middle' }));
  const ch = o(el('g', {}, TP));
  el('rect', { x:-90, y:-24, width:180, height:40, rx:10, fill:'none', stroke:C.mute, 'stroke-width':2 }, ch);
  tx(ch, 'Llama 3 70B', { x:0, y:4, fill:C.dim, 'font-size':20, class:'mono', 'text-anchor':'middle' });
  gsap.set(ch, { x:1130, y:120 });
  o(tx(TP, '64', { x:675, y:212, fill:C.cyan, 'font-size':40, class:'mono', 'text-anchor':'middle' }), 0.3);
  const kb = o(el('g', {}, TP));
  el('rect', { x:-100, y:-36, width:200, height:60, rx:12, fill:C.card2, stroke:C.vio, 'stroke-width':3 }, kb);
  tx(kb, '320 KiB', { x:0, y:6, fill:C.vio, 'font-size':32, class:'mono', 'text-anchor':'middle' });
  gsap.set(kb, { x:1590, y:640 });
  o(tx(TP, '8', { x:675, y:720, fill:C.fg, 'font-size':40, class:'mono', 'text-anchor':'middle' }), 0.3);
  const lg = o(el('g', {}, A2), 0.3);
  tx(lg, 'K', { x:80, y:330, fill:C.K, 'font-size':26, class:'mono' }); tx(lg, 'V', { x:80, y:375, fill:C.V, 'font-size':26, class:'mono' });
  o(el('path', { d:'M225 840 L225 800 L925 800 Q1100 800 1125 810 L1125 840 Z', fill:C.green }, A2));
  o(el('line', { x1:225, y1:840, x2:1125, y2:840, stroke:C.line, 'stroke-width':3 }, A2));
  // B: 07 저장량 막대 3개 + 품질 눈금
  const b = (e) => { E.oldB.push(e); return e; };
  b(el('line', { x1:1350, y1:480, x2:1830, y2:480, stroke:C.line, 'stroke-width':3 }, B));
  [[1380, 340], [1540, 42.5], [1700, 85]].forEach(([x, h], k) => {
    b(el('rect', { x, y:480 - h, width:90, height:h, rx:8, fill:C.vio }, B));
    if (k) b(tx(B, ['', 'MQA', 'GQA'][k], { x:x + 45, y:524, fill:C.dim, 'font-size':26, class:'mono', 'text-anchor':'middle' }));
    else for (let j = 0; j < 8; j++) { b(el('circle', { cx:x + 6 + j * 11, cy:500, r:4, fill:C.cyan }, B));
      b(el('rect', { x:x + 3 + j * 11, y:510, width:7, height:18, rx:2, fill:C.K }, B)); }
    b(el('rect', { x, y:580, width:90, height:16, rx:6, fill:k === 1 ? C.red : C.green }, B)); });
})();
