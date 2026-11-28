// 08-mla: 타임라인 b7~b8 · finish
// b7 30.9 — 생성 박자 0.25s 로 계속 쌓임, 줄이 A 끝(1250)까지 → 33.5 빨강+흔들림
T('b7', 30.9);
tl.to(E.rowF, { attr:{ width:1100 }, duration:1.2 }, 30.9);
for (let k = 8; k < 24; k++) { const t = 30.9 + (k - 8) * 0.25;
  tl.set(E.lat[k], { opacity:1 }, t).fromTo(E.lat[k], { attr:{ y:LY - 30 } }, { attr:{ y:LY }, duration:0.2, ease:'power2.out', immediateRender:false }, t)
    .to(E.chips[k % 6], { opacity:1, duration:0.1 }, t).to(E.chips[k % 6], { opacity:0, duration:0.1 }, t + 0.22); }
tl.to(E.rowF, { attr:{ stroke:C.red, 'stroke-dasharray':'0 0' }, duration:0.3 }, 33.5)
  .to(E.row, { x:'+=8', duration:0.05, yoyo:true, repeat:5, ease:'none' }, 33.6)
  .to(E.rowF, { opacity:0.6, duration:0.4, yoyo:true, repeat:2, ease:'sine.inOut' }, 34.2);
// b8 35.8 — grow-arrow, 간격 좁혀 더 쌓기 ×3, M 35→42, 38.8 줄 전체가 A 상단(y200)으로
T('b8', 35.8);
tl.to(E.grow, { opacity:1, duration:0.3 }, 35.8)
  .to(E.grow, { x:1250, duration:0.3, yoyo:true, repeat:7, ease:'sine.inOut' }, 36.1);
const NX = k => 170 + k * 22.5;
for (let s = 0; s < 3; s++) { const t = 36.0 + s * 0.9, n = 24 + s * 8;
  tl.to(E.lat.slice(0, n), { attr:{ x:k => NX(k) * (1 - 0) , width:16 }, duration:0.4 }, t);
  for (let k = n; k < n + 8; k++) tl.set(E.lat[k], { attr:{ x:NX(k), width:16 }, opacity:1 }, t + 0.4 + (k - n) * 0.05); }
meterTo(tl, M, 0.42, 36.2, 2.4);
tl.to(E.row, { y:-620, duration:0.8 }, 38.8)
  .to([E.kv, E.big, E.cp, E.arc, ...E.unf, ...E.links], { opacity:0, duration:0.5 }, 38.8)
  .to(E.grow, { y:228, duration:0.8 }, 38.8)
  .to(E.heads, { y:'+=300', opacity:0.35, duration:0.8 }, 38.8).to(E.mla, { opacity:0.3, duration:0.6 }, 38.8)
  .to(E.grow, { opacity:0.4, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 39.7);
T('end', 39.8);
finish(tl, 41.3, [[0, 'ask'], [4.9, 'fold'], [10.3, 'unfold'], [15.2, 'small'], [20.1, '93'], [26.0, '576'], [30.9, 'stack'], [35.8, 'grow']]);
