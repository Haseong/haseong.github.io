(() => {
const X = [170, 590, 1010, 1430], W = 320, Y0 = 330, BL = X.map((x, b) => { const mid = b === 1 || b === 2, g = G(A1, x, Y0);
  box(g, 0, 0, W, 400, { fill:mid ? '#DCECEB' : C.white, stroke:mid ? T.loop : C.ink, lw:6 });
  g.L = [...Array(6)].map((_, i) => box(g, 26, 26 + i * 60, W - 52, 44, { fill:mid ? T.loop2 : '#BCC8D2', lw:3, rx:8 }));
  label('6', W / 2, 470, g, { size:56, fill:mid ? T.loop : T.layer }); pop(tl, g, 0.1 + b * 0.18, 0.5, 0.6); return g; });
[0, 1, 2].forEach(i => el('path', { d:`M${X[i] + W + 8} 530 L${X[i + 1] - 16} 530`, stroke:C.ink, 'stroke-width':6, 'marker-end':'url(#mk-ink)' }, A0));
const loop = el('path', { d:'M1330 310 C1330 120 590 120 590 310', fill:'none', stroke:T.loop, 'stroke-width':10, 'stroke-linecap':'round' }, A0); drawIn(tl, loop, B[2] - 0.5, 0.8);
const xn = label('×1', 960, 145, TOP, { size:110, fill:T.loop }); hide(xn);
label('STORED', 520, 930, A0, { size:46 }); const st = label('24', 520, 1040, A0, { size:120, fill:T.layer });
label('PASSED', 1400, 930, A0, { size:46 }); const ps = label('0', 1400, 1040, A0, { size:120, fill:T.loop });
const tok = el('circle', { cx:110, cy:530, r:28, fill:T.msg, stroke:C.ink, 'stroke-width':5 }, TOP); bob(tl, tok, 1, 3);
let p = 0; const go = (b, at, d) => { tl.to(tok, { attr:{ cx:X[b] + W / 2 }, duration:d * 0.35 }, at); BL[b].L.forEach((r, i) => glow(r, at + d * (0.2 + i * 0.1), T.msg, 0.15)); countTo(tl, ps, p, p + 6, at + d * 0.3, d * 0.6); p += 6; };
go(0, B[1], 2.2);
const span = (B[3] - B[2] - 0.2) / 3; fade(xn, B[2]);
for (let k = 0; k < 3; k++) { const at = B[2] + k * span; tl.set(xn, { textContent:'×' + (k + 1) }, at); tl.fromTo(xn, { scale:1.35, transformOrigin:'50% 50%' }, { scale:1, duration:0.35, immediateRender:false }, at);
  go(1, at, span * 0.4); go(2, at + span * 0.4, span * 0.4);
  if (k < 2) tl.to(tok, { attr:{ cy:190 }, duration:span * 0.09 }, at + span * 0.8).to(tok, { attr:{ cx:X[1] + W / 2 }, duration:span * 0.06 }, at + span * 0.88).to(tok, { attr:{ cy:530 }, duration:span * 0.06 }, at + span * 0.94); }
go(3, B[3], 2.4); tl.to(tok, { attr:{ cx:1820 }, duration:0.5 }, B[4] - 0.5);
[st, ps].forEach((e, i) => { for (let k = 0; k < 3; k++) tl.to(e, { scale:1.18, duration:0.3, yoyo:true, repeat:1, transformOrigin:'50% 60%' }, B[4] + i * 0.7 + k * 1.5); });
ps.textContent = '0'; finish(tl, DUR, CUES);
})();
