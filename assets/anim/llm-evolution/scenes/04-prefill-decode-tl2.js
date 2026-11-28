// 04-prefill-decode: 타임라인 b6~end + finish
// 디코드 1스텝: W·KV 전체 스캔 + 통로 흐름 → 코어 1칸 번쩍
function dstep(t, d = 1.6) {
  tl.set([E.scW, E.scK], { opacity:0.55, attr:{ y:344 } }, t)
    .to(E.scW, { attr:{ y:740 }, duration:d * 0.8, ease:'none' }, t)
    .to(E.scK, { attr:{ y:740 }, duration:d * 0.8, ease:'none' }, t)
    .set([E.flW, E.flK], { opacity:0.9 }, t)
    .fromTo(E.flW, { attr:{ x:310 } }, { attr:{ x:440 }, duration:d * 0.4, repeat:1, ease:'none' }, t)
    .fromTo(E.flK, { attr:{ x:940 } }, { attr:{ x:880 }, duration:d * 0.4, repeat:1, ease:'none' }, t)
    .set([E.scW, E.scK, E.flW, E.flK], { opacity:0 }, t + d * 0.8)
    .to(E.cores[14], { attr:{ fill:C.white }, duration:0.1, yoyo:true, repeat:1 }, t + d * 0.8);
}
// b6 26.5 — 디코드: 한 토큰씩
T('b6', 26.5);
tl.to([E.sg, E.fa], { opacity:0.4, duration:0.5 }, 26.5)
  .to(E.pre, { opacity:0.25, duration:0.3 }, 26.5).to(E.dec, { opacity:1, duration:0.3 }, 26.5)
  .to(E.cores, { attr:{ fill:C.card2, stroke:C.mute }, duration:0.4 }, 26.6)
  .to(E.cores[14], { attr:{ fill:C.cyan, stroke:C.cyan }, duration:0.3 }, 26.9)
  .set(E.chips[5], { x:600, y:480, scale:0.6, transformOrigin:'50% 50%' }, 26.5)
  .to(E.chips[5], { opacity:1, scale:1, duration:0.4, ease:'back.out(1.7)' }, 27.2)
  .to(E.chips[5], { x:CX(5), y:96, duration:0.8 }, 27.7).to(E.slot5, { opacity:0, duration:0.3 }, 28.4)
  .to(E.kvS, { scaleY:1.05, duration:0.4, transformOrigin:'50% 100%' }, 28.0)
  .set(E.cur, { attr:{ x:CX(5) + 172, width:14 } }, 28.6)
  .to(E.cur, { opacity:1, duration:0.3 }, 28.6)
  .to(E.cur, { opacity:0.25, duration:0.45, yoyo:true, repeat:3, ease:'sine.inOut' }, 28.9);
// b7 31.4 — 가중치 전체 + 캐시 전체를 읽어 옴
T('b7', 31.4);
tl.to(E.W, { scale:1.04, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 31.4)
  .to(E.kvc, { scale:1.04, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 31.6);
dstep(31.6, 2.0); dstep(33.8, 2.0);
// b8 36.8 — 계산은 금방, 대부분 기다림
T('b8', 36.8);
tl.to(E.stepG, { opacity:1, duration:0.4, ease:'power3.out' }, 36.8)
  .to(E.stC, { attr:{ width:40 }, duration:0.2 }, 37.0)
  .to(E.stR, { attr:{ width:440 }, duration:1.4, ease:'none' }, 37.2)
  .to(E.cores.filter((_, k) => k !== 14), { opacity:0.35, duration:0.6 }, 37.0);
dstep(37.2, 1.4); dstep(38.8, 1.4);
tl.to(E.cores.filter((_, k) => k !== 14), { opacity:0.6, duration:0.4, yoyo:true, repeat:1, ease:'sine.inOut' }, 40.0);
// b9 41.7 — 속도 = 메모리에서 퍼 오는 속도 (통로 굵게, M 0.55→0.70)
T('b9', 41.7);
tl.to(E.stF, { opacity:1, duration:0.3 }, 41.7)
  .to(E.stepG, { x:'+=6', duration:0.05, yoyo:true, repeat:5, ease:'none' }, 41.8)
  .to(E.stF, { opacity:0, duration:0.4 }, 43.2)
  .to([E.busW, E.busK], { attr:{ y:530, height:40 }, opacity:1, duration:0.8 }, 42.0)
  .to([E.flW, E.flK], { attr:{ y:532, height:36 }, duration:0.8 }, 42.0)
  .to(E.bw, { opacity:1, duration:0.4 }, 42.4);
meterTo(tl, E.M, 0.70, 42.6, 1.2);
dstep(43.0, 1.6); dstep(44.8, 1.6);
// b10 47.1 — 메모리 쟁탈전: HBM 강조
T('b10', 47.1);
tl.to(E.M.hbm, { scale:1.12, transformOrigin:'1410px 820px', duration:0.3, yoyo:true, repeat:3, ease:'back.out(1.7)' }, 47.1)
  .to(E.M.hbm.children, { attr:{ stroke:C.white }, duration:0.2, yoyo:true, repeat:3, stagger:0.05 }, 47.2)
  .to(E.gpu, { opacity:0.6, duration:0.6 }, 47.4)
  .to([E.busW, E.busK], { opacity:0.55, duration:0.5, yoyo:true, repeat:3, ease:'sine.inOut' }, 48.0)
  .to(E.M.txt, { scale:1.15, transformOrigin:'100% 50%', duration:0.3, yoyo:true, repeat:1 }, 49.0);
dstep(49.4, 1.6);
T('end', 51.6);
tl.to(E.cur, { opacity:1, duration:0.4, yoyo:true, repeat:2, ease:'sine.inOut' }, 51.6);
finish(tl, 53.1, [[0, 'two-phase'], [4.9, 'prefill'], [15.2, 'n2'], [20.6, 'flash'], [26.5, 'decode'], [36.8, 'wait'], [41.7, 'bandwidth']],
  () => E.M.setTxt(parseFloat(E.M.fill.getAttribute('width')) / E.M.W));
