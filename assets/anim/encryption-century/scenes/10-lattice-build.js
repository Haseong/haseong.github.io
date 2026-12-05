// 10-lattice: 09 끝 배치(양자컴퓨터·문제 카드) + 격자 + B·G·R (design/10-lattice.md)
const Z = { qb:[], pts:[], lns:[], cards:[] };
const z0 = $('L-a0'), z1 = $('L-a1'), z2 = $('L-a2'), zT = $('L-top');
const LO = [400, 500], LU = [96, 28], LV = [-26, 92];
const LP = (i, j) => [LO[0] + i * LU[0] + j * LV[0], LO[1] + i * LU[1] + j * LV[1]];
const inBox = (x, y) => x >= 80 && x <= 1270 && y >= 90 && y <= 920;
// 어느 텍스트든: parts = [[글자, 색], ...] 를 tspan 으로
function ztx(p, x, y, parts, fs, o = {}) {
  const t = el('text', Object.assign({ x, y, 'font-size':fs, class:'mono' }, o), p);
  parts.forEach(([s, c]) => { el('tspan', { fill:c }, t).textContent = s; }); return t; }

// 격자: 선(u·v 방향) 먼저, 점 위에
Z.lat = el('g', { opacity:0 }, z0);
for (let i = -16; i <= 16; i++) for (let j = -8; j <= 8; j++) { const [x, y] = LP(i, j); if (!inBox(x, y)) continue;
  [[LU, 'u'], [LV, 'v']].forEach(([d]) => { const x2 = x + d[0], y2 = y + d[1];
    if (inBox(x2, y2)) Z.lns.push(el('line', { x1:x, y1:y, x2, y2, stroke:C.P, 'stroke-width':1.5, opacity:0.45 }, Z.lat)); });
  if (Math.abs(i) <= 2 && Math.abs(j) <= 2) continue;     // 가운데 25점은 큐비트가 변해서 된다
  Z.pts.push(el('circle', { cx:x, cy:y, r:7, fill:C.P }, Z.lat)); }
Z.basis = el('g', { opacity:0 }, z1);
[[LU, 'u'], [LV, 'v']].forEach(([d, n]) => {
  el('line', { x1:LO[0], y1:LO[1], x2:LO[0] + d[0] * 0.92, y2:LO[1] + d[1] * 0.92, stroke:C.fg, 'stroke-width':5, 'marker-end':'url(#ah)' }, Z.basis);
  el('text', { x:LO[0] + d[0] + (n === 'u' ? 10 : -34), y:LO[1] + d[1] + (n === 'u' ? 8 : 10), fill:C.fg, 'font-size':34, class:'mono' }, Z.basis).textContent = n; });

// 09 끝: 양자컴퓨터 (400,500) 440×440 + 큐비트 5×5
Z.qc = el('rect', { x:180, y:280, width:440, height:440, rx:30, fill:C.card, stroke:C.qu, 'stroke-width':4 }, z1);
Z.qg = el('g', {}, z1);
Z.links = [];   // 09 끝의 큐비트 연결선 (b2 에서 사라짐)
for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++)
  Z.links.push(el('line', { x1:262 + 80 * c, y1:340 + 80 * r, x2:298 + 80 * c, y2:340 + 80 * r, stroke:C.qu, 'stroke-width':2, opacity:0.35 }, z1));
for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { const q = el('circle', { cx:240 + 80 * c, cy:340 + 80 * r, r:22,
  fill:C.qu, 'fill-opacity':0.25, stroke:C.qu, 'stroke-width':3 }, Z.qg); q._to = LP(c - 2, r - 2); Z.qb.push(q); }
// 문제 카드 2장 (빨강 테두리 + ✕)
[['N=p×q', 300], ['gˣ mod p', 560]].forEach(([s, y]) => { const g = el('g', {}, z2);
  g._bd = el('rect', { x:0, y:0, width:440, height:150, rx:20, fill:C.card, stroke:C.red, 'stroke-width':4 }, g);
  el('text', { x:200, y:91, fill:C.fg, 'font-size':44, class:'mono', 'text-anchor':'middle' }, g).textContent = s;
  g._x = el('text', { x:410, y:91, fill:C.red, 'font-size':48, class:'mono', 'text-anchor':'middle' }, g); g._x.textContent = '✕';
  gsap.set(g, { x:760, y }); Z.cards.push(g); });

// ── B: 09 끝 (이브 상자 빨강 + 사본 2장 + ⏳)
Z.B = stageB({ stashRed:true });
[-28, -14].forEach(dy => $('L-b').insertBefore(el('rect', { x:1345, y:520 + dy, width:490, height:120, rx:16, fill:C.card2,
  stroke:C.E, 'stroke-width':3, 'stroke-dasharray':'10 8', opacity:0.4 }), Z.B.stash));
Z.hg = el('text', { x:1660, y:330, 'font-size':40, 'text-anchor':'middle' }, $('L-b')); Z.hg.textContent = '⏳';

// ── G: S 128 (고스트 256) · P 0 (✕, 고스트 128) / R: 2025 (1994─2025)
Z.G = gauge(128, 0);
Z.xP = el('text', { x:1600, y:899, fill:C.red, 'font-size':48, class:'mono', 'text-anchor':'middle' }, $('L-meter'));
Z.xP.textContent = '✕';
Z.R = rail(2025);
