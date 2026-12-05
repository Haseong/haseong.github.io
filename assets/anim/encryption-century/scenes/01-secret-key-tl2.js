// 01-secret-key: 타임라인 2 (b5~end) + 재생 제어
// b5 24.6 — 열 글자에 열 글자 열쇠, 미리 나눠야 한다: 길이 괄호, 패드 묶음 앨리스→밥
L('b5', 24.6);
tl.to([E.calc, E.mark, E.step, ...E.idx], { opacity:0, duration:0.3 }, 24.6)
  .to(E.strip, { opacity:0.15, duration:0.4 }, 24.6)
  .to(E.brk, { opacity:1, duration:0.4, stagger:0.2 }, 24.8)
  .fromTo(E.len, { opacity:0, scale:0.6 }, { opacity:1, scale:1, transformOrigin:'50% 50%', duration:0.6, ease:'back.out(1.7)' }, 25.2)
  .to(E.pad, { y:290, duration:0.25, yoyo:true, repeat:1, stagger:0.06, ease:'sine.inOut' }, 25.8)
  .to(E.pt, { y:90, duration:0.25, yoyo:true, repeat:1, stagger:0.06, ease:'sine.inOut' }, 26.0);
E.pk.forEach((g, k) => tl.to(g, { opacity:1, duration:0.2 }, 26.6 + k * 0.7)
  .to(g, { x:1600 + k * 40, y:300 + k * 46, scale:0.7, duration:1.1 }, 26.7 + k * 0.7));
tl.to(E.brk, { attr:{ 'stroke-width':7 }, duration:0.35, yoyo:true, repeat:3, stagger:0.2, ease:'sine.inOut' }, 27.4)
  .to(E.ctO, { y:790, duration:0.25, yoyo:true, repeat:1, stagger:0.06, ease:'sine.inOut' }, 28.4)
  .to(E.bk, { scale:0.4, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 28.4)
  .to(E.q, { scale:1.2, transformOrigin:'50% 70%', duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 29.0)
  .to(E.len, { scale:1.08, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 29.8);

// b6 31.0 — 짧은 열쇠로 충분히 뒤섞는다: 패드 → 짧은 열쇠, 섞기 상자(막대 16개)
L('b6', 31.0);
tl.to([E.len, ...E.brk, ...E.plus, E.chip], { opacity:0, duration:0.3 }, 31.0)
  .to(E.strip, { opacity:0, duration:0.3 }, 31.0)
  .to(E.pad, { x:140, y:480, scale:0.4, opacity:0, duration:0.8, stagger:0.04, ease:'power2.in' }, 31.1)
  .to(E.pk, { opacity:0, duration:0.4 }, 31.2)
  .fromTo(E.keyS, { opacity:0, scale:0.5 }, { opacity:1, scale:1, duration:0.6, ease:'back.out(1.7)' }, 31.8)
  .to(E.boxD, { opacity:0, duration:0.25 }, 31.0).set(E.boxD, { attr:{ x:375, y:360, width:600, height:300 } }, 31.25)
  .to(E.boxD, { opacity:1, duration:0.4 }, 31.3)
  .to(E.boxD, { attr:{ stroke:C.S, 'stroke-width':4 }, duration:0.4 }, 31.3)
  .to(E.bars, { opacity:0.5, duration:0.3, stagger:0.03 }, 31.4)
  .to(E.kLink, { opacity:1, duration:0.3 }, 32.4)
  .to(E.ctO, { opacity:0, duration:0.3 }, 32.4);
E.conv.forEach((p, i) => drawOn(tl, p, 31.4 + i * 0.04, 0.6));
tl.to(E.conv, { opacity:0.5, duration:0.3 }, 32.6);
// 뒤섞기: 막대 높이가 번갈아 출렁 (유한 반복)
E.bars.forEach((b, k) => tl.to(b, { attr:{ y:400 + (k % 4) * 18, height:220 - (k % 4) * 36 }, duration:0.35,
  yoyo:true, repeat:5, ease:'sine.inOut' }, 33.2 + (k % 8) * 0.05));
E.div.forEach((p, i) => drawOn(tl, p, 34.6 + i * 0.04, 0.6));
tl.to(E.div, { opacity:0.5, duration:0.3 }, 35.6)
  .fromTo(E.ctH, { opacity:0, y:770 }, { opacity:1, y:800, duration:0.3, stagger:0.06, ease:'power3.out' }, 35.0)
  .to(E.pow, { opacity:1, duration:0.4 }, 35.8)
  .fromTo(E.pow, { scale:0.5 }, { scale:1, transformOrigin:'50% 50%', duration:0.5, ease:'back.out(1.7)' }, 35.8)
  .to(E.boxD, { attr:{ 'stroke-width':8 }, duration:0.3, yoyo:true, repeat:3 }, 36.6)
  .to(E.stO, { opacity:0, duration:0.2, stagger:0.03 }, 36.0).to(E.stD, { opacity:1, duration:0.2, stagger:0.03 }, 36.1)
  .to(E.bk, { opacity:0, duration:0.4 }, 36.0)
  .to(E.q, { opacity:0, duration:0.4 }, 36.2);

// b7 38.4 — 약점: 열쇠가 짧으면 전부 대입. 빨강 2진 카운터, 열쇠 흔들림
L('b7', 38.4);
tl.to(E.cnt, { opacity:1, duration:0.3 }, 38.5).to(E.boxE, { opacity:0, duration:0.5 }, 38.4);
{ const o = { v:0 };
  tl.to(o, { v:255, duration:4.6, ease:'power1.in', onUpdate:() => { E.cnt.textContent = Math.round(o.v).toString(2).padStart(8, '0'); } }, 38.7); }
tl.to(E.pow, { attr:{ fill:C.red }, duration:0.3 }, 39.0)
  .to(E.keyS.children, { attr:{ stroke:C.red }, duration:0.3 }, 39.3).to(E.keyS.querySelectorAll("rect"), { attr:{ fill:C.red }, duration:0.3 }, 39.3)
  .to(E.keyS, { x:106, duration:0.06, yoyo:true, repeat:5, ease:'none' }, 39.4)
  .to(E.pow, { scale:1.2, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3 }, 40.2)
  .to(E.keyS, { x:106, duration:0.06, yoyo:true, repeat:5, ease:'none' }, 41.6)
  .to(E.ctH, { opacity:0.6, duration:0.3, yoyo:true, repeat:3, stagger:0.04 }, 40.6);
L('end', 43.9);
tl.to(E.cnt, { scale:1.1, transformOrigin:'50% 50%', duration:0.35, yoyo:true, repeat:1 }, 43.4)
  .to(E.bars, { opacity:0.8, duration:0.35, yoyo:true, repeat:1, stagger:0.02 }, 44.0);

finish(tl, 45.4, [[0, 'shannon'], [4.9, 'sameKey'], [10.8, 'symmetric'], [17.2, 'otp'], [24.6, 'padLength'],
  [31.0, 'mixing'], [38.4, 'bruteForce']]);
