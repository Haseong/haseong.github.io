// 09-quant-moe: B — 숫자 칸 줄(16→8→4)·×2/×4·정확도 띠·671B/37B·DeepSeek-V3
(() => {
  const B = $('L-b');
  E.bBox = el('rect', { x:1320, y:70, width:540, height:630, rx:20, fill:C.card, stroke:C.line, 'stroke-width':2, opacity:0 }, B);
  E.nb = [];                                         // 비트 칸 16개 (22×40, 간격 27)
  for (let k = 0; k < 16; k++) E.nb.push(el('rect', { x:1410 + k * 27, y:150, width:22, height:40, rx:4, fill:C.steel, opacity:0 }, B));
  E.nT = el('text', { x:1390, y:182, fill:C.fg, 'font-size':34, class:'mono', 'text-anchor':'end', opacity:0 }, B);
  E.bitL = el('text', { x:1410, y:230, fill:C.mute, 'font-size':22, class:'mono', opacity:0 }, B); E.bitL.textContent = 'bit';
  E.cx = el('text', { x:1700, y:300, fill:C.green, 'font-size':60, class:'mono', 'text-anchor':'middle', opacity:0 }, B);
  // 정확도 띠
  E.qbF = el('rect', { x:1360, y:380, width:460, height:36, rx:10, fill:C.card2, stroke:C.line, 'stroke-width':2, opacity:0 }, B);
  E.qb = el('rect', { x:1360, y:380, width:0, height:36, rx:10, fill:C.green, opacity:0 }, B);
  E.qbL = el('text', { x:1360, y:362, fill:C.mute, 'font-size':22, class:'mono', opacity:0 }, B); E.qbL.textContent = 'acc';
  // 671B / 37B 막대
  E.chV3 = el('text', { x:1590, y:480, fill:C.dim, 'font-size':20, 'text-anchor':'middle', opacity:0 }, B); E.chV3.textContent = 'DeepSeek-V3';
  E.b671 = el('rect', { x:1360, y:510, width:0, height:44, rx:8, fill:'url(#hatch)', stroke:C.steel, 'stroke-width':2 }, B);
  E.b37 = el('rect', { x:1360, y:510, width:0, height:44, rx:8, fill:C.white }, B);
  E.t671 = el('text', { x:1820, y:620, fill:C.steel, 'font-size':48, class:'mono', 'text-anchor':'end', opacity:0 }, B); E.t671.textContent = '671B';
  E.t37 = el('text', { x:1360, y:620, fill:C.white, 'font-size':48, class:'mono', opacity:0 }, B); E.t37.textContent = '37B';
})();
