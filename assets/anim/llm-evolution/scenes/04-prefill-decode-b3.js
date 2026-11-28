// 04-prefill-decode: 밀도 보강 — 아래 시간 띠(프리필 한 덩어리 vs 디코드 한 칸씩), 오른쪽 읽는 양 기둥
(() => {
  const A0 = $('L-a0'), A1 = $('L-a1');
  // 시간 띠 카드 y800~930
  E.tband = el('rect', { x:100, y:804, width:1170, height:124, rx:16, fill:C.card, stroke:C.line, 'stroke-width':2, opacity:0 }, A0);
  E.tAx = el('line', { x1:130, y1:910, x2:1250, y2:910, stroke:C.mute, 'stroke-width':2, 'marker-end':'url(#ah)', opacity:0 }, A0);
  E.tT = el('text', { x:1240, y:896, fill:C.mute, 'font-size':22, class:'mono', 'text-anchor':'end', opacity:0 }, A0); E.tT.textContent = 't';
  // 프리필 블록: 단어색 5칸이 한 블록 (x130~430)
  E.pBlk = el('g', { opacity:0 }, A1);
  for (let i = 0; i < 5; i++) el('rect', { x:130 + i * 60, y:826, width:56, height:64, rx:6, fill:WC[i], opacity:0.8 }, E.pBlk);
  E.pBd = el('rect', { x:124, y:820, width:306, height:76, rx:10, fill:'none', stroke:C.cyan, 'stroke-width':3 }, E.pBlk);
  // 디코드 스텝 칸 8개 (x470~): 칸 = 1 토큰, 앞쪽 대부분 기다림(어두움) + 끝 조금 계산(밝음)
  E.dSlots = [];
  for (let k = 0; k < 8; k++) { const g = el('g', { opacity:0 }, A1), x = 470 + k * 96;
    el('rect', { x, y:826, width:88, height:64, rx:6, fill:C.card2, stroke:C.vio, 'stroke-width':2 }, g);
    g._w = el('rect', { x:x + 4, y:830, width:0, height:56, rx:4, fill:C.vio, opacity:0.45 }, g);
    g._c = el('rect', { x:x + 76, y:830, width:8, height:56, rx:3, fill:WC[5], opacity:0 }, g);
    E.dSlots.push(g); }
  // 오른쪽 읽는 양 기둥 x1140~1260 (W 몫 hatch + KV 몫 violet)
  E.rdG = el('g', { opacity:0 }, A1);
  el('rect', { x:1140, y:340, width:120, height:420, rx:12, fill:C.card, stroke:C.line, 'stroke-width':2 }, E.rdG);
  E.rdW = el('rect', { x:1150, y:750, width:100, height:0, rx:8, fill:'url(#hatch)', stroke:C.steel, 'stroke-width':2 }, E.rdG);
  E.rdK = el('rect', { x:1150, y:750, width:100, height:0, rx:8, fill:C.vio, opacity:0.8 }, E.rdG);
  const t = el('text', { x:1200, y:790, fill:C.dim, 'font-size':22, class:'mono', 'text-anchor':'middle' }, E.rdG); t.textContent = 'GB';
})();
