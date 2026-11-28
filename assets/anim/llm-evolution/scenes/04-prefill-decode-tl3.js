// 04-prefill-decode: 밀도 보강 타임라인 (tl1 다음, tl2 앞에 로드)
const slot = (k, t, wait = 0.8) => tl.to(E.dSlots[k], { opacity:1, duration:0.2 }, t)
  .to(E.dSlots[k]._w, { attr:{ width:70 }, duration:wait, ease:'none' }, t)
  .to(E.dSlots[k]._c, { opacity:1, duration:0.1 }, t + wait);
// b1 — 띠·기둥 틀 흐리게 깔기
tl.to([E.tband, E.tAx, E.tT], { opacity:1, duration:0.4 }, 0.2)
  .to(E.pBlk, { opacity:0.25, duration:0.4 }, 0.3)
  .to(E.dSlots, { opacity:0.2, duration:0.3, stagger:0.03 }, 0.35)
  .to(E.rdG, { opacity:0.5, duration:0.4 }, 0.4)
  .to(E.pBd, { attr:{ 'stroke-width':6 }, duration:0.3, yoyo:true, repeat:1 }, 1.4)
  .to(E.dSlots.map(g => g.firstChild), { attr:{ 'stroke-width':4 }, duration:0.3, yoyo:true, repeat:1 }, 2.4);
// b2 — 프리필: 블록 한 번에 켜짐, 읽는 양 W 몫 한 번
tl.to(E.pBlk, { opacity:1, duration:0.4 }, 5.0)
  .to(E.rdG, { opacity:1, duration:0.3 }, 5.0)
  .to(E.rdW, { attr:{ y:450, height:300 }, duration:0.8 }, 5.2);
// b3·b4 — 프리필 블록 반짝(계산), b4 N² 때 테두리 red
tl.to(E.pBd, { attr:{ stroke:C.white }, duration:0.2, yoyo:true, repeat:3 }, 11.4)
  .to(E.pBd, { attr:{ stroke:C.red }, duration:0.3 }, 16.6)
  .to(E.pBd, { attr:{ stroke:C.green }, duration:0.4 }, 20.8);
// b6~b10 — 디코드: 스텝마다 칸 하나, 읽는 양 W+KV 전부
tl.to(E.rdK, { attr:{ y:360, height:90 }, duration:0.6 }, 27.0)
  .to(E.pBlk, { opacity:0.45, duration:0.4 }, 26.5);
slot(0, 27.2, 1.0); slot(1, 31.6, 1.6); slot(2, 33.8, 1.6); slot(3, 37.2, 1.1); slot(4, 38.8, 1.1);
tl.to(E.dSlots.slice(0, 5).map(g => g._w), { attr:{ fill:C.red }, opacity:0.7, duration:0.3 }, 41.8)
  .to(E.dSlots.slice(0, 5).map(g => g._w), { attr:{ fill:C.vio }, opacity:0.45, duration:0.4 }, 43.4);
slot(5, 43.0, 1.3); slot(6, 44.8, 1.3); slot(7, 49.4, 1.3);
tl.to([E.rdW, E.rdK], { attr:{ width:108, x:1146 }, duration:0.3, yoyo:true, repeat:3 }, 47.2);
// handoff: 05 시작 배치(기존)로 — 보강 요소 퇴장
tl.to([E.tband, E.tAx, E.tT, E.pBlk, ...E.dSlots, E.rdG], { opacity:0, duration:0.8 }, 51.8);
