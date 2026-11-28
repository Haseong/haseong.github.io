// 01-attention: 밀도 보강 — 오른쪽 출력 열(단어별 ∑V, 6줄), 왼쪽 행 표시(단어 미니칩), 아래 비교 수 막대
(() => {
  const A0 = $('L-a0'), A1 = $('L-a1');
  // 오른쪽 출력 카드 x900~1270, y400~830 : 행 r 의 ∑ 결과 = 단어색 칸 4개 (섞인 비율)
  E.oc = el('rect', { x:900, y:404, width:370, height:418, rx:16, fill:C.card, stroke:C.line, 'stroke-width':2, opacity:0 }, A0);
  E.orow = [];
  for (let r = 0; r < 6; r++) { const g = el('g', { opacity:0 }, A1);
    el('rect', { x:916, y:420 + r * 68, width:8, height:58, rx:3, fill:WC[r] }, g);
    let x = 936;
    for (let c = 0; c < 6; c++) { const w = Math.round(48 * (0.2 + E.S(r, c))); el('rect', { x, y:426 + r * 68, width:w, height:46, rx:5,
      fill:WC[c], opacity:0.75 }, g); x += w + 2; }
    E.orow.push(g); }
  // 왼쪽 행 미니칩 (점수표 행 = 단어, x110~390)
  E.lrow = [];
  for (let r = 0; r < 6; r++) { const c = chip(r, A1, { w:200, h:58, fs:22 }); gsap.set(c, { x:120, y:420 + r * 68, opacity:0 }); E.lrow.push(c); }
  // 아래 비교 수 막대 (y878~930, x300~1270): 모델칩(90,880 170폭)과 층 카드 아래 피함
  E.pb = el('rect', { x:290, y:880, width:980, height:50, rx:12, fill:C.card, stroke:C.line, 'stroke-width':2, opacity:0 }, A0);
  E.pc = [...Array(36)].map((_, k) => el('rect', { x:304 + k * 26.6, y:890, width:22, height:30, rx:4, fill:WC[k % 6], opacity:0 }, A1));
})();
