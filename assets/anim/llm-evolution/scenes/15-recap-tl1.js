// 15-recap: 타임라인 1 (b1~b5)
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const T = (l, t) => tl.addLabel(l, t);
// 아이콘 i 로 커서 이동 → M 을 그 장면 끝값으로, 꺾은선 한 칸 이어 그림
function go(i, t, d = 0.6) {
  tl.to(E.sel, { x:E.icx(i), opacity:1, duration:d * 0.6 }, t)
    .to(E.icBd[i], { attr:{ stroke:C.cyan }, duration:0.2 }, t)
    .to(E.ic[i], { scale:1.12, transformOrigin:'50% 50%', duration:0.2, yoyo:true, repeat:1 }, t + d * 0.5)
    .to(E.dots[i], { opacity:1, duration:0.2 }, t + d * 0.6);
  if (i > 0) tl.to(E.icBd[i - 1], { attr:{ stroke:C.line }, duration:0.3 }, t)
    .to(E.seg[i - 1], { opacity:1, duration:0.01 }, t).to(E.seg[i - 1], { attr:{ x2:E.px(i), y2:E.py(E.V[i]) }, duration:d }, t);
  meterTo(tl, E.M, E.V[i], t, d);
}
const lit = (g, c, t) => tl.to(g, { opacity:1, duration:0.4, ease:'power3.out' }, t)
  .to(g._r, { attr:{ stroke:c }, duration:0.3 }, t + 0.2).to(g._t, { attr:{ fill:c }, duration:0.3 }, t + 0.2);

// b1 0.0 — 14 무대가 아이콘 14 로 접힘, 아이콘 줄 등장, RNN
T('b1', 0);
railTo(tl, E.R, 2014, 0);
tl.to(E.R.span, { attr:{ x:E.R.yx(2014), width:E.R.yx(2026) - E.R.yx(2014) }, duration:0.8 }, 0)
  .to(E.st, { x:1050, y:-86, scale:0.064, svgOrigin:'136 236', duration:0.8 }, 0)
  .to(E.st, { opacity:0, duration:0.2 }, 0.7).to(E.ic[14], { opacity:1, duration:0.2 }, 0.7)
  .to(E.ic.slice(0, 14), { opacity:1, duration:0.4, stagger:0.03, ease:'power3.out' }, 0.1)
  .to(E.num, { opacity:1, duration:0.3, stagger:0.02 }, 0.15)
  .to(E.oldB, { opacity:0, duration:0.5 }, 0)
  .to([E.base, E.top], { opacity:1, duration:0.5 }, 0.5)
  .to(E.lane, { opacity:1, duration:0.4, stagger:0.02 }, 0.2)
  .to(E.ins, { x:i => 80 + 200 * i, duration:0.7 }, 0.1)
  .to(E.cur, { x:1250, duration:0.7 }, 0.1);
tl.to(E.cur, { opacity:0.2, duration:0.5, yoyo:true, repeat:67, ease:'sine.inOut' }, 0);
go(0, 1.0, 0.8); lit(E.stg[0], C.cyan, 1.2);
tl.to(E.ic[0].querySelectorAll('rect'), { attr:{ stroke:C.white }, duration:0.2, yoyo:true, repeat:1, stagger:0.4 }, 2.0)
  .to(E.ins.map(c => c._bd), { attr:{ stroke:C.cyan }, duration:0.2, yoyo:true, repeat:1, stagger:0.25 }, 2.4);

// b2 4.9 — 트랜스포머 (01), 반복 계산 (02)
T('b2', 4.9);
go(1, 4.9); lit(E.stg[1], C.cyan, 5.0);
tl.to(E.ins, { y:'-=12', duration:0.3, yoyo:true, repeat:1, stagger:0 }, 5.6);
go(2, 6.8);
tl.to(E.ins.map(c => c._bd), { attr:{ stroke:C.dim }, duration:0.2, yoyo:true, repeat:5, stagger:0.04 }, 7.4);

// b3 9.3 — KV 캐시 (03): M 0→0.55
T('b3', 9.3);
go(3, 9.3, 1.2); lit(E.stg[2], C.vio, 9.5);
tl.to(E.ic[3], { scale:1.2, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3 }, 11.0)
  .to(E.dots[3], { attr:{ r:11 }, duration:0.3, yoyo:true, repeat:3 }, 11.0);

// b4 14.2 — 프리필/디코드 (04) → 메모리 벽·HBM (05) red
T('b4', 14.2);
go(4, 14.2, 0.8); go(5, 15.6, 0.9);
lit(E.stg[3], C.red, 16.2);
tl.to(E.M.fill, { attr:{ fill:C.red }, duration:0.3, yoyo:true, repeat:3 }, 16.5)
  .to(E.dots[5], { attr:{ r:12 }, duration:0.3, yoyo:true, repeat:3 }, 16.5)
  .to(E.ic[5], { x:'+=6', duration:0.05, yoyo:true, repeat:5 }, 16.6);

// b5 19.1 — 06~14: 같은 질문
T('b5', 19.1);
tl.to(E.sel, { opacity:0, duration:0.3 }, 19.1)
  .to(E.icBd[5], { attr:{ stroke:C.line }, duration:0.3 }, 19.1)
  .to(E.icBd.slice(6), { attr:{ stroke:C.cyan }, duration:0.3, stagger:0.06 }, 19.4)
  .to(E.qq, { opacity:1, duration:0.5, ease:'back.out(1.7)' }, 20.0)
  .to(E.icBd.slice(6), { attr:{ stroke:C.line }, duration:0.4, stagger:0.06 }, 21.6)
  .to(E.qq, { scale:1.1, svgOrigin:'1590 310', duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 22.0);
