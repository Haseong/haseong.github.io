// 11-mtp: 타임라인 1 (b1~b4)
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const T = (l, t) => tl.addLabel(l, t);
E.neck0 = el('path', { d:'M420 330 L420 286', stroke:C.steel, 'stroke-width':4, fill:'none', opacity:0 }, A0);
// 상시: 커서 깜빡임
tl.to(E.cur, { opacity:0.2, duration:0.5, yoyo:true, repeat:79, ease:'sine.inOut' }, 0);

// b1 0.0 — 학생이 몸 안으로, 분홍 조각 빠짐, 선생님 → 모델
T('b1', 0);
railTo(tl, E.R, 2024, 0);
tl.from(BB, { opacity:0, duration:0.6, ease:'power3.out' }, 0)
  .to(E.stu, { x:1112, y:330, scale:0.45, duration:0.4 }, 0)
  .to(E.pink, { attr:{ width:0 }, duration:0.6 }, 0.1)
  .to(E.tbody, { attr:{ x:280, y:330, width:440, height:340 }, duration:0.8 }, 0.25)
  .to(E.thead, { attr:{ cx:420, cy:240, r:46 }, duration:0.8 }, 0.25)
  .to(E.tw, { attr:{ x:300, y:344, width:400, height:310 }, opacity:0, duration:0.8 }, 0.25)
  .to(E.stu, { x:604, y:236, scale:0.45, duration:0.8 }, 0.4)
  .to(E.layers, { opacity:1, duration:0.4, stagger:0.06, ease:'power3.out' }, 0.35)
  .to(E.neck0, { opacity:1, duration:0.4 }, 1.0)
  .to(E.stu, { opacity:0, duration:0.3 }, 1.0)
  .fromTo(E.mtp, { opacity:0, attr:{ r:12 } }, { opacity:1, attr:{ r:34 }, duration:0.6, ease:'back.out(1.7)' }, 1.3)
  .to(E.neck, { opacity:1, duration:0.4 }, 1.5)
  .to(E.kv.slice(0, 10), { opacity:0.22, duration:0.4, stagger:0.03 }, 0.3)
  .to(E.mtp, { attr:{ 'stroke-width':7 }, duration:0.3, yoyo:true, repeat:7, ease:'sine.inOut' }, 2.1);

// b2 4.9 — MTP 라벨, 두 갈래, +1 +2
T('b2', 4.9);
tl.to(E.mtpL, { opacity:1, duration:0.4 }, 4.9)
  .fromTo(E.hv, { opacity:0, y:300 }, { opacity:1, y:248, duration:0.5, ease:'power3.out' }, 5.0)
  .to(E.br, { opacity:1, duration:0.5, stagger:0.3 }, 5.2)
  .fromTo(E.o1, { opacity:0, scale:0.6, transformOrigin:'50% 50%' }, { opacity:1, scale:1, duration:0.5, ease:'back.out(1.7)' }, 5.8)
  .to(E.p1, { opacity:1, duration:0.3 }, 5.9)
  .fromTo(E.o2, { opacity:0, scale:0.6, transformOrigin:'50% 50%' }, { opacity:1, scale:1, duration:0.5, ease:'back.out(1.7)' }, 6.6)
  .to(E.p2, { opacity:1, duration:0.3 }, 6.7)
  .to(E.layers.map(g => g._r), { attr:{ stroke:C.white }, duration:0.15, yoyo:true, repeat:1, stagger:0.12 }, 7.4)
  .to([E.ok1, E.ok2], { opacity:1, duration:0.4, stagger:0.25, ease:'back.out(1.7)' }, 7.9)
  .to([E.ok1, E.ok2], { opacity:0, duration:0.4 }, 9.6);

// b3 10.3 — 학생 가중치가 작은 띠로, 몸통 계산 공유
T('b3', 10.3);
tl.to(E.b1p, { attr:{ width:28 }, opacity:0.9, duration:0.8 }, 10.3)
  .to(E.b1x, { attr:{ x:1442 }, duration:0.8 }, 10.3)
  .to(E.layers.map(g => g._r), { attr:{ stroke:C.cyan }, duration:0.2, yoyo:true, repeat:1, stagger:0.1 }, 11.3)
  .to(E.br, { attr:{ stroke:C.cyan }, duration:0.4 }, 12.0)
  .to(E.hv, { scale:1.15, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3 }, 12.0)
  .to(E.b1p, { opacity:0.4, duration:0.4, yoyo:true, repeat:3 }, 13.0);

// b4 15.2 — out-row 가 입력 줄로, +1 확정, +2 는 초안 → 도장
T('b4', 15.2);
E.out.forEach((c, i) => tl.to(c, { x:E.insX(i), y:740, scale:1.25, duration:0.7 }, 15.2 + i * 0.04));
tl.to(E.cur, { x:E.insX(4) - 14, y:740, attr:{ height:90 }, duration:0.7 }, 15.2)
  .to(E.o1, { x:E.insX(4) - 20, y:723, scale:0.75, duration:0.8 }, 16.2)
  .to(E.p1, { opacity:0, duration:0.3 }, 16.2).to(E.br, { opacity:0.45, duration:0.5 }, 16.2)
  .to(E.cur, { x:E.insX(5) - 14, duration:0.4 }, 16.9)
  .to(E.o2, { y:420, x:1040, duration:0.7 }, 17.0)
  .to(E.p2, { attr:{ x:1120, y:404 }, duration:0.7 }, 17.0)
  .to(E.ok2, { attr:{ x:1185, y:440 }, duration:0.01 }, 17.6)
  .to(E.ok2, { opacity:1, duration:0.4, ease:'back.out(1.7)' }, 18.0)
  .to(E.o2._bd, { attr:{ stroke:C.green, 'stroke-dasharray':'0' }, duration:0.3 }, 18.3)
  .to(E.o2, { x:E.insX(5) - 20, y:723, scale:0.75, duration:0.8 }, 18.8)
  .to([E.ok2, E.p2], { opacity:0, duration:0.3 }, 18.8)
  .to(E.cur, { x:E.insX(6) - 14, duration:0.4 }, 19.6);
