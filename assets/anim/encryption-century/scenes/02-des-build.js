// 02-des: A 영역 — 01 끝 배치(섞기 상자) → DES 라벨·블록·라운드 → 열쇠망 (design/02-des.md)
const E = { pt:[], ctH:[], bars:[], conv:[], div:[], nodes:[], chords:[] };
const a0 = $('L-a0'), a1 = $('L-a1'), a2 = $('L-a2'), LT = $('L-top'), defs = document.querySelector('defs');
function gr1(id, c1, c2, x1, y1, x2, y2) {
  const g = el('linearGradient', { id, gradientUnits:'userSpaceOnUse', x1, y1, x2, y2 }, defs);
  el('stop', { offset:0, 'stop-color':c1 }, g); el('stop', { offset:1, 'stop-color':c2 }, g); return `url(#${id})`; }
const txt = (p, x, y, s, fill, fs, o = {}) => { const t = el('text', Object.assign({ x, y, fill, 'font-size':fs, class:'mono',
  'text-anchor':'middle' }, o), p); t.textContent = s; return t; };

// DES 묶음 (07 이 재사용하는 모양: rect 375,360 600×300 rx24 card, S 4, 막대 16개 x=415+34k)
E.des = el('g', {}, a0);
E.conv = []; E.div = [];
const gConv = gr1('g2c', C.MSG, C.S, 0, 184, 0, 360), gDiv = gr1('g2d', C.S, C.CI, 0, 660, 0, 800);
for (let i = 0; i < 10; i++) {
  E.conv.push(el('path', { d:`M${MX(i) + 48} 184L${415 + 58 * i + 7} 360`, pathLength:1, fill:'none', stroke:gConv,
    'stroke-width':3, opacity:0.5 }, E.des));
  E.div.push(el('path', { d:`M${415 + 58 * i + 7} 660L${MX(i) + 48} 800`, pathLength:1, fill:'none', stroke:gDiv,
    'stroke-width':3, opacity:0.5 }, E.des)); }
E.box = el('rect', { x:375, y:360, width:600, height:300, rx:24, fill:C.card, stroke:C.S, 'stroke-width':4 }, E.des);
for (let k = 0; k < 16; k++) E.bars.push(el('rect', { x:415 + 34 * k, y:400, width:14, height:220, rx:7, fill:C.S, opacity:0.5 }, E.des));
E.flash = E.bars.map(b => el('rect', { x:+b.getAttribute('x') - 2, y:398, width:18, height:224, rx:9, fill:C.white,
  opacity:0, filter:'url(#glow)' }, E.des));
const plate = (t, w, h, dy) => { const g = el('g', { opacity:0 }, t.parentNode), x = +t.getAttribute('x'), y = +t.getAttribute('y');
  el('rect', { x:x - w / 2, y:y - dy, width:w, height:h, rx:10, fill:C.bg }, g); g.appendChild(t); t.removeAttribute('opacity'); return g; };
E.desT = plate(txt(E.des, 675, 340, 'DES', C.S, 48), 130, 50, 42);
E.pow56 = plate(txt(E.des, 675, 720, '2⁵⁶', C.S, 40), 90, 48, 38);
E.big = txt(a1, 1130, 620, '≈7.2×10¹⁶', C.S, 34, { opacity:0 });
E.r16 = txt(a1, 1110, 530, '×16', C.fg, 48, { opacity:0 });
E.ibm = txt(a1, 1000, 400, 'IBM', C.dim, 24, { opacity:0, 'text-anchor':'start' });
// 평문 줄 · 해치 줄
for (let i = 0; i < 10; i++) {
  E.pt.push(letter(a2, MSG[i], C.MSG, MX(i), 100));
  const h = letter(a2, '', C.CI, MX(i), 800);
  el('rect', { x:0, y:0, width:96, height:84, rx:12, fill:'url(#hatch)', opacity:0.55 }, h); E.ctH.push(h); }
E.brk = el('path', { d:`M${MX(0)} 186V198H${MX(7) + 96}V186`, fill:'none', stroke:C.MSG, 'stroke-width':4, opacity:0 }, a1);
E.b64bg = el('rect', { x:503, y:204, width:80, height:46, rx:10, fill:C.bg, opacity:0 }, a1);
E.b64 = txt(a1, 543, 240, '64', C.MSG, 36, { opacity:0 });
// 열쇠 (01 끝: 빨강) + 연결선 + 카운터 + 2ᵏ → 56
E.keyS = keyIcon(a1, C.S, 100, 465, 1);
gsap.set(E.keyS.children, { attr:{ stroke:C.red } }); gsap.set(E.keyS.querySelectorAll('rect'), { attr:{ fill:C.red } });
E.kLink = el('path', { d:'M316 510H372', fill:'none', stroke:C.S, 'stroke-width':6 }, a0);
E.cnt = txt(a1, 210, 430, '11111111', C.red, 40);
E.pow = txt(a1, 210, 640, '2ᵏ', C.red, 48); E.pow.setAttribute('transform', 'matrix(1,0,0,1,-14.44922,-14.5)');   // 01 끝 잔여 변환 그대로
E.k56 = txt(a1, 210, 640, '56', C.S, 48, { opacity:0 });

// 열쇠망: 중심 (675,470) r300, 노드 24개. 앨리스 k=12, 밥 k=0. b6 에 8개(45° 간격), b7 에 24개
const RC = [675, 470], RR = 280, NP = k => [RC[0] + RR * Math.cos(k * Math.PI / 12), RC[1] - RR * Math.sin(k * Math.PI / 12)];
E.net = el('g', {}, a1);
E.chordG = el('g', {}, E.net);
const FIRST = [12, 0, 6, 18, 3, 9, 15, 21];
E.order = FIRST.concat([...Array(24).keys()].filter(k => !FIRST.includes(k)));
E.order.forEach((k, j) => { for (let m = 0; m < j; m++) { const k2 = E.order[m], [x1, y1] = NP(k), [x2, y2] = NP(k2);
  const ab = (k === 0 && k2 === 12) || (k === 12 && k2 === 0);
  const c = el('path', { d:`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`, pathLength:1, fill:'none',
    stroke:C.S, 'stroke-width':j < 8 ? 2.5 : 1.5, opacity:0 }, E.chordG);
  c._j = j; if (ab) E.ab = c; E.chords.push(c); } });
E.order.forEach((k, j) => { const [x, y] = NP(k), who = k === 12 ? 'A' : k === 0 ? 'B' : null;
  const n = el('circle', { cx:x, cy:y, r:who ? 16 : 10, fill:who ? C[who] : C.fg, 'fill-opacity':who ? 1 : 0.8, opacity:0 }, E.net);
  n._j = j; E.nodes.push(n); });
E.nLab = txt(a1, 200, 400, 'n', C.dim, 30, { opacity:0 });
E.nVal = txt(a1, 200, 480, '2', C.fg, 64, { opacity:0 });
E.pLab = txt(a1, 1150, 400, 'n(n−1)/2', C.dim, 28, { opacity:0 });
E.pVal = txt(a1, 1150, 480, '1', C.S, 56, { opacity:0 });
E.q = txt(LT, 675, 512, '?', C.red, 120, { opacity:0 });
E.qbg = el('circle', { cx:675, cy:470, r:62, fill:C.bg, opacity:0 }, a1);
