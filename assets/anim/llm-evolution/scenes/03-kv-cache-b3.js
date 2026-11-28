// 03-kv-cache: 밀도 보강 — 오른쪽 '스텝×토큰' 계산 격자 · 왼쪽 스텝별 계산량 사다리 · b7~b9 기둥 고스트·사용자별 토큰 띠·128K 눈금
(() => {
  const A0 = $('L-a0');
  // 오른쪽 격자: 스텝 r(행)마다 토큰 0..r 계산 (재계산=빨강) → 캐시 후 대각선만(초록)
  E.sg = el('g', { opacity:0 }, A0); E.sgC = []; E.sgD = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c <= r; c++) {
    const q = el('rect', { x:950 + c * 54, y:236 + r * 48, width:46, height:40, rx:6,
      fill:c === r ? C.green : C.red, opacity:c === r ? 0.85 : 0.55 }, E.sg);
    (c === r ? E.sgD : E.sgC).push(q); }
  for (let r = 0; r < 6; r++) el("text", { x:936, y:264 + r * 48, fill:C.dim, "font-size":20, class:"mono", "text-anchor":"end" }, E.sg).textContent = "t" + (r + 1);
  // 왼쪽 사다리: 스텝별 계산량 1..6
  E.lad = [];
  for (let r = 0; r < 6; r++) E.lad.push(el('rect', { x:80, y:516 + r * 38, width:50 * (r + 1), height:30, rx:5,
    fill:C.red, opacity:0 }, A0));
  // b7~: 기둥 고스트 4 · 사용자별 토큰 띠 4 · 128K 눈금
  E.gcol = []; E.strip = [];
  for (let u = 0; u < 4; u++) {
    E.gcol.push(el('rect', { x:200 + 300 * u, y:250, width:120, height:600, rx:12, fill:'none', stroke:C.vio,
      'stroke-width':2, 'stroke-dasharray':'10 8', opacity:0 }, A0));
    const s = el('g', { opacity:0 }, A0); E.strip.push(s);
    for (let k = 0; k < 12; k++) el('rect', { x:96 + 300 * u, y:254 + k * 50, width:84, height:40, rx:8,
      fill:C.card2, stroke:WC[(k + u) % 6], 'stroke-width':2 }, s); }
  E.ruler = el('g', { opacity:0 }, A0);
  el('line', { x1:96, y1:900, x2:1230, y2:900, stroke:C.mute, 'stroke-width':3 }, E.ruler);
  for (let k = 0; k <= 32; k++) el('line', { x1:96 + k * 35.4, y1:888, x2:96 + k * 35.4, y2:912,
    stroke:C.mute, 'stroke-width':k % 8 ? 2 : 4 }, E.ruler);
})();
(() => {
  // b1: 격자·사다리 등장 (재계산 상태)
  tl.to(E.sg, { opacity:1, duration:0.4, ease:'power3.out' }, 0.2)
    .from(E.sg.children, { opacity:0, duration:0.3, stagger:0.015 }, 0.2)
    .to(E.lad, { opacity:0.7, duration:0.3, stagger:0.05 }, 0.3)
  // b3: 캐시 → 대각선만 남고 사다리는 1칸 초록
    .to(E.sgC, { opacity:0.12, duration:0.5, stagger:0.02 }, 10.0)
    .to(E.sgD, { scale:1.1, transformOrigin:'50% 50%', duration:0.2, yoyo:true, repeat:1, stagger:0.06 }, 10.6)
    .to(E.lad, { attr:{ width:50, fill:C.green }, duration:0.8 }, 10.5)
  // b5: 사다리 퇴장(덱 자리), 격자 흐림 / b6: 격자 퇴장(모델칩 자리)
    .to(E.lad, { opacity:0, duration:0.3 }, 19.1)
    .to(E.sg, { opacity:0.35, duration:0.4 }, 19.1)
    .to(E.sg, { opacity:0, duration:0.4 }, 23.7)
  // b7: 기둥 고스트 + 토큰 띠(흐림) + 눈금
    .to(E.gcol, { opacity:0.35, duration:0.4, stagger:0.06 }, 30.1)
    .to(E.strip, { opacity:0.2, duration:0.4, stagger:0.06 }, 30.2)
    .to(E.strip[0], { opacity:0.8, duration:0.4 }, 30.5)
    .to(E.ruler, { opacity:0.8, duration:0.4 }, 30.4);
  // b8: 사용자 u 의 띠 밝히기
  for (let u = 1; u < 4; u++) tl.to(E.strip[u], { opacity:0.8, duration:0.4 }, 35.5 + 0.35 * u);
  tl.to(E.gcol, { opacity:0, duration:0.4 }, 38.0)
  // 끝: 04 시작 배치로 복귀(띠·눈금 퇴장)
    .to([...E.strip, E.ruler], { opacity:0, duration:0.6 }, 44.8);
})();
