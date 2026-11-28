// 11-mtp: 요소 생성 1 — teacher(→모델), student(→MTP 머리), out-row (design/11-mtp.md)
const E = { layers:[], ins:[], kv:[], br:[], b2:[] };
const A0 = $('L-a0'), A1 = $('L-a1'), A2 = $('L-a2'), B = $('L-b'), TOP = $('L-top');
E.M = meter(0.38);
E.pink = el('rect', { x:E.M.x0+E.M.W*0.38, y:E.M.y0, width:E.M.W*0.08, height:E.M.H, rx:6, fill:C.pink }, E.M.extra);
E.R = rail(2023);

// teacher: 머리·몸통·빗금 (10 끝 배치)
E.tw = el('rect', { x:1070, y:296, width:120, height:120, rx:10, fill:'url(#hatch)', opacity:0.9 }, A0);
E.tbody = el('rect', { x:1060, y:276, width:140, height:164, rx:24, fill:'none', stroke:C.steel, 'stroke-width':4 }, A0);
E.thead = el('circle', { cx:1130, cy:222, r:42, fill:C.card, stroke:C.steel, 'stroke-width':4 }, A0);
// 몸통 안 층 4장 (처음엔 숨김)
for (let k = 0; k < 4; k++) { const g = el('g', { opacity:0 }, A1);
  const r = el('rect', { x:0, y:0, width:1140, height:76, rx:16, fill:C.card2, stroke:C.steel, 'stroke-width':3 }, g);
  el('rect', { x:18, y:14, width:540, height:48, rx:9, fill:'url(#hatch)', opacity:0.7 }, g);
  el('rect', { x:582, y:14, width:540, height:48, rx:9, fill:'url(#hatch)', opacity:0.7 }, g);
  g._r = r; gsap.set(g, { x:100, y:306+92*k }); E.layers.push(g); }

// student (몸통 아래 겹침, scale 0.7)
E.stu = el('g', {}, A2);
E.sbody = el('rect', { x:8, y:38, width:56, height:46, rx:14, fill:C.card, stroke:C.pink, 'stroke-width':4 }, E.stu);
E.shead = el('circle', { cx:36, cy:18, r:16, fill:C.card, stroke:C.pink, 'stroke-width':4 }, E.stu);
gsap.set(E.stu, { x:1082, y:372, scale:0.7, transformOrigin:'0 0' });
// MTP 머리 (최종 cx520 cy190 r56)
E.mtp = el('circle', { cx:520, cy:190, r:56, fill:C.card, stroke:C.pink, 'stroke-width':4, opacity:0 }, A2);
E.mtpL = el('text', { x:520, y:112, fill:C.pink, 'font-size':36, class:'mono', 'text-anchor':'middle', opacity:0 }, A2);
E.mtpL.textContent = 'MTP';
E.neck = el('path', { d:'M520 290 L520 246', stroke:C.pink, 'stroke-width':4, fill:'none', opacity:0 }, A1);

// out-row (10 끝) — 칩 96×72, 커서
E.out = [0,1,2,3].map(i => { const c = chip(i, A2, { w:96, h:72 }); gsap.set(c, { x:160+112*i, y:760 }); return c; });
E.cur = el('rect', { x:0, y:0, width:8, height:72, rx:3, fill:C.cyan }, TOP);
gsap.set(E.cur, { x:608, y:760 });

// 몸통 위 출력 벡터 + 두 갈래
E.hv = vec(A2, C.cyan, 402, 180, 24); gsap.set(E.hv, { opacity:0 });
E.br.push(el('path', { d:'M330 130 C420 40 640 30 760 140', fill:'none', stroke:C.line, 'stroke-width':4, opacity:0 }, A1));
E.br.push(el('path', { d:'M572 176 C700 270 900 270 1000 200', fill:'none', stroke:C.line, 'stroke-width':4, opacity:0 }, A1));
E.o1 = chip(4, A2); gsap.set(E.o1, { x:760, y:100, opacity:0 });
E.o2 = chip(5, A2, { stroke:C.pink }); E.o2._bd.setAttribute('stroke-dasharray', '10 7');
gsap.set(E.o2, { x:1000, y:100, opacity:0 });
const lab = (t, x, y, c, fs = 28) => { const e = el('text', { x, y, fill:c, 'font-size':fs, class:'mono', 'text-anchor':'middle', opacity:0 }, TOP); e.textContent = t; return e; };
E.p1 = lab('+1', 840, 88, C.dim, 34); E.p2 = lab('+2', 1080, 88, C.pink, 34);
E.ok1 = lab('✓', 950, 100, C.green, 60); E.ok2 = lab('✓', 1200, 100, C.green, 60);
