// 02-autoregressive: 타임라인 b5~end + finish
// b5 19.1 — 가림: 각 토큰은 자기보다 앞만 (B 격자 아래삼각)
T('b5', 19.1);
tl.to(E.grid, { x:1410, y:612, scale:0.76, duration:0.6 }, 19.1)
  .to(E.mask, { opacity:1, duration:0.4, stagger:0.02 }, 19.2);
E.g6.forEach(q => { if (q._c <= q._r) tl.to(q, { opacity:q._v, duration:0.3 }, 20.5 + q._r * 0.45); });
tl.to(E.chips.slice(0, 4), { y:84, duration:0.2, yoyo:true, repeat:1, stagger:0.45 }, 20.5)
  .to(E.cursor, { opacity:0.3, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 21.5);
// b6 24.5 — 앞 K·V 를 처음부터 다시 (첫 red)
T('b6', 24.5);
tl.to(E.kv.slice(0, 4), { opacity:1, duration:0.4, stagger:0.06, ease:'power3.out' }, 24.5)
  .from(E.kv.slice(0, 4), { y:740, duration:0.5, stagger:0.06, ease:'power3.out' }, 24.5)
  .to(E.fun.slice(0, 4), { opacity:0.35, duration:0.3 }, 24.5);
step(4, 25.1, true);
tl.to(E.fun[4], { opacity:0.35, duration:0.3 }, 27.3);
step(5, 27.5, true);
// b7 29.9 — 9개, 99개
T('b7', 29.9);
tl.to(E.cursor, { opacity:0, duration:0.3 }, 29.9)
  .to(E.chips, { opacity:0.5, duration:0.4 }, 29.9)
  .to(E.kv, { opacity:0, duration:0.3 }, 29.9)
  .set(E.denseG, { opacity:1 }, 30.1)
  .to(E.cnt, { opacity:1, duration:0.3 }, 30.1)
  .to(E.redw, { opacity:1, attr:{ width:9 * 11 + 10 }, duration:0.4 }, 30.1)
  .to(E.redw, { opacity:0.2, duration:0.3, yoyo:true, repeat:3 }, 30.6)
  .to(E.nRe, { v:99, duration:2.6, ease:'power1.in', onUpdate:E.setCnt }, 32.1)
  .to(E.redw, { attr:{ width:99 * 11 + 10 }, duration:2.6, ease:'power1.in' }, 32.1)
  .to(E.dense, { y:-8, duration:0.15, yoyo:true, repeat:1, stagger:0.012 }, 33.4)
  .to(E.cnt, { scale:1.12, transformOrigin:'100% 50%', duration:0.25, yoyo:true, repeat:1 }, 34.7);
// b8 35.3 — 이 낭비를 없앤 게 KV 캐시
T('b8', 35.3);
tl.to([E.denseG, E.redw, E.cnt], { opacity:0, duration:0.4 }, 35.3)
  .to(E.kv, { opacity:1, duration:0.5, stagger:0.05, ease:'power3.out' }, 35.4)
  .to(E.kv.map(g => g._rd), { opacity:0, duration:0.3 }, 35.4)
  .to(E.chips, { opacity:1, duration:0.4 }, 35.4)
  .to(E.kvf, { opacity:1, duration:0.5 }, 35.9).from(E.kvf, { attr:{ width:0 }, duration:0.8 }, 35.9)
  .to(E.kvL, { opacity:1, duration:0.4 }, 36.3)
  .to(E.kv, { scale:1.12, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:1, stagger:0.08, ease:'back.out(1.7)' }, 36.8)
  .to(E.cur2, { opacity:1, duration:0.3 }, 37.6)
  .to(E.cur2, { opacity:0.25, duration:0.45, yoyo:true, repeat:3, ease:'sine.inOut' }, 37.9)
  .to(E.cur2, { opacity:1, duration:0.45, yoyo:true, repeat:1, ease:'sine.inOut' }, 39.7);
T('end', 39.3);
railTo(tl, E.R, 2018, 0);
finish(tl, 40.8, [[0, 'encdec'], [4.9, 'gpt'], [9.8, 'gen'], [19.1, 'mask'], [24.5, 'recompute'], [35.3, 'kvcache']],
  () => E.setCnt());
