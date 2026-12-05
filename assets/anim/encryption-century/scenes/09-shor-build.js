// 09-shor: 08 끝 배치 재현(08-tls13-build/-b 를 그대로 로드) + 양자컴퓨터·공개키 칩·그로버 막대·큐비트 막대·HNDL
const Q9 = { qb:[], pk:[], aes:[], qn:[] };
// ── 08 끝 (t=47.2) 그대로: 악수 그림 0.55, 카드 2장, 점선 2줄, 평문 줄 0.35, 주소창 0.5
gsap.set(H8.dia, { scale:0.55, svgOrigin:'80 210' });
gsap.set([...H8.parts, H8.frame, H8.ask, ...H8.links, ...H8.ghost, H8.rt, H8.pM, H8.pC, H8.sweep, H8.bOk, H8.bLock, ...H8.bp], { opacity:0 });
gsap.set([H8.boxC, H8.boxS, ...H8.chip.slice(0, 3), ...H8.keys, H8.cert, H8.ok3, ...H8.cards, H8.tls, H8.rtt], { opacity:1 });
gsap.set([H8.chip[3], H8.chip[4], ...H8.locks, ...H8.fp, ...H8.ok4, H8.tun, ...H8.tunL, H8.rx], { opacity:0.25 });
gsap.set(H8.guide, { opacity:0.8 }); gsap.set(H8.pl, { opacity:0.8 }); gsap.set(H8.bar, { opacity:0.5 });
gsap.set(H8.barLock, { scale:0.55 }); gsap.set(H8.cert, { x:CXC - 20 });
gsap.set(H8.pt, { opacity:0.35 });
gsap.set(H8.tun, { attr:{ width:750 } }); gsap.set(H8.tunL, { attr:{ x2:1050 } });
H8.arr.forEach((p, k) => gsap.set(p, { opacity:k < 3 ? 1 : 0.25 })); gsap.set(H8.back, { opacity:0.25 });
gsap.set([H8.R.dot, H8.R.lab], { attr:{ cx:H8.R.yx(2018), x:H8.R.yx(2018) } }); H8.R.lab.textContent = 2018;

// ── 양자컴퓨터 (계약 09→10): 중심 (400,500) 440×440, 큐비트 5×5
Q9.qc = el('g', { opacity:0 }, a1);
Q9.qcBox = el('rect', { x:180, y:280, width:440, height:440, rx:30, fill:C.card, stroke:C.qu, 'stroke-width':4 }, Q9.qc);
for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++)
  Q9.qb.push(el('circle', { cx:240 + 80 * c, cy:340 + 80 * r, r:22, fill:C.qu, 'fill-opacity':0.25, stroke:C.qu, 'stroke-width':3 }, Q9.qc));
Q9.links = [];
for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++)
  Q9.links.push(el('line', { x1:262 + 80 * c, y1:340 + 80 * r, x2:298 + 80 * c, y2:340 + 80 * r, stroke:C.qu, 'stroke-width':2, opacity:0.35 }, Q9.qc));
Q9.shor = tx(a1, 'Shor', 184, 250, C.dim, 24, { 'text-anchor':'start', opacity:0 });
// 빔: QC → 카드 (qu→P)
const QP = grad('q9b', C.qu, C.P, [620, 0, 760, 0]);
Q9.beam = [375, 635].map(y => el('path', { d:`M622 ${y < 500 ? 420 : 580}C690 ${y < 500 ? 420 : 580} 690 ${y} 756 ${y}`, fill:'none',
  stroke:QP, 'stroke-width':6, pathLength:1, opacity:0, 'marker-end':'url(#ahc)' }, a1));
// 카드 ✕ (1170, 카드 중심 y+16)
Q9.cx = [391, 651].map(y => tx(a2, '✕', 1170, y, C.red, 48, { opacity:0 }));

// ── 공개키 칩 RSA·DH·ECC (y 90~170) + 카드로 점선
Q9.pkL = [];
[['RSA', 180, 0], ['DH', 480, 1], ['ECC', 780, 1]].forEach(([n, x, to]) => { const g = el('g', { opacity:0 }, a2);
  g._bd = el('rect', { x, y:90, width:220, height:80, rx:16, fill:C.card2, stroke:C.P, 'stroke-width':3 }, g);
  el('rect', { x, y:90, width:220, height:80, rx:16, fill:C.P, opacity:0.1 }, g);
  tx(g, n, x + 90, 144, C.P, 38); g._x = tx(g, '✕', x + 185, 146, C.red, 40, { opacity:0 });
  Q9.pk.push(g);
  Q9.pkL.push(el('path', { d:`M${x + 110} 172C${x + 110} 240 ${980 - 60 * (1 - to)} ${to ? 520 : 240} ${980} ${to ? 558 : 298}`, fill:'none',
    stroke:C.P, 'stroke-width':3, 'stroke-dasharray':'8 8', opacity:0 }, a2)); });

// ── 아래 띠 (y 760~900): AES 막대 2개 (0~256, x 330~1230) / 큐비트 추정 막대 2개
const BX = 330, BW = 900;
Q9.grv = tx(a2, 'Grover', 80, 752, C.dim, 24, { 'text-anchor':'start', opacity:0 });
[['AES-128', 128, 770], ['AES-256', 256, 850]].forEach(([n, v, y]) => { const g = el('g', { opacity:0 }, a2);
  tx(g, n, 80, y + 38, C.S, 34, { 'text-anchor':'start' });
  el('rect', { x:BX, y, width:BW, height:54, rx:12, fill:C.card2, stroke:C.line, 'stroke-width':2 }, g);
  for (let k = 1; k < 4; k++) el('line', { x1:BX + BW * k / 4, y1:y - 6, x2:BX + BW * k / 4, y2:y + 60, stroke:C.line, 'stroke-width':2, 'stroke-dasharray':'4 5' }, g);
  const f = el('rect', { x:BX, y, width:0, height:54, rx:12, fill:C.S, opacity:0.85 }, g);
  const gh = el('rect', { x:BX, y, width:BW * v / 256, height:54, rx:12, fill:'none', stroke:C.S, 'stroke-width':3, 'stroke-dasharray':'8 6', opacity:0 }, g);
  const t = tx(g, '', BX + 16, y + 40, C.bg, 32, { 'text-anchor':'start' });
  Q9.aes.push({ g, f, gh, t, v, y }); });
[['2019', 770], ['2025', 850]].forEach(([yr, y]) => { const g = el('g', { opacity:0 }, a2);
  tx(g, yr, 80, y + 38, C.qu, 34, { 'text-anchor':'start' });
  el('rect', { x:BX, y, width:BW, height:54, rx:12, fill:C.card2, stroke:C.line, 'stroke-width':2 }, g);
  const f = el('rect', { x:BX, y, width:0, height:54, rx:12, fill:C.qu, opacity:0.75 }, g);
  const t = tx(g, '', BX + BW - 16, y + 40, C.fg, 32, { 'text-anchor':'end' });
  Q9.qn.push({ g, f, t }); });

// ── B: 이브 상자 사본 2장 (상자 뒤), ⏳ · G: ✕ P
Q9.copies = [-28, -14].map(dy => { const r = el('rect', { x:1345, y:520 + dy, width:490, height:120, rx:16, fill:C.card2,
  stroke:C.E, 'stroke-width':3, 'stroke-dasharray':'10 8', opacity:0 }, H8.B.g); H8.B.g.insertBefore(r, H8.B.stash); return r; });
Q9.wait = tx(H8.B.g, '⏳', 1660, 330, C.E, 40, { opacity:0 });
Q9.xP = tx($('L-meter'), '✕', 1600, 899, C.red, 48, { opacity:0 });
Q9.qbeam = el('path', { d:'M620 640C900 960 1200 640 1340 600', fill:'none', stroke:grad('q9e', C.qu, C.E, [620, 0, 1340, 0]),
  'stroke-width':4, 'stroke-dasharray':'10 8', opacity:0 }, LT);
