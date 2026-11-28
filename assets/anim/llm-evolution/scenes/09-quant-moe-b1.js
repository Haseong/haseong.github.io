// 09-quant-moe: A 기본 — hbm-big 틀·cache-row(08 에서 받음)·cache-slot·w-main·ghost·복제본
const E = { lat:[], rep:[], ex:[], tin:[], path:[], dot:[], out:[] };
const WX = 120, WY = 160, WW = 760, WH = 620;
const EXC = i => [WX + (i % 4) * 196, WY + Math.floor(i / 4) * 160];   // 전문가 칸 왼쪽 위 (172×142)
(() => {
  const A0 = $('L-a0'), A1 = $('L-a1');
  // hbm-big 틀 (보라 테두리 + 아래 핀 + 모서리 HBM)
  E.hbm = el('g', { opacity:0 }, A0);
  E.hbmR = el('rect', { x:90, y:100, width:1170, height:800, rx:20, fill:C.card, stroke:C.vio, 'stroke-width':4,
    'stroke-dasharray':3940, 'stroke-dashoffset':3940 }, E.hbm);
  for (let k = 0; k < 14; k++) el('rect', { x:150 + k * 78, y:902, width:30, height:14, rx:3, fill:C.vio, opacity:0.55 }, E.hbm);
  el('text', { x:1230, y:880, fill:C.vio, 'font-size':28, class:'mono', 'text-anchor':'end' }, E.hbm).textContent = 'HBM';
  // cache-slot (보라 칸) — 08 cache-row 가 들어올 자리
  E.slot = el('rect', { x:920, y:160, width:300, height:160, rx:14, fill:C.vio, opacity:0, stroke:C.vio, 'stroke-width':3 }, A0);
  E.kvT = el('text', { x:1070, y:352, fill:C.vio, 'font-size':26, class:'mono', 'text-anchor':'middle', opacity:0 }, A0);
  E.kvT.textContent = 'KV';
  // 08 handoff out: cache-row (A 상단 y200, 압축 칸 48개 16×56, 간격 22.5)
  E.row = el('g', {}, A1);
  E.rowF = el('rect', { x:150, y:180, width:1100, height:96, rx:14, fill:'none', stroke:C.red, 'stroke-width':3 }, E.row);
  for (let k = 0; k < 48; k++) E.lat.push(el('rect', { x:170 + k * 22.5, y:200, width:16, height:56, rx:6, fill:WC[k % 6] }, E.row));
  E.grow = el('path', { d:'M0 -24 L40 0 L0 24 Z', fill:C.red, opacity:0.4 }, A1);
  gsap.set(E.grow, { x:1250, y:228 });
  // ghost-w (줄어들기 전 윤곽)
  E.ghost = el('rect', { x:WX, y:WY, width:WW, height:WH, rx:14, fill:'none', stroke:C.mute, 'stroke-width':3, 'stroke-dasharray':'12 8', opacity:0 }, A0);
  // w-main (빗금 steel) — 아래에서 차오름
  E.w = el('rect', { x:WX, y:WY + WH, width:WW, height:0, rx:14, fill:'url(#hatch)', stroke:C.steel, 'stroke-width':4 }, A1);
  // 복제본 3개 (1/4 크기, ghost 빈자리 채움)
  for (let k = 1; k < 4; k++) E.rep.push(el('rect', { x:WX, y:WY + k * 155, width:WW, height:155, rx:14,
    fill:'url(#hatch)', stroke:C.steel, 'stroke-width':3, opacity:0 }, A1));
  E.moe = el('text', { x:1070, y:440, fill:C.fg, 'font-size':34, class:'mono', 'text-anchor':'middle', opacity:0 }, A1);
  E.moe.textContent = 'MoE';
})();
