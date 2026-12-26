(() => {
const N = 13, TX = 1190, RY = i => 110 + i * 64, rows = [];
for (let i = 0; i < N; i++) { const g = G(A1, TX, RY(i)); g.r = box(g, 0, 0, 600, 54, { fill:C.white, lw:3, rx:6 }); label(4180 + i, -20, 42, g, { size:40, anchor:'end', fill:C.soft });
  g.c = [...Array(10)].map((_, k) => box(g, 14 + k * 58, 10, 48, 34, { fill:T.table2, lw:2, rx:4 })); g.c.forEach((c, k) => c.setAttribute('opacity', 0.35 + ((i * 7 + k * 5) % 9) / 14)); hide(g); fade(g, 0.05 + i * 0.05, 1, 0.3); rows.push(g); }
label('TABLE', TX + 300, 1000, A0, { size:52, fill:T.table });
const W = ['레오', '나르도', '다', '빈치'], w = [150, 200, 110, 150]; let x = 90; const ch = W.map((s, i) => { const g = G(A2, x + w[i] / 2, 250); box(g, -w[i] / 2, -48, w[i], 96, { fill:'#F0DDB0' }); label(s, 0, 18, g, { size:50, cls:'ko', ls:0 }); pop(tl, g, 0.3 + i * 0.15, 0.4); x += w[i] + 22; return g; });
for (let k = 0; k < 3; k++) rows.forEach((g, i) => { if (i % 3 === k) glow(g.r, 1.3 + k * 0.5, T.table2, 0.25); });
const br = box(TOP, 254, 180, 520, 140, { fill:'none', stroke:T.msg, lw:9, rx:20 }); hide(br); fade(br, B[1], 1, 0.3); ch.slice(1).forEach((g, i) => bob(tl, g, B[1] + 0.3 + i * 0.3, 2, -10, 0.3));
const h = G(A1, 514, 580); box(h, -190, -95, 380, 190, { fill:T.table, rx:26 }); label('HASH', 0, 34, h, { size:96, fill:C.white }); pop(tl, h, 0.7, 0.5, 0.6);
const a1 = el('path', { d:'M514 335 L514 468', stroke:C.ink, 'stroke-width':8, 'marker-end':'url(#mk-ink)' }, A0), a2 = el('path', { d:'M514 685 L514 775', stroke:C.ink, 'stroke-width':8, 'marker-end':'url(#mk-ink)' }, A0);
const num = label('4187', 514, 910, A2, { size:150, fill:T.table }); hide(num);
const drop = at => { const d = el('circle', { cx:514, cy:340, r:24, fill:T.msg, stroke:C.ink, 'stroke-width':5 }, TOP); hide(d); tl.set(d, { opacity:1 }, at).to(d, { attr:{ cy:570 }, duration:0.6 }, at).to(d, { opacity:0, duration:0.1 }, at + 0.6); wiggle(tl, h, at + 0.6, 2, 3, 0.12); };
drop(B[2]); fade(num, B[2] + 1.3, 1, 0.3);
const link = el('path', { d:`M690 860 C900 860 860 ${RY(7) + 27} 1050 ${RY(7) + 27}`, fill:'none', stroke:T.msg, 'stroke-width':10, 'marker-end':'url(#mk-ink)' }, A0); hide(link); fade(link, B[3], 1, 0.1); drawIn(tl, link, B[3], 0.7);
tl.to(rows[7].r, { attr:{ fill:T.msg }, duration:0.3 }, B[3] + 0.7); rows.forEach((g, i) => { if (i !== 7) fade(g, B[3] + 0.7, 0.35, 0.4); });
const v = G(TOP, TX, RY(7)); [...Array(10)].forEach((_, k) => box(v, 14 + k * 58, 10, 48, 34, { fill:T.table, lw:2, rx:4 })); hide(v); fade(v, B[3] + 0.9, 1, 0.2); tl.to(v, { x:TX - 40, duration:0.4, yoyo:true, repeat:3 }, B[3] + 1.3);
for (let k = 0; k < 3; k++) { const at = B[4] + k * 1.7; drop(at); tl.to(num, { scale:1.15, duration:0.2, yoyo:true, repeat:1, transformOrigin:'50% 50%' }, at + 0.8); glow(rows[7].r, at + 1.1, C.white, 0.2); }
finish(tl, DUR, CUES);
})();
