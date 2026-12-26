// theme.js — fixed meaning per colour in every scene. Red is only for problems.
const T = { layer:'#5C7187', loop:'#1F6E72', loop2:'#A9CFCF', msg:'#D99A2B', table:'#7A5CA6', table2:'#D6CBE6',
  mem:'#2D425A', ssd:'#8A6B4A', ok:'#3E993B' };
const SC_ID = location.pathname.split('/').pop().replace('.html', '');
const LINES = window.SCRIPT[SC_ID];
const sec = s => Math.max(2.4, Math.round((s.match(/[가-힣0-9A-Za-z]/g) || []).length / 6.5 * 10) / 10);
const B = []; let _t = 0; LINES.forEach(s => { B.push(+_t.toFixed(2)); _t += sec(s) + 0.4; });
const DUR = +(_t - 0.4 + 1.5).toFixed(2), CUES = LINES.map((s, i) => [B[i], s]);
const A0 = $('L-a0'), A1 = $('L-a1'), A2 = $('L-a2'), TOP = $('L-top');
const tl = gsap.timeline({ paused:true }); B.forEach((t, i) => tl.addLabel('b' + (i + 1), t));
const box = (p, x, y, w, h, o = {}) => el('rect', { x, y, width:w, height:h, rx:o.rx == null ? 12 : o.rx, fill:o.fill || C.paper,
  stroke:o.stroke || C.ink, 'stroke-width':o.lw == null ? 5 : o.lw, 'stroke-dasharray':o.dash || 'none' }, p);
const G = (p, x = 0, y = 0) => put(el('g', {}, p), x, y);
const fade = (e, at, v = 1, d = 0.5) => tl.to(e, { opacity:v, duration:d }, at);
const hide = e => gsap.set(e, { opacity:0 });
const glow = (r, at, col, d = 0.18) => tl.to(r, { attr:{ fill:col }, duration:d, yoyo:true, repeat:1 }, at);
// vertical memory gauge; g.to(at, fraction, dur)
function gauge(p, x, y, w, h, name, col) { const g = G(p, x, y);
  box(g, 0, 0, w, h, { fill:C.white }); const f = el('rect', { x:8, y:h - 8, width:w - 16, height:0, rx:6, fill:col }, g);
  label(name, w / 2, h + 56, g, { size:44 }); g.fill = f;
  g.to = (at, v, d = 0.8) => tl.to(f, { attr:{ y:8 + (h - 16) * (1 - v), height:(h - 16) * v }, duration:d, ease:'power2.inOut' }, at);
  return g; }
