// 01-attention: 타임라인 b9~end + finish
// b9 41.2 — 층을 수십 개: 격자 오른쪽, 층 카드 8장
T('b9', 41.2);
tl.to(E.grid, { x:720, duration:0.8 }, 41.2)
  .to([E.outV, E.sig], { opacity:0, duration:0.3 }, 41.2)
  .to(E.qkvL, { opacity:0, duration:0.3 }, 41.2)
  .to([...E.vq, ...E.vk, ...E.vv], { y:408, opacity:0, duration:0.6, stagger:0.01, ease:'power2.in' }, 41.3)
  .to(E.layers, { opacity:1, duration:0.4, stagger:0.08, ease:'power3.out' }, 41.4)
  .from(E.layers, { y:'-=30', duration:0.5, stagger:0.08, ease:'power3.out' }, 41.4)
  .to(E.layers.map(g => g.children[1]), { attr:{ fill:'#1f3550' }, duration:0.2, yoyo:true, repeat:1, stagger:0.15 }, 42.4)
  .to(E.layers.map(g => g.children[2]), { attr:{ fill:'#2a3346' }, duration:0.2, yoyo:true, repeat:1, stagger:0.15 }, 42.6)
  .to(E.model, { x:110, y:340, duration:0.8 }, 41.6)
  .to(E.dial, { opacity:0.5, duration:0.5 }, 42.0);
// b10 45.6 — 단어 2배 → 쌍 4배 (6×6 → 12×12)
T('b10', 45.6);
tl.to(E.nL, { opacity:1, duration:0.3 }, 45.6)
  .to(E.g6, { opacity:0, duration:0.4 }, 46.2).to([...E.rbar, ...E.cbar], { opacity:0, duration:0.3 }, 46.2)
  .to(E.g12g, { opacity:1, duration:0.4 }, 46.2)
  .from(E.g12, { scale:0.3, transformOrigin:'50% 50%', duration:0.4, stagger:{ each:0.004, grid:[12, 12], from:'start' } }, 46.2)
  .to(E.nL, { opacity:0, duration:0.2 }, 46.4).to(E.nL2, { opacity:1, duration:0.3 }, 46.5)
  .to(E.x4, { opacity:1, duration:0.3 }, 47.2)
  .from(E.x4, { scale:0.4, transformOrigin:'0% 50%', duration:0.4, ease:'back.out(1.7)' }, 47.2)
  .to(E.chips, { scaleX:0.92, transformOrigin:'50% 50%', duration:0.4, yoyo:true, repeat:1, stagger:0.05 }, 48.0)
  .to(E.g12, { opacity:'+=0.2', duration:0.3, yoyo:true, repeat:1, stagger:{ each:0.004, from:'end' } }, 48.4);
// b11 50.5 — N² 의 무게
T('b11', 50.5);
tl.to(E.gframe, { attr:{ stroke:C.red }, duration:0.3 }, 50.5)
  .to(E.grid, { x:'+=6', duration:0.05, yoyo:true, repeat:5, ease:'none' }, 50.6)
  .to(E.n2, { opacity:1, duration:0.3 }, 50.8)
  .from(E.n2, { scale:0.4, transformOrigin:'0% 50%', duration:0.4, ease:'back.out(1.7)' }, 50.8)
  .to(E.grid, { scale:1.03, transformOrigin:'201px 201px', duration:0.6, yoyo:true, repeat:3, ease:'sine.inOut' }, 51.6);
T('end', 54.5);
tl.set(E.cur, { x:11 * 34 - 4, y:11 * 34 - 4, attr:{ width:38, height:38 } }, 54.5)
  .to(E.cur, { opacity:1, duration:0.3, yoyo:true, repeat:2, ease:'sine.inOut' }, 54.5);
finish(tl, 56.0, [[0, 'attn'], [9.8, 'qkv'], [21.1, 'parallel'], [30.4, 'order'], [35.3, 'rope'], [45.6, 'n2']]);
