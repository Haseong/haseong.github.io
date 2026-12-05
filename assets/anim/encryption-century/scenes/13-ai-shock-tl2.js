// 13-ai-shock: 타임라인 2 (b6~end) + 재생 제어
// b6 33.0 — 미국 기관 공동 성명: AI 발견이 일부 암호에 영향, 즉각 위협은 아님
L('b6', 33.0); fold(3, 4, 33.0); show(4, 33.2);
tl.from(K.docs, { x:'-=40', opacity:0, duration:0.4, stagger:0.1, ease:'power3.out' }, 33.3)
  .from(K.ai6, { opacity:0, duration:0.3, stagger:0.08 }, 33.5)
  .from(K.locks6, { opacity:0, y:'+=20', duration:0.3, stagger:0.05, ease:'power3.out' }, 33.5);
K.ln6.forEach((p, k) => drawOn(tl, p, 35.4 + k * 0.2, 0.7, 'power2.out'));
tl.to(K.ring6, { opacity:1, duration:0.4, stagger:0.2 }, 36.6)
  .to([K.locks6[1], K.locks6[4]], { x:'+=5', duration:0.07, yoyo:true, repeat:5, ease:'none' }, 36.8)
  .to(K.ring6, { attr:{ r:90 }, duration:0.5, yoyo:true, repeat:3, ease:'sine.inOut' }, 38.0)
  .to(K.locks6.filter((_, k) => k !== 1 && k !== 4), { opacity:0.6, duration:0.4, yoyo:true, repeat:1 }, 39.0);

// b7 41.4 — 크롬 2027-03-15 P-256 CA 불신 · 클라우드플레어 2027 완전 전환
L('b7', 41.4); fold(4, 5, 41.4); show(5, 41.6); monTo(13, 42.2);
tl.to(K.R.span, { attr:{ x:K.R.yx(2026), width:K.R.yx(2027) - K.R.yx(2026) }, duration:0.8 }, 42.2)
  .to(K.cert, { scale:1.06, transformOrigin:'150px 100px', duration:0.3, yoyo:true, repeat:1 }, 42.8);
pop(K.x7, 43.8, 0.3);
tl.to(K.cert, { opacity:0.35, duration:0.4 }, 44.1).to(K.d7, { opacity:1, duration:0.4 }, 44.4)
  .to(K.cert, { x:'+=6', duration:0.06, yoyo:true, repeat:5, ease:'none' }, 44.0)
  .to([K.cloud, K.pbar, K.c27], { opacity:1, duration:0.5 }, 46.4).to(K.c27, { scale:1.1, transformOrigin:'50% 50%', yoyo:true, repeat:1, duration:0.4 }, 46.8);
const pg = { v:0 };
tl.to(K.pfill, { attr:{ width:380 }, duration:3.2, ease:'power1.inOut' }, 47.2)
  .to(pg, { v:100, duration:3.2, ease:'power1.inOut', onUpdate:() => { K.pnum.textContent = Math.round(pg.v) + '%'; } }, 47.2)
  .to(K.cloud, { attr:{ 'fill-opacity':0.3 }, duration:0.4, yoyo:true, repeat:1 }, 50.4);

// b8 51.8 — 한 암호학자의 해석: 256비트 타원곡선이 약해졌을 수도 (공식 확인 아님 → 점선·?)
L('b8', 51.8); fold(5, 6, 51.8); show(6, 51.9);
drawOn(tl, K.curve, 52.0, 1.0, 'power2.out');
tl.to(K.curve, { attr:{ 'stroke-dasharray':'0.02 0.015' }, duration:0.01 }, 53.05)
  .to([K.c256, K.qr], { opacity:0.35, duration:0.4 }, 52.2).to(K.c256, { opacity:1, duration:0.4 }, 53.2)
  .to(K.dsh, { opacity:1, duration:0.4 }, 54.2)
  .to(K.qr, { opacity:1, duration:0.4 }, 54.4);
pop(K.q8, 54.6, 0.4);
shakeP(54.0, 5);
tl.to(K.qr, { rotation:40, svgOrigin:'1050 450', duration:3.0, ease:'sine.inOut' }, 55.0)
  .to(K.q8, { opacity:0.55, duration:0.5, yoyo:true, repeat:3, ease:'sine.inOut' }, 55.6)
  .to(K.c256, { opacity:0.6, duration:0.5, yoyo:true, repeat:1 }, 56.4);

// b9 58.7 — 어떤 수학도 영원하지 않다 → 언제든 바꿔 끼울 수 있게
L('b9', 58.7); fold(6, 7, 58.7); show(7, 58.9);
tl.to(K.lOld, { x:215, opacity:0.35, duration:0.9, ease:'power2.inOut' }, 60.0)
  .to(K.lNew, { opacity:1, duration:0.2 }, 60.4)
  .fromTo(K.lNew, { y:250 }, { y:330, duration:0.9, ease:'back.out(1.2)' }, 60.4)
  .to(K.slot, { attr:{ stroke:C.P }, duration:0.3, yoyo:true, repeat:1 }, 61.2)
  .to(K.rot9, { opacity:1, duration:0.3 }, 60.2)
  .to(K.rot9, { rotation:720, svgOrigin:'665 296', duration:2.4, ease:'power2.inOut' }, 60.2)
  .to(K.lNext, { opacity:0.25, duration:0.4 }, 59.2).to(K.lNext, { opacity:0.6, duration:0.5 }, 62.0);
pop(K.q9, 62.5, 0.4);
L('end', 64.7);
tl.to(K.q9, { scale:1.12, transformOrigin:'50% 50%', duration:0.35, yoyo:true, repeat:1, ease:'sine.inOut' }, 63.4)
  .to(K.lNew._body, { attr:{ 'fill-opacity':0.35 }, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 64.6)
  .to(K.lNext, { opacity:0.4, duration:0.35, yoyo:true, repeat:1 }, 65.0);

finish(tl, 66.2, [[0, 'rsa260'], [7.9, 'threshold'], [14.8, 'lattice'], [20.7, 'cirg'], [27.6, 'nsa'],
  [33.0, 'statement'], [41.4, 'deadline'], [51.8, 'opinion'], [58.7, 'agility']]);
