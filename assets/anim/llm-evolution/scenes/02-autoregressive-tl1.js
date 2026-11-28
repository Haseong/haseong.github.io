// 02-autoregressive: 타임라인 b1~b4 (+ step)
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const T = (l, t) => tl.addLabel(l, t);
const DEC = E.layers.slice(4);
// 한 스텝: 앞 칩들 → 스택 → 새 칩 i 가 960,560 에서 생겨 슬롯 i 로
function step(i, t, red) {
  tl.to(E.fun.slice(0, i), { opacity:1, attr:{ stroke:C.white }, duration:0.2 }, t)
    .to(E.fun.slice(0, i), { opacity:0.35, attr:{ stroke:C.line }, duration:0.3 }, t + 0.4)
    .to(DEC.map(g => g._a), { attr:{ fill:'#2b4a6a' }, duration:0.12, yoyo:true, repeat:1, stagger:0.1 }, t + 0.3)
    .to(DEC.map(g => g._f), { attr:{ fill:'#3a4560' }, duration:0.12, yoyo:true, repeat:1, stagger:0.1 }, t + 0.35)
    .to(E.outL, { opacity:1, duration:0.2 }, t + 0.8)
    .set(E.chips[i], { x:960, y:560, opacity:0, scale:0.6, transformOrigin:'50% 50%' }, t)
    .to(E.chips[i], { opacity:1, scale:1, duration:0.4, ease:'back.out(1.7)' }, t + 0.9)
    .to(E.chips[i], { x:CX(i), y:96, duration:0.8 }, t + 1.4)
    .to(E.loop, { opacity:1, duration:0.3, yoyo:true, repeat:1 }, t + 1.4)
    .to(E.slots[i], { opacity:0, duration:0.3 }, t + 2.0)
    .to(E.outL, { opacity:0.3, duration:0.3 }, t + 2.0);
  if (i < 5) tl.to(E.cursor, { x:CX(i + 1), duration:0.3 }, t + 2.1);
  if (red) {
    tl.to(E.kv.slice(0, i).map(g => g._rd), { opacity:1, duration:0.15, stagger:0.06 }, t + 0.3)
      .to(E.kv.slice(0, i), { scale:1.15, transformOrigin:'50% 50%', duration:0.15, yoyo:true, repeat:1, stagger:0.06 }, t + 0.3)
      .to(E.kv.slice(0, i).map(g => g._rd), { opacity:0.35, duration:0.4 }, t + 1.0)
      .fromTo(E.kv[i], { opacity:0, y:740 }, { opacity:1, y:790, duration:0.5, ease:'power3.out' }, t + 1.0);
  }
}
// b1 0.0 — 두 부분(ENC·DEC), 점수표는 B 가림 격자로
T('b1', 0);
E.layers.forEach((g, k) => tl.to(g, { x:k < 4 ? 110 : 700, y:440 + 80 * (k % 4), duration:0.8 }, 0));
tl.to([E.tagE, E.tagD], { opacity:1, duration:0.4 }, 0.4)
  .to([E.x4, E.n2, E.nL2], { opacity:0, duration:0.3, ease:'power2.in' }, 0)
  .to(E.dial, { opacity:0, duration:0.4 }, 0)
  .to(E.grid, { x:1420, y:636, scale:0.7, duration:0.9 }, 0)
  .to(E.gframe, { attr:{ stroke:C.line }, duration:0.5 }, 0.2)
  .to(E.g12, { opacity:0, duration:0.4 }, 0.5).to(E.g6g, { opacity:1, duration:0.4 }, 0.5)
  .to(E.gpu, { opacity:0.35, duration:0.6 }, 0.2)
  .to(E.chips.slice(2), { opacity:0, duration:0.5 }, 0.1)
  .to(E.slots.slice(2), { opacity:1, duration:0.4 }, 0.3)
  .to(E.layers.slice(0, 4).map(g => g._a), { attr:{ fill:'#2b4a6a' }, duration:0.3, yoyo:true, repeat:1 }, 1.2)
  .to(DEC.map(g => g._a), { attr:{ fill:'#2b4a6a' }, duration:0.3, yoyo:true, repeat:1 }, 1.9)
  .to(E.layers.slice(0, 4).map(g => g._a), { attr:{ fill:'#2b4a6a' }, duration:0.3, yoyo:true, repeat:1 }, 2.6)
  .to(DEC.map(g => g._a), { attr:{ fill:'#2b4a6a' }, duration:0.3, yoyo:true, repeat:1 }, 3.3);
// b2 4.9 — 쓰는 쪽만
T('b2', 4.9);
tl.to(E.layers.slice(0, 4), { x:-200, opacity:0, duration:0.6, ease:'power2.in', stagger:0.05 }, 4.9)
  .to(E.tagE, { opacity:0, duration:0.3 }, 4.9)
  .to(DEC, { x:370, duration:0.8 }, 5.2).to(E.tagD, { attr:{ x:630 }, duration:0.8 }, 5.2)
  .to(E.mT, { opacity:0, duration:0.4 }, 5.0).to(E.mG, { opacity:1, duration:0.4 }, 5.3)
  .to(E.fun.slice(0, 2), { opacity:0.35, duration:0.5 }, 5.6)
  .to(E.cursor, { opacity:1, duration:0.3 }, 5.4)
  .to(E.cursor, { opacity:0.25, duration:0.45, yoyo:true, repeat:4, ease:'sine.inOut' }, 5.8)
  .to(DEC.map(g => g._a), { attr:{ stroke:C.white }, duration:0.3, yoyo:true, repeat:1, stagger:0.15 }, 6.4);
// b3 9.8 / b4 14.7
T('b3', 9.8); step(2, 9.8);
tl.to(E.cursor, { opacity:0.3, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 12.4);
T('b4', 14.7); step(3, 14.7);
tl.to(E.cursor, { opacity:0.3, duration:0.4, yoyo:true, repeat:1, ease:'sine.inOut' }, 17.2);
