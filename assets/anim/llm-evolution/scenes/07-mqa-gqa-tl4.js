// 07-mqa-gqa: 타임라인 b7(더 줄이면 품질 못 버팀) · handoff out · finish
// b7 30.9 — 기둥 2개가 하나로 합치려 다가감 → 품질 빨강 → 튕겨 돌아옴 → 겹쳐 보라로 눌림
T('b7', 30.9);
const C2 = E.cols.slice(0, 2);
tl.to(C2, { x:i => (i ? 740 : 610) - 56, duration:0.8, ease:'power2.in' }, 30.9)
  .to(E.lnT, { x:i => (i < 4 ? 610 : 740), duration:0.8, ease:'power2.in' }, 30.9)
  .to(E.qv, { h:4, duration:0.4, ease:'power2.in' }, 31.7)
  .to(E.qb, { attr:{ fill:C.red }, duration:0.3 }, 31.7)
  .to(E.qb, { x:6, duration:0.05, yoyo:true, repeat:5, ease:'none' }, 32.0)
  .to(E.dial[2], { attr:{ fill:C.red }, duration:0.3, yoyo:true, repeat:1 }, 31.8)
  .to(C2, { x:i => GX[i] - 56, duration:0.6, ease:'back.out(2)' }, 32.4)
  .to(E.lnT, { x:i => GX[i < 4 ? 0 : 1], duration:0.6, ease:'back.out(2)' }, 32.4)
  .to(E.qv, { h:30, duration:0.5 }, 32.5)
  .to(E.qb, { attr:{ fill:C.green }, duration:0.3 }, 32.5);
// 33.6 handoff out — 두 기둥이 중앙(675)에서 겹치고 보라 기둥으로 눌리기 시작
tl.to(C2, { x:675 - 56, duration:0.6, ease:'power2.inOut' }, 33.6)
  .to(E.lnT, { x:675, p:0.85, duration:0.6 }, 33.6)
  .to(C2.map(c => c._vio), { opacity:0.55, duration:0.8 }, 34.0)
  .to(C2, { scaleY:0.8, y:CY + 30, duration:1.0, ease:'power2.in' }, 34.2)
  .to(E.grp, { opacity:0, duration:0.6 }, 34.2)
  .to([E.n64, E.n8, E.leg], { opacity:0.3, duration:0.6 }, 34.2);
// 34.2~35.4 08 t=0 옛 좌표로 정렬 (08-mla-b1/b3 와 일치)
const OG = i => (i < 4 ? 190 + 110 * i : 830 + 110 * (i - 4)), HO = 34.2, HD = 1.2;
tl.to(E.cols.slice(2), { opacity:0, duration:0.6 }, HO)
  .to(C2, { x:648.33, y:328.45, scaleX:0.6667, scaleY:0.4058, duration:HD }, HO)
  .to(E.heads, { x:i => OG(i), y:200, duration:HD }, HO)
  .to(E.heads.map(h => h._c), { attr:{ r:14, 'stroke-width':4 }, duration:HD }, HO)
  .to(E.heads.map(h => h._c.nextSibling), { attr:{ r:5 }, duration:HD }, HO)
  .to(E.lo, { hy:18, cy:312, duration:HD }, HO)
  .to(E.lnT, { x:675, p:1, duration:HD }, HO)
  .to(E.qb, { x:-2.27, y:-70, scaleX:0.9091, svgOrigin:'0 0', duration:HD }, HO)
  .to(E.qbBase, { attr:{ x1:225, y1:840, x2:1125, y2:840 }, duration:HD }, HO)
  .set(E.n8, { attr:{ 'text-anchor':'middle', x:98 } }, HO)
  .to(E.n8, { attr:{ x:675, y:720, 'font-size':40 }, duration:HD }, HO)
  .to(E.ttl2, { attr:{ y:130 }, duration:HD }, HO)
  .to(E.chip, { y:120, duration:HD }, HO)
  .to(E.leg.children[0], { attr:{ x:80, y:330, 'font-size':26 }, duration:HD }, HO)
  .to(E.leg.children[1], { attr:{ x:80, y:375, 'font-size':26 }, duration:HD }, HO);
T('end', 35.4);
finish(tl, 36.9, [[0, 'heads'], [5.4, 'mha'], [10.3, 'mqa'], [15.7, 'quality'],
  [20.1, 'gqa'], [25.5, 'llama3'], [30.9, 'limit']], upd);
