// 09-quant-moe: 타임라인 b1~b2
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const T = (l, t) => tl.addLabel(l, t);
const Rr = rail(2024), M = meter(0.42);
// b1 0.0 — cache-row 가 cache-slot 으로 축소, hbm-big 그려짐, w-main 차오름, M 42→60
T('b1', 0);
railSpan(tl, Rr, 2023, 2024, 0);
tl.to(E.hbm, { opacity:1, duration:0.3 }, 0)
  .to(E.hbmR, { attr:{ 'stroke-dashoffset':0 }, duration:0.9 }, 0)
  .to(E.row, { x:770, y:-20, scaleX:0.2727, scaleY:1.667, transformOrigin:'0 0', duration:0.9 }, 0)
  .to(E.rowF, { opacity:0, duration:0.5 }, 0.2)
  .to(E.grow, { opacity:0, duration:0.4 }, 0)
  .to(E.slot, { opacity:0.25, duration:0.4 }, 0.6)
  .to(E.kvT, { opacity:1, duration:0.4 }, 0.8)
  .to(E.w, { attr:{ y:WY, height:WH }, duration:0.7 }, 0.1)
  .to(E.bBox, { opacity:1, duration:0.5 }, 0.5);
meterTo(tl, M, 0.60, 2.4);
tl.to(E.w, { attr:{ 'stroke-width':9 }, duration:0.2, yoyo:true, repeat:3, ease:'sine.inOut' }, 3.4);
// b2 4.9 — num-16 등장 → 6.4 8칸 → 8.4 4칸, w-main 1/2 → 1/4, ghost 남음
T('b2', 4.9);
tl.set(E.nT, { textContent:'16' }, 4.9).to([E.nT, E.bitL], { opacity:1, duration:0.3 }, 4.9)
  .to(E.nb, { opacity:1, duration:0.2, stagger:0.03 }, 4.9)
  .to(E.qbF, { opacity:1, duration:0.4 }, 5.2).to(E.qbL, { opacity:1, duration:0.4 }, 5.2)
  .to(E.qb, { opacity:1, attr:{ width:460 }, duration:0.8 }, 5.4)
  .to(E.nb.slice(8), { opacity:0, y:30, duration:0.6, ease:'power2.in', stagger:0.03 }, 6.4)
  .set(E.nT, { textContent:'8' }, 6.7)
  .set(E.ghost, { opacity:0.8 }, 6.4)
  .to(E.w, { attr:{ height:WH / 2 }, duration:0.8 }, 6.4)
  .to(E.qb, { attr:{ width:440 }, duration:0.6 }, 6.6)
  .to(E.nb.slice(4, 8), { opacity:0, y:30, duration:0.6, ease:'power2.in', stagger:0.03 }, 8.4)
  .set(E.nT, { textContent:'4' }, 8.7)
  .to(E.w, { attr:{ height:155 }, duration:0.8 }, 8.4)
  .to(E.qb, { attr:{ width:400 }, duration:0.6 }, 8.6)
  .to(E.ghost, { opacity:0.4, duration:0.3, yoyo:true, repeat:1, ease:'sine.inOut' }, 9.3);
