// 11-ml-kem: 타임라인 2 (b5~end) + 재생 제어
// b5 25.6 — 밥의 pk 로 32 B 비밀을 캡슐에 넣어 보내고, 밥만 sk 로 연다
L('b5', 25.6);
gsap.set(K.cap, { x:420, y:470 });
tl.to(K.doc, { opacity:0, scale:0.8, smoothOrigin:false, transformOrigin:'675px 500px', duration:0.5, ease:'power2.in' }, 25.6)
  .to(K.lat, { opacity:0.12, duration:0.5 }, 25.6)
  .to(K.ex, { opacity:1, duration:0.5 }, 25.8)
  .to([K.pk, K.skc], { opacity:1, duration:0.4, stagger:0.15 }, 26.0)
  .to(K.pk, { x:330, y:330, duration:0.9 }, 26.5)
  .to(K.kA, { opacity:1, duration:0.4 }, 26.8).fromTo(K.kA, { y:440 }, { y:400, duration:0.5, ease:'power3.out' }, 26.8)
  .to(K.lbA, { opacity:1, duration:0.3 }, 27.0)
  .to(K.pk, { x:400, y:450, scale:0.6, opacity:0, duration:0.6 }, 27.5)
  .to(K.cap, { opacity:1, duration:0.4 }, 27.8)
  .fromTo(K.cap, { scale:0.6 }, { scale:1.6, duration:0.5, ease:'back.out(1.7)' }, 27.8)
  .to(K.cap, { x:700, duration:1.4 }, 28.6)
  .to(K.bc, { opacity:1, duration:0.2 }, 28.6).to(K.bc, { x:1660, duration:1.3 }, 28.7)
  .to(K.bc2, { opacity:1, duration:0.2 }, 28.9).to(K.bc2, { x:1560, y:480, duration:0.9 }, 29.0)
  .to([K.bc, K.bc2], { opacity:0, duration:0.3 }, 30.0)
  .to(K.B.stash, { attr:{ 'stroke-width':6 }, duration:0.2, yoyo:true, repeat:1 }, 29.9)
  .to(K.skc, { x:900, y:380, duration:0.6 }, 29.9)
  .to(K.skc, { scale:1.12, duration:0.2, yoyo:true, repeat:1 }, 30.5)
  .to(K.cap, { opacity:0, scale:2.2, duration:0.4, ease:'power2.in' }, 30.6)
  .to(K.kB, { opacity:1, duration:0.4 }, 30.8).fromTo(K.kB, { x:780 }, { x:1010, duration:0.6, ease:'power3.out' }, 30.8)
  .to(K.lbB, { opacity:1, duration:0.3 }, 31.2)
  .to(K.avB, { scale:1.8, duration:0.25, yoyo:true, repeat:1 }, 31.3);

// b6 32.0 — 꺼낸 32 B 가 AES 열쇠가 된다
L('b6', 32.0);
tl.to([K.lbA, K.lbB, K.skc], { opacity:0, duration:0.3 }, 32.0)
  .to(K.kA, { x:290, y:650, duration:0.6 }, 32.0).to(K.kB, { x:840, y:650, duration:0.6 }, 32.0)
  .to(K.eqs, { opacity:1, duration:0.3 }, 32.5)
  .to([K.kA, K.kB], { scale:1.1, duration:0.2, yoyo:true, repeat:1 }, 32.7)
  .to(K.aes, { opacity:1, duration:0.3 }, 33.0)
  .to(K.kA, { x:560, y:820, scale:0.5, opacity:0, duration:0.6, ease:'power2.in' }, 33.3)
  .to(K.kB, { x:680, y:820, scale:0.5, opacity:0, duration:0.6, ease:'power2.in' }, 33.3)
  .to(K.eqs, { opacity:0, duration:0.3 }, 33.5)
  .to(K.aes.firstChild, { attr:{ 'stroke-width':10 }, duration:0.2, yoyo:true, repeat:3 }, 33.9)
  .fromTo(K.aes, { scale:1 }, { scale:1.08, smoothOrigin:false, transformOrigin:'675px 845px', duration:0.25, yoyo:true, repeat:1 }, 34.0);

// b7 35.9 — 대신 공개키 1,184 B = X25519 의 ×37
L('b7', 35.9);
tl.to(K.ex, { opacity:0.12, duration:0.5 }, 35.9)
  .set(K.bars, { y:300 }, 35.9).to(K.bars, { opacity:1, duration:0.4 }, 36.0)
  .from(K.bars.children, { opacity:0, duration:0.3, stagger:0.1 }, 36.0)
  .to(K.big, { attr:{ width:900 }, duration:2.4, ease:'power2.out' }, 36.9);
cnt(K.bigT, 1184, 36.9, 2.4, v => Math.round(v).toLocaleString('en-US') + ' B');
tl.to(K.x37, { opacity:1, duration:0.3 }, 39.6)
  .fromTo(K.x37, { scale:0.4 }, { scale:1, smoothOrigin:false, transformOrigin:'100% 50%', duration:0.5, ease:'back.out(1.7)' }, 39.6)
  .to(K.big, { attr:{ height:68, y:226 }, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 40.3);

// b8 42.3 — 아직 젊은 수학을 얼마나 믿을지
L('b8', 42.3);
tl.to(K.ex, { opacity:0, duration:0.4 }, 42.3)
  .to(K.bars, { y:0, opacity:0.35, duration:0.8 }, 42.3)
  .set(K.fm, { attr:{ 'text-anchor':'start' } }, 42.5)
  .fromTo(K.fm, { opacity:0, attr:{ x:100, y:600, 'font-size':60 } }, { opacity:1, attr:{ y:580 }, duration:0.5, ease:'power3.out', immediateRender:false }, 42.5)
  .set(K.lock._sh, { y:0 }, 42.5)
  .fromTo(K.lock, { x:790, y:440, scale:2.2, opacity:0 }, { y:420, scale:2.6, opacity:1, duration:0.6, ease:'power3.out', immediateRender:false }, 42.6)
  .to(K.lkLab, { opacity:1, duration:0.4 }, 43.0)
  .to(K.lat, { opacity:0.12, duration:0.4 }, 42.6)
  .to(K.q, { opacity:1, duration:0.3 }, 43.4)
  .fromTo(K.q, { scale:0.4 }, { scale:1, smoothOrigin:false, transformOrigin:'50% 70%', duration:0.5, ease:'back.out(1.7)' }, 43.4)
  .to(K.q, { scale:1.12, smoothOrigin:false, transformOrigin:'50% 70%', duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 44.2)
  .to(K.lock._body, { attr:{ 'stroke-width':9 }, duration:0.35, yoyo:true, repeat:3 }, 44.4);

finish(tl, 47.3, [[0, 'contest'], [7.4, 'sike'], [14.3, 'vet'], [18.7, 'fips203'], [25.6, 'capsule'],
  [32.0, 'aesKey'], [35.9, 'size'], [42.3, 'trust']]);
