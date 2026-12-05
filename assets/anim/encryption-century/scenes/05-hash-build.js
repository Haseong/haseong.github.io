// 05-hash: A 영역 — 깔때기·지문·두 번째 줄·충돌 카드 3장 (design/05-hash.md)
const H = { d1:[], d2:[], l2:[], cards:[] };
const D1 = '6606404268c9e1e1', D2 = '95661962429b8120', M2 = 'MEETATNINF';   // _CONTRACT §4 SHA-256 앞 16자
// 깔때기 (117,200)-(1223,200)-(860,296)-(480,296)
H.fun = el('path', { d:'M117 200H1223L860 296H480Z', fill:C.hash, 'fill-opacity':0.08, stroke:C.hash, 'stroke-width':3,
  'stroke-linejoin':'round', opacity:0 }, a0);
H.funT = txt(a0, 'SHA-256', 670, 260, C.hash, 34, { opacity:0 });
H.beam = el('path', { d:'M670 184V300', pathLength:1, fill:'none', stroke:gradL('gMH', C.MSG, C.hash), 'stroke-width':8,
  filter:'url(#glow)', opacity:0 }, a0);
for (let k = 0; k < 16; k++) {
  H.d1.push(letter(a2, D1[k], C.hash, 200 + k * 64, 316, { w:58, h:76, fs:36 }));
  H.d2.push(letter(a2, D2[k], C.hash, 200 + k * 64, 548, { w:58, h:76, fs:36 })); }
for (let i = 0; i < 10; i++) H.l2.push(letter(a2, M2[i], C.MSG, MX(i), 430));
H.len = txt(a1, '256 bit · 32 B', 1223, 430, C.hash, 28, { 'text-anchor':'end', opacity:0 });
H.ne = txt(a1, '≠', 140, 605, C.fg, 64, { opacity:0 });
H.tick = el('path', { d:'M670 514V544', stroke:C.hash, 'stroke-width':4, 'marker-end':'url(#ah)', opacity:0 }, a0);
gsap.set([...H.d1, ...H.d2, ...H.l2], { opacity:0 });

// 카드 3장 y660 h250 : 문서 두 장 → 지문 상자
function hcard(x, w, title, year, same) {
  const c = { g:el('g', { opacity:0 }, a1) }, cx = x + w / 2;
  c.box = el('rect', { x, y:660, width:w, height:250, rx:20, fill:C.card, stroke:C.line, 'stroke-width':3 }, c.g);
  txt(c.g, title, x + 24, 710, C.hash, 36, { 'text-anchor':'start' });
  c.yr = txt(c.g, year, x + w - 20, 708, C.dim, 24, { 'text-anchor':'end' });
  [730, 822].forEach((y, j) => { el('rect', { x:cx - 140, y, width:56, height:72, rx:8, fill:C.card2, stroke:C.MSG, 'stroke-width':3 }, c.g);
    for (let r = 0; r < 3; r++) el('rect', { x:cx - 130, y:y + 14 + r * 16, width:36, height:6, rx:3, fill:C.MSG, opacity:0.6 }, c.g); });
  c.ar = [766, 858].map((y, j) => el('path', { d:`M${cx - 76} ${y}L${cx + 14} ${same ? 811 : y}`, pathLength:1, fill:'none',
    stroke:gradL(`gh${x}${j}`, C.MSG, C.hash), 'stroke-width':4, 'marker-end':'url(#ah)' }, c.g));
  c.hb = (same ? [775] : [736, 828]).map(y => el('rect', { x:cx + 20, y, width:100, height:same ? 72 : 60, rx:10, fill:C.hash,
    'fill-opacity':0.15, stroke:C.hash, 'stroke-width':3 }, c.g));
  c.mark = txt(a2, same ? '✕' : '✓', cx + 70, same ? 828 : 885, same ? C.red : C.green, 56, { opacity:0 });
  H.cards.push(c); return c;
}
H.md5 = hcard(90, 350, 'MD5', '', true);
H.sha1 = hcard(470, 350, 'SHA-1', '', true);
H.sha2 = hcard(850, 380, 'SHA-2/3', '', false);
H.cnt = txt(a2, '', 715, 900, C.red, 26, { opacity:0 });
H.pk = pkt('6606…', C.hash); gsap.set(H.pk, { x:1660, y:230 });
