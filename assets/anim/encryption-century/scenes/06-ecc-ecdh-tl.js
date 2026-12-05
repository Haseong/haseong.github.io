// 06-ecc-ecdh: 타임라인 1 (b1~b4). 05 의 tl 과 겹치지 않게 t6 / L6
const t6 = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const L6 = (n, t) => t6.addLabel(n, t);
const OUT5 = [...H.d1, H.fun, H.funT, H.beam, ...H.cards.map(c => c.g), H.md5.mark, H.sha1.mark, H.sha2.mark, H.cnt,
  K.seal, K.ruler, K.rTxt];

// b1 0.0 — 1985 코블리츠·밀러: 곡선 위의 점
L6('b1', 0);
t6.to([K.R.dot, K.R.lab], { attr:{ cx:K.R.yx(1985), x:K.R.yx(1985) }, duration:0.8 }, 0).set(K.R.lab, { textContent:1985 }, 0.4)
  .to(K.R.span, { attr:{ x:K.R.yx(1985), width:0 }, duration:0.8 }, 0)
  .to(OUT5, { opacity:0, duration:0.5, ease:'power2.in' }, 0.1)
  .to(K.pt, { opacity:0.3, duration:0.5 }, 0.1)
  .to(V.axis, { opacity:1, duration:0.4 }, 0.2)
  .to(V.ecc, { opacity:1, duration:0.4 }, 1.4);
V.curve.forEach(c => drawOn(t6, c, 0.2, 1.6, 'power1.inOut'));
t6.to(V.G, { opacity:1, duration:0.3 }, 1.9).to(V.Gl, { opacity:1, duration:0.3 }, 2.0)
  .fromTo(V.G, { attr:{ r:4 } }, { attr:{ r:14 }, duration:0.4, ease:'back.out(1.7)', immediateRender:false }, 1.9)
  .to(V.curve, { attr:{ 'stroke-width':9 }, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 3.0)
  .to(V.G, { attr:{ r:20 }, duration:0.3, yoyo:true, repeat:5, ease:'sine.inOut' }, 4.6);

// b2 6.9 — G 를 n번 더하기는 쉽다: 2G → 3G → nG. 거꾸로 n 찾기는 어렵다
L6('b2', 6.9);
V.steps.forEach((s, i) => { const t = 6.9 + i * 1.3;
  drawOn(t6, s.ln, t, 0.45); drawOn(t6, s.rf, t + 0.45, 0.35);
  t6.to(s.pt, { opacity:1, duration:0.25 }, t + 0.8).to(s.lb, { opacity:1, duration:0.25 }, t + 0.85)
    .fromTo(s.pt, { attr:{ r:4 } }, { attr:{ r:i === 2 ? 18 : 14 }, duration:0.35, ease:'back.out(1.7)', immediateRender:false }, t + 0.8)
    .to([s.ln, s.rf], { opacity:0.3, duration:0.3 }, t + 1.1); });
t6.to(V.steps[2].lb, { scale:1.2, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 10.8)
  .to(V.nq, { opacity:1, duration:0.4 }, 11.0)
  .fromTo(V.nq, { scale:0.5 }, { scale:1, transformOrigin:'50% 50%', duration:0.5, ease:'back.out(1.7)', immediateRender:false }, 11.0);
// 거꾸로 찾기: 곡선 위를 헤매는 빛 점
const wan = [1, 2, 3, 4, 2, 3].map(n => at(NG[n]));
t6.set(V.tick, { opacity:1, attr:{ cx:wan[0][0], cy:wan[0][1] } }, 11.3);
wan.slice(1).forEach((p, i) => t6.to(V.tick, { attr:{ cx:p[0], cy:p[1] }, duration:0.22, ease:'none' }, 11.3 + i * 0.22));
t6.to(V.tick, { opacity:0, duration:0.2 }, 12.5);

// b3 12.8 — 디피–헬만을 곡선 위에서: ECDH
L6('b3', 12.8);
t6.to([...V.steps.flatMap(s => [s.ln, s.rf, s.pt, s.lb]), V.nq], { opacity:0.2, duration:0.4 }, 12.8)
  .to([V.aG, V.aGl], { opacity:1, duration:0.4, ease:'power3.out' }, 13.0)
  .to([V.bG, V.bGl], { opacity:1, duration:0.4, ease:'power3.out' }, 13.3)
  .to([V.pa, V.pb], { opacity:1, duration:0.2 }, 13.4)
  .to(V.pa, { x:1650, duration:1.2 }, 13.6).to(V.pb, { x:1440, duration:1.2 }, 13.6)
  .to([V.pa, V.pb], { opacity:0, duration:0.3 }, 14.9);
drawOn(t6, V.arA, 14.4, 0.8); drawOn(t6, V.arB, 14.6, 0.8);
t6.to([V.ab, V.abl], { opacity:1, duration:0.4 }, 15.4)
  .fromTo(V.ab, { attr:{ r:4 } }, { attr:{ r:18 }, duration:0.4, ease:'back.out(1.7)', immediateRender:false }, 15.4)
  .to(V.abK, { opacity:1, duration:0.4 }, 15.8)
  .to(V.ab, { attr:{ r:24 }, duration:0.3, yoyo:true, repeat:1, ease:'sine.inOut' }, 16.4);

// b4 17.2 — 2006 Curve25519: 32 B 공개키, 128 비트
L6('b4', 17.2);
t6.to([K.R.dot, K.R.lab], { attr:{ cx:K.R.yx(2006), x:K.R.yx(2006) }, duration:1.0 }, 17.2).set(K.R.lab, { textContent:2006 }, 17.7)
  .to(K.R.span, { attr:{ width:K.R.yx(2006) - K.R.yx(1985) }, duration:1.0 }, 17.2)
  .to(V.c25519, { opacity:1, duration:0.4 }, 17.4)
  .to([...V.axis], { opacity:0.5, duration:0.4 }, 17.4)
  .to(V.panel, { opacity:1, duration:0.4 }, 17.6)
  .to(V.xc, { opacity:1, duration:0.1, stagger:0.06 }, 18.4);
const xv = { v:0 };
t6.to(xv, { v:32, duration:1.9, ease:'none', onUpdate:() => { V.x32.textContent = Math.round(xv.v) + ' B'; } }, 18.4)
  .to(V.xg, { scale:1.06, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 20.6)
  .to(K.G.P.fill, { opacity:0.55, duration:0.35, yoyo:true, repeat:5, ease:'sine.inOut' }, 21.4)
  .to(V.c25519, { fill:C.P, duration:0.3, yoyo:true, repeat:3 }, 22.6);
