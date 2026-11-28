// 15-recap: 타임라인 2 (b6~b8) + finish
// b6 24.5 — 06~14 빠르게: 나눠 쓰고·접고·줄이고·미리 써 보고·요약하고·다시 돌리고
T('b6', 24.5);
const VB = { 7:0, 8:1, 9:2, 10:3, 11:3, 12:4, 13:4, 14:5 };   // 아이콘 → 동사칩
for (let i = 6; i <= 14; i++) { const t = 24.5 + (i - 6) * 0.5; go(i, t, 0.45);
  if (VB[i] != null) lit(E.vb[VB[i]], [C.cyan, C.vio, C.steel, C.pink, C.V, C.green][VB[i]], t); }
meterGhost(tl, E.M, 0.52, 28.6, 0.3);
tl.to(E.gh14, { opacity:1, duration:0.3 }, 28.6)
  .to(E.M.ghost, { opacity:0, attr:{ x1:E.M.x0 + E.M.W * 0.26, x2:E.M.x0 + E.M.W * 0.26 }, duration:0.4 }, 28.9);

// b7 29.4 — 오르내린 길 전체: 꺾은선 굵게, M 이 사슬을 다시 훑음 (되감기)
T('b7', 29.4);
tl.to(E.sel, { opacity:0, duration:0.3 }, 29.4)
  .to(E.icBd[14], { attr:{ stroke:C.line }, duration:0.3 }, 29.4)
  .to(E.seg, { attr:{ 'stroke-width':7 }, duration:0.5 }, 29.4)
  .to(E.dots, { attr:{ r:10 }, duration:0.15, yoyo:true, repeat:1, stagger:0.2 }, 29.6);
E.V.forEach((v, i) => meterTo(tl, E.M, v, 29.6 + i * 0.2, 0.2));
tl.to(E.ic, { y:140, duration:0.15, yoyo:true, repeat:1, stagger:0.2 }, 29.6)
  .to(E.top, { opacity:0.4, duration:0.5, yoyo:true, repeat:1 }, 32.8);

// b8 34.3 — 다음 기술은? 단어칩 6개 줄 + 커서 깜빡임
T('b8', 34.3);
tl.to([...E.ic, ...E.num, ...E.seg, ...E.dots, E.gh14, E.base, E.top], { opacity:0.3, duration:0.6 }, 34.3)
  .to([...E.stg, ...E.vb, E.qq], { opacity:0.3, duration:0.6 }, 34.3);
E.ins.forEach((c, i) => tl.to(c, { x:95 + 186 * i, y:770, scale:160 / 96, duration:0.9 }, 34.4 + i * 0.04));
tl.to(E.ins.map(c => c._bd), { attr:{ stroke:(i) => WC[i] }, duration:0.4 }, 35.2)
  .to(E.cur, { x:1225, y:770, attr:{ height:124 }, opacity:1, duration:0.9 }, 34.4)
  .to(E.cur, { opacity:0.1, duration:0.5, yoyo:true, repeat:5, ease:'sine.inOut' }, 35.4);
T('end', 38.3);
finish(tl, 39.8, [[0, 'rnn'], [4.9, 'attn'], [9.3, 'kv'], [14.2, 'hbm'], [19.1, 'q'], [24.5, 'chain'], [29.4, 'path'], [34.3, 'next']]);
