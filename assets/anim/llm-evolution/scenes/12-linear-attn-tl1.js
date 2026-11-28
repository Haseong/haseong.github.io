// 12-linear-attn: 타임라인 1 (b1~b4)
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const T = (l, t) => tl.addLabel(l, t);
const bandOp = [0, 0, 0, 0, 0, 0];
tl.to(E.cur, { opacity:0.2, duration:0.5, yoyo:true, repeat:81, ease:'sine.inOut' }, 0);
// 토큰 박자: 칩 i 번쩍 → kvn → × → 타일(WC[i]) → 메모 띠 i
function beat(i, t, d = 1.0) {
  const [mx, my] = E.memoXY(i);
  bandOp[i] = Math.min(1, bandOp[i] + 0.25);
  tl.to(E.ins[i]._bd, { attr:{ stroke:C.white }, duration:0.12, yoyo:true, repeat:1 }, t)
    .set(E.tile, { x:E.TX, y:E.TY, scale:3, opacity:0.2, attr:{ fill:WC[i] } }, t)
    .fromTo(E.kvn, { opacity:0.2, y:440 }, { opacity:1, y:400, duration:0.25, immediateRender:false }, t)
    .to(E.mul, { opacity:1, duration:0.2 }, t + 0.15)
    .to(E.tile, { opacity:1, duration:0.2 }, t + 0.3)
    .to(E.tile, { x:mx - 32, y:my - 32, scale:1, duration:d * 0.45, ease:'power2.in' }, t + 0.45)
    .to(E.tile, { opacity:0.2, x:E.TX, y:E.TY, scale:3, duration:0.15 }, t + 0.45 + d * 0.45)
    .to(E.bands[i], { opacity:bandOp[i] + 0.3, duration:0.1, yoyo:true, repeat:1 }, t + 0.45 + d * 0.45)
    .to(E.bands[i], { opacity:bandOp[i], duration:0.2 }, t + 0.7 + d * 0.45)
    .to([E.kvn, E.mul], { opacity:0.2, duration:0.2 }, t + 0.5);
}

// b1 0.0 — 11 잔여 퇴장, 메모 카드 등장, KV 14쌍 흡수
T('b1', 0);
railSpan(tl, E.R, 2020, 2023, 0); railTo(tl, E.R, 2020, 0);
tl.to([E.model, E.oldB], { opacity:0, duration:0.6, ease:'power2.in' }, 0)
  .to(E.kvBad, { opacity:0, duration:0.4 }, 0)
  .to(E.memo, { opacity:1, duration:0.5, ease:'power3.out' }, 0.3)
  .from(E.memo, { x:380, y:190, scale:3, duration:0.7, ease:'power3.out' }, 0.3)
  .to(E.b1, { opacity:1, duration:0.5 }, 0.6);
E.kv.forEach((g, k) => { const [mx, my] = E.memoXY(k % 6), t = 1.2 + k * 0.15;
  bandOp[k % 6] = Math.min(0.75, bandOp[k % 6] + 0.3);
  tl.to(E.kvg[k], { opacity:0.3, duration:0.3 }, t + 0.2);
  tl.to(g, { x:mx - 14, y:my - 30, scale:0.4, opacity:0, duration:0.7, ease:'power2.in' }, t)
    .to(E.bands[k % 6], { opacity:bandOp[k % 6], duration:0.3 }, t + 0.6); });
meterTo(tl, E.M, 0.30, 1.4, 2.2);
tl.to([E.q, E.out, E.qa, E.qo, E.kvn, E.qL, E.mul, E.tile], { opacity:0.2, duration:0.4 }, 0.3);
tl.to(E.mbd, { attr:{ 'stroke-width':2.2 }, duration:0.3, yoyo:true, repeat:1 }, 3.8);

// b2 5.4 — K×V 더하기, Q 는 메모만 읽음
T('b2', 5.4);
beat(5, 5.4, 1.4);
tl.to(E.q, { opacity:1, duration:0.4, ease:'power3.out' }, 7.6)
  .to(E.qL, { opacity:1, duration:0.4 }, 7.6)
  .to(E.qa, { opacity:1, duration:0.4 }, 8.0)
  .to(E.mbd, { attr:{ stroke:C.white }, duration:0.15, yoyo:true, repeat:1 }, 8.4)
  .to(E.qo, { opacity:1, duration:0.3 }, 8.7)
  .to(E.out, { opacity:1, duration:0.4, ease:'back.out(1.7)' }, 8.9)
  .to(E.q, { scale:1.12, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 9.6);

// b3 10.8 — 길이가 늘어도 메모 크기 고정
T('b3', 10.8);
[0, 1, 2].forEach((i, s) => beat(i, 10.8 + s * 1.2));
tl.to(E.kvBar, { attr:{ width:340 }, duration:3.4, ease:'none' }, 10.9)
  .to(E.mBar, { opacity:0.6, duration:0.4, yoyo:true, repeat:5, ease:'sine.inOut' }, 11.0)
  .to(E.kvg.slice(14), { opacity:0.3, duration:0.3, stagger:0.25 }, 10.8);
meterTo(tl, E.M, 0.20, 11.0, 1.6);

// b4 15.7 — N² 격자 → N 줄, ≤×4000
T('b4', 15.7);
tl.to(E.dots, { opacity:0.8, duration:0.3, stagger:{ each:0.006, from:'start' }, ease:'power3.out' }, 15.7)
  .to(E.n2, { opacity:1, duration:0.4 }, 16.0)
  .to(E.dots.slice(10), { attr:{ y:452 }, opacity:0, duration:0.9, stagger:{ each:0.004 } }, 17.4)
  .to(E.dots.slice(0, 10), { attr:{ fill:C.green }, duration:0.4 }, 18.0)
  .to(E.n2, { opacity:0, duration:0.3 }, 18.0).to(E.n1, { opacity:1, duration:0.3 }, 18.2)
  .fromTo(E.x4k, { opacity:0, scale:0.6, svgOrigin:'1720 640' }, { opacity:1, scale:1, duration:0.5, ease:'back.out(1.7)' }, 18.8)
  .to(E.dots.slice(0, 10), { attr:{ y:440 }, duration:0.3, yoyo:true, repeat:3, stagger:0.04, ease:'sine.inOut' }, 19.4);
