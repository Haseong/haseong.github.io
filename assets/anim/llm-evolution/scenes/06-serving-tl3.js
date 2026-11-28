// 06-serving: 타임라인 b7~b8
const PRE = [E.ublk[0][0], E.ublk[3][0], E.ublk[2][0]];
// b7 30.9 — 같은 앞부분: 맨 앞 블록 3개가 하나로 (칸 0,0)
T('b7', 30.9);
const [px, py] = CELL(0, 0);
tl.to(PRE, { x:px, y:py, duration:0.7 }, 30.9)
  .to(PRE.slice(1), { opacity:0, duration:0.2 }, 31.5)
  .to(PRE[0]._bd, { attr:{ 'stroke-width':6 }, duration:0.3 }, 31.6)
  .set(E.links, { attr:{ x1:px + 2, y1:py + 34 } }, 30.9);
[0, 1, 2].forEach(n => tl.set(E.links[n], { attr:{ y2:RY(n) + 34 } }, 30.9));
tl.to(E.links, { opacity:0.8, duration:0.4, stagger:0.15 }, 31.8)
  .to([E.bt[0][0], E.bt[1][0], E.bt[2][0]], { attr:{ fill:'#2c2348' }, duration:0.3 }, 32.0)
  .to(E.btn[0], { opacity:1, duration:0.1 }, 32.0);
[4, 6].forEach(k => tl.set(E.btn[k], { textContent:'#3' }, 32.2));
// 비워진 두 칸(13, 2 자리) 짧게 깜빡
E.blink = [CELL(5, 1), CELL(2, 0)].map(([x, y]) => el('rect', { x, y, width:126, height:68, rx:8, fill:'none', stroke:C.cyan, 'stroke-width':3, opacity:0 }, $('L-a2')));
tl.to(E.blink, { opacity:0.9, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 32.8)
  .to(PRE[0], { scale:0.92, duration:0.3, yoyo:true, repeat:1, ease:'sine.inOut' }, 34.6);
// b8 36.3 — 프리필·디코드 GPU 분리
T('b8', 36.3);
TG.forEach((a, n) => a.forEach((id, j) => { E.ublk[n][j]._c = id % 8; }));
E.ublk[0][0]._c = 0; E.ublk[3][0]._c = 0; E.ublk[2][0]._c = 0;
const ALL = E.ublk.flat().concat(E.oth);
const LEFT = ALL.filter(g => g._c < 4), RIGHT = ALL.filter(g => g._c >= 4);
tl.to(LEFT, { x:'-=20', duration:0.9 }, 36.3).to(RIGHT, { x:'+=36', duration:0.9 }, 36.3)
  .to(E.links, { opacity:0, duration:0.3 }, 36.3)
  .to(E.mapR, { attr:{ x:132, width:556 }, duration:0.9 }, 36.3)
  .to(E.mapR2, { opacity:1, duration:0.1 }, 36.3)
  .to(E.mapR2, { attr:{ x:728, width:556 }, duration:0.9 }, 36.3)
  .to(E.gpu0, { x:362, y:62, scale:0.8, duration:0.9 }, 36.3)
  .set(E.gpuD, { opacity:1 }, 36.3)
  .fromTo(E.gpuD, { x:70, y:62, scale:0.8 }, { x:958, y:62, scale:0.8, duration:0.9, immediateRender:false }, 36.3)
  .to(E.bus, { opacity:1, duration:0.4 }, 37.0)
  .to([E.lP, E.lD], { opacity:1, duration:0.4 }, 37.2)
  .to(E.users.concat(E.u4), { opacity:0.3, duration:0.4 }, 36.3);
