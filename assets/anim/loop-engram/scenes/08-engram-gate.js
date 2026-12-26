(() => {
const lane = (y, ctx, fits, at) => { const w = ctx.length * 52 + 60, c = G(A1, 90, y); box(c, 0, -56, 500, 112, { fill:C.white }); label(ctx, 250, 20, c, { size:50, cls:'ko', ls:0 }); pop(tl, c, 0.1 + (y > 500 ? 0.3 : 0), 0.4);
  const k = G(A2, 700, y); box(k, -85, -56, 170, 112, { fill:'#F0DDB0' }); label('사과', 0, 20, k, { size:58, cls:'ko', ls:0 }); pop(tl, k, 0.6 + (y > 500 ? 0.3 : 0), 0.4); wiggle(tl, k, 1.6, 3, 5);
  el('path', { d:`M610 ${y} L625 ${y} M1090 ${y} L1450 ${y}`, stroke:C.faint, 'stroke-width':16 }, A0); const flow = el('path', { d:`M1090 ${y} L1450 ${y}`, stroke:T.table, 'stroke-width':20 }, A0); hide(flow);
  const v = G(A2, 965, y); [0, 1, 2, 3].forEach(i => box(v, -110 + i * 56, -28, 48, 56, { fill:T.table, lw:3, rx:5 }));
  const out = box(A1, 1470, y - 110, 330, 220, { fill:C.white }), mt = label('MODEL', 1635, y + 170, A0, { size:42 }), res = [0, 1, 2, 3].map(i => box(A2, 1500 + i * 70, y - 45, 60, 90, { fill:'#BCC8D2', lw:3, rx:6 }));
  const g = G(TOP, 1270, y); g.a = el('rect', { x:-15, y:-105, width:30, height:105, rx:6, fill:C.ink }, g); g.b = el('rect', { x:-15, y:0, width:30, height:105, rx:6, fill:C.ink }, g); const cm = el('path', { d:`M340 ${y - 64} C340 ${y - 190} 1270 ${y - 210} 1270 ${y - 118}`, fill:'none', stroke:T.msg, 'stroke-width':8, 'marker-end':'url(#mk-ink)' }, A0); hide(cm); fade(cm, B[2], 1, 0.1); drawIn(tl, cm, B[2], 1.2); wiggle(tl, g, B[2] + 1.3, 3, 3, 0.2);
  tl.fromTo(v, { x:1160, opacity:0 }, { x:965, opacity:1, duration:0.8 }, B[1] + (y > 500 ? 0.5 : 0)); bob(tl, v, B[1] + 1.6, 3);
  if (fits) { tl.to(g.a, { attr:{ y:-165 }, duration:0.6 }, at).to(g.b, { attr:{ y:60 }, duration:0.6 }, at); fade(flow, at + 0.5, 1, 0.3); tl.to(v, { x:1640, duration:1 }, at + 0.7).to(v, { opacity:0, duration:0.2 }, at + 1.7); res.forEach((r, i) => tl.to(r, { attr:{ fill:T.table }, duration:0.3 }, at + 1.6 + i * 0.12)); }
  else { tl.to(v, { x:1130, duration:0.6 }, at).to(v, { x:1100, duration:0.2, yoyo:true, repeat:3 }, at + 0.6).to(v, { opacity:0.25, duration:0.5 }, at + 1.5); tl.to([g.a, g.b], { attr:{ fill:C.red }, duration:0.3 }, at + 0.5); }
  const n = label(fits ? '1' : '0', 1370, y + 92, TOP, { size:64, fill:fits ? T.ok : C.red }); hide(n); fade(n, at + 0.6); };
label('CONTEXT', 340, 110, A0, { size:46 }); label('TABLE', 965, 110, A0, { size:46, fill:T.table }); label('GATE', 1270, 110, A0, { size:46 });
lane(330, '과수원에서 딴', 1, B[3]); lane(780, '늦어서 미안,', 0, B[4]);
finish(tl, DUR, CUES);
})();
