// 03-kv-cache: 타임라인 b1~b4
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const T = (l, t) => tl.addLabel(l, t);
// b1 0.0 — 앞 K·V 는 바뀌지 않음: 고정 핀, B 는 작업량 막대(재계산 계단)
T('b1', 0);
railSpan(tl, E.R, 2019, 2023, 0); railTo(tl, E.R, 2019, 0);
tl.to([E.gpu, E.mg], { opacity:0, duration:0.5, ease:'power2.in' }, 0)
  .to(E.cur2, { opacity:0, duration:0.3 }, 0)
  .to(E.workG, { opacity:1, duration:0.5, ease:'power3.out' }, 0.2)
  .from(E.work, { y:30, opacity:0, duration:0.4, stagger:0.06, ease:'power3.out' }, 0.2)
  .to(E.workN, { opacity:1, duration:0.3 }, 0.6)
  .to(E.chips[5], { opacity:0, duration:0.4 }, 0.1).to(E.slot5, { opacity:1, duration:0.4 }, 0.2)
  .to(E.pins.slice(0, 5), { opacity:1, y:44, duration:0.4, stagger:0.1, ease:'back.out(1.7)' }, 0.4)
  .to(E.chips[5], { opacity:0.45, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 1.5)
  .to(E.kv.slice(0, 5), { attr:{}, scale:1.06, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1, stagger:0.12 }, 2.4);
// b2 4.4 — 메모리에 적어 두기: DEC 축소, 캐시 틀 강조
T('b2', 4.4);
tl.to(E.dec, { x:-148, y:10, scale:0.62, transformOrigin:'0 0', duration:0.8 }, 4.4)
  .to(E.mG, { x:440, y:330, duration:0.8 }, 4.4)
  .to(E.kvf, { attr:{ 'stroke-width':5 }, duration:0.4, yoyo:true, repeat:1 }, 4.6)
  .to(E.kvL, { scale:1.25, transformOrigin:'100% 50%', duration:0.3, yoyo:true, repeat:1 }, 4.6)
  .to(E.pins.slice(0, 5), { opacity:0.4, duration:0.5 }, 5.4)
  .to(E.kv.slice(0, 5), { y:'-=8', duration:0.3, yoyo:true, repeat:1, stagger:0.1 }, 6.0)
  .to(E.kvf, { attr:{ 'stroke-width':4 }, duration:0.4, yoyo:true, repeat:1 }, 7.6);
// b3 8.8 — 새 토큰은 자기 것만 붙이고, 나머지는 꺼내 쓰기
T('b3', 8.8);
tl.set(E.chips[5], { x:960, y:560, scale:0.6, transformOrigin:'50% 50%' }, 8.8)
  .to(E.chips[5], { opacity:1, scale:1, duration:0.4, ease:'back.out(1.7)' }, 8.8)
  .to(E.qv, { opacity:1, duration:0.3 }, 9.0)
  .to(E.rd, { opacity:0.75, duration:0.3, stagger:0.08 }, 9.2)
  .to(E.kv.slice(0, 5), { scale:1.12, transformOrigin:'50% 50%', duration:0.2, yoyo:true, repeat:1, stagger:0.08 }, 9.3)
  .fromTo(E.kv[5], { opacity:0, y:730 }, { opacity:1, y:790, duration:0.5, ease:'power3.out' }, 9.6)
  .to(E.pins[5], { opacity:0.4, y:44, duration:0.4, ease:'back.out(1.7)' }, 10.2)
  .to(E.chips[5], { x:CX(5), y:96, duration:0.8 }, 9.8).to(E.slot5, { opacity:0, duration:0.3 }, 10.5)
  .to(E.work.map(g => [...g.children].slice(0, -1)).flat(), { opacity:0, y:20, duration:0.5, stagger:0.02, ease:'power2.in' }, 10.0)
  .to(E.work.map(g => g.lastChild), { y:(i) => 72 * i, attr:{ fill:C.green }, duration:0.8 }, 10.5)
  .to(E.workN, { opacity:0, duration:0.3 }, 10.6).to(E.workN2, { opacity:1, duration:0.3 }, 10.9)
  .set(E.cur2, { attr:{ x:1206 + 0 } }, 11.0)
  .to(E.cur2, { opacity:1, duration:0.3 }, 11.0)
  .to(E.cur2, { opacity:0.25, duration:0.45, yoyo:true, repeat:3, ease:'sine.inOut' }, 11.3)
  .to(E.rd, { opacity:0.3, duration:0.6, yoyo:true, repeat:1, ease:'sine.inOut' }, 11.5);
// b4 14.2 — 몇 배 빨라짐: green 막대 튀기기, 읽기선 빠르게 반복
T('b4', 14.2);
tl.to(E.work.map(g => g.lastChild), { scaleY:1.15, transformOrigin:'50% 100%', duration:0.25, yoyo:true, repeat:1,
  stagger:0.08, ease:'back.out(1.7)' }, 14.2)
  .to(E.workN2, { scale:1.25, transformOrigin:'100% 50%', duration:0.3, yoyo:true, repeat:1 }, 14.4)
  .to(E.rd, { opacity:0.9, duration:0.25, yoyo:true, repeat:5, stagger:0.04, ease:'sine.inOut' }, 15.0)
  .to(E.cur2, { opacity:1, duration:0.3, yoyo:true, repeat:5, ease:'sine.inOut' }, 15.4);
