// 08-tls13: 타임라인 2 (b6~end) + 재생 제어
// b6 25.0 — 본문은 AES 로: 양쪽 자물쇠 + 통로
L('b6', 25.0);
tl.to(H8.chip[4], { opacity:1, duration:0.3 }, 25.0)
  .to(H8.locks, { opacity:1, duration:0.4, stagger:0.15 }, 25.2)
  .to(H8.tun, { attr:{ width:750 }, duration:1.0, ease:'power2.out' }, 25.6)
  .to(H8.tunL, { attr:{ x2:1050 }, duration:1.0, ease:'power2.out' }, 25.6)
  .to(H8.tun, { opacity:0.28, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 26.7);
pop(H8.locks, 26.6, 1.15);

// b7 28.9 — 2018 TLS 1.3: 한 번의 왕복 (TLS 1.2 추가 왕복 고스트가 접힌다)
L('b7', 28.9);
tl.to(H8.R.dot, { attr:{ r:18 }, duration:0.3, yoyo:true, repeat:3 }, 28.9)
  .to(H8.ghost, { opacity:0.8, duration:0.4, stagger:0.15 }, 29.0)
  .to(H8.rt, { opacity:1, duration:0.3 }, 29.2)
  .to(H8.ghost[0], { attr:{ d:`M304 ${H8.LY[0]}H1040` }, opacity:0, duration:1.0 }, 30.6)
  .to(H8.ghost[1], { attr:{ d:`M1046 ${H8.LY[1]}H310` }, opacity:0, duration:1.0 }, 30.7)
  .to(H8.rt, { opacity:0, duration:0.4 }, 30.9)
  .to(H8.tls, { opacity:1, duration:0.4 }, 31.2).to(H8.rtt, { opacity:1, duration:0.4 }, 31.6)
  .to([H8.arr[0], H8.arr[1]], { attr:{ 'stroke-width':9 }, duration:0.25, yoyo:true, repeat:3 }, 31.7);
pop(H8.rtt, 32.0, 1.2, 3);

// b8 34.3 — 앨리스의 MEET AT NINE 이 이 길로 밥에게
L('b8', 34.3);
tl.to(H8.pt, { opacity:1, duration:0.3 }, 34.3)
  .to(H8.pt, { y:H8.LY[4] - 42, x:(i, e) => 330 + 6 * i, scale:0.4, duration:0.9, stagger:0.03, ease:'power2.in' }, 34.5)
  .to(H8.pt, { opacity:0, duration:0.2 }, 35.5)
  .to(H8.pM, { opacity:1, duration:0.2 }, 35.4)
  .to(H8.pM, { x:530, duration:0.8 }, 35.6)
  .to(H8.pM, { opacity:0, duration:0.2 }, 36.3)
  .to(H8.chip[4], { scale:1.08, transformOrigin:'50% 50%', duration:0.2, yoyo:true, repeat:1 }, 36.3)
  .to(H8.pC, { opacity:1, duration:0.2 }, 36.6)
  .to(H8.pC, { x:900, duration:0.9 }, 36.7)
  .to(H8.pC, { opacity:0, duration:0.2 }, 37.5)
  .to(H8.rx, { opacity:1, duration:0.3 }, 37.6)
  .to(H8.bLock, { opacity:1, duration:0.3 }, 34.5)
  .to(H8.bp[0], { opacity:1, duration:0.2 }, 35.0).to(H8.bp[0], { x:1650, duration:1.4 }, 35.2)
  .to(H8.bp[1], { opacity:1, duration:0.2 }, 35.6).to(H8.bp[1], { x:1525, y:360, scale:0.6, duration:0.9 }, 35.8)
  .to(H8.bp[1], { opacity:0, duration:0.2 }, 36.7).to(H8.bp[0], { opacity:0, duration:0.3 }, 36.7)
  .to(H8.B.st, { scale:1.1, transformOrigin:'50% 50%', duration:0.2, yoyo:true, repeat:1, stagger:0.03 }, 36.8)
  .to(H8.bOk, { opacity:1, duration:0.3 }, 37.6);
pop(H8.bOk, 37.6, 1.3);
pop(H8.rx, 37.9, 1.12, 1);

// b9 39.2 — 공개키 부품은 두 문제에 기댄다: 인수분해, 이산로그
L('b9', 39.2);
tl.to([H8.bOk, H8.bLock], { opacity:0, duration:0.4 }, 39.2)
  .to([H8.chip[0], H8.chip[1], H8.chip[2]], { opacity:1, duration:0.3 }, 39.2)
  .to([H8.chip[0], H8.chip[1], H8.chip[2]].map(c => c.firstChild), { attr:{ 'stroke-width':7 }, duration:0.25, yoyo:true, repeat:3 }, 39.3)
  .to([H8.chip[3], H8.chip[4], ...H8.locks, ...H8.fp, ...H8.ok4, H8.tun, ...H8.tunL, H8.rx, ...H8.arr.slice(3), H8.back],
    { opacity:0.25, duration:0.5 }, 39.6)
  .to(H8.bar, { opacity:0.5, duration:0.5 }, 39.6)
  .set(H8.pt, { x:(i) => MX(i), y:100, scale:1 }, 39.6).to(H8.pt, { opacity:0.35, duration:0.5, stagger:0.03 }, 39.8)
  .to(H8.dia, { scale:0.55, svgOrigin:'80 210', duration:1.0 }, 40.0)
  .to(H8.cards[0], { opacity:1, duration:0.5, ease:'power3.out' }, 41.0)
  .fromTo(H8.cards[0], { y:20 }, { y:0, duration:0.5, ease:'power3.out' }, 41.0)
  .to(H8.pl[0], { opacity:0.8, duration:0.4 }, 41.4)
  .to(H8.cards[1], { opacity:1, duration:0.5, ease:'power3.out' }, 43.0)
  .fromTo(H8.cards[1], { y:20 }, { y:0, duration:0.5, ease:'power3.out' }, 43.0)
  .to(H8.pl[1], { opacity:0.8, duration:0.4 }, 43.4)
  .to(H8.cards.map(c => c._bd), { attr:{ 'stroke-width':7 }, duration:0.3, yoyo:true, repeat:3, stagger:0.2 }, 44.0);
L('end', 45.7);
tl.to(H8.cards, { scale:1.04, transformOrigin:'50% 50%', duration:0.35, yoyo:true, repeat:1, stagger:0.15 }, 45.7);

finish(tl, 47.2, [[0, 'everyday'], [4.4, 'parts'], [10.8, 'ecdh'], [14.7, 'cert'], [19.1, 'transcript'],
  [25.0, 'aes'], [28.9, '1rtt'], [34.3, 'send'], [39.2, 'twoproblems']]);
