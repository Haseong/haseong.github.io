// parts.js — shared drawings: servers, desk computer, desk
function rack(p, x, y, s = 1) { const g = G(p, x, y), i = el('g', { transform:`scale(${s})` }, g); box(i, 0, 0, 150, 330, { fill:'#C5CFD8' }); g.led = [];
  for (let k = 0; k < 6; k++) { box(i, 14, 16 + k * 51, 122, 38, { fill:T.mem, lw:3, rx:5 }); g.led.push(el('circle', { cx:116, cy:35 + k * 51, r:7, fill:'#8FD0E0' }, i)); } return g; }
function pcBox(p, x, y, s = 1) { const g = G(p, x, y), i = el('g', { transform:`scale(${s})` }, g); g.r = box(i, 0, 0, 260, 110, { fill:'#F0DDB0', rx:16 }); for (let k = 0; k < 6; k++) el('path', { d:`M${120 + k * 20} 28 L${120 + k * 20} 82`, stroke:C.ink, 'stroke-width':5 }, i);
  g.led = el('circle', { cx:44, cy:55, r:13, fill:T.msg, stroke:C.ink, 'stroke-width':4 }, i); return g; }
const desk = (p, x, y, w) => { const g = G(p, x, y); box(g, 0, 0, w, 32, { fill:C.wood, rx:4 }); box(g, 50, 32, 28, 200, { fill:C.wood, rx:2 }); box(g, w - 78, 32, 28, 200, { fill:C.wood, rx:2 }); return g; };
const blink = (e, at, n, d = 0.4) => tl.to(e, { opacity:0.25, duration:d, repeat:n * 2 - 1, yoyo:true, stagger:0.07 }, at);
