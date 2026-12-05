// 08-tls13: A 영역 1 — 07 부품 카드 4장(같은 모양)·점선 틀·평문 줄 + 악수 그림 틀(기둥·줄)
const H8 = { pt:[], lane:[], arr:[], chip:[], ic:{} };
const a0 = $('L-a0'), a1 = $('L-a1'), a2 = $('L-a2'), LT = $('L-top'), defs = document.querySelector('defs');
const tx = (p, s, x, y, col, fs, o = {}) => { const e = el('text', Object.assign({ x, y, fill:col, 'font-size':fs, class:'mono',
  'text-anchor':'middle' }, o), p); e.textContent = s; return e; };
const grad = (id, c0, c1, u) => { const g = el('linearGradient', { id, gradientUnits:'userSpaceOnUse', x1:u[0], y1:u[1], x2:u[2], y2:u[3] }, defs);
  el('stop', { offset:'0', 'stop-color':c0 }, g); el('stop', { offset:'1', 'stop-color':c1 }, g); return `url(#${id})`; };
// 부품 아이콘 (07 과 같은 그림). k: 0 ECDH 1 SIG 2 SHA-256 3 AES
function partIcon(p, k, cx, cy, col) { const ic = el('g', {}, p);
  if (k === 0) { el('path', { d:`M${cx - 30} ${cy - 90}Q${cx - 110} ${cy} ${cx - 30} ${cy + 90}M${cx - 30} ${cy - 90}Q${cx + 40} ${cy - 40} ${cx + 100} ${cy - 85}M${cx - 30} ${cy + 90}Q${cx + 40} ${cy + 40} ${cx + 100} ${cy + 85}`,
    fill:'none', stroke:col, 'stroke-width':5 }, ic);
    el('circle', { cx:cx - 62, cy, r:11, fill:C.A }, ic); el('circle', { cx:cx + 60, cy:cy - 66, r:11, fill:C.B }, ic); }
  if (k === 1) { el('rect', { x:cx - 75, y:cy - 95, width:150, height:190, rx:12, fill:C.card2, stroke:col, 'stroke-width':4 }, ic);
    for (let j = 0; j < 3; j++) el('rect', { x:cx - 50, y:cy - 65 + 28 * j, width:100, height:8, rx:4, fill:col, opacity:0.5 }, ic);
    el('path', { d:`M${cx - 50} ${cy + 55}q15 -30 25 0t25 0t25 0t25 -10`, fill:'none', stroke:col, 'stroke-width':5 }, ic); }
  if (k === 2) for (let j = 0; j < 5; j++) el('path', { d:`M${cx - 80 + 8 * j} ${cy + 70 - 6 * j}Q${cx} ${cy - 120 + 22 * j} ${cx + 80 - 8 * j} ${cy + 70 - 6 * j}`,
    fill:'none', stroke:col, 'stroke-width':5, 'stroke-linecap':'round', opacity:1 - 0.12 * j }, ic);
  if (k === 3) for (let j = 0; j < 16; j++) el('rect', { x:cx - 88 + 46 * (j % 4), y:cy - 88 + 46 * ((j / 4) | 0), width:38, height:38,
    rx:6, fill:col, opacity:0.2 + 0.2 * (j % 3) }, ic);
  return ic; }
const PN = [['ECDH', C.P, '32 B'], ['SIG', C.P, 'n=3233'], ['SHA-256', C.hash, '6606…'], ['AES', C.S, 'd530…']];
H8.parts = PN.map(([n, col, v], k) => { const x = 95 + 300 * k, g = el('g', {}, a2);
  el('rect', { x, y:250, width:260, height:370, rx:22, fill:C.card, stroke:col, 'stroke-width':4 }, g);
  el('rect', { x, y:250, width:260, height:370, rx:22, fill:col, opacity:0.06 }, g);
  tx(g, n, x + 130, 310, col, n.length > 4 ? 34 : 40); tx(g, v, x + 130, 585, col, 30, { opacity:0.85 });
  g._ic = partIcon(g, k, x + 130, 455, col); return g; });
H8.frame = el('rect', { x:100, y:670, width:1150, height:240, rx:24, fill:'none', stroke:C.fg, 'stroke-width':3,
  'stroke-dasharray':'14 12', opacity:0.35 }, a1);
H8.ask = tx(a1, '?', 675, 858, C.fg, 96);
H8.links = [C.P, C.P, C.hash, C.S].map((col, k) => el('path', { d:`M${225 + 300 * k} 620L675 670`, fill:'none',
  stroke:grad('h8l' + k, col, C.fg, [0, 620, 0, 670]), 'stroke-width':3, 'stroke-dasharray':'8 8' }, a1));
for (let i = 0; i < 10; i++) H8.pt.push(letter(a2, MSG[i], C.MSG, MX(i), 100));

// 악수 그림 (dia): 클라이언트·서버 기둥 + 5줄. b9 에서 원점 (80,210) 기준 0.55 축소
H8.dia = el('g', {}, a0);
H8.LY = [380, 450, 540, 630, 730];
H8.boxC = el('g', { opacity:0 }, H8.dia); H8.boxS = el('g', { opacity:0 }, H8.dia);
[[H8.boxC, 80, C.A, 'A'], [H8.boxS, 1050, C.B, 'B']].forEach(([g, x, col, w]) => {
  el('rect', { x, y:210, width:220, height:620, rx:22, fill:C.card, stroke:col, 'stroke-width':4 }, g);
  el('rect', { x, y:210, width:220, height:620, rx:22, fill:col, opacity:0.05 }, g);
  avatar(g, w, x + 110, 270); });
H8.guide = H8.LY.map(y => el('line', { x1:300, y1:y, x2:1050, y2:y, stroke:C.line, 'stroke-width':2, 'stroke-dasharray':'6 8', opacity:0 }, H8.dia));
// 줄 화살표: 0 C→S, 1 S→C, 2 S→C, 3 양쪽, 4 통로
const AB = grad('h8ab', C.A, C.B, [300, 0, 1050, 0]), BA = grad('h8ba', C.B, C.A, [300, 0, 1050, 0]);
[[0, 1], [1, -1], [2, -1], [3, 1]].forEach(([k, d]) => H8.arr.push(el('path', { d:d > 0 ? `M304 ${H8.LY[k]}H1040` : `M1046 ${H8.LY[k]}H310`,
  fill:'none', stroke:d > 0 ? AB : BA, 'stroke-width':5, 'marker-end':'url(#ah)', pathLength:1, opacity:0 }, H8.dia)));
H8.back = el('path', { d:`M1046 ${H8.LY[3] + 20}H310`, fill:'none', stroke:BA, 'stroke-width':5, 'marker-end':'url(#ah)', pathLength:1, opacity:0 }, H8.dia);
H8.tun = el('rect', { x:300, y:H8.LY[4] - 34, width:0, height:68, fill:C.S, opacity:0.14 }, H8.dia);
H8.tunL = [-34, 34].map(d => el('line', { x1:300, y1:H8.LY[4] + d, x2:300, y2:H8.LY[4] + d, stroke:C.S, 'stroke-width':3 }, H8.dia));
// 줄 칩 (카드가 날아와 붙는 자리) 300×70, 가운데 x675
[[0, 0], [0, 1], [1, 2], [2, 3], [3, 4]].forEach(([k, r]) => { const [n, col, v] = PN[k], y = H8.LY[r] - 35, g = el('g', { opacity:0 }, H8.dia);
  el('rect', { x:525, y, width:300, height:70, rx:14, fill:C.card2, stroke:col, 'stroke-width':3 }, g);
  el('rect', { x:525, y, width:300, height:70, rx:14, fill:col, opacity:0.1 }, g);
  tx(g, n, 545, y + 46, col, 30, { 'text-anchor':'start' });
  tx(g, k === 0 ? (r ? 'B·32 B' : 'A·32 B') : k === 3 ? '' : '', 805, y + 46, col, 26, { 'text-anchor':'end', opacity:0.8 });
  const ic = partIcon(g, k, 770, y + 35, col); gsap.set(ic, { scale:0.25, svgOrigin:`770 ${y + 35}` });
  if (k === 0) gsap.set(ic, { opacity:0 });
  g._k = k; g._y = y; H8.chip.push(g); });
