// 12-hybrid: B (11 끝 → 13 시작) · G · R · B 패킷
const hb = $('L-b');
H.B = stageB({ stashRed:true });
H.cp = [-28, -14].map(dy => { const r = el('rect', { x:1345, y:520 + dy, width:490, height:120, rx:16, fill:C.card2,
  stroke:C.E, 'stroke-width':3, opacity:0.4 }); hb.insertBefore(r, H.B.stash); return r; });
H.hg = htx(hb, 1660, 330, '⏳', 40, C.fg, { 'text-anchor':'middle' }); H.hg.removeAttribute('class');
// 이브 상자 오른쪽 위 작은 자물쇠 2개 (13 시작 배치)
H.sl = [1760, 1800].map(x => { const l = lockIcon(hb, C.P, x, 470, 0.4); gsap.set(l, { opacity:0 }); return l; });
// 이중 자물쇠 패킷 (공중선 위)
H.pk = [0, 1, 2].map(() => { const g = el('g', { opacity:0 }, hb);
  el('rect', { x:0, y:0, width:84, height:52, rx:12, fill:C.card2, stroke:C.P, 'stroke-width':3 }, g);
  lockIcon(g, C.P, 10, 8, 0.36); lockIcon(g, C.P, 46, 8, 0.36); gsap.set(g, { x:1440, y:174 }); return g; });
H.eB = el('path', { d:'M1590 340L1600 230', pathLength:1, fill:'none', stroke:C.qu, 'stroke-width':5, opacity:0, filter:'url(#glow)' }, hb);
H.eX = htx(hb, 1650, 300, '✕', 44, C.qu, { 'text-anchor':'middle', opacity:0 });
// G: S 128 (고스트 256) · P 192
H.G = gauge(128, 192);
H.R = rail(2024);
