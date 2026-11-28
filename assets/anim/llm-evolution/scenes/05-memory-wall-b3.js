// 05-memory-wall: B — 04 끝(점수표·FA·스텝 막대·TB/s) + 곱셈식 + 가격 막대 + D램 꺾은선, 레일, M
(() => {
  const B = $('L-b');
  const tx = (p, x, y, s, fill, fs, o = {}) => { const t = el('text', Object.assign({ x, y, fill, 'font-size':fs, class:'mono' }, o), p);
    t.textContent = s; return t; };
  // 04 끝 잔상
  E.old = el('g', { opacity:0.4 }, B);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) el('rect', { x:1400 + c * 50, y:120 + r * 50, width:44, height:44,
    rx:5, fill:C.green, opacity:0.8 }, E.old);
  el('rect', { x:1490, y:540, width:220, height:40, rx:10, fill:C.card, stroke:C.line, 'stroke-width':2 }, E.old);
  tx(E.old, 1600, 567, 'FlashAttention', C.dim, 20, { 'text-anchor':'middle' });
  E.stepG = el('g', {}, B);
  el('rect', { x:1360, y:600, width:480, height:56, rx:10, fill:'none', stroke:C.line, 'stroke-width':2 }, E.stepG);
  el('rect', { x:1360, y:600, width:40, height:56, rx:10, fill:C.white }, E.stepG);
  E.stR = el('rect', { x:1400, y:600, width:440, height:56, rx:10, fill:C.vio }, E.stepG);
  E.bw = tx(E.stepG, 1840, 700, 'TB/s', C.vio, 30, { 'text-anchor':'end' });
  // 곱셈식: W × KV × 사람 (y 120~260)
  E.f = el('g', { opacity:0 }, B);
  E.fW = el('g', {}, E.f); el('rect', { x:1360, y:130, width:90, height:120, rx:10, fill:'url(#hatch)', stroke:C.steel, 'stroke-width':3 }, E.fW);
  E.fK = el('g', {}, E.f);
  for (let k = 0; k < 7; k++) { el('rect', { x:1530, y:134 + k * 16.5, width:52, height:7, rx:2, fill:C.K }, E.fK);
    el('rect', { x:1530, y:142 + k * 16.5, width:52, height:7, rx:2, fill:C.V }, E.fK); }
  el('rect', { x:1524, y:130, width:64, height:120, rx:8, fill:'none', stroke:C.vio, 'stroke-width':2.5 }, E.fK);
  E.fU = el('g', {}, E.f);
  for (let u = 0; u < 3; u++) { el('circle', { cx:1690 + u * 52, cy:168, r:12, fill:C.fg }, E.fU);
    el('path', { d:`M${1668 + u * 52} 230 Q${1668 + u * 52} 192 ${1690 + u * 52} 192 Q${1712 + u * 52} 192 ${1712 + u * 52} 230 Z`, fill:C.fg }, E.fU); }
  tx(E.f, 1487, 205, '×', C.fg, 44, { 'text-anchor':'middle' }); tx(E.f, 1625, 205, '×', C.fg, 44, { 'text-anchor':'middle' });
  // 가격 막대 (바닥 y=640): HBM 2026/2027, 서버 D램 2026/2027
  E.pr = el('g', { opacity:0 }, B);
  el('line', { x1:1350, y1:640, x2:1850, y2:640, stroke:C.line, 'stroke-width':3 }, E.pr);
  const bar = (x, h, f, o) => el('rect', { x, y:640 - h, width:60, height:h, rx:6, fill:f, opacity:o }, E.pr);
  E.h26 = bar(1380, 120, C.vio, 0.85); E.h27 = bar(1460, 0, C.red, 0.9);
  E.s26 = bar(1600, 90, C.dim, 0.5); E.s27 = bar(1680, 0, C.vio, 0.6);
  tx(E.pr, 1450, 680, 'HBM', C.vio, 26, { 'text-anchor':'middle' });
  tx(E.pr, 1670, 680, TX.srv, C.dim, 22, { 'text-anchor':'middle' });
  ['26', '27', '26', '27'].forEach((s, k) => tx(E.pr, [1410, 1490, 1630, 1710][k], 630 - [120, 0, 90, 0][k] - 10, "'" + s, C.mute, 22,
    { 'text-anchor':'middle', class:'mono yl' + k }));
  E.yl = [...E.pr.querySelectorAll('text')].slice(2); gsap.set([E.yl[2], E.yl[3]], { opacity:0 });
  E.px2 = tx(E.pr, 1490, 330, '×2+', C.red, 40, { 'text-anchor':'middle', opacity:0 });
  // 범용 D램 꺾은선 (b9): 오르다 꺾임
  E.dr = el('g', { opacity:0 }, B);
  E.drL = el('path', { d:'M1780 600 L1800 520 L1818 470 L1836 462 L1850 470', fill:'none', stroke:C.dim, 'stroke-width':4,
    'stroke-linecap':'round', 'stroke-dasharray':'260', 'stroke-dashoffset':'260' }, E.dr);
  tx(E.dr, 1815, 440, TX.dram, C.dim, 22, { 'text-anchor':'middle' });
  E.R = rail(2022);
  E.M = meter(0.70);
})();
