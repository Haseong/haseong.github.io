(() => {
const N = 10, X = i => 175 + i * 174, Y = i => 640 - i * 38, S = [];
for (let i = 0; i < N; i++) { const g = G(A1, X(i), Y(i)); g.r = el('circle', { cx:0, cy:0, r:58, fill:C.white, stroke:C.ink, 'stroke-width':5 }, g);
  label(i + 1, 0, 20, g, { size:58 }); S.push(g); pop(tl, g, 0.05 + i * 0.07, 0.4);
  if (i) el('path', { d:`M${X(i - 1) + 62} ${Y(i - 1) - 12} L${X(i) - 72} ${Y(i) + 14}`, stroke:T.layer, 'stroke-width':6, 'marker-end':'url(#mk-ink)' }, A0); }
label('SERIAL REASONING', 420, 120, A0, { size:60, fill:T.loop });
['FUNCTION', 'FILE', 'PERSON', 'TEAM'].forEach((w, i) => { const at = B[1] + 0.2 + i * 1.1, t = label(w, X(i), Y(i) + 116, A1, { size:38 }); hide(t); fade(t, at, 1, 0.3); fade(t, B[2], 0, 0.4); glow(S[i].r, at, T.msg, 0.4); });
glow(S[0].r, 0.9, T.msg, 0.4); glow(S[1].r, 1.7, T.msg, 0.4); glow(S[2].r, 2.5, T.msg, 0.4);
label('LOOPS', 190, 860, A0, { size:50 }); const n = label('×1', 190, 985, A0, { size:120, fill:T.loop });
label('COMPUTE', 540, 860, A0, { size:50, anchor:'start' }); box(A0, 540, 890, 1240, 80, { fill:C.white }); const c = box(A1, 548, 898, 122, 64, { fill:T.layer, lw:0, rx:6 });
const step = (k, at) => { tl.set(n, { textContent:'×' + k }, at); tl.to(S[k - 1].r, { attr:{ fill:T.loop2, stroke:T.loop }, duration:0.35 }, at); tl.to(c, { attr:{ width:122.4 * k }, duration:0.4 }, at);
  tl.to(S[k - 1], { scale:1.2, duration:0.2, yoyo:true, repeat:1, transformOrigin:'50% 50%' }, at); };
step(1, B[2]); step(2, B[2] + 1.2); step(3, B[2] + 2.4); for (let k = 4; k <= 10; k++) step(k, B[3] + (k - 4) * 0.55);
for (let i = 0; i < 4; i++) glow(c, B[4] + i * 0.6, T.msg, 0.28);
tl.set(n, { textContent:'×3' }, B[5]); S.slice(3).forEach((g, i) => tl.to(g.r, { attr:{ fill:C.white, stroke:C.faint }, duration:0.4 }, B[5] + i * 0.06)); tl.to(c, { attr:{ width:367 }, duration:0.8 }, B[5]);
const lk = G(TOP, 330, 930); box(lk, -30, 0, 60, 48, { fill:T.msg }); el('path', { d:'M-18 0 L-18 -22 A18 18 0 0 1 18 -22 L18 0', fill:'none', stroke:C.ink, 'stroke-width':7 }, lk); hide(lk); fade(lk, B[5] + 0.4);
const mi = label('MINI', X(1), Y(1) - 120, TOP, { size:56, fill:T.loop }); hide(mi); fade(mi, B[5] + 0.4);
S.slice(0, 3).forEach((g, i) => { for (let k = 0; k < 3; k++) tl.to(g, { scale:1.12, duration:0.3, yoyo:true, repeat:1, transformOrigin:'50% 50%' }, B[5] + 1.2 + k * 1.8 + i * 0.3); });
finish(tl, DUR, CUES);
})();
