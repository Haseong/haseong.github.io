// 07-des-to-aes: 타임라인 2 (b5~end) + 재생 제어
// b5 25.1 — 2001 AES 표준: 후보 카드 → AES 상자, 평문 → 4×4 상태 → 암호문 바이트, 열쇠 128·192·256
L('b5', 25.1);
railTo(tl, D7.R, 2001, 25.1, 0.8);
railSpan(tl, D7.R, 1998, 2001, 25.3, 0.8);
tl.to(D7.cand[7], { opacity:0, duration:0.4 }, 25.1).to(D7.cand, { opacity:0, duration:0.3 }, 25.3)
  .to(D7.rij, { opacity:0.6, duration:0.3 }, 25.3)
  .to(D7.aes, { opacity:1, duration:0.4 }, 25.1)
  .to(D7.pt, { y:84, duration:0.2, yoyo:true, repeat:1, stagger:0.05 }, 25.6);
drawOn(tl, D7.inA, 25.8, 0.5);
tl.from(D7.st.map(s => s[0]), { opacity:0, y:'-=16', duration:0.3, stagger:0.04, ease:'power3.out' }, 26.1)
  .to(D7.kl, { opacity:1, duration:0.4, stagger:0.15, ease:'power3.out' }, 25.3)
  .to([...D7.hexD, ...D7.lb.map(o => o.g)], { opacity:1, duration:0.4, stagger:0.04 }, 25.4)
  .to(D7.aesBox, { attr:{ 'stroke-width':8 }, duration:0.25, yoyo:true, repeat:3 }, 27.0)
  .to(D7.st.map(s => s[0]), { opacity:0, duration:0.2, stagger:0.03 }, 27.6)
  .to(D7.st.map(s => s[1]), { opacity:1, duration:0.2, stagger:0.03 }, 27.7);
drawOn(tl, D7.outA, 28.4, 0.3);
tl.to(D7.hex, { opacity:1, duration:0.3, stagger:0.06, ease:'power3.out' }, 28.6).to(D7.hexD, { opacity:0, duration:0.2, stagger:0.06 }, 28.7).to(D7.ell, { opacity:1, duration:0.3 }, 29.1)
  .to(D7.kl[0], { scale:1.12, transformOrigin:'0% 50%', duration:0.25, yoyo:true, repeat:1 }, 29.4)
  .to(D7.xS, { opacity:0, duration:0.4 }, 29.4);
tl.set(D7.G.S.fill, { attr:{ fill:C.S } }, 29.4);
gaugeTo(tl, D7.G, 'S', 128, 29.5, 1.2);

// b6 31.5 — 길이를 늘리면 해결: 56(빨강) · 128 · 256 막대, S → 256
L('b6', 31.5);
tl.to(D7.lb.map(o => o.g), { scale:1.04, transformOrigin:'50% 100%', duration:0.3, yoyo:true, repeat:1, stagger:0.1 }, 31.5);
D7.lb.forEach((o, k) => tl.to(o.r, { attr:{ y:660 - o.h, height:o.h }, duration:0.9, ease:'power3.out' }, 31.7 + 0.3 * k)
  .to(o.t, { attr:{ y:650 - o.h }, duration:0.9, ease:'power3.out' }, 31.7 + 0.3 * k));
tl.to(D7.kl[2], { scale:1.12, transformOrigin:'0% 50%', duration:0.25, yoyo:true, repeat:1 }, 32.6);
gaugeTo(tl, D7.G, 'S', 256, 32.8, 1.2);
tl.to(D7.G.S.ghost, { opacity:0, duration:0.5 }, 33.6)
  .to(D7.lb[2].r, { opacity:1, duration:0.3, yoyo:true, repeat:3 }, 34.0);

// b7 35.4 — 2⁵⁶ 은 22h15m 에 끝났지만, 2¹²⁸ 은 막대 끝이 안 보인다
L('b7', 35.4);
tl.to([D7.aes, D7.inA, D7.outA], { opacity:0.35, duration:0.4 }, 35.4)
  .to([...D7.hex, D7.ell, D7.outA], { opacity:0.15, duration:0.4 }, 35.4).to([D7.des, D7.pcG], { opacity:0, duration:0.3 }, 35.4)
  .set(D7.timer, { attr:{ x:1236, y:820, fill:C.bg } }, 35.4)
  .set(D7.bar[0].f, { attr:{ width:1050 } }, 35.4).set(D7.timer, { textContent:'22h15m' }, 35.4)
  .to([D7.bar[0].g, D7.timer], { opacity:1, duration:0.4 }, 35.5)
  .to(D7.bar[1].g, { opacity:1, duration:0.4 }, 36.2)
  .to(D7.bar[1].f, { attr:{ width:4 }, duration:0.6 }, 36.6)
  .to(D7.bar[1].f, { opacity:0.2, duration:0.3, yoyo:true, repeat:9, ease:'sine.inOut' }, 37.3)
  .to(D7.bar[0].f, { opacity:1, duration:0.4, yoyo:true, repeat:1 }, 36.0)
  .to(D7.lb[1].r, { opacity:1, duration:0.3, yoyo:true, repeat:3 }, 38.0);

// b8 40.8 — 부품이 다 모였다: ECDH · SIG · SHA-256 · AES, 점선 조립 틀 + ?
L('b8', 40.8);
tl.to([...D7.hex, ...D7.hexD, D7.inA, D7.outA, D7.ell, D7.bar[0].g, D7.bar[1].g, D7.timer, D7.rij, ...D7.kl, ...D7.lb.map(o => o.g), D7.des],
  { opacity:0, duration:0.4, ease:'power2.in' }, 40.8)
  .to(D7.aes, { opacity:1, scale:0.43, x:995 - 375 * 0.43, y:250 - 280 * 0.43, transformOrigin:'0 0', duration:0.8 }, 40.9)
  .to(D7.aes, { opacity:0, duration:0.3 }, 41.6).to(D7.parts[3], { opacity:1, duration:0.3 }, 41.2)
  .to(D7.curveG, { scale:0.22, x:225 - 675 * 0.22, y:455 - 505 * 0.22, transformOrigin:'0 0', duration:0.8 }, 40.9)
  .to(D7.curveG, { opacity:0, duration:0.3 }, 41.6).to(D7.parts[0], { opacity:1, duration:0.3 }, 41.2)
  .fromTo([D7.parts[1], D7.parts[2]], { opacity:0, y:20 }, { opacity:1, y:0, duration:0.5, stagger:0.15, ease:'power3.out' }, 40.9)
  .to(D7.frame, { opacity:0.35, duration:0.4 }, 41.0);
tl.to(D7.links, { opacity:1, duration:0.3, stagger:0.1 }, 41.6);
tl.set({}, {}, 42.3)
  .to(D7.ask, { opacity:1, duration:0.3 }, 42.4)
  .fromTo(D7.ask, { attr:{ 'font-size':38 } }, { attr:{ 'font-size':96 }, duration:0.5, ease:'back.out(1.7)' }, 42.4)
  .to(D7.parts.map(g => g._ic), { scale:1.08, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1, stagger:0.15 }, 43.8);
L('end', 45.3);
tl.to(D7.ask, { attr:{ 'font-size':108 }, duration:0.4, yoyo:true, repeat:1, ease:'sine.inOut' }, 45.3)
  .to(D7.frame, { opacity:0.55, duration:0.4, yoyo:true, repeat:1 }, 45.4);

finish(tl, 46.8, [[0, 'deepcrack'], [8.9, 'distributed'], [14.8, 'contest'], [18.2, 'finalists'], [25.1, 'aes'],
  [31.5, 'length'], [35.4, 'bruteforce'], [40.8, 'assemble']]);
