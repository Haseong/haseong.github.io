// 13-ai-shock: 발표 패널 P1~P4 (카드 80,210 1170×480 안)
const panel = () => { const g = el('g', { opacity:0 }, a2); K.p.push(g); return g; };
K.gPQ = grad('gPQ', C.P, C.qu);

// P1 — AI 에이전트 3 + 사람 1 → RSA-260 (260자리 = 26×10 칸) → p × q
const P1 = panel(); K.ai = []; K.cells = []; K.half = [el('g', {}, P1), el('g', {}, P1)];
for (let k = 0; k < 3; k++) K.ai.push(chip(P1, 'AI', 110, 270 + 92 * k, 130, 70, C.fg, 32));
K.man = el('g', {}, P1);
el('circle', { cx:175, cy:568, r:26, fill:C.card2, stroke:C.fg, 'stroke-width':4 }, K.man);
el('path', { d:'M135 650Q135 604 175 604Q215 604 215 650Z', fill:C.fg, opacity:0.18, stroke:C.fg, 'stroke-width':3 }, K.man);
K.feed = [305, 397, 489, 600].map((y, k) => el('path', { d:`M${k < 3 ? 245 : 220} ${y}C290 ${y} 300 430 336 430`, fill:'none',
  stroke:K.gFP, 'stroke-width':3, 'stroke-dasharray':'8 7', opacity:0 }, P1));
for (let r = 0; r < 10; r++) for (let c = 0; c < 26; c++) {
  K.cells.push(el('rect', { x:350 + c * 26 + (c >= 13 ? 0 : 0), y:300 + r * 26, width:22, height:22, rx:4,
    fill:C.P, 'fill-opacity':0.10, stroke:C.P, 'stroke-width':1.5, opacity:0.35 }, K.half[c >= 13 ? 1 : 0])); }
K.n260 = tx(P1, 'RSA-260', 688, 260, C.P, 38);
K.yrs = tx(P1, '1991 → 2026', 1140, 515, C.dim, 26);
K.pq = [tx(P1, 'p', 519, 655, C.P, 40), tx(P1, '×', 688, 430, C.fg, 64), tx(P1, 'q', 857, 655, C.P, 40)];
gsap.set(K.pq, { opacity:0 });
K.flash = el('rect', { x:346, y:296, width:680, height:264, rx:8, fill:C.white, opacity:0, filter:'url(#glow)' }, P1);
K.kill = el('g', { opacity:0 }, P1);   // 오른쪽 여백: 기록 숫자
tx(K.kill, '35y', 1140, 430, C.dim, 44); el('line', { x1:1080, y1:470, x2:1200, y2:470, stroke:C.dim, 'stroke-width':3 }, K.kill);

// P2 — RSA-260 낮은 기둥 vs RSA-2048 점선 높은 기둥, ×10⁹, 빨강 문턱
const P2 = panel();
K.barLo = el('rect', { x:260, y:560, width:220, height:110, rx:14, fill:C.P, 'fill-opacity':0.25, stroke:C.P, 'stroke-width':4 }, P2);
K.barHi = el('rect', { x:760, y:250, width:220, height:420, rx:14, fill:C.P, 'fill-opacity':0.06, stroke:C.P,
  'stroke-width':4, 'stroke-dasharray':'12 9' }, P2);
tx(P2, 'RSA-260', 370, 615, C.P, 30); tx(P2, 'RSA-2048', 870, 300, C.P, 30);
K.arr = el('path', { d:'M370 545C380 330 560 260 745 265', pathLength:1, fill:'none', stroke:C.fg, 'stroke-width':4,
  'marker-end':'url(#ah)', opacity:0 }, P2);
K.x9 = tx(P2, '×10⁹', 560, 380, C.fg, 60, { opacity:0 });
K.thr = el('g', { opacity:0 }, P2);
el('line', { x1:150, y1:0, x2:1180, y2:0, stroke:C.red, 'stroke-width':4, 'stroke-dasharray':'14 10' }, K.thr);
tx(K.thr, '▼', 1180, -26, C.red, 30); gsap.set(K.thr, { y:240 });
K.hiTicks = [0, 1, 2, 3, 4].map(k => el('line', { x1:990, y1:270 + k * 90, x2:1020, y2:270 + k * 90, stroke:C.P,
  'stroke-width':3, opacity:0.5 }, P2));

// P3/P4 — 격자 점 9×5 ← 양자칩(2026-11). P4: 필요한 규모(점선 거대 틀) ≫, CIRG ✓
const P3 = panel(); K.dots = [];
for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++)
  K.dots.push(el('circle', { cx:140 + 80 * c, cy:280 + 80 * r, r:9, fill:C.P }, P3));
K.lat = [0, 1, 2].map(k => el('line', { x1:140 + k * 80, y1:600, x2:300 + k * 80, y2:280, stroke:C.P, 'stroke-width':2, opacity:0.35 }, P3));
K.qc = el('g', {}, P3);
el('rect', { x:900, y:300, width:300, height:300, rx:28, fill:C.card2, stroke:C.qu, 'stroke-width':4 }, K.qc);
for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++)
  el('circle', { cx:970 + 80 * c, cy:370 + 80 * r, r:22, fill:C.qu, 'fill-opacity':0.25, stroke:C.qu, 'stroke-width':3 }, K.qc);
K.qlab = tx(P3, '2026-11', 1050, 262, C.qu, 30);
K.qline = el('path', { d:'M800 450H890', pathLength:1, fill:'none', stroke:K.gPQ, 'stroke-width':5, 'marker-end':'url(#ah)', opacity:0 }, P3);
K.big = el('rect', { x:900, y:300, width:300, height:300, rx:28, fill:C.qu, 'fill-opacity':0.04, stroke:C.qu,
  'stroke-width':4, 'stroke-dasharray':'14 10', opacity:0 }, P3);
K.gg = tx(P3, '≫', 1030, 340, C.qu, 64, { opacity:0 });
K.cirg = chip(P3, 'CIRG', 120, 612, 170, 64, C.fg, 30); gsap.set(K.cirg, { opacity:0 });
K.ok4 = tx(P3, '✓', 330, 644, C.green, 56, { opacity:0 });
