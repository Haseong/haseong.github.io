// 14-loop: 타임라인 2 (b5~b9) + finish
// b5 21.1 — 1바퀴: 전체 맥락(cyan, 칩 전부) / 2바퀴: 게이트 열고 다듬기(green)
T('b5', 21.1);
tl.to(E.ins.map(c => c._bd), { attr:{ stroke:C.cyan }, duration:0.3, stagger:0.06 }, 21.1);
run(21.4, 0.55, C.green);
tl.to(E.gate, { opacity:1, duration:0.3 }, 22.6)
  .to(E.gate[0], { x:-10, duration:0.4 }, 23.0).to(E.gate[1], { x:10, duration:0.4 }, 23.0)
  .to(E.ins.map(c => c._bd), { attr:{ stroke:C.line }, duration:0.4 }, 24.8)
  .to(E.layers[0]._r, { attr:{ stroke:C.green }, duration:0.3, yoyo:true, repeat:1 }, 25.0);

// b6 26.5 — 1바퀴 KV 6쌍, 2바퀴 KV 를 따로 두려다(M 고스트 0.52) → 공유
T('b6', 26.5);
tl.to(E.kvL1, { opacity:1, duration:0.3 }, 26.5)
  .to(E.kv1, { opacity:1, duration:0.3, stagger:0.12, ease:'power3.out' }, 26.5)
  .to(E.kv2, { opacity:1, duration:0.3, stagger:0.12, ease:'power3.out' }, 27.6);
meterGhost(tl, E.M, 0.52, 27.6, 0.8);
tl.to(E.M.ghost, { attr:{ stroke:C.red }, duration:0.3 }, 28.2)
  .to(E.kv2, { x:'+=5', duration:0.05, yoyo:true, repeat:5 }, 28.6)
  .to(E.share, { opacity:1, duration:0.5 }, 29.2)
  .to(E.kv1, { y:'-=8', duration:0.2, yoyo:true, repeat:1, stagger:0.05 }, 29.6)
  .to(E.kv2.slice(0, 4), { opacity:0.25, duration:0.5 }, 30.0)
  .to(E.M.ghost, { opacity:0, attr:{ x1:E.M.x0 + E.M.W * 0.26, x2:E.M.x0 + E.M.W * 0.26, stroke:C.vio }, duration:0.8 }, 30.2);

// b7 31.9 — 2바퀴는 최근 몇 토큰만 따로
T('b7', 31.9);
tl.to(E.kv2.slice(0, 4), { opacity:0, duration:0.4 }, 31.9)
  .to(E.kv2.slice(4), { opacity:0, duration:0.3 }, 32.3)
  .to(E.rec, { opacity:1, duration:0.4, stagger:0.15, ease:'back.out(1.7)' }, 32.3)
  .to(E.recBox, { opacity:1, duration:0.4 }, 32.8)
  .to([E.ins[4]._bd, E.ins[5]._bd], { attr:{ stroke:C.green }, duration:0.3 }, 33.0)
  .to(E.recBox, { attr:{ 'stroke-width':5 }, duration:0.3, yoyo:true, repeat:3 }, 33.8)
  .to([E.ins[4]._bd, E.ins[5]._bd], { attr:{ stroke:C.line }, duration:0.4 }, 35.6);
run(34.2, 0.3, C.green);

// b8 36.8 — 30B 실험: 19.2 → 30.4
T('b8', 36.8);
const s = { a:0, b:0 };
tl.to(E.b30, { opacity:1, duration:0.3 }, 36.8)
  .to(E.s1, { attr:{ width:252 }, duration:0.8 }, 36.9)
  .to(E.s1t, { opacity:1, duration:0.2 }, 36.9)
  .to(s, { a:19.2, duration:0.8, onUpdate:() => { E.s1t.textContent = s.a.toFixed(1); } }, 36.9)
  .to(E.s2, { attr:{ width:400 }, duration:1.0 }, 38.0)
  .to(E.s2t, { opacity:1, duration:0.2 }, 38.0)
  .to(s, { b:30.4, duration:1.0, onUpdate:() => { E.s2t.textContent = s.b.toFixed(1); } }, 38.0)
  .to(E.s2t, { scale:1.15, svgOrigin:'1790 390', duration:0.2, yoyo:true, repeat:1, ease:'back.out(1.7)' }, 39.1);
run(40.0, 0.35, C.green);

// b9 42.7 — 가중치 그대로 ✓, 깊이 ×2, 750B ?
T('b9', 42.7);
tl.to(E.wOk, { opacity:1, duration:0.4, ease:'back.out(1.7)' }, 42.7)
  .to(E.wBar, { opacity:0.6, duration:0.3, yoyo:true, repeat:1 }, 42.9)
  .to(E.dTx2, { scale:1.2, svgOrigin:'1815 225', duration:0.25, yoyo:true, repeat:1 }, 43.6)
  .to(E.b750, { opacity:1, duration:0.4 }, 45.0)
  .to(E.q750, { opacity:1, duration:0.3 }, 45.4)
  .to(E.q750, { opacity:0.3, duration:0.5, yoyo:true, repeat:3, ease:'sine.inOut' }, 45.8);
T('end', 47.7);
// handoff out: 15 시작 좌표로 복귀 (KV 890+56j,300 / recent 1114·1170,470 / 상자 1106,460)
tl.to(E.ghostL, { opacity:0, duration:0.4 }, 47.7)
  .to(E.share, { attr:{ d:'M664 452 C760 452 820 360 882 340' }, duration:1.0 }, 47.8)
  .to(E.kv1, { x:(j) => 890 + 56 * j, y:300, scale:1, duration:1.0 }, 47.8)
  .to(E.rec, { x:(i) => 890 + 56 * (4 + i), y:470, scale:1, duration:1.0 }, 47.8)
  .to(E.recBox, { attr:{ x:1106, y:460, width:116, height:92 }, duration:1.0 }, 47.8)
  .to(E.kvL1, { attr:{ x:860, y:340 }, 'font-size':24, duration:1.0 }, 47.8)
  .to(E.ins, { x:(i) => 150 + 140 * i, y:740, scale:1.25, duration:1.0 }, 47.8)
  .to(E.cur, { x:976, y:740, attr:{ height:90 }, duration:1.0 }, 47.8);
finish(tl, 49.2, [[0, 'stack'], [4.9, 'loop'], [10.3, 'ut'], [15.2, 'glm'], [21.1, 'pass'], [26.5, 'share'], [31.9, 'recent'], [36.8, 'score'], [42.7, 'depth']]);
