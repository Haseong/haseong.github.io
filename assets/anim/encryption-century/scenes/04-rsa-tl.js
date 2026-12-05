// 04-rsa: 타임라인 1 (b1~b4). 라벨·시작초 = design/04-rsa.md
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const L = (n, t) => tl.addLabel(n, t);
const pop = (o, t, n = 1, s = 1.12) => tl.to(o, { scale:s, transformOrigin:'50% 50%', duration:0.22, yoyo:true, repeat:n * 2 - 1,
  ease:'sine.inOut' }, t);

// b1 0.0 — 1977 RSA: DH 재료가 소수 두 개와 그 곱으로 바뀐다
L('b1', 0);
railTo(tl, K.R, 1977, 0, 0.8);
tl.to(B4.waves, { opacity:0.9, duration:0.5, yoyo:true, repeat:5, stagger:0.15, ease:'sine.inOut' }, 0.2)
  .to(K.qm, { scale:1.12, transformOrigin:'50% 70%', duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 0.4)
  .to([...K.cross, ...K.keys, ...K.two, K.m8, K.m19], { opacity:0, duration:0.35, ease:'power2.in' }, 0.1)
  .to(K.s6, { x:230 - 60, y:290 - 42, duration:0.5 }, 0.05).to(K.s15, { x:230 - 60, y:450 - 42, duration:0.5 }, 0.1)
  .to([K.s6, K.s15], { opacity:0, duration:0.2 }, 0.5)
  .to([K.p, K.q], { opacity:1, duration:0.3, stagger:0.05 }, 0.45)
  .fromTo([K.p, K.q], { scale:0.7 }, { scale:1, transformOrigin:'50% 50%', duration:0.4, stagger:0.05, ease:'back.out(1.7)' }, 0.45)
  .to(K.x, { opacity:1, duration:0.3 }, 0.5)
  .to(K.gp, { x:640 - 100, y:370 - 42, duration:0.5 }, 0.05).to(K.gp, { opacity:0, duration:0.2 }, 0.5)
  .to(K.n, { opacity:1, duration:0.3 }, 0.5).to(K.nl, { opacity:1, duration:0.3 }, 0.6)
  .to(K.pt, { opacity:0.3, duration:0.4, stagger:0.02 }, 0.3)
  .to(K.pr, { opacity:0.35, duration:0.3, stagger:0.02, ease:'power3.out' }, 0.3)
  .to(K.ruler, { opacity:1, duration:0.4 }, 0.4)
  .to([K.e, K.d, ...K.ed], { opacity:0.3, duration:0.4 }, 0.5);
K.br.forEach((b, i) => drawOn(tl, b, 0.6 + i * 0.1, 0.5));
tl.to(K.rsa, { opacity:1, duration:0.4 }, 1.2)
  .to(K.pr, { y:'-=10', duration:0.3, yoyo:true, repeat:1, stagger:0.05, ease:'sine.inOut' }, 2.4);
pop([K.p, K.q], 1.6, 2);
pop(K.n, 3.4, 2);
tl.to([K.p._bd, K.q._bd], { attr:{ stroke:C.S }, duration:0.3, yoyo:true, repeat:3 }, 4.6);

// b2 6.4 — 곱하기는 순식간, 쪼개기는 하나씩 나눠 본다
L('b2', 6.4);
K.flash.forEach((f, i) => { drawOn(tl, f, 6.5 + i * 0.05, 0.35); tl.to(f, { opacity:0, duration:0.3 }, 6.9 + i * 0.05);
  drawOn(tl, K.flash[i], 7.3 + i * 0.05, 0.35); tl.to(f, { opacity:0, duration:0.3 }, 7.7 + i * 0.05); });
pop(K.n, 6.85, 1, 1.15);
tl.to([K.p, K.q, ...K.br, K.x], { opacity:0.25, duration:0.4 }, 8.2).to([K.e, K.d, ...K.ed], { opacity:0, duration:0.3 }, 8.0)
  .to(K.div, { opacity:1, duration:0.3 }, 8.4);
const dv = { k:2 };
tl.to(dv, { k:61, duration:3.8, ease:'none', onUpdate:() => { K.div.textContent = '÷ ' + Math.round(dv.k); } }, 8.5)
  .to(K.n._bd, { attr:{ stroke:C.dim }, duration:0.2, yoyo:true, repeat:15, ease:'none' }, 8.5);
K.PR.forEach((v, i) => { const t = 8.5 + 3.8 * (v - 2) / 59;
  tl.to(K.pr[i], { opacity:1, duration:0.12 }, t).to(K.pr[i], { opacity:i === 17 ? 1 : 0.5, duration:0.3 }, t + 0.15); });
tl.to(K.pr[17]._bd, { attr:{ stroke:C.S, 'stroke-width':5 }, duration:0.3 }, 12.3)
  .to([K.p, K.q, ...K.br, K.x], { opacity:1, duration:0.4 }, 12.3)
  .to(K.div, { fill:C.S, duration:0.3 }, 12.3);
pop(K.p, 12.4, 1, 1.2);

// b3 13.3 — 공개키로 잠근 것은 개인키로만 연다
L('b3', 13.3);
tl.to(K.div, { opacity:0, duration:0.3 }, 13.3).to(K.pr, { opacity:0.1, duration:0.4, stagger:0.02 }, 13.3)
  .to(K.pr, { opacity:0, duration:0.5 }, 29.0)
  .to([...K.enc.ar, ...K.enc.ic, ...K.sig.ar, ...K.sig.ic], { opacity:0.25, duration:0.4 }, 13.5)
  .to([...K.enc.f, ...K.sig.f], { opacity:0.6, duration:0.4, stagger:0.04 }, 13.4)
  .to([K.e, K.d, ...K.ed], { opacity:1, duration:0.5, stagger:0.1, ease:'power3.out' }, 13.3)
  .to(K.pt, { opacity:0.3, duration:0.4, stagger:0.02 }, 13.4)
  .to(K.pt[4], { opacity:1, duration:0.3 }, 13.8).to(K.a65, { opacity:1, duration:0.3 }, 13.9)
  .to([K.enc.c[0]], { opacity:1, duration:0.4 }, 14.0)
  .fromTo(K.enc.c[0], { y:150 }, { y:648, duration:0.6, ease:'power3.out' }, 14.0)
  .to(K.enc.ic[0], { opacity:1, duration:0.3 }, 14.4);
drawOn(tl, K.enc.ar[0], 14.6, 0.6);
tl.to(K.enc.c[1], { opacity:1, duration:0.3 }, 15.2).to(K.enc.ic[1], { opacity:1, duration:0.3 }, 15.3)
  .to(K.pk1, { opacity:1, duration:0.2 }, 15.2).to(K.pk1, { x:1650, duration:1.2 }, 15.4);
drawOn(tl, K.enc.ar[1], 15.6, 0.6);
tl.to(K.enc.c[2], { opacity:1, duration:0.3 }, 16.2).to(K.enc.ok, { opacity:1, duration:0.3 }, 16.4)
  .fromTo(K.enc.ok, { scale:0.4 }, { scale:1, transformOrigin:'50% 50%', duration:0.4, ease:'back.out(1.7)' }, 16.4)
  .to(K.pk1, { opacity:0, duration:0.3 }, 16.7)
  .to(K.ew, { opacity:0.7, duration:0.3, yoyo:true, repeat:3, stagger:0.15 }, 15.6);

// b4 17.7 — 개인키로 도장, 공개키로 누구나 확인
L('b4', 17.7);
tl.to(K.sig.c[0], { opacity:1, duration:0.4 }, 17.8)
  .fromTo(K.sig.c[0], { y:648 }, { y:798, duration:0.6, ease:'power3.out' }, 17.8)
  .to(K.sig.ic[0], { opacity:1, duration:0.3 }, 18.3)
  .to(K.d._bd, { attr:{ 'stroke-width':6 }, duration:0.25, yoyo:true, repeat:1 }, 18.3);
drawOn(tl, K.sig.ar[0], 18.6, 0.6);
tl.to(K.sig.c[1], { opacity:1, duration:0.3 }, 19.2).to(K.seal, { opacity:1, duration:0.3 }, 19.2)
  .fromTo(K.seal, { scale:1.6 }, { scale:1, svgOrigin:'560 840', duration:0.5, ease:'back.out(1.7)' }, 19.2)
  .to(K.sig.ic[1], { opacity:1, duration:0.3 }, 20.0)
  .to(K.pk2, { opacity:1, duration:0.2 }, 19.6).to(K.pk2, { x:1420, duration:1.2 }, 19.8);
drawOn(tl, K.sig.ar[1], 20.3, 0.6);
tl.to(K.sig.c[2], { opacity:1, duration:0.3 }, 20.9).to(K.sig.ok, { opacity:1, duration:0.3 }, 21.1)
  .fromTo(K.sig.ok, { scale:0.4 }, { scale:1, transformOrigin:'50% 50%', duration:0.4, ease:'back.out(1.7)' }, 21.1)
  .to(K.e._bd, { attr:{ 'stroke-width':6 }, duration:0.25, yoyo:true, repeat:3 }, 21.4)
  .to(K.seal, { attr:{ r:78 }, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 21.6);
