// 07-mqa-gqa: 타임라인 b3(MQA 한 세트 공유) · b4(캐시↓ 품질↓)
// b3 10.3 — col-2~8 이 col-1 쪽으로 미끄러져 사라지고, col-1 은 중앙으로
T('b3', 10.3);
E.ttl.textContent = 'MQA';
E.ttl2 = E.ttl.cloneNode(); E.ttl2.textContent = 'GQA'; E.ttl.parentNode.appendChild(E.ttl2);
tl.to(E.ttl, { opacity:1, duration:0.4 }, 10.3);
E.cols.slice(1).forEach((c, k) =>
  tl.to(c, { opacity:(k === 2 || k === 3) ? 0 : 0.2, duration:0.7, ease:'power2.in' }, 10.4 + k * 0.03));
tl.to(E.cols[0], { x:675 - CW, duration:0.8 }, 11.2)
  .to(E.lnT, { x:675, duration:0.6, stagger:0.04 }, 11.4)
  .to(E.cnt, { opacity:0, duration:0.3 }, 11.6)
  .to(E.cnt1, { opacity:1, duration:0.3 }, 11.9)
  .to(E.sbar[1].g, { opacity:1, duration:0.3 }, 12.2)
  .to(E.sbar[1].r, { attr:{ y:480 - 42.5, height:42.5 }, duration:0.6 }, 12.2)
  .to(E.cols[0]._bg, { attr:{ 'stroke-width':5 }, duration:0.3, yoyo:true, repeat:3 }, 13.0)
  .to(E.heads.map(h => h._c), { attr:{ r:32 }, duration:0.25, yoyo:true, repeat:1, stagger:0.04 }, 13.6);
// b4 15.7 — 막대 튀기기, 고스트선 내려감, 품질 띠 빨강
T('b4', 15.7);
tl.fromTo(E.sbar[1].r, { attr:{ y:480 - 42.5, height:42.5 } },
  { attr:{ y:480 - 60, height:60 }, duration:0.25, yoyo:true, repeat:1, ease:'back.out(3)' }, 15.7);
meterGhost(tl, M, 0.30, 15.9, 0.8);
tl.to([E.qb, E.qbBase], { opacity:1, duration:0.4 }, 16.9)
  .to(E.dial[0], { opacity:1, duration:0.3 }, 16.9)
  .to(E.qv, { h:8, duration:0.6, ease:'power2.in' }, 17.5)
  .to(E.qb, { attr:{ fill:C.red }, duration:0.4 }, 17.5)
  .set(E.dial[1], { attr:{ fill:C.red } }, 17.6)
  .to(E.dial[1], { opacity:1, duration:0.3 }, 17.6)
  .to(E.qb, { x:6, duration:0.05, yoyo:true, repeat:5, ease:'none' }, 18.1)
  .to(E.cols[0]._bg, { attr:{ stroke:C.red }, duration:0.3, yoyo:true, repeat:1 }, 18.4);
