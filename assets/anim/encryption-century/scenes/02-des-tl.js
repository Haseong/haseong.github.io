// 02-des: 타임라인 (b1~b5). 문장 시작 0 · 6.9 · 12.3 · 16.7 · 21.6 · 27.0 · 32.9 · 39.3, DUR 44.3
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const L = (n, t) => tl.addLabel(n, t);
let nFlow = 10;   // b3 이후 64비트 블록 = 앞 8칸만 흐른다
const flow = t => { const n = nFlow; E.conv.slice(0, n).forEach((p, i) => { drawOn(tl, p, t + i * 0.03, 0.5); });
  tl.to(E.flash, { opacity:0.7, duration:0.15, yoyo:true, repeat:1, stagger:0.03, ease:'none' }, t + 0.5);
  E.div.slice(0, n).forEach((p, i) => { drawOn(tl, p, t + 1.1 + i * 0.03, 0.5); });
  tl.to([...E.conv.slice(0, n), ...E.div.slice(0, n)], { opacity:0.5, duration:0.4 }, t + 1.8); };

// b1 0.0 — 1970년대 컴퓨터 통신: 레일 1977, 짧은 열쇠 문제는 잠시 내려놓고 흐름
L('b1', 0);
railTo(tl, E.R, 1977, 0, 0.8);
tl.to(E.R.dot, { attr:{ r:18 }, duration:0.3, yoyo:true, repeat:3 }, 0.9)
  .to(E.cnt, { opacity:0, duration:0.5 }, 0.3)
  .to(E.keyS.children, { attr:{ stroke:C.S }, duration:0.5 }, 0.6)
  .to(E.keyS.querySelectorAll('rect'), { attr:{ fill:C.S }, duration:0.5 }, 0.6)
  .to(E.pow, { attr:{ fill:C.S }, duration:0.5 }, 0.6);
flow(1.4); flow(4.0);
E.pk.forEach((g, k) => tl.to(g, { opacity:1, duration:0.2 }, 1.6 + k * 1.3).to(g, { x:1650, duration:1.0 }, 1.7 + k * 1.3)
  .to(g, { opacity:0, duration:0.2 }, 2.7 + k * 1.3));
tl.to(E.B.waves, { opacity:0.9, duration:0.4, yoyo:true, repeat:7, stagger:0.15, ease:'sine.inOut' }, 1.6);

// b2 6.9 — 1977 IBM 설계로 표준 DES
L('b2', 6.9);
tl.fromTo(E.desT, { opacity:0, y:20 }, { opacity:1, y:0, duration:0.6, ease:'power3.out' }, 6.9)
  .fromTo(E.desT, { scale:1 }, { scale:1.2, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 7.6)
  .to(E.ibm, { opacity:1, duration:0.4 }, 7.6)
  .to(E.box, { attr:{ 'stroke-width':9 }, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 8.2)
  .to(E.R.dot, { attr:{ r:18 }, duration:0.3, yoyo:true, repeat:3 }, 8.4);
flow(9.6);

// b3 12.3 — 64비트 블록을 56비트 열쇠로 16번
L('b3', 12.3); nFlow = 8;
tl.to([E.pt[8], E.pt[9], E.conv[8], E.conv[9], E.div[8], E.div[9], E.ctH[8], E.ctH[9]], { opacity:0.15, duration:0.4 }, 12.3)
  .to([E.brk, E.b64bg, E.b64], { opacity:1, duration:0.4 }, 12.5)
  .fromTo(E.b64, { scale:0.5 }, { scale:1, transformOrigin:'50% 50%', duration:0.5, ease:'back.out(1.7)' }, 12.5)
  .to(E.pow, { opacity:0, duration:0.3 }, 13.2)
  .fromTo(E.k56, { opacity:0, scale:0.5 }, { opacity:1, scale:1, transformOrigin:'50% 50%', duration:0.5, ease:'back.out(1.7)' }, 13.3);
E.flash.forEach((f, k) => tl.to(f, { opacity:0.8, duration:0.08, yoyo:true, repeat:1, ease:'none' }, 13.9 + k * 0.12)
  .to(E.bars[k], { opacity:1, duration:0.1 }, 13.9 + k * 0.12));
tl.fromTo(E.r16, { opacity:0, scale:0.5 }, { opacity:1, scale:1, transformOrigin:'50% 50%', duration:0.5, ease:'back.out(1.7)' }, 15.9);

// b4 16.7 — 2⁵⁶ ≈ 7.2×10¹⁶, S 막대 56
L('b4', 16.7);
tl.fromTo(E.pow56, { opacity:0, scale:0.5 }, { opacity:1, scale:1, transformOrigin:'50% 50%', duration:0.6, ease:'back.out(1.7)' }, 16.7)
  .to(E.big, { opacity:1, duration:0.5 }, 17.4)
  .to(E.bars, { opacity:0.6, duration:0.3, stagger:0.02 }, 17.0);
gaugeTo(tl, E.G, 'S', 56, 17.6, 1.6);
tl.to(E.G.S.fill, { opacity:0.6, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 19.3)
  .to(E.big, { scale:1.1, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 19.6)
  .to(E.bars, { opacity:0.9, duration:0.3, yoyo:true, repeat:1, stagger:0.06 }, 20.4);

// b5 21.6 — 1975 디피·헬만 경고: 56비트는 짧다
L('b5', 21.6);
railSpan(tl, E.R, 1975, 1977, 21.6, 0.8);
tl.to(E.keyS, { scale:0.85, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 22.4)
  .to(E.k56, { scale:1.25, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3 }, 22.6)
  .to(E.G.S.fill, { opacity:0.5, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 23.4)
  .to(E.pow56, { scale:1.2, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 24.6);
flow(24.4);
