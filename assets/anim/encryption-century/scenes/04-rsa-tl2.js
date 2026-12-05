// 04-rsa: 타임라인 2 (b5~end) + 재생 제어
// b5 23.6 — 전자서명: 밥이 진짜인지 확인된다
L('b5', 23.6);
tl.to(K.pk2, { opacity:0, duration:0.3 }, 23.6)
  .to(K.qm, { opacity:0, scale:0.5, transformOrigin:'50% 70%', duration:0.4, ease:'power2.in' }, 23.8)
  .to(K.okB, { opacity:1, duration:0.3 }, 24.2)
  .fromTo(K.okB, { scale:0.4 }, { scale:1, transformOrigin:'50% 70%', duration:0.5, ease:'back.out(1.7)' }, 24.2)
  .to(B4.B, { opacity:1, duration:0.5 }, 24.2)
  .to(B4.B, { scale:1.12, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3 }, 24.8)
  .to(K.sig.all, { y:'-=8', duration:0.3, yoyo:true, repeat:3, stagger:0.05, ease:'sine.inOut' }, 25.4)
  .to(K.seal, { attr:{ 'stroke-width':7 }, duration:0.3, yoyo:true, repeat:5, ease:'sine.inOut' }, 26.0)
  .to(K.okB, { scale:1.1, transformOrigin:'50% 70%', duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 27.0);

// b6 29.0 — RSA-2048 = 112비트
L('b6', 29.0);
tl.to([...K.enc.all, ...K.pt, K.a65], { opacity:0.3, duration:0.4 }, 29.0)
  .to(K.ruler, { opacity:1, duration:0.4 }, 29.1)
  .to(K.rFill, { attr:{ width:BX(2048) - 90 }, duration:1.6 }, 29.4);
const rb = { v:0 };
tl.to(rb, { v:2048, duration:1.6, onUpdate:() => { K.rTxt.textContent = Math.round(rb.v) || ''; } }, 29.4);
gaugeTo(tl, K.G, 'P', 112, 30.6, 1.4);
tl.to(K.G.P.fill, { opacity:0.6, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 32.0)
  .to(K.n._bd, { attr:{ 'stroke-width':6 }, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 32.2);

// b7 34.4 — 열쇠가 길어져야 했다: 2020 년 829 비트가 쪼개짐
L('b7', 34.4);
railSpan(tl, K.R, 1977, 2020, 34.4, 1.6);
tl.to(K.r829, { opacity:1, duration:0.3 }, 35.2).to(K.r829, { attr:{ width:BX(829) - 90 }, duration:1.6 }, 35.2)
  .to(K.rTxt, { attr:{ x:BX(2048) + 20 }, duration:0.6 }, 35.2)
  .to([K.t829, K.t2020], { opacity:1, duration:0.4, stagger:0.3 }, 36.8)
  .to(K.r829, { x:6, duration:0.06, yoyo:true, repeat:5, ease:'none' }, 37.4)
  .to([K.p, K.q], { opacity:0.4, duration:0.4 }, 38.0)
  .to([K.p._bd, K.q._bd], { attr:{ stroke:C.red }, duration:0.3 }, 38.0)
  .to(K.tCore, { opacity:1, duration:0.4 }, 38.6)
  .fromTo(K.tCore, { scale:0.6 }, { scale:1, transformOrigin:'50% 50%', duration:0.5, ease:'back.out(1.7)' }, 38.6)
  .to(K.R.dot, { attr:{ r:18 }, duration:0.3, yoyo:true, repeat:3 }, 39.4)
  .to(K.r829, { opacity:0.6, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 40.4)
  .to([K.p._bd, K.q._bd], { attr:{ stroke:C.line }, duration:0.4 }, 42.4);

// b8 43.3 — 열쇠는 커지고, 긴 문서 전체 서명은 무겁다
L('b8', 43.3);
tl.to([...K.pt, K.p, K.q, K.n, K.e, K.d, K.x, ...K.br, ...K.ed, K.nl, K.rsa, K.a65], { opacity:0.35, duration:0.5 }, 43.3)
  .to([...K.enc.all.slice(1), ...K.enc.f], { opacity:0.25, duration:0.5 }, 43.3).to(K.enc.c[0], { opacity:0, duration:0.4 }, 43.3)
  .to(K.sig.ic[0], { opacity:0, duration:0.3 }, 44.1)
  .to([K.tCore, K.t2020], { opacity:0.4, duration:0.4 }, 43.3)
  .to(K.rExt, { opacity:1, duration:0.3 }, 43.5).to(K.rExt, { attr:{ width:BX(3072) - BX(2048) }, duration:1.2 }, 43.5)
  .to([K.sig.c[0], K.sig.f[0]], { opacity:0, duration:0.3 }, 43.6)
  .to(K.doc, { opacity:1, duration:0.4 }, 43.7)
  .fromTo(K.doc, { y:20 }, { y:0, duration:0.6, ease:'power3.out' }, 43.7)
  .to(K.sig.ar[0], { opacity:0, duration:0.2 }, 44.1)
  .to(K.heavy, { opacity:1, duration:0.3 }, 44.3)
  .to([K.heavy, K.doc], { x:6, duration:0.06, yoyo:true, repeat:5, ease:'none' }, 44.8)
  .to(K.sig.ok, { opacity:0, duration:0.3 }, 44.8)
  .to(K.seal, { attr:{ stroke:C.red }, duration:0.3 }, 44.9);
L('end', 47.8);
tl.to(K.heavy, { opacity:0.5, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 46.0)
  .to(K.okB, { opacity:0, duration:0.4 }, 46.0)
  .to(K.rExt, { opacity:0.5, duration:0.4, yoyo:true, repeat:1, ease:'sine.inOut' }, 47.8);

finish(tl, 49.3, [[0, 'rsa'], [6.4, 'factor'], [13.3, 'encrypt'], [17.7, 'sign'], [23.6, 'verified'],
  [29.0, 'rsa2048'], [34.4, 'longer'], [43.3, 'heavy']]);
