// 10-lattice: 식 패널(해 x=3, y=5) · 소거 열 · 유령 식 · LWE · 목표점 · 자물쇠 (design/10-lattice.md)
const EQ = [[2, 3, 21, +1], [5, 1, 20, -1], [1, 3, 18, -1]];      // a·x + b·y = c, 잡음 e
Z.panel = el('g', { opacity:0 }, z1);
el('rect', { x:100, y:110, width:680, height:400, rx:24, fill:C.card, stroke:C.line, 'stroke-width':3 }, Z.panel);
Z.eq = [], Z.rhs = [], Z.rhsN = [], Z.nz = [];
EQ.forEach(([a, b, c, e], k) => { const y = 220 + k * 100;
  Z.eq.push(ztx(Z.panel, 150, y, [[a + '', C.P], ['x + ', C.fg], [b + '', C.P], ['y = ', C.fg]], 60));
  Z.rhs.push(ztx(Z.panel, 500, y, [[c + '', C.P]], 60));
  Z.rhsN.push(ztx(Z.panel, 500, y, [[(c + e) + '', C.P]], 60, { opacity:0 }));
  const g = el('g', { opacity:0 }, Z.panel);
  el('rect', { x:0, y:0, width:104, height:62, rx:14, fill:C.S, 'fill-opacity':0.12, stroke:C.S, 'stroke-width':3 }, g);
  el('text', { x:52, y:44, fill:C.S, 'font-size':38, class:'mono', 'text-anchor':'middle' }, g).textContent = (e > 0 ? '+' : '−') + '1';
  gsap.set(g, { x:640, y:y - 46 }); Z.nz.push(g); });
// 소거 열 x820: 깨끗한 답 / 잡음 섞인 답 (바탕 카드 위)
Z.elBg = el('rect', { x:800, y:120, width:470, height:470, rx:24, fill:C.card, stroke:C.line, 'stroke-width':3, opacity:0 }, z1);
const elim = (rows, col) => rows.map(([s, c2], k) => ztx(z1, 830, 190 + k * 92, [[s, c2 || col]], 46, { opacity:0 }));
Z.elA = elim([['(1)−(3)', C.dim], ['x = 3'], ['y = 5'], ['(2) 5·3+5 = 20', C.dim]], C.fg);
Z.okA = el('text', { x:1240, y:466, fill:C.green, 'font-size':52, class:'mono', 'text-anchor':'middle', opacity:0 }, z1);
Z.okA.textContent = '✓';
Z.elB = elim([['(1)−(3)', C.dim], ['x = 5'], ['y = 4'], ['(2) 5·5+4 = 29', C.dim]], C.CI);
Z.neB = ztx(z1, 1110, 560, [['≠ 19', C.CI]], 46, { opacity:0 });
Z.arr = el('line', { x1:790, y1:180, x2:820, y2:180, stroke:C.fg, 'stroke-width':4, 'marker-end':'url(#ah)', opacity:0 }, z1);

// 유령 식 16줄 (모두 x=3, y=5 를 만족): 아래 띠 4×4
Z.gh = [];
for (let k = 0; k < 16; k++) { const a = (k * 7 + 2) % 9 + 1, b = (k * 5 + 3) % 9 + 1;
  Z.gh.push(ztx(z1, 110 + (k % 4) * 295, 620 + Math.floor(k / 4) * 84, [[`${a}x+${b}y=${3 * a + 5 * b}`, C.P]], 40, { opacity:0 })); }

// LWE 라벨·식 (b6) — 끝에 가운데 위로 이동
Z.lwe = el('text', { x:215, y:720, fill:C.P, 'font-size':80, class:'mono', 'text-anchor':'middle', opacity:0 }, zT);
Z.lwe.textContent = 'LWE';
Z.chip = el('text', { x:215, y:770, fill:C.dim, 'font-size':24, class:'mono', 'text-anchor':'middle', opacity:0 }, z1);
Z.chip.textContent = 'REGEV';
Z.fm = ztx(zT, 300, 880, [['A', C.P], ['·', C.fg], ['s', C.S], [' + ', C.fg], ['e', C.S], [' = ', C.fg], ['b', C.P]], 60,
  { 'text-anchor':'middle', opacity:0 });
// 목표점: 격자점 L* = LP(6,1) = (950,760), 잡음 섞인 b = (984,730)
Z.tg = el('g', { opacity:0 }, z1);
for (let i = 5; i <= 7; i++) for (let j = 0; j <= 2; j++) { const [x, y] = LP(i, j);
  el('circle', { cx:x, cy:y, r:9, fill:C.P, opacity:i === 6 && j === 1 ? 1 : 0.6 }, Z.tg); }
Z.nc = el('circle', { cx:950, cy:760, r:50, fill:C.S, 'fill-opacity':0.08, stroke:C.S, 'stroke-width':3, 'stroke-dasharray':'8 6' }, Z.tg);
Z.bp = el('circle', { cx:984, cy:730, r:11, fill:C.fg }, Z.tg);
el('text', { x:1004, y:716, fill:C.fg, 'font-size':34, class:'mono' }, Z.tg).textContent = 'b';
Z.fix = el('path', { d:'M984 730L950 760', pathLength:1, fill:'none', stroke:C.S, 'stroke-width':5, opacity:0 }, z1);
Z.okT = el('text', { x:900, y:830, fill:C.green, 'font-size':52, class:'mono', 'text-anchor':'middle', opacity:0 }, z1);
Z.okT.textContent = '✓';
// 작은 양자컴퓨터 + 헤매는 경로 (격자점 사이)
Z.qm = el('g', { opacity:0 }, z1);
el('rect', { x:-55, y:-55, width:110, height:110, rx:14, fill:C.card, stroke:C.qu, 'stroke-width':4 }, Z.qm);
for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) el('circle', { cx:-28 + 28 * c, cy:-28 + 28 * r, r:9,
  fill:C.qu, 'fill-opacity':0.25, stroke:C.qu, 'stroke-width':2 }, Z.qm);
gsap.set(Z.qm, { x:1180, y:620 });
Z.wander = [LP(7, 0), LP(5, 2), LP(7, 2), LP(5, 0), LP(6, 2), LP(7, 1)];
Z.qq = el('text', { x:1180, y:900, fill:C.qu, 'font-size':72, class:'mono', 'text-anchor':'middle', opacity:0 }, z1);
Z.qq.textContent = '?';
// 자물쇠 + 열쇠
Z.lock = lockIcon(z2, C.P, 520, 690, 1.1); gsap.set(Z.lock, { opacity:0 });
Z.key = keyIcon(zT, C.S, 970, 700, 0.55); gsap.set(Z.key, { opacity:0 });
// 양자 빔: 작은 양자컴퓨터 → 카드 2장 / → 식(튕김)
Z.beam = [[1120, 580, 1240, 395], [1120, 600, 1240, 560]].map(([x1, y1, x2, y2]) => el('path', { d:`M${x1} ${y1}L${x2} ${y2}`,
  pathLength:1, fill:'none', stroke:C.qu, 'stroke-width':6, opacity:0, filter:'url(#glow)' }, zT));
Z.bnc = el('path', { d:'M1125 640L700 840L760 930', pathLength:1, fill:'none', stroke:C.qu, 'stroke-width':6, opacity:0, filter:'url(#glow)' }, zT);
Z.okL = el('text', { x:640, y:800, fill:C.green, 'font-size':60, class:'mono', 'text-anchor':'middle', opacity:0 }, zT);
Z.okL.textContent = '✓';
// 끝: 점선 캡슐 틀 + 빨강 ?
Z.cap = el('rect', { x:435, y:470, width:480, height:200, rx:100, fill:'none', stroke:C.P, 'stroke-width':4, 'stroke-dasharray':'12 10', opacity:0 }, z2);
Z.q = el('text', { x:675, y:605, fill:C.red, 'font-size':110, class:'mono', 'text-anchor':'middle', opacity:0 }, zT);
Z.q.textContent = '?';
