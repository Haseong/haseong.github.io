// 09-shor: 타임라인 2 (b5~end) + 재생 제어
// b5 22.1 — AES-128 → 64, AES-256 → 128 (고스트 = 원래 길이)
L('b5', 22.1);
Q9.aes.forEach((o, k) => { const c = { v:o.v }, t = 22.4 + 0.9 * k;
  tl.to(o.gh, { opacity:0.8, duration:0.3 }, t)
    .to(o.f, { attr:{ width:BW * o.v / 512 }, duration:1.0 }, t + 0.2)
    .to(c, { v:o.v / 2, duration:1.0, onUpdate:() => { o.t.textContent = Math.round(c.v); } }, t + 0.2); });
tl.to(Q9.aes[0].f, { opacity:0.4, duration:0.4 }, 24.4)
  .to(Q9.aes[1].f, { opacity:1, duration:0.3, yoyo:true, repeat:5 }, 25.0)
  .to(Q9.aes[1].g, { scale:1.03, transformOrigin:'0% 50%', duration:0.3, yoyo:true, repeat:3 }, 26.0)
  .to(G9.S.fill, { opacity:0.6, duration:0.3, yoyo:true, repeat:3 }, 27.2);

// b6 29.5 — 필요한 큐비트 추정: 2019 20,000,000 → 2025 <1,000,000
L('b6', 29.5);
railSpan(tl, R9, 1994, 2025, 29.5, 1.0);
railTo(tl, R9, 2019, 29.5, 0.6);
tl.to([Q9.grv, ...Q9.aes.map(o => o.g)], { opacity:0, duration:0.4, ease:'power2.in' }, 29.5)
  .to(Q9.qn.map(o => o.g), { opacity:1, duration:0.4, stagger:0.2 }, 29.7);
const n1 = { v:0 }, n2 = { v:20000000 }, fmt = v => Math.round(v).toLocaleString('en-US');
tl.to(Q9.qn[0].f, { attr:{ width:BW }, duration:1.4, ease:'power2.out' }, 30.0)
  .to(n1, { v:20000000, duration:1.4, ease:'power2.out', onUpdate:() => { Q9.qn[0].t.textContent = fmt(n1.v); } }, 30.0)
  .set(Q9.qn[1].f, { attr:{ width:BW } }, 30.0).set(Q9.qn[1].f, { opacity:0 }, 30.0)
  .to(Q9.qb, { attr:{ 'fill-opacity':0.8 }, duration:0.3, yoyo:true, repeat:3, stagger:{ each:0.03, grid:[5, 5], from:'start' } }, 31.6);
railTo(tl, R9, 2025, 33.0, 0.8);
tl.to(Q9.qn[1].f, { opacity:0.75, duration:0.3 }, 33.0)
  .set(Q9.qn[1].t, { textContent:fmt(20000000) }, 33.0)
  .to(Q9.qn[1].f, { attr:{ width:BW * 0.05 }, duration:1.6, ease:'power3.inOut' }, 33.4)
  .to(n2, { v:1000000, duration:1.6, ease:'power3.inOut', onUpdate:() => { Q9.qn[1].t.textContent = fmt(n2.v); } }, 33.4)
  .set(Q9.qn[1].t, { textContent:'<1,000,000' }, 35.0)
  .to(Q9.qn[1].t, { scale:1.12, transformOrigin:'100% 50%', duration:0.3, yoyo:true, repeat:3 }, 35.1)
  .to(Q9.qcBox, { attr:{ 'stroke-width':8 }, duration:0.3, yoyo:true, repeat:3 }, 36.2);

// b7 38.9 — 이브는 기다릴 필요가 없다
L('b7', 38.9);
tl.to(Q9.qn.map(o => o.g), { opacity:0.3, duration:0.4 }, 38.9)
  .to(H8.B.E, { scale:1.15, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3 }, 39.0)
  .to(Q9.wait, { opacity:1, duration:0.3 }, 39.3);
pop(Q9.wait, 39.4, 1.3);
tl.to(H8.B.tap, { opacity:0.4, duration:0.3, yoyo:true, repeat:3 }, 40.0)
  .to(Q9.wait, { rotation:180, svgOrigin:'1660 318', duration:0.8 }, 40.8);

// b8 42.3 — 지금 모아 두었다가 양자컴퓨터가 생기는 날 연다 (HNDL)
L('b8', 42.3);
tl.to(Q9.copies[1], { opacity:0.4, duration:0.3 }, 42.4).fromTo(Q9.copies[1], { y:-60 }, { y:0, duration:0.5, ease:'power3.out' }, 42.4)
  .to(Q9.copies[0], { opacity:0.4, duration:0.3 }, 43.0).fromTo(Q9.copies[0], { y:-60 }, { y:0, duration:0.5, ease:'power3.out' }, 43.0)
  .to(H8.B.st, { scale:1.1, transformOrigin:'50% 50%', duration:0.2, yoyo:true, repeat:1, stagger:0.03 }, 43.6)
  .to(Q9.qn.map(o => o.g), { opacity:0, duration:0.4 }, 43.8)
  .to(Q9.qbeam, { opacity:0.8, duration:0.5 }, 44.2)
  .to(H8.B.stash, { attr:{ stroke:C.red }, duration:0.3 }, 44.8)
  .to(Q9.qb, { attr:{ 'fill-opacity':0.8 }, duration:0.3, yoyo:true, repeat:3, stagger:{ each:0.02, from:'center' } }, 45.0)
  .to(Q9.qbeam, { opacity:0, duration:0.4 }, 46.4)
  .to([...Q9.pk, ...Q9.pkL, Q9.shor, ...Q9.beam], { opacity:0, duration:0.5 }, 46.2)
  .to(Q9.wait, { rotation:360, svgOrigin:'1660 318', duration:0.8 }, 45.6);
L('end', 47.3);
tl.to(H8.B.stash, { attr:{ 'stroke-width':6 }, duration:0.35, yoyo:true, repeat:1 }, 47.3)
  .to(Q9.xP, { scale:1.12, transformOrigin:'50% 50%', duration:0.35, yoyo:true, repeat:1 }, 47.4);

finish(tl, 48.8, [[0, 'shor'], [6.4, 'allpk'], [11.3, 'pcollapse'], [15.7, 'grover'], [22.1, 'aeshalf'],
  [29.5, 'qubits'], [38.9, 'nowait'], [42.3, 'hndl']]);
