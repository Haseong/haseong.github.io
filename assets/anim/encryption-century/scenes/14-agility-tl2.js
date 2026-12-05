// 14-agility: 타임라인 2 (b6~end) + 재생 제어
// b6 32.5 — 크립토 애자일리티: 칸이 소켓이 되고, 교체 이력이 위 띠에
LA('b6', 32.5);
tlA.to(K.tiles, { opacity:0, y:'-=10', duration:0.4, stagger:0.03, ease:'power2.in' }, 32.5)
  .to(AG.crk, { opacity:0, duration:0.4 }, 32.6)
  .to(K.ghost9, { opacity:0.9, attr:{ 'stroke-dasharray':'none', stroke:C.dim }, duration:0.5 }, 32.8)
  .to(K.slot, { attr:{ 'stroke-dasharray':'none', stroke:C.P }, duration:0.5 }, 32.8)
  .to(AG.pins, { opacity:1, duration:0.4, stagger:0.15 }, 33.2)
  .to(AG.sw, { opacity:1, duration:0.4, stagger:0.2 }, 33.8)
  .to(K.rot9, { rotation:'+=360', svgOrigin:'665 296', duration:1.6, ease:'power2.inOut' }, 34.0);
popA(AG.tAg, 34.6, 0.5);
AG.hist.forEach((g, k) => tlA.fromTo(g, { opacity:0, x:'-=30' }, { opacity:1, x:'+=30', duration:0.4, ease:'power3.out' }, 35.6 + k * 0.5));
tlA.to(AG.pins.map(g => g.children), { opacity:0.95, duration:0.2, yoyo:true, repeat:1, stagger:0.04 }, 37.2)
  .to(AG.lweL, { opacity:1, duration:0.4 }, 37.6);

// b7 39.4 — 격자가 흔들릴 때를 대비해 HQC(전혀 다른 수학)를 예비로
LA('b7', 39.4);
railA(2025, 39.5, 2025, 2025);
tlA.to(K.q9, { opacity:0, scale:0.4, duration:0.4, ease:'power2.in' }, 39.5)
  .to([K.lNext._sh, K.lNext._body], { attr:{ stroke:HQ, 'stroke-dasharray':'none' }, duration:0.5 }, 39.9)
  .to(K.lNext._body, { attr:{ fill:HQ, 'fill-opacity':0.18 }, duration:0.5 }, 39.9)
  .to([K.lNext.children[2], K.lNext.children[3]], { attr:{ fill:HQ }, duration:0.5 }, 39.9)
  .to(K.lNext, { opacity:1, duration:0.5 }, 39.9)
  .fromTo(K.lNext, { y:270 }, { y:330, duration:0.7, ease:'back.out(1.4)', immediateRender:false }, 39.9)
  .to(K.ghost9[1], { attr:{ stroke:HQ }, duration:0.5 }, 40.2)
  .to([AG.hqL, AG.codeL], { opacity:1, duration:0.4, stagger:0.3 }, 40.8);
popA(AG.neq, 42.0, 0.4);
tlA.to([K.lNew._body, K.lNext._body], { attr:{ 'fill-opacity':0.35 }, duration:0.35, yoyo:true, repeat:3, stagger:0.35 }, 43.0)
  .to(AG.pins[2].children, { opacity:0.95, duration:0.2, yoyo:true, repeat:1, stagger:0.05 }, 44.6);

// b8 46.3 — 하이브리드: 두 수학을 겹쳐 걸어, 하나가 무너져도 대화는 지켜진다
LA('b8', 46.3);
tlA.to([K.labX, K.labM, K.plus], { opacity:0, duration:0.3 }, 46.3)
  .to(K.lm, { opacity:0, duration:0.4 }, 46.4)
  .to(K.lNew, { x:690, y:350, scale:1.5, duration:0.8 }, 46.5)
  .to(K.lx, { x:520, y:350, scale:1.5, duration:1.0 }, 46.6)
  .to(AG.lxL, { opacity:1, duration:0.3 }, 47.4);
popA(AG.hp, 47.6, 0.4);
tlA.to(AG.bm, { x:'+=0', y:'-=10', duration:0.25, yoyo:true, repeat:1, stagger:0.04, ease:'sine.inOut' }, 48.3)
  .to([K.lx._sh, K.lx._body], { attr:{ stroke:C.red }, duration:0.3 }, 49.6);
popA(AG.lxX, 49.8, 0.3);
shakeA(K.lx, 50.0, 7);
tlA.to(K.lx, { opacity:0.45, duration:0.4 }, 50.8)
  .to(K.lNew._body, { attr:{ 'fill-opacity':0.45 }, duration:0.3, yoyo:true, repeat:1 }, 50.9);
popA(AG.bok, 51.0, 0.4);

// b9 52.7 — NIST IR 8547: RSA·타원곡선 2030 퇴역 단계, 2035 사용 금지
LA('b9', 52.7);
tlA.to([...AG.bm, AG.bok], { opacity:0, y:'+=20', duration:0.4, stagger:0.02, ease:'power2.in' }, 52.7)
  .to(AG.tlg, { opacity:1, duration:0.5 }, 53.1)
  .fromTo(AG.seg1, { attr:{ x2:AG.yx(2026) } }, { attr:{ x2:AG.yx(2030) }, duration:0.8, immediateRender:false }, 53.1)
  .fromTo(AG.seg2, { attr:{ x2:AG.yx(2030) } }, { attr:{ x2:AG.yx(2035) }, duration:0.8, immediateRender:false }, 53.9)
  .to(AG.old, { opacity:1, duration:0.4, stagger:0.15 }, 53.4)
  .to(K.lx, { x:305, y:330, scale:1.4, duration:0.8 }, 53.6).to(AG.lxX, { attr:{ x:361 }, duration:0.8 }, 53.6)
  .to(K.lOld, { x:165, scale:1.4, duration:0.8 }, 53.6).to(K.lNew, { x:605, y:350, duration:0.8 }, 53.6)
  .to(AG.hp, { opacity:0, duration:0.3 }, 53.6)
  .to([AG.rx, AG.rxT, AG.rxL], { opacity:1, duration:0.5 }, 54.4);
railA(2030, 54.4, 2026, 2030);
tlA.to(AG.old[0], { x:AG.yx(2030) - 80, duration:0.7 }, 55.4).to(AG.old[1], { x:AG.yx(2030) + 100, duration:0.7 }, 55.4)
  .to(AG.old, { opacity:0.45, duration:0.4 }, 56.2)
  .to(AG.gm, { opacity:1, duration:0.4 }, 56.4);
railA(2035, 57.4, 2026, 2035);
tlA.to(AG.old[0], { x:800, duration:0.7 }, 57.6).to(AG.old[1], { x:960, duration:0.7 }, 57.7);
popA(AG.x35, 58.4, 0.3);
tlA.to(AG.old, { opacity:0.2, duration:0.4 }, 58.8).to(AG.gm, { opacity:0.5, duration:0.35, yoyo:true, repeat:3 }, 59.2);

// b10 61.1 — 완벽한 한 방이 아니라 언제든 바꿔 끼울 수 있다는 것: ML-KEM ⇄ HQC 맞바꿨다 되돌림
LA('b10', 61.1);
tlA.to(K.lNew, { x:1000, y:330, scale:2, duration:0.9 }, 61.3).to(K.lNext, { x:605, y:350, scale:1.5, duration:0.9 }, 61.3)
  .to(K.rot9, { rotation:'+=360', svgOrigin:'665 296', duration:1.4 }, 61.3)
  .to(K.slot, { attr:{ stroke:HQ }, duration:0.3 }, 62.0)
  .to(AG.sw[1], { scale:1.3, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 61.6)
  .to(K.lNew, { x:605, y:350, scale:1.5, duration:0.9 }, 63.0).to(K.lNext, { x:1000, y:330, scale:2, duration:0.9 }, 63.0)
  .to(K.rot9, { rotation:'-=360', svgOrigin:'665 296', duration:1.4 }, 63.0)
  .to(K.slot, { attr:{ stroke:C.P }, duration:0.3 }, 63.7)
  .to(AG.pins.map(g => g.children), { opacity:0.95, duration:0.2, yoyo:true, repeat:1, stagger:0.03 }, 64.2)
  .to(AG.tAg, { scale:1.06, transformOrigin:'50% 50%', duration:0.35, yoyo:true, repeat:1 }, 65.2);
LA('end', 67.1);
tlA.to([K.lNew._body, K.lNext._body], { attr:{ 'fill-opacity':0.32 }, duration:0.35, yoyo:true, repeat:1, stagger:0.2 }, 66.2)
  .to(AG.sw, { opacity:0.6, duration:0.35, yoyo:true, repeat:1 }, 67.4);

finishA(tlA, 68.6, [[0, 'perfect'], [5.4, 'otp'], [12.8, 'keyDelivery'], [18.7, 'unproven'], [25.6, 'expectBreak'],
  [32.5, 'agility'], [39.4, 'hqc'], [46.3, 'hybrid'], [52.7, 'deadline'], [61.1, 'swap']]);
