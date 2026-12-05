// 02-des: 타임라인 2 (b6~end) + 재생 제어
const showNet = (j0, j1, t, d) => {   // 노드 j0..j1-1 과 그 현들을 t 부터 d 초에 걸쳐 그린다
  const ns = E.nodes.filter(n => n._j >= j0 && n._j < j1), cs = E.chords.filter(c => c._j >= j0 && c._j < j1);
  tl.fromTo(ns, { opacity:0, scale:0.3 }, { opacity:1, scale:1, transformOrigin:'50% 50%', duration:0.3,
    stagger:d / Math.max(1, ns.length), ease:'back.out(1.7)' }, t);
  cs.forEach((c, i) => { drawOn(tl, c, t + (c._j - j0) * d / Math.max(1, ns.length), 0.35); });
  tl.to(cs, { opacity:j1 > 8 ? 0.3 : 0.6, duration:0.3 }, t + d + 0.3); };
const count = (t0, d, from, to, ease) => { const o = { v:from };
  tl.to(o, { v:to, duration:d, ease, onUpdate:() => { const n = Math.round(o.v);
    E.nVal.textContent = n.toLocaleString('en-US'); E.pVal.textContent = (n * (n - 1) / 2).toLocaleString('en-US'); } }, t0); };

// b6 27.0 — 사람이 늘면 열쇠가 폭발: DES 묶음 흐림, 열쇠망 2 → 8
L('b6', 27.0);
tl.to([E.des, ...E.pt, ...E.ctH, E.brk, E.b64, E.b64bg, E.big], { opacity:0.15, duration:0.5 }, 27.0)
  .to([E.keyS, E.kLink, E.k56, E.r16, E.ibm], { opacity:0, duration:0.4 }, 27.0)
  .to(E.R.span, { opacity:0, duration:0.4 }, 27.0)
  .to([E.nLab, E.nVal, E.pLab, E.pVal], { opacity:1, duration:0.4 }, 27.3);
showNet(0, 2, 27.4, 0.6);
tl.to(E.ab, { opacity:0.9, attr:{ 'stroke-width':4 }, duration:0.3 }, 28.2);
showNet(2, 8, 28.6, 2.4);
count(28.6, 2.6, 2, 8, 'none');
tl.to(E.pVal, { scale:1.15, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 31.4);

// b7 32.9 — 천 명이면 약 50만 개, 전부 미리 몰래
L('b7', 32.9);
showNet(8, 24, 33.0, 2.4);
count(33.0, 3.4, 8, 1000, 'expo.in');
tl.to(E.chords.filter(c => c._j < 8), { opacity:0.3, attr:{ 'stroke-width':1.5 }, duration:0.4 }, 33.0)
  .to(E.pVal, { scale:1.25, transformOrigin:'50% 50%', duration:0.35, yoyo:true, repeat:1 }, 36.5)
  .to(E.chordG, { opacity:0.55, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 36.6);
E.bk.forEach((g, k) => tl.to(g, { opacity:1, duration:0.2 }, 34.0 + k * 0.9)
  .to(g, { x:1720, y:250 + k * 22, duration:1.2 }, 34.1 + k * 0.9));
tl.to(E.B.E, { scale:1.12, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3 }, 36.4);

// b8 39.3 — 만난 적 없는 사람과는? 앨리스–밥 현 빨강 점선, 가운데 ?
L('b8', 39.3);
tl.to(E.ab, { opacity:0.9, attr:{ stroke:C.red, 'stroke-width':4, 'stroke-dasharray':'0.03 0.02' }, duration:0.4 }, 39.3)
  .to(E.qbg, { opacity:1, duration:0.3 }, 39.5)
  .to(E.q, { opacity:1, duration:0.3 }, 39.6)
  .fromTo(E.q, { scale:0.4 }, { scale:1, transformOrigin:'50% 70%', duration:0.5, ease:'back.out(1.7)' }, 39.6)
  .to([E.nodes[0], E.nodes[1]], { attr:{ r:22 }, duration:0.35, yoyo:true, repeat:5, ease:'sine.inOut' }, 40.2)
  .to(E.bk, { opacity:0.4, duration:0.4 }, 40.2);
L('end', 42.8);
tl.to(E.q, { scale:1.12, transformOrigin:'50% 70%', duration:0.4, yoyo:true, repeat:1, ease:'sine.inOut' }, 42.8);

finish(tl, 44.3, [[0, 'computers'], [6.9, 'standard'], [12.3, 'rounds'], [16.7, 'keyspace'], [21.6, 'warning'],
  [27.0, 'keyExplosion'], [32.9, 'halfMillion'], [39.3, 'howToShare']]);
