// 08-mla: 타임라인 b5~b6
// b5 20.1 — B 저장량: 67B 막대 300 → V2 막대 20, −93.3%, M 72→35
T('b5', 20.1);
const bb = document.querySelector('#L-b .bb');
tl.to(E.oldB, { opacity:0, duration:0.4 }, 20.1).to([bb, E.kvL], { opacity:1, duration:0.4 }, 20.1)
  .to(E.sbB, { attr:{ y:100, height:300 }, duration:0.6 }, 20.1)
  .to(E.sbA, { attr:{ y:100, height:300 }, duration:0.6 }, 20.1)
  .to(E.chB, { opacity:1, duration:0.4 }, 20.5)
  .to(E.sbA, { attr:{ y:380, height:20 }, duration:0.9 }, 21.0)
  .to(E.chA, { opacity:1, duration:0.4 }, 21.4)
  .to(E.c93, { opacity:1, duration:0.3 }, 21.9)
  .fromTo(E.c93, { scale:0.5, transformOrigin:'50% 50%' }, { scale:1, duration:0.6, ease:'back.out(2.2)', immediateRender:false }, 21.9);
meterTo(tl, M, 0.35, 23.0, 0.9);
tl.to(E.gh, { opacity:0.18, duration:0.4 }, 23.0)
  .to(M.hbm, { opacity:0.5, duration:0.3, yoyo:true, repeat:1 }, 23.0)
  .to(E.sbA, { attr:{ fill:C.green }, duration:0.3, yoyo:true, repeat:1 }, 24.2)
  .to(E.lat.slice(0, 8), { attr:{ y:LY - 6 }, duration:0.25, stagger:0.06, yoyo:true, repeat:1 }, 24.4);
// b6 26.0 — ×5.76, 헤드 빠른 디코드 박자 번쩍
T('b6', 26.0);
tl.to([E.thL, E.tok], { opacity:1, duration:0.4 }, 26.0)
  .to(E.c576, { opacity:1, duration:0.3 }, 26.2)
  .fromTo(E.c576, { scale:0.5, transformOrigin:'50% 50%' }, { scale:1, duration:0.6, ease:'back.out(2.2)', immediateRender:false }, 26.2);
for (let k = 0; k < 6; k++) tl.to(E.heads.map(h => h._c), { attr:{ fill:C.cyan }, duration:0.12, yoyo:true, repeat:1 }, 26.6 + k * 0.5);
tl.to(E.links, { opacity:0.5, duration:0.12, yoyo:true, repeat:5 }, 27.1);
