// 03-kv-cache: 타임라인 b5~end + finish
// b5 19.1 — 층마다(×80), 헤드마다(×8), 토큰마다
T('b5', 19.1);
tl.to([E.qv, ...E.rd, E.cur2], { opacity:0, duration:0.3 }, 19.1)
  .to(E.chips, { opacity:0.4, duration:0.4 }, 19.1)
  .to([E.dec, E.mG], { opacity:0, duration:0.4 }, 19.1)
  .to(E.pins, { opacity:0, duration:0.3 }, 19.1)
  .to(E.decks, { opacity:i => 0.75 - i * 0.08, duration:0.4, stagger:0.07, ease:'power3.out' }, 19.2)
  .from(E.decks, { y:i => 40 * (i + 1), x:i => 14 * (i + 1), duration:0.6, stagger:0.07, ease:'power3.out' }, 19.2)
  .to(E.lyrL, { opacity:1, duration:0.3 }, 19.9)
  .to(E.kv[0], { opacity:0, duration:0.2 }, 21.2).to(E.hd, { opacity:1, duration:0.2 }, 21.2)
  .from(E.hd.children, { x:(i) => -5 * (i >> 1), duration:0.5, ease:'back.out(1.7)' }, 21.2)
  .to(E.hdL, { opacity:1, duration:0.3 }, 21.5)
  .to(E.kv.slice(1), { scale:1.1, transformOrigin:'50% 50%', duration:0.2, yoyo:true, repeat:1, stagger:0.1 }, 22.3)
  .to(E.decks, { attr:{ 'stroke-width':3.5 }, duration:0.3, yoyo:true, repeat:1, stagger:0.05 }, 22.8);
// b6 24.0 — 320 KiB/토큰 [출처4]
T('b6', 24.0);
tl.to(E.model, { opacity:1, duration:0.4, ease:'power3.out' }, 24.0)
  .to(E.workG, { opacity:0.5, duration:0.4 }, 24.0)
  .to([E.kvf, ...E.decks], { attr:{ stroke:C.white }, duration:0.25, yoyo:true, repeat:1, stagger:0.04 }, 24.4)
  .to(E.per, { opacity:1, duration:0.3 }, 25.0)
  .from(E.per, { scale:0.4, transformOrigin:'0% 50%', duration:0.5, ease:'back.out(1.7)' }, 25.0)
  .to(E.hd, { opacity:0.4, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 26.0)
  .to(E.per, { scale:1.08, transformOrigin:'0% 50%', duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 26.6);
// b7 29.9 — 128K 토큰 → 40 GiB [출처4]: 덱이 기둥으로 변형
T('b7', 29.9);
tl.to([...E.chips, E.lyrL, E.hdL, E.kvL], { opacity:0, duration:0.4, ease:'power2.in' }, 29.9)
  .to([...E.kv, E.hd, ...E.decks, E.kvf], { x:'+=0', opacity:0, duration:0.5, ease:'power2.in' }, 30.1)
  .to(E.workG, { opacity:0, duration:0.4 }, 30.1)
  .to(E.model, { x:1380, y:160, duration:0.8 }, 30.3).to(E.per, { attr:{ x:1380, y:270 }, duration:0.8 }, 30.3)
  .to(E.perU, { opacity:0, duration:0.1 }, 30.1)
  .to(E.cols[0], { opacity:1, duration:0.5 }, 30.3)
  .from(E.cols[0], { scaleY:0.15, transformOrigin:'50% 100%', duration:1.2, ease:'power2.out' }, 30.3)
  .to(E.nL, { opacity:1, duration:0.3 }, 30.6)
  .to(E.sz, { opacity:1, duration:0.3 }, 30.9)
  .to(E.szV, { v:40, duration:1.4, ease:'power1.out', onUpdate:E.setSz }, 30.9)
  .to(E.sz, { scale:1.12, transformOrigin:'0% 50%', duration:0.3, yoyo:true, repeat:1, ease:'back.out(1.7)' }, 32.4)
  .to(E.colCur, { opacity:1, duration:0.3, yoyo:true, repeat:5, ease:'sine.inOut' }, 33.0);
// b8 35.3 — 사람 수만큼
T('b8', 35.3);
tl.to(E.users[0], { opacity:1, duration:0.4, ease:'power3.out' }, 35.3);
for (let u = 1; u < 4; u++) tl.to(E.users[u], { opacity:1, duration:0.4, ease:'power3.out' }, 35.5 + 0.35 * u)
  .to(E.cols[u], { opacity:1, duration:0.4 }, 35.5 + 0.35 * u)
  .from(E.cols[u], { x:200, duration:0.8 }, 35.5 + 0.35 * u);
tl.to(E.cols.map(g => g._bd), { attr:{ 'stroke-width':5 }, duration:0.3, yoyo:true, repeat:3, stagger:0.1 }, 37.6);
// b9 40.2 — 메모리 게이지 첫 등장 0 → 0.55
T('b9', 40.2);
tl.to(E.M.g, { opacity:1, duration:0.5, ease:'power3.out' }, 40.2)
  .from(E.M.g, { y:30, duration:0.6, ease:'power3.out' }, 40.2)
  .to(E.M.hbm, { scale:1.08, transformOrigin:'1410px 820px', duration:0.3, yoyo:true, repeat:1 }, 40.6);
meterTo(tl, E.M, 0.55, 40.8, 1.8);
tl.to(E.cols.map(g => g._bd), { attr:{ stroke:C.white }, duration:0.3, yoyo:true, repeat:1, stagger:0.1 }, 40.8)
  .to(E.colCur, { opacity:1, duration:0.4, yoyo:true, repeat:5, ease:'sine.inOut' }, 42.8);
T('end', 44.7);
finish(tl, 46.2, [[0, 'fixed'], [8.8, 'cache'], [19.1, 'layers'], [24.0, 'per-token'], [29.9, '40gib'], [40.2, 'meter']],
  () => { E.setSz(); E.M.setTxt(parseFloat(E.M.fill.getAttribute('width')) / E.M.W); });
