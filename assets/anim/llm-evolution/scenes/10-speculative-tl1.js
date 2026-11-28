// 10-speculative: 타임라인 1 — b1(느린 한 번 읽기) b2(1개든 5개든) b3(학생 초안)
const T = (n, t) => tl.addLabel(n, t);
const R = E.R, yx = R.yx;
gsap.set(R.span, { attr:{ x:yx(2023), width:yx(2024) - yx(2023) } });
// b1 0.0 — 덩어리 → teacher, 레일 2022–2023, 채점지·칸 흐리게 깔기
T('b1', 0);
tl.to(R.dot, { attr:{ cx:yx(2022) }, duration:0.8 }, 0)
  .to(R.span, { attr:{ x:yx(2022), width:yx(2023) - yx(2022) }, duration:0.8 }, 0)
  .to(E.blob, { attr:{ x:990, y:270, width:280, height:330, rx:40 }, duration:0.7, ease:'power2.inOut' }, 0)
  .to([E.tbody, E.thead], { opacity:1, duration:0.3 }, 0.35)
  .to(E.tw, { opacity:0.9, duration:0.3 }, 0.35)
  .to(E.blob, { opacity:0, duration:0.3 }, 0.7)
  .to(E.hbm, { opacity:0, duration:0.6 }, 0)
  .to(E.sheet, { opacity:0.6, duration:0.4 }, 0.1)
  .to(E.cslot, { opacity:0.35, duration:0.4 }, 0.15)
  .to(E.slot, { opacity:0.25, duration:0.4 }, 0.2)
  .to([E.bus, E.tW], { opacity:1, duration:0.4 }, 0.1)
  .to([E.stk, E.wbus], { opacity:1, duration:0.4 }, 0.1)
  .to(E.tick, { opacity:0.5, duration:0.4, stagger:0.02 }, 0.1)
  .to([E.tsl, E.tsp, E.sep, E.tbSf, E.tbPf], { opacity:0.35, duration:0.5 }, 0.5);
let NT = 0;
const rdW = t => { tl.to(E.tickF[NT++], { opacity:0.85, duration:0.3 }, t + 0.6);
  tl.set(E.wbusF, { opacity:0.9, attr:{ width:0 } }, t).to(E.wbusF, { attr:{ width:750 }, duration:0.9, ease:'none' }, t)
  .to(E.wbusF, { opacity:0.25, duration:0.3 }, t + 0.9); };
// 느린 박자: 가중치 통째로 읽기 → 칸 하나만 켜짐 → out-row 에 토큰 1개
[1.0, 2.3, 3.6].forEach((t, k) => { rdW(t);
  tl.set(E.busF, { attr:{ width:0 } }, t).to(E.busF, { attr:{ width:480 }, duration:0.9, ease:'none' }, t)
    .to(E.tglow, { opacity:1, duration:0.3, yoyo:true, repeat:1 }, t + 0.3)
    .to(E.cslot[0], { opacity:1, stroke:C.white, duration:0.2, yoyo:true, repeat:1 }, t + 0.6);
  if (k === 0) tl.to(E.out[3], { opacity:1, duration:0.3, ease:'power3.out' }, t + 0.9).to(E.cur, { x:696, duration:0.3 }, t + 0.9);
  else tl.to(E.cur, { opacity:0.15, duration:0.2, yoyo:true, repeat:1 }, t + 0.9);
});
// b2 5.4 — 1 vs 5: 같은 길이 막대 ≈
T('b2', 5.4);
tl.to(E.rdc1, { opacity:1, duration:0.3 }, 5.4).to(E.rd1, { attr:{ width:300 }, duration:1.0, ease:'power2.inOut' }, 5.5)
  .to(E.rdc5, { opacity:1, duration:0.3, stagger:0.08 }, 6.6).to(E.rd5, { attr:{ width:300 }, duration:1.0, ease:'power2.inOut' }, 7.0)
  .to(E.approx, { opacity:1, duration:0.4, ease:'back.out' }, 8.2)
  .set(E.busF, { attr:{ width:0 } }, 6.0).to(E.busF, { attr:{ width:480 }, duration:0.9, ease:'none' }, 6.0);
rdW(6.0);
tl
  .to(E.tglow, { opacity:1, duration:0.3, yoyo:true, repeat:1 }, 6.3)
  .to(E.cslot, { opacity:1, stroke:C.white, duration:0.25, stagger:0.06 }, 6.6)
  .to(E.cslot, { opacity:0.5, stroke:C.steel, duration:0.3 }, 7.4);
for (let k = 0; k < 4; k++) tl.to(E.slot[k + 1], { opacity:0.6, duration:0.3, yoyo:true, repeat:1 }, 8.6 + k * 0.5);
// b3 10.8 — 학생 등장, 분홍 조각, 연필 박자로 초안 5개
T('b3', 10.8);
tl.to(E.stu, { opacity:1, x:70, y:150, duration:0.6, ease:'power3.out' }, 10.8)
  .to(E.pink, { attr:{ width:E.M.W * 0.06 }, duration:0.5 }, 11.0)
  .to(E.out.slice(0, 4), { opacity:0.45, duration:0.4 }, 11.0);
E.d.forEach((c, k) => { const t = 11.6 + k * 0.32;
  tl.to(E.pen, { attr:{ transform:'rotate(10 74 43)' }, duration:0.12, yoyo:true, repeat:1 }, t)
    .fromTo(c, { opacity:0, scale:0.6, transformOrigin:'50% 50%' }, { opacity:1, scale:1, duration:0.3, ease:'back.out' }, t + 0.05); });
tl.to(E.d[4], { y:'-=14', duration:0.15, yoyo:true, repeat:1 }, 13.6)
  .to(E.slot, { opacity:0, duration:0.4 }, 13.6)
  .to(E.stu, { y:'-=10', duration:0.25, yoyo:true, repeat:3, ease:'sine.inOut' }, 14.0);
