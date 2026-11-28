// 09-quant-moe: 타임라인 b5~b6
// b5 20.6 — 토큰마다 2칸만 켜짐(×3 토큰), 나머지 dim. B 671B/37B·DeepSeek-V3
T('b5', 20.6);
const lit = (k, t) => { const pr = E.pick[k], others = E.ex.filter((_, i) => !pr.includes(i));
  tl.to(E.path.slice(2 * k, 2 * k + 2), { opacity:1, attr:{ 'stroke-dashoffset':0 }, duration:0.4 }, t)
    .to(others, { opacity:0.3, duration:0.3 }, t)
    .to(pr.map(i => E.ex[i]), { opacity:1, duration:0.2 }, t)
    .to(pr.map(i => E.ex[i]._on), { opacity:0.55, duration:0.3 }, t + 0.4)
    .to(pr.map(i => E.ex[i]._r), { attr:{ stroke:C.white, 'stroke-width':6 }, duration:0.3 }, t + 0.4)
    .to(E.tin[k], { opacity:0, duration:0.3 }, t + 0.4);
  if (k < 2) tl.to(pr.map(i => E.ex[i]._on), { opacity:0, duration:0.3 }, t + 1.3)
    .to(pr.map(i => E.ex[i]._r), { attr:{ stroke:C.steel, 'stroke-width':3 }, duration:0.3 }, t + 1.3)
    .to(E.path.slice(2 * k, 2 * k + 2), { opacity:0, duration:0.3 }, t + 1.3); };
lit(0, 20.6);
for (let k = 1; k < 3; k++) { const t = 20.6 + k * 1.6;
  tl.fromTo(E.tin[k], { opacity:0, x:995, y:780, scale:1 }, { opacity:1, y:700, duration:0.4, ease:'power3.out', immediateRender:false }, t - 1.0)
    .to(E.tin[k], { y:522, scale:0.8, transformOrigin:'75px 38px', duration:0.5 }, t - 0.5);
  lit(k, t); }
tl.to(E.chV3, { opacity:1, duration:0.4 }, 21.0)
  .to(E.b671, { attr:{ width:460 }, duration:0.8 }, 21.2).to(E.t671, { opacity:1, duration:0.4 }, 21.6)
  .to(E.b37, { attr:{ width:460 * 37 / 671 }, duration:0.8 }, 22.4).to(E.t37, { opacity:1, duration:0.4 }, 22.8)
  .to(E.b37, { opacity:0.6, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 24.4);
// b6 26.5 — 14칸 다시 밝아짐(대기), 후보 cyan 점 12회 순서 깜빡
T('b6', 26.5);
const P2 = E.pick[2];
tl.to(E.ex, { opacity:1, duration:0.5 }, 26.5)
  .to(P2.map(i => E.ex[i]._on), { opacity:0, duration:0.4 }, 26.5)
  .to(P2.map(i => E.ex[i]._r), { attr:{ stroke:C.steel, 'stroke-width':3 }, duration:0.4 }, 26.5)
  .to(E.path.slice(4, 6), { opacity:0, duration:0.4 }, 26.5)
  .to(E.rt, { opacity:0.4, duration:0.4 }, 26.5);
[3, 12, 6, 9, 0, 15, 5, 10, 1, 14, 7, 11].forEach((i, k) => { const t = 27.5 + k * 0.3;
  tl.to(E.dot[i], { opacity:1, duration:0.12 }, t).to(E.dot[i], { opacity:0, duration:0.15 }, t + 0.2); });
