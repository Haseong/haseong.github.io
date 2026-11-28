// 04-prefill-decode: 타임라인 b1~b5
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const T = (l, t) => tl.addLabel(l, t);
// b1 0.0 — 기둥0 → kvc, 나머지 정리, W·GPU·칩 줄 등장
T('b1', 0);
railTo(tl, E.R, 2022, 0);
tl.to(E.R.span, { opacity:0, duration:0.6 }, 0)
  .to(E.cols[0], { x:980, y:340, scaleY:0.7, duration:0.8 }, 0)
  .set(E.kvc, { opacity:1 }, 0.8).set(E.cols[0], { opacity:0 }, 0.8)
  .to([...E.cols.slice(1), ...E.users], { opacity:0, x:'-=60', duration:0.5, ease:'power2.in', stagger:0.03 }, 0)
  .to(E.old, { opacity:0, y:-20, duration:0.4, ease:'power2.in', stagger:0.05 }, 0)
  .to(E.model, { x:110, y:290, duration:0.8 }, 0.1)
  .to([E.W, E.gpu], { opacity:1, duration:0.5, ease:'power3.out' }, 0.2)
  .to([E.busW, E.busK], { opacity:0.6, duration:0.5 }, 0.4)
  .to(E.chips.slice(0, 5), { opacity:1, duration:0.4, stagger:0.04, ease:'power3.out' }, 0.2)
  .to(E.slot5, { opacity:1, duration:0.4 }, 0.4)
  .to(E.kvS, { scaleY:0, transformOrigin:'50% 100%', duration:0.4 }, 0.8)
  .to([E.pre, E.dec], { opacity:0.35, duration:0.4 }, 0.6)
  .to(E.pre, { opacity:1, duration:0.4, yoyo:true, repeat:1 }, 1.4).to(E.dec, { opacity:1, duration:0.4, yoyo:true, repeat:1 }, 2.4)
  .to(E.pre, { opacity:1, duration:0.4, yoyo:true, repeat:1 }, 3.4);
// b2 4.9 — 프리필: 질문 전체가 한 번에 → 캐시 채움
T('b2', 4.9);
tl.to(E.pre, { opacity:1, duration:0.3 }, 4.9).to(E.dec, { opacity:0.25, duration:0.3 }, 4.9)
  .fromTo(E.drops.slice(0, 5), { opacity:0, y:170 }, { opacity:1, y:470, duration:0.6, ease:'power2.in' }, 5.0)
  .to(E.drops.slice(0, 5), { x:680, opacity:0, duration:0.3 }, 5.6)
  .to(E.cores, { attr:{ fill:C.white }, duration:0.15, yoyo:true, repeat:1 }, 5.8)
  .to(E.kvS, { scaleY:1, duration:3.2, ease:'power1.inOut' }, 6.0)
  .to(E.sg, { opacity:0.6, duration:0.6, ease:'power3.out' }, 5.0).from(E.sg, { y:160, duration:0.7, ease:'power3.out' }, 5.0)
  .to(E.sc, { opacity:i => E.sc[i]._v * 0.5, duration:0.25, stagger:{ each:0.03, grid:[8, 8], from:'start' } }, 6.0)
  .to(E.flK, { opacity:1, duration:0.1 }, 6.0).fromTo(E.flK, { attr:{ x:880 } }, { attr:{ x:940 }, duration:0.6, repeat:4, ease:'none' }, 6.0)
  .to(E.flK, { opacity:0, duration:0.2 }, 9.0);
// b3 10.3 — 일꾼 전부 바쁨
T('b3', 10.3);
tl.to(E.cores, { attr:{ fill:C.cyan, stroke:C.cyan }, duration:0.3, stagger:{ each:0.01, grid:[6, 6], from:'start' } }, 10.3)
  .to(E.cores, { attr:{ fill:C.white }, duration:0.2, yoyo:true, repeat:1, stagger:{ each:0.012, grid:[6, 6], from:'center' } }, 11.4)
  .to(E.cores, { attr:{ fill:C.white }, duration:0.2, yoyo:true, repeat:1, stagger:{ each:0.012, grid:[6, 6], from:'edges' } }, 12.6)
  .to(E.pre, { scale:1.1, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 13.6);
// b4 15.2 — 무거운 건 계산: N² 비교가 한꺼번에 (첫 red)
T('b4', 15.2);
tl.to(E.sg, { opacity:1, duration:0.4 }, 15.2)
  .to(E.sc, { opacity:0.08, duration:0.2 }, 15.2)
  .to(E.sc, { opacity:i => E.sc[i]._v, duration:0.3, stagger:{ each:0.015, grid:[8, 8], from:'start' } }, 15.5)
  .to(E.sgF, { attr:{ stroke:C.red }, duration:0.3 }, 16.6)
  .to(E.sg, { x:'+=6', duration:0.05, yoyo:true, repeat:5, ease:'none' }, 16.7)
  .to(E.cores, { attr:{ stroke:C.red }, duration:0.3 }, 16.8)
  .to(E.cores, { attr:{ fill:C.white }, duration:0.25, yoyo:true, repeat:5, ease:'sine.inOut' }, 17.2)
  .to(E.sc, { opacity:i => E.sc[i]._v * 0.6, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 17.6);
// b5 20.6 — FlashAttention: 타일 단위로 칩 안(SRAM)에서
T('b5', 20.6);
tl.to(E.sgF, { attr:{ stroke:C.line }, duration:0.4 }, 20.6).to(E.cores, { attr:{ stroke:C.cyan }, duration:0.4 }, 20.6)
  .to(E.fa, { opacity:1, duration:0.4, ease:'power3.out' }, 20.6)
  .to(E.sc, { opacity:0.12, duration:0.4 }, 20.8)
  .to(E.tile, { opacity:1, duration:0.2 }, 21.2);
for (let k = 0; k < 16; k++) { const r = k >> 2, c = k & 3, t = 21.3 + k * 0.28;
  tl.set(E.tile, { attr:{ x:c * 100 - 5, y:r * 100 - 5 } }, t)
    .to(E.sc.filter(q => (q._r >> 1) === r && (q._c >> 1) === c), { opacity:q => 1, attr:{ fill:C.green }, duration:0.2 }, t)
    .to(E.sram, { attr:{ fill:'#1d4a55' }, duration:0.12, yoyo:true, repeat:1 }, t); }
tl.to(E.tile, { opacity:0, duration:0.3 }, 25.9);
