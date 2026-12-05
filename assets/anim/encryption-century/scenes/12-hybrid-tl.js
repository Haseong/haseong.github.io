// 12-hybrid: 타임라인 1 (b1~b5). 라벨·시작초 = design/12-hybrid.md
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const L = (n, t) => tl.addLabel(n, t);
const hx = v => H.G.x0 + H.G.W * v / 256;
tl.set(H.G.S.ghost, { attr:{ x1:hx(256), x2:hx(256) }, opacity:0.9 }, 0)
  .set(H.R.span, { attr:{ x:H.R.yx(2016), width:H.R.yx(2024) - H.R.yx(2016) } }, 0);
const pop = (n, t, o = '50% 50%') => tl.to(n, { opacity:1, duration:0.3 }, t)
  .fromTo(n, { scale:0.4 }, { scale:1, smoothOrigin:false, transformOrigin:o, duration:0.4, ease:'back.out(1.7)' }, t);
const shake = (n, t) => tl.to(n, { x:'+=6', duration:0.06, yoyo:true, repeat:5, ease:'none' }, t);

// b1 0.0 — 옛 수학과 새 수학, 어느 쪽을 믿나
L('b1', 0);
tl.to(H.R.span, { attr:{ x:H.R.yx(2024), width:0 }, duration:0.6 }, 0)
  .to([H.bars, H.fm], { opacity:0, duration:0.5, ease:'power2.in' }, 0)
  .to(H.lkX, { opacity:1, duration:0.5 }, 0.4).fromTo(H.lkX, { y:440 }, { y:420, duration:0.6, ease:'power3.out' }, 0.4)
  .to(H.lbX, { opacity:1, duration:0.4 }, 0.6)
  .to(H.q, { attr:{ x:675, y:340 }, duration:0.8 }, 0.6)
  .to([H.lkX._body, H.lkM._body], { attr:{ 'stroke-width':10 }, duration:0.4, yoyo:true, repeat:3, stagger:0.8, ease:'sine.inOut' }, 1.4)
  .to(H.q, { scale:1.12, smoothOrigin:false, transformOrigin:'50% 70%', duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 1.6);

// b2 4.9 — 둘 다 쓴다
L('b2', 4.9);
tl.to(H.q, { opacity:0, scale:0.3, smoothOrigin:false, transformOrigin:'50% 70%', duration:0.3, ease:'power2.in' }, 4.9);
pop(H.plus, 5.2);
tl.to([H.lkX, H.lkM], { scale:2.9, duration:0.25, yoyo:true, repeat:1 }, 5.6)
  .to([H.lbX, H.lbM], { attr:{ fill:C.P }, duration:0.3, yoyo:true, repeat:1 }, 6.0);

// b3 7.8 — X25519 + ML-KEM 을 함께 걸고, 두 비밀을 합쳐 열쇠
L('b3', 7.8);
tl.to(H.lkX, { y:180, duration:0.8 }, 7.8).to(H.lkM, { y:180, duration:0.8 }, 7.8)
  .to(H.lbX, { attr:{ y:500 }, duration:0.8 }, 7.8).to(H.lbM, { attr:{ y:500 }, duration:0.8 }, 7.8)
  .to(H.plus, { attr:{ y:360 }, duration:0.8 }, 7.8)
  .to([H.kX, H.kM], { opacity:1, duration:0.4, stagger:0.4 }, 8.8)
  .from([H.kX, H.kM], { y:470, duration:0.5, stagger:0.4, ease:'power3.out' }, 8.8)
  .to([H.bX, H.bM], { opacity:1, duration:0.3, stagger:0.4 }, 9.1);
H.mg.forEach((p, k) => drawOn(tl, p, 10.2 + k * 0.2, 0.7, 'power2.out'));
tl.to([H.kX, H.kM], { x:i => [384, 444][i], y:700, opacity:0, duration:0.7, ease:'power2.in' }, 10.9)
  .to([H.bX, H.bM], { opacity:0, duration:0.3 }, 10.9)
  .to(H.key, { opacity:1, duration:0.4 }, 11.4)
  .fromTo(H.key, { scale:1 }, { scale:1.6, duration:0.6, ease:'back.out(1.7)' }, 11.4)
  .to(H.mg, { opacity:0.3, duration:0.4 }, 12.0)
  .to(H.key.firstChild, { attr:{ 'stroke-width':14 }, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 12.4);

// b4 14.7 — 하나가 깨져도 다른 하나가 지킨다 (X 깨짐 → ML-KEM ✓, ML-KEM 깨짐 → X ✓)
L('b4', 14.7);
tl.to(H.qc, { opacity:1, duration:0.3 }, 14.7);
drawOn(tl, H.bmX, 14.9, 0.3, 'power2.out');
tl.to(H.lkX._body, { attr:{ stroke:C.red }, duration:0.15 }, 15.2).to(H.lkX._sh, { y:-22, attr:{ stroke:C.red }, duration:0.2 }, 15.2)
  .to(H.xX, { opacity:1, duration:0.2 }, 15.2);
shake(H.lkX, 15.2);
pop(H.okM, 15.5); pop(H.okK, 15.6);
tl.to([H.bmX, H.xX, H.okM, H.okK], { opacity:0, duration:0.2 }, 16.2)
  .to(H.lkX._body, { attr:{ stroke:C.P }, duration:0.2 }, 16.2).to(H.lkX._sh, { y:0, attr:{ stroke:C.P }, duration:0.2 }, 16.2);
drawOn(tl, H.bmM, 16.4, 0.3, 'power2.out');
tl.to(H.lkM._body, { attr:{ stroke:C.red }, duration:0.15 }, 16.7).to(H.lkM._sh, { y:-22, attr:{ stroke:C.red }, duration:0.2 }, 16.7)
  .to(H.xM, { opacity:1, duration:0.2 }, 16.7);
shake(H.lkM, 16.7);
pop(H.okX, 17.0); pop(H.okK, 17.1);
tl.to([H.bmM, H.xM, H.okX, H.okK, H.qc], { opacity:0, duration:0.25 }, 17.8)
  .to(H.lkM._body, { attr:{ stroke:C.P }, duration:0.25 }, 17.8).to(H.lkM._sh, { y:0, attr:{ stroke:C.P }, duration:0.25 }, 17.8);

// b5 18.1 — 2026·08 RFC 10024
L('b5', 18.1);
railTo(tl, H.R, 2026, 18.1, 0.8); railSpan(tl, H.R, 2024, 2026, 18.4, 0.8);
tl.to(H.doc, { opacity:1, duration:0.5 }, 18.4)
  .from(H.doc, { y:30, duration:0.6, ease:'power3.out' }, 18.4)
  .to(H.R.dot, { attr:{ r:18 }, duration:0.3, yoyo:true, repeat:3 }, 19.3)
  .to(H.doc.children[2], { scale:1.1, smoothOrigin:false, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 19.8)
  .to([H.lkX._body, H.lkM._body], { attr:{ 'stroke-width':9 }, duration:0.3, yoyo:true, repeat:1 }, 20.6)
  .to(H.mg, { opacity:0.8, duration:0.3, yoyo:true, repeat:3 }, 21.2)
  .to(H.key, { y:'-=8', duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 21.4);
