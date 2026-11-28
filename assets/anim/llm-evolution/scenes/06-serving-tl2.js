// 06-serving: 타임라인 b4~b6
const TG = [[3, 17, 9, 30], [13, 20], [2, 27], [13, 20]];
const CXY = id => CELL(id % 8, Math.floor(id / 8));
// b4 14.7 — 블록으로 묶고 격자 빈칸으로
T('b4', 14.7);
const UB = E.ublk.slice(0, 3).flat();
tl.to(UB.map(b => b._bd), { opacity:1, duration:0.5 }, 14.7)
  .to(E.hat, { opacity:0, x:40, duration:0.3, ease:'power2.in' }, 15.0)
  .to(E.marks, { opacity:0, duration:0.3 }, 15.0)
  .to(E.stack, { opacity:0, duration:0.4 }, 15.2);
[0, 1, 2].forEach(n => E.ublk[n].forEach((b, j) => { const [x, y] = CXY(TG[n][j]);
  tl.to(b, { x, y, scale:0.85, transformOrigin:'0 0', duration:0.8 }, 15.7 + (n * 4 + j) * 0.08); }));
tl.to(E.bh, { opacity:0, duration:0.4 }, 15.0)
  .to(E.vllm, { opacity:1, duration:0.4 }, 15.7)
  .to(E.bt.flatMap((r, n) => r.slice(0, [4, 2, 2][n])), { opacity:1, duration:0.3, stagger:0.08 }, 15.7)
  .to(E.users, { opacity:0.5, duration:0.4 }, 15.7)
  .from(E.btn, { opacity:0, duration:0.3, stagger:0.08 }, 16.2);
E.oth.slice(0, 5).forEach((b, k) => tl.to(b, { opacity:1, duration:0.3, ease:'power3.out' }, 17.2 + k * 0.6)
  .from(b, { scale:0.4, duration:0.3, ease:'back.out(1.7)' }, 17.2 + k * 0.6));
// b5 20.6 — 메모리 95→72, 처리량 ×2–4, 빈칸 채움
T('b5', 20.6);
meterTo(tl, M, 0.72, 20.6, 0.8);
tl.to(E.cnt, { opacity:1, duration:0.3 }, 21.0)
  .from(E.cnt, { scale:0.4, transformOrigin:'50% 50%', duration:0.5, ease:'back.out(2)' }, 21.0)
  .to(E.oth.slice(5), { opacity:1, duration:0.3, stagger:0.1, ease:'power3.out' }, 21.4)
  .to(E.cnt, { scale:1.12, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 23.2);
// b6 25.5 — 끝난 자리에 다음 요청, GPU 쉼 없음
T('b6', 25.5);
tl.to([E.busyL, ...E.busy], { opacity:1, duration:0.4, stagger:0.02 }, 25.5)
  .to(E.ublk[1], { opacity:0, duration:0.4 }, 26.0)
  .to(E.users[1], { x:-60, opacity:0, duration:0.5, ease:'power2.in' }, 26.0)
  .to(E.u4, { x:80, duration:0.6, ease:'power3.out' }, 26.6)
  .to(E.bt[1], { attr:{ stroke:C.cyan }, duration:0.3, yoyo:true, repeat:1 }, 26.6);
E.ublk[3].forEach((b, j) => { const [x, y] = CXY(TG[3][j]); gsap.set(b, { opacity:0 });
  tl.to(b, { x, y, scale:0.85, transformOrigin:'0 0', opacity:1, duration:0.6 }, 27.0 + j * 0.15)
    .set(b._bd, { opacity:1 }, 27.0); });
tl.to(E.gap, { attr:{ fill:C.fg }, duration:0.25, stagger:0.15 }, 27.6)
  .to(E.busy, { opacity:0.6, duration:0.3, yoyo:true, repeat:1, stagger:0.03, ease:'sine.inOut' }, 29.0);
