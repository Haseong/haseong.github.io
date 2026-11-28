// 00-rnn: 타임라인 (design/00-rnn.md 표의 라벨·시작초와 같게). paused + seek(t)
const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } });
const T = (lbl, t) => tl.addLabel(lbl, t);
const strength = []; // 띠 칸 세기(0~1)
const decay = (i, k) => E.bars.map((b, j) => j <= i ? Math.pow(k, i - j) : 0);

// 한 스텝: 칩 i의 글리프가 셀 i로 떨어지고, 메모가 셀 i 아래로, 앞 칸 세기가 줄어든다
function step(i, t, d = 1.2, k = 0.62, red = false) {
  const s = decay(i, k);
  tl.set(E.cursor, { x: CX(i), opacity: 1 }, t)
    .fromTo(E.drops[i], { y: 196, opacity: 0 }, { y: 420, opacity: 1, duration: d * 0.4, ease: 'power2.in' }, t)
    .to(E.drops[i], { opacity: 0, duration: 0.15 }, t + d * 0.4)
    .to(E.cells[i]._r, { attr: { stroke: C.white }, duration: 0.15, yoyo: true, repeat: 1 }, t + d * 0.38)
    .to(E.cells[i], { scale: 1.06, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1 }, t + d * 0.38)
    .to(E.memo, { x: CX(i) + 10, duration: d * 0.45 }, t + d * 0.5)
    .to(E.core0, { attr: { fill: C.cyan }, duration: 0.01 }, t)
    .to(E.bands[i], { opacity: 1, duration: 0.3 }, t + d * 0.5)
    .to(E.core0, { attr: { fill: C.white }, duration: 0.15, yoyo: true, repeat: 1 }, t + d * 0.4)
    .to(E.tcells[i], { opacity: 1, attr: { fill: red ? C.red : C.fg }, duration: 0.25 }, t + d * 0.5);
  if (i > 0) tl.to(E.ghosts[i - 1], { opacity: 0.8, duration: 0.3 }, t + d * 0.5);
  E.ghosts.forEach((g, j) => { if (j < i - 1) tl.to(g, { opacity: 0.8 * Math.pow(k, i - 1 - j), duration: 0.5 }, t + d * 0.5); });
  E.bars.forEach((b, j) => { if (j <= i) {
    tl.to(b, { scaleY: s[j], duration: 0.5 }, t + d * 0.5);
    if (j < i) tl.to(E.bands[j], { opacity: 0.2 + 0.8 * s[j], duration: 0.5 }, t + d * 0.5);
  } });
}

// b1 0.0 — 모든 주 그림 0.6초 안에 등장 (셀은 흐림 0.35)
T('b1', 0);
gsap.set(E.lane, { opacity: 0 });
tl.from([...E.chips], { y: '+=24', opacity: 0, duration: 0.5, stagger: 0.04, ease: 'power3.out' }, 0)
  .fromTo(E.cells, { opacity: 0 }, { opacity: 0.35, duration: 0.45, stagger: 0.02, ease: 'power3.out' }, 0.05)
  .from(E.arrows, { opacity: 0, duration: 0.45, stagger: 0.02, ease: 'power3.out' }, 0.05)
  .from([...E.slots.map(o => o.g), E.gpu, ...E.cores], { opacity: 0, duration: 0.5, stagger: 0.004, ease: 'power3.out' }, 0.1)
  .to(E.ydot, { attr: { r: 18 }, duration: 0.4, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 0.6)
  .to(E.chips, { y: 106, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.18, ease: 'sine.inOut' }, 3.0);
tl.to(E.hand, { rotation: 360 * 7, svgOrigin: '1358 606', duration: 45, ease: 'none' }, 0);

// b2 4.4 — RNN 셀 선명, 커서 등장
T('b2', 4.4);
tl.to(E.cells, { opacity: 1, duration: 0.6 }, 4.4)
  .to(E.arrows, { attr: { stroke: C.fg }, duration: 0.6 }, 4.4)
  .to(E.lbl, { attr: { fill: C.fg }, duration: 0.6 }, 4.4)
  .to(E.cursor, { opacity: 1, duration: 0.3 }, 5.0)
  .to(E.core0, { attr: { fill: C.cyan }, duration: 0.4 }, 5.0)
  .to(E.cursor, { opacity: 0.25, duration: 0.45, yoyo: true, repeat: 7, ease: 'sine.inOut' }, 5.3)
  .to(E.memo, { opacity: 1, duration: 0.5, ease: 'power3.out' }, 5.8)
  .from(E.memo, { y: 580, duration: 0.6, ease: 'back.out(1.7)' }, 5.8)
  .to(E.cells[0], { scale: 1.08, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 3 }, 7.4);

// b3 9.3 / b4 14.7 — 스텝 1~4
T('b3', 9.3); step(0, 9.3); step(1, 10.5);
tl.to(E.chips.slice(2).map(c => c.querySelector('rect')), { attr: { 'stroke-dasharray': '10 8', stroke: C.dim },
  duration: 0.3 }, 12.0)
  .to(E.chips.slice(2), { opacity: 0.55, duration: 0.5, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 12.0);
T('b4', 14.7); step(2, 14.7); step(3, 15.9);
tl.to(E.chips.slice(4), { opacity: 0.5, duration: 0.5, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 17.2);

// b5 19.6 — 나머지 63코어 경고, 시간 막대 빨강
T('b5', 19.6);
tl.to(E.cores.slice(1), { attr: { stroke: C.red }, duration: 0.3, stagger: { each: 0.006, from: 'start' } }, 19.6)
  .to(E.cores.slice(1), { attr: { stroke: C.mute }, duration: 0.5 }, 21.0)
  .to(E.tcells.slice(0, 4), { attr: { fill: C.red }, duration: 0.4 }, 19.8)
  .to(E.coreTxt, { attr: { fill: C.red }, scale: 1.15, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, 19.9);
T('b5a', 20.4); step(4, 20.4, 1.2, 0.62, true); step(5, 21.6, 1.2, 0.62, true);
tl.to(E.chips.slice(2).map(c => c.querySelector('rect')), { attr: { 'stroke-dasharray': '0', stroke: C.line },
  duration: 0.3 }, 22.8).set(E.chips.slice(2), { opacity: 1 }, 22.8);
