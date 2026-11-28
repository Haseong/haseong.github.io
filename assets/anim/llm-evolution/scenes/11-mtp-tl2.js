// 11-mtp: 타임라인 2 (b5~b8) + finish
// b5 20.1 — 통과 10칸 중 9칸, 85–90%
T('b5', 20.1);
E.b2.forEach((r, k) => tl.to(r, { attr:{ fill: k < 9 ? C.green : C.card2, stroke: k < 9 ? C.green : C.red },
  duration:0.25, ease:'back.out(1.7)' }, 20.3 + k * 0.15));
const pc = { v:0 };
tl.to(E.b2t, { opacity:1, duration:0.3 }, 20.3)
  .to(pc, { v:1, duration:1.5, onUpdate:() => { E.b2t.textContent = Math.round(85 * pc.v) + '–' + Math.round(90 * pc.v) + '%'; } }, 20.3)
  .to(E.ds, { opacity:1, duration:0.4 }, 22.2)
  .to(E.layers.map(g => g._r), { attr:{ stroke:C.green }, duration:0.2, yoyo:true, repeat:1, stagger:0.08 }, 22.6)
  .to(E.b2.slice(0, 9), { opacity:0.6, duration:0.4, yoyo:true, repeat:3, stagger:0.04 }, 23.2);

// b6 25.5 — TPS ×1 vs ×1.8
T('b6', 25.5);
tl.to(E.t1, { attr:{ width:250 }, duration:0.6 }, 25.5)
  .to(E.t1t, { opacity:1, duration:0.3 }, 25.8)
  .to(E.t2, { attr:{ width:450 }, duration:0.8 }, 26.2)
  .fromTo(E.t2t, { opacity:0, scale:0.6, svgOrigin:'1760 650' }, { opacity:1, scale:1, duration:0.5, ease:'back.out(1.7)' }, 27.0)
  .to(E.t2, { opacity:0.6, duration:0.4, yoyo:true, repeat:3 }, 27.8);

// b7 29.9 — 빠른 박자(2토큰/스텝) 후 모델 가라앉음
T('b7', 29.9);
for (let s = 0; s < 3; s++) { const t = 29.9 + s * 0.5;
  tl.to(E.br, { attr:{ stroke:C.white }, duration:0.12, yoyo:true, repeat:1 }, t)
    .to(E.cur, { x:'+=0', scaleY:1.2, transformOrigin:'50% 50%', duration:0.12, yoyo:true, repeat:1 }, t); }
tl.to(E.tbody, { attr:{ stroke:C.green }, duration:0.3, yoyo:true, repeat:1 }, 31.4)
  .to([E.tbody, E.thead, E.neck0, E.neck, E.mtp, E.mtpL, E.hv, ...E.br, ...E.layers], { opacity:0.35, duration:0.8 }, 32.2)
  .to(E.ins = [...E.out, E.o1, E.o2], { y:'-=10', duration:0.3, yoyo:true, repeat:1, stagger:0.06, ease:'sine.inOut' }, 33.0);

// b8 34.8 — KV 줄이 자라고 M 0.38→0.48, 끝 두 칸 red
T('b8', 34.8);
tl.to(E.kv, { opacity:1, duration:0.25, stagger:0.15, ease:'power3.out' }, 34.8);
meterTo(tl, E.M, 0.48, 34.9, 2.0);
tl.to(E.kvBad, { opacity:1, duration:0.3 }, 37.0)
  .to(E.kv.slice(12), { x:'+=6', duration:0.05, yoyo:true, repeat:5 }, 37.1)
  .to(E.M.fill, { attr:{ stroke:C.red, 'stroke-width':3 }, duration:0.3 }, 37.2)
  .to(E.kvBad, { opacity:0.4, duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 37.6);
T('end', 39.3);
finish(tl, 40.8, [[0, 'merge'], [4.9, 'mtp'], [15.2, 'draft'], [20.1, 'accept'], [25.5, 'tps'], [29.9, 'fast'], [34.8, 'kv']]);
