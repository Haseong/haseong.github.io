// 02-autoregressive: 밀도 보강 — 왼쪽 패스 기록(미니 스택 6) · 오른쪽 다음 토큰 확률 막대 · 아래 KV 자리 고스트
(() => {
  const A0 = $('L-a0');
  // 아래: KV 자리 고스트 (b8 보라 틀과 같은 자리, 점선)
  E.kvGhost = el('rect', { x:150, y:770, width:1100, height:110, rx:14, fill:'none', stroke:C.mute,
    'stroke-width':3, 'stroke-dasharray':'10 8', opacity:0 }, A0);
  // 왼쪽: 패스 기록 — 토큰 하나마다 스택 한 번
  E.passes = [];
  for (let i = 0; i < 6; i++) { const g = el('g', { opacity:0 }, A0);
    gsap.set(g, { x:90 + (i % 2) * 130, y:450 + Math.floor(i / 2) * 100 });
    el('rect', { x:0, y:0, width:110, height:84, rx:12, fill:C.card, stroke:WC[i], 'stroke-width':2 }, g);
    for (let k = 0; k < 4; k++) el('rect', { x:12, y:10 + k * 17, width:86, height:12, rx:3,
      fill:k % 2 ? C.steel : C.cyan, opacity:0.55 }, g);
    E.passes.push(g); }
  // 오른쪽: 다음 토큰 확률 막대 6개
  E.prob = [];
  const base = [0.35, 0.55, 0.25, 0.45, 0.3, 0.5];
  for (let i = 0; i < 6; i++) { const r = el('rect', { x:950, y:250 + i * 46, width:160 * base[i], height:32, rx:6,
    fill:WC[i], opacity:0 }, A0); r._w = 160 * base[i]; E.prob.push(r); }
  E.probAx = el('line', { x1:946, y1:240, x2:946, y2:530, stroke:C.line, 'stroke-width':3, opacity:0 }, A0);
})();
// 타임라인 추가
(() => {
  const P = E.prob, on = (i, t) => {
    tl.to(P, { attr:{ width:(k, r) => r._w * 0.6 }, opacity:0.3, duration:0.3 }, t + 0.3)
      .to(P[i], { attr:{ width:160 }, opacity:1, duration:0.4, ease:'power3.out' }, t + 0.5)
      .to(P[i], { opacity:0.45, duration:0.4 }, t + 1.6)
      .to(E.passes[i], { opacity:0.9, duration:0.3 }, t + 0.3)
      .to(E.passes[i], { opacity:0.5, duration:0.4 }, t + 1.4); };
  tl.to(E.kvGhost, { opacity:0.3, duration:0.5 }, 0.1)
    .to(E.tagD, { attr:{ x:850 }, duration:0.8 }, 5.25)
    .to(E.passes.slice(0, 2), { opacity:0.5, duration:0.4 }, 5.2)
    .to(E.passes.slice(2), { opacity:0.18, duration:0.4 }, 5.2)
    .to(P, { opacity:0.3, duration:0.4, stagger:0.04 }, 5.3).to(E.probAx, { opacity:1, duration:0.4 }, 5.3)
    .to(E.loop, { opacity:0.2, duration:0.4 }, 5.4);
  on(2, 9.8); on(3, 14.7); on(4, 25.1); on(5, 27.5);
  tl.to(E.passes.slice(0, 4), { opacity:0.9, duration:0.2, yoyo:true, repeat:1, stagger:0.06 }, 24.5)
    .to(E.passes, { opacity:0.25, duration:0.4 }, 35.3)
    .to(E.kvGhost, { opacity:0, duration:0.4 }, 35.6)
    .to([...E.passes, ...P, E.probAx, E.loop], { opacity:0, duration:0.6 }, 39.3);
})();
