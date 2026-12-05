// 13-ai-shock: 발표 패널 P5~P9
const doc = (p, x, y, w, h, col) => { const g = el('g', {}, p);
  el('rect', { x:0, y:0, width:w, height:h, rx:14, fill:C.card2, stroke:col, 'stroke-width':3 }, g);
  for (let j = 0; j < 4; j++) el('rect', { x:24, y:h * 0.42 + j * 34, width:w - 48 - (j % 2) * 40, height:9, rx:4, fill:col, opacity:0.35 }, g);
  gsap.set(g, { x, y }); return g; };

// P5 — NSA 2026-12 → RSA·ECC ⇒ ML-KEM
const P5 = panel();
K.nsa = doc(P5, 130, 250, 300, 380, C.fg);
tx(K.nsa, 'NSA', 150, 70, C.fg, 52); tx(K.nsa, '2026-12', 150, 128, C.dim, 28);
K.old5 = [chip(P5, 'RSA', 500, 320, 170, 80, C.P, 34), chip(P5, 'ECC', 500, 480, 170, 80, C.P, 34)];
K.imp = el('path', { d:'M700 440H880', pathLength:1, fill:'none', stroke:C.fg, 'stroke-width':6, 'marker-end':'url(#ah)', opacity:0 }, P5);
K.new5 = lockIcon(P5, C.P, 950, 260, 2.4); gsap.set(K.new5, { opacity:0.25 });
tx(P5, 'ML-KEM', 1046, 535, C.P, 30);
K.x5 = [0, 1].map(k => el('line', { x1:510, y1:330 + k * 160, x2:660, y2:390 + k * 160, stroke:C.dim, 'stroke-width':4, opacity:0 }, P5));

// P6 — 공동 성명: US 문서 3장 · AI 칩 3 → 자물쇠 6 중 2개 영향(빨강 점선 고리, ✕ 아님)
const P6 = panel();
K.docs = [0, 1, 2].map(k => doc(P6, 120 + k * 36, 250 + k * 30, 240, 300, C.fg));
tx(K.docs[2], 'US', 120, 80, C.fg, 52);
K.ai6 = [0, 1, 2].map(k => chip(P6, 'AI', 470, 270 + k * 120, 120, 70, C.fg, 30));
K.locks6 = []; K.ring6 = [];
for (let k = 0; k < 6; k++) { const x = 700 + 190 * (k % 3), y = 280 + 180 * Math.floor(k / 3);
  K.locks6.push(lockIcon(P6, C.P, x, y, 1.2));
  if (k === 1 || k === 4) K.ring6.push(el('circle', { cx:x + 48, cy:y + 62, r:82, fill:'none', stroke:C.red, 'stroke-width':4,
    'stroke-dasharray':'10 8', opacity:0 }, P6)); }
K.ln6 = [[305, 342], [425, 522], [545, 522]].map(([y0, y1]) => el('path', { d:`M595 ${y0}C700 ${y0} 650 ${y1} 694 ${y1}`,
  pathLength:1, fill:'none', stroke:K.gFP, 'stroke-width':3, opacity:0 }, P6));

// P7 — 크롬: 브라우저 창 속 P-256 인증서 ✕ 2027-03-15 · 클라우드플레어: 구름 2027 진행 막대
const P7 = panel();
K.win = el('g', {}, P7);
el('rect', { x:120, y:240, width:560, height:420, rx:18, fill:C.card2, stroke:C.fg, 'stroke-width':3 }, K.win);
el('line', { x1:120, y1:296, x2:680, y2:296, stroke:C.line, 'stroke-width':3 }, K.win);
[150, 178, 206].forEach(x => el('circle', { cx:x, cy:268, r:8, fill:C.mute }, K.win));
el('rect', { x:240, y:254, width:410, height:28, rx:14, fill:C.card, stroke:C.line, 'stroke-width':2 }, K.win);
lockIcon(K.win, C.P, 250, 256, 0.24);
K.cert = el('g', {}, P7);
el('rect', { x:0, y:0, width:300, height:200, rx:14, fill:C.card, stroke:C.P, 'stroke-width':4 }, K.cert);
el('circle', { cx:240, cy:150, r:30, fill:C.P, 'fill-opacity':0.2, stroke:C.P, 'stroke-width':3 }, K.cert);
tx(K.cert, 'P-256', 120, 60, C.P, 44); tx(K.cert, 'CA', 70, 150, C.dim, 34);
gsap.set(K.cert, { x:250, y:340 });
K.x7 = tx(P7, '✕', 498, 400, C.red, 90, { opacity:0 });
K.d7 = tx(P7, '2027-03-15', 400, 610, C.red, 40, { opacity:0 });
K.cloud = el('path', { d:'M800 470a60 60 0 0 1 40-100a80 80 0 0 1 150-20a65 65 0 0 1 120 30a55 55 0 0 1 10 90Z',
  fill:C.P, 'fill-opacity':0.10, stroke:C.P, 'stroke-width':4, opacity:0.3 }, P7);
K.c27 = tx(P7, '2027', 990, 420, C.P, 44, { opacity:0.3 });
K.pbar = el('rect', { x:800, y:530, width:380, height:40, rx:20, fill:C.card2, stroke:C.P, 'stroke-width':3, opacity:0.3 }, P7);
K.pfill = el('rect', { x:800, y:530, width:0, height:40, rx:20, fill:C.P, opacity:0.8 }, P7);
K.pnum = tx(P7, '', 990, 620, C.P, 34);

// P8 — 해석(확정 아님): 점선 타원곡선 256 + 빨강 점선 ? 원
const P8 = panel();
K.curve = el('path', { d:'M220 650C330 560 400 470 430 450C470 425 470 390 430 370C400 355 380 360 360 380C330 410 330 450 360 470C400 490 470 475 430 450M430 450C520 420 640 380 870 330',
  pathLength:1, fill:'none', stroke:C.P, 'stroke-width':5, 'stroke-dasharray':'1 1', opacity:0 }, P8);
K.c256 = tx(P8, '256', 760, 600, C.P, 72, { opacity:0 });
K.qr = el('circle', { cx:1050, cy:450, r:130, fill:C.red, 'fill-opacity':0.05, stroke:C.red, 'stroke-width':5, 'stroke-dasharray':'14 12', opacity:0 }, P8);
K.q8 = tx(P8, '?', 1050, 460, C.red, 150, { opacity:0 });
K.dsh = el('line', { x1:860, y1:600, x2:930, y2:520, stroke:C.red, 'stroke-width':3, 'stroke-dasharray':'8 8', opacity:0 }, P8);

// P9 — 바꿔 끼우기: 슬롯 · RSA 자물쇠 → ML-KEM → 다음(?) · ↻
const P9 = panel();
K.ghost9 = [130, 920].map(x => el('rect', { x, y:260, width:330, height:380, rx:28, fill:'none', stroke:C.mute, 'stroke-width':3, 'stroke-dasharray':'10 10', opacity:0.5 }, P9));
K.slot = el('rect', { x:500, y:260, width:330, height:380, rx:28, fill:C.card2, stroke:C.fg, 'stroke-width':4, 'stroke-dasharray':'14 10' }, P9);
K.lOld = lockIcon(P9, C.P, 585, 330, 2); tx(K.lOld, 'RSA', 40, 128, C.P, 22);
K.lNew = lockIcon(P9, C.P, 585, 330, 2); tx(K.lNew, 'ML-KEM', 40, 128, C.P, 16); gsap.set(K.lNew, { opacity:0 });
K.lNext = lockIcon(P9, C.mute, 1000, 330, 2); // ? 는 몸통 위 gsap.set(K.lNext, { opacity:0 });
K.lNext._sh.setAttribute('stroke-dasharray', '8 8'); K.lNext._body.setAttribute('stroke-dasharray', '8 8');
K.q9 = tx(P9, '?', 1085, 470, C.red, 72, { opacity:0 });
K.rot9 = tx(P9, '↻', 665, 296, C.fg, 52, { opacity:0 });
