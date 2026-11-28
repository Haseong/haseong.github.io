// 05-memory-wall: 밀도 보강 — 아래 수요 띠(모델·길이·사람 → HBM 칸), 오른쪽 위 HBM 칸 기둥
(() => {
  const A0 = $('L-a0'), A1 = $('L-a1');
  // 아래 띠 카드 y700~930 (b1~b4 에서 사용, b5 이후 수요/공급 막대 자리와 겹치지 않게 퇴장)
  E.dband = el('rect', { x:100, y:704, width:1170, height:222, rx:18, fill:C.card, stroke:C.line, 'stroke-width':2, opacity:0 }, A0);
  // 세 요소: W(모델) · KV(길이, 단어색 6칸) · 사용자 4명
  E.dW = el('rect', { x:130, y:740, width:220, height:150, rx:12, fill:'url(#hatch)', stroke:C.steel, 'stroke-width':3, opacity:0 }, A1);
  E.dK = el('g', { opacity:0 }, A1);
  for (let i = 0; i < 6; i++) { el('rect', { x:420 + i * 52, y:740, width:44, height:70, rx:6, fill:C.K, opacity:0.85 }, E.dK);
    el('rect', { x:420 + i * 52, y:816, width:44, height:70, rx:6, fill:C.V, opacity:0.85 }, E.dK);
    el('rect', { x:420 + i * 52, y:892, width:44, height:6, rx:3, fill:WC[i] }, E.dK); }
  E.dU = el('g', { opacity:0 }, A1);
  for (let u = 0; u < 4; u++) { const g = el('g', {}, E.dU); gsap.set(g, { x:790 + u * 62, y:770 });
    el('circle', { cx:24, cy:14, r:13, fill:'none', stroke:C.fg, 'stroke-width':3.5 }, g);
    el('path', { d:'M0 70 Q0 34 24 34 Q48 34 48 70 Z', fill:'none', stroke:C.fg, 'stroke-width':3.5 }, g); }
  E.dX = ['×', '×'].map((s, k) => { const t = el('text', { x:[385, 756][k], y:830, fill:C.dim, 'font-size':44, class:'mono',
    'text-anchor':'middle', opacity:0 }, A1); t.textContent = s; return t; });
  E.dEq = el('text', { x:1060, y:830, fill:C.vio, 'font-size':44, class:'mono', 'text-anchor':'middle', opacity:0 }, A1); E.dEq.textContent = '=';
  // 결과: HBM 칸 수 (오른쪽 세로 기둥 x1110~1250, y140~900) — 칸 12개
  E.hcol = el('rect', { x:1104, y:134, width:152, height:772, rx:16, fill:C.card, stroke:C.line, 'stroke-width':2, opacity:0 }, A0);
  E.hc = [...Array(12)].map((_, k) => el('rect', { x:1118, y:840 - k * 58, width:124, height:48, rx:8, fill:C.card2,
    stroke:C.vio, 'stroke-width':2.5, opacity:0 }, A1));
})();
