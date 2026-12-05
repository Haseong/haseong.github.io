// 08-tls13: A 영역 2 — 기둥 안 결과물(열쇠·인증서·지문·자물쇠)·주소창·TLS 1.2 고스트·전송 묶음·문제 카드 + B·G·R
// 기둥 안: 클라이언트 x중심 190, 서버 x중심 1160
const CXC = 190, CXS = 1160;
H8.keys = [CXC, CXS].map(cx => { const k = keyIcon(H8.dia, C.S, cx - 55, H8.LY[1] - 23, 0.5); gsap.set(k, { opacity:0 }); return k; });
H8.cert = el('g', { opacity:0 }, H8.dia);
el('rect', { x:-40, y:-46, width:80, height:92, rx:8, fill:C.card2, stroke:C.P, 'stroke-width':3 }, H8.cert);
for (let j = 0; j < 3; j++) el('rect', { x:-26, y:-30 + 16 * j, width:52, height:6, rx:3, fill:C.P, opacity:0.5 }, H8.cert);
H8.sig = el('path', { d:'M-26 28q8 -16 13 0t13 0t13 0t13 -6', fill:'none', stroke:C.P, 'stroke-width':4 }, H8.cert);
gsap.set(H8.cert, { x:CXS, y:H8.LY[2] });
H8.ok = [];
const okAt = (x, y) => { const t = tx(H8.dia, '✓', x, y, C.green, 44, { opacity:0 }); H8.ok.push(t); return t; };
H8.ok3 = okAt(CXC + 70, H8.LY[2] + 15);
H8.fp = [CXC, CXS].map(cx => { const g = el('g', { opacity:0 }, H8.dia);
  for (let j = 0; j < 4; j++) el('path', { d:`M${cx - 34 + 6 * j} ${H8.LY[3] + 22 - 4 * j}Q${cx} ${H8.LY[3] - 40 + 14 * j} ${cx + 34 - 6 * j} ${H8.LY[3] + 22 - 4 * j}`,
    fill:'none', stroke:C.hash, 'stroke-width':4, 'stroke-linecap':'round' }, g); return g; });
H8.ok4 = [okAt(CXC + 70, H8.LY[3] + 15), okAt(CXS - 70, H8.LY[3] + 15)];
H8.locks = [CXC, CXS].map(cx => { const l = lockIcon(H8.dia, C.S, cx - 24, H8.LY[4] - 30, 0.6); gsap.set(l, { opacity:0 }); return l; });
H8.sweep = el('rect', { x:300, y:H8.LY[0] - 40, width:16, height:H8.LY[2] - H8.LY[0] + 80, rx:8, fill:C.hash, opacity:0 }, H8.dia);

// 주소창 (점선 틀이 변형): 100,830 1150×90
H8.bar = el('g', { opacity:0 }, a1);
el('rect', { x:100, y:840, width:1150, height:80, rx:40, fill:C.card2, stroke:C.fg, 'stroke-width':3 }, H8.bar);
H8.barLock = lockIcon(H8.bar, C.P, 140, 852, 0.55);
tx(H8.bar, 'https://', 200, 893, C.dim, 32, { 'text-anchor':'start' });
H8.tls = tx(H8.bar, 'TLS 1.3', 1050, 893, C.P, 34, { 'text-anchor':'end', opacity:0 });
H8.rtt = tx(H8.bar, '1-RTT', 1220, 893, C.S, 34, { 'text-anchor':'end', opacity:0 });
H8.blink = el('rect', { x:100, y:840, width:1150, height:80, rx:40, fill:C.P, opacity:0 }, H8.bar);

// TLS 1.2 고스트: 추가 왕복 2개 (점선, b7 에서 r1·r2 로 접힘)
H8.ghost = [790, 810].map((y, k) => el('path', { d:k ? `M1046 ${y}H310` : `M304 ${y}H1040`, fill:'none', stroke:C.mute,
  'stroke-width':4, 'stroke-dasharray':'10 8', 'marker-end':'url(#ah)', opacity:0 }, H8.dia));
H8.rt = tx(H8.dia, '2-RTT', 675, 780, C.mute, 28, { opacity:0 });

// 전송: 평문 묶음 → AES 칩 → 암호문 d530… (07 실제 값) → 서버 MEETATNINE
H8.pM = el('g', { opacity:0 }, H8.dia);
el('rect', { x:0, y:-26, width:150, height:52, rx:10, fill:C.card2, stroke:C.MSG, 'stroke-width':3 }, H8.pM);
tx(H8.pM, 'MEET…', 75, 10, C.MSG, 26);
gsap.set(H8.pM, { x:310, y:H8.LY[4] });
H8.pC = el('g', { opacity:0 }, H8.dia);
el('rect', { x:0, y:-26, width:150, height:52, rx:10, fill:C.card2, stroke:C.CI, 'stroke-width':3 }, H8.pC);
tx(H8.pC, 'd530…', 75, 10, C.CI, 26);
gsap.set(H8.pC, { x:830, y:H8.LY[4] });
H8.rx = tx(H8.dia, 'MEETATNINE', CXS, H8.LY[4] + 62, C.MSG, 26, { opacity:0 });

// 문제 카드 2장 (09 t=0): card 바탕, P 테두리, fg 44px
H8.cards = [['N=p×q', 300], ['gˣ mod p', 560]].map(([s, y]) => { const g = el('g', { opacity:0 }, a2);
  g._bd = el('rect', { x:760, y, width:440, height:150, rx:20, fill:C.card, stroke:C.P, 'stroke-width':4 }, g);
  tx(g, s, 960, y + 91, C.fg, 44); return g; });
// 칩 → 카드 점선: SIG(r3 칩 오른쪽 끝) → 카드1, ECDH(r1 칩) → 카드2. 축소 후 좌표 (80+0.55(x-80), 210+0.55(y-210))
const sx = x => 80 + 0.55 * (x - 80), sy = y => 210 + 0.55 * (y - 210);
H8.pl = [[sy(H8.LY[2]), 375], [sy(H8.LY[0]), 635]].map(([y0, y1], k) => el('path', { d:`M${sx(825)} ${y0}C700 ${y0} 700 ${y1} 760 ${y1}`,
  fill:'none', stroke:C.P, 'stroke-width':3, 'stroke-dasharray':'8 8', opacity:0 }, a2));

// B · G · R
H8.B = stageB();
H8.G = gauge(256, 128);
H8.R = rail(2001);
H8.bp = [C.MSG, C.CI].map((col, k) => { const g = el('g', { opacity:0 }, H8.B.g);
  el('rect', { x:0, y:0, width:130, height:44, rx:10, fill:C.card2, stroke:C.S, 'stroke-width':3 }, g);
  tx(g, 'd530…', 65, 31, C.CI, 24); gsap.set(g, { x:1440, y:150 }); return g; });
H8.bLock = lockIcon(H8.B.g, C.S, 1340, 120, 0.4); gsap.set(H8.bLock, { opacity:0 });
H8.bOk = tx(H8.B.g, '✓', 1780, 300, C.green, 60, { opacity:0 });
