// 01-attention: 타임라인 b6~b8
// b6 26.0 — 먼 첫 단어도 바로 연결 (w5→w0 선 강조, B w0 막대 100%)
T('b6', 26.0);
tl.to(E.qline.slice(1), { opacity:0.15, duration:0.4 }, 26.0)
  .to(E.qline[0], { opacity:1, attr:{ stroke:C.white, 'stroke-width':12 }, duration:0.4 }, 26.0)
  .to(E.qline[0], { attr:{ stroke:C.cyan }, duration:0.5 }, 26.6)
  .to([E.tb, E.tcount, E.clock], { opacity:0, duration:0.4 }, 26.0)
  .to(E.w0, { opacity:1, duration:0.5, ease:'power3.out' }, 26.2)
  .to(E.w0bar, { attr:{ width:300 }, duration:1.0 }, 26.6)
  .to(E.w0ok, { opacity:1, duration:0.3 }, 27.6)
  .from(E.w0ok, { scale:0.4, transformOrigin:'50% 50%', duration:0.4, ease:'back.out(1.7)' }, 27.6)
  .to(E.chips[0], { scale:1.12, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 27.8)
  .to(E.g6.filter(q => q._r === 5 && q._c === 0), { opacity:1, duration:0.3, yoyo:true, repeat:3 }, 28.0);
// b7 30.4 — 순서를 모른다: 칩 자리바꿈해도 점수표 그대로 (첫 red)
T('b7', 30.4);
const SW = [3, 4, 2, 0, 1, 5];
tl.to(E.qline, { opacity:0, duration:0.3 }, 30.4).to([E.outV, E.sig], { opacity:0.3, duration:0.3 }, 30.4);
E.chips.forEach((c, i) => tl.to(c, { x:CX(SW[i]), y:SW[i] !== i ? 76 : 96, duration:0.8 }, 30.5)
  .to(c, { y:96, duration:0.3 }, 31.3));
tl.to(E.g6, { opacity:i => E.S(E.g6[i]._r, E.g6[i]._c), duration:0.2, yoyo:true, repeat:1 }, 31.3)
  .to(E.chips.map(c => c._bd), { attr:{ stroke:C.red }, duration:0.3 }, 31.6)
  .to(E.chips, { x:'+=6', duration:0.05, yoyo:true, repeat:5, ease:'none' }, 31.7)
  .to(E.gframe, { attr:{ stroke:C.red }, duration:0.3 }, 31.6)
  .set(E.qmark, { attr:{ fill:C.red, x:1120, y:300 } }, 31.6)
  .to(E.qmark, { opacity:1, duration:0.3 }, 31.7);
E.chips.forEach((c, i) => tl.to(c, { x:CX(i), duration:1.0 }, 32.6));
tl.to(E.qmark, { scale:1.1, transformOrigin:'50% 80%', duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 33.0);
// b8 35.3 — 위치만큼 회전 (RoPE)
T('b8', 35.3);
tl.to(E.qmark, { opacity:0, duration:0.3 }, 35.3)
  .to(E.w0, { opacity:0, duration:0.3 }, 35.3)
  .to(E.dial, { opacity:1, duration:0.5, ease:'power3.out' }, 35.4);
E.hands.forEach((h, i) => tl.to(h, { rotation:-50 * i, svgOrigin:'0 0', duration:0.8 }, 35.6 + i * 0.12));
E.chips.forEach((c, i) => tl.to(c, { rotation:-4 * i, transformOrigin:'50% 50%', duration:0.6 }, 35.6 + i * 0.12)
  .to(c._bd, { attr:{ stroke:WC[i] }, duration:0.4 }, 36.0 + i * 0.12));
[E.vq, E.vk].forEach(row => row.forEach((v, i) => tl.to(v, { rotation:-6 * i, transformOrigin:'50% 50%', duration:0.6 }, 35.8 + i * 0.12)));
tl.to(E.gframe, { attr:{ stroke:C.line }, duration:0.4 }, 36.6)
  .to(E.chips, { rotation:0, duration:0.8, stagger:0.05 }, 38.2)
  .to(E.hands, { rotation:i => -50 * i - 8, svgOrigin:'0 0', duration:0.5, yoyo:true, repeat:3, ease:'sine.inOut' }, 38.0)
  .to(E.g6, { opacity:i => 0.15 + 0.8 * Math.abs(Math.sin(E.g6[i]._r * 0.9 - E.g6[i]._c * 1.3)) * (E.g6[i]._r === E.g6[i]._c ? 1 : 0.8),
    duration:0.8, stagger:0.01 }, 37.6);
