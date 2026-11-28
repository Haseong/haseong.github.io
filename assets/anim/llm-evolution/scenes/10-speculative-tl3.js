// 10-speculative: 타임라인 3 — b7(속도) b8(2회차 전부 통과) b9(학생 메모리 문제) · 11 시작 배치로 마무리
// b7 30.9 — B 시간 막대·카운터, A 에선 2회차 초안을 씀
T('b7', 30.9);
tl.to([E.tsl, E.tsp, E.sep], { opacity:1, duration:0.3 }, 30.9)
  .to(E.tbS, { attr:{ width:380 }, duration:1.0, ease:'power2.inOut' }, 30.9)
  .to(E.tbP, { attr:{ width:150 }, duration:0.6, ease:'power2.inOut' }, 32.0)
  .to([E.cg, E.ng], { opacity:1, duration:0.4, ease:'back.out' }, 32.8)
  .to([E.cd, E.nd], { opacity:1, duration:0.4, ease:'back.out' }, 34.0)
  .to([...E.mk, E.sheet], { opacity:0.25, duration:0.4 }, 30.9)
  .to(E.slot, { opacity:0.35, duration:0.3 }, 31.0);
E.d2.forEach((c, k) => { const t = 31.6 + k * 0.32;
  tl.to(E.pen, { attr:{ transform:'rotate(10 74 43)' }, duration:0.12, yoyo:true, repeat:1 }, t)
    .fromTo(c, { opacity:0, scale:0.6, transformOrigin:'50% 50%' }, { opacity:1, scale:1, duration:0.3, ease:'back.out' }, t + 0.05); });
tl.to(E.slot, { opacity:0, duration:0.3 }, 33.4)
  .to(E.d2.map(c => c._bd), { 'stroke-width':6, duration:0.25, yoyo:true, repeat:3 }, 34.2);
// b8 36.3 — 학생이 선생님 말투 닮음(점선 + steel 테두리) → 5개 전부 ✓
T('b8', 36.3);
tl.to(E.link, { opacity:0.8, duration:0.5 }, 36.3)
  .to([E.sbody, E.shead], { stroke:C.steel, duration:0.25, yoyo:true, repeat:1 }, 36.4)
  .to(E.mk, { opacity:0, duration:0.3 }, 36.6)
  .to(E.sheet, { opacity:1, duration:0.3 }, 36.8)
  .to(E.d2, { y:420, duration:0.6, ease:'power2.inOut', stagger:0.05 }, 37.0)
  .to(E.tglow, { opacity:1, duration:0.3, yoyo:true, repeat:1 }, 37.3);
[0,1,2,3,4].forEach(k => { const t = 37.8 + k * 0.38;
  tl.to(E.stamp, { x:280 + k*140 + 64, y:590, duration:0.2 }, t)
    .to(E.mk2[k], { opacity:1, duration:0.12 }, t + 0.2)
    .to(E.d2[k]._bd, { stroke:C.green, duration:0.15 }, t + 0.2); });
tl.to(E.stamp, { x:1240, y:640, duration:0.3 }, 39.8)
  .to(E.d2, { y:812, opacity:0, duration:0.6, ease:'power2.inOut' }, 40.0)
  .set(E.wbusF, { opacity:0.9, attr:{ width:0 } }, 37.3).to(E.wbusF, { attr:{ width:750 }, duration:0.9, ease:'none' }, 37.3)
  .to(E.tickF[NT++], { opacity:0.85, duration:0.3 }, 37.9)
  .to(E.out[5], { opacity:1, duration:0.3 }, 40.4).to(E.cur, { x:968, duration:0.3 }, 40.4)
  .to(E.mk2, { opacity:0.3, duration:0.3 }, 40.4);
// b9 41.2 — 학생 red, 학생 가중치 블록 → M 분홍 조각
T('b9', 41.2);
tl.to([E.sbody, E.shead], { stroke:C.red, duration:0.2 }, 41.2)
  .to(E.stu, { x:'+=8', duration:0.05, yoyo:true, repeat:5, ease:'none' }, 41.3)
  .to(E.stk, { opacity:0.12, duration:0.3 }, 41.5)
  .to(E.sw, { opacity:1, duration:0.5 }, 41.8)
  .to(E.sw, { attr:{ x:E.M.x0 + E.M.W*0.38, y:E.M.y0, width:E.M.W*0.08, height:E.M.H }, duration:0.9, ease:'power2.inOut' }, 42.3)
  .to(E.sw, { opacity:0, duration:0.2 }, 43.2)
  .to(E.pink, { attr:{ width:E.M.W*0.08 }, stroke:C.red, 'stroke-width':3, duration:0.3 }, 43.2)
  .to(E.bS, { opacity:1, attr:{ width:120 }, duration:0.5 }, 42.0);
// 44.2~45.7 handoff: 11 시작 배치
const HO = 44.2, hd = 1.2, ez = 'power2.inOut';
tl.to([E.sheet, ...E.cslot, ...E.mk2, ...E.mk, E.fix, E.link, E.stamp, E.mw, E.eq, E.ar1, E.ar3, ...E.d, E.stk, E.wbus, E.wbusF, ...E.tick, ...E.tickF], { opacity:0, duration:0.6 }, HO)
  .to(E.bcard.parentNode, { opacity:0, duration:0.8 }, HO)
  .to(E.thead, { attr:{ cx:1130, cy:222, r:42 }, 'stroke-width':4, duration:hd, ease:ez }, HO)
  .to(E.tbody, { attr:{ x:1060, y:276, width:140, height:164, rx:24 }, fill:'none', 'stroke-width':4, duration:hd, ease:ez }, HO)
  .to(E.tw, { attr:{ x:1070, y:296, width:120, height:120, rx:10 }, duration:hd, ease:ez }, HO)
  .to(E.stu, { x:1082, y:372, scale:0.7, duration:hd, ease:ez }, HO)
  .to([E.sbody, E.shead], { stroke:C.pink, duration:0.4 }, HO + 0.6)
  .to(E.pen, { opacity:0, duration:0.4 }, HO)
  .to(E.pink, { 'stroke-width':0, duration:0.4 }, HO + 0.8)
  .to([E.out[4], E.out[5]], { opacity:0, duration:0.5 }, HO)
  .to(E.cur, { x:608, y:760, duration:hd, ease:ez }, HO)
  .to(R.dot, { attr:{ cx:yx(2023) }, duration:0.8 }, HO)
  .to(R.span, { attr:{ width:0, x:yx(2023) }, duration:0.8 }, HO);
const shrink = (c, k) => { const ch = [...c.children];
  tl.to(c, { x:160 + 112*k, y:760, duration:hd, ease:ez }, HO)
    .to([ch[0], ch[1]], { attr:{ width:96 }, duration:hd, ease:ez }, HO)
    .to(ch[2], { attr:{ x:96*0.14, width:96*0.72 }, duration:hd, ease:ez }, HO)
    .to(ch[3], { attr:{ x:48 }, duration:hd, ease:ez }, HO)
    .to(c._bd, { stroke:C.line, 'stroke-width':3, duration:0.4 }, HO); };
E.out.slice(0, 4).forEach(shrink);
for (let k = 0; k < 3; k++) tl.to(E.cur, { opacity:0.2, duration:0.25, yoyo:true, repeat:1 }, 27.0 + k * 1.2);
finish(tl, 47.2, [[0, 'slow'], [5.4, 'same'], [10.8, 'draft'], [15.7, 'check'], [20.6, 'accept'], [26.0, 'equal'], [30.9, 'speed'], [36.3, 'match'], [41.2, 'student']]);
