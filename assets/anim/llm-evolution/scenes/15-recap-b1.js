// 15-recap: 요소 생성 1 — 아이콘 15개 (00~14 핵심 그림 축소)
const E = { ic:[], icBd:[], num:[], ins:[], dots:[], icx:i => 94 + 78 * i };
const A0 = $('L-a0'), A1 = $('L-a1'), A2 = $('L-a2'), B = $('L-b'), TOP = $('L-top');
const tx = (p, t, x, y, c, fs, a = 'start', o = 1) => { const e = el('text', { x, y, fill:c, 'font-size':fs, class:'mono', 'text-anchor':a, opacity:o }, p); e.textContent = t; return e; };
const R_ = (p, x, y, w, h, f, o = {}) => el('rect', Object.assign({ x, y, width:w, height:h, rx:3, fill:f }, o), p);
const L_ = (p, x1, y1, x2, y2, s, w = 2.5) => el('line', { x1, y1, x2, y2, stroke:s, 'stroke-width':w }, p);
const DRAW = [
  g => { for (let k = 0; k < 3; k++) { R_(g, 6 + k * 22, 26, 16, 18, 'none', { stroke:C.cyan, 'stroke-width':2.5 }); if (k < 2) L_(g, 22 + k * 22, 35, 28 + k * 22, 35, C.fg); } },
  g => { const P = [[14,18],[56,18],[14,52],[56,52]]; P.forEach((a, i) => P.slice(i + 1).forEach(b => L_(g, a[0], a[1], b[0], b[1], C.cyan, 2)));
         P.forEach((a, i) => el('circle', { cx:a[0], cy:a[1], r:6, fill:WC[i] }, g)); },
  g => { for (let k = 0; k < 3; k++) R_(g, 6 + k * 18, 26, 14, 18, WC[k], { opacity:0.8 }); R_(g, 60, 22, 4, 26, C.cyan); },
  g => { for (let k = 0; k < 4; k++) { R_(g, 8 + k * 15, 14, 11, 20, C.K); R_(g, 8 + k * 15, 37, 11, 20, C.V); } },
  g => { R_(g, 8, 18, 54, 14, C.white, { opacity:0.8 }); R_(g, 8, 42, 54, 10, C.vio); },
  g => { for (let k = 0; k < 3; k++) R_(g, 14 + k * 3, 14 + k * 12, 42 - k * 6, 10, 'none', { stroke:C.red, 'stroke-width':2.5 }); L_(g, 20, 56, 50, 56, C.red, 3); },
  g => { for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) R_(g, 8 + c * 14, 12 + r * 16, 11, 12, (r + c) % 3 ? C.vio : C.card, { stroke:C.vio, 'stroke-width':1.5 }); },
  g => { for (let k = 0; k < 4; k++) { el('circle', { cx:12 + k * 15, cy:16, r:5, fill:C.cyan }, g); L_(g, 12 + k * 15, 21, 35, 44, C.dim, 2); } R_(g, 26, 44, 18, 16, C.K); },
  g => { R_(g, 6, 14, 22, 42, C.K, { opacity:0.6 }); L_(g, 30, 35, 40, 35, C.fg); R_(g, 44, 26, 18, 18, C.vio); },
  g => { for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) R_(g, 10 + c * 18, 10 + r * 18, 14, 14, r === c ? C.steel : C.line); },
  g => { el('circle', { cx:44, cy:18, r:9, fill:'none', stroke:C.steel, 'stroke-width':3 }, g); R_(g, 34, 30, 20, 28, 'none', { stroke:C.steel, 'stroke-width':3 });
         el('circle', { cx:18, cy:34, r:6, fill:'none', stroke:C.pink, 'stroke-width':3 }, g); R_(g, 12, 42, 12, 16, 'none', { stroke:C.pink, 'stroke-width':3 }); },
  g => { R_(g, 10, 30, 50, 30, 'none', { stroke:C.steel, 'stroke-width':3 }); el('circle', { cx:24, cy:18, r:8, fill:'none', stroke:C.steel, 'stroke-width':3 }, g);
         el('circle', { cx:48, cy:18, r:7, fill:'none', stroke:C.pink, 'stroke-width':3 }, g); },
  g => { R_(g, 10, 8, 50, 54, C.card, { stroke:C.cyan, 'stroke-width':2 }); for (let k = 0; k < 6; k++) R_(g, 16, 14 + k * 8, 38, 4, WC[k]); },
  g => { tx(g, 'Δ', 35, 48, C.V, 40, 'middle'); },
  g => { for (let k = 0; k < 3; k++) R_(g, 8, 12 + k * 17, 36, 12, 'url(#hatch)'); el('path', { d:'M46 22 C64 22 64 48 46 48', fill:'none', stroke:C.cyan, 'stroke-width':3.5, 'marker-end':'url(#ahc)' }, g); },
];
for (let i = 0; i < 15; i++) {
  const g = el('g', { opacity:0 }, A1);
  E.icBd.push(el('rect', { x:0, y:0, width:70, height:70, rx:12, fill:C.card2, stroke:C.line, 'stroke-width':2 }, g));
  DRAW[i](g); gsap.set(g, { x:E.icx(i), y:150 }); E.ic.push(g);
  E.num.push(tx(A1, String(i).padStart(2, '0'), E.icx(i) + 35, 250, C.mute, 22, 'middle', 0));
}
E.sel = el('rect', { x:-6, y:-6, width:82, height:82, rx:16, fill:'none', stroke:C.cyan, 'stroke-width':4, opacity:0 }, TOP);
gsap.set(E.sel, { x:E.icx(0), y:150 });
