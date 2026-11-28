// 09-quant-moe: 타임라인 b7~b8 · finish
// b7 31.4 — 격자 전체 red 점선 + 흔들림, M 가중치 몫 steel 빗금 강조, ↻ 남김
T('b7', 31.4);
E.mw = el('rect', { x:M.x0, y:M.y0, width:M.W * 0.30, height:M.H, rx:12, fill:'url(#hatch)', stroke:C.steel, 'stroke-width':3, opacity:0 }, M.extra);
const EXG = [...E.ex, ...E.dot];
tl.to(E.box, { opacity:1, duration:0.3 }, 31.4)
  .to(EXG, { x:'+=8', duration:0.05, yoyo:true, repeat:5, ease:'none' }, 31.7)
  .to(E.box, { x:'+=8', duration:0.05, yoyo:true, repeat:5, ease:'none' }, 31.7)
  .to(E.mw, { opacity:1, duration:0.6 }, 32.2)
  .to(E.mw, { opacity:0.5, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 32.9)
  .to(E.ex.map(g => g._r), { attr:{ 'stroke-width':7 }, duration:0.2, yoyo:true, repeat:1, ease:'sine.inOut' }, 33.5)
  .to(E.loop, { opacity:1, duration:0.4 }, 34.0)
  .to(E.box, { opacity:0.5, duration:0.4, yoyo:true, repeat:2, ease:'sine.inOut' }, 34.4);
// b8 36.3 — 격자 → steel 덩어리 → teacher 자리(1040,180 180×260), 출력 줄 + 커서 (한 토큰씩)
T('b8', 36.3);
tl.to([E.box, E.loop, E.rt, E.moe, E.slot, E.kvT, E.row, ...E.path], { opacity:0, duration:0.5 }, 36.3)
  .to(E.hbm, { opacity:0.25, duration:0.6 }, 36.3)
  .to([E.chV3, E.b671, E.b37, E.t671, E.t37, E.nT, ...E.nb, E.bitL, E.cx, E.qb, E.qbF, E.qbL], { opacity:0.2, duration:0.6 }, 36.3)
  .to(E.mw, { opacity:0.35, duration:0.6 }, 36.3)
  .set(E.blob, { opacity:1 }, 36.9)
  .to(E.ex, { opacity:0, duration:0.2 }, 36.9)
  .to(E.ex.map(g => g._on), { opacity:0, duration:0.2 }, 36.3);
E.ex.forEach((g, i) => tl.to(g, { x:WX + 290, y:WY + 240, duration:0.6 }, 36.3));
tl.to(E.blob, { attr:{ x:1040, y:180, width:180, height:260, rx:60 }, duration:1.0 }, 37.0);
tl.to(E.cur, { opacity:1, duration:0.2 }, 36.6);
E.out.forEach((c, k) => { const t = 37.0 + k * 1.2;
  tl.to(c, { opacity:1, duration:0.3, ease:'power3.out' }, t).to(E.cur, { x:160 + (k + 1) * 136 - 8, duration:0.3 }, t); });
[39.6, 40.1, 40.6, 41.1].forEach((t, k) => tl.to(E.cur, { opacity:k % 2 ? 1 : 0.15, duration:0.15 }, t));
T('end', 40.3);
finish(tl, 41.8, [[0, 'weights'], [4.9, 'quant'], [10.3, 'x4'], [15.2, 'moe'], [20.6, '37b'], [26.5, 'wait'], [31.4, 'mem'], [36.3, 'onetok']]);
