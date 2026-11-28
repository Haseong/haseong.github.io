// 13-delta: 타임라인 3 — 밀도 보강 요소 (P1·Δ 띠·3:1 격자·KV 막대). tl2 의 finish 보다 먼저 로드
const DH = [56, 70, 40, 64, 48, 30], BADK = [1, 3, 4];
const bar = (i, h, t, d = 0.5) => tl.to(E.dBars[i], { attr:{ y:676 - h, height:h }, duration:d }, t);
// b1 — 판과 띠가 깔림
tl.to([E.p1, E.strip, E.sBase], { opacity:1, duration:0.5 }, 0.1)
  .to(E.sL, { opacity:1, duration:0.4 }, 0.3)
  .to(E.traceL, { opacity:0.5, duration:0.4 }, 0.1)
  .to(E.trace, { opacity:0.3, duration:0.3, stagger:0.05 }, 0.15);
// b3 고침 → 흔적 선명 / b5 게이트 → 앞 3 흐려짐 / b7 띠 2 red
tl.to(E.trace, { opacity:0.7, duration:0.4, stagger:0.06 }, 13.8)
  .to(E.trace.slice(0, 3), { opacity:0.15, duration:0.5 }, 22.2).to(E.trace.slice(0, 3), { opacity:0.7, duration:0.4 }, 23.6)
  .to(E.trace[2], { attr:{ fill:C.red }, duration:0.3 }, 33.6)
  .to(E.trace, { opacity:0.3, duration:0.5 }, 36.8)
  .to(E.trace[2], { attr:{ fill:WC[2] }, duration:0.3 }, 36.8);
tl
DH.forEach((h, i) => bar(i, h * 0.5, 0.2 + i * 0.06, 0.4));
// b2 — Δ 크기 막대 (틀린 정도)
DH.forEach((h, i) => bar(i, h, 7.8 + i * 0.08));
// b3 — 틀린 띠(1·3·4) red → 고침과 함께 작아짐, 나머지도 작아짐
tl.to(BADK.map(i => E.dBars[i]), { attr:{ fill:C.red }, duration:0.3 }, 10.8);
BADK.forEach((i, j) => { bar(i, 10, 12.0 + j * 0.45, 0.3); tl.to(E.dBars[i], { attr:{ fill:WC[i] }, duration:0.3 }, 12.0 + j * 0.45); });
[0, 2, 5].forEach(i => bar(i, 12, 13.6, 0.6));
// b4 — 묶음: 앞 4개가 함께 반짝
tl.to(E.dBars.slice(0, 4), { opacity:1, attr:{ stroke:C.white, 'stroke-width':3 }, duration:0.2, yoyo:true, repeat:1 }, 17.6);
// b5 — 게이트: 앞 3 띠 흐려졌다 돌아옴
tl.to(E.dBars.slice(0, 3), { opacity:0.2, duration:0.5 }, 22.2).to(E.dBars.slice(0, 3), { opacity:0.85, duration:0.4 }, 23.6);
// b6 — KDA: 칸마다 다른 크기
[22, 46, 14, 38, 30, 52].forEach((h, i) => bar(i, h, 27.2 + i * 0.05));
[40, 18, 50, 26, 44, 16].forEach((h, i) => bar(i, h, 29.0 + i * 0.05));
// b7 — 정확히 꺼내기 실패: 띠 2 막대 red
tl.to(E.dBars[2], { attr:{ fill:C.red }, duration:0.3 }, 33.6);
// b8 — 판이 3:1 격자로, 띠는 흐려짐
tl.to(E.dBars, { opacity:0.15, duration:0.5 }, 36.8).to(E.sL, { opacity:0, duration:0.4 }, 36.8)
  .to(E.grid, { opacity:1, duration:0.25, stagger:0.03, ease:'power3.out' }, 36.8)
  .to(E.grid.filter((_, n) => n % 4 === 3).map(g => g.firstChild), { attr:{ stroke:C.white }, duration:0.15, yoyo:true, repeat:1, stagger:0.1 }, 41.2);
// b9 — KV 막대: 전체 vs 하이브리드(25%)
tl.to(E.dBars, { opacity:0, duration:0.3 }, 42.4).to(E.kvL, { opacity:1, duration:0.3 }, 42.7)
  .to(E.kvF, { attr:{ width:960 }, duration:0.8 }, 42.7)
  .to(E.kvH, { attr:{ width:240 }, duration:1.4 }, 42.9)
  .to(E.grid.filter((_, n) => n % 4 !== 3).map(g => g.firstChild), { attr:{ stroke:C.green }, duration:0.4 }, 43.0)
  .to(E.grid.filter((_, n) => n % 4 !== 3).map(g => g.firstChild), { attr:{ stroke:C.cyan }, duration:0.4 }, 45.6);
// b10 — 깊이: 격자 행이 자와 함께 red 흔들림
tl.to(E.grid.map(g => g.firstChild), { attr:{ stroke:C.red }, duration:0.3 }, 50.2)
  .to(E.grid, { x:'+=5', duration:0.05, yoyo:true, repeat:5 }, 50.5);
// handoff (53.1~54.6): 보강 요소 퇴장 → 14 시작 배치
tl.to([E.p1, E.strip, E.sBase, E.kvF, E.kvH, E.kvL, ...E.grid, ...E.trace, E.traceL], { opacity:0, duration:0.8 }, 53.3);
finish(tl, 54.6, [[0, 'check'], [5.4, 'delta'], [10.8, 'fix'], [15.7, 'chunk'], [20.6, 'gate'], [26.0, 'kda'], [31.4, 'limit'], [36.8, 'hybrid'], [42.7, 'kv'], [48.6, 'depth']]);
