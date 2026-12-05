// 00-enigma: 타임라인 2 (b7~end) + 재생 제어
// b7 28.9 — 설정의 경우의 수: 세 창이 빠르게 돈다, 1.6×10²⁰, S 막대 67
L('b7', 28.9);
tl.to([E.decT, E.decK, E.decP, E.ok], { opacity:0, duration:0.3 }, 28.9)
  .to(E.glow, { opacity:0, duration:0.3 }, 28.9);
E.strip.forEach((s, i) => tl.to(s, { y:-50 * (26 * 2 + [7, 13, 21][i]), duration:3.0, ease:'power2.inOut' }, 29.0 + i * 0.15));
tl.to(E.num, { opacity:1, duration:0.4 }, 29.4)
  .fromTo(E.num, { scale:0.5 }, { scale:1, transformOrigin:'50% 50%', duration:0.6, ease:'back.out(1.7)' }, 29.4)
  .to(E.rot, { attr:{ stroke:C.S }, duration:0.4 }, 29.4);
gaugeTo(tl, E.G, 'S', 67, 30.2, 1.6);
tl.to(E.G.S.fill, { opacity:0.6, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 31.6);

// b8 33.3 — 1932 레예프스키: 메시지 키를 두 번 친다 → 반복 무늬
L('b8', 33.3);
railSpan(tl, E.R, 1932, 1945, 33.3, 0.8);
tl.to(E.pt, { opacity:0.15, duration:0.4 }, 33.6)
  .to(E.rot, { attr:{ stroke:C.line }, duration:0.4 }, 33.6)
  .to(E.num, { opacity:0.3, duration:0.4 }, 33.6)
  .to(E.hdr, { opacity:1, duration:0.4, stagger:0.06, ease:'power3.out' }, 33.8);
HDR.forEach((o, i) => { const t = 34.6 + i * 0.45; drawOn(tl, E.hdrP[i], t, 0.4);
  tl.to(E.hdrP[i], { opacity:0.2, duration:0.3 }, t + 0.45)
    .to(E.hdr[i], { opacity:0, duration:0.2 }, t + 0.35).to(E.hdr[i]._c, { opacity:1, duration:0.2 }, t + 0.35); });
E.arcs.forEach((a, i) => { drawOn(tl, a, 37.6 + i * 0.35, 0.5, 'power2.out'); });
tl.to([E.hdr[0]._c, E.hdr[3]._c], { scale:1.12, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:3 }, 38.6)
  .to(E.arcs, { attr:{ 'stroke-width':7 }, duration:0.3, yoyo:true, repeat:1 }, 39.2);

// b9 40.2 — 영국 봄브: 드럼이 돌며 그날의 설정을 찾는다
L('b9', 40.2);
tl.to([E.mach, ...E.win, ...E.strip, E.num, E.chipE, ...E.hdrP], { opacity:0.12, duration:0.5 }, 40.2)
  .to(E.bombe, { opacity:1, duration:0.5, ease:'power3.out' }, 40.3)
  .to(E.R.dot, { attr:{ r:18 }, duration:0.3, yoyo:true, repeat:3 }, 40.4);
E.drums.forEach((d, k) => tl.to(d.g.lastChild, { rotation:360 * (2 + (k % 3)) + k * 15, svgOrigin:`${d.cx} ${d.cy}`,
  duration:3.2, ease:'power1.inOut' }, 40.5 + (k % 8) * 0.03));
tl.to(E.drums.map(d => d.g.firstChild), { attr:{ stroke:C.MSG }, duration:0.3, stagger:0.02 }, 42.6);

// b10 43.6 — 구조와 실수로 깨졌다: S 막대 붕괴, 이브 상자가 평문으로
L('b10', 43.6);
gaugeGhost(tl, E.G, 'S', 67, 43.6);
tl.to(E.G.S.fill, { attr:{ fill:C.red }, duration:0.2 }, 43.7)
  .to(E.G.g, { x:6, duration:0.06, yoyo:true, repeat:5, ease:'none' }, 43.8);
gaugeTo(tl, E.G, 'S', 0, 44.3, 0.8);
tl.to(E.x, { opacity:1, duration:0.3 }, 44.6)
  .to(E.stC, { opacity:0, duration:0.2, stagger:0.04 }, 44.2)
  .to(E.stP, { opacity:1, duration:0.2, stagger:0.04 }, 44.3)
  .to(E.stash, { attr:{ stroke:C.red }, duration:0.3 }, 44.8)
  .to([...E.hdr.map(h => h._c), ...E.arcs], { opacity:0, duration:0.4 }, 44.6)
  .to(E.pt, { opacity:1, duration:0.5 }, 44.8)
  .to(E.avE, { scale:1.15, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3 }, 45.0);

// b11 47.0 — 매일 바뀌는 설정표를 몰래 배달
L('b11', 47.0);
tl.to(E.bombe, { opacity:0, duration:0.5 }, 47.0)
  .to([E.mach, ...E.win, ...E.strip], { opacity:0.5, duration:0.5 }, 47.1)
  .to(E.sheets, { opacity:1, duration:0.3, stagger:0.25 }, 47.3);
E.sheets.forEach((s, k) => tl.to(s, { x:1640 + k * 20, y:240 + k * 6, duration:1.4, ease:'power2.inOut' }, 47.5 + k * 0.5));
tl.to(E.sheets, { y:'-=8', duration:0.35, yoyo:true, repeat:3, stagger:0.12, ease:'sine.inOut' }, 49.4);

// b12 51.4 — 세 창이 모여 열쇠 하나로 → 빨강 ?
L('b12', 51.4);
tl.to([E.mach, ...E.strip], { opacity:0.3, duration:0.5 }, 51.4).to(E.tap, { opacity:0.3, duration:0.5 }, 51.4)
  .to(E.win, { x:(i) => 675 - (RX[i] + 70), y:280, opacity:0, duration:0.9, ease:'power2.in' }, 51.4)
  .to(E.key, { opacity:1, duration:0.5 }, 52.0)
  .fromTo(E.key, { scale:0.8 }, { scale:1.6, duration:0.7, ease:'back.out(1.7)' }, 52.0)
  .to(E.q, { opacity:1, duration:0.3 }, 52.4)
  .fromTo(E.q, { scale:0.4 }, { scale:1, transformOrigin:'50% 70%', duration:0.5, ease:'back.out(1.7)' }, 52.4)
  .to(E.key.firstChild, { attr:{ 'stroke-width':14 }, duration:0.45, yoyo:true, repeat:3, ease:'sine.inOut' }, 53.0);
L('end', 54.9);
tl.to(E.q, { scale:1.12, transformOrigin:'50% 70%', duration:0.4, yoyo:true, repeat:1, ease:'sine.inOut' }, 54.9)
  .to(E.sheets, { y:'-=6', duration:0.35, yoyo:true, repeat:1, ease:'sine.inOut' }, 55.0);

finish(tl, 56.4, [[0, 'radio'], [8.3, 'rotor'], [18.1, 'sameE'], [24.0, 'decrypt'], [28.9, 'space'],
  [33.3, 'crack'], [40.2, 'bombe'], [43.6, 'broken'], [47.0, 'keys'], [51.4, 'question']]);
