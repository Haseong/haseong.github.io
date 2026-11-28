// 07-mqa-gqa: A 기본 — 헤드 8개·KV 기둥 8개·연결선·부채꼴
const E = { heads:[], cols:[], lns:[], lnT:[], views:[], lo:{ hy:30, cy:218 } };
const HX = i => 150 + 150 * i;            // 헤드·기둥 중심 x
const CW = 40;                            // 기둥 반폭 (기둥 폭 80, 테두리 96×508)
const CY = 230, HY = 150;                 // 기둥 위 y, 헤드 중심 y
function mkCol(p, i) { const g = el('g', {}, p);
  g._bg = el('rect', { x:-8, y:-8, width:96, height:616, rx:10, fill:C.card, stroke:C.line, 'stroke-width':2 }, g);
  g._p = [...Array(6)].map((_, k) => kvPair(g, 0, k * 100, 80, 84, WC[k]));
  g._vio = el('rect', { x:-8, y:-8, width:96, height:616, rx:10, fill:C.vio, opacity:0 }, g);
  return g; }
function mkHead(p, i) { const g = el('g', {}, p);
  g._c = el('circle', { cx:0, cy:0, r:26, fill:C.card2, stroke:C.cyan, 'stroke-width':5 }, g);
  el('circle', { cx:0, cy:0, r:9, fill:C.cyan }, g);
  gsap.set(g, { x:HX(i), y:HY, opacity:0 }); return g; }
(() => {
  const A0 = $('L-a0'), A1 = $('L-a1'), A2 = $('L-a2');
  for (let i = 0; i < 8; i++) {
    const a = (-70 + i * 20) * Math.PI / 180, r = 90, s = 0.42;
    const d = `M0 0 L${r * Math.sin(a - s)} ${r * Math.cos(a - s)} A${r} ${r} 0 0 0 ${r * Math.sin(a + s)} ${r * Math.cos(a + s)} Z`;
    const v = el('path', { d, fill:C.cyan, opacity:0.3, stroke:C.cyan, 'stroke-width':2 }, A0);
    gsap.set(v, { x:HX(i), y:HY, scale:0, transformOrigin:'0 0' }); E.views.push(v);
    E.lns.push(el('line', { x1:0, y1:0, x2:0, y2:0, stroke:C.cyan, 'stroke-width':3, opacity:0.6, 'marker-end':'url(#ahc)' }, A0));
    E.lnT.push({ x:HX(i), p:0 });
    E.cols.push(mkCol(A1, i));
    // t=0: 06 끝 기둥 (641,248) 68×504 자리에 겹쳐 둠
    gsap.set(E.cols[i], { x:646.67, y:254.55, scaleX:0.70833, scaleY:0.81818, transformOrigin:'0 0' });
    E.heads.push(mkHead(A2, i));
  }
  E.fr = el('rect', { x:631, y:236, width:88, height:528, rx:10, fill:'none', stroke:C.red, 'stroke-width':4, opacity:0.5 }, A2);
})();
// 연결선 갱신: 헤드 현재 위치 → 목표 기둥 중심 (p = 그어진 정도)
function drawLines() { const O = E.lo; E.lns.forEach((l, i) => {
  const hx = gsap.getProperty(E.heads[i], 'x'), hy = gsap.getProperty(E.heads[i], 'y') + O.hy, T = E.lnT[i];
  const x2 = hx + (T.x - hx) * T.p, y2 = hy + (O.cy - hy) * T.p;
  l.setAttribute('x1', hx); l.setAttribute('y1', hy); l.setAttribute('x2', x2); l.setAttribute('y2', y2);
  l.style.opacity = T.p > 0.02 ? 0.6 : 0; }); }
