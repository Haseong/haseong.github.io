// 07-des-to-aes: A 영역 1 — 곡선·DES 상자·평문 줄·전용 기계·열쇠 줄·진행 막대·PC (design/07-des-to-aes.md)
const D7 = { pt:[], chips:[], rows:[], pcs:[], cand:[], kl:[], lb:[], hex:[], st:[] };
const a0 = $('L-a0'), a1 = $('L-a1'), a2 = $('L-a2'), LT = $('L-top'), defs = document.querySelector('defs');
const tx = (p, s, x, y, col, fs, o = {}) => { const e = el('text', Object.assign({ x, y, fill:col, 'font-size':fs, class:'mono',
  'text-anchor':'middle' }, o), p); e.textContent = s; return e; };
const grad = (id, c0, c1, u) => { const g = el('linearGradient', u ? { id, gradientUnits:'userSpaceOnUse', x1:u[0], y1:u[1], x2:u[2], y2:u[3] }
  : { id, x1:'0', y1:'0', x2:'1', y2:'0' }, defs);
  el('stop', { offset:'0', 'stop-color':c0 }, g); el('stop', { offset:'1', 'stop-color':c1 }, g); return `url(#${id})`; };

// 타원곡선 (06 끝 그대로): y²=x³−x+1, 중심 (675,505) ±560/±380
D7.curveG = el('g', {}, a0);
{ const xr = -1.3247, xm = 2.2, ym = 3.07, px = x => 115 + (x - xr) / (xm - xr) * 1120, py = y => 505 - y / ym * 380;
  let up = [], dn = [];
  for (let k = 0; k <= 80; k++) { const x = xr + (xm - xr) * (k / 80) ** 1.6, y = Math.sqrt(Math.max(0, x * x * x - x + 1));
    up.push(`${px(x).toFixed(1)} ${py(y).toFixed(1)}`); dn.unshift(`${px(x).toFixed(1)} ${py(-y).toFixed(1)}`); }
  D7.curve = el('path', { d:'M' + dn.concat(up).join('L'), fill:'none', stroke:C.P, 'stroke-width':4, opacity:0.25,
    'vector-effect':'non-scaling-stroke' }, D7.curveG); }

// DES 상자 (02·06 과 같은 모양)
D7.des = el('g', {}, a1);
D7.desBox = el('rect', { x:375, y:360, width:600, height:300, rx:24, fill:C.card, stroke:C.red, 'stroke-width':4 }, D7.des);
D7.bars = [];
for (let k = 0; k < 16; k++) D7.bars.push(el('rect', { x:415 + 34 * k, y:400, width:14, height:220, rx:7, fill:C.S, opacity:0.5 }, D7.des));
D7.desT = tx(D7.des, 'DES', 675, 340, C.S, 48);
D7.des56 = tx(D7.des, '2⁵⁶', 675, 720, C.S, 40);

// 평문 줄 y100
for (let i = 0; i < 10; i++) { D7.pt.push(letter(a2, MSG[i], C.MSG, MX(i), 100)); gsap.set(D7.pt[i], { opacity:0 }); }

// 전용 기계 (EFF): 260×400, 칩 4×8
D7.cab = el('g', { opacity:0 }, a1);
el('rect', { x:80, y:250, width:260, height:400, rx:20, fill:C.card, stroke:C.line, 'stroke-width':3 }, D7.cab);
for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++)
  D7.chips.push(el('rect', { x:100 + 58 * c, y:270 + 46 * r, width:44, height:32, rx:5, fill:C.card2, stroke:C.fg,
    'stroke-width':2, opacity:0.55 }, D7.cab));
D7.eff = tx(D7.cab, 'EFF', 80, 236, C.dim, 24, { 'text-anchor':'start' });
D7.n1856 = tx(D7.cab, '1,856', 210, 700, C.fg, 40);
D7.usd = tx(D7.cab, '$250K', 210, 752, C.fg, 40);

// 후보 열쇠 줄 (56비트 = 16진 14자리), 결정적 LCG
D7.kw = el('g', { opacity:0 }, a1);
el('rect', { x:1000, y:250, width:270, height:400, rx:18, fill:C.card, stroke:C.S, 'stroke-width':3 }, D7.kw);
el('rect', { x:1010, y:260, width:250, height:380 }, el('clipPath', { id:'kclip' }, defs));
D7.kroll = el('g', {}, el('g', { 'clip-path':'url(#kclip)' }, D7.kw));
{ let s = 7; const hx = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return '0123456789ABCDEF'[(s >> 16) & 15]; };
  for (let r = 0; r < 40; r++) { let k = ''; for (let j = 0; j < 14; j++) k += hx();
    D7.rows.push(tx(D7.kroll, k, 1135, 292 + 40 * r, C.S, 24, { opacity:0.75 })); } }
D7.found = el('rect', { x:1012, y:262 + 40 * 8, width:246, height:40, rx:8, fill:'none', stroke:C.green, 'stroke-width':3, opacity:0 }, D7.kw);
D7.ok = tx(D7.kw, '✓', 1240, 236, C.green, 40, { opacity:0 });

// 진행 막대 = 나중의 2⁵⁶ 막대 (y790) + 2¹²⁸ 막대 (y860)
D7.bar = [790, 860].map((y, k) => { const g = el('g', { opacity:0 }, a1);
  el('rect', { x:200, y, width:1050, height:40, rx:10, fill:C.card2, stroke:C.line, 'stroke-width':2 }, g);
  const f = el('rect', { x:200, y, width:0, height:40, rx:10, fill:C.S, opacity:0.7 }, g);
  tx(g, k ? '2¹²⁸' : '2⁵⁶', 80, y + 32, C.S, 34, { 'text-anchor':'start' }); return { g, f }; });
D7.timer = tx(a1, '', 1250, 762, C.fg, 40, { 'text-anchor':'end', opacity:0 });

// PC 24대 + ×100,000
D7.pcG = el('g', { opacity:0 }, a1);
for (let k = 0; k < 24; k++) { const g = el('g', {}, D7.pcG), x = 330 + 38 * k;
  el('rect', { x, y:868, width:32, height:22, rx:3, fill:C.card2, stroke:C.fg, 'stroke-width':2 }, g);
  el('rect', { x:x + 12, y:891, width:8, height:8, fill:C.fg }, g); D7.pcs.push(g); }
D7.x100k = tx(D7.pcG, '×100,000', 75, 896, C.dim, 30, { 'text-anchor':'start' });
