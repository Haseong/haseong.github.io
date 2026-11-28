// 10-speculative: 요소 1 — teacher·out-row·M·R (09 끝 → 10, 끝은 11 시작 배치)
const E = { out:[], d:[], mk:[], gh:[], slot:[], d2:[] };
const A0 = $('L-a0'), A1 = $('L-a1'), A2 = $('L-a2'), B = $('L-b'), TOP = $('L-top');
const tl = gsap.timeline({ paused:true });
E.M = meter(0.38);
E.mw = el('rect', { x:E.M.x0, y:E.M.y0, width:E.M.W*0.30, height:E.M.H, rx:12, fill:'url(#hatch)', stroke:C.steel, 'stroke-width':3, opacity:0.35 }, E.M.extra);
E.pink = el('rect', { x:E.M.x0+E.M.W*0.38, y:E.M.y0, width:0, height:E.M.H, rx:6, fill:C.pink }, E.M.extra);
E.R = rail(2024);
// HBM 틀(09 잔상) — 0.25 → 사라짐
E.hbm = el('rect', { x:80, y:90, width:1190, height:830, rx:24, fill:'none', stroke:C.vio, 'stroke-width':3, 'stroke-dasharray':'14 10', opacity:0.25 }, A0);
// 09 덩어리 (blob) → teacher 몸통으로 변형
E.blob = el('rect', { x:1040, y:180, width:180, height:260, rx:60, fill:'url(#hatch)', stroke:C.steel, 'stroke-width':4 }, A0);
// teacher (큰 상태: 머리 cx1130 cy190 r62, 몸통 990,270 280×330) — 끝에 11 크기로 줄어듦
E.tbody = el('rect', { x:990, y:270, width:280, height:330, rx:40, fill:C.card, stroke:C.steel, 'stroke-width':5, opacity:0 }, A0);
E.tw = el('rect', { x:1030, y:310, width:200, height:200, rx:16, fill:'url(#hatch)', stroke:C.steel, 'stroke-width':0, opacity:0 }, A0);
E.thead = el('circle', { cx:1130, cy:190, r:62, fill:C.card, stroke:C.steel, 'stroke-width':5, opacity:0 }, A0);
E.tglow = el('rect', { x:1030, y:310, width:200, height:200, rx:16, fill:'none', stroke:C.white, 'stroke-width':6, opacity:0, filter:'url(#glow)' }, A1);
// 도장 (teacher 오른손 옆)
E.stamp = el('g', { opacity:0 }, TOP);
el('rect', { x:-22, y:-58, width:44, height:40, rx:10, fill:C.steel }, E.stamp);
el('rect', { x:-36, y:-20, width:72, height:22, rx:6, fill:C.card2, stroke:C.steel, 'stroke-width':4 }, E.stamp);
gsap.set(E.stamp, { x:1240, y:640 });
// out-row: 09 끝 120×72 @ y812 (x=160+136k). w0..w2 보임, w3 은 나중
for (let k = 0; k < 6; k++) { const c = chip(k, A2, { w:120, h:72 }); gsap.set(c, { x:160 + k*136, y:812, opacity:k < 3 ? 1 : 0 }); E.out.push(c); }
E.cur = el('rect', { x:0, y:0, width:8, height:72, rx:3, fill:C.cyan }, TOP);
gsap.set(E.cur, { x:560, y:812 });
// student (최종 11 배치: translate 1082,372 scale0.7). 시작은 왼쪽 밖, 크게(scale 2.2)
E.stu = el('g', { opacity:0 }, A2);
E.sbody = el('rect', { x:8, y:38, width:56, height:46, rx:14, fill:C.card, stroke:C.pink, 'stroke-width':4 }, E.stu);
E.shead = el('circle', { cx:36, cy:18, r:16, fill:C.card, stroke:C.pink, 'stroke-width':4 }, E.stu);
E.pen = el('rect', { x:70, y:20, width:8, height:46, rx:3, fill:C.pink, transform:'rotate(30 74 43)' }, E.stu);
gsap.set(E.stu, { x:-200, y:150, scale:2.2, transformOrigin:'0 0' });
E.sw = el('rect', { x:110, y:420, width:150, height:110, rx:12, fill:'url(#hatch)', stroke:C.pink, 'stroke-width':4, opacity:0 }, A1);
