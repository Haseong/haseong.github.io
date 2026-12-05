// 11-ml-kem: 10 끝 배치(격자·LWE·자물쇠·열쇠·점선 캡슐) + 82칸 + B·G·R (design/11-ml-kem.md)
const K = { cells:[] };
const k0 = $('L-a0'), k1 = $('L-a1'), k2 = $('L-a2'), kT = $('L-top');
const KO = [400, 500], KU = [96, 28], KV = [-26, 92];
const KP = (i, j) => [KO[0] + i * KU[0] + j * KV[0], KO[1] + i * KU[1] + j * KV[1]];
const kIn = (x, y) => x >= 80 && x <= 1270 && y >= 90 && y <= 920;
function ktx(p, x, y, parts, fs, o = {}) {
  const t = el('text', Object.assign({ x, y, 'font-size':fs, class:'mono' }, o), p);
  parts.forEach(([s, c]) => { el('tspan', { fill:c }, t).textContent = s; }); return t; }
// 격자 (10 과 같은 좌표)
K.lat = el('g', { opacity:0.28 }, k0);
for (let i = -16; i <= 16; i++) for (let j = -8; j <= 8; j++) { const [x, y] = KP(i, j); if (!kIn(x, y)) continue;
  [KU, KV].forEach(d => { if (kIn(x + d[0], y + d[1])) el('line', { x1:x, y1:y, x2:x + d[0], y2:y + d[1], stroke:C.P, 'stroke-width':1.5, opacity:0.45 }, K.lat); });
  el('circle', { cx:x, cy:y, r:7, fill:C.P }, K.lat); }
K.tg = el('g', {}, k1);
for (let i = 5; i <= 7; i++) for (let j = 0; j <= 2; j++) { const [x, y] = KP(i, j);
  el('circle', { cx:x, cy:y, r:9, fill:C.P, opacity:i === 6 && j === 1 ? 1 : 0.6 }, K.tg); }
el('circle', { cx:950, cy:760, r:50, fill:C.S, 'fill-opacity':0.08, stroke:C.S, 'stroke-width':3, 'stroke-dasharray':'8 6' }, K.tg);
el('circle', { cx:984, cy:730, r:11, fill:C.fg }, K.tg);
el('text', { x:1004, y:716, fill:C.fg, 'font-size':34, class:'mono' }, K.tg).textContent = 'b';
K.lwe = el('text', { x:675, y:230, fill:C.P, 'font-size':96, class:'mono', 'text-anchor':'middle' }, kT); K.lwe.textContent = 'LWE';
K.fm = ktx(kT, 675, 370, [['A', C.P], ['·', C.fg], ['s', C.S], [' + ', C.fg], ['e', C.S], [' = ', C.fg], ['b', C.P]], 72, { 'text-anchor':'middle' });
K.lock = lockIcon(k2, C.P, 160, 420, 1.8); gsap.set(K.lock._sh, { y:-16 });
K.key = keyIcon(kT, C.S, 960, 530, 0.9);
K.cap0 = el('rect', { x:435, y:470, width:480, height:200, rx:100, fill:'none', stroke:C.P, 'stroke-width':4, 'stroke-dasharray':'12 10' }, k2);
K.q0 = el('text', { x:675, y:605, fill:C.red, 'font-size':110, class:'mono', 'text-anchor':'middle' }, kT); K.q0.textContent = '?';

// 82 칸 (12×7 중 82): 칸마다 가족 글리프 (격자 점·곡선·해시 줄·막대)
K.grid = el('g', { opacity:0 }, k1);
const glyph = (g, f, col) => {
  if (f === 0) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) el('circle', { cx:30 + a * 14, cy:22 + b * 14, r:4, fill:col }, g);
  else if (f === 1) el('path', { d:'M22 56Q44 0 66 34Q70 44 62 56', fill:'none', stroke:col, 'stroke-width':4 }, g);
  else if (f === 2) for (let a = 0; a < 4; a++) el('rect', { x:20, y:18 + a * 11, width:48 - (a % 2) * 14, height:5, rx:2, fill:col }, g);
  else for (let a = 0; a < 4; a++) el('rect', { x:20 + a * 13, y:56 - (8 + ((a * 7) % 5) * 7), width:8, height:8 + ((a * 7) % 5) * 7, rx:2, fill:col }, g); };
for (let n = 0; n < 82; n++) { const c = n % 12, r = Math.floor(n / 12), g = el('g', {}, K.grid);
  g._bd = el('rect', { x:0, y:0, width:88, height:72, rx:12, fill:C.card2, stroke:C.line, 'stroke-width':2 }, g);
  const f = n === 41 ? 0 : n === 58 ? 1 : (n * 5 + r) % 4; glyph(g, f, n === 41 ? C.P : C.dim);
  g._x0 = 100 + c * 97; g._y0 = 230 + r * 86; gsap.set(g, { x:g._x0, y:g._y0 }); K.cells.push(g); }
K.ky = K.cells[41]; K.sk = K.cells[58];
K.n82 = el('text', { x:100, y:190, fill:C.P, 'font-size':80, class:'mono', opacity:0 }, k1); K.n82.textContent = '0';
K.dots = el('g', { opacity:0 }, k1);
for (let k = 0; k < 25; k++) el('circle', { cx:330 + k * 30, cy:164, r:10, fill:C.fg, opacity:0.7 }, K.dots);
K.n25 = el('text', { x:1100, y:180, fill:C.fg, 'font-size':52, class:'mono', opacity:0 }, k1); K.n25.textContent = '25';

// ── B (10 끝과 같음) · G · R
K.B = stageB({ stashRed:true });
[-28, -14].forEach(dy => $('L-b').insertBefore(el('rect', { x:1345, y:520 + dy, width:490, height:120, rx:16, fill:C.card2,
  stroke:C.E, 'stroke-width':3, opacity:0.4 }), K.B.stash));
K.hg = el('text', { x:1660, y:330, 'font-size':40, 'text-anchor':'middle' }, $('L-b')); K.hg.textContent = '⏳';
K.G = gauge(128, 0);
K.xP = el('text', { x:1600, y:899, fill:C.red, 'font-size':48, class:'mono', 'text-anchor':'middle' }, $('L-meter'));
K.xP.textContent = '✕';
K.R = rail(2005);
