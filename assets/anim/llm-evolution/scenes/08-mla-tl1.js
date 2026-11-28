// 08-mla: 타임라인 b1~b2
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const T = (l, t) => tl.addLabel(l, t);
const Rr = rail(2023), M = meter(0.72);
Rr.span.setAttribute('x', Rr.yx(2019)); Rr.span.setAttribute('width', Rr.yx(2023) - Rr.yx(2019));
E.d19 = el('circle', { cx:Rr.yx(2019), cy:1000, r:12, fill:C.cyan, filter:'url(#glow)' }, $('L-rail'));
// b1 0.0 — 07 기둥 2개 → kv-big(220,300), 헤드 → 오른쪽 세로줄, rail 2024
T('b1', 0);
railTo(tl, Rr, 2024, 0);
tl.to([Rr.span, E.d19], { opacity:0, duration:0.6 }, 0);
tl.to(E.cols, { x:220, y:300, scaleX:1.4, scaleY:0.4, opacity:0, duration:0.9 }, 0)
  .to(E.ln0, { opacity:0, duration:0.5 }, 0).to(E.old, { opacity:0, duration:0.6 }, 0).to(E.oldB, { opacity:0.3, duration:0.6 }, 0)
  .to(E.kv, { opacity:1, duration:0.4 }, 0.2)
  .fromTo(E.kv, { scale:0.6 }, { scale:1, duration:0.5, ease:'back.out(1.6)' }, 0.2);
E.heads.forEach((h, i) => tl.to(h, { x:1225, y:HY(i), duration:0.9 }, 0.02 * i));
tl.to(E.links, { opacity:0.2, duration:0.4 }, 0.2).to(E.unf, { opacity:0.15, duration:0.4 }, 0.2);
tl.to(E.rowF, { opacity:1, duration:0.5 }, 0.1).to(E.gh, { opacity:0.18, duration:0.5 }, 0.1).to(E.lat.slice(0, 24), { opacity:0.12, duration:0.5 }, 0.1)
  .to(E.chips[0], { opacity:1, duration:0.4 }, 0.5)
  .to(E.q, { opacity:1, scale:1, duration:0.5, ease:'back.out(2)' }, 1.5)
  .to(E.q, { y:330, duration:0.5, yoyo:true, repeat:2, ease:'sine.inOut' }, 2.0)
  .to(E.q, { opacity:0.25, scale:0.8, x:450, y:200, duration:0.6 }, 3.5)
  .set(E.arc, { opacity:1 }, 3.5).to(E.arc, { attr:{ 'stroke-dashoffset':0 }, duration:0.6 }, 3.5);
// b2 4.9 — kv-big 세로로·가로로 접힘 → 단어색 압축 벡터(560,320) → cache-row 첫 칸
T('b2', 4.9);
tl.to(E.mla, { opacity:1, duration:0.4 }, 0.3)
  .to(E.kv, { scaleY:0.5, duration:0.4 }, 4.9)
  .to(E.kv, { scaleX:0.5, duration:0.4 }, 5.3)
  .to(E.kvTint, { opacity:1, duration:0.4 }, 5.3)
  .to(E.kv, { x:530, y:150, opacity:0, duration:0.8 }, 5.8)
  .to(E.big, { opacity:1, duration:0.4 }, 6.3)
  .fromTo(E.big, { attr:{ width:20, height:50, x:620, y:300 } }, { attr:{ width:60, height:150, x:600, y:250 }, duration:0.5, ease:'back.out(2)' }, 6.3)
  .to(E.big, { attr:{ stroke:C.white, 'stroke-width':4 }, duration:0.15, yoyo:true, repeat:1 }, 6.8)
  .to(E.arc, { opacity:0, duration:0.4 }, 7.6)
  .to(E.big, { attr:{ x:LX(0), y:LY, width:30, height:56 }, duration:0.6, ease:'power2.in' }, 7.6)
  .set(E.big, { opacity:0.25, attr:{ x:600, y:250, width:60, height:150 } }, 8.2).set(E.lat[0], { opacity:1 }, 8.2)
  .to(E.kv, { opacity:0.25, scaleX:1, scaleY:1, x:150, y:150, duration:0.01 }, 8.2).to(E.kvTint, { opacity:0, duration:0.01 }, 8.2)
  .to(E.arc, { opacity:0.25, duration:0.3 }, 8.2)
  .to(E.rowF, { attr:{ stroke:C.vio }, duration:0.2, yoyo:true, repeat:1 }, 8.2)
  .to(E.lat[0], { attr:{ y:LY - 8 }, duration:0.2, yoyo:true, repeat:1 }, 8.2);
// 대기 미세 동작: 압축 벡터 테두리 깜빡
tl.to(E.lat[0], { opacity:0.6, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 8.8);
