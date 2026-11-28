// 06-serving: B 영역(btab·카운터·busy) + 그 외 블록·접두·P/D·기둥
(() => {
  const B = $('L-b'), A1 = $('L-a1'), A2 = $('L-a2');
  E.bbox = el('rect', { x:1320, y:70, width:540, height:630, rx:20, fill:C.card, stroke:C.line, 'stroke-width':2 }, B);
  // btab: 사용자 → 블록 번호 칸
  E.btab = el('g', { opacity:0 }, B); E.bt = [];
  E.vllm = el('text', { x:1340, y:112, fill:C.dim, 'font-size':20, class:'mono' }, E.btab); E.vllm.textContent = 'vLLM';
  for (let n = 0; n < 3; n++) { const y = 136 + n * 100, r = [];
    user(E.btab, 1350, y, C.fg);
    el('line', { x1:1412, y1:y + 28, x2:1452, y2:y + 28, stroke:C.dim, 'stroke-width':3, 'marker-end':'url(#ah)' }, E.btab);
    E.bh = E.bh || []; E.bh.push(el('rect', { x:1466, y:y + 4, width:356, height:48, rx:8, fill:'url(#hatch)', stroke:C.mute, 'stroke-width':2, 'stroke-dasharray':'8 6', opacity:0 }, E.btab));
    for (let j = 0; j < 4; j++) r.push(el('rect', { x:1466 + j * 90, y:y + 4, width:76, height:48, rx:8,
      fill:C.card2, stroke:C.vio, 'stroke-width':2.5, opacity:0 }, E.btab));
    E.bt.push(r); }
  E.btn = []; // 블록 번호(무작위 아닌 고정)
  [[3, 17, 9, 30], [13, 20], [2, 27]].forEach((a, n) => a.forEach((v, j) => {
    const t = el('text', { x:1504 + j * 90, y:136 + n * 100 + 38, fill:C.vio, 'font-size':24, class:'mono', 'text-anchor':'middle' }, E.btab);
    t.textContent = '#' + v; E.btn.push(t); }));
  // 처리량 카운터
  E.cnt = el('text', { x:1590, y:500, fill:C.green, 'font-size':64, 'font-weight':700, class:'mono', 'text-anchor':'middle', opacity:0 }, B);
  E.cnt.textContent = '×2–4';
  // busy 막대: 20칸, 빈틈 칸(mute)
  E.busyL = el('text', { x:1340, y:580, fill:C.steel, 'font-size':22, class:'mono', opacity:0 }, B); E.busyL.textContent = 'GPU';
  E.busy = [...Array(20)].map((_, k) => el('rect', { x:1340 + k * 25, y:600, width:21, height:40, rx:4,
    fill:[3, 4, 9, 13, 14, 17].includes(k) ? C.line : C.fg, opacity:0 }, B));
  E.gap = E.busy.filter((_, k) => [3, 4, 9, 13, 14, 17].includes(k));
  // 다른 사용자 블록(격자 빈칸 채움) — 단어색 순환
  const OC = [[1,0],[4,1],[6,0],[0,2],[2,3],[5,2],[7,3],[1,4],[3,5],[6,4],[0,5],[7,1],[2,1],[5,5],[4,3],[3,2],[6,2],[1,3],[7,5],[2,5],[4,5],[0,3],[5,0],[7,0],[3,4],[6,5],[0,4],[2,4],[5,4],[4,4]];
  E.oth = OC.map(([c, r], k) => { const [x, y] = CELL(c, r), g = mkBlk(E.grid, k, x, y);
    gsap.set(g, { scale:0.85, transformOrigin:'0 0', opacity:0 }); g._c = c; g._bd.setAttribute('opacity', 1); return g; });
  // 공유 접두 링크선
  E.links = [0, 1, 2].map(n => el('line', { x1:172, y1:240, x2:130, y2:RY(n) + 34, stroke:C.fg, 'stroke-width':3, opacity:0 }, A2));
  // P/D 라벨·통로
  E.bus = el('rect', { x:664, y:470, width:62, height:24, rx:12, fill:C.line, opacity:0 }, A2);
  E.mapR2 = el('rect', { x:150, y:180, width:1100, height:600, rx:16, fill:'none', stroke:C.vio, 'stroke-width':3, opacity:0 }, $('L-a0'));
  E.fr = el('rect', { x:620, y:196, width:110, height:608, rx:14, fill:'none', stroke:C.red, 'stroke-width':4, opacity:0 }, A2);
  E.gpuD = E.gpu0.cloneNode(true); $('L-a0').appendChild(E.gpuD); gsap.set(E.gpuD, { opacity:0 });
  E.lP = el('text', { x:395, y:830, fill:C.dim, 'font-size':26, class:'mono', 'text-anchor':'middle', opacity:0 }, A2); E.lP.textContent = 'PREFILL';
  E.lD = el('text', { x:1005, y:830, fill:C.dim, 'font-size':26, class:'mono', 'text-anchor':'middle', opacity:0 }, A2); E.lD.textContent = 'DECODE';
})();
