// 15-recap: 연대표 카드 8장 + 9번째 빈 칸 (design/15-recap.md). 13 의 K·tx·chip·grad·a0~LT 를 그대로 쓴다
const RC = { cards:[], pics:[], yrs:[], g:el('g', {}, a2) };
const CX = k => 132 + 134 * k;   // 카드 중심 x (폭 124, 간격 134)
const YRS = [1945, 1949, 1976, 1977, 1985, 2001, 2024, 2026];
const COL = [C.S, C.S, C.P, C.P, C.P, C.S, C.P, C.P];
for (let k = 0; k < 9; k++) {
  const g = el('g', {}, RC.g), last = k === 8;
  g._bd = el('rect', { x:0, y:0, width:124, height:260, rx:16, fill:C.card2, stroke:last ? C.mute : COL[k], 'stroke-width':3,
    'stroke-dasharray':'9 8', opacity:0.5 }, g);
  g._fl = el('rect', { x:0, y:0, width:124, height:260, rx:16, fill:last ? 'none' : COL[k], opacity:0 }, g);
  gsap.set(g, { x:CX(k) - 62, y:260 }); RC.cards.push(g);
  if (!last) { RC.yrs.push(tx(RC.g, YRS[k], CX(k) - 14, 236, C.dim, 22)); RC.pics.push(el('g', {}, g)); }
}
const P = RC.pics;
// 0 회전자 창 3개 (A A A) + 회전자 몸통 — 1945 에니그마
for (let j = 0; j < 3; j++) { el('rect', { x:6 + 38 * j, y:36, width:34, height:200, rx:10, fill:C.card, stroke:C.line, 'stroke-width':3 }, P[0]);
  el('rect', { x:6 + 38 * j, y:48, width:34, height:48, rx:8, fill:C.card2, stroke:C.S, 'stroke-width':3 }, P[0]);
  tx(P[0], 'A', 23 + 38 * j, 73, C.S, 28);
  for (let n = 0; n < 5; n++) el('line', { x1:12 + 38 * j, y1:120 + n * 24, x2:34 + 38 * j, y2:132 + n * 24 - (j % 2) * 20, stroke:C.line, 'stroke-width':2 }, P[0]); }
// 1 열쇠 (세로) — 1949 비밀키
const k1 = keyIcon(P[1], C.S, 0, 0, 1.0); k1.setAttribute('transform', 'translate(108 16) rotate(90) scale(1.0)');
// 2 자물쇠 — 1976 공개키(디피–헬만)
lockIcon(P[2], C.P, 14, 40, 1.2); tx(P[2], 'g p', 62, 218, C.P, 26);
// 3 RSA p×q — 1977
tx(P[3], 'RSA', 62, 70, C.P, 36); tx(P[3], 'p×q', 62, 128, C.P, 30); tx(P[3], 'n', 62, 186, C.P, 40);
el('line', { x1:30, y1:156, x2:94, y2:156, stroke:C.P, 'stroke-width':3 }, P[3]);
// 4 타원곡선 — 1985
el('path', { d:'M14 232C34 196 48 170 56 150C66 126 62 96 44 92C24 90 22 128 44 144C70 162 96 110 112 30', fill:'none',
  stroke:C.P, 'stroke-width':5 }, P[4]);
[[44, 144], [100, 70], [20, 220]].forEach(([x, y]) => el('circle', { cx:x, cy:y, r:8, fill:C.P }, P[4]));
// 5 DES → AES — 2001
RC.des = tx(P[5], 'DES', 62, 60, C.S, 34); tx(P[5], '↓', 62, 128, C.fg, 44); RC.aes = tx(P[5], 'AES', 62, 200, C.S, 38);
// 6 격자 — 2024 ML-KEM
for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) el('circle', { cx:20 + 26 * c + r * 4, cy:40 + 32 * r, r:6, fill:C.P }, P[6]);
tx(P[6], 'ML-KEM', 62, 222, C.P, 22);
// 7 자물쇠 두 개 — 2026 하이브리드
lockIcon(P[7], C.P, 22, 20, 1.0); lockIcon(P[7], C.P, 22, 140, 1.0); tx(P[7], '+', 62, 130, C.fg, 30);
P.forEach(p => gsap.set(p, { opacity:0, transformOrigin:'50% 50%' }));
RC.q = tx(RC.g, '?', CX(8), 390, C.red, 90, { opacity:0 });
gsap.set(RC.cards[8], { opacity:0 });
// 카드 사이 흐름선 (카드 사이 y390 짧은 막대, 앞 색 → 뒤 색 그라데이션)
RC.flow = [];
for (let k = 0; k < 7; k++) { const id = 'gk' + k; grad(id, COL[k], COL[k + 1]);
  RC.flow.push(el("rect", { x:CX(k) + 62, y:387, width:10, height:6, rx:3, fill:`url(#${id})`, opacity:0 }, RC.g)); }
