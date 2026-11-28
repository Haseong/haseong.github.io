// 06-serving: 타임라인 b8 동작 · b9 · finish
// b8 계속: 좌(프리필) 여러 블록 동시 번쩍, 우(디코드) 커서 한 칸씩, 통로로 한 묶음 이동
const LB = LEFT.filter(g => E.oth.includes(g)).slice(0, 8);
tl.to(LB.map(g => g._bd), { attr:{ 'stroke-width':6 }, duration:0.25, yoyo:true, repeat:5, ease:'sine.inOut' }, 37.4)
  .to(E.gpu0, { opacity:0.6, duration:0.25, yoyo:true, repeat:5, ease:'sine.inOut' }, 37.4);
E.dcur = el('rect', { x:0, y:0, width:8, height:72, rx:3, fill:C.cyan, opacity:0 }, $('L-a2'));
const DC = [5, 6, 7, 5, 6].map((c, k) => CELL(c, 5 - (k > 2 ? 1 : 0)));
tl.set(E.dcur, { x:DC[0][0] + 36, y:DC[0][1] - 2, opacity:1 }, 37.4);
DC.slice(1).forEach(([x, y], k) => tl.to(E.dcur, { x:x + 36, y:y - 2, duration:0.3 }, 38.0 + k * 0.7));
const MV = E.ublk[2][1];
tl.to(MV, { x:700, y:440, duration:0.4, ease:'power2.in' }, 38.6)
  .to(MV, { x:760, y:440, duration:0.4, ease:'power2.out' }, 39.0)
  .to(E.bus, { attr:{ fill:C.vio }, duration:0.3, yoyo:true, repeat:1 }, 38.7);
// b9 41.7 — user-1 의 캐시: 강조 → 빨강 → 긴 kv- 기둥으로 A 중앙(675,500)
T('b9', 41.7);
const U1 = E.ublk[0], REST = ALL.filter(g => !U1.includes(g));
tl.to(E.dcur, { opacity:0, duration:0.3 }, 41.7)
  .to(REST, { opacity:0.15, duration:0.4 }, 41.7)
  .to([E.users[0], ...U1], { opacity:1, duration:0.4 }, 41.7)
  .to([E.mapR, E.mapR2, E.bus, E.lP, E.lD, E.gpu0, E.gpuD, ...PRE.slice(1)], { opacity:0.25, duration:0.4 }, 41.7)
  .to(U1.map(b => b._bd), { attr:{ stroke:C.red, 'stroke-width':4 }, duration:0.3 }, 42.5)
  .to(U1, { x:'+=6', duration:0.05, yoyo:true, repeat:5, ease:'none' }, 42.6);
U1.forEach((b, k) => tl.to(b, { x:709, y:248 + k * 126, rotation:90, scale:0.85, duration:1.0 }, 44.0));
tl.to(REST, { opacity:0.06, duration:0.6 }, 44.0)
  .set(E.fr, { attr:{ x:631, y:236, width:88, height:528 } }, 44.0)
  .to(E.fr, { opacity:1, duration:0.4 }, 45.0)
  .to(E.fr, { opacity:0.5, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 45.6);
T('end', 46.7);
finish(tl, 48.2, [[0, 'waste'], [14.7, 'paged'], [25.5, 'batch'], [30.9, 'prefix'], [36.3, 'pd'], [41.7, 'kvsize']]);
