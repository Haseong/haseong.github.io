// 06-ecc-ecdh: A 영역 — 곡선 y²=x³−3x+3, 점 더하기, ECDH, 열쇠 크기, DES 상자 (_CONTRACT §5 "06 → 07")
const V = { pts:{}, lab:{} };
const X0 = -2.1038, UX = 240, X1 = X0 + 1120 / UX, YF = x => Math.sqrt(Math.max(0, x * x * x - 3 * x + 3));
const UY = 380 / YF(X1), PX = x => 115 + (x - X0) * UX, PY = y => 505 - y * UY;
const ecAdd = (P, Q) => { const l = P[0] === Q[0] ? (3 * P[0] * P[0] - 3) / (2 * P[1]) : (Q[1] - P[1]) / (Q[0] - P[0]);
  const x = l * l - P[0] - Q[0]; return [x, l * (P[0] - x) - P[1]]; };
const NG = [null, [-1, Math.sqrt(5)]];
for (let n = 2; n <= 11; n++) NG.push(ecAdd(NG[n - 1], NG[1]));
const at = p => [PX(p[0]), PY(p[1])];

// 축 + 곡선 두 가지 (위·아래, P 색)
V.axis = [el('line', { x1:90, y1:505, x2:1260, y2:505, stroke:C.line, 'stroke-width':2 }, a0),
  el('line', { x1:PX(0), y1:100, x2:PX(0), y2:910, stroke:C.line, 'stroke-width':2 }, a0)];
const br = s => { let d = ''; for (let k = 0; k <= 120; k++) { const x = X0 + (X1 - X0) * Math.pow(k / 120, 1.6);
  d += (k ? 'L' : 'M') + PX(x).toFixed(1) + ' ' + PY(s * YF(x)).toFixed(1); } return d; };
V.curve = [1, -1].map(s => el('path', { d:br(s), pathLength:1, fill:'none', stroke:C.P, 'stroke-width':6,
  'stroke-linecap':'round' }, a0));
V.ecc = txt(a1, 'ECC', 90, 240, C.dim, 24, { 'text-anchor':'start' });
gsap.set([...V.axis, ...V.curve, V.ecc], { opacity:0 });

// 점 G·2G·3G·4G + 보조선 (접선·현·반사)
const dot = (p, col, r = 14) => { const [x, y] = at(p); return el('circle', { cx:x, cy:y, r, fill:col, stroke:C.bg, 'stroke-width':3,
  opacity:0 }, a2); };
const seg = (p, q, col, dash, ext = 0) => { const [x1, y1] = at(p), [x2, y2] = at(q), dx = x2 - x1, dy = y2 - y1,
  k = 1 + ext / Math.hypot(dx, dy); return el('path', { d:`M${x1} ${y1}L${x1 + dx * k} ${y1 + dy * k}`, pathLength:1, fill:'none',
  stroke:col, 'stroke-width':3, 'stroke-dasharray':dash ? '8 7' : 'none', opacity:0 }, a1); };
const lab = (s, p, col, dx, dy, fs = 34) => { const [x, y] = at(p); return txt(a2, s, x + dx, y + dy, col, fs, { opacity:0 }); };
const T1 = [2, Math.sqrt(5)];
V.steps = [
  { ln:seg(NG[1], T1, C.fg, 0, 60), rf:seg(T1, NG[2], C.fg, 1), pt:dot(NG[2], C.fg), lb:lab('2G', NG[2], C.fg, 50, 40) },
  { ln:seg(NG[1], NG[2], C.fg, 0, 40), rf:seg([NG[3][0], -NG[3][1]], NG[3], C.fg, 1), pt:dot(NG[3], C.fg), lb:lab('3G', NG[3], C.fg, 50, -14) },
  { ln:seg(NG[1], NG[3], C.fg, 0, 40), rf:seg([NG[4][0], -NG[4][1]], NG[4], C.fg, 1), pt:dot(NG[4], C.S, 18), lb:lab('nG', NG[4], C.S, 0, 60, 40) }];
V.G = dot(NG[1], C.fg); V.Gl = lab('G', NG[1], C.fg, -6, -30);
V.nq = txt(a2, 'n = ?', PX(NG[4][0]) + 170, PY(NG[4][1]) + 70, C.fg, 52, { opacity:0 });
V.tick = el('circle', { cx:0, cy:0, r:5, fill:C.white, filter:'url(#glow)', opacity:0 }, a2);

// ECDH: aG(6G)·bG(9G) → abG(11G) — 기호만, 곡선 위 실제 점
V.aG = dot(NG[6], C.A, 16); V.aGl = lab('aG', NG[6], C.A, 56, -18);
V.bG = dot(NG[9], C.B, 16); V.bGl = lab('bG', NG[9], C.B, 56, 34);
V.ab = dot(NG[11], C.S, 18); V.abl = lab('abG', NG[11], C.S, 78, 12);
V.abK = keyIcon(a2, C.S, 290, PY(NG[11][1]) - 22, 0.5); gsap.set(V.abK, { opacity:0 });
V.ok = txt(a2, '✓', PX(NG[11][0]) + 170, PY(NG[11][1]) + 100, C.green, 56, { opacity:0 });
V.arA = el('path', { d:`M${at(NG[6]).join(' ')}Q300 700 ${at(NG[11]).join(' ')}`, pathLength:1, fill:'none',
  stroke:gradL('gAS', C.A, C.S), 'stroke-width':4, opacity:0 }, a1);
V.arB = el('path', { d:`M${at(NG[9]).join(' ')}Q520 760 ${at(NG[11]).join(' ')}`, pathLength:1, fill:'none',
  stroke:gradL('gBS', C.B, C.S), 'stroke-width':4, opacity:0 }, a1);
V.pa = pkt('aG', C.A); gsap.set(V.pa, { x:1440, y:120 });
V.pb = pkt('bG', C.B); gsap.set(V.pb, { x:1660, y:230 });
