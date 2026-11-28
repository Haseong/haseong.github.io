// 13-delta: 요소 생성 3 — 밀도 보강: 오른쪽 비교 카드 P1, 아래 Δ 막대 띠, 후반 3:1 격자·KV 막대
const A0b = $('L-a0');
// P1: 비교 작업판 (K·read·V·Δ 가 이 위에서 일어남) → 후반엔 3:1 층 격자
E.p1 = el('rect', { x:900, y:190, width:370, height:372, rx:18, fill:C.card, stroke:C.line, 'stroke-width':2, opacity:0 }, A0b);
// 아래 띠: 토큰별 Δ 크기 막대 (칩 열과 같은 x)
E.strip = el('rect', { x:150, y:586, width:1120, height:104, rx:16, fill:C.card, stroke:C.line, 'stroke-width':2, opacity:0 }, A0b);
E.sBase = el('line', { x1:170, y1:676, x2:1250, y2:676, stroke:C.line, 'stroke-width':2, opacity:0 }, A0b);
E.dBars = [0,1,2,3,4,5].map(i => el('rect', { x:E.insX(i) + 30, y:676, width:60, height:0, rx:6, fill:WC[i], opacity:0.85 }, A0b));
E.sL = tx(A0b, 'Δ', 1220, 630, C.V, 34, 'middle', 0);
// 후반: KV 막대 (전체 vs 하이브리드)
E.kvF = el('rect', { x:260, y:606, width:0, height:26, rx:6, fill:C.vio, opacity:0.45 }, A0b);
E.kvH = el('rect', { x:260, y:644, width:0, height:26, rx:6, fill:C.green }, A0b);
E.kvL = tx(A0b, 'KV', 200, 650, C.vio, 28, 'middle', 0);
// 칩 아래 메모 기록 줄 (토큰별 K·V 대신 메모에 쓴 흔적, 단어색)
E.trace = [0,1,2,3,4,5].map(i => el('rect', { x:E.insX(i) + 6, y:864, width:108, height:40, rx:8, fill:WC[i], opacity:0 }, A0b));
E.traceL = el('line', { x1:150, y1:884, x2:1270, y2:884, stroke:C.cyan, 'stroke-width':3, 'stroke-dasharray':'8 8', opacity:0 }, A0b);
// 3:1 격자 (4행 × [Δ Δ Δ Attn])
E.grid = [];
for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const a = c === 3, g = el('g', { opacity:0 }, A0b);
  el('rect', { x:0, y:0, width:76, height:62, rx:10, fill:C.card2, stroke:a ? C.steel : C.cyan, 'stroke-width':3 }, g);
  tx(g, a ? 'Attn' : 'Δ', 38, a ? 38 : 42, a ? C.steel : C.cyan, a ? 18 : 30, 'middle');
  gsap.set(g, { x:924 + c * 86, y:222 + r * 82 }); E.grid.push(g); }
