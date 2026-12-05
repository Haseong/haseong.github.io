// 14-agility: 타임라인 1 (b1~b5). 라벨·시작초 = design/14-agility.md 표
const tlA = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const LA = (n, t) => tlA.addLabel(n, t);
const popA = (o, t, s = 0.4) => tlA.to(o, { opacity:1, duration:0.3 }, t)
  .fromTo(o, { scale:s }, { scale:1, transformOrigin:'50% 50%', duration:0.45, ease:'back.out(1.7)' }, t);
const shakeA = (o, t, n = 5, dx = 5) => tlA.to(o, { x:'+=' + dx, duration:0.07, yoyo:true, repeat:n, ease:'none' }, t);
const shakePA = t => tlA.to([K.G.P.fill, K.G.P.txt], { x:5, duration:0.07, yoyo:true, repeat:7, ease:'none' }, t)
  .to(K.G.P.fill, { opacity:0.55, duration:0.28, yoyo:true, repeat:3, ease:'sine.inOut' }, t);
const rack = [K.card, K.p[7]];
const railA = (y, t, s0, s1) => { railTo(tlA, K.R, y, t, 0.6);
  tlA.to(K.R.span, { attr:{ x:K.R.yx(s0), width:K.R.yx(s1) - K.R.yx(s0) }, duration:0.6 }, t); };

// b1 0.0 — 절대 안 깨지는 암호는 올까? (13 끝 그대로, 다음 칸 ? 가 커지고 ∞)
LA('b1', 0);
tlA.to(K.tiles, { opacity:0.3, duration:0.5, stagger:0.04 }, 0.1)
  .to(K.q9, { scale:1.35, transformOrigin:'50% 50%', duration:0.5, ease:'back.out(1.7)' }, 0.4)
  .to(K.lNext, { opacity:0.85, duration:0.5 }, 0.6)
  .to(AG.inf, { opacity:1, duration:0.5 }, 1.4)
  .to(AG.inf, { scale:1.15, transformOrigin:'50% 50%', duration:0.45, yoyo:true, repeat:3, ease:'sine.inOut' }, 2.0)
  .to(K.q9, { scale:1.15, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 2.6);

// b2 5.4 — 섀넌의 완벽한 암호: 메시지만큼 긴 열쇠를 한 번만 (원타임패드, 01 의 실제 값)
LA('b2', 5.4);
tlA.to([...K.tiles, K.key, K.stamp, K.mon, K.mdot, AG.inf], { opacity:0, duration:0.4, ease:'power2.in' }, 5.4)
  .to(K.q9, { scale:1, duration:0.4 }, 5.4)
  .to(rack, { scale:0.52, x:520, y:480, svgOrigin:'80 210', smoothOrigin:false, duration:0.9 }, 5.5);
railA(1949, 5.6, 1949, 1949);
tlA.to([...AG.k, ...AG.c, ...AG.plus, ...AG.eq], { opacity:0.22, duration:0.4 }, 5.6)
  .to(AG.m, { opacity:1, duration:0.3, stagger:0.05, ease:'power3.out' }, 5.7)
  .to(AG.plus, { opacity:1, duration:0.25, stagger:0.04 }, 7.0)
  .to(AG.k, { opacity:1, duration:0.3, stagger:0.08, ease:'power3.out' }, 7.2)
  .to(AG.eq, { opacity:1, duration:0.25, stagger:0.04 }, 8.8)
  .to(AG.c, { opacity:1, duration:0.3, stagger:0.08, ease:'power3.out' }, 9.0)
  .to(AG.y49, { opacity:1, duration:0.3 }, 9.9).to(AG.kk, { opacity:1, duration:0.4 }, 10.3);
popA(AG.ok, 10.9, 0.4);
tlA.to(AG.k.map(g => g._bd), { attr:{ stroke:C.S }, duration:0.3, yoyo:true, repeat:1 }, 11.3);

// b3 12.8 — 그 긴 열쇠를 나눌 길이 없다 → 계산상 안전 (짧은 열쇠 2¹²⁸)
LA('b3', 12.8);
tlA.to(AG.k, { y:'-=8', duration:0.25, yoyo:true, repeat:1, stagger:0.04, ease:'sine.inOut' }, 12.9)
  .to(AG.dk, { opacity:1, duration:0.3 }, 13.4);
drawOn(tlA, AG.dl, 13.5, 1.2, 'power2.out');
tlA.to(AG.dk, { x:1700, y:190, duration:1.2 }, 13.5);
popA(AG.dlx, 14.8, 0.3);
shakeA(AG.dk, 15.0); shakeA(K.B.B, 15.0);
tlA.to([...AG.k, AG.ok, AG.kk], { opacity:0.35, duration:0.4 }, 15.5).to(AG.dk, { opacity:0.35, duration:0.4 }, 15.5);
popA(AG.n128, 16.1, 0.4);
tlA.to(AG.c, { y:'-=8', duration:0.25, yoyo:true, repeat:1, stagger:0.04, ease:'sine.inOut' }, 16.8);

// b4 18.7 — 양자내성암호도 증명된 안전이 아니다 (아직 아무도 못 푼 문제)
LA('b4', 18.7);
railA(2026, 18.8, 2024, 2026);
tlA.fromTo(AG.lwe, { opacity:0 }, { opacity:1, duration:0.4 }, 18.9).from(AG.lwe, { x:'-=40', duration:0.5, ease:'power3.out' }, 18.9)
  .to(AG.lweT, { opacity:1, duration:0.4 }, 19.5);
popA(AG.unp, 20.6, 0.3);
shakePA(21.2); shakeA(K.lm, 21.2, 7);
tlA.to(AG.unp, { scale:1.2, transformOrigin:'50% 50%', duration:0.4, yoyo:true, repeat:5, ease:'sine.inOut' }, 22.2)
  .to(AG.lwe, { y:'-=6', duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 23.0);

// b5 25.6 — 완벽한 자물쇠를 기다리지 않고, 깨질 것을 전제로: 랙이 돌아오고 자물쇠에 금
LA('b5', 25.6);
tlA.to(AG.otp, { opacity:0, y:-60, duration:0.45, ease:'power2.in' }, 25.6)
  .to([AG.top], { opacity:0, duration:0.4 }, 25.7)
  .to(rack, { scale:1, x:0, y:0, svgOrigin:'80 210', smoothOrigin:false, duration:0.8 }, 25.6)
  .to(K.tiles, { opacity:0.3, duration:0.4, stagger:0.03 }, 25.8)
  .to(K.lx, { x:1000, duration:0.8 }, 25.7).to(K.lm, { x:1130, duration:0.8 }, 25.7)
  .to(K.labX, { attr:{ x:1048 }, duration:0.8 }, 25.7).to(K.labM, { attr:{ x:1178 }, duration:0.8 }, 25.7)
  .to(K.plus, { attr:{ x:1113 }, duration:0.8 }, 25.7)
  .to(AG.bm, { opacity:1, duration:0.3, stagger:0.04, ease:'power3.out' }, 25.9)
  .to(K.lNew._body, { attr:{ 'fill-opacity':0.4 }, duration:0.3, yoyo:true, repeat:1 }, 27.0)
  .to(AG.crk, { opacity:1, duration:0.3 }, 27.8);
shakeA(K.lNew, 28.0, 7);
tlA.to(K.q9, { scale:1.2, transformOrigin:'50% 50%', duration:0.4, yoyo:true, repeat:5, ease:'sine.inOut' }, 28.6)
  .to(K.lOld, { opacity:0.55, duration:0.4, yoyo:true, repeat:3 }, 29.4);
