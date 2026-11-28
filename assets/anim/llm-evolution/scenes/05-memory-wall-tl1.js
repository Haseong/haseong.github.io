// 05-memory-wall: 타임라인 b1~b5
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const T = (l, t) => tl.addLabel(l, t);
// b1 0.0 — 통로를 넓혀야: W·kvc → 먼 메모리 블록, GPU 이동
T('b1', 0);
railTo(tl, E.R, 2024, 0); railSpan(tl, E.R, 2024, 2026, 0);
tl.to(E.old, { opacity:0, duration:0.5, ease:'power2.in' }, 0)
  .to(E.model, { opacity:0, duration:0.4 }, 0)
  .to([E.W, E.kvc], { x:960, y:560, scaleY:0.19, scaleX:0.9, opacity:0, duration:0.8 }, 0)
  .to(E.far, { opacity:1, duration:0.4 }, 0.4)
  .to(E.gpu, { x:180, y:300, scale:0.85, opacity:1, duration:0.8 }, 0)
  .to(E.busK, { opacity:0, duration:0.3 }, 0)
  .to(E.busW, { attr:{ x:520, y:594, width:380, height:12 }, duration:0.8 }, 0)
  .to(E.busW, { attr:{ y:580, height:40 }, duration:0.5, yoyo:true, repeat:3, ease:'sine.inOut' }, 1.4)
  .to(E.stR, { attr:{ width:340 }, duration:1.2 }, 2.0)
  .to(E.cores, { attr:{ fill:C.white }, duration:0.12, yoyo:true, repeat:1, stagger:0.01 }, 3.4);
// b2 4.9 — 여러 층으로 쌓아 GPU 바로 옆 = HBM
T('b2', 4.9);
tl.to(E.far, { opacity:0, duration:0.3 }, 4.9)
  .fromTo(E.layers, { opacity:0, y:'+=160', x:'+=280' }, { opacity:1, y:'-=160', x:'-=280', duration:0.6, stagger:0.12, ease:'back.out(1.4)' }, 4.9)
  .to([E.pins, E.hL], { opacity:1, duration:0.4 }, 5.5)
  .to(E.sub, { opacity:1, duration:0.4 }, 5.3)
  .to(E.busW, { attr:{ x:470, y:448, width:150, height:64 }, duration:0.8 }, 5.2)
  .to(E.stR, { attr:{ width:200 }, duration:1.0 }, 5.6);
[6.5, 8.2].forEach(t => tl.to(E.layers, { attr:{ stroke:C.white }, duration:0.2, yoyo:true, repeat:1, stagger:0.15 }, t));
tl.to(E.busW, { opacity:0.9, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 6.6);
// b3 10.3 — 필요한 HBM 은 곱절로: B 곱셈식, A 복제
T('b3', 10.3);
tl.to(E.stepG, { opacity:0.5, duration:0.4 }, 10.3).to(E.stepG, { opacity:0, duration:0.4 }, 30.4)
  .to(E.f, { opacity:1, duration:0.5, ease:'power3.out' }, 10.4)
  .from([E.fW, E.fK, E.fU], { y:20, opacity:0, duration:0.5, stagger:0.15, ease:'power3.out' }, 10.4)
  .to(E.chips, { opacity:0.35, duration:0.5 }, 10.3)
  .to(E.ghosts.slice(0, 2), { opacity:0.8, duration:0.4, stagger:0.3 }, 11.2)
  .to(E.ghosts.slice(2, 4), { opacity:0.8, duration:0.4, stagger:0.3 }, 12.6)
  .to(E.hbm, { scale:1.04, transformOrigin:'180px 180px', duration:0.3, yoyo:true, repeat:3 }, 13.4);
// b4 15.2 — 모델 × 길이 × 사람
T('b4', 15.2);
[E.fW, E.fK, E.fU].forEach((g, k) => tl.to(g, { scale:1.18, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1,
  ease:'back.out(1.7)' }, 15.2 + 1.1 * k));
tl.to(E.ghosts[4], { opacity:0.8, duration:0.4 }, 16.3).to(E.ghosts[5], { opacity:0.8, duration:0.4 }, 17.4);
meterTo(tl, E.M, 0.82, 15.4, 2.4);
// b5 19.6 — 완판: GPU·hbm 미니로, 공급표 등장, 잠금 (첫 red)
T('b5', 19.6);
tl.to([...E.ghosts, ...E.chips, E.sub], { opacity:0, duration:0.4, ease:'power2.in' }, 19.6)
  .to(E.gpu, { opacity:0, duration:0.4 }, 19.7).to(E.gm, { opacity:1, duration:0.4 }, 19.9)
  .to(E.hbm, { x:230, y:84, scale:140 / 360, duration:0.8 }, 19.6)
  .to(E.hL, { attr:{ y:440, 'font-size':56 }, duration:0.8 }, 19.6)
  .to(E.busW, { attr:{ x:200, y:130, width:30, height:16 }, duration:0.8 }, 19.6)
  .to(E.tab, { opacity:1, duration:0.5, ease:'power3.out' }, 20.0)
  .from(E.tab, { y:30, duration:0.6, ease:'power3.out' }, 20.0)
  .to(E.cell.map(q => q._f), { attr:{ width:188 }, duration:0.6, stagger:0.08 }, 20.2)
  .to(E.f, { opacity:0.35, duration:0.4 }, 20.4);
[[0, 21.2], [3, 22.6], [4, 23.4], [5, 24.2]].forEach(([k, t]) =>
  tl.to(E.lock[k], { opacity:1, duration:0.3 }, t)
    .from(E.lock[k], { scale:0.3, duration:0.4, ease:'back.out(1.7)' }, t)
    .to(E.cell[k], { attr:{ stroke:C.red }, duration:0.3 }, t)
    .to(E.cell[k], { x:'+=6', duration:0.05, yoyo:true, repeat:5, ease:'none' }, t + 0.3));
tl.to(E.co[0], { scale:1.06, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:1 }, 21.2)
  .to(E.co[1], { scale:1.06, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:1 }, 22.6);
