// 07-des-to-aes: A 영역 2 — 후보 15장·AES 상자·암호문 바이트·열쇠 3개·막대·부품 카드 + B·G·R
// AES-128 실제 계산 (키 000102…0f, ECB, PKCS7): MEETATNINE → d53050f79e75fc65430271c5b80524bc
const PB = '4d45455441544e494e45060606060606', CB = 'd53050f79e75fc65430271c5b80524bc';
const byt = (s, i) => s.substr(2 * i, 2);

// 후보 카드 15장 5×3 (200×110), 각 카드 안 4×4 칸. 결선 5 = FIN, 우승 = 7
const FIN = [1, 4, 7, 10, 13];
for (let k = 0; k < 15; k++) { const c = k % 5, r = (k / 5) | 0, g = el('g', { opacity:0 }, a2);
  el('rect', { x:0, y:0, width:200, height:110, rx:14, fill:C.card, stroke:C.S, 'stroke-width':3 }, g);
  for (let j = 0; j < 16; j++) el('rect', { x:20 + 42 * (j % 4) + ((k * 3 + j) % 5 === 0 ? 4 : 0), y:12 + 22 * ((j / 4) | 0),
    width:34, height:16, rx:4, fill:C.S, opacity:0.18 + 0.12 * ((k + j) % 4) }, g);
  gsap.set(g, { x:115 + 230 * c, y:290 + 140 * r }); g._c = c; g._r = r; D7.cand.push(g); }
D7.tally = tx(a2, '15', 675, 800, C.fg, 64, { opacity:0 });
D7.rij = tx(a2, 'Rijndael', 375, 340, C.dim, 24, { 'text-anchor':'start', opacity:0 });
// 2026-12-05 제임스: 15·5·1 후보 서사 삭제 — 숫자·Rijndael 라벨 숨김(카드 연출만 남김)
D7.tally.style.visibility = 'hidden'; D7.rij.style.visibility = 'hidden';

// AES 상자 (DES 와 같은 좌표) + 4×4 상태 (열 우선)
D7.aes = el('g', { opacity:0 }, a1);
D7.aesBox = el('rect', { x:375, y:360, width:600, height:300, rx:24, fill:C.card, stroke:C.S, 'stroke-width':4 }, D7.aes);
D7.aesT = tx(D7.aes, 'AES', 675, 340, C.S, 48);
for (let j = 0; j < 16; j++) { const r = j % 4, c = (j / 4) | 0, x = 423 + 132 * c, y = 376 + 68 * r;
  el('rect', { x, y, width:108, height:56, rx:8, fill:C.card2, stroke:C.line, 'stroke-width':2 }, D7.aes);
  const p = tx(D7.aes, byt(PB, j), x + 54, y + 38, C.MSG, 30), q = tx(D7.aes, byt(CB, j), x + 54, y + 38, C.CI, 30, { opacity:0 });
  D7.st.push([p, q]); }
D7.inA = el('path', { d:'M675 190V300', stroke:grad('g7in', C.MSG, C.S, [0, 190, 0, 300]), 'stroke-width':5, fill:'none', pathLength:1, opacity:0 }, a1);
D7.outA = el('path', { d:'M675 664V700', stroke:grad('g7out', C.S, C.CI, [0, 664, 0, 700]), 'stroke-width':5, fill:'none', pathLength:1, opacity:0 }, a1);
for (let i = 0; i < 8; i++) { D7.hex.push(letter(a2, byt(CB, i), C.CI, 117 + 128 * i + (i >= 4 ? 30 : 0), 704, { w:108, h:72, fs:34 }));
  gsap.set(D7.hex[i], { opacity:0 }); }
D7.hexD = [...Array(8)].map((_, i) => { const d = letter(a2, '', C.CI, 117 + 128 * i + (i >= 4 ? 30 : 0), 704, { w:108, h:72, dash:1 }); gsap.set(d, { opacity:0 }); return d; });
D7.ell = tx(a2, '…', 1225, 755, C.CI, 44, { opacity:0 });

// 열쇠 3개 (128·192·256) 왼쪽, 세로 막대 56·128·256 오른쪽
[128, 192, 256].forEach((n, k) => { const g = el('g', { opacity:0 }, a2);
  keyIcon(g, C.S, 80, 380 + 95 * k, 0.5); tx(g, n, 300, 418 + 95 * k, C.S, 34, { 'text-anchor':'end' }); D7.kl.push(g); });
[[56, C.red], [128, C.S], [256, C.S]].forEach(([n, col], k) => { const x = 1020 + 85 * k, g = el('g', { opacity:0 }, a2);
  el('rect', { x:x - 4, y:370, width:68, height:294, rx:10, fill:'none', stroke:col, 'stroke-width':2, 'stroke-dasharray':'6 6', opacity:0.5 }, g);
  const r = el('rect', { x, y:660, width:60, height:0, rx:8, fill:col, opacity:0.8 }, g);
  const t = tx(g, n, x + 30, 650, col, 30); D7.lb.push({ g, r, t, h:n / 256 * 290 }); });

// 부품 카드 4장 (handoff out): ECDH · SIG · SHA-256 · AES
D7.parts = [['ECDH', C.P, '32 B'], ['SIG', C.P, 'n=3233'], ['SHA-256', C.hash, '6606…'], ['AES', C.S, 'd530…']].map(([n, col, v], k) => {
  const x = 95 + 300 * k, g = el('g', { opacity:0 }, a2);
  el('rect', { x, y:250, width:260, height:370, rx:22, fill:C.card, stroke:col, 'stroke-width':4 }, g);
  el('rect', { x, y:250, width:260, height:370, rx:22, fill:col, opacity:0.06 }, g);
  tx(g, n, x + 130, 310, col, n.length > 4 ? 34 : 40); tx(g, v, x + 130, 585, col, 30, { opacity:0.85 });
  const cx = x + 130, cy = 455, ic = el('g', {}, g);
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
  g._ic = ic; return g; });
D7.frame = el('rect', { x:100, y:670, width:1150, height:240, rx:24, fill:'none', stroke:C.fg, 'stroke-width':3,
  'stroke-dasharray':'14 12', opacity:0 }, a2);
D7.ask = tx(a2, '?', 675, 858, C.fg, 96, { opacity:0 });
D7.links = [C.P, C.P, C.hash, C.S].map((col, k) => el('path', { d:`M${225 + 300 * k} 620L675 670`, fill:'none',
  stroke:grad('g7l' + k, col, C.fg, [0, 620, 0, 670]), 'stroke-width':3, 'stroke-dasharray':'8 8', opacity:0 }, a2));

// B · G · R
D7.B = stageB();
D7.G = gauge(56, 128);
D7.xS = tx($('L-meter'), '✕', 1600, 833, C.red, 48, { opacity:0 });
D7.R = rail(2006);
