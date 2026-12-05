// 09-shor: 타임라인 1 (b1~b4). 시작초 = SCRIPT 09
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const L = (n, t) => tl.addLabel(n, t);
const pop = (o, t, s = 1.15, r = 1) => tl.to(o, { scale:s, transformOrigin:'50% 50%', duration:0.2, yoyo:true, repeat:r, ease:'back.out(1.7)' }, t);
const shake = (o, t) => tl.to(o, { x:'+=6', duration:0.05, yoyo:true, repeat:5, ease:'none' }, t);
const G9 = H8.G, R9 = H8.R;

// b1 0.0 — 1994 쇼어: 08 악수 그림이 접히고 양자컴퓨터가 두 문제를 겨눈다
L('b1', 0);
railTo(tl, R9, 1994, 0, 0.8);
tl.to([H8.dia, ...H8.pl], { opacity:0, duration:0.4, ease:'power2.in' }, 0)
  .to(H8.bar, { opacity:0.35, duration:0.4 }, 0).to(H8.pt, { opacity:0.5, duration:0.4 }, 0.2)
  .fromTo(Q9.qc, { opacity:0, scale:0.9 }, { opacity:1, scale:1, svgOrigin:'400 500', smoothOrigin:false, duration:0.6, ease:'power3.out' }, 0.2)
  .to(Q9.shor, { opacity:1, duration:0.4 }, 0.8)
  .to(Q9.qb, { attr:{ 'fill-opacity':0.85 }, duration:0.25, yoyo:true, repeat:5, stagger:{ each:0.04, grid:[5, 5], from:'center' }, ease:'sine.inOut' }, 0.8);
Q9.beam.forEach((p, k) => drawOn(tl, p, 0.4 + 0.3 * k, 0.6, 'power2.out'));
shake(H8.cards[0], 3.2); shake(H8.cards[1], 3.6);
tl.to(Q9.links, { opacity:0.9, duration:0.3, yoyo:true, repeat:3, stagger:0.02 }, 4.0)
  .to(Q9.beam, { attr:{ 'stroke-width':10 }, duration:0.3, yoyo:true, repeat:3 }, 4.4);

// b2 6.4 — RSA·DH·ECC 한꺼번에 대상
L('b2', 6.4);
tl.to(H8.pt, { opacity:0, duration:0.3 }, 6.4).to(Q9.pk, { opacity:1, duration:0.4, stagger:0.25, ease:'power3.out' }, 6.5)
  .from(Q9.pk, { y:-20, duration:0.4, stagger:0.25, ease:'power3.out' }, 6.4)
  .to(Q9.pkL, { opacity:0.8, duration:0.4, stagger:0.25 }, 6.8)
  .to(Q9.pk.map(g => g._bd), { attr:{ 'stroke-width':6 }, duration:0.25, yoyo:true, repeat:3, stagger:0.2 }, 8.2)
  .to(Q9.qb, { scale:1.12, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3, stagger:{ each:0.02, from:'end' } }, 9.0);

// b3 11.3 — P 막대 바닥으로: 카드 빨강 ✕, 칩 ✕
L('b3', 11.3);
tl.to(H8.cards.map(c => c._bd), { attr:{ stroke:C.red }, duration:0.3 }, 11.3)
  .to(Q9.cx, { opacity:1, duration:0.3, stagger:0.15 }, 11.4)
  .to(Q9.pk.map(g => g._bd), { attr:{ stroke:C.red }, duration:0.3, stagger:0.1 }, 11.6)
  .to(Q9.pk.map(g => g._x), { opacity:1, duration:0.3, stagger:0.1 }, 11.6)
  .to(Q9.pkL, { attr:{ stroke:C.red }, opacity:0.5, duration:0.3 }, 11.6);
pop(Q9.cx, 11.6, 1.3);
gaugeGhost(tl, G9, 'P', 128, 12.2);
tl.to(G9.P.fill, { attr:{ fill:C.red }, duration:0.2 }, 12.2);
shake(G9.g, 12.3);
gaugeTo(tl, G9, 'P', 0, 12.8, 1.0);
tl.to(Q9.xP, { opacity:1, duration:0.3 }, 13.6);
pop(Q9.xP, 13.7, 1.3);
tl.to(Q9.beam, { opacity:0.5, duration:0.3, yoyo:true, repeat:1 }, 14.2);

// b4 15.7 — 비밀키는 그로버로 절반: S 256 → 128
L('b4', 15.7);
tl.to(Q9.grv, { opacity:1, duration:0.4 }, 15.7)
  .to(Q9.aes.map(o => o.g), { opacity:1, duration:0.4, stagger:0.15, ease:'power3.out' }, 15.8)
  .to([...Q9.pk, ...Q9.pkL], { opacity:0.35, duration:0.4 }, 15.8).to(H8.bar, { opacity:0, duration:0.3 }, 15.7);
Q9.aes.forEach((o, k) => { const c = { v:0 };
  tl.to(o.f, { attr:{ width:BW * o.v / 256 }, duration:0.9, ease:'power3.out' }, 16.2 + 0.2 * k)
    .to(c, { v:o.v, duration:0.9, onUpdate:() => { o.t.textContent = Math.round(c.v); } }, 16.2 + 0.2 * k); });
gaugeGhost(tl, G9, 'S', 256, 18.4);
shake(G9.g, 18.5);
gaugeTo(tl, G9, 'S', 128, 18.9, 1.2);
tl.to(Q9.qb, { attr:{ 'fill-opacity':0.7 }, duration:0.3, yoyo:true, repeat:5, stagger:{ each:0.03, from:'edges' } }, 19.4)
  .to(Q9.aes.map(o => o.f), { opacity:0.55, duration:0.3, yoyo:true, repeat:3 }, 20.4);
