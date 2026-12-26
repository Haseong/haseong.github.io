(() => {
box(A0, 110, 130, 1040, 340, { fill:'#E4EAF0', stroke:T.mem, lw:7, rx:24 }); label('MEMORY', 630, 100, A0, { size:52, fill:T.mem });
box(A0, 110, 640, 1040, 330, { fill:'#EFE6DA', stroke:T.ssd, lw:7, rx:24 }); label('SSD', 630, 1045, A0, { size:52, fill:T.ssd });
const m = G(A1, 150, 170); box(m, 0, 0, 380, 260, { fill:'#BCC8D2' }); label('MODEL', 190, 150, m, { size:72 }); pop(tl, m, 0.1, 0.5, 0.6);
const t = G(A2, 570, 170); box(t, 0, 0, 540, 260, { fill:C.white, stroke:T.table }); const rw = [...Array(6)].map((_, i) => box(t, 16, 14 + i * 40, 508, 32, { fill:T.table2, lw:2, rx:5 })); pop(tl, t, 0.3, 0.5, 0.6); bob(tl, t, 1.2, 2);
const e = box(A1, 580, 180, 520, 240, { fill:'none', stroke:T.ok, lw:6, dash:'20 14' }); hide(e); tl.to(t, { y:675, duration:1.4, ease:'power2.inOut' }, B[1]); fade(e, B[1] + 1.4); blink(e, B[1] + 2, 1);
const W = ['레오', '나르도', '다', '빈치'], ch = W.map((s, i) => { const g = G(A2, 1310 + i * 145, 240); box(g, -66, -46, 132, 92, { fill:'#F0DDB0' }); label(s, 0, 16, g, { size:42, cls:'ko', ls:0 }); pop(tl, g, 0.5 + i * 0.1, 0.4); return g; });
const h = G(A1, 1530, 480); box(h, -130, -60, 260, 120, { fill:T.table }); label('HASH', 0, 24, h, { size:68, fill:C.white }); pop(tl, h, 0.9, 0.5, 0.6);
el('path', { d:'M1530 300 L1530 398', stroke:C.ink, 'stroke-width':7, 'marker-end':'url(#mk-ink)' }, A0);
const l = el('path', { d:'M1530 550 C1530 800 1400 810 1180 810', fill:'none', stroke:T.msg, 'stroke-width':9, 'marker-end':'url(#mk-ink)' }, A0); hide(l); fade(l, B[2] + 0.8, 1, 0.1); drawIn(tl, l, B[2] + 0.8, 1); ch.forEach((g, i) => bob(tl, g, B[2] + i * 0.2, 1, -14, 0.25)); wiggle(tl, h, B[2] + 0.4, 2, 4, 0.15);
const pick = [4, 1, 3]; pick.forEach((r, i) => tl.to(rw[r], { attr:{ fill:T.msg }, duration:0.3 }, B[2] + 1.8 + i * 0.4));
const kb = label('KB', 1530, 960, TOP, { size:150, fill:C.coin2 }); hide(kb); pop(tl, kb, B[3] + 1.4, 0.5); wiggle(tl, kb, B[3] + 2, 3, 4);
pick.forEach((r, i) => { const b = box(TOP, 586, 689 + r * 40, 508, 32, { fill:T.msg, lw:3, rx:5 }); hide(b); const at = B[3] + i * 0.7; tl.set(b, { opacity:1 }, at).to(b, { attr:{ y:225 + i * 56 }, duration:0.9 }, at); tl.to(b, { attr:{ x:300, width:200 }, duration:0.6 }, B[4] + 1.6 + i * 0.3).to(b, { opacity:0, duration:0.2 }, B[4] + 2.2 + i * 0.3); });
wiggle(tl, m, B[4] + 0.2, 3, 1, 0.2); bob(tl, m, B[4] + 2.6, 2);
finish(tl, DUR, CUES);
})();
