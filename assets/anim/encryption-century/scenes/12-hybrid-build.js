// 12-hybrid: 11 끝 배치(막대 띠·LWE 식·ML-KEM 자물쇠·?) + 두 자물쇠·열쇠·B·G·R (design/12-hybrid.md)
const H = {};
const h0 = $('L-a0'), h1 = $('L-a1'), h2 = $('L-a2'), hT = $('L-top');
const HP = (i, j) => [400 + i * 96 - j * 26, 500 + i * 28 + j * 92];
const hIn = (x, y) => x >= 80 && x <= 1270 && y >= 90 && y <= 920;
function htx(p, x, y, s, fs, col, o = {}) { const t = el('text', Object.assign({ x, y, fill:col, 'font-size':fs, class:'mono' }, o), p);
  t.textContent = s; return t; }
H.lat = el('g', { opacity:0.12 }, h0);
for (let i = -16; i <= 16; i++) for (let j = -8; j <= 8; j++) { const [x, y] = HP(i, j); if (!hIn(x, y)) continue;
  [[96, 28], [-26, 92]].forEach(d => { if (hIn(x + d[0], y + d[1])) el('line', { x1:x, y1:y, x2:x + d[0], y2:y + d[1], stroke:C.P, 'stroke-width':1.5, opacity:0.45 }, H.lat); });
  el('circle', { cx:x, cy:y, r:7, fill:C.P }, H.lat); }
// 11 끝: 크기 막대 띠 (0.35)
H.bars = el('g', { opacity:0.35 }, h2);
htx(H.bars, 100, 165, 'X25519', 30, C.dim); el('rect', { x:330, y:120, width:26, height:60, rx:6, fill:C.P }, H.bars);
htx(H.bars, 372, 163, '32 B', 36, C.P); htx(H.bars, 100, 275, 'ML-KEM', 30, C.dim);
el('rect', { x:330, y:230, width:900, height:60, rx:6, fill:C.P }, H.bars);
htx(H.bars, 1214, 272, '1,184 B', 36, C.bg, { 'text-anchor':'end' }); htx(H.bars, 1260, 175, '×37', 56, C.fg, { 'text-anchor':'end' });
H.fm = el('text', { x:100, y:580, 'font-size':60, class:'mono' }, hT);
[['A', C.P], ['·', C.fg], ['s', C.S], [' + ', C.fg], ['e', C.S], [' = ', C.fg], ['b', C.P]].forEach(([s, c]) => {
  el('tspan', { fill:c }, H.fm).textContent = s; });
// 자물쇠 두 개 (X25519 는 b1 에 등장)
H.lkM = lockIcon(h2, C.P, 790, 420, 2.6);
H.lbM = htx(h2, 894, 740, 'ML-KEM', 30, C.dim, { 'text-anchor':'middle' });
H.lkX = lockIcon(h2, C.P, 250, 420, 2.6); gsap.set(H.lkX, { opacity:0 });
H.lbX = htx(h2, 354, 740, 'X25519', 30, C.dim, { 'text-anchor':'middle', opacity:0 });
H.q = htx(hT, 1150, 600, '?', 110, C.red, { 'text-anchor':'middle' });
H.plus = htx(hT, 675, 600, '+', 64, C.fg, { 'text-anchor':'middle', opacity:0 });
// 각 비밀 32 B → 합친 열쇠
H.kX = keyIcon(h1, C.S, 260, 540, 0.6); H.kM = keyIcon(h1, C.S, 800, 540, 0.6); gsap.set([H.kX, H.kM], { opacity:0 });
H.bX = htx(h1, 466, 575, '32 B', 30, C.S, { opacity:0 }); H.bM = htx(h1, 1006, 575, '32 B', 30, C.S, { opacity:0 });
H.mg = [[328, 610, 500, 700], [868, 610, 500, 700]].map(([x1, y1, x2, y2]) => el('path', { d:`M${x1} ${y1}Q${x1} ${y2 - 20} ${x2} ${y2}`,
  pathLength:1, fill:'none', stroke:C.S, 'stroke-width':4, opacity:0 }, h0));
H.key = keyIcon(hT, C.S, 324, 688, 1.6); gsap.set(H.key, { opacity:0 });
// 양자 상자 (깨기 시도) + ✓ ✕
H.qc = el('g', { opacity:0 }, hT);
el('rect', { x:-50, y:-50, width:100, height:100, rx:14, fill:C.card, stroke:C.qu, 'stroke-width':4 }, H.qc);
for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) el('circle', { cx:-26 + 26 * c, cy:-26 + 26 * r, r:8, fill:C.qu, 'fill-opacity':0.25, stroke:C.qu, 'stroke-width':2 }, H.qc);
gsap.set(H.qc, { x:675, y:520 });
H.bmX = el('path', { d:'M640 500L420 330', pathLength:1, fill:'none', stroke:C.qu, 'stroke-width':6, opacity:0, filter:'url(#glow)' }, hT);
H.bmM = el('path', { d:'M710 500L830 330', pathLength:1, fill:'none', stroke:C.qu, 'stroke-width':6, opacity:0, filter:'url(#glow)' }, hT);
H.xX = htx(hT, 354, 400, '✕', 90, C.red, { 'text-anchor':'middle', opacity:0 });
H.xM = htx(hT, 894, 400, '✕', 90, C.red, { 'text-anchor':'middle', opacity:0 });
H.okM = htx(hT, 1030, 220, '✓', 64, C.green, { 'text-anchor':'middle', opacity:0 });
H.okX = htx(hT, 490, 220, '✓', 64, C.green, { 'text-anchor':'middle', opacity:0 });
H.okK = htx(hT, 720, 790, '✓', 64, C.green, { 'text-anchor':'middle', opacity:0 });
// RFC 문서
H.doc = el('g', { opacity:0 }, h1);
el('rect', { x:1040, y:110, width:230, height:340, rx:20, fill:C.card, stroke:C.P, 'stroke-width':4 }, H.doc);
htx(H.doc, 1155, 200, 'RFC', 44, C.P, { 'text-anchor':'middle' }); htx(H.doc, 1155, 270, '10024', 52, C.P, { 'text-anchor':'middle' });
htx(H.doc, 1155, 340, '2026·08', 34, C.fg, { 'text-anchor':'middle' });
for (let k = 0; k < 3; k++) el('rect', { x:1075, y:370 + k * 20, width:160 - k * 30, height:7, rx:3, fill:C.line }, H.doc);
// 와플 10×10 (73칸)
H.waf = el('g', { opacity:0 }, h1); H.wc = [];
for (let n = 0; n < 100; n++) H.wc.push(el('rect', { x:930 + (n % 10) * 34, y:530 + Math.floor(n / 10) * 34, width:28, height:28, rx:5,
  fill:C.card2, stroke:C.line, 'stroke-width':2 }, H.waf));
H.pct = htx(H.waf, 1270, 910, '0%', 48, C.P, { 'text-anchor':'end' });
H.chip = htx(H.waf, 930, 515, 'CLOUDFLARE', 22, C.dim);
// 서명 도장
H.stamp = el('circle', { cx:1080, cy:760, r:70, fill:'none', stroke:C.red, 'stroke-width':5, 'stroke-dasharray':'12 9', opacity:0 }, h2);
H.sq = htx(hT, 1080, 785, '?', 70, C.red, { 'text-anchor':'middle', opacity:0 });
