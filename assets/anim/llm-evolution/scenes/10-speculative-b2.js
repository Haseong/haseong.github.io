// 10-speculative: 요소 2 — 초안 줄(위), 채점지(가운데), 도장 자국, 정답 칩, 고스트 줄
const DW = LANG === 'en' ? ['The','cat','chased','a','ball'] : ['고양이가','공을','쫓아','놀이터까지','신나게'];
const DX = k => 280 + k*140, DY = 160, CY = 420, CW = 128, CH = 104;
// 초안 자리 점선 (처음부터 흐림)
for (let k = 0; k < 5; k++) E.slot.push(el('rect', { x:DX(k), y:DY, width:CW, height:CH, rx:16, fill:'none',
  stroke:C.pink, 'stroke-width':3, 'stroke-dasharray':'10 8', opacity:0 }, A0));
// 채점지 카드 + 칸 점선
E.sheet = el('rect', { x:262, y:390, width:712, height:300, rx:22, fill:C.card, stroke:C.line, 'stroke-width':3, opacity:0 }, A0);
// HBM 적층(왼쪽) + 가중치 통로(채점지 아래 → teacher)
E.stk = el('g', { opacity:0 }, A0);
for (let k = 0; k < 5; k++) el('rect', { x:84 + k*6, y:400 + k*52, width:150 - k*12, height:42, rx:8, fill:C.card2, stroke:C.vio, 'stroke-width':3 }, E.stk);
E.wbus = el('rect', { x:240, y:706, width:750, height:26, rx:13, fill:C.card2, stroke:C.vio, 'stroke-width':2, opacity:0 }, A0);
E.wbusF = el('rect', { x:240, y:706, width:0, height:26, rx:13, fill:'url(#hatch)', stroke:C.vio, 'stroke-width':2, opacity:0 }, A1);
E.cslot = [0,1,2,3,4].map(k => el('rect', { x:DX(k), y:CY, width:CW, height:CH, rx:16, fill:'none',
  stroke:C.steel, 'stroke-width':3, 'stroke-dasharray':'10 8', opacity:0 }, A0));
// 초안 칩 1회차
const mkD = (words, arr, o = 0) => words.forEach((w, k) => { const c = chip(k + o, A2, { w:CW, h:CH, fs:24, text:w, stroke:C.pink });
  gsap.set(c, { x:DX(k), y:DY, opacity:0 }); arr.push(c); });
mkD(DW, E.d);
mkD(WORDS.slice(1, 6), E.d2, 1);
// 도장 자국 ✓/✕ (칩 아래 y 660)
const mark = (s, col, x) => { const t = el('text', { x, y:650, fill:col, 'font-size':64, 'font-weight':800, 'text-anchor':'middle', opacity:0 }, TOP);
  t.textContent = s; return t; };
for (let k = 0; k < 5; k++) E.mk.push(mark(k === 3 ? '✕' : '✓', k === 3 ? C.red : C.green, DX(k) + CW/2));
E.mk2 = [0,1,2,3,4].map(k => mark('✓', C.green, DX(k) + CW/2));
// 스캔 띠
E.scan = el('rect', { x:DX(0) - 14, y:CY - 14, width:30, height:CH + 28, rx:10, fill:C.cyan, opacity:0 }, A1);
// 선생님 정답 칩 (d4 자리 위에서 내려옴)
E.fix = chip(3, A2, { w:CW, h:CH, fs:24, stroke:C.steel });
gsap.set(E.fix, { x:DX(3), y:CY - 150, opacity:0 });
// 연결 화살표: 초안 → 채점지 → 선생님
E.ar1 = el('path', { d:`M${DX(2)+64} ${DY+CH+14} L${DX(2)+64} ${CY-16}`, stroke:C.pink, 'stroke-width':4, fill:'none', 'marker-end':'url(#ah)', opacity:0 }, A1);
E.ar2 = el('path', { d:'M1044 540 L1046 540', stroke:C.steel, 'stroke-width':4, fill:'none', opacity:0 }, A1);
E.ar3 = el('path', { d:`M${DX(1)+68} 700 L${DX(1)+68} 790`, stroke:C.green, 'stroke-width':4, fill:'none', 'marker-end':'url(#ah)', opacity:0 }, A1);
// 고스트 줄: 선생님 혼자 쓴 줄(steel 점선 칩, out-row 위)
for (let k = 0; k < 4; k++) { const g = el('g', { opacity:0 }, A1);
  el('rect', { x:0, y:0, width:120, height:72, rx:14, fill:'none', stroke:C.steel, 'stroke-width':3, 'stroke-dasharray':'8 6' }, g);
  const t = el('text', { x:60, y:46, fill:C.steel, 'font-size':22, 'font-weight':700, 'text-anchor':'middle' }, g); t.textContent = WORDS[k];
  gsap.set(g, { x:160 + k*136, y:722 }); E.gh.push(g); }
E.eq = el('text', { x:1010, y:872, fill:C.green, 'font-size':72, 'font-weight':800, 'text-anchor':'middle', opacity:0 }, TOP);
E.eq.textContent = '=';
// 학생↔선생님 점선 (b8)
E.link = el('path', { d:'M270 250 C560 330 760 330 1040 380', stroke:C.steel, 'stroke-width':3, 'stroke-dasharray':'8 8', fill:'none', opacity:0 }, A0);
