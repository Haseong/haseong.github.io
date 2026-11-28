// 09-quant-moe: 밀도 보강 타임라인 (tl1 뒤에 로드)
const QA = E.qn.flat();
// b1 — 오른쪽 열·아래 줄 깔림 (16bit 전부)
tl.to(E.qcol, { opacity:1, duration:0.4 }, 0.2)
  .to(QA, { opacity:0.75, duration:0.2, stagger:0.004 }, 0.3)
  .to(E.wrow, { opacity:0.9, duration:0.25, stagger:0.02 }, 0.4);
// b2 — 16→8→4: 각 숫자 칸 뒤쪽이 떨어져 나감, 아래 줄 폭 ½·¼
const cut = (from, to, t) => E.qn.forEach((row, r) => tl.to(row.slice(from, to), { opacity:0, y:24, duration:0.5, ease:'power2.in', stagger:0.01 }, t + r * 0.04));
cut(8, 16, 6.4); cut(4, 8, 8.4);
tl.to(E.wrow, { attr:{ width:30 }, duration:0.6 }, 6.4).to(E.wrow, { attr:{ width:15 }, duration:0.6 }, 8.4);
// b3 — ×4: 남은 칸 4개 묶음이 4배로 늘어남(같은 자리에 숫자 4개)
tl.to(E.qn.flatMap(row => row.slice(0, 4)), { attr:{ fill:C.green }, duration:0.3 }, 10.5)
  .to(E.wrow, { attr:{ width:58 }, opacity:1, duration:0.6, stagger:0.02 }, 11.0)
  .to(E.wrow.map(r => r), { attr:{ fill:C.card2, stroke:C.green } }, 11.0);
// 칸 4개 = 숫자 4개: 행마다 4묶음 다시 켜기 (4bit ×4)
E.qn.forEach((row, r) => [4, 8, 12].forEach((s, j) => tl.set(row.slice(s, s + 4), { y:0, attr:{ fill:C.green } }, 11.3)
  .to(row.slice(s, s + 4), { opacity:0.75, duration:0.25 }, 11.4 + j * 0.25 + r * 0.03)));
// 정확도 경고: 13.0 맨 아래 행 red
tl.to(E.qn[5], { attr:{ fill:C.red }, duration:0.3 }, 13.4).to(E.qn[5], { attr:{ fill:C.green }, duration:0.3 }, 14.6);
// b4 — MoE: 오른쪽 열은 라우터 자리로 비켜 흐림, 아래 줄 = 전문가 16개 색칸
tl.to([E.qcol, ...QA], { opacity:0.12, duration:0.5 }, 15.2)
  .to(E.wrow, { attr:{ fill:'url(#hatch)', stroke:C.steel }, duration:0.4 }, 15.4);
// b5 — 토큰마다 일부 전문가만: 아래 줄 2칸씩 cyan
[[1, 6], [3, 10], [0, 13]].forEach(([a, b], k) => { const t = 20.9 + k * 1.6;
  tl.to([E.wrow[a], E.wrow[b]], { attr:{ stroke:C.cyan, 'stroke-width':5 }, duration:0.2 }, t)
    .to([E.wrow[a], E.wrow[b]], { attr:{ stroke:C.steel, 'stroke-width':2 }, duration:0.3 }, t + 1.2); });
// b7 — 전원 메모리에 대기: 아래 줄 전부 red 점멸
tl.to(E.wrow, { attr:{ stroke:C.red }, duration:0.3, stagger:0.02 }, 31.6)
  .to(E.wrow, { opacity:0.5, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 32.4);
// b8 — 한 토큰씩: 아래 줄은 흐리게 남기고 오른쪽 열은 토큰 칸 줄(1.2s 박자)로, 끝 1.5s 에 퇴장
tl.to(E.wrow, { opacity:0.25, attr:{ stroke:C.steel }, duration:0.5 }, 36.3)
  .to([E.qcol], { opacity:0.6, duration:0.4 }, 36.3)
  .to(QA, { opacity:0, duration:0.3 }, 36.3);
E.tick9 = [0,1,2,3].map(k => el('rect', { x:950, y:380 + k * 92, width:270, height:72, rx:10, fill:C.card, stroke:C.cyan, 'stroke-width':2, opacity:0 }, $('L-a1')));
E.tick9.forEach((r, k) => tl.to(r, { opacity:k < 3 ? 0.9 : 0.4, duration:0.3 }, 37.0 + k * 1.2));
tl.to([...E.wrow, E.qcol, ...E.tick9], { opacity:0, duration:0.5 }, 40.3);
