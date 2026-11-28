// 06-serving: A 기본 — 메모리 지도·사용자·블록
const E = { users:[], ublk:[[],[],[],[]], hat:[], cur:[], oth:[], marks:[] };
const RY = n => 214 + 190 * n, BX = j => 170 + j * 152;
const CELL = (c, r) => [172 + c * 134, 206 + r * 92];
function user(p, x, y, col = C.fg) { const g = el('g', {}, p);
  el('circle', { cx:24, cy:14, r:12, fill:'none', stroke:col, 'stroke-width':3.5 }, g);
  el('path', { d:'M2 56 Q2 30 24 30 Q46 30 46 56 Z', fill:'none', stroke:col, 'stroke-width':3.5 }, g);
  gsap.set(g, { x, y }); return g; }
function mkBlk(p, wc0, x, y) { const g = el('g', {}, p);
  g._bd = el('rect', { x:-6, y:-2, width:148, height:80, rx:8, fill:'none', stroke:C.vio, 'stroke-width':3, opacity:0 }, g);
  g._s = [0, 1, 2, 3].map(k => kvPair(g, k * 36, 4, 28, 60, WC[(wc0 + k) % 6]));
  gsap.set(g, { x, y }); return g; }
(() => {
  const A0 = $('L-a0'), A1 = $('L-a1');
  // gpu-0 (05 의 GPU) — 처음엔 크게, b1 에서 좌상단 축소
  E.gpu0 = el('g', {}, A0);
  el('rect', { x:0, y:0, width:120, height:96, rx:12, fill:C.card, stroke:C.steel, 'stroke-width':3 }, E.gpu0);
  for (let k = 0; k < 16; k++) el('rect', { x:16 + (k % 4) * 23, y:8 + Math.floor(k / 4) * 21, width:17, height:16, rx:3, fill:C.card2, stroke:C.mute, 'stroke-width':1.5 }, E.gpu0);
  el('text', { x:60, y:126, fill:C.steel, 'font-size':22, class:'mono', 'text-anchor':'middle' }, E.gpu0).textContent = 'GPU';
  gsap.set(E.gpu0, { x:80, y:90, scale:1, transformOrigin:'0 0' });   // 05 끝 GPU 미니 자리
  // map 틀 (hbm 칩에서 펼쳐짐)
  E.map = el('g', {}, A0);
  E.mapR = el('rect', { x:150, y:180, width:1100, height:600, rx:16, fill:C.card, stroke:C.vio, 'stroke-width':3 }, E.map);
  E.stack = [0, 1, 2, 3].map(k => el('rect', { x:160, y:RY(k) - 20, width:1080, height:6, rx:3, fill:C.vio, opacity:0.5 }, E.map));
  gsap.set(E.map, { scale:0.127, x:211, y:61, transformOrigin:'0 0' });   // 05 끝 hbm 미니(230,84 140폭) 자리
  E.hL = el('text', { x:300, y:254, fill:C.vio, 'font-size':22, class:'mono', 'text-anchor':'middle' }, A0); E.hL.textContent = 'HBM';
  // 05 끝 HBM 미니와 같은 모양(4단 360폭 + 핀 + 라벨 y440/56px, translate 230,84 scale 140/360) — b1 에서 지도로 바뀜
  E.h05 = el('g', {}, A0); gsap.set(E.h05, { x:230, y:84, scale:140 / 360, transformOrigin:'0 0' });
  for (let k = 0; k < 4; k++) el('rect', { x:0, y:258 - k * 86, width:360, height:74, rx:10, fill:C.card2, stroke:C.vio, 'stroke-width':3 }, E.h05);
  for (let k = 0; k < 8; k++) el('rect', { x:24 + k * 42, y:338, width:16, height:20, fill:C.vio, opacity:0.6 }, E.h05);
  el('text', { x:180, y:440, fill:C.vio, 'font-size':56, class:'mono', 'text-anchor':'middle' }, E.h05).textContent = 'HBM';
  E.bm05 = el('rect', { x:200, y:130, width:30, height:16, rx:4, fill:C.vio }, A0);   // 05 끝 통로 미니
  gsap.set([E.map, E.hL], { opacity:0 });
  E.grid = el('g', {}, A1);
  // 사용자 3명 + 블록 (u0 4블록, u1 2, u2 2)
  const NB = [4, 2, 2];
  for (let n = 0; n < 3; n++) { E.users.push(user(A1, 80, RY(n) + 6));
    E.hat.push(el('rect', { x:0, y:RY(n) + 4, width:0, height:60, rx:6, fill:'url(#hatch)', stroke:C.mute, 'stroke-width':2, 'stroke-dasharray':'8 6', opacity:0.8 }, A0));
    for (let j = 0; j < NB[n]; j++) E.ublk[n].push(mkBlk(E.grid, j * 4 + n, BX(j), RY(n)));
    E.cur.push(el('rect', { x:0, y:RY(n), width:6, height:68, rx:3, fill:C.cyan, opacity:0 }, A1)); }
  E.u4 = user(A1, -60, RY(1) + 6);
  for (let j = 0; j < 2; j++) E.ublk[3].push(mkBlk(E.grid, j * 4 + 3, BX(j), RY(1)));
  E.marks = E.users.map(u => el('path', { d:'M8 30 L20 42 L42 16', fill:'none', stroke:C.green, 'stroke-width':6, 'stroke-linecap':'round', opacity:0 }, u));
})();
