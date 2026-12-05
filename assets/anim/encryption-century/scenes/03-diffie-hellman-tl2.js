// 03-diffie-hellman: 타임라인 2 (b6~b10) + 재생 제어
// b6 27.0 — 받은 것에 자기 비밀을 한 번 더 → 둘 다 2
L3('b6', 27.0);
tl.to(H.f2, { opacity:1, duration:0.4, stagger:0.25 }, 27.0)
  .to(H.cross, { opacity:0.35, duration:0.4 }, 27.4)
  .to([H.sec[0], H.sec[1]], { scale:1.12, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:1, stagger:0.2 }, 27.4);
H.keys.forEach((k, i) => pop(k, 28.3 + i * 0.15, 0.4));
H.two.forEach((t, i) => { pop(t, 28.6 + i * 0.15, 0.4); rollTo(28.6 + i * 0.15, t, 2, 1.4, i ? 8 : 19); });
tl.to(H.same, { opacity:0.9, duration:0.4 }, 30.2)
  .to(H.eq2, { opacity:1, duration:0.3 }, 30.3)
  .to(H.two, { scale:1.35, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3 }, 30.5)
  .to(H.keys.map(k => k.firstChild), { attr:{ 'stroke-width':14 }, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 31.0);

// b7 32.4 — 섞기는 쉽고 되찾기는 어렵다: 이산로그
L3('b7', 32.4);
tl.to([H.f2[1], H.mix[1], H.sec[1], H.keys[1], H.two[1], H.f1[1]], { opacity:0.3, duration:0.4 }, 32.4)
  .to(H.f1[0], { attr:{ fill:C.fg }, duration:0.3 }, 32.5)
  .fromTo(H.fwd, { opacity:0 }, { opacity:1, duration:0.4 }, 32.6);
pop(H.ok, 33.2, 0.4);
drawOn(tl, H.back, 34.0, 0.9, 'power2.out');
tl.set(H.back, { attr:{ 'stroke-dasharray':'0.03 0.02' } }, 34.95)
  .to([H.tryN, H.hard], { opacity:1, duration:0.3 }, 34.6);
{ const o = { v:0 }; tl.to(o, { v:22, duration:2.8, ease:'none', onUpdate:() => { H.tryN.textContent = 'x=' + Math.round(o.v); } }, 34.8); }
tl.to(H.hard, { scale:1.25, transformOrigin:'50% 70%', duration:0.3, yoyo:true, repeat:3 }, 36.0)
  .to(H.back, { attr:{ 'stroke-width':7 }, duration:0.3, yoyo:true, repeat:1 }, 37.0);

// b8 38.3 — 이브는 섞인 것만 본다 → 같은 비밀을 못 만든다
L3('b8', 38.3);
tl.to([H.fwd, H.ok, H.back, H.tryN, H.hard], { opacity:0, duration:0.3 }, 38.3)
  .to([H.f2[1], H.mix[1], H.sec[1], H.keys[1], H.two[1], H.f1[1]], { opacity:1, duration:0.4 }, 38.3)
  .to(H.f1[0], { attr:{ fill:C.dim }, duration:0.3 }, 38.3)
  .to([H.same, H.eq2], { opacity:0.25, duration:0.3 }, 38.4)
  .fromTo(H.eve, { opacity:0, y:30 }, { opacity:1, y:0, duration:0.5, ease:'power3.out' }, 38.6)
  .to(H.stMix, { scale:1.12, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1, stagger:0.15 }, 39.0)
  .to(E.B.E, { x:1596, duration:0.06, yoyo:true, repeat:5, ease:'none' }, 39.8)
  .to(H.eve, { x:6, duration:0.06, yoyo:true, repeat:5, ease:'none' }, 40.0)
  .to(H.mix, { scale:1.1, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 41.0)
  .to(H.stMix, { opacity:0, duration:0.3 }, 42.4).to(E.B.st, { opacity:1, duration:0.2, stagger:0.03 }, 42.5)
  .to(H.pk, { opacity:0, duration:0.3 }, 42.5);

// b9 43.2 — 처음으로, 만난 적 없는 두 사람이 공개된 길에서 비밀을 나눴다
L3('b9', 43.2);
tl.to(H.eve, { opacity:0, y:20, duration:0.4, ease:'power2.in' }, 43.2)
  .to([H.same, H.eq2], { opacity:1, duration:0.4 }, 43.4)
  .to(H.keys.map(k => k.firstChild), { attr:{ 'stroke-width':16 }, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 43.6)
  .to(E.G.P.frame, { attr:{ 'stroke-dasharray':'none', stroke:C.line }, opacity:1, duration:0.6 }, 44.0)
  .to(E.G.P.frame, { attr:{ 'stroke-width':5 }, duration:0.35, yoyo:true, repeat:3 }, 44.6)
  .to(E.R.dot, { attr:{ r:18 }, duration:0.3, yoyo:true, repeat:3 }, 44.4)
  .to(E.B.air, { attr:{ 'stroke-width':7 }, duration:0.35, yoyo:true, repeat:3 }, 45.2)
  .to(H.two, { scale:1.25, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 46.6);

// b10 48.6 — 그런데 지금 상대가 진짜 밥인가? 계약 배치로 정리, 밥 흐림 + 빨강 ?
L3('b10', 48.6);
tl.to([H.f1, H.f2, H.same, H.eq2, H.chipDH, ...H.pubVals, H.eyes], { opacity:0, duration:0.5 }, 48.6)
  .to(H.dn, { opacity:0, duration:0.4 }, 48.6)
  .to(E.B.B, { opacity:0.5, duration:0.5 }, 49.0)
  .to(H.bq, { opacity:1, duration:0.3 }, 49.4)
  .fromTo(H.bq, { scale:0.4 }, { scale:1, transformOrigin:'50% 70%', duration:0.5, ease:'back.out(1.7)' }, 49.4)
  .to(H.mix[1], { x:'+=6', duration:0.06, yoyo:true, repeat:5, ease:'none' }, 50.2)
  .to(H.bq, { scale:1.15, transformOrigin:'50% 70%', duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 51.0)
  .to(H.sec[1]._bd, { attr:{ 'stroke-width':6 }, duration:0.35, yoyo:true, repeat:3 }, 52.4)
  .to(H.panels, { opacity:0, duration:0.6 }, 53.4);

// 끝 배치를 계약 좌표로 정확히: 튀기기 잔여 이동 제거 (svgOrigin 보정값 → 0)
tl.to(H.keys, { x:(i) => [190, 940][i], y:735, duration:0.5 }, 53.2)
  .to([...H.two, H.bq], { x:0, y:0, duration:0.5 }, 53.2)
  .to(H.sec, { x:(i) => [240, 990][i], y:288, duration:0.5 }, 53.2)
  .set(H.sec, { clearProps:'transform' }, 53.95)
  .set(H.sec, { attr:{ transform:(i) => `translate(${[240, 990][i]} 288)` } }, 53.96)
  .set([...H.two, H.bq, ...H.keys], { clearProps:'transform' }, 53.95)
  .set(H.keys, { attr:{ transform:(i) => `translate(${[190, 940][i]} 735)` } }, 53.96);

finish(tl, 54.6, [[0, 'flip'], [4.4, 'twoKeys'], [8.8, 'publicPrivate'], [15.2, 'dh'], [20.1, 'mix'], [27.0, 'sameSecret'],
  [32.4, 'discreteLog'], [38.3, 'eve'], [43.2, 'shared'], [48.6, 'whoIsBob']]);
