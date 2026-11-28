// 13-delta: 타임라인 2 (b6~b10) + finish
const H = [36, 14, 28, 44, 20, 32, 10, 40, 24];   // 세부 문 열림 높이(고정 값)
// b6 26.0 — KDA: 문을 칸마다 잘게
T('b6', 26.0);
railTo(tl, E.R, 2025, 26.0, 0.6);
tl.to(E.gates, { opacity:0, duration:0.3 }, 26.0)
  .to(E.sub, { opacity:1, duration:0.3, stagger:0.03, ease:'power3.out' }, 26.2);
E.sub.forEach((r, n) => { const h = H[n % 9], y0 = +r.getAttribute('y');
  tl.to(r, { attr:{ height:h, y:y0 + (44 - h) / 2 }, duration:0.5 }, 27.2 + (n % 6) * 0.05)
    .to(r, { attr:{ height:H[(n + 4) % 9], y:y0 + (44 - H[(n + 4) % 9]) / 2 }, duration:0.6 }, 29.0 + (n % 6) * 0.05); });
tl.to(E.gL, { opacity:0, duration:0.3 }, 26.0)
  .to(E.bands, { opacity:(k) => 0.5 + 0.08 * k, duration:0.5, stagger:0.05 }, 27.4)
  .to(E.bands, { opacity:0.95, duration:0.5 }, 30.2);

// b7 31.4 — 고정 메모의 한계: 정확히 꺼내기 실패
T('b7', 31.4);
tl.to([E.rd, E.rdL, E.vn, E.vnL, E.dA, E.dL, E.b1, E.b2], { opacity:0.15, duration:0.5 }, 31.4)
  .to(E.q.querySelectorAll('rect'), { attr:{ fill:C.cyan }, duration:0.4 }, 31.6)
  .to(E.kL, { opacity:0, duration:0.3 }, 31.6).to(E.qL, { opacity:1, duration:0.3 }, 31.8)
  .to(E.qa, { attr:{ stroke:C.cyan }, duration:0.4 }, 31.6)
  .to(E.bands[2], { opacity:0.3, duration:0.6 }, 32.2)
  .to(E.mbd, { attr:{ stroke:C.white }, duration:0.15, yoyo:true, repeat:1 }, 33.0)
  .to([E.out, E.qo], { opacity:1, duration:0.3 }, 33.3)
  .to(E.qm, { opacity:1, duration:0.3, ease:'back.out(1.7)' }, 33.6)
  .to(E.q, { x:'+=6', duration:0.05, yoyo:true, repeat:5 }, 33.8)
  .to(E.qm, { opacity:0.4, duration:0.5, yoyo:true, repeat:3 }, 34.4);

// b8 36.8 — 메모가 층으로 변형, 3:1 스택
T('b8', 36.8);
tl.to([E.rd, E.rdL, E.vn, E.vnL, E.dA, E.dL, E.q, E.qL, E.qa, E.out, E.qo, E.qm, ...E.sub], { opacity:0, duration:0.4, ease:'power2.in' }, 36.8)
  .to(E.memo, { x:200, y:504, scaleX:440 / 140, scaleY:96 / 124, duration:0.6 }, 36.8)
  .set(E.layers[3], { opacity:1 }, 37.4).to(E.memo, { opacity:0, duration:0.2 }, 37.4)
  .fromTo([E.layers[2], E.layers[1]], { y:504, opacity:0 }, { y:(i) => 386 - 118 * i, opacity:1, duration:0.4, stagger:0.15 }, 36.9)
  .fromTo(E.layers[0], { y:120, opacity:0 }, { y:150, opacity:1, duration:0.5, ease:'back.out(1.7)' }, 37.2)
  .to(E.ratio, { opacity:1, duration:0.4, ease:'back.out(1.7)' }, 39.6).to([E.b1, E.b2], { opacity:0, duration:0.4 }, 36.8)
  .to(E.r31, { opacity:1, duration:0.4 }, 39.8)
  .to([E.ch1, E.ch2], { opacity:1, duration:0.4, stagger:0.3 }, 40.4)
  .to(E.layers[0]._r, { attr:{ stroke:C.white }, duration:0.15, yoyo:true, repeat:1 }, 41.2);

// b9 42.7 — KV −75%, ≤×6
T('b9', 42.7);
const kc = { v:0 };
tl.to(E.kvc, { opacity:1, duration:0.3 }, 42.7)
  .to(kc, { v:75, duration:1.4, onUpdate:() => { E.kvc.textContent = 'KV −' + Math.round(kc.v) + '%'; } }, 42.7)
  .to(E.layers.slice(1).map(g => g._r), { attr:{ stroke:C.green }, duration:0.4 }, 43.0)
  .fromTo(E.x6, { opacity:0, scale:0.6, svgOrigin:'1780 155' }, { opacity:1, scale:1, duration:0.5, ease:'back.out(1.7)' }, 44.6)
  .to(E.layers.slice(1).map(g => g._r), { attr:{ stroke:C.cyan }, duration:0.4 }, 45.6)
  .to(E.layers[0], { x:'+=0', scale:1.03, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 46.0);
meterTo(tl, E.M, 0.26, 43.2, 1.2);

// b10 48.6 — 깊이 = 층 수
T('b10', 48.6);
tl.to(E.ruler, { opacity:1, duration:0.5, ease:'power3.out' }, 48.6)
  .to(E.ticks, { attr:{ x2:190 }, duration:0.25, stagger:0.2 }, 49.0)
  .to([E.rl, ...E.ticks], { attr:{ stroke:C.red }, duration:0.3 }, 50.2)
  .to(E.rL, { attr:{ fill:C.red }, duration:0.3 }, 50.2)
  .to(E.layers, { x:'+=6', duration:0.05, yoyo:true, repeat:5 }, 50.5)
  .to(E.ticks, { opacity:0.4, duration:0.4, yoyo:true, repeat:3, stagger:0.1, ease:'sine.inOut' }, 51.2);
T('end', 53.1);

