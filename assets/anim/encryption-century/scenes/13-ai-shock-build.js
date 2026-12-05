// 13-ai-shock: 공통 배치 — handoff in (12→13), 위 타일 띠, 카드, 아래 띠, B·G·R (design/13-ai-shock.md)
const K = { tiles:[], p:[] };
const a0 = $('L-a0'), a1 = $('L-a1'), a2 = $('L-a2'), LT = $('L-top'), defs = document.querySelector('defs');
const tx = (p, s, x, y, fill, fs, o = {}) => { const t = el('text', Object.assign({ x, y, fill, 'font-size':fs, class:'mono',
  'text-anchor':'middle', 'dominant-baseline':'central' }, o), p); t.textContent = s; return t; };
const grad = (id, c0, c1) => { const g = el('linearGradient', { id, x1:'0', x2:'1' }, defs);
  el('stop', { offset:'0', 'stop-color':c0 }, g); el('stop', { offset:'1', 'stop-color':c1 }, g); return `url(#${id})`; };
K.gFP = grad('gFP', C.fg, C.P); K.gQP = grad('gQP', C.qu, C.P);
const chip = (p, s, x, y, w, h, col, fs = 30) => { const g = el('g', {}, p);
  el('rect', { x:0, y:0, width:w, height:h, rx:12, fill:C.card2, stroke:col, 'stroke-width':3 }, g);
  el('rect', { x:0, y:0, width:w, height:h, rx:12, fill:col, opacity:0.10 }, g);
  g._t = tx(g, s, w / 2, h / 2 + 1, col, fs); gsap.set(g, { x, y }); return g; };

// 가운데 카드 (발표 패널 자리)
K.card = el('rect', { x:80, y:210, width:1170, height:480, rx:24, fill:C.card, stroke:C.line, 'stroke-width':2 }, a0);
K.fly = el('rect', { x:80, y:210, width:1170, height:480, rx:24, fill:'none', stroke:C.fg, 'stroke-width':3, opacity:0 }, LT);

// 위 타일 띠: 발표 8개가 차례로 접혀 쌓인다
const TL8 = [['RSA-260', C.P], ['×10⁹', C.P], ['2026-11', C.qu], ['CIRG', C.fg], ['NSA', C.fg], ['US', C.fg],
  ['2027-03-15', C.P], ['256 ?', C.red]];
TL8.forEach(([s, col], k) => { const g = chip(a2, s, 75 + 150 * k, 90, 140, 80, col, s.length > 7 ? 22 : 28);
  if (k === 7) { g.firstChild.setAttribute('stroke-dasharray', '8 6'); }
  gsap.set(g, { opacity:0 }); K.tiles.push(g); });

// handoff in: 하이브리드 자물쇠 두 개 · + · 합친 열쇠 · 서명 도장 ?
K.lx = lockIcon(a1, C.P, 250, 180, 2.6); K.lm = lockIcon(a1, C.P, 790, 180, 2.6);
const t12 = (s, x, y, fs, col) => { const t = el('text', { x, y, fill:col, 'font-size':fs, class:'mono', 'text-anchor':'middle' }, a1);
  t.textContent = s; return t; };   // 12 끝 글자와 같은 기준선(alphabetic)
K.labX = t12('X25519', 354, 500, 30, C.dim); K.labM = t12('ML-KEM', 894, 500, 30, C.dim);
K.plus = t12('+', 675, 360, 64, C.fg);
K.key = keyIcon(a1, C.S, 324, 688, 1.6);
K.stamp = el('g', {}, a1);
el('circle', { cx:0, cy:0, r:70, fill:'none', stroke:C.red, 'stroke-width':5, 'stroke-dasharray':'12 9', 'stroke-dashoffset':42 }, K.stamp);
K.stampQ = tx(K.stamp, '?', 0, 25, C.red, 70, { 'dominant-baseline':'auto' });
gsap.set(K.stamp, { x:1080, y:760 });
K.okM = tx(a1, '✓', 452, 738, C.green, 44, { opacity:0 });

// 아래 띠 월 눈금 09 10 11 12 2027
K.mx = m => 900 + (m - 9) * 87.5;   // 9..13
K.mon = el('g', { opacity:0 }, a0);
el('line', { x1:900, y1:820, x2:1250, y2:820, stroke:C.line, 'stroke-width':3 }, K.mon);
['09', '10', '11', '12', '2027'].forEach((s, k) => {
  el('line', { x1:K.mx(9 + k), y1:808, x2:K.mx(9 + k), y2:832, stroke:C.mute, 'stroke-width':2 }, K.mon);
  tx(K.mon, s, K.mx(9 + k) - (k === 4 ? 14 : 0), 862, C.mute, 22); });
K.mdot = el('circle', { cx:K.mx(9), cy:820, r:11, fill:C.P, filter:'url(#glow)', opacity:0 }, a1);

// ── B: 기본 + 이브 상자 위 작은 자물쇠 2개
K.B = stageB();
K.bl = [lockIcon(K.B.g, C.P, 1760, 470, 0.4), lockIcon(K.B.g, C.P, 1800, 470, 0.4)];

// ── G: S 128 (고스트 256) · P 192
K.G = gauge(128, 192);
const sx = K.G.x0 + K.G.W;
// ── R: 점 2026, 구간 2024─2026
K.R = rail(2026);
