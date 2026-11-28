// 09-quant-moe: 타임라인 b3~b4
// b3 10.3 — 빈자리에 복제본 채움 ×2→×4, M 60→38, 12.6 정확도 띠 → 13.4 red 흔들림
T('b3', 10.3);
E.rep.forEach((r, k) => tl.fromTo(r, { opacity:0, x:-40 }, { opacity:1, x:0, duration:0.4, ease:'power3.out', immediateRender:false }, 10.3 + k * 0.5));
tl.set(E.cx, { textContent:'×2' }, 10.3).to(E.cx, { opacity:1, duration:0.3 }, 10.3)
  .set(E.cx, { textContent:'×4' }, 11.3)
  .fromTo(E.cx, { scale:1.3, transformOrigin:'1700px 280px' }, { scale:1, duration:0.4, immediateRender:false }, 11.3);
meterTo(tl, M, 0.38, 10.8, 1.2);
tl.to(E.qb, { attr:{ width:380 }, duration:0.4 }, 12.6)
  .to(E.nb[3], { opacity:0.2, y:20, duration:0.4 }, 13.4)
  .to(E.qb, { attr:{ width:150, fill:C.red }, duration:0.4, ease:'power2.in' }, 13.4)
  .to(E.qbF, { x:'+=8', duration:0.05, yoyo:true, repeat:5, ease:'none' }, 13.8)
  .to(E.nb[3], { opacity:1, y:0, duration:0.3 }, 14.4)
  .to(E.qb, { attr:{ width:380, fill:C.green }, duration:0.3 }, 14.4);
// b4 15.2 — 복제본·ghost 퇴장, B 숫자 dim, w-main 원래 크기 → 4×4 격자, router·tok-in
T('b4', 15.2);
tl.to([...E.rep, E.ghost], { opacity:0, duration:0.4 }, 15.2)
  .to([...E.nb.slice(0, 4), E.nT, E.bitL, E.cx, E.qb, E.qbF, E.qbL], { opacity:0.25, duration:0.4 }, 15.2)
  .to(E.w, { attr:{ height:WH }, duration:0.6 }, 15.3)
  .to(E.w, { opacity:0, duration:0.3 }, 16.0)
  .to(E.ex, { opacity:1, duration:0.3, stagger:0.03 }, 15.9)
  .fromTo(E.ex, { scale:1.12, transformOrigin:'86px 71px' }, { scale:1, duration:0.6, stagger:0.03, immediateRender:false }, 15.9)
  .to(E.moe, { opacity:1, duration:0.4 }, 16.2)
  .to(E.rt, { opacity:1, duration:0.4, ease:'power3.out' }, 17.5)
  .fromTo(E.rt, { scale:0.5 }, { scale:1, duration:0.5, ease:'back.out(2)', immediateRender:false }, 17.5)
  .fromTo(E.tin[0], { opacity:0, y:780 }, { opacity:1, y:700, duration:0.5, ease:'power3.out', immediateRender:false }, 17.7)
  .to(E.tin[0], { x:995, y:522, scale:0.8, transformOrigin:'75px 38px', duration:0.6 }, 19.0)
  .to(E.rt, { scale:1.2, duration:0.15, yoyo:true, repeat:1 }, 19.6);
