// 00-enigma: 타임라인 1 (b1~b6). 라벨·시작초 = design/00-enigma.md 표
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const L = (n, t) => tl.addLabel(n, t);
let lampOn = null;
// 한 스텝: 커서 → 키 눌림 → 오른쪽 회전자 한 칸 → 전류 경로 → 램프 → 암호문 칸
function step(i, t, d = 2.0, keep = false) {
  const p = ENC[i].pos[2];
  tl.to(E.cur, { x:MX(i), opacity:1, duration:0.2 }, t)
    .set(E.keyT, { opacity:0 }, t).set(E.keyT[i], { opacity:1 }, t)
    .to(E.keycap, { attr:{ y:KEY[1] + 8 }, duration:0.12, yoyo:true, repeat:1 }, t)
    .to(E.strip[2], { y:-50 * p, duration:Math.min(0.35, d * 0.3) }, t)
    .set(E.wire3, { opacity:0 }, t + 0.05).set(E.wire3[p], { opacity:0.55 }, t + 0.05);
  if (lampOn != null) tl.set(E.lampT[lampOn], { opacity:0 }, t).set(E.paths[lampOn], { opacity:keep ? 0.25 : 0 }, t);
  drawOn(tl, E.paths[i], t + 0.1, d * 0.75);
  tl.set(E.lampT[i], { opacity:1 }, t + 0.1 + d * 0.75)
    .fromTo(E.glow, { opacity:0.9 }, { opacity:0.35, duration:0.4, ease:'sine.out' }, t + 0.1 + d * 0.75)
    .set(E.ct[i]._dash, { opacity:0 }, t + d * 0.85)
    .fromTo(E.ct[i], { opacity:0, y:770 }, { opacity:1, y:800, duration:0.3, ease:'power3.out' }, t + d * 0.85);
  lampOn = i;
}

// b1 0.0 — 모두 등장 (기계 흐림 0.35), 이브 도청
L('b1', 0);
tl.from(E.pt, { y:'+=20', opacity:0, duration:0.5, stagger:0.03, ease:'power3.out' }, 0)
  .fromTo(E.mach, { opacity:0 }, { opacity:0.35, duration:0.5, ease:'power3.out' }, 0.05)
  .from([...E.ct.map(c => c._dash), E.keycap, E.lamp, ...E.win, ...E.strip], { opacity:0, duration:0.5, stagger:0.01, ease:'power3.out' }, 0.1)
  .from([E.avA, E.avB, E.avE, E.air, E.stash, E.G.g], { opacity:0, duration:0.5, stagger:0.04, ease:'power3.out' }, 0.1)
  .to(E.waves, { opacity:0.9, duration:0.5, yoyo:true, repeat:11, stagger:0.15, ease:'sine.inOut' }, 0.4)
  .to(E.tap, { attr:{ 'stroke-dashoffset':0 }, duration:1.0, ease:'none' }, 0.8)
  .to(E.eWaves, { opacity:0.7, duration:0.4, yoyo:true, repeat:5, stagger:0.2, ease:'sine.inOut' }, 1.6)
  .to(E.avE, { scale:1.12, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 1.8);

// b2 3.4 — 에니그마로 잠근다
L('b2', 3.4);
tl.to(E.mach, { opacity:1, duration:0.6 }, 3.4)
  .to(E.chipE, { opacity:1, duration:0.4 }, 3.6)
  .to(E.win, { scale:1.12, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:1, stagger:0.12, ease:'back.out(1.7)' }, 4.0)
  .to(E.pt, { y:84, duration:0.22, yoyo:true, repeat:1, stagger:0.1, ease:'sine.inOut' }, 4.8)
  .to(E.rot, { attr:{ stroke:C.S }, duration:0.3, yoyo:true, repeat:1, stagger:0.15 }, 6.4);

// b3 8.3 — 스텝 0: M → D (경로를 천천히)
L('b3', 8.3); step(0, 8.3, 4.0);
tl.to(E.lamp, { attr:{ 'stroke-width':8 }, duration:0.3, yoyo:true, repeat:3 }, 12.0);
// b4 14.2 — 스텝 1: 한 칸 돈다 (E → L)
L('b4', 14.2); step(1, 14.2, 2.6, true);
tl.to(E.win[2], { scale:1.2, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:3 }, 14.2);
// b5 18.1 — 스텝 2: 같은 E 가 C. 비교선 + ≠
L('b5', 18.1); step(2, 18.1, 2.0, true);
tl.to(E.cmp, { opacity:0.9, duration:0.4 }, 20.2)
  .set(E.ne, { x:(MX(1) + MX(2)) / 2 + 48, y:560 }, 20.2)
  .to(E.ne, { opacity:1, duration:0.4 }, 20.4)
  .fromTo(E.ne, { scale:0.4 }, { scale:1, transformOrigin:'50% 50%', duration:0.5, ease:'back.out(1.7)' }, 20.4)
  .to([E.ct[1], E.ct[2], E.pt[1], E.pt[2]], { scale:1.1, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:3 }, 20.6)
  .to([...E.cmp, E.ne], { opacity:0, duration:0.4 }, 22.3);
for (let i = 3; i < 10; i++) step(i, 22.0 + (i - 3) * 0.3, 0.3);
tl.to(E.cur, { opacity:0, duration:0.2 }, 24.2).set(E.paths, { opacity:0 }, 24.2);

// b6 24.0 — 전송: 앨리스 → 밥, 이브도 가로챈다. 밥은 같은 설정으로 D → M
L('b6', 24.0);
tl.to(E.pkt, { opacity:1, duration:0.3 }, 24.2).to(E.pkt, { x:1650, duration:1.4 }, 24.4)
  .to(E.pkt2, { opacity:1, duration:0.2 }, 24.9).to(E.pkt2, { x:1525, y:360, scale:0.6, duration:0.9 }, 25.1)
  .to(E.pkt2, { opacity:0, duration:0.2 }, 26.0)
  .to(E.stC, { opacity:1, duration:0.3, stagger:0.05 }, 26.0)
  .to(E.pkt, { opacity:0, duration:0.3 }, 26.0)
  .set([...E.lampT, E.keyT[9]], { opacity:0 }, 25.6).set(E.strip[2], { y:0 }, 25.6)
  .set(E.wire3, { opacity:0 }, 25.6).set(E.wire3[1], { opacity:0.55 }, 25.6)
  .set(E.decK, { opacity:1 }, 25.6)
  .to(E.ct[0], { scale:1.15, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:1 }, 25.6)
  .to(E.strip[2], { y:-50, duration:0.3 }, 25.7);
drawOn(tl, E.decP, 25.8, 1.4);
tl.set(E.decT, { opacity:1 }, 27.2).fromTo(E.glow, { opacity:1 }, { opacity:0.35, duration:0.4 }, 27.2)
  .to(E.pt[0], { scale:1.15, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:1 }, 27.3)
  .to(E.ok, { opacity:1, duration:0.3 }, 27.4)
  .fromTo(E.ok, { scale:0.4 }, { scale:1, transformOrigin:'50% 50%', duration:0.4, ease:'back.out(1.7)' }, 27.4);
