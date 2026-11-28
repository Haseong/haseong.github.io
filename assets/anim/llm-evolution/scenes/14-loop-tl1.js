// 14-loop: 타임라인 1 (b1~b4)
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const T = (l, t) => tl.addLabel(l, t);
const LY = k => 250 + 90 * k;
tl.to(E.cur, { opacity:0.2, duration:0.5, yoyo:true, repeat:97, ease:'sine.inOut' }, 0);
// 두 바퀴 pulse: pre(3) → 2 → 1 → (고리) 2 → 1 → post(0). c2 = 둘째 바퀴 색
function run(t, step = 0.35, c2 = C.cyan) {
  const seq = [3, 2, 1, 2, 1, 0];
  tl.set(E.pulse, { attr:{ y:LY(3) + 66, fill:C.cyan }, opacity:0.9 }, t);
  seq.forEach((k, s) => { const tt = t + s * step;
    if (s === 3) tl.set(E.pulse, { attr:{ fill:c2 } }, tt)
      .to(E.loopA, { attr:{ 'stroke-width':10 }, duration:0.12, yoyo:true, repeat:1 }, tt - 0.1);
    tl.to(E.pulse, { attr:{ y:LY(k) + 30 }, duration:step * 0.9 }, tt)
      .to(E.layers[k]._r, { attr:{ stroke:C.white }, duration:0.1, yoyo:true, repeat:1 }, tt + step * 0.6); });
  tl.to(E.pulse, { opacity:0, duration:0.2 }, t + seq.length * step);
}

// b1 0.0 — 13 정리 → 가중치 층, 위로 더 쌓는 고스트
T('b1', 0);
railTo(tl, E.R, 2026, 0);
tl.to(E.R.span, { attr:{ x:E.R.yx(2018), width:E.R.yx(2026) - E.R.yx(2018) }, duration:0.8 }, 0)
  .to([E.ratio, E.oldB], { opacity:0, duration:0.5, ease:'power2.in' }, 0)
  .to(E.cont, { opacity:0, duration:0.4 }, 0)
  .to(E.hatch, { opacity:1, duration:0.5 }, 0.3);
E.layers.forEach((g, k) => tl.to(g, { y:LY(k), duration:0.8 }, 0).to(g._r, { attr:{ height:72, stroke:C.steel }, duration:0.8 }, 0));
tl.to(E.rl, { attr:{ y1:250, y2:700, stroke:C.dim }, duration:0.8 }, 0)
  .to(E.ticks.slice(0, 4), { attr:{ y1:(k) => LY(k) + 36, y2:(k) => LY(k) + 36, stroke:C.dim }, duration:0.8 }, 0)
  .to(E.rL, { attr:{ y:236, fill:C.dim }, duration:0.8 }, 0)
  .to(E.nb, { opacity:1, duration:0.5 }, 0.5)
  .to(E.ins, { x:(i) => 80 + 205 * i, y:790, scale:1.75, duration:0.8 }, 0)
  .to(E.cur, { x:1272, y:790, attr:{ height:126 }, duration:0.8 }, 0)
  .to(E.ghostL, { opacity:1, duration:0.4, stagger:0.15, ease:'power3.out' }, 0.3)
  .to(E.kv1, { opacity:0.15, duration:0.4 }, 0.4).to(E.kv2, { opacity:0.15, duration:0.4 }, 0.4)
  .to(E.wBar, { attr:{ width:400 }, duration:1.0 }, 1.4)
  .to(E.ghostL, { opacity:0.5, duration:0.4, yoyo:true, repeat:3 }, 2.6);
meterGhost(tl, E.M, 0.40, 1.4, 1.0);

// b2 4.9 — 같은 층 묶음을 한 번 더
T('b2', 4.9);
tl.to(E.ghostL, { opacity:0.15, duration:0.4, ease:'power2.in' }, 4.9)
  .to(E.wBar, { attr:{ width:260 }, duration:0.6 }, 4.9)
  .to(E.M.ghost, { opacity:0, attr:{ x1:E.M.x0 + E.M.W * 0.26, x2:E.M.x0 + E.M.W * 0.26 }, duration:0.6 }, 4.9)
  .to(E.loop, { opacity:1, duration:0.5, ease:'power3.out' }, 5.0)
  .fromTo(E.loopA, { opacity:0 }, { opacity:1, duration:0.5 }, 5.3)
  .to(E.x2, { opacity:1, duration:0.4, ease:'back.out(1.7)' }, 5.6);
run(6.4, 0.4); run(8.0, 0.3);

// b3 10.3 — 2018 Universal Transformer
T('b3', 10.3);
railTo(tl, E.R, 2018, 10.3, 0.6);
tl.to(E.chUT, { opacity:1, duration:0.4 }, 10.6)
  .to(E.loopA, { attr:{ stroke:C.white }, duration:0.2, yoyo:true, repeat:3 }, 11.0);
run(12.0, 0.3);
railTo(tl, E.R, 2026, 13.9, 0.6);

// b4 15.2 — GLM-5.4: 가운데 28개 층 두 번, 깊이 눈금 4→8
T('b4', 15.2);
tl.to(E.chUT, { opacity:0, duration:0.3 }, 15.2).to(E.chGLM, { opacity:1, duration:0.4 }, 15.4)
  .to(E.n28, { opacity:1, duration:0.4, ease:'back.out(1.7)' }, 15.8)
  .to(E.loop, { attr:{ 'stroke-width':6 }, duration:0.3, yoyo:true, repeat:1 }, 16.2)
  .to(E.ticks.slice(4), { attr:{ y1:(k) => 250 + 56 * (k + 4) + 28, y2:(k) => 250 + 56 * (k + 4) + 28 }, duration:0.01 }, 16.8)
  .to(E.ticks.slice(0, 4), { attr:{ y1:(k) => 278 + 56 * k, y2:(k) => 278 + 56 * k }, duration:0.6 }, 16.8)
  .to(E.ticks.slice(4), { opacity:1, attr:{ stroke:C.cyan }, duration:0.3, stagger:0.15 }, 17.4)
  .to([E.rl, ...E.ticks.slice(0, 4)], { attr:{ stroke:C.cyan }, duration:0.4 }, 17.4)
  .to(E.dBar, { attr:{ width:300 }, duration:0.8 }, 17.6)
  .to(E.dTx, { opacity:0, duration:0.2 }, 18.0).to(E.dTx2, { opacity:1, duration:0.3 }, 18.1);
run(19.0, 0.3);
