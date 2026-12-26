(() => {
const m1 = gauge(A1, 90, 190, 130, 660, 'MEMORY', T.layer), m2 = gauge(A1, 1700, 190, 130, 660, 'MEMORY', T.loop);
const stack = (x, n, col, h, gap) => [...Array(n)].map((_, i) => box(A1, x, 850 - (i + 1) * gap + (gap - h), 400, h, { fill:col, lw:n > 30 ? 2 : 3, rx:4 }));
const L = stack(290, 48, '#BCC8D2', 11, 13.75), R = stack(1230, 24, T.loop2, 11, 13.75);
label('48', 490, 150, A0, { size:110, fill:T.layer }); label('24', 1430, 150, A0, { size:110, fill:T.loop });
label('STORED', 490, 910, A0, { size:44 }); label('STORED', 1430, 910, A0, { size:44 });
[...L, ...R].forEach(hide); L.forEach((r, i) => fade(r, 0.1 + i * 0.02, 1, 0.2)); R.forEach((r, i) => fade(r, 0.3 + i * 0.03, 1, 0.2));
m1.to(B[1], 0.94, 2); m2.to(B[2], 0.47, 1.4);
const lp = el('path', { d:'M1220 610 C1090 610 1090 770 1220 770', fill:'none', stroke:T.loop, 'stroke-width':10, 'marker-end':'url(#mk-ink)' }, A0); hide(lp); fade(lp, B[2] + 0.4);
const x3 = label('×3', 1050, 710, A0, { size:80, fill:T.loop }); hide(x3); fade(x3, B[2] + 0.6);
label('DEPTH', 850, 330, A0, { size:50 }); const d1 = label('0', 770, 460, A0, { size:110, fill:T.layer }), d2 = label('0', 940, 460, A0, { size:110, fill:T.loop });
const eq = label('=', 855, 455, A0, { size:90 }); hide(eq); fade(eq, B[3]);
// bottom-up order: 6 once, middle 12 three times, 6 once
const seq = [...Array(6).keys()]; for (let k = 0; k < 3; k++) for (let i = 6; i < 18; i++) seq.push(i); for (let i = 18; i < 24; i++) seq.push(i);
const run = (at, d, a, b) => seq.forEach((r, i) => { const t = at + i * d / 48; if (a) glow(L[i], t, T.msg, 0.08); if (b) glow(R[r], t, T.msg, 0.08); });
run(B[1] + 0.2, 2.4, 1, 0); countTo(tl, d1, 0, 48, B[1] + 0.2, 2.4); run(B[2] + 0.2, 2.6, 0, 1); countTo(tl, d2, 0, 48, B[2] + 0.2, 2.6);
run(B[3], 3, 1, 1); [m1, m2].forEach((m, i) => bob(tl, m, B[3] + 0.4 + i * 0.5, 2, -12, 0.35));
label('COMPUTE', 855, 690 + 130, A0, { size:44 }); const c1 = box(A0, 740, 850, 0, 34, { fill:T.layer, lw:0, rx:4 }), c2 = box(A0, 740, 896, 0, 34, { fill:T.loop, lw:0, rx:4 });
[c1, c2].forEach(c => tl.to(c, { attr:{ width:230 }, duration:3, ease:'none' }, B[4])); run(B[4], 3, 1, 1); run(B[4] + 3.4, 2.6, 1, 1);
finish(tl, DUR, CUES);
})();
