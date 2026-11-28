// 00-rnn: 타임라인 후반 b6~end + 재생 제어
// b6 24.5 — 첫 단어가 거의 지워짐 (세기 9%), 추적선 + ✕
T('b6', 24.5);
tl.to(E.bars[0], { scaleY: 0.09, attr: { fill: C.red }, duration: 1.5 }, 24.5)
  .to(E.bands[0], { opacity: 0.05, duration: 1.5 }, 24.5)
  .to(E.chips[0], { opacity: 0.3, duration: 1.5 }, 24.5)
  .to(E.slots[0].u, { opacity: 0.08, duration: 1.5 }, 24.5)
  .to(E.trace, { opacity: 0.8, duration: 0.5 }, 24.7)
  .to(E.xmark, { opacity: 1, duration: 0.3 }, 26.2)
  .to(E.xmark, { x: '+=6', duration: 0.05, yoyo: true, repeat: 5, ease: 'none' }, 26.5)
  .to(E.slots[0].g.querySelector('rect'), { attr: { stroke: C.red }, duration: 0.4 }, 26.2)
  .to(E.bars.slice(1, 5), { scaleY: (i) => [0.14, 0.23, 0.38, 0.62][i], duration: 0.8, stagger: 0.12 }, 27.0)
  .to(E.cursor, { opacity: 0.25, duration: 0.45, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 27.5);

// b7 29.9 — LSTM: 셀 안 문 3개, 위로 지나는 차선, 라벨 교체
T('b7', 29.9);
tl.to(E.gates, { opacity: 1, duration: 0.5, stagger: 0.05 }, 29.9)
  .fromTo(E.lane, { opacity: 0, attr: { x2: CX(0) } }, { opacity: 0.6, attr: { x2: CX(5) + 140 }, duration: 0.8 }, 29.9)
  .to(E.lbl, { opacity: 0, duration: 0.4 }, 30.1).to(E.lbl2, { opacity: 1, duration: 0.4 }, 30.3)
  .to(E.trace, { opacity: 0, duration: 0.4 }, 30.1)
  .to(E.tcells, { opacity: 0.15, duration: 0.3 }, 30.5)
  .set(E.bands, { opacity: 0 }, 30.8).to(E.ghosts, { opacity: 0, duration: 0.3 }, 30.5).set(E.bars, { scaleY: 0 }, 30.8)
  .set(E.bars[0], { attr: { fill: E.WC[0] } }, 30.8)
  .to([E.chips[0], E.slots[0].u], { opacity: 1, duration: 0.3 }, 30.8)
  .to(E.slots[0].u, { opacity: 0.55, duration: 0.3 }, 31.1);
// 두 번째 훑기: 0.4초/칸, 감쇠 0.82 → 첫 칸 37%
[0, 1, 2, 3, 4, 5].forEach(i => step(i, 30.9 + i * 0.4, 0.4, 0.82, true));
tl.to(E.bars[0], { attr: { fill: C.red }, duration: 0.4 }, 33.3)
  .to(E.xmark, { opacity: 0.45, duration: 0.4 }, 33.3)
  .to(E.cursor, { opacity: 0.25, duration: 0.4, yoyo: true, repeat: 1 }, 33.5);

// b8 34.8 — 한꺼번에 볼 수는 없을까? 칩이 떠오르고 모든 쌍을 잇는 호
T('b8', 34.8);
tl.to(E.chips, { y: 100, opacity: 1, duration: 0.8, ease: 'power3.out' }, 34.8)
  .to(E.chips.map(c => c.querySelector('rect')), { attr: { stroke: C.cyan }, duration: 0.5 }, 34.8)
  .to(E.cursor, { opacity: 0, duration: 0.3 }, 34.8)
  .to(E.arcs, { opacity: 0.55, duration: 0.4, stagger: 0.05 }, 35.4)
  .to(E.arcs, { attr: { 'stroke-dashoffset': -64 }, duration: 3.6, ease: 'none' }, 35.4)
  .to(E.ghost, { opacity: 1, duration: 0.5 }, 35.6)
  .to(E.qmark, { opacity: 1, duration: 0.4 }, 35.8)
  .from(E.qmark, { scale: 0.4, transformOrigin: '50% 80%', duration: 0.6, ease: 'back.out(1.7)' }, 35.8)
  .to(E.cores, { attr: { stroke: C.cyan }, duration: 0.3, yoyo: true, repeat: 1, stagger: { each: 0.008, grid: [8, 8], from: 'center' } }, 36.2)
  .to(E.qmark, { scale: 1.12, transformOrigin: '50% 80%', duration: 0.4, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 37.0);

// b9 39.2 — 2017. 셀·띠 가라앉고, 칩이 반원으로 퍼져 서로 연결 (handoff out)
T('b9', 39.2);
tl.to(E.ydot, { attr: { cx: E.yx(2017) }, duration: 0.8 }, 39.2)
  .to(['#L-cells', '#L-strip'], { y: 60, opacity: 0.15, duration: 1.6 }, 39.6)
  .to(E.arcs, { opacity: 0, duration: 0.5 }, 40.2)
  .to([E.ghost, E.qmark], { opacity: 0.25, duration: 0.8 }, 40.2);
E.chips.forEach((c, i) => tl.to(c, { x: E.HP[i][0], y: E.HP[i][1], duration: 1.8 }, 40.4 + i * 0.03));
tl.to(E.net, { opacity: 0.5, duration: 0.6, stagger: 0.03 }, 41.6)
  .to(E.chips.map(c => c.querySelector('rect')), { attr: { stroke: (i) => E.WC[i] }, duration: 0.3 }, 42.2);
T('end', 44.2);
tl.to(E.net, { opacity: 0.8, duration: 0.4, yoyo: true, repeat: 1 }, 44.2);
tl.set({}, {}, 45.0);

// 재생 제어: ?t=초 → 그 시점 정지, ?play=0 → 정지, 기본 자동 재생
// 시간 막대 카운터: 채워진 칸 수에서 계산 (뒤로 seek 해도 정확)
const syncCount = () => { E.tcount.textContent = '×' + E.tcells.filter(c => +gsap.getProperty(c, 'opacity') > 0.5).length; };
tl.eventCallback('onUpdate', syncCount);
window.tl = tl;
window.seek = t => { tl.pause(); tl.seek(t, false); syncCount(); };
window.DURATION = 45.0;
window.DUR = 45.0;
window.CUES = [[0, 'rnn'], [11.5, 'slow'], [20.4, 'fade'], [26.8, 'lstm'], [36.8, 'stuck'], [41.6, 'attn']];
const q = new URLSearchParams(location.search);
if (q.has('t')) window.seek(parseFloat(q.get('t')));
else if (q.get('play') !== '0') tl.play(0);
