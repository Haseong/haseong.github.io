// 03-diffie-hellman: 02 스크립트(읽기 전용)를 로드해 02 의 44.3초 상태를 그대로 만든 뒤 고정 → 그 위에 03 요소
tl.seek(44.3, false); tl.pause(); tl.eventCallback('onComplete', null); tl.clear();   // 02 타임라인은 여기서 끝
const H = { col:[300, 1050] };
const chip = (p, s, col, cx, cy, w = 120, h = 84, fs = 44) => { const g = letter(p, s, col, cx - w / 2, cy - h / 2, { w, h, fs });
  return g; };
const tx = (p, x, y, s, fill, fs, o = {}) => { const t = el('text', Object.assign({ x, y, fill, 'font-size':fs, class:'mono',
  'text-anchor':'middle' }, o), p); t.innerHTML = s; return t; };
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');

// b1~b3: 비대칭 발상 — 큰 열쇠 → (P 자물쇠) ≠ (S 열쇠). 자물쇠 복제 3개
H.key = keyIcon(LT, C.S, 675 - 176, 470 - 72, 1.6); gsap.set(H.key, { opacity:0 });
H.lock = lockIcon(a1, C.P, 260 - 64, 470 - 80, 1.6); gsap.set(H.lock, { opacity:0 });
H.keyR = keyIcon(a1, C.S, 870, 470 - 45, 1); gsap.set(H.keyR, { opacity:0 });
H.ne = tx(a1, 675, 495, '≠', C.fg, 90, { opacity:0 });
H.pubL = tx(a1, 324, 640, 'PUB', C.P, 34, { opacity:0 }); H.prvL = tx(a1, 980, 640, 'PRIVATE', C.S, 34, { opacity:0 });
H.copies = [[150, 250], [140, 680], [500, 700]].map(([x, y]) => { const g = lockIcon(a1, C.P, x, y, 0.9);
  gsap.set(g, { opacity:0 }); return g; });
H.ring = el('circle', { cx:980, cy:470, r:150, fill:'none', stroke:C.S, 'stroke-width':4, 'stroke-dasharray':'12 10', opacity:0 }, a1);
H.chipDH = tx(a1, 1270, 225, 'DIFFIE–HELLMAN', C.dim, 24, { opacity:0, 'text-anchor':'end' });

// b4~: 계산판 (계약 03→04 좌표). 공통 칩 200×84 (675,150) P
H.base = letter(a1, '', C.P, 575, 108, { w:200, h:84 });
H.base._t.innerHTML = 'g=5 p=23'; H.base._t.setAttribute('font-size', 34); gsap.set(H.base, { opacity:0 });
H.sec = [chip(a1, '6', C.A, 300, 330), chip(a1, '15', C.B, 1050, 330)]; gsap.set(H.sec, { opacity:0 });
H.mix = [chip(a1, '8', C.P, 300, 520), chip(a1, '19', C.P, 1050, 520)]; gsap.set(H.mix, { opacity:0 });
H.f1 = [tx(a1, 300, 445, `5${sup(6)} mod 23 = <tspan fill="${C.P}">8</tspan>`, C.dim, 34, { opacity:0 }),
  tx(a1, 1050, 445, `5${sup(15)} mod 23 = <tspan fill="${C.P}">19</tspan>`, C.dim, 34, { opacity:0 })];
H.f2 = [tx(a1, 300, 640, `19${sup(6)} mod 23`, C.dim, 34, { opacity:0 }), tx(a1, 1050, 640, `8${sup(15)} mod 23`, C.dim, 34, { opacity:0 })];
H.dn = H.col.map((x, i) => el('path', { d:`M${x} 190V284`, fill:'none', stroke:C.P, 'stroke-width':3, 'stroke-dasharray':'6 6',
  opacity:0 }, a0));
// 섞인 값 교차 화살표 (ahc): 8 → 밥 열쇠 쪽, 19 → 앨리스 열쇠 쪽
H.cross = [[362, 545, 990, 690], [988, 545, 360, 690]].map(([x1, y1, x2, y2]) => el('path', { d:`M${x1} ${y1}L${x2} ${y2}`,
  pathLength:1, fill:'none', stroke:C.P, 'stroke-width':4, 'marker-end':'url(#ahc)', opacity:0 }, a0));
H.keys = [190, 940].map(x => { const k = keyIcon(a1, C.S, x, 735, 1); gsap.set(k, { opacity:0 }); return k; });
H.two = [300, 1050].map(x => tx(a1, x, 880, '2', C.S, 48, { opacity:0 }));
H.same = el('path', { d:'M420 780H930', fill:'none', stroke:C.S, 'stroke-width':4, 'stroke-dasharray':'10 8', opacity:0 }, a0);
H.eq2 = tx(a1, 675, 795, '=', C.S, 56, { opacity:0 });
// b7 이산로그: 8 → ? 역방향 (빨강 점선) + 시도 숫자
H.fwd = el('path', { d:'M300 372V476', fill:'none', stroke:C.P, 'stroke-width':6, 'marker-end':'url(#ahc)', opacity:0 }, a1);
H.ok = tx(a1, 230, 440, '✓', C.green, 44, { opacity:0 });
H.back = el('path', { d:'M120 520C40 480 40 360 236 330', pathLength:1, fill:'none', stroke:C.red, 'stroke-width':4,
  'stroke-dasharray':'0.03 0.02', 'marker-end':'url(#ahr)', opacity:0 }, a1);
H.tryN = tx(a1, 150, 300, 'x=0', C.red, 32, { opacity:0 });
H.hard = tx(a1, 70, 450, '?', C.red, 56, { opacity:0 });
// b8 이브: A 아래 가운데 칩 (Eve)
H.eve = el('g', { opacity:0 }, a1);
el('rect', { x:500, y:690, width:350, height:84, rx:16, fill:C.card2, stroke:C.E, 'stroke-width':3, 'stroke-dasharray':'10 8' }, H.eve);
tx(H.eve, 705, 746, `<tspan fill="${C.P}">8 · 19</tspan> → <tspan fill="${C.red}">?</tspan>`, C.fg, 40);
H.eveAv = avatar(el('g', { transform:'translate(552 734) scale(0.5)' }, H.eve), 'E', 0, 0);

// B: 공중선의 8·19 칩, 이브 상자 덮개 8 19, 밥 위 ?
H.pk = [['8', C.P, 1440], ['19', C.P, 1700]].map(([s, c, x]) => { const g = el('g', { opacity:0 }, E.B.g);
  el('rect', { x:0, y:0, width:70, height:44, rx:10, fill:C.card2, stroke:c, 'stroke-width':2 }, g);
  el('text', { x:35, y:31, fill:c, 'font-size':26, class:'mono', 'text-anchor':'middle' }, g).textContent = s;
  gsap.set(g, { x, y:150 }); return g; });
H.stMix = ['8', '19'].map((s, i) => { const g = letter(E.B.g, s, C.P, 1500 + i * 110, 552, { w:90, h:56, fs:30 });
  gsap.set(g, { opacity:0 }); return g; });
H.bq = tx(E.B.g, 1780, 300, '?', C.red, 80, { opacity:0 });
// 열 패널 (b4~b10): 앨리스 열 · 공개된 길 · 밥 열. 계약 배치엔 없으므로 끝 1초 전에 걷는다
H.panels = [[100, 380, C.A, 'none'], [500, 350, C.P, '12 10'], [870, 380, C.B, 'none']].map(([x, w, c, da]) =>
  el('rect', { x, y:250, width:w, height:680, rx:24, fill:c, 'fill-opacity':0.04, stroke:c, 'stroke-width':2,
    'stroke-dasharray':da, opacity:0 }, a0));
// 공개된 길(가운데 패널) 위에 오가는 값: g·p 사본 + 8·19 사본 (모두가 본다)
H.pubVals = [['g=5 p=23', 675, 330, 200], ['8', 620, 470, 90], ['19', 730, 470, 90]].map(([s, x, y, w]) => {
  const g = letter(a1, s, C.P, x - w / 2, y - 30, { w, h:60, fs:s.length > 3 ? 24 : 32 }); gsap.set(g, { opacity:0 }); return g; });
H.eyes = tx(a1, 675, 880, 'A · B · E', C.dim, 28, { opacity:0 });
