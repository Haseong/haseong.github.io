(() => {
const g = G(A1), L = [], X = 420, W = 620, H = 54, Y = i => 860 - i * 68;
for (let i = 0; i < 11; i++) { const r = box(g, X, Y(i), W, H, { fill:i < 6 ? '#BCC8D2' : '#D3DBE1' }); L.push(r); if (i > 5) hide(r); }
label('LAYERS', 250, 900, A0, { size:50 }); const n = label('6', 250, 830, A0, { size:130, fill:T.layer });
const m = gauge(A1, 1330, 180, 220, 700, 'MEMORY', T.layer); m.to(0, 0.42, 0.8);
const cap = el('path', { d:'M1300 250 L1580 250', stroke:C.red, 'stroke-width':8, 'stroke-dasharray':'20 14' }, TOP); hide(cap);
const capT = label('LIMIT', 1660, 266, TOP, { size:48, fill:C.red }); hide(capT);
L.slice(0, 6).forEach((r, i) => pop(tl, r, 0.1 + i * 0.12, 0.4, 0.6));
const tok = el('circle', { cx:X + W / 2, cy:965, r:26, fill:T.msg, stroke:C.ink, 'stroke-width':5 }, TOP);
const pass = (at, k, st) => { tl.set(tok, { attr:{ cy:965 }, opacity:1 }, at);
  for (let i = 0; i < k; i++) { tl.to(tok, { attr:{ cy:Y(i) + H / 2 }, duration:st * 0.8 }, at + i * st); glow(L[i], at + i * st + st * 0.5, T.msg); }
  tl.to(tok, { attr:{ cy:Y(k - 1) - 46 }, duration:st }, at + k * st); };
pass(1.3, 6, 0.35); pass(B[1], 6, 0.5);
for (let i = 6; i < 11; i++) { const at = B[2] + 0.3 + (i - 6) * 0.65; tl.fromTo(L[i], { opacity:0, y:-70 }, { opacity:1, y:0, duration:0.45, ease:'power2.out' }, at);
  tl.call(() => {}, [], at); }
countTo(tl, n, 6, 11, B[2] + 0.3, 3); m.to(B[2] + 0.4, 0.68, 3);
pass(B[3], 11, 0.2); m.to(B[3], 0.9, 2.2); fade(cap, B[3] + 0.6); fade(capT, B[3] + 0.6);
tl.to(m.fill, { attr:{ fill:C.red }, duration:0.4 }, B[4]); wiggle(tl, m, B[4] + 0.2, 5, 1.2, 0.2);
tl.to(L.slice(8), { attr:{ stroke:C.red, 'stroke-dasharray':'14 10' }, duration:0.4 }, B[4]); bob(tl, tok, B[4], 4);
finish(tl, DUR, CUES);
})();
