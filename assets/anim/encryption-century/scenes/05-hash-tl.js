// 05-hash: 타임라인 1 (b1~b4)
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const L = (n, t) => tl.addLabel(n, t);
const pop = (o, t, n = 1, s = 1.12) => tl.to(o, { scale:s, transformOrigin:'50% 50%', duration:0.22, yoyo:true, repeat:n * 2 - 1,
  ease:'sine.inOut' }, t);
const OLD = [K.a65, K.p, K.q, K.n, K.e, K.d, K.x, ...K.br, ...K.ed, K.nl, K.rsa, ...K.enc.all, ...K.enc.f, ...K.sig.all,
  ...K.sig.f, K.ruler, K.r829, K.t829, K.rExt, K.rTxt, K.t2020, K.tCore, K.heavy];

// b1 0.0 — 긴 문서 대신 짧은 지문에 서명
L('b1', 0);
tl.to(K.R.span, { attr:{ width:0 }, duration:0.6 }, 0)
  .to(K.heavy, { opacity:0.4, duration:0.3, yoyo:true, repeat:1 }, 0)
  .to(OLD, { opacity:0, duration:0.6, ease:'power2.in' }, 0.7)
  .to(K.pt, { opacity:1, duration:0.5 }, 0.3)
  .to(H.fun, { opacity:1, duration:0.5 }, 0.4).to(H.funT, { opacity:1, duration:0.4 }, 0.6)
  .to(H.cards.map(c => c.g), { opacity:0.2, duration:0.5, stagger:0.1 }, 0.6)
  .to(H.l2, { opacity:0.15, duration:0.4 }, 0.8)
  .to(K.doc, { x:490, y:-500, scale:0.45, transformOrigin:'50% 50%', duration:1.2, ease:'power2.in' }, 0.9)
  .to(K.doc, { opacity:0, duration:0.3 }, 1.9);
drawOn(tl, H.beam, 1.9, 0.4);
tl.to(H.beam, { opacity:0.3, duration:0.4 }, 2.4)
  .to(H.d1, { opacity:1, duration:0.25, stagger:0.05, ease:'power3.out' }, 2.2)
  .fromTo(H.d1, { y:290 }, { y:316, duration:0.35, stagger:0.05, ease:'power3.out' }, 2.2)
  .to(K.seal, { attr:{ cx:130, cy:354, r:46, stroke:C.B }, duration:0.9 }, 1.4)
  .to(K.seal, { attr:{ 'stroke-width':7 }, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 3.4)
  .to(H.pk, { opacity:1, duration:0.2 }, 3.0).to(H.pk, { x:1420, duration:1.2 }, 3.2).to(H.pk, { opacity:0, duration:0.3 }, 4.5);

// b2 5.4 — 어떤 길이든 고정 길이 지문
L('b2', 5.4);
tl.to(K.pt, { y:84, duration:0.2, yoyo:true, repeat:1, stagger:0.06, ease:'sine.inOut' }, 5.4);
drawOn(tl, H.beam, 6.0, 0.5);
tl.to(H.beam, { opacity:0.3, duration:0.4 }, 6.6)
  .to(H.d1.map(d => d._bd), { attr:{ stroke:C.hash }, duration:0.15, yoyo:true, repeat:1, stagger:0.06 }, 6.5)
  .to(H.len, { opacity:1, duration:0.4 }, 7.0)
  .fromTo(H.len, { scale:0.6 }, { scale:1, transformOrigin:'100% 50%', duration:0.5, ease:'back.out(1.7)' }, 7.0)
  .to(K.pt.slice(4), { opacity:0.3, duration:0.3 }, 8.0).to(K.pt.slice(4), { opacity:1, duration:0.3 }, 8.8);
drawOn(tl, H.beam, 8.4, 0.5);
tl.to(H.beam, { opacity:0.3, duration:0.4 }, 9.0)
  .to(H.d1, { scale:1.08, transformOrigin:'50% 50%', duration:0.2, yoyo:true, repeat:1, stagger:0.03 }, 8.9);

// b3 10.3 — 한 글자만 바뀌어도 지문은 완전히 달라진다
L('b3', 10.3);
tl.to(H.l2, { opacity:1, duration:0.3, stagger:0.03 }, 10.3)
  .to(H.l2[9]._bd, { attr:{ stroke:C.fg, 'stroke-width':5 }, duration:0.3 }, 10.8);
pop(H.l2[9], 10.8, 2, 1.2);
tl.to(H.tick, { opacity:1, duration:0.3 }, 11.3)
  .to(H.d2, { opacity:1, duration:0.2, stagger:0.04, ease:'power3.out' }, 11.5)
  .fromTo(H.d2, { y:520 }, { y:548, duration:0.3, stagger:0.04, ease:'power3.out' }, 11.5)
  .to(H.ne, { opacity:1, duration:0.3 }, 12.4)
  .fromTo(H.ne, { scale:0.4 }, { scale:1, transformOrigin:'50% 50%', duration:0.4, ease:'back.out(1.7)' }, 12.4);
H.d1.forEach((d, k) => tl.to([d, H.d2[k]], { y:'-=10', duration:0.15, yoyo:true, repeat:1 }, 12.6 + k * 0.06));

// b4 14.2 — 같은 지문의 두 문서 = 충돌
L('b4', 14.2);
tl.to([...H.l2, ...H.d2, H.tick, H.ne], { opacity:0.3, duration:0.4 }, 14.2)
  .to(H.cards.map(c => c.g), { opacity:1, duration:0.5, stagger:0.15 }, 14.3);
H.cards.forEach((c, i) => c.ar.forEach((a, j) => drawOn(tl, a, 15.0 + i * 0.4 + j * 0.15, 0.6)));
tl.to(H.md5.hb[0], { attr:{ 'stroke-width':6 }, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 16.8)
  .to(H.sha1.hb[0], { attr:{ 'stroke-width':6 }, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 17.2)
  .to(H.sha2.hb, { attr:{ 'stroke-width':6 }, duration:0.3, yoyo:true, repeat:3, stagger:0.15, ease:'sine.inOut' }, 17.6)
  .to(H.d1, { opacity:0.6, duration:0.3, yoyo:true, repeat:1, stagger:0.02 }, 19.0);
