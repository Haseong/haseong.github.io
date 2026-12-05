// 11-ml-kem: SIKE 노트북·돋보기·FIPS 문서·캡슐 교환·AES·크기 막대 (design/11-ml-kem.md)
K.skX = el('text', { x:44, y:60, fill:C.red, 'font-size':60, class:'mono', 'text-anchor':'middle', opacity:0 }, K.sk);
K.skX.textContent = '✕';
K.skChip = el('text', { x:295, y:560, fill:C.dim, 'font-size':24, class:'mono', 'text-anchor':'middle', opacity:0 }, k2);
K.skChip.textContent = 'SIKE';
// 노트북: 화면 + 코어 2×2 (하나만 S) + 분 카운터
K.lap = el('g', { opacity:0 }, k2);
el('rect', { x:560, y:250, width:620, height:380, rx:20, fill:C.card, stroke:C.fg, 'stroke-width':4 }, K.lap);
el('path', { d:'M500 650H1240L1200 690H540Z', fill:C.card2, stroke:C.fg, 'stroke-width':4 }, K.lap);
K.cores = [0, 1, 2, 3].map(k => el('rect', { x:610 + (k % 2) * 90, y:300 + Math.floor(k / 2) * 90, width:76, height:76, rx:10,
  fill:k ? C.card2 : C.S, 'fill-opacity':k ? 1 : 0.25, stroke:k ? C.line : C.S, 'stroke-width':3 }, K.lap));
K.min = el('text', { x:1100, y:420, fill:C.fg, 'font-size':96, class:'mono', 'text-anchor':'end' }, K.lap); K.min.textContent = '0';
el('text', { x:1100, y:500, fill:C.dim, 'font-size':44, class:'mono', 'text-anchor':'end' }, K.lap).textContent = 'min';
K.bar = el('rect', { x:610, y:560, width:0, height:24, rx:8, fill:C.red }, K.lap);
// 돋보기
K.mag = el('g', { opacity:0 }, kT);
el('circle', { cx:0, cy:0, r:58, fill:C.fg, 'fill-opacity':0.05, stroke:C.fg, 'stroke-width':6 }, K.mag);
el('line', { x1:42, y1:42, x2:90, y2:90, stroke:C.fg, 'stroke-width':12, 'stroke-linecap':'round' }, K.mag);
// FIPS 203 문서
K.doc = el('g', { opacity:0 }, k2);
el('rect', { x:330, y:150, width:690, height:700, rx:24, fill:C.card, stroke:C.P, 'stroke-width':5 }, K.doc);
el('path', { d:'M940 150H1020V230', fill:'none', stroke:C.P, 'stroke-width':4 }, K.doc);
[['FIPS 203', 300, 80, C.P], ['2024·08', 400, 52, C.fg], ['ML-KEM', 620, 110, C.P], ['KYBER', 720, 26, C.dim]].forEach(([s, y, f, c]) =>
  el('text', { x:675, y, fill:c, 'font-size':f, class:'mono', 'text-anchor':'middle' }, K.doc).textContent = s);
for (let k = 0; k < 4; k++) el('rect', { x:420, y:450 + k * 22, width:510 - (k % 2) * 140, height:8, rx:4, fill:C.line }, K.doc);
// 캡슐 교환 (A 영역 안의 작은 통신 무대)
K.ex = el('g', { opacity:0 }, k1);
K.hd = el('text', { x:675, y:150, fill:C.P, 'font-size':56, class:'mono', 'text-anchor':'middle' }, K.ex); K.hd.textContent = 'ML-KEM';
K.avA = avatar(K.ex, 'A', 230, 250); K.avB = avatar(K.ex, 'B', 1120, 250);
gsap.set([K.avA, K.avB], { scale:1.6 });
K.wire = el('line', { x1:420, y1:525, x2:930, y2:525, stroke:'url(#gAB)', 'stroke-width':4, 'stroke-dasharray':'12 10' }, K.ex);
const card = (s, col, x, y) => { const g = el('g', {}, K.ex);
  el('rect', { x:0, y:0, width:150, height:84, rx:14, fill:col, 'fill-opacity':0.12, stroke:col, 'stroke-width':4 }, g);
  el('text', { x:75, y:57, fill:col, 'font-size':44, class:'mono', 'text-anchor':'middle' }, g).textContent = s;
  gsap.set(g, { x, y, opacity:0 }); return g; };
K.pk = card('pk', C.P, 1045, 340); K.skc = card('sk', C.B, 1200, 340);
K.kA = keyIcon(K.ex, C.S, 120, 420, 1); gsap.set(K.kA, { opacity:0 });
K.kB = keyIcon(K.ex, C.S, 1010, 480, 1); gsap.set(K.kB, { opacity:0 });
K.lbA = el('text', { x:230, y:560, fill:C.S, 'font-size':40, class:'mono', 'text-anchor':'middle', opacity:0 }, K.ex); K.lbA.textContent = '32 B';
K.lbB = el('text', { x:1120, y:620, fill:C.S, 'font-size':40, class:'mono', 'text-anchor':'middle', opacity:0 }, K.ex); K.lbB.textContent = '32 B';
K.cap = capsule(K.ex, 150, 455, 1.6); gsap.set(K.cap, { opacity:0 });
K.eqs = el('text', { x:675, y:740, fill:C.fg, 'font-size':80, class:'mono', 'text-anchor':'middle', opacity:0 }, K.ex); K.eqs.textContent = '=';
K.aes = el('g', { opacity:0 }, K.ex);
el('rect', { x:500, y:780, width:350, height:130, rx:20, fill:C.card, stroke:C.S, 'stroke-width':4 }, K.aes);
el('text', { x:675, y:868, fill:C.S, 'font-size':64, class:'mono', 'text-anchor':'middle' }, K.aes).textContent = 'AES';
// B: 공중선 위 작은 캡슐, 사본은 이브 상자로
K.bc = capsule($('L-b'), 1440, 182, 0.4); gsap.set(K.bc, { opacity:0 });
K.bc2 = capsule($('L-b'), 1560, 182, 0.4); gsap.set(K.bc2, { opacity:0 });
// 크기 막대 (최종 좌표에 만들고 b7 에선 아래로 내려 둔다)
K.bars = el('g', { opacity:0 }, k2);
el('text', { x:100, y:165, fill:C.dim, 'font-size':30, class:'mono' }, K.bars).textContent = 'X25519';
el('rect', { x:330, y:120, width:26, height:60, rx:6, fill:C.P }, K.bars);
el('text', { x:372, y:163, fill:C.P, 'font-size':36, class:'mono' }, K.bars).textContent = '32 B';
el('text', { x:100, y:275, fill:C.dim, 'font-size':30, class:'mono' }, K.bars).textContent = 'ML-KEM';
K.big = el('rect', { x:330, y:230, width:0, height:60, rx:6, fill:C.P }, K.bars);
K.bigT = el('text', { x:1214, y:272, fill:C.bg, 'font-size':36, class:'mono', 'text-anchor':'end' }, K.bars); K.bigT.textContent = '0 B';
K.x37 = el('text', { x:1260, y:175, fill:C.fg, 'font-size':56, class:'mono', 'text-anchor':'end', opacity:0 }, K.bars); K.x37.textContent = '×37';
// 끝: ML-KEM 자물쇠 라벨 + 빨강 ?
K.lkLab = el('text', { x:894, y:740, fill:C.dim, 'font-size':30, class:'mono', 'text-anchor':'middle', opacity:0 }, k2);
K.lkLab.textContent = 'ML-KEM';
K.q = el('text', { x:1150, y:600, fill:C.red, 'font-size':110, class:'mono', 'text-anchor':'middle', opacity:0 }, kT); K.q.textContent = '?';
