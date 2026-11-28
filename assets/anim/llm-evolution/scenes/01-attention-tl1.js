// 01-attention: 타임라인 b1~b5
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const T = (l, t) => tl.addLabel(l, t);
// b1 0.0 — 잔상 퇴장, 그물 숨쉬기, 모델칩
T('b1', 0);
tl.to(E.ghost, { opacity:0, y:40, duration:0.6, ease:'power2.in' }, 0)
  .to([E.tb, E.ghost2, E.qmark, E.clock, E.tcount], { opacity:0.35, duration:0.6 }, 0)
  .to(E.net, { opacity:0.85, duration:0.7, yoyo:true, repeat:5, ease:'sine.inOut' }, 0.3)
  .fromTo(E.model, { opacity:0, y:900 }, { opacity:1, y:880, duration:0.6, ease:'power3.out' }, 0.4)
  .to(E.chips, { scale:1.1, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:1, stagger:0.4, ease:'back.out(1.7)' }, 1.0);
// b2 4.9 — 칩 일렬 + 점수표
T('b2', 4.9);
E.chips.forEach((c, i) => tl.to(c, { x:CX(i), y:96, duration:0.9, onUpdate:E.syncNet }, 4.9 + i * 0.03));
tl.to(E.net, { opacity:0, duration:0.4 }, 5.7)
  .to(E.grid, { opacity:1, duration:0.5, ease:'power3.out' }, 5.0)
  .from(E.grid, { y:460, duration:0.6, ease:'power3.out' }, 5.0)
  .to(E.g6, { opacity:0.75, duration:0.25, yoyo:true, repeat:1,
    stagger:{ each:0.05, grid:[6, 6], from:'center' } }, 6.0)
  .to(E.g6, { opacity:0.3, duration:0.5 }, 8.4);
// b3 9.8 — Q K V
T('b3', 9.8);
for (let i = 0; i < 6; i++) tl.fromTo([E.vq[i], E.vk[i], E.vv[i]], { opacity:0, y:'-=40' },
  { opacity:1, y:'+=40', duration:0.5, stagger:0.06, ease:'power3.out' }, 9.8 + i * 0.07);
tl.to(E.qkvL, { opacity:1, duration:0.4 }, 10.4);
[E.vq, E.vk, E.vv].forEach((row, k) => tl.to(row, { scaleY:1.15, transformOrigin:'50% 0%', duration:0.3,
  yoyo:true, repeat:1, stagger:0.04, ease:'sine.inOut' }, 11.5 + 1.1 * k)
  .to(E.qkvL[k], { scale:1.3, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 11.5 + 1.1 * k));
// b4 15.7 — w5 의 Q 가 각 K 와 맞춰 봄 → 행5 점수, V 모임
T('b4', 15.7);
tl.to(E.chips[5]._bd, { attr:{ stroke:C.cyan }, duration:0.3 }, 15.7)
  .to(E.qline, { opacity:0.85, duration:0.4, stagger:0.1 }, 15.8)
  .to(E.vk, { opacity:1, scale:1.2, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:1, stagger:0.1 }, 15.8)
  .set(E.cur, { x:-4, y:5 * 68 - 4 }, 16.4).to(E.cur, { opacity:1, duration:0.3 }, 16.4);
E.g6.filter(q => q._r === 5).forEach(q => tl.to(q, { opacity:E.S(5, q._c), duration:0.35 }, 16.6 + q._c * 0.12)
  .to(E.cur, { x:q._c * 68 - 4, duration:0.12 }, 16.6 + q._c * 0.12));
tl.to(E.outV, { opacity:1, duration:0.4, ease:'power3.out' }, 17.6).to(E.sig, { opacity:1, duration:0.4 }, 17.6)
  .from(E.outV, { scaleY:0.2, transformOrigin:'50% 100%', duration:0.8, ease:'back.out(1.7)' }, 17.6)
  .to(E.vv, { y:'+=10', duration:0.3, yoyo:true, repeat:1, stagger:0.08 }, 17.8)
  .to(E.cur, { opacity:0.3, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 18.5);
// b5 21.1 — 모든 행 동시에, GPU 64코어, 시간 막대 1칸
T('b5', 21.1);
tl.to(E.qline, { opacity:0.25, duration:0.4 }, 21.1).to(E.cur, { opacity:0, duration:0.3 }, 21.1)
  .to(E.chips[5]._bd, { attr:{ stroke:WC[5] }, duration:0.3 }, 21.1)
  .to(E.cores, { attr:{ fill:C.cyan }, duration:0.25, stagger:{ each:0.01, grid:[8, 8], from:'start' } }, 21.1)
  .to(E.nOn, { v:64, duration:0.9, ease:'none', onUpdate:E.setCore }, 21.1)
  .to(E.coreTxt, { attr:{ fill:C.cyan }, duration:0.3 }, 21.8)
  .to([E.tb, E.tcount, E.clock], { opacity:1, duration:0.3 }, 21.1)
  .to(E.tcells, { x:i => -78 * i, attr:{ fill:C.cyan }, duration:0.8 }, 21.3)
  .to([E.ghost2, E.qmark], { opacity:0, duration:0.4 }, 21.3)
  .call(() => {}, null, 21.3);
tl.to(E.tcount, { opacity:0, duration:0.2 }, 21.5).set(E.tcount, { textContent:'×1' }, 21.7)
  .to(E.tcount, { opacity:1, duration:0.2 }, 21.7);
E.g6.forEach(q => { if (q._r !== 5) tl.to(q, { opacity:E.S(q._r, q._c), duration:0.4 }, 22.0 + q._r * 0.08); });
tl.to(E.g6, { opacity:i => E.S(E.g6[i]._r, E.g6[i]._c) * 0.6, duration:0.5, yoyo:true, repeat:3, ease:'sine.inOut' }, 23.0);
