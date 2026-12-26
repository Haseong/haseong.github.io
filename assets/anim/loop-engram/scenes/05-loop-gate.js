(() => {
const f = G(A1, 110, 380); box(f, 0, 0, 300, 320, { fill:C.white, stroke:T.layer, lw:6 }); for (let i = 0; i < 5; i++) box(f, 26, 26 + i * 56, 248, 40, { fill:'#BCC8D2', lw:3, rx:8 }); label('FIRST', 150, 390, f, { size:48, fill:T.layer }); pop(tl, f, 0.05, 0.5, 0.6);
const P = [0, 1, 2].map(k => { const g = G(A1, 620 + k * 420, 380); box(g, 0, 0, 300, 320, { fill:'#DCECEB', stroke:T.loop, lw:6 }); g.L = [...Array(5)].map((_, i) => box(g, 26, 26 + i * 56, 248, 40, { fill:T.loop2, lw:3, rx:8 }));
  label('LOOP ' + (k + 1), 150, 390, g, { size:48, fill:T.loop }); pop(tl, g, 0.2 + k * 0.15, 0.5, 0.6); return g; });
// b1: drift grows
const dr = [0, 1, 2].map(k => { const a = 14 + k * 34, x = 620 + k * 420; let d = `M${x} 230`; for (let i = 1; i <= 10; i++) d += ` L${x + i * 30} ${230 + (i % 2 ? -a : a)}`; const e = el('path', { d, fill:'none', stroke:C.red, 'stroke-width':8, 'stroke-linejoin':'round' }, A2); drawIn(tl, e, 0.9 + k * 1.1, 0.9); fade(e, B[1], 0, 0.5); return e; });
// b2: first block output to every loop
const src = [0, 1, 2].map(k => { const x = 770 + k * 420, e = el('path', { d:`M260 370 C260 ${200 - k * 45} ${x} ${200 - k * 45} ${x} 356`, fill:'none', stroke:T.layer, 'stroke-width':8, 'marker-end':'url(#mk-ink)' }, A0); hide(e); fade(e, B[1] + 0.2 + k * 0.6, 1, 0.1); drawIn(tl, e, B[1] + 0.2 + k * 0.6, 0.8); P[k].L.forEach((r, i) => glow(r, B[1] + 1 + k * 0.7 + i * 0.08, '#BCC8D2')); return e; });
// gates between loops
const GT = [0, 1].map(k => { const x = 980 + k * 420, g = G(TOP, x, 540); el('path', { d:'M-54 0 L54 0', stroke:C.faint, 'stroke-width':14 }, g); g.p = el('path', { d:'M-54 0 L54 0', stroke:T.msg, 'stroke-width':14 }, g); hide(g.p);
  g.a = el('rect', { x:-9, y:-62, width:18, height:62, rx:5, fill:C.ink }, g); g.b = el('rect', { x:-9, y:0, width:18, height:62, rx:5, fill:C.ink }, g); hide(g); fade(g, B[3] - 0.3); return g; });
const MS = [0, 1].map(k => { const g = G(TOP, 770 + k * 420, 540); box(g, -46, -32, 92, 64, { fill:T.msg }); el('path', { d:'M-46 -28 L0 8 L46 -28', fill:'none', stroke:C.ink, 'stroke-width':5 }, g); hide(g); fade(g, B[2] + k * 0.8, 1, 0.3);
  tl.to(g, { y:780, duration:0.6 }, B[2] + 0.5 + k * 0.8).to(g, { x:980 + k * 420, y:860, duration:0.8 }, B[2] + 1.2 + k * 0.8); return g; });
const mt = label('MESSAGE', 1190, 960, A0, { size:50, fill:C.coin2 }); hide(mt); fade(mt, B[2] + 0.4);
label('GATE', 230, 900, A0, { size:50 }); box(A0, 330, 850, 400, 60, { fill:C.white }); const bar = box(A1, 338, 858, 0, 44, { fill:T.msg, lw:0, rx:4 }), pc = label('0', 530, 990, A0, { size:80, fill:C.coin2 });
MS.forEach((g, k) => { tl.to(g, { y:690, duration:0.5 }, B[3] + 0.3 + k * 0.3); bob(tl, g, B[3] + 1 + k * 0.3, 4, 18, 0.5); });
GT.forEach((g, k) => { wiggle(tl, g, B[3] + 0.6 + k * 0.3, 3, 3, 0.2); const at = B[4] + k * 0.4; tl.to(g.a, { attr:{ y:-104 }, duration:2.6, ease:'none' }, at).to(g.b, { attr:{ y:42 }, duration:2.6, ease:'none' }, at); fade(g.p, at + 0.6, 1, 2);
  tl.to(MS[k], { x:980 + k * 420, y:540, scale:0.6, duration:1 }, at + 1.2).to(MS[k], { x:1190 + k * 420, duration:1 }, at + 2.4); P[k + 1].L.forEach((r, i) => tl.to(r, { attr:{ fill:'#E8D3A0' }, duration:0.4 }, at + 3.1 + i * 0.1)); });
tl.to(bar, { attr:{ width:230 }, duration:3, ease:'none' }, B[4]); countTo(tl, pc, 0, 0.6, B[4], 3, v => v < 0.05 ? '0' : v.toFixed(1)); [pc].forEach(hide);
finish(tl, DUR, CUES);
})();
