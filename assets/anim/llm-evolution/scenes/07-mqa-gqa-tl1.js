// 07-mqa-gqa: 타임라인 b1(헤드·기둥 분할) · b2(헤드마다 자기 KV)
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const T = (n, t) => tl.addLabel(n, t);
const Rr = rail(2023), M = meter(0.72);
Rr.span.setAttribute('width', Rr.yx(2024) - Rr.yx(2023));
const d19 = el('circle', { cx:Rr.yx(2019), cy:1000, r:12, fill:C.cyan, opacity:0, filter:'url(#glow)' }, $('L-rail'));
const upd = () => { drawLines(); drawQ(); };
// b1 0.0 — 06 의 긴 기둥이 8개로 갈라짐
T('b1', 0);
tl.to(Rr.span, { attr:{ x:Rr.yx(2019), width:Rr.yx(2023) - Rr.yx(2019) }, duration:0.8 }, 0)
  .to(d19, { opacity:1, duration:0.4 }, 0.4)
  .to(E.fr, { opacity:0, duration:0.5 }, 0);
E.cols.forEach((c, i) => {
  tl.to(c, { x:HX(i) - CW, y:CY, scaleX:1, scaleY:1, duration:0.9 }, 0)
    .to(c._p.slice(2), { opacity:0.3, duration:0.5 }, 0.5); });
tl.to(E.heads, { opacity:1, y:HY, duration:0.6, ease:'power3.out', stagger:0.05,
  startAt:{ y:HY - 70 } }, 0.3)
  .to(E.leg, { opacity:1, duration:0.4 }, 1.2)
  .to(E.views, { scale:1, duration:0.6, ease:'back.out(1.6)', stagger:0.05 }, 2.0)
  .to(E.views, { rotation:i => (i % 2 ? 14 : -14), duration:1.6, ease:'sine.inOut' }, 2.7)
  .to(E.views, { scale:0, rotation:0, duration:0.5, ease:'power2.in' }, 4.4);
// b2 5.4 — 헤드마다 자기 기둥으로 연결, KV 한 칸씩 자라남
T('b2', 5.4);
tl.to(E.lnT, { p:1, duration:0.5, stagger:0.06 }, 5.4);
for (let s = 0; s < 4; s++) E.cols.forEach(c =>
  tl.to(c._p[2 + s], { opacity:1, duration:0.3, ease:'back.out(2)' }, 6.2 + s * 0.6));
tl.to(E.cols.map(c => c._bg), { attr:{ stroke:C.vio }, duration:0.4 }, 6.2);
E.cnt.textContent = '×8';
E.cnt1 = E.cnt.cloneNode(); E.cnt1.textContent = '×1'; E.cnt.parentNode.appendChild(E.cnt1);
tl.to(E.cnt, { opacity:1, duration:0.4 }, 6.4)
  .to([E.qb, E.qbBase], { opacity:0.25, duration:0.4 }, 5.4)
  .to(E.sbar[0].g, { opacity:1, duration:0.3 }, 6.6)
  .to(E.sbar[0].r, { attr:{ y:140, height:340 }, duration:0.8 }, 6.6);
meterGhost(tl, M, 0.90, 7.6, 0.8);
tl.to(E.heads.map(h => h._c), { attr:{ r:32 }, duration:0.3, yoyo:true, repeat:1, stagger:0.05 }, 8.6);
