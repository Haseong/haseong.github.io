// 03-diffie-hellman: 타임라인 1 (b1~b5). 시작 0 · 4.4 · 8.8 · 15.2 · 20.1 · 27.0 · 32.4 · 38.3 · 43.2 · 48.6, DUR 54.6
// tl 은 02 의 타임라인 객체를 비운 것(02 끝 상태에서 이어짐)
const L3 = (n, t) => tl.addLabel(n, t);
const pop = (x, t, s = 0.5) => tl.fromTo(x, { opacity:0, scale:s }, { opacity:1, scale:1, transformOrigin:'50% 50%', duration:0.5,
  ease:'back.out(1.7)' }, t);
const rollTo = (t, txtEl, fin, d, from = 0) => { const o = { v:from };
  tl.to(o, { v:fin + 23 * 2, duration:d, ease:'power2.out', onUpdate:() => { txtEl.textContent = Math.round(o.v) % 23; } }, t); };

// b1 0.0 — 1976 디피와 헬만: 레일 1976, 열쇠망은 물러나고 이름 칩
L3('b1', 0);
railTo(tl, E.R, 1976, 0, 0.8);
tl.to(E.R.dot, { attr:{ r:18 }, duration:0.3, yoyo:true, repeat:3 }, 0.9)
  .to([E.nLab, E.nVal, E.pLab, E.pVal], { opacity:0.2, duration:0.6 }, 0.4)
  .to(E.chordG, { opacity:0.25, duration:0.6 }, 0.4)
  .to(E.bk, { opacity:0, duration:0.5 }, 0.4)
  .to(H.chipDH, { opacity:1, duration:0.4 }, 1.0)
  .to(E.q, { scale:1.15, transformOrigin:'50% 70%', duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 1.4)
  .to([E.nodes[0], E.nodes[1]], { attr:{ r:22 }, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 2.4);

// b2 4.4 — 잠그는 열쇠와 여는 열쇠를 다르게: 열쇠 하나 → P 자물쇠 ≠ S 열쇠
L3('b2', 4.4);
tl.to([E.q, E.qbg], { opacity:0, duration:0.3 }, 4.4)
  .to([E.net, E.nLab, E.nVal, E.pLab, E.pVal, E.des, ...E.ctH, E.brk, E.b64, E.b64bg, E.big], { opacity:0, duration:0.4 }, 4.4)
  .to(E.pt, { opacity:0.3, duration:0.4 }, 4.4);
pop(H.key, 4.6, 0.6);
tl.to(H.card, { opacity:1, duration:0.6, stagger:0.2 }, 4.8)
  .to(H.key, { opacity:0, duration:0.4, ease:'power2.in' }, 5.8)
  .fromTo(H.lock, { opacity:0, x:675 - 96 }, { opacity:1, x:380 - 96, duration:0.8 }, 5.9)
  .fromTo(H.keyR, { opacity:0, x:675 - 154 }, { opacity:1, x:970 - 154, duration:0.8 }, 5.9);
pop(H.ne, 6.8, 0.4); tl.to(H.neBg, { opacity:1, duration:0.2 }, 6.8);
tl.to(H.lock._sh, { y:-14, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 7.4)
  .to(H.keyR.firstChild, { attr:{ 'stroke-width':14 }, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 7.6);

// b3 8.8 — 누구에게나 나눠 주는 공개키, 나만 갖는 개인키 → 비대칭
L3('b3', 8.8);
tl.to(H.pubL, { opacity:1, duration:0.4 }, 8.9).to(H.prvL, { opacity:1, duration:0.4 }, 9.3)
  .to(H.lock, { scale:1.5, x:380 - 60, y:330, duration:0.7 }, 9.4);
H.copies.forEach((g, k) => tl.fromTo(g, { opacity:0, x:380 - 36, y:330 }, { opacity:0.9, x:H.copyXY[k][0],
  y:H.copyXY[k][1], duration:0.9 }, 9.8 + k * 0.35).to(H.copyWho[k], { opacity:1, duration:0.3 }, 10.5 + k * 0.35));
drawOn(tl, H.ring, 11.3, 0.9, 'power2.out');
tl.set(H.ring, { attr:{ 'stroke-dasharray':'12 10' } }, 12.3)
  .to(E.G.P.frame, { opacity:1, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 11.6)
  .to(H.copies, { y:'-=10', duration:0.3, yoyo:true, repeat:3, stagger:0.1, ease:'sine.inOut' }, 12.6)
  .to(H.ne, { scale:1.2, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 13.4)
  .to(H.ring, { attr:{ r:192 }, duration:0.4, yoyo:true, repeat:1, ease:'sine.inOut' }, 14.0);

// b4 15.2 — 디피–헬만: 이 생각으로 열쇠를 나눈다. 공통 재료 칩
L3('b4', 15.2);
tl.to([H.lock, H.keyR, H.ne, H.neBg, H.pubL, H.prvL, H.ring, ...H.copies, ...H.copyWho, ...H.card], { opacity:0, duration:0.4, ease:'power2.in' }, 15.2)
  .fromTo(H.base, { opacity:0, y:80 }, { opacity:1, y:108, duration:0.6, ease:'power3.out' }, 15.6)
  .to(H.panels, { opacity:0.6, duration:0.5, stagger:0.15 }, 15.5)
  .to(H.base, { scale:1.1, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 16.4);
H.dn.forEach((p, i) => tl.set(p, { attr:{ d:`M675 192L${H.col[i]} 284` } }, 15.6));
H.dn.forEach((p, i) => tl.to(p, { opacity:0.8, duration:0.4 }, 16.4 + i * 0.2));
tl.to([E.nodes[0], E.nodes[1]], { attr:{ r:24 }, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 17.0)
  .to(E.B.air, { attr:{ 'stroke-width':7 }, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 17.6)
  .to(H.base._bd, { attr:{ 'stroke-width':6 }, duration:0.35, yoyo:true, repeat:3 }, 18.4);

// b5 20.1 — 공통 재료 + 각자 비밀 → 섞어서 상대에게
L3('b5', 20.1);
tl.to(E.pt, { opacity:0, duration:0.5 }, 15.2);
H.sec.forEach((g, i) => pop(g, 20.3 + i * 0.3));
tl.to(H.f1, { opacity:1, duration:0.4, stagger:0.3 }, 21.0);
H.mix.forEach((g, i) => tl.fromTo(g, { opacity:0, y:288 }, { opacity:1, y:478, duration:0.7, ease:'power2.out' }, 21.8 + i * 0.3));
H.cross.forEach((p, i) => drawOn(tl, p, 23.0 + i * 0.3, 1.0, 'power2.inOut'));
H.pk.forEach((g, i) => tl.to(g, { opacity:1, duration:0.2 }, 23.0 + i * 0.4)
  .to(g, { x:i ? 1460 : 1660, duration:1.1 }, 23.1 + i * 0.4).to(g, { opacity:0.6, duration:0.3 }, 24.4 + i * 0.4));
tl.to(E.B.st, { opacity:0, duration:0.2, stagger:0.03 }, 24.4).to(H.stMix, { opacity:1, duration:0.3, stagger:0.15 }, 24.7)
  .to(E.B.E, { scale:1.12, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 25.0)
  .to(H.dn, { opacity:0.3, duration:0.4 }, 25.4)
  .to(H.mix, { scale:1.1, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1, stagger:0.2 }, 25.6);
tl.to(H.pubVals[0], { opacity:0.8, duration:0.4 }, 17.0).to(H.eyes, { opacity:1, duration:0.4 }, 17.4)
  .to(H.pubVals[1], { opacity:0.9, duration:0.4 }, 23.6).to(H.pubVals[2], { opacity:0.9, duration:0.4 }, 23.9);
