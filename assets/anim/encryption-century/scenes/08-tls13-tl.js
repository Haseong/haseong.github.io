// 08-tls13: 타임라인 1 (b1~b5). 시작초 = SCRIPT 08
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const L = (n, t) => tl.addLabel(n, t);
const pop = (o, t, s = 1.15, r = 1) => tl.to(o, { scale:s, transformOrigin:'50% 50%', duration:0.2, yoyo:true, repeat:r, ease:'back.out(1.7)' }, t);
const arrow = (p, t, d = 0.9) => drawOn(tl, p, t, d, 'power2.inOut');

// t=0 = 07 끝: R 점 2001 구간 1998─2001
tl.set(H8.R.span, { attr:{ x:H8.R.yx(1998), width:H8.R.yx(2001) - H8.R.yx(1998) } }, 0);

// b1 0.0 — 매일 수백 번: 점선 틀 → 주소창, ? → 자물쇠
L('b1', 0);
railTo(tl, H8.R, 2018, 0, 0.8);
tl.to(H8.R.span, { attr:{ x:H8.R.yx(2018), width:0 }, duration:0.6 }, 0)
  .to(H8.ask, { opacity:0, scale:0.4, svgOrigin:'675 830', duration:0.4, ease:'power2.in' }, 0.3)
  .to(H8.links, { opacity:0, duration:0.4 }, 0.3)
  .to(H8.frame, { attr:{ y:840, height:80, rx:40 }, opacity:1, duration:0.7 }, 0.4)
  .to(H8.bar, { opacity:1, duration:0.4 }, 0.9).set(H8.frame, { opacity:0 }, 1.3)
  .fromTo(H8.barLock, { scale:0.2 }, { scale:0.55, duration:0.5, ease:'back.out(1.7)' }, 0.9)
  .to(H8.blink, { opacity:0.18, duration:0.2, yoyo:true, repeat:5, ease:'sine.inOut' }, 1.6)
  .to(H8.parts.map(g => g._ic), { scale:1.06, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3, stagger:0.12 }, 1.4)
  .to(H8.B.waves, { opacity:0.9, duration:0.4, yoyo:true, repeat:5, stagger:0.12, ease:'sine.inOut' }, 1.8);

// b2 4.4 — 자물쇠 뒤에서 부품이 한꺼번에: 카드 → 줄 칩
L('b2', 4.4);
tl.to(H8.pt, { opacity:0.35, duration:0.4 }, 4.4)
  .to([H8.boxC, H8.boxS], { opacity:1, duration:0.5, stagger:0.15, ease:'power3.out' }, 4.4)
  .to(H8.guide, { opacity:0.8, duration:0.4, stagger:0.06 }, 4.6)
  .to(H8.barLock, { scale:0.65, duration:0.3, yoyo:true, repeat:1 }, 4.5);
const ROW = [0, 2, 3, 4];
H8.parts.forEach((g, k) => { const t = 5.0 + 0.45 * k, dx = 675 - (225 + 300 * k), dy = H8.LY[ROW[k]] - 435;
  tl.to(g, { x:dx, y:dy, scale:0.2, svgOrigin:`${225 + 300 * k} 435`, duration:0.8, ease:'power2.in' }, t)
    .to(g, { opacity:0, duration:0.2 }, t + 0.7)
    .to(H8.chip.filter(c => c._k === k), { opacity:1, duration:0.25 }, t + 0.7); });
tl.from(H8.chip, { scale:1.12, transformOrigin:'50% 50%', duration:0.3, stagger:0.1 }, 7.3)
  .to(H8.guide, { opacity:0.4, duration:0.3, yoyo:true, repeat:3 }, 8.0);

// b3 10.8 — ECDH: 32 B 씩 주고받고 양쪽에 같은 열쇠
L('b3', 10.8);
tl.to(H8.chip.slice(2), { opacity:0.35, duration:0.3 }, 10.8).to(H8.chip.slice(0, 2), { opacity:1, duration:0.1 }, 10.8);
arrow(H8.arr[0], 10.9); arrow(H8.arr[1], 11.9);
tl.to(H8.keys, { opacity:1, duration:0.4, stagger:0.15 }, 12.8);
pop(H8.keys, 13.3, 1.15);
tl.to([H8.chip[0], H8.chip[1]], { x:'+=6', duration:0.06, yoyo:true, repeat:3, ease:'none' }, 13.6);

// b4 14.7 — 서버 인증서 서명 → 클라이언트 ✓
L('b4', 14.7);
tl.to(H8.chip[2], { opacity:1, duration:0.3 }, 14.7)
  .to(H8.cert, { opacity:1, duration:0.3 }, 14.8)
  .to(H8.sig, { attr:{ 'stroke-width':7 }, duration:0.2, yoyo:true, repeat:1 }, 15.0);
arrow(H8.arr[2], 15.3, 1.2);
tl.to(H8.cert, { x:CXC - 20, duration:1.2 }, 15.3)
  .to(H8.ok3, { opacity:1, duration:0.3 }, 16.6);
pop(H8.ok3, 16.6, 1.3);
tl.to(H8.cert, { scale:1.1, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3 }, 17.2);

// b5 19.1 — 주고받은 내용 전체를 해시로 묶어 비교
L('b5', 19.1);
tl.to(H8.chip[3], { opacity:1, duration:0.3 }, 19.1)
  .to(H8.sweep, { opacity:0.55, duration:0.2 }, 19.3)
  .to(H8.sweep, { attr:{ x:1034 }, duration:1.4, ease:'power1.inOut' }, 19.3)
  .to(H8.arr.slice(0, 3), { attr:{ stroke:C.hash }, duration:0.3, stagger:0.3 }, 19.5)
  .to(H8.sweep, { opacity:0, duration:0.3 }, 20.7)
  .to(H8.fp, { opacity:1, duration:0.4, stagger:0.2 }, 20.8);
arrow(H8.arr[3], 21.6, 0.8); arrow(H8.back, 22.0, 0.8);
tl.to(H8.ok4, { opacity:1, duration:0.3, stagger:0.2 }, 22.9);
pop(H8.ok4, 23.0, 1.3);
tl.set(H8.arr.slice(0, 2), { attr:{ stroke:'url(#h8ab)' } }, 24.0).set(H8.arr[1], { attr:{ stroke:'url(#h8ba)' } }, 24.0)
  .set(H8.arr[2], { attr:{ stroke:'url(#h8ba)' } }, 24.0);
