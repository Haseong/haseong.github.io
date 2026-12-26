(() => {
const panel = (x, name, unit, a, b, max, col, at) => { const g = G(A1, x, 0); box(g, 0, 110, 830, 860, { fill:C.paper, rx:24 }); label(name, 415, 232, g, { size:66, fill:col }); label(unit, 415, 288, g, { size:40, fill:C.soft, cls:'num' });
  const H = 480, base = 850; el('path', { d:`M70 ${base} L760 ${base}`, stroke:C.ink, 'stroke-width':6 }, g);
  [[a, 'MEMORY', T.layer, 120], [b, 'SSD', T.ssd, 470]].forEach(([v, n, c, bx], i) => { const r = el('rect', { x:bx, y:base, width:240, height:0, fill:c, stroke:C.ink, 'stroke-width':5 }, g), h = H * v / max, t = label('', bx + 120, base - h - 24, g, { size:88, fill:c }); label(n, bx + 120, 920, g, { size:46 });
    tl.to(r, { attr:{ y:base - h, height:h }, duration:1.3, ease:'power2.out' }, at + i * 1.5); countTo(tl, t, 0, v, at + i * 1.5, 1.3, z => z < 0.05 ? '' : z.toFixed(1)); }); pop(tl, g, 0.1 + (x > 900 ? 0.3 : 0), 0.5, 0.8); return g; };
const p = panel(90, 'MEMORY USE', 'GiB', 32.7, 21.8, 34, T.mem, B[1]), q = panel(1000, 'SPEED', 'tok/s', 56.8, 54.8, 59, T.loop, B[2]); bob(tl, p, 1, 2, -8, 0.4); bob(tl, q, 1.3, 2, -8, 0.4);
[['−1/3', 505, T.ok], ['−3.5%', 1415, C.soft]].forEach(([s, x, c], i) => { const g = G(TOP, x, 74); box(g, -170, -62, 340, 124, { fill:C.white, stroke:c, lw:7, rx:30 }); label(s, 0, 32, g, { size:92, fill:c }); hide(g); pop(tl, g, B[3] + 0.2 + i * 1.6, 0.5); wiggle(tl, g, B[3] + 0.9 + i * 1.6, 3, 4); });
finish(tl, DUR, CUES);
})();
