// 13-ai-shock: 타임라인 1 (b1~b5). 라벨·시작초 = design/13-ai-shock.md 표
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const L = (n, t) => tl.addLabel(n, t);
const pop = (o, t, s = 0.4) => tl.to(o, { opacity:1, duration:0.3 }, t)
  .fromTo(o, { scale:s }, { scale:1, transformOrigin:'50% 50%', duration:0.45, ease:'back.out(1.7)' }, t);
// 패널 접기: 카드 크기 사각형이 위 타일 자리로 줄어들며 타일이 된다
function fold(pi, k, t) {
  tl.to(K.p[pi], { opacity:0, duration:0.35, ease:'power2.in' }, t)
    .set(K.fly, { attr:{ x:80, y:210, width:1170, height:480 }, opacity:0.9 }, t)
    .to(K.fly, { attr:{ x:75 + 150 * k, y:90, width:140, height:80 }, duration:0.6 }, t + 0.05)
    .to(K.fly, { opacity:0, duration:0.2 }, t + 0.6)
    .to(K.tiles[k], { opacity:1, duration:0.3 }, t + 0.55)
    .fromTo(K.tiles[k], { scale:1.3 }, { scale:1, transformOrigin:'50% 50%', duration:0.4, ease:'back.out(1.7)' }, t + 0.55);
}
const show = (pi, t) => tl.fromTo(K.p[pi], { opacity:0, y:20 }, { opacity:1, y:0, duration:0.5, ease:'power3.out' }, t);
const monTo = (m, t) => tl.to(K.mdot, { attr:{ cx:K.mx(m) }, duration:0.6 }, t);
const shakeP = (t, n = 7) => tl.to([K.G.P.fill, K.G.P.txt], { x:5, duration:0.07, yoyo:true, repeat:n, ease:'none' }, t)
  .to(K.G.P.fill, { opacity:0.55, duration:0.28, yoyo:true, repeat:3, ease:'sine.inOut' }, t);

// t=0 재현: 레일 구간 2024─2026, S 고스트 256
tl.set(K.R.span, { attr:{ x:K.R.yx(2024), width:K.R.yx(2026) - K.R.yx(2024) } }, 0);
{ const gx = K.G.x0 + K.G.W; gsap.set(K.G.S.ghost, { attr:{ x1:gx, x2:gx }, opacity:0.9 }); }   // S 고스트 256 을 처음부터
// B 간격 정리(12 끝 배치에서 출발): 도청선을 이브 머리 위 22px 에서 끊고, 작은 자물쇠는 상자 테두리에서 띄운다
tl.to(K.B.tap, { attr:{ d:'M1590 200V316' }, duration:0.6 }, 1.0).to(K.bl, { y:446, duration:0.6 }, 1.0);

// b1 0.0 — 하이브리드가 아래 띠로 물러나고, RSA-260 이 쪼개진다
L('b1', 0);
tl.to(K.lx, { x:110, y:720, scale:1.2, duration:1.0 }, 0.1).to(K.lm, { x:330, y:720, scale:1.2, duration:1.0 }, 0.1)
  .to(K.labX, { attr:{ x:158, y:866 }, 'font-size':22, duration:1.0 }, 0.1).to(K.labM, { attr:{ x:378, y:866 }, 'font-size':22, duration:1.0 }, 0.1)
  .to(K.plus, { attr:{ x:268, y:786 }, 'font-size':40, duration:1.0 }, 0.1)
  .to(K.key, { x:480, y:745, scale:1, duration:1.0 }, 0.1)
  .to(K.stamp, { x:800, y:790, scale:0.72, duration:1.0 }, 0.1)
  .fromTo(K.card, { opacity:0 }, { opacity:1, duration:0.5 }, 0.3)
  .to([K.mon, K.mdot], { opacity:1, duration:0.4 }, 0.7);
show(0, 0.5);
tl.from(K.ai, { x:'-=30', duration:0.4, stagger:0.12, ease:'power3.out' }, 0.6)
  .to(K.feed, { opacity:0.8, duration:0.4, stagger:0.1 }, 0.9)
  .to(K.cells, { opacity:1, attr:{ 'fill-opacity':0.45 }, duration:0.2, stagger:{ each:0.011, from:'start' } }, 1.2)
  .to(K.ai, { y:'-=6', duration:0.25, yoyo:true, repeat:7, stagger:0.1, ease:'sine.inOut' }, 1.4);
railSpan(tl, K.R, 1991, 2026, 2.0, 0.9);
tl.to(K.kill, { opacity:1, duration:0.4 }, 2.6)
  .fromTo(K.flash, { opacity:0 }, { opacity:0.7, duration:0.15, yoyo:true, repeat:1 }, 4.6)
  .to(K.half[0], { x:-34, duration:0.7, ease:'back.out(1.7)' }, 4.9).to(K.half[1], { x:34, duration:0.7, ease:'back.out(1.7)' }, 4.9)
  .to(K.pq, { opacity:1, duration:0.4, stagger:0.15 }, 5.2)
  .to(K.pq[1], { scale:1.2, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3 }, 5.9);

// b2 7.9 — RSA-2048 은 아직 10억 배. 그래도 문턱이 낮아졌다
L('b2', 7.9); fold(0, 0, 7.9); show(1, 8.3);
tl.to(K.R.span, { attr:{ x:K.R.yx(2026), width:0 }, duration:0.6 }, 7.9);
drawOn(tl, K.arr, 9.0, 1.0, 'power2.out');
pop(K.x9, 9.6, 0.5);
tl.to(K.hiTicks, { opacity:1, duration:0.2, stagger:0.15, yoyo:true, repeat:1 }, 9.8)
  .to(K.thr, { opacity:1, duration:0.3 }, 10.5).to(K.thr, { y:520, duration:1.6, ease:'power2.inOut' }, 10.7)
  .to(K.barLo, { attr:{ 'fill-opacity':0.5 }, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 12.2)
  .to(K.thr, { opacity:0.6, duration:0.4, yoyo:true, repeat:1 }, 12.6);

// b3 14.8 — 2026-11 격자 문제에 대한 양자 알고리즘
L('b3', 14.8); fold(1, 1, 14.8); show(2, 15.2); monTo(11, 15.0);
drawOn(tl, K.qline, 16.0, 0.6, 'power2.out');
tl.to(K.dots, { attr:{ r:12 }, duration:0.2, yoyo:true, repeat:1, stagger:{ each:0.02, from:'end' } }, 16.4)
  .to(K.qc, { scale:1.06, svgOrigin:'1050 450', duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 16.2)
  .to([K.lm, K.labM], { x:'+=5', duration:0.07, yoyo:true, repeat:7, ease:'none' }, 17.2)
  .to(K.lat, { opacity:0.8, duration:0.3, yoyo:true, repeat:3 }, 18.4);
shakeP(17.2);

// b4 20.7 — CIRG: 실제 ML-KEM 에는 천문학적 규모 → 당장 위협 아님
L('b4', 20.7);
tl.to(K.big, { opacity:1, duration:0.3 }, 20.9)
  .to(K.big, { attr:{ x:830, y:220, width:400, height:450 }, duration:1.4, ease:'power2.inOut' }, 21.0)
  .to(K.qline, { opacity:0.3, duration:0.4 }, 21.0)
  .to(K.qc, { scale:0.5, x:0, y:120, svgOrigin:'1050 450', duration:1.2 }, 21.0)
  .to(K.qlab, { attr:{ x:1050, y:478 }, duration:1.2 }, 21.0);
pop(K.gg, 22.6, 0.4);
tl.to(K.dots, { attr:{ r:9 }, duration:0.4 }, 23.0).to(K.lat, { opacity:0.35, duration:0.4 }, 23.0)
  .to(K.cirg, { opacity:1, duration:0.4 }, 23.6);
pop(K.ok4, 24.6, 0.4);
tl.to(K.big, { attr:{ 'stroke-width':7 }, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 25.0);

// b5 27.6 — 2026-12 NSA: 양자내성으로 즉시 전환
L('b5', 27.6);
fold(2, 2, 27.6); show(3, 27.9); monTo(12, 28.0);
tl.to(K.tiles[3], { opacity:1, duration:0.3 }, 28.3)
  .fromTo(K.tiles[3], { scale:1.3 }, { scale:1, transformOrigin:'50% 50%', duration:0.4, ease:'back.out(1.7)' }, 28.3);
tl.to(K.nsa, { scale:1.05, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:1 }, 29.0)
  .to(K.x5, { opacity:1, duration:0.3, stagger:0.15 }, 29.8).to(K.old5, { opacity:0.35, duration:0.4 }, 29.9);
drawOn(tl, K.imp, 30.2, 0.6, 'power2.out');
tl.to(K.new5, { opacity:1, duration:0.4 }, 30.7)
  .fromTo(K.new5, { scale:2.0 }, { scale:2.4, duration:0.6, ease:'back.out(1.7)' }, 30.7)
  .to(K.new5._body, { attr:{ 'fill-opacity':0.4 }, duration:0.35, yoyo:true, repeat:3 }, 31.4);
