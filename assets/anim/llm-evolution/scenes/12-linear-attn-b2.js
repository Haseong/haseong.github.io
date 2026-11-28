// 12-linear-attn: 요소 생성 2 — 11 B 잔상, 새 토큰 K×V, Q, RNN 잔상, B 패널
const BB = el('g', {}, B);
el('rect', { x:1320, y:70, width:540, height:630, rx:20, fill:C.card, stroke:C.line, 'stroke-width':2 }, BB);
// 11 끝 B 내용(간략 복원) → b1 에서 퇴장
E.oldB = el('g', {}, BB);
el('rect', { x:1400, y:100, width:300, height:56, rx:8, fill:'url(#hatch)' }, E.oldB);
el('rect', { x:1400, y:170, width:28, height:56, rx:8, fill:C.pink, opacity:0.9 }, E.oldB);
for (let k = 0; k < 10; k++) el('rect', { x:1350+48*k, y:300, width:40, height:40, rx:8, fill:k < 9 ? C.green : C.card2, stroke:k < 9 ? C.green : C.red, 'stroke-width':2 }, E.oldB);
el('rect', { x:1350, y:510, width:250, height:34, rx:8, fill:C.dim }, E.oldB);
el('rect', { x:1350, y:566, width:450, height:34, rx:8, fill:C.green }, E.oldB);
const tx = (p, t, x, y, c, fs, a = 'start', o = 1) => { const e = el('text', { x, y, fill:c, 'font-size':fs, class:'mono', 'text-anchor':a, opacity:o }, p); e.textContent = t; return e; };
tx(E.oldB, '85–90%', 1350, 398, C.green, 44); tx(E.oldB, 'DeepSeek-V3', 1840, 398, C.dim, 20, 'end'); tx(E.oldB, '×1.8', 1840, 670, C.green, 48, 'end');
tx(E.oldB, 'w', 1350, 122, C.dim, 24); tx(E.oldB, '+', 1442, 210, C.pink, 30); tx(E.oldB, 'TPS', 1350, 490, C.dim, 24); tx(E.oldB, '×1', 1350, 670, C.dim, 30);
el('line', { x1:1340, y1:260, x2:1840, y2:260, stroke:C.line, 'stroke-width':2 }, E.oldB);
el('line', { x1:1340, y1:440, x2:1840, y2:440, stroke:C.line, 'stroke-width':2 }, E.oldB);

// 새 토큰 K×V → 타일
E.kvn = kvPair(A2, 900, 600, 34, 72); gsap.set(E.kvn, { opacity:0 });
E.mul = tx(A2, '×', 962, 650, C.fg, 44, 'middle', 0);
E.tile = el('rect', { x:0, y:0, width:64, height:64, rx:10, fill:WC[5], opacity:0 }, A2); gsap.set(E.tile, { x:990, y:604 });
// Q 와 출력
E.q = vec(A2, C.cyan, 980, 262, 20); gsap.set(E.q, { opacity:0 });
E.qL = tx(A2, 'Q', 990, 250, C.cyan, 30, 'middle', 0);
E.qa = el('line', { x1:972, y1:310, x2:820, y2:310, stroke:C.cyan, 'stroke-width':4, 'marker-end':'url(#ahc)', opacity:0 }, A2);
E.qo = el('line', { x1:1012, y1:310, x2:1140, y2:310, stroke:C.fg, 'stroke-width':4, 'marker-end':'url(#ah)', opacity:0 }, A2);
E.out = vec(A2, WC[0], 1160, 262, 20); gsap.set(E.out, { opacity:0 });
E.qm = tx(A2, '?', 1230, 330, C.red, 56, 'middle', 0);
// 장면 중 배치(크게): Q·출력 위단 y110~300, K×V 가운데 y380~620. 40.3 에 handoff 로 복귀
E.QS = 2.4; E.KS = 2.6;
gsap.set(E.q, { x:800, y:110, scale:E.QS, transformOrigin:'0 0' });
gsap.set(E.out, { x:1200, y:110, scale:E.QS, transformOrigin:'0 0' });
gsap.set(E.qL, { attr:{ x:824, y:96, 'font-size':48 } });
gsap.set(E.qa, { attr:{ x1:790, y1:220, x2:736, y2:220, 'stroke-width':6 } });
gsap.set(E.qo, { attr:{ x1:870, y1:220, x2:1180, y2:220, 'stroke-width':6 } });
gsap.set(E.qm, { attr:{ x:1248, y:380, 'font-size':80 } });
gsap.set(E.kvn, { x:800, y:400, scale:E.KS, transformOrigin:'0 0' });
gsap.set(E.mul, { attr:{ x:950, y:530, 'font-size':96 } });
E.TX = 1030; E.TY = 400;
gsap.set(E.tile, { x:E.TX, y:E.TY, scale:3, transformOrigin:'0 0' });
// 00 RNN 메모 잔상 (140×124 점선) + 라벨
E.rnn = el('g', { opacity:0 }, A0);
el('rect', { x:0, y:0, width:140, height:124, rx:14, fill:C.card, stroke:C.dim, 'stroke-width':2, 'stroke-dasharray':'8 6' }, E.rnn);
E.rb = [...Array(6)].map((_, k) => el('rect', { x:14, y:12+k*18, width:112, height:11, rx:5, fill:WC[k], opacity:0.15 }, E.rnn));
tx(E.rnn, 'RNN', 70, 160, C.dim, 26, 'middle');
gsap.set(E.rnn, { x:960, y:400, scale:1.6, transformOrigin:'0 0' });

// B1: 크기 vs N
E.b1 = el('g', { opacity:0 }, BB);
el('line', { x1:1370, y1:380, x2:1830, y2:380, stroke:C.mute, 'stroke-width':2, 'marker-end':'url(#ah)' }, E.b1);
tx(E.b1, 'N', 1830, 412, C.dim, 24, 'end');
tx(E.b1, 'KV', 1370, 130, C.vio, 26); tx(E.b1, 'memo', 1370, 260, C.cyan, 26);
E.kvBar = el('rect', { x:1460, y:110, width:40, height:28, rx:6, fill:C.vio }, E.b1);
E.mBar = el('rect', { x:1460, y:240, width:120, height:28, rx:6, fill:C.cyan }, E.b1);
el('line', { x1:1340, y1:430, x2:1840, y2:430, stroke:C.line, 'stroke-width':2 }, E.b1);
// B2: N² 격자 → N 줄
E.dots = [];
for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) E.dots.push(el('rect', { x:1370 + c * 22, y:452 + r * 22, width:14, height:14, rx:3, fill:C.dim, opacity:0 }, BB));
E.n2 = tx(BB, 'N²', 1620, 540, C.dim, 44, 'start', 0);
E.n1 = tx(BB, 'N', 1620, 540, C.green, 44, 'start', 0);
E.x4k = tx(BB, '≤×4000', 1840, 660, C.green, 44, 'end', 0);
