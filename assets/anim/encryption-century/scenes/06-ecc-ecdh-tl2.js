// 06-ecc-ecdh: 타임라인 2 (b5~end) + 재생 제어
// b5 25.1 — 같은 강도의 RSA 는 384 B, 열 배가 넘는다
L6('b5', 25.1);
t6.to(V.rc, { opacity:0.8, duration:0.05, stagger:0.006 }, 25.3);
const rv6 = { v:0 };
t6.to(rv6, { v:384, duration:2.3, ease:'none', onUpdate:() => { V.r384.textContent = Math.round(rv6.v) + ' B'; } }, 25.3)
  .to(V.x12, { opacity:1, duration:0.3 }, 27.8)
  .fromTo(V.x12, { scale:0.5 }, { scale:1, transformOrigin:'50% 50%', duration:0.4, ease:'back.out(1.7)', immediateRender:false }, 27.8)
  .to(V.xc, { opacity:0.6, duration:0.3, yoyo:true, repeat:3, stagger:0.01, ease:'sine.inOut' }, 28.4);

// b6 30.5 — 작은 열쇠는 휴대폰·작은 기기에 반갑다
L6('b6', 30.5);
t6.to([...V.curve, ...V.steps.flatMap(s => [s.ln, s.rf, s.pt, s.lb]), V.G, V.Gl, V.nq, V.arA, V.arB], { opacity:0.2, duration:0.4 }, 30.5)
  .to(V.phone, { opacity:1, duration:0.4 }, 30.6)
  .fromTo(V.phone, { y:20 }, { y:0, duration:0.6, ease:'power3.out', immediateRender:false }, 30.6)
  .to(V.xg, { x:960, y:-560, scale:0.55, transformOrigin:'0 0', duration:1.2 }, 31.2)
  .to(V.pk, { scale:0.85, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 32.6)
  .to(V.rc, { opacity:0.35, duration:0.4 }, 32.4)
  .to(V.phone, { y:-8, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 33.4);

// b7 35.4 — 공개키 쪽은 가볍게 정리됐다
L6('b7', 35.4);
t6.to(V.ok, { opacity:1, duration:0.3 }, 35.5)
  .fromTo(V.ok, { scale:0.4 }, { scale:1, transformOrigin:'50% 50%', duration:0.4, ease:'back.out(1.7)', immediateRender:false }, 35.5)
  .to(K.G.P.fill, { opacity:0.6, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 35.8)
  .to(V.ab, { attr:{ r:24 }, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 36.4);

// b8 38.8 — 그 사이 오래된 비밀키 DES 가 무너진다
L6('b8', 38.8);
const REST = [V.panel, V.phone, V.xg, V.ok, V.aG, V.aGl, V.bG, V.bGl, V.ab, V.abl, V.abK, V.c25519, ...V.axis, ...K.pt];
const MARKS = [...V.steps.flatMap(s => [s.ln, s.rf, s.pt, s.lb]), V.G, V.Gl, V.nq, V.arA, V.arB, V.ecc];
t6.to(REST, { opacity:0.15, duration:0.5 }, 38.8)
  .to(V.curve, { opacity:0.25, duration:0.5 }, 38.8)
  .to(V.des, { opacity:1, duration:0.5, ease:'power3.out' }, 39.1)
  .fromTo(V.des, { y:20 }, { y:0, duration:0.6, ease:'power3.out', immediateRender:false }, 39.1)
  .to(V.bars, { opacity:0.9, duration:0.2, yoyo:true, repeat:5, stagger:0.04, ease:'sine.inOut' }, 39.8)
  .to(K.G.S.fill, { attr:{ fill:C.red }, duration:0.4 }, 41.2)
  .to(K.G.g, { x:6, duration:0.06, yoyo:true, repeat:5, ease:'none' }, 41.4);

// b9 43.7 — 02 의 56 비트 경고가 현실이 된다
L6('b9', 43.7);
t6.to([...REST, ...MARKS], { opacity:0, duration:0.5 }, 43.7)
  .to(V.desBox, { attr:{ stroke:C.red }, duration:0.3 }, 43.8)
  .to(V.des56, { scale:1.25, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1, ease:'back.out(1.7)' }, 44.1)
  .to(V.des, { x:5, duration:0.07, yoyo:true, repeat:35, ease:'none' }, 44.2)
  .to(V.bars, { opacity:0.3, duration:0.4, yoyo:true, repeat:5, stagger:0.03, ease:'sine.inOut' }, 44.6)
  .to(K.G.S.fill, { opacity:0.6, duration:0.4, yoyo:true, repeat:5, ease:'sine.inOut' }, 45.0);
L6('end', 47.7);
t6.to(V.desBox, { attr:{ 'stroke-width':6 }, duration:0.35, yoyo:true, repeat:1, ease:'sine.inOut' }, 47.7)
  .to(V.des, { x:3, duration:0.1, yoyo:true, repeat:13, ease:'none' }, 47.8);

finish06(t6, 49.2, [[0, 'curve'], [6.9, 'pointmul'], [12.8, 'ecdh'], [17.2, 'x25519'], [25.1, 'rsa384'],
  [30.5, 'devices'], [35.4, 'settled'], [38.8, 'des'], [43.7, 'warning']]);
