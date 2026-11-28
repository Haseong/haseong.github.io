// 05-memory-wall: 타임라인 b6~end + finish
// b6 25.5 — 요청량이 공급의 2배+ [출처13], M 0.82→0.95
T('b6', 25.5);
tl.to(E.sd, { opacity:1, duration:0.4, ease:'power3.out' }, 25.5)
  .to(E.sup, { attr:{ width:400 }, duration:0.6 }, 25.6)
  .to(E.dem, { attr:{ width:880 }, duration:1.6, ease:'power2.out' }, 26.3)
  .to(E.x2, { opacity:1, duration:0.3 }, 27.8)
  .from(E.x2, { scale:0.4, transformOrigin:'100% 50%', duration:0.4, ease:'back.out(1.7)' }, 27.8)
  .to(E.dem, { opacity:0.55, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 28.4);
meterTo(tl, E.M, 0.95, 26.3, 1.8);
// b7 30.4 — HBM 평균 가격 2배+ [출처14]
T('b7', 30.4);
tl.to(E.f, { opacity:0, duration:0.4 }, 30.4)
  .to(E.pr, { opacity:1, duration:0.5, ease:'power3.out' }, 30.5)
  .from(E.h26, { attr:{ height:0, y:640 }, duration:0.5 }, 30.6)
  .to(E.h27, { attr:{ height:270, y:370 }, duration:1.2, ease:'power2.out' }, 31.2)
  .to(E.yl[1], { attr:{ y:360 }, duration:1.2, ease:'power2.out' }, 31.2)
  .to(E.px2, { opacity:1, duration:0.3 }, 32.4)
  .from(E.px2, { scale:0.4, transformOrigin:'50% 100%', duration:0.4, ease:'back.out(1.7)' }, 32.4)
  .to(E.h27, { attr:{ stroke:C.red, 'stroke-width':3 }, duration:0.3, yoyo:true, repeat:3 }, 33.2);
// b8 35.8 — 서버 D램도, 2028 생산분까지 예약 [출처15]
T('b8', 35.8);
tl.from(E.s26, { attr:{ height:0, y:640 }, duration:0.5 }, 35.8).to([E.yl[2], E.yl[3]], { opacity:1, duration:0.4 }, 35.9)
  .to(E.s27, { attr:{ height:190, y:450 }, duration:1.0, ease:'power2.out' }, 36.2)
  .to(E.yl[3], { attr:{ y:440 }, duration:1.0, ease:'power2.out' }, 36.2)
  .to(E.c28, { opacity:1, duration:0.4 }, 37.0)
  .to(E.yr[1], { attr:{ fill:C.red }, duration:0.3 }, 37.0)
  .to(E.lock[1], { opacity:1, duration:0.3 }, 37.6)
  .from(E.lock[1], { scale:0.3, duration:0.4, ease:'back.out(1.7)' }, 37.6)
  .to(E.cell[1], { attr:{ stroke:C.red }, duration:0.3 }, 37.6)
  .to(E.lock[2], { opacity:1, duration:0.3 }, 38.6)
  .from(E.lock[2], { scale:0.3, duration:0.4, ease:'back.out(1.7)' }, 38.6)
  .to(E.cell[2], { attr:{ stroke:C.red }, duration:0.3 }, 38.6)
  .to(E.c28, { attr:{ 'stroke-dashoffset':-40 }, duration:2.0, ease:'none' }, 39.0);
// b9 41.7 — 범용 D램은 꺾임, 가장 심한 곳은 HBM [출처16]
T('b9', 41.7);
tl.to(E.dr, { opacity:1, duration:0.3 }, 41.7)
  .to(E.drL, { attr:{ 'stroke-dashoffset':0 }, duration:1.4, ease:'none' }, 41.8)
  .to([E.s26, E.s27], { opacity:0.3, duration:0.5 }, 42.6)
  .to(E.h27, { scale:1.05, transformOrigin:'50% 100%', duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 43.2)
  .to(E.hbm, { scale:140 / 360 * 1.1, duration:0.3, yoyo:true, repeat:1 }, 44.4);
// b10 46.6 — 목표: 같은 메모리로 더 많이 (모두 hbm 미니로 빨려 들어감)
T('b10', 46.6);
meterGhost(tl, E.M, 0.95, 46.6);
tl.to(E.hbm, { scale:140 / 360 * 1.15, duration:0.3, yoyo:true, repeat:3, ease:'back.out(1.7)' }, 46.7)
  .to([E.tab, E.sd], { scale:0.08, x:280, y:130, opacity:0, transformOrigin:'0 0', duration:0.7, ease:'power2.in', stagger:0.1 }, 50.4)
  .to(E.pr, { opacity:0, duration:0.6 }, 50.6)
  .to(E.dr, { opacity:0, duration:0.6 }, 50.6)
  .to(E.layers, { attr:{ stroke:C.white }, duration:0.2, yoyo:true, repeat:1, stagger:0.06 }, 51.0);
T('end', 51.1);
tl.to(E.layers, { opacity:0.75, duration:0.3, yoyo:true, repeat:1, stagger:0.1, ease:'sine.inOut' }, 51.1);
finish(tl, 52.6, [[0, 'bus'], [4.9, 'hbm'], [10.3, 'multiply'], [19.6, 'sold-out'], [25.5, 'demand'], [30.4, 'price'], [41.7, 'dram'], [46.6, 'goal']],
  () => E.M.setTxt(parseFloat(E.M.fill.getAttribute('width')) / E.M.W));
