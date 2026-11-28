// 13-delta: 타임라인 1 (b1~b5)
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const T = (l, t) => tl.addLabel(l, t);
const BAD = [3, 4, 9, 13];   // 틀린 smear 조각(띠 1·3·4)
tl.to(E.cur, { opacity:0.2, duration:0.5, yoyo:true, repeat:107, ease:'sine.inOut' }, 0);

// b1 0.0 — Q→K, 메모에 먼저 물어봄
T('b1', 0);
railTo(tl, E.R, 2021, 0);
tl.to(E.R.span, { attr:{ x:E.R.yx(2021), width:E.R.yx(2025) - E.R.yx(2021) }, duration:0.8 }, 0)
  .to([E.qm, E.out, E.qo], { opacity:0, duration:0.4, ease:"power2.in" }, 0)
  .to(E.oldB, { opacity:0, duration:0.6 }, 0)
  .to(E.q.querySelectorAll('rect'), { attr:{ fill:C.K }, duration:0.5 }, 0.2)
  .to(E.qL, { opacity:0, duration:0.3 }, 0.2).to(E.kL, { opacity:1, duration:0.3 }, 0.4)
  .to(E.qa, { attr:{ stroke:C.K }, opacity:1, duration:0.5 }, 0.4)
  .to(E.mbd, { attr:{ stroke:C.dim }, duration:0.5 }, 1.2)
  .to(E.blur, { attr:{ stdDeviation:1.5 }, duration:1.0 }, 1.2)
  .to(E.bands, { opacity:0.6, duration:0.15, yoyo:true, repeat:1, stagger:0.08 }, 2.4)
  .to(E.mbd, { attr:{ stroke:C.white }, duration:0.15, yoyo:true, repeat:1 }, 2.4)
  .to(E.q, { x:'-=14', duration:0.25, yoyo:true, repeat:3, ease:'sine.inOut' }, 3.2);

// b2 5.4 — 읽은 값 vs 새 V → Δ
T('b2', 5.4);
tl.fromTo(E.rd, { opacity:0, x:820 }, { opacity:1, x:900, duration:0.6, ease:'power3.out' }, 5.4)
  .to(E.rdL, { opacity:1, duration:0.3 }, 5.6)
  .fromTo(E.vn, { opacity:0, y:470 }, { opacity:1, y:420, duration:0.5, ease:'power3.out' }, 6.3)
  .to(E.vnL, { opacity:1, duration:0.3 }, 6.4)
  .to(E.dA, { opacity:1, duration:0.4 }, 7.2)
  .to(E.dL, { opacity:1, duration:0.4, ease:'back.out(1.7)' }, 7.4)
  .to(E.b1, { opacity:1, duration:0.4 }, 7.6)
  .to(E.d2, { attr:{ width:380 }, duration:0.7 }, 7.8)
  .to(E.d1, { attr:{ width:40 }, duration:0.5 }, 8.2)
  .to(E.d1L, { opacity:1, duration:0.3 }, 8.7)
  .to(E.dL, { scale:1.2, svgOrigin:'1012 445', duration:0.3, yoyo:true, repeat:3 }, 9.0);

// b3 10.8 — 틀린 칸만 고침 (red 표시 → Δ 날아가 제거)
T('b3', 10.8);
tl.to(E.d2, { attr:{ fill:C.red }, duration:0.3 }, 10.8)
  .to(BAD.map(n => E.smear[n]), { attr:{ 'stroke-width':1.5 }, opacity:0.9, duration:0.3, stagger:0.1 }, 10.8)
  .to(E.blur, { attr:{ stdDeviation:0 }, duration:0.8 }, 11.0);
BAD.forEach((n, j) => { const [x, y] = E.smXY(n), t = 11.6 + j * 0.45;
  tl.set(E.dTok[j], { x:1012, y:470, opacity:1 }, t)
    .to(E.dTok[j], { x, y:y + 10, duration:0.4, ease:'power2.in' }, t)
    .to(E.dTok[j], { opacity:0, duration:0.1 }, t + 0.4)
    .to(E.smear[n], { opacity:0, duration:0.25 }, t + 0.4)
    .to(E.bands[Math.floor(n / 3)], { opacity:0.95, duration:0.3 }, t + 0.4); });
tl.to(E.smear.filter((_, n) => !BAD.includes(n)), { opacity:0.12, duration:0.8 }, 13.6)
  .to(E.bands, { opacity:0.95, duration:0.6 }, 13.8)
  .to(E.mbd, { attr:{ stroke:C.cyan }, duration:0.4 }, 14.2)
  .to(E.d2, { attr:{ fill:C.V, width:40 }, duration:0.5 }, 14.4);

// b4 15.7 — GPU 에서 여러 토큰 한꺼번에
T('b4', 15.7);
railTo(tl, E.R, 2024, 15.7, 0.6);
tl.to([E.br, E.brL], { opacity:1, duration:0.4, ease:'power3.out' }, 15.7)
  .to(E.b2, { opacity:1, duration:0.4 }, 15.9)
  .to(E.tiles, { opacity:1, duration:0.3 }, 16.3)
  .to(E.tiles, { x:(i) => 560 + i * 40, y:E.bandY(5) - 22, duration:0.8, ease:'power2.in' }, 16.8)
  .to(E.tiles, { opacity:0, duration:0.2 }, 17.6)
  .to(E.mbd, { attr:{ stroke:C.white }, duration:0.15, yoyo:true, repeat:1 }, 17.6)
  .to(E.seq, { opacity:0.9, duration:0.2, stagger:0.3 }, 16.4)
  .to(E.par, { opacity:0.9, x:(i) => i * 6, y:(i) => i * 4, duration:0.4 }, 17.6)
  .to(E.b2L, { opacity:1, duration:0.4, ease:'back.out(1.7)' }, 18.0)
  .to([E.br, E.brL], { opacity:0.3, duration:0.5, yoyo:true, repeat:1 }, 18.6);

// b5 20.6 — 게이트: 오래된 내용 빠르게 지움
T('b5', 20.6);
tl.to(E.gates, { opacity:1, duration:0.4, stagger:0.06, ease:'power3.out' }, 20.6)
  .to(E.gL, { opacity:1, duration:0.3 }, 20.8)
  .to(E.gates.slice(0, 3), { attr:{ fill:C.cyan, height:12 }, y:16, duration:0.5 }, 21.8)
  .to(E.bands.slice(0, 3), { opacity:0.15, duration:0.6 }, 22.2)
  .to([E.br, E.brL], { opacity:0, duration:0.4 }, 22.2)
  .to(E.bands.slice(0, 3), { opacity:0.95, duration:0.4, stagger:0.25 }, 23.6)
  .to(E.gates.slice(0, 3), { attr:{ fill:C.dim, height:44 }, y:0, duration:0.4 }, 24.6);
