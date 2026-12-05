// 10-lattice: 타임라인 1 (b1~b5). 라벨·시작초 = design/10-lattice.md
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const L = (n, t) => tl.addLabel(n, t);
const gx = (k, v) => Z.G.x0 + Z.G.W * v / 256;
// t=0 = 09 끝: 고스트 S 256 · P 128, 레일 구간 1994─2025
tl.set(Z.G.S.ghost, { attr:{ x1:gx('S', 256), x2:gx('S', 256) }, opacity:0.9 }, 0)
  .set(Z.G.P.ghost, { attr:{ x1:gx('P', 128), x2:gx('P', 128) }, opacity:0.9 }, 0)
  .set(Z.R.span, { attr:{ x:Z.R.yx(1994), width:Z.R.yx(2025) - Z.R.yx(1994) } }, 0);

// b1 0.0 — 양자에도 버티는 문제가 필요하다
L('b1', 0);
railTo(tl, Z.R, 2005, 0, 0.8);
tl.to(Z.R.span, { attr:{ width:0 }, duration:0.6 }, 0)
  .to(Z.lat, { opacity:0.16, duration:0.7, ease:'power3.out' }, 0.1)
  .to(Z.qb, { attr:{ 'fill-opacity':0.6 }, duration:0.35, yoyo:true, repeat:7, stagger:{ each:0.04, from:'center' }, ease:'sine.inOut' }, 0.4)
  .to(Z.cards.map(c => c._x), { scale:1.25, smoothOrigin:false, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3, stagger:0.2 }, 1.0)
  .to(Z.xP, { scale:1.25, smoothOrigin:false, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:5, ease:'sine.inOut' }, 0.8)
  .to(Z.hg, { opacity:0.5, duration:0.4, yoyo:true, repeat:3 }, 2.0);

// b2 4.4 — 격자: 큐비트가 격자점이 된다
L('b2', 4.4);
tl.to(Z.cards, { x:1000, opacity:0, duration:0.5, ease:'power2.in', stagger:0.1 }, 4.4)
  .to([Z.qc, ...Z.links], { opacity:0, duration:0.6 }, 4.5)
  .to(Z.qb, { attr:{ cx:i => Z.qb[i]._to[0], cy:i => Z.qb[i]._to[1], r:7, 'fill-opacity':1, fill:C.P, 'stroke-width':0 },
    duration:1.0, stagger:{ each:0.02, from:'center' } }, 4.6)
  .to(Z.lat, { opacity:1, duration:0.8 }, 5.2)
  .from(Z.pts, { attr:{ r:0 }, duration:0.4, stagger:{ each:0.004, from:'center' }, ease:'back.out(1.7)' }, 5.2)
  .to(Z.basis, { opacity:1, duration:0.4 }, 6.4)
  .from(Z.basis, { scale:0.3, smoothOrigin:false, svgOrigin:`${LO[0]} ${LO[1]}`, duration:0.6, ease:'back.out(1.7)' }, 6.4)
  .to(Z.qb, { attr:{ r:10 }, duration:0.3, yoyo:true, repeat:1, stagger:0.02 }, 7.2);

// b3 8.3 — 연립방정식은 소거로 풀린다 (x=3, y=5)
L('b3', 8.3);
tl.to([Z.lat, Z.qg], { opacity:0.22, duration:0.5 }, 8.3).to(Z.basis, { opacity:0, duration:0.4 }, 8.3)
  .to(Z.panel, { opacity:1, duration:0.4 }, 8.4)
  .from([...Z.eq, ...Z.rhs], { y:20, opacity:0, duration:0.5, stagger:0.08, ease:'power3.out' }, 8.5)
  .to(Z.arr, { opacity:1, duration:0.3 }, 9.6).to(Z.elBg, { opacity:1, duration:0.3 }, 9.6)
  .to([Z.eq[0], Z.eq[2], Z.rhs[0], Z.rhs[2]], { attr:{ 'font-size':66 }, duration:0.25, yoyo:true, repeat:1 }, 9.6);
Z.elA.forEach((t, k) => tl.fromTo(t, { opacity:0, x:-20 }, { opacity:1, x:0, duration:0.4, ease:'power3.out' }, 9.8 + k * 0.65));
tl.to(Z.okA, { opacity:1, duration:0.3 }, 11.9)
  .fromTo(Z.okA, { scale:0.4 }, { scale:1, smoothOrigin:false, transformOrigin:'50% 50%', duration:0.4, ease:'back.out(1.7)' }, 11.9)
  .to(Z.eq[1], { attr:{ 'font-size':66 }, duration:0.25, yoyo:true, repeat:1 }, 11.9);

// b4 13.2 — 식이 몇백 개라도 순식간
L('b4', 13.2);
tl.to(Z.gh, { opacity:0.55, duration:0.3, stagger:0.12, ease:'power3.out' }, 13.2)
  .from(Z.gh, { y:24, duration:0.3, stagger:0.12, ease:'power3.out' }, 13.2)
  .to(Z.elA.slice(1, 3), { attr:{ fill:C.white }, duration:0.15, yoyo:true, repeat:5 }, 14.4)
  .to(Z.gh, { opacity:0.9, duration:0.2, yoyo:true, repeat:1, stagger:0.04 }, 15.4)
  .to(Z.okA, { scale:1.25, smoothOrigin:false, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:3 }, 15.6);

// b5 17.1 — 잡음 ±1 을 섞으면 소거가 길을 잃는다 (x=5, y=4, 29≠19)
L('b5', 17.1);
tl.to(Z.gh, { opacity:0.15, duration:0.4 }, 17.1)
  .to([...Z.elA, Z.okA], { opacity:0, duration:0.3 }, 17.2)
  .to(Z.nz, { opacity:1, duration:0.4, stagger:0.3, ease:'power3.out' }, 17.6)
  .from(Z.nz, { x:'+=40', duration:0.4, stagger:0.3, ease:'power3.out' }, 17.6)
  .to(Z.rhs, { opacity:0, duration:0.2, stagger:0.15 }, 18.7)
  .to(Z.rhsN, { opacity:1, duration:0.2, stagger:0.15 }, 18.8)
  .to(Z.rhsN, { attr:{ 'font-size':70 }, duration:0.2, yoyo:true, repeat:1, stagger:0.15 }, 18.8);
Z.elB.forEach((t, k) => tl.fromTo(t, { opacity:0, x:-20 }, { opacity:1, x:0, duration:0.4, ease:'power3.out' }, 19.4 + k * 0.4));
tl.to(Z.neB, { opacity:1, duration:0.3 }, 21.0)
  .to([...Z.elB.slice(1), Z.neB], { x:6, duration:0.06, yoyo:true, repeat:5, ease:'none' }, 21.3)
  .to(Z.nz, { scale:1.12, smoothOrigin:false, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:1, stagger:0.1 }, 21.6);
