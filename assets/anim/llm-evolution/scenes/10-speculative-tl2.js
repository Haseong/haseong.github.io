// 10-speculative: 타임라인 2 — b4(한 번에 펼쳐 채점) b5(통과·고침·버림) b6(결과 같음)
const DXc = k => 280 + k*140;
// b4 15.7 — 초안 5개가 채점지로 내려감, 한 번 읽기, 스캔
T('b4', 15.7);
tl.to(E.ar1, { opacity:1, duration:0.3 }, 15.7)
  .to(E.d, { y:420, duration:0.8, ease:'power2.inOut', stagger:0.05 }, 15.8)
  .to(E.sheet, { opacity:1, stroke:C.cyan, duration:0.5 }, 16.2)
  .to(E.slot, { opacity:0.2, duration:0.4 }, 16.4)
  .set(E.busF, { attr:{ width:0 } }, 16.6).to(E.busF, { attr:{ width:480 }, duration:0.9, ease:'none' }, 16.6);
rdW(16.6);
tl
  .to(E.tglow, { opacity:1, duration:0.3, yoyo:true, repeat:1 }, 16.8)
  .to(E.ar1, { opacity:0.25, duration:0.4 }, 17.0)
  .to(E.scan, { opacity:0.3, duration:0.2 }, 17.2)
  .to(E.scan, { attr:{ x:DXc(4) + 120 }, duration:2.2, ease:'power2.inOut' }, 17.2)
  .to(E.scan, { opacity:0, duration:0.3 }, 19.4);
E.d.forEach((c, k) => tl.to(c._bd, { stroke:C.cyan, duration:0.2 }, 17.4 + k * 0.42));
// b5 20.6 — 도장: ✓✓✓, 4번째 ✕ (첫 red), 정답 칩, 5번째 버림, 통과분 → out-row
T('b5', 20.6);
tl.to(E.stamp, { opacity:1, duration:0.2 }, 20.6);
[0,1,2,3].forEach(k => { const t = 20.8 + k * 0.45;
  tl.to(E.stamp, { x:DXc(k) + 64, y:590, duration:0.25, ease:'power2.inOut' }, t)
    .to(E.stamp, { scale:0.85, transformOrigin:'50% 100%', duration:0.08, yoyo:true, repeat:1 }, t + 0.25)
    .to(E.mk[k], { opacity:1, duration:0.15 }, t + 0.3)
    .to(E.d[k]._bd, { stroke:k === 3 ? C.red : C.green, duration:0.2 }, t + 0.3); });
tl.to(E.d[3], { x:'+=10', duration:0.05, yoyo:true, repeat:5, ease:'none' }, 22.5)
  .to(E.stamp, { x:1240, y:640, duration:0.4 }, 22.6)
  .to(E.fix, { opacity:1, y:420, duration:0.5, ease:'power3.out' }, 22.8)
  .to(E.d[3], { opacity:0, duration:0.4 }, 22.8)
  .to(E.mk[4], { opacity:0, duration:0.1 }, 22.8)
  .to(E.d[4]._bd, { stroke:C.mute, duration:0.2 }, 23.4)
  .to(E.d[4], { opacity:0, y:700, duration:0.4, ease:'power2.in' }, 23.6)
  .to(E.ar3, { opacity:1, duration:0.3 }, 23.9);
// 통과 3개 + 정답 → out-row w3~w6 자리 (out-row 는 이미 w0..w3 이 있어 그 뒤로 쌓지 않고, 같은 단어 칩에 합쳐 확정)
[E.d[0], E.d[1], E.d[2], E.fix].forEach((c, k) => tl.to(c, { x:160 + k*136, y:812, opacity:0, duration:0.8, ease:'power2.inOut' }, 24.1 + k * 0.08));
tl.to(E.out.slice(0, 4), { opacity:1, duration:0.3 }, 24.7)
  .to(E.out.slice(0, 4).map(c => c._bd), { stroke:C.green, duration:0.3 }, 24.7)
  .to([...E.mk.slice(0, 4), E.ar3], { opacity:0.25, duration:0.4 }, 25.0)
  .to(E.out[4], { opacity:1, duration:0.3 }, 25.0).to(E.cur, { x:832, duration:0.3 }, 25.0);
// b6 26.0 — 고스트 줄(선생님 혼자) 이 내려와 out-row 와 겹침 → =
T('b6', 26.0);
tl.to(E.gh, { opacity:0.9, duration:0.5, stagger:0.08 }, 26.0)
  .to(E.gh, { y:812, duration:0.8, ease:'power2.inOut' }, 27.2)
  .to(E.gh, { opacity:0, duration:0.3 }, 28.1)
  .to(E.eq, { opacity:1, duration:0.4, ease:'back.out' }, 28.0)
  .to(E.out.slice(0, 5).map(c => c._bd), { 'stroke-width':6, duration:0.2, yoyo:true, repeat:1 }, 29.0)
  .to(E.eq, { opacity:0.35, duration:0.4 }, 30.2);
