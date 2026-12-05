// 04-rsa: 암호화·서명 줄, 비트 자, 긴 문서 (A) + B 통신 무대 + G + R
// 줄 칩 (중심 x 160·560·960) 과 사이 화살표 + 아이콘
function row(y, mid, c1, c2, first, icon1, icon2) {
  const r = { y };
  r.c = [chip(a1, first, C.MSG, 160, y, 160, 84, 44), chip(a1, mid, c1, 560, y, 160, 84, 44),
    chip(a1, '65', C.MSG, 960, y, 160, 84, 44)];
  r.ar = [[240, 480, C.MSG, c1], [640, 880, c1, C.MSG]].map(([x1, x2, k1, k2], i) =>
    el('path', { d:`M${x1} ${y}H${x2}`, pathLength:1, fill:'none', stroke:gradL(`g${y}${i}`, k1, k2), 'stroke-width':5,
      'marker-end':'url(#ah)' }, a0));
  r.ic = [icon1(360, y), icon2(760, y)];
  r.ok = txt(a1, '✓', 1100, y + 22, C.green, 64);
  r.f = [[160, C.MSG], [560, c1], [960, C.MSG]].map(([x, c]) => letter(a0, '', c, x - 80, y - 42, { w:160, h:84, dash:1 }));
  r.all = [...r.c, ...r.ar, ...r.ic, r.ok]; gsap.set([...r.all, ...r.f], { opacity:0 }); return r;
}
const lockAt = (x, y) => lockIcon(a1, C.P, x - 24, y - 70, 0.6);
const keyAt = (x, y) => keyIcon(a1, C.S, x - 44, y - 50, 0.4);
K.enc = row(690, '2790', C.CI, C.CI, '65', lockAt, keyAt);
K.sig = row(840, '588', C.B, C.B, '65', keyAt, lockAt);
// 서명 도장 고리 (588 칩 둘레, Bob)
K.seal = el('circle', { cx:560, cy:840, r:70, fill:'none', stroke:C.B, 'stroke-width':4, 'stroke-dasharray':'8 6', opacity:0 }, a0);

// 비트 자 y560 : x 90 → 1230 = 0 → 3072 비트
const BX = b => 90 + b * 1140 / 3072;
K.ruler = el('g', { opacity:0 }, a0);
el('rect', { x:90, y:540, width:1140, height:44, rx:10, fill:C.card2, stroke:C.line, 'stroke-width':2 }, K.ruler);
K.rFill = el('rect', { x:90, y:540, width:0, height:44, rx:10, fill:C.P, opacity:0.85 }, K.ruler);
K.r829 = el('rect', { x:90, y:540, width:0, height:44, rx:10, fill:'url(#hatch)', stroke:C.red, 'stroke-width':3 }, a1);
K.rExt = el('rect', { x:BX(2048), y:540, width:0, height:44, rx:10, fill:'none', stroke:C.red, 'stroke-width':3,
  'stroke-dasharray':'10 8' }, a1);
K.rTxt = txt(a1, '', BX(2048), 528, C.P, 34);
K.t829 = txt(a1, '829', BX(829), 528, C.red, 34, { opacity:0 });
K.t2020 = txt(a1, '2020', BX(829) + 160, 528, C.dim, 26, { opacity:0 });
K.tCore = txt(a1, '≈2,700 core·yr', 1090, 528, C.red, 30, { opacity:0 });
gsap.set([K.r829, K.rExt], { opacity:0 });

// 긴 문서 (b8): 90,600 180×300 — MSG 줄 8개
K.doc = el('g', { opacity:0 }, a2);
el('rect', { x:90, y:600, width:180, height:300, rx:14, fill:C.card2, stroke:C.MSG, 'stroke-width':3 }, K.doc);
for (let j = 0; j < 8; j++) el('rect', { x:112, y:630 + j * 32, width:j % 3 === 2 ? 90 : 136, height:10, rx:5,
  fill:C.MSG, opacity:0.55 }, K.doc);
K.heavy = el('path', { d:'M270 840H480', stroke:C.red, 'stroke-width':6, 'stroke-dasharray':'12 8', 'marker-end':'url(#ahr)',
  opacity:0 }, a2);

// ── B
const B4 = stageB();
gsap.set(B4.B, { opacity:0.5 });
K.qm = txt(B4.g, '?', 1780, 300, C.red, 80);
K.okB = txt(B4.g, '✓', 1780, 300, C.green, 70, { opacity:0 });
const pkt = (s, col) => { const g = el('g', { opacity:0 }, B4.g);
  el('rect', { x:0, y:0, width:120, height:44, rx:10, fill:C.card2, stroke:col, 'stroke-width':2 }, g);
  txt(g, s, 60, 31, col, 24); return g; };
K.pk1 = pkt('2790', C.CI); gsap.set(K.pk1, { x:1440, y:120 });
K.pk2 = pkt('588', C.B); gsap.set(K.pk2, { x:1660, y:230 });
K.ew = [0, 1].map(k => el('circle', { cx:1590, cy:374, r:52 + k * 14, fill:'none', stroke:C.E, 'stroke-width':2, opacity:0 }, B4.g));

// ── G · R
K.G = gauge(56, 0);
K.R = rail(1976);
