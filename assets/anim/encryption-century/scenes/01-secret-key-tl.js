// 01-secret-key: 타임라인 1 (b1~b4). 문장 시작 0 · 4.9 · 10.8 · 17.2 · 24.6 · 31.0 · 38.4, DUR 45.4
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const L = (n, t) => tl.addLabel(n, t);
const roll = (g, ch, t, d, n) => { const o = { v:0 }, j = AZ.indexOf(ch);
  tl.fromTo(o, { v:0 }, { v:n * 26, duration:d, ease:'power2.out', onUpdate:() => { g._t.textContent = AZ[(j + Math.round(o.v)) % 26]; } }, t); };

// b1 0.0 — 00 끝 그대로에서: ✕·고스트 사라짐, 레일 1949, 기계 → 두 상자와 식 (섀넌, 수학의 언어)
L('b1', 0);
tl.set(E.R.span, { attr:{ x:E.R.yx(1932), width:E.R.yx(1945) - E.R.yx(1932) } }, 0)
  .to(E.R.span, { attr:{ x:E.R.yx(1945), width:0 }, duration:0.6 }, 0)
  .to([E.x, E.G.S.ghost], { opacity:0, duration:0.6 }, 0)
  .set(E.G.S.fill, { attr:{ fill:C.S } }, 0.6);
railTo(tl, E.R, 1949, 0, 0.8);
tl.to(E.R.dot, { attr:{ r:18 }, duration:0.3, yoyo:true, repeat:3 }, 0.9)
  .to(E.mach, { opacity:0, duration:1.6 }, 0.8).to(E.mach2, { opacity:0, duration:0.8 }, 0.4)
  .to([E.lamp, E.keycap], { opacity:0, duration:0.6 }, 0.6)
  .to([E.boxE, E.boxD], { opacity:1, duration:0.6, stagger:0.15, ease:'power3.out' }, 0.9)
  .to(E.chip, { opacity:1, duration:0.4 }, 1.0)
  .fromTo([E.fE, E.fD], { opacity:0, y:20 }, { opacity:1, y:0, duration:0.6, stagger:0.5, ease:'power3.out' }, 1.5)
  .to(E.key.firstChild, { attr:{ 'stroke-width':14 }, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 2.4)
  .to(E.B.st, { opacity:0, duration:0.2, stagger:0.03 }, 1.2)
  .to(E.stD, { opacity:1, duration:0.2, stagger:0.03 }, 1.3)
  .to(E.B.stash, { attr:{ stroke:C.E }, duration:0.4 }, 1.6)
  .to(E.B.tap, { opacity:1, duration:0.4 }, 1.6);
E.arr.forEach((a, k) => tl.fromTo(a, { opacity:0 }, { opacity:0.9, duration:0.4 }, 3.0 + k * 0.3));
tl.to(E.q, { scale:1.12, transformOrigin:'50% 70%', duration:0.4, yoyo:true, repeat:1, ease:'sine.inOut' }, 3.6);

// b2 4.9 — 열쇠가 둘로: 잠글 때(E)와 열 때(D) 같은 설정
L('b2', 4.9);
tl.to(E.key, { x:184, y:428, duration:0.9 }, 4.9)
  .set(E.key2, { opacity:1 }, 4.9).to(E.key2, { x:814, y:428, duration:0.9 }, 4.9)
  .to(E.eq, { opacity:1, duration:0.4 }, 5.8)
  .fromTo(E.eq, { scale:0.4 }, { scale:1, transformOrigin:'50% 50%', duration:0.5, ease:'back.out(1.7)' }, 5.8)
  .to(E.kl, { opacity:1, duration:0.4, stagger:0.2 }, 6.0)
  .to([E.boxE, E.boxD], { attr:{ stroke:C.S }, duration:0.4 }, 6.2)
  .to(E.sheets, { opacity:0, scale:0.4, transformOrigin:'50% 50%', duration:0.5, stagger:0.1 }, 6.0)
  .to(E.bk, { opacity:1, duration:0.4, stagger:0.3 }, 6.4)
  .to(E.bk, { y:242, duration:0.35, yoyo:true, repeat:3, stagger:0.15, ease:'sine.inOut' }, 7.2)
  .to(E.arr, { attr:{ 'stroke-width':10 }, duration:0.3, yoyo:true, repeat:1, stagger:0.4 }, 7.4)
  .to([E.fE, E.fD], { scale:1.08, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1, stagger:0.4 }, 9.2);

// b3 10.8 — 잠그는 열쇠 = 여는 열쇠: 대칭축, 오른 열쇠가 거울상
L('b3', 10.8);
drawOn(tl, E.axis, 10.8, 0.8, 'power2.out');
tl.set(E.axis, { attr:{ 'stroke-dasharray':'10 10' } }, 11.7)
  .to(E.key2, { scaleX:-1.6, x:1166, duration:0.8 }, 11.2)
  .to([E.key.firstChild, E.key2.firstChild], { attr:{ 'stroke-width':16 }, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 12.1)
  .to(E.kl, { scale:1.3, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 12.3)
  .to(E.eq, { scale:1.25, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3 }, 13.2)
  .to([...E.G.g.querySelectorAll("text")].find(t => t.textContent === "S"), { scale:1.3, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 13.4)
  .to(E.arr, { attr:{ 'stroke-width':10 }, duration:0.3, yoyo:true, repeat:1, stagger:0.35 }, 14.6)
  .to(E.axis, { opacity:0.4, duration:0.5 }, 16.2);

// b4 17.2 — 원타임패드: 메시지만큼 긴 무작위 열쇠, 실제 mod 26 계산
L('b4', 17.2);
tl.to([E.fE, E.fD, E.eq, E.kl, E.axis, ...E.arr], { opacity:0, duration:0.4, ease:'power2.in' }, 17.2)
  .to([E.boxE, E.boxD], { opacity:0.18, attr:{ stroke:C.line }, duration:0.5 }, 17.2)
  .to([E.key, E.key2], { opacity:0, duration:0.5, ease:"power2.in" }, 17.2)
  .to(E.ct, { opacity:0.25, duration:0.4 }, 17.4);
E.pad.forEach((p, i) => { tl.fromTo(p, { opacity:0, y:330 }, { opacity:1, y:300, duration:0.4, ease:'power3.out' }, 17.5 + i * 0.05);
  roll(p, PAD[i], 17.5 + i * 0.05, 1.3, 2 + (i % 3)); });
tl.to(E.plus, { opacity:1, duration:0.3, stagger:0.04 }, 18.6)
  .to(E.strip, { opacity:1, duration:0.3, stagger:0.015 }, 17.6)
  .to(E.pt[0], { scale:1.15, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:1 }, 19.4)
  .to(E.pad[0], { scale:1.15, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:1 }, 19.6)
  .to([E.mark, E.idx[0]], { opacity:1, duration:0.3 }, 19.7)
  .to([E.step, E.idx[1]], { opacity:1, duration:0.3 }, 20.2)
  .to([E.mark, E.step], { x:97 + 43 * 25, duration:0.9, ease:'power1.in' }, 20.4)
  .set([E.mark, E.step], { x:97 - 43 }, 21.3)
  .to([E.mark, E.step], { x:97 + 43 * 9, duration:0.7, ease:'power1.out' }, 21.3)
  .to(E.mark, { attr:{ stroke:C.CI }, duration:0.3 }, 21.8).to(E.idx[2], { opacity:1, duration:0.3 }, 22.0)
  .to(E.calc, { opacity:1, duration:0.4 }, 21.6)
  .to(E.ct, { opacity:0, duration:0.2, stagger:0.04 }, 22.2)
  .fromTo(E.ctO, { opacity:0, y:770 }, { opacity:1, y:800, duration:0.3, stagger:0.08, ease:'power3.out' }, 22.3)
  .to(E.ctO[0], { scale:1.15, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:1 }, 23.3)
  .to(E.stD, { opacity:0, duration:0.2, stagger:0.03 }, 22.6).to(E.stO, { opacity:1, duration:0.2, stagger:0.03 }, 22.7);
