// 00-rnn: 요소 생성 (design/00-rnn.md 좌표 그대로)
const NS = 'http://www.w3.org/2000/svg';
const C = { bg:'#0b0f17', card:'#121a28', card2:'#172133', line:'#263247', fg:'#e3e9f2',
  dim:'#9aa7bb', mute:'#64728a', cyan:'#4fd6e0', red:'#ff5d5d', steel:'#8b9bb8', white:'#ffffff' };
function el(tag, a, p) { const e = document.createElementNS(NS, tag);
  for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
const $ = id => document.getElementById(id);
const STR = { ko:['고양이가','공을','쫓아','집까지','신나게','달렸다'], en:['The','cat','chased','the','ball','home'] };
const WORDS = STR[new URLSearchParams(location.search).get('lang')] || STR.ko;
const WC = ['#7fb8ff','#f4c06b','#8fe0a6','#c9a2ff','#ff9fc4','#6fd8d0'];
const CX = i => 115 + 196 * i;              // 칩·셀·띠 칸 x
const E = { chips:[], drops:[], cells:[], arrows:[], gates:[], bands:[], slots:[], bars:[],
  cores:[], tcells:[], arcs:[], net:[] };

// ── A: 토큰칩 줄 (y150, 140×104)
for (let i = 0; i < 6; i++) {
  const g = el('g', {}, $('L-chips'));
  el('rect', { x:0, y:0, width:160, height:124, rx:16, fill:C.card2, stroke:C.line, 'stroke-width':3, class:'chip-bd' }, g);
  el('rect', { x:0, y:0, width:160, height:124, rx:16, fill:WC[i], opacity:0.10 }, g);
  el('rect', { x:22, y:104, width:116, height:6, rx:3, fill:WC[i] }, g);
  const w = el('text', { x:80, y:72, fill:WC[i], 'font-size':34, 'font-weight':700, 'text-anchor':'middle',
    'data-l10n':'w'+i }, g); w.textContent = WORDS[i];
  gsap.set(g, { x:CX(i), y:120 }); E.chips.push(g);
  const d = el('text', { x:0, y:0, fill:WC[i], 'font-size':28, 'font-weight':700, 'text-anchor':'middle', opacity:0,
    'data-l10n':'w'+i }, $('L-top')); d.textContent = WORDS[i];
  gsap.set(d, { x:CX(i)+80, y:196 }); E.drops.push(d);
}
E.cursor = el('rect', { x:-6, y:-6, width:172, height:136, rx:20, fill:'none', stroke:C.cyan, 'stroke-width':4, opacity:0 }, $('L-top'));
gsap.set(E.cursor, { x:CX(0), y:120 });

// ── A: RNN 셀 줄 (y400, 140×140) + 화살표 + LSTM 문
E.lane = el('line', { x1:CX(0), y1:316, x2:CX(5)+160, y2:316, stroke:C.fg, 'stroke-width':6, 'stroke-linecap':'round', opacity:0.5 }, $('L-cells'));
for (let i = 0; i < 6; i++) {
  const g = el('g', {}, $('L-cells'));
  const r = el('rect', { x:0, y:0, width:160, height:160, rx:24, fill:C.card, stroke:C.line, 'stroke-width':3 }, g);
  el('use', { href:'#gl-loop', x:40, y:30, width:80, height:80 }, g);
  const gt = el('g', { opacity:0 }, g);
  for (let k = 0; k < 3; k++) el('rect', { x:42+k*34, y:118, width:12, height:30, rx:4, fill:C.dim }, gt);
  gsap.set(g, { x:CX(i), y:330 }); E.cells.push(g); E.gates.push(gt); g._r = r;
  if (i < 5) E.arrows.push(el('line', { x1:CX(i)+164, y1:410, x2:CX(i)+192, y2:410, stroke:C.line,
    'stroke-width':5, 'marker-end':'url(#ah)' }, $('L-cells')));
}
E.lbl = el('text', { x:0, y:0, fill:C.dim, 'font-size':30, class:'mono', 'text-anchor':'middle',
  transform:'translate(72 410) rotate(-90)' }, $('L-cells')); E.lbl.textContent = 'RNN';
E.lbl2 = el('text', { x:0, y:0, fill:C.cyan, 'font-size':30, class:'mono', 'text-anchor':'middle', opacity:0,
  transform:'translate(72 410) rotate(-90)' }, $('L-cells')); E.lbl2.textContent = 'LSTM';

// ── A: 메모 카드 (120×110, 띠 6줄)
E.memo = el('g', { opacity:0 }, $('L-cells'));
el('rect', { x:0, y:0, width:140, height:124, rx:14, fill:C.card2, stroke:C.cyan, 'stroke-width':3 }, E.memo);
for (let k = 0; k < 6; k++) E.bands.push(el('rect', { x:14, y:12+k*18, width:112, height:11, rx:5, fill:WC[k], opacity:0 }, E.memo));
gsap.set(E.memo, { x:CX(0)+10, y:516 });
// 지나간 메모 잔상: 셀 아래에 남아 점점 흐려짐 (망각을 눈으로)
E.ghosts = [...Array(6)].map((_, i) => { const g = el('g', { opacity:0 }, $('L-cells'));
  el('rect', { x:0, y:0, width:140, height:124, rx:14, fill:C.card, stroke:C.dim, 'stroke-width':2, 'stroke-dasharray':'8 6' }, g);
  for (let k = 0; k <= i; k++) el('rect', { x:14, y:12+k*18, width:112, height:11, rx:5, fill:WC[k], opacity: k === 0 ? 0.7 : 0.4 }, g);
  gsap.set(g, { x:CX(i)+10, y:516 }); return g; });


// ── A: 구분선 + 기억 띠 (y730~930)
el('line', { x1:110, y1:668, x2:1260, y2:668, stroke:C.line, 'stroke-width':2 }, $('L-strip'));
for (let i = 0; i < 6; i++) {
  const g = el('g', {}, $('L-strip'));
  el('rect', { x:0, y:0, width:160, height:250, rx:16, fill:C.card, stroke:C.line, 'stroke-width':2 }, g);
  const u = el('text', { x:80, y:56, fill:WC[i], 'font-size':26, 'font-weight':700, 'text-anchor':'middle', opacity:0.55,
    'data-l10n':'w'+i }, g); u.textContent = WORDS[i];
  el('rect', { x:44, y:84, width:72, height:152, rx:8, fill:'none', stroke:C.line, 'stroke-width':2 }, g);
  const b = el('rect', { x:48, y:88, width:64, height:144, rx:6, fill:WC[i] }, g);
  gsap.set(b, { scaleY:0, transformOrigin:'50% 100%' });
  gsap.set(g, { x:CX(i), y:684 }); E.slots.push({ g, u }); E.bars.push(b);
}
E.xmark = el('text', { x:CX(0)+80, y:850, fill:C.red, 'font-size':72, class:'mono', 'text-anchor':'middle', opacity:0 }, $('L-strip'));
E.xmark.textContent = '✕';
E.trace = el('line', { x1:CX(0)+80, y1:244, x2:CX(0)+80, y2:684, stroke:C.red, 'stroke-width':3,
  'stroke-dasharray':'10 10', opacity:0 }, $('L-strip'));

// ── A: 모든 칩 쌍을 잇는 호 (b8), 반원 배치 그물 (handoff)
const HP = [...Array(6)].map((_, i) => { const a = Math.PI*(1-i/5); return [675+330*Math.cos(a), 480-330*Math.sin(a)+40]; });
const defs = document.querySelector('svg defs');
for (let i = 0; i < 6; i++) for (let j = i+1; j < 6; j++) {
  const x1 = CX(i)+80, x2 = CX(j)+80, h = 22*(j-i)+10, m = (x1+x2)/2;
  const gid = `wg${i}${j}`, gr = el('linearGradient', { id:gid, gradientUnits:'userSpaceOnUse',
    x1:HP[i][0]+80, y1:HP[i][1]+62, x2:HP[j][0]+80, y2:HP[j][1]+62 }, defs);
  el('stop', { offset:'0', 'stop-color':WC[i] }, gr); el('stop', { offset:'1', 'stop-color':WC[j] }, gr);
  E.arcs.push(el('path', { d:`M${x1} 112 Q${m} ${112-2*h} ${x2} 112`, fill:'none', stroke:C.cyan,
    'stroke-width':3, 'stroke-dasharray':'8 8', opacity:0 }, $('L-arcs')));
  E.net.push(el('line', { x1:HP[i][0]+80, y1:HP[i][1]+62, x2:HP[j][0]+80, y2:HP[j][1]+62, stroke:`url(#${gid})`,
    'stroke-width':3.5, opacity:0 }, $('L-arcs')));
}
E.HP = HP;
E.WC = WC;
