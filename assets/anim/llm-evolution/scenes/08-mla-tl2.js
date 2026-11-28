// 08-mla: 타임라인 b3~b4
// b3 10.3 — 저장된 벡터 복사 → 헤드 앞에서 8갈래로 펼쳐져 K·V
T('b3', 10.3);
tl.set(E.cp, { attr:{ x:LX(0), y:LY }, opacity:1 }, 10.3).to(E.q, { opacity:0, duration:0.3 }, 10.3)
  .to(E.cp, { attr:{ x:700, y:170 }, duration:0.7 }, 10.3)
  .to(E.cp, { attr:{ stroke:C.white, 'stroke-width':3 }, duration:0.15, yoyo:true, repeat:1 }, 11.0)
  .to(E.links, { opacity:0.8, duration:0.4, stagger:0.05 }, 11.0)
  .to(E.unf, { opacity:1, duration:0.4, stagger:0.05 }, 11.1)
  .fromTo(E.unf, { x:760, y:i => 220 }, { x:1070, y:i => HY(i) - 28, duration:0.6, stagger:0.05, ease:'power3.out' }, 11.1)
  .to(E.heads.map(h => h._c), { attr:{ fill:C.cyan }, duration:0.2, stagger:0.05, yoyo:true, repeat:1 }, 11.8)
  .to(E.cp, { opacity:0.5, duration:0.4, yoyo:true, repeat:1, ease:'sine.inOut' }, 12.0)
  .to([...E.unf, ...E.links, E.cp], { opacity:0.25, duration:0.4 }, 13.0)
  .to(E.lat[0], { attr:{ stroke:C.white, 'stroke-width':3 }, duration:0.3, yoyo:true, repeat:1 }, 13.5);
// b4 15.2 — 새 토큰마다 미니 KV 가 접혀 줄에 쌓임, 위에 원래 KV 윤곽(ghost)
T('b4', 15.2);
tl.to(E.arc, { opacity:0.25, duration:0.3 }, 15.2)
  .to(E.gh[0], { opacity:1, duration:0.3 }, 15.2);
for (let k = 1; k <= 7; k++) { const t = 15.2 + (k - 1) * 0.6, m = E.mk[k];
  tl.to(E.chips[(k - 1) % 6], { opacity:0, duration:0.2 }, t)
    .to(E.chips[k % 6], { opacity:1, duration:0.2 }, t)
    .fromTo(m, { opacity:0, scale:0.6, x:200, y:300 }, { opacity:1, scale:1, duration:0.15, immediateRender:false }, t)
    .to(m, { x:LX(k), y:LY, scaleY:0.45, scaleX:0.9, opacity:0, duration:0.4, ease:'power2.in' }, t + 0.15)
    .set(E.lat[k], { opacity:1 }, t + 0.5)
    .to(E.gh[k], { opacity:1, duration:0.3 }, t + 0.3); }
tl.to(E.chips[1], { opacity:0, duration:0.3 }, 19.4);
