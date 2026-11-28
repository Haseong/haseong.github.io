// 05-memory-wall: 밀도 보강 타임라인 (tl1 뒤, tl2 앞)
// b1 — 아래 띠 깔림: 디코드마다 W·KV 전부 읽음 (04 끝 그림이 아래로 요약)
tl.to(E.dband, { opacity:1, duration:0.4 }, 0.1)
  .to(E.dW, { opacity:0.9, duration:0.4 }, 0.2)
  .to(E.dK, { opacity:0.9, duration:0.4 }, 0.3)
  .to(E.dU, { opacity:0.3, duration:0.4 }, 0.4)
  .to(E.hcol, { opacity:0.6, duration:0.4 }, 0.3)
  .to(E.hc.slice(0, 2), { opacity:0.5, duration:0.3, stagger:0.1 }, 0.5)
  .to([E.dW, E.dK], { opacity:0.5, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 1.6);
// b2 — HBM: 칸 기둥 4층이 켜짐
tl.to(E.hc.slice(0, 4), { opacity:1, duration:0.3, stagger:0.12 }, 5.0);
// b3 — 곱셈: × 기호, 칸이 늘어남
tl.to(E.dX, { opacity:1, duration:0.4, stagger:0.3 }, 10.4)
  .to(E.dU, { opacity:1, duration:0.4 }, 11.0)
  .to(E.dEq, { opacity:1, duration:0.4 }, 11.8)
  .to(E.hc.slice(4, 8), { opacity:1, duration:0.3, stagger:0.15 }, 11.2);
// b4 — 모델 × 길이 × 사람 각각 강조할 때 칸이 더 늘어 꽉 참 → 맨 위 red
[E.dW, E.dK, E.dU].forEach((g, k) => tl.to(g, { scale:1.06, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 15.2 + 1.1 * k));
tl.to(E.hc.slice(8), { opacity:1, duration:0.3, stagger:0.25 }, 15.6)
  .to(E.hc.slice(10).map(r => r), { attr:{ stroke:C.red }, duration:0.3 }, 18.4);
// b5 — 공급표가 위를 덮으면 띠 내용은 흐리게, 칸 기둥은 퇴장. b6 에서 띠 카드는 수요/공급 막대 판으로 이어짐
tl.to([E.dW, E.dK, E.dU, ...E.dX, E.dEq], { opacity:0.2, duration:0.5 }, 19.6)
  .to([E.hcol, ...E.hc], { opacity:0, duration:0.5 }, 19.6)
  .to([E.dW, E.dK, E.dU, ...E.dX, E.dEq], { opacity:0, duration:0.4 }, 25.4)
  .to(E.dband, { attr:{ y:700, height:170 }, duration:0.5 }, 25.4)
  .to(E.dband, { opacity:0, duration:0.6 }, 30.2);
// 위쪽 머리띠: 공급표 연도 줄 배경(b5~) — 회사 칩 오른쪽 x380~1270, y90~250
E.hband = el('rect', { x:380, y:90, width:890, height:200, rx:18, fill:C.card, stroke:C.line, 'stroke-width':2, opacity:0 }, $('L-a0'));
E.hb = [0,1,2].map(c => el('rect', { x:410 + 260 * c, y:120, width:220, height:140, rx:14, fill:C.card2, stroke:C.vio,
  'stroke-width':2.5, opacity:0 }, $('L-a0')));
E.hbF = [0,1,2].map(c => el('rect', { x:426 + 260 * c, y:200, width:0, height:40, rx:8, fill:C.vio, opacity:0.8 }, $('L-a0')));
tl.to(E.hband, { opacity:1, duration:0.4 }, 19.8)
  .to(E.hb, { opacity:1, duration:0.3, stagger:0.1 }, 20.0)
  .to(E.hbF, { attr:{ width:188 }, duration:0.6, stagger:0.15 }, 20.3)
  .to(E.hbF, { attr:{ fill:C.red }, opacity:0.7, duration:0.3, stagger:0.15 }, 26.3)
  .to([E.hband, ...E.hb, ...E.hbF], { opacity:0.35, duration:0.5 }, 30.4)
  .to([E.hband, ...E.hb, ...E.hbF], { opacity:0, duration:0.6 }, 50.2);
