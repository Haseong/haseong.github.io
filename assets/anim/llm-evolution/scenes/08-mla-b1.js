// 08-mla: A 기본 — 07 잔상(기둥 2·헤드 8), 토큰 칩, kv-big, 접기 화살, 헤드·펼침 KV
const E = { cols:[], heads:[], unf:[], links:[], chips:[], mk:[], lat:[], gh:[] };
const HY = i => 150 + 70 * i;                     // 헤드 중심 y (x 1200)
const H0 = i => [i < 4 ? 190 + 110 * i : 830 + 110 * (i - 4), 200];   // 07 끝 GQA 묶음 배치(GH)
(() => {
  const A0 = $('L-a0'), A1 = $('L-a1'), A2 = $('L-a2');
  // 07 handoff: 07 mkCol 과 같은 모양(80×84 쌍 6개, 간격 100) + 07 tl4 끝 변환값
  [0, 1].forEach(() => { const g = el('g', {}, A1);
    el('rect', { x:-8, y:-8, width:96, height:616, rx:10, fill:C.card, stroke:C.line, 'stroke-width':2 }, g);
    for (let k = 0; k < 6; k++) kvPair(g, 0, k * 100, 80, 84, WC[k]);
    el('rect', { x:-8, y:-8, width:96, height:616, rx:10, fill:C.vio, opacity:0.55 }, g);
    gsap.set(g, { x:648.33, y:328.45, scaleX:0.6667, scaleY:0.4058, transformOrigin:'0 0' }); E.cols.push(g); });
  E.ln0 = [...Array(8)].map((_, i) => el('line', { x1:H0(i)[0], y1:218, x2:675, y2:312, stroke:C.cyan, 'stroke-width':3, opacity:0.6, 'marker-end':'url(#ahc)' }, A0));
  // 헤드 8 (07 위치에서 시작)
  for (let i = 0; i < 8; i++) { const g = el('g', {}, A2);
    g._c = el('circle', { cx:0, cy:0, r:14, fill:C.card2, stroke:C.cyan, 'stroke-width':4 }, g);
    el('circle', { cx:0, cy:0, r:5, fill:C.cyan }, g);
    gsap.set(g, { x:H0(i)[0], y:H0(i)[1] }); E.heads.push(g); }
  // 펼침 KV(헤드 앞) + 연결선
  for (let i = 0; i < 8; i++) {
    E.links.push(el('line', { x1:760, y1:245, x2:1060, y2:HY(i), stroke:C.cyan, 'stroke-width':3, opacity:0 }, A0));
    const u = kvPair(A1, 1070, HY(i) - 28, 90, 56); gsap.set(u, { opacity:0 }); E.unf.push(u); }
  // 토큰 칩 6개(같은 자리에서 교대) — kv-big 위
  for (let i = 0; i < 6; i++) { const c = chip(i, A1, { w:150, h:66 }); gsap.set(c, { x:330, y:110, opacity:0 }); E.chips.push(c); }
  // kv-big (토큰 w0) + 접힐 때 물드는 단어색 덮개
  E.kv = kvPair(A1, 0, 0, 140, 300, WC[0]);
  E.kvTint = el('rect', { x:-2, y:-2, width:144, height:304, rx:8, fill:WC[0], opacity:0 }, E.kv);
  gsap.set(E.kv, { x:150, y:150, opacity:0, transformOrigin:'50% 50%' });
  // 미니 kv (b4 새 토큰 1~7)
  for (let k = 1; k <= 7; k++) { const m = kvPair(A1, 200, 300, 50, 110, WC[k % 6]); gsap.set(m, { opacity:0, transformOrigin:'50% 50%' }); E.mk[k] = m; }
  // ? 기호, 접기 화살, 압축 벡터(크게), 복사본
  E.q = el('text', { x:0, y:0, fill:C.fg, 'font-size':110, 'font-weight':700, 'text-anchor':'middle' }, A2); E.q.textContent = '?';
  gsap.set(E.q, { x:420, y:290, opacity:0, scale:0.3, transformOrigin:'50% 50%' });
  E.arc = el('path', { d:'M310 300 Q450 170 585 300', fill:'none', stroke:C.dim, 'stroke-width':5, 'marker-end':'url(#ah)', 'stroke-dasharray':340, 'stroke-dashoffset':340, opacity:0 }, A0);
  E.big = el('rect', { x:600, y:250, width:60, height:150, rx:10, fill:WC[0], opacity:0 }, A2);
  E.cp = el('rect', { x:0, y:0, width:60, height:150, rx:10, fill:WC[0], opacity:0 }, A2);
  E.mla = el('text', { x:675, y:120, fill:C.fg, 'font-size':30, class:'mono', 'text-anchor':'middle', opacity:0 }, A2); E.mla.textContent = 'MLA';
})();
