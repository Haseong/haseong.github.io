// 10-lattice: 타임라인 2 (b6~end) + 재생 제어
// b6 22.5 — 2005 레게프: LWE, A·s + e = b. 잡음 섞인 b 는 격자점 근처에 떨어진다
L('b6', 22.5);
tl.to(Z.gh, { opacity:0, duration:0.4 }, 22.5)
  .to([Z.panel, ...Z.elB, Z.neB, Z.arr, Z.elBg], { opacity:0.45, duration:0.5 }, 22.5)
  .to(Z.lwe, { opacity:1, duration:0.5 }, 22.7)
  .fromTo(Z.lwe, { scale:0.5 }, { scale:1, smoothOrigin:false, svgOrigin:'215 690', duration:0.6, ease:'back.out(1.7)' }, 22.7)
  .to(Z.R.dot, { attr:{ r:18 }, duration:0.3, yoyo:true, repeat:3 }, 22.9)
  .to(Z.chip, { opacity:1, duration:0.4 }, 23.4)
  .to(Z.fm, { opacity:1, duration:0.5 }, 24.2).from(Z.fm, { y:20, duration:0.5, ease:'power3.out' }, 24.2)
  .to(Z.lat, { opacity:0.35, duration:0.5 }, 25.0)
  .to(Z.tg, { opacity:1, duration:0.5 }, 25.2)
  .from(Z.bp, { attr:{ cx:950, cy:760 }, duration:0.8, ease:'power2.out' }, 25.6)
  .to(Z.nz, { scale:1.15, smoothOrigin:false, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1, stagger:0.1 }, 26.0)
  .to(Z.nc, { attr:{ r:58 }, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 26.6);

// b7 28.9 — 잡음을 아는 사람(열쇠)은 바로 되돌리고, 양자컴퓨터는 헤맨다
L('b7', 28.9);
tl.to(Z.key, { opacity:1, x:1010, y:760, duration:0.6 }, 28.9);
drawOn(tl, Z.fix, 29.4, 0.6, 'power2.out');
tl.to(Z.bp, { attr:{ cx:950, cy:760 }, duration:0.6 }, 29.6)
  .to(Z.okT, { opacity:1, duration:0.3 }, 30.3)
  .fromTo(Z.okT, { scale:0.4 }, { scale:1, smoothOrigin:false, transformOrigin:'50% 50%', duration:0.4, ease:'back.out(1.7)' }, 30.3)
  .to(Z.qm, { opacity:1, duration:0.4 }, 31.2)
  .set(Z.bp, { attr:{ cx:984, cy:730 } }, 31.4).to([Z.fix, Z.okT], { opacity:0, duration:0.3 }, 31.2);
Z.wander.forEach(([x, y], k) => tl.to(Z.qm, { x, y, scale:0.45, duration:0.45 }, 31.6 + k * 0.5));
tl.to(Z.qm, { x:1180, y:620, scale:1, duration:0.5 }, 34.7)
  .to(Z.qq, { opacity:1, duration:0.3 }, 34.9)
  .fromTo(Z.qq, { scale:0.4 }, { scale:1, smoothOrigin:false, transformOrigin:'50% 70%', duration:0.4, ease:'back.out(1.7)' }, 34.9);

// b8 36.3 — 새 함정문: 자물쇠 + 열쇠
L('b8', 36.3);
tl.to(Z.lock, { opacity:1, duration:0.4 }, 36.3)
  .fromTo(Z.lock, { scale:0.6 }, { scale:1.1, duration:0.5, ease:'back.out(1.7)' }, 36.3)
  .to(Z.key, { x:445, y:738, duration:0.8 }, 36.6)
  .to(Z.lock._sh, { y:-16, duration:0.3, ease:'back.out(1.7)' }, 37.5)
  .to(Z.lock._body, { attr:{ 'stroke-width':9 }, duration:0.25, yoyo:true, repeat:3 }, 37.6)
  .to(Z.qq, { opacity:0.5, duration:0.4, yoyo:true, repeat:1 }, 37.8);

// b9 39.2 — 소인수분해·이산로그와 다른 수학: 쇼어의 빔은 카드만 깬다
L('b9', 39.2);
tl.to([...Z.elB, Z.neB, Z.arr, Z.elBg], { opacity:0, duration:0.3 }, 39.2)
  .to(Z.panel, { opacity:1, duration:0.3 }, 39.2)
  .set(Z.cards, { x:820, y:(i) => [130, 300][i], scale:0.95 }, 39.2)
  .to(Z.cards, { opacity:1, duration:0.4, stagger:0.15 }, 39.3)
  .to(Z.qq, { opacity:0, duration:0.3 }, 39.4)
  .set(Z.beam[0], { attr:{ d:'M1150 580L1060 272' } }, 39.8).set(Z.beam[1], { attr:{ d:'M1170 570L1110 442' } }, 39.8);
Z.beam.forEach((p, k) => drawOn(tl, p, 39.9 + k * 0.4, 0.4, 'power2.out'));
tl.to(Z.cards.map(c => c._bd), { attr:{ 'stroke-width':10 }, duration:0.15, yoyo:true, repeat:3, stagger:0.4 }, 40.3)
  .to(Z.beam, { opacity:0, duration:0.3 }, 41.2)
  .set(Z.bnc, { attr:{ d:'M1125 600L790 420L930 560' } }, 41.5);
drawOn(tl, Z.bnc, 41.6, 0.8, 'power2.out');
tl.to(Z.panel, { x:-6, duration:0.06, yoyo:true, repeat:3, ease:'none' }, 42.0)
  .to(Z.bnc, { opacity:0, duration:0.3 }, 42.6)
  .set(Z.okL, { x:0, y:0, attr:{ x:720, y:490 } }, 42.6)
  .to(Z.okL, { opacity:1, duration:0.3 }, 42.6)
  .fromTo(Z.okL, { scale:0.4 }, { scale:1, smoothOrigin:false, transformOrigin:'50% 50%', duration:0.4, ease:'back.out(1.7)' }, 42.6)
  .to(Z.eq, { attr:{ 'font-size':64 }, duration:0.3, yoyo:true, repeat:1, stagger:0.1 }, 43.3);

// b10 45.1 — 이걸 열쇠 주고받는 장치로: 가운데로 모이고 빈 캡슐 + 빨강 ?
L('b10', 45.1);
tl.to([Z.panel, ...Z.cards, Z.okL, Z.qm, Z.chip], { opacity:0, duration:0.4 }, 45.1)
  .to([Z.lat, Z.qg], { opacity:0.28, duration:0.5 }, 45.1)
  .to(Z.lwe, { attr:{ x:675, y:230, 'font-size':96 }, duration:0.9 }, 45.3)
  .to(Z.fm, { attr:{ x:675, y:370, 'font-size':72 }, duration:0.9 }, 45.4)
  .to(Z.lock, { x:160, y:420, scale:1.8, duration:0.9 }, 45.4)
  .to(Z.key, { x:960, y:530, scale:0.9, duration:0.9 }, 45.5)
  .to(Z.cap, { opacity:1, duration:0.5 }, 46.3)
  .fromTo(Z.cap, { scale:0.7 }, { scale:1, smoothOrigin:false, svgOrigin:'675 570', duration:0.6, ease:'back.out(1.7)' }, 46.3)
  .to(Z.q, { opacity:1, duration:0.3 }, 46.9)
  .fromTo(Z.q, { scale:0.4 }, { scale:1, smoothOrigin:false, svgOrigin:'675 570', duration:0.5, ease:'back.out(1.7)' }, 46.9)
  .to(Z.cap, { attr:{ 'stroke-dashoffset':44 }, duration:2.6, ease:'none' }, 47.5)
  .to(Z.q, { scale:1.12, smoothOrigin:false, svgOrigin:'675 570', duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 47.6)
  .to(Z.xP, { scale:1.2, smoothOrigin:false, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3 }, 48.0);

finish(tl, 50.6, [[0, 'needHard'], [4.4, 'lattice'], [8.3, 'solve'], [13.2, 'many'], [17.1, 'noise'],
  [22.5, 'lwe'], [28.9, 'trap'], [36.3, 'door'], [39.2, 'notShor'], [45.1, 'device']]);
