// 09-quant-moe: 밀도 보강 — 오른쪽 열 숫자 칸(16→8→4 bit), 틀 아래 가중치 조각 줄(양자화/전문가 공용)
(() => {
  const A0 = $('L-a0'), A1 = $('L-a1');
  // 오른쪽 열: 숫자 4개 × 16칸 (bit) — x930~1240, y350~760
  E.qcol = el('rect', { x:920, y:372, width:330, height:400, rx:16, fill:C.card2, stroke:C.line, 'stroke-width':2, opacity:0 }, A0);
  E.qn = [];
  for (let r = 0; r < 6; r++) { const row = [];
    for (let b = 0; b < 16; b++) row.push(el('rect', { x:940 + b * 18.5, y:392 + r * 62, width:15, height:42, rx:3,
      fill:b < 4 ? C.steel : C.mute, opacity:0 }, A1));
    E.qn.push(row); }
  // 틀 아래 가중치 조각 줄: 16칸 (x150~1230, y800~870) — b2~ 칸이 반·¼ 로 줄어듦, b4~ 전문가 색 칸
  E.wrow = [...Array(15)].map((_, k) => el('rect', { x:150 + k * 66, y:802, width:58, height:62, rx:8,
    fill:'url(#hatch)', stroke:C.steel, 'stroke-width':2, opacity:0 }, A1));
})();
