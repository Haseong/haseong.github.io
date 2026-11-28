// 06-serving: 타임라인 b1~b3
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const T = (l, t) => tl.addLabel(l, t);
const Rr = rail(2024), M = meter(0.95);
// 05 끝 레일(점 2024, 구간 2024–2026) 에서 출발 → 2023–2024
gsap.set(Rr.span, { attr:{ x:Rr.yx(2024), width:Rr.yx(2026) - Rr.yx(2024) } });
const LAST = n => E.ublk[n][E.ublk[n].length - 1], SL = n => LAST(n)._s;
const HX = [776, 472, 472];
E.hat.forEach((h, n) => h.setAttribute('x', HX[n]));
const late = [...SL(0).slice(2), ...SL(1).slice(2), ...SL(2).slice(2)];
const early = E.ublk.slice(0, 3).flatMap(r => r.flatMap(b => b._s)).filter(s => !late.includes(s));
// b1 0.0 — hbm 칩이 지도로 펼쳐짐, 사용자 3명, KV 칸 앞부분
T('b1', 0);
tl.to(Rr.dot, { attr:{ cx:Rr.yx(2023) }, duration:0.8 }, 0)
  .to(Rr.span, { attr:{ x:Rr.yx(2023), width:Rr.yx(2024) - Rr.yx(2023) }, duration:0.8 }, 0);
tl.to(E.map, { scale:1, x:0, y:0, duration:1.0 }, 0)
  .to(E.map, { opacity:1, duration:0.3 }, 0)
  .to(E.h05, { opacity:0, scale:0.5, x:180, y:60, duration:0.5 }, 0)
  .to(E.bm05, { opacity:0, duration:0.4 }, 0)
  .fromTo(M.ghost, { opacity:0.9 }, { opacity:0, duration:0.6 }, 0)
  .to(E.gpu0, { x:70, y:46, scale:0.8, duration:1.0 }, 0)
  .set(E.vllm, { opacity:0 }, 0)
  .to(E.hL, { opacity:0, duration:0.3 }, 0.1)
  .from(E.bbox, { opacity:0, duration:0.5 }, 0.4)
  .to(E.btab, { opacity:1, duration:0.5 }, 1.2)
  .to(E.stack, { opacity:0.12, duration:0.6 }, 0.9)
  .from(E.users, { opacity:0, x:30, duration:0.5, stagger:0.15, ease:'power3.out' }, 1.0)
  .from(early, { opacity:0, duration:0.25, stagger:0.1, ease:'power3.out' }, 2.0)
  .set(late, { opacity:0 }, 0);
// b2 4.9 — 최대 길이만큼 예약칸 + 생성 커서
T('b2', 4.9);
E.hat.forEach((h, n) => tl.to(h, { attr:{ width:1230 - HX[n] }, duration:0.8 }, 4.9 + n * 0.3)
  .to(E.bh[n], { opacity:0.8, duration:0.5 }, 4.9 + n * 0.3));
[0, 1, 2].forEach(n => { const bx = gsap.getProperty(LAST(n), 'x'), cx = k => bx + k * 36 - 4;
  tl.set(E.cur[n], { x:cx(2), opacity:1 }, 5.9);
  [2, 3].forEach((k, s) => tl.to(SL(n)[k], { opacity:1, duration:0.2 }, 6.5 + s * 0.6 + n * 0.1)
    .to(E.cur[n], { x:cx(k + 1), duration:0.3 }, 6.6 + s * 0.6 + n * 0.1));
  tl.to(E.cur[n], { x:cx(5), duration:0.3 }, 7.9 + n * 0.1).to(E.cur[n], { x:cx(6), duration:0.3 }, 8.5 + n * 0.1)
    .to(E.cur[n], { opacity:0.2, duration:0.3, yoyo:true, repeat:2, ease:'sine.inOut' }, 9.0); });
// b3 10.3 — 답 끝(✓), 남은 예약칸은 낭비
T('b3', 10.3);
tl.to(E.cur, { opacity:0, duration:0.3 }, 10.3)
  .to(E.marks, { opacity:1, duration:0.4, stagger:0.5, ease:'back.out(2)' }, 10.4)
  .from(E.marks, { scale:0.3, transformOrigin:'50% 50%', duration:0.4, stagger:0.5, ease:'back.out(2)' }, 10.4)
  .to(E.hat, { opacity:0.3, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 12.0)
  .to(E.hat, { attr:{ stroke:C.dim }, duration:0.4 }, 12.0);
