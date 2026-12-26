// props2.js — 소품 2: 배·성·대포·바다·톨게이트·가게·자물쇠·체크/엑스. (0,0) 기준 그룹
// 상선: 수면 기준 (0,0) 중앙, 길이 ~300. g.sail 돛 그룹(접기 가능), g.cargo 화물
function ship(p, o = {}) {
  const g = el('g', {}, p);
  el('path', { d:'M-150 -40 L150 -40 L118 10 L-118 10 Z', fill:o.hull || C.wood, stroke:C.ink, 'stroke-width':LW, 'stroke-linejoin':'round' }, g);
  ln(g, 'M-130 -22 L130 -22', { w:3 });
  g.cargo = el('g', {}, g);
  [[-96, C.wood], [-40, C.stone], [16, C.wood]].forEach(([x, f]) =>
    el('rect', { x, y:-84, width:50, height:44, fill:f, stroke:C.ink, 'stroke-width':4 }, g.cargo));
  ln(g, 'M40 -40 L40 -260', { w:6 }); ln(g, 'M-50 -40 L-50 -200', { w:6 });
  g.sail = el('g', {}, g);
  el('path', { d:'M46 -250 Q120 -180 46 -110 Z', fill:C.sail, stroke:C.ink, 'stroke-width':4 }, g.sail);
  el('path', { d:'M-44 -190 Q16 -140 -44 -90 Z', fill:C.sail, stroke:C.ink, 'stroke-width':4 }, g.sail);
  el('path', { d:'M40 -260 L72 -250 L40 -240 Z', fill:o.flag || C.arrow }, g);
  return g;
}
// 바다 띠: y 수면, 정적 물결선 (움직이지 않음)
function sea(p, y = 760, x0 = 0, x1 = 1920, h = 320) { const g = el('g', {}, p);
  el('rect', { x:x0, y, width:x1 - x0, height:h, fill:C.sea }, g);
  for (let k = 0; k < 4; k++) { let d = ''; const yy = y + 40 + k * 64;
    for (let x = x0 + 60 + (k % 2) * 90; x < x1 - 60; x += 180) d += `M${x} ${yy} q22 -14 44 0 q22 14 44 0 `;
    ln(g, d, { stroke:C.sea2, w:4 }); }
  return g; }
// 언덕 위 성: 바닥 중앙 (0,0), 폭 ~320. g.cannon 대포(포구 왼쪽, 회전 기준 (−40,−150))
function castle(p) { const g = el('g', {}, p);
  el('path', { d:'M-220 0 Q-120 -120 0 -120 Q140 -120 240 0 Z', fill:C.vest2, stroke:C.ink, 'stroke-width':LW }, g);
  const S = { fill:C.stone, stroke:C.ink, 'stroke-width':LW, 'stroke-linejoin':'round' };
  el('rect', { x:-110, y:-260, width:220, height:150, ...S }, g);
  for (let k = 0; k < 6; k++) el('rect', { x:-110 + k * 40, y:-284, width:24, height:28, ...S }, g);
  el('rect', { x:-160, y:-330, width:70, height:220, ...S }, g); el('path', { d:'M-170 -330 L-125 -400 L-80 -330 Z', fill:C.plat, stroke:C.ink, 'stroke-width':LW }, g);
  el('rect', { x:90, y:-310, width:60, height:200, ...S }, g); el('path', { d:'M80 -310 L120 -372 L160 -310 Z', fill:C.plat, stroke:C.ink, 'stroke-width':LW }, g);
  el('path', { d:'M-24 -110 L-24 -160 Q0 -186 24 -160 L24 -110 Z', fill:C.ink }, g);
  g.cannon = el('g', {}, g);
  el('rect', { x:-150, y:-164, width:110, height:28, rx:12, fill:C.ink }, g.cannon);
  el('circle', { cx:-50, cy:-136, r:18, fill:C.wood, stroke:C.ink, 'stroke-width':4 }, g.cannon);
  return g; }
// 톨게이트(차단봉): 기둥 바닥 (0,0). g.bar 회전(기준 (0,−150)). 0 = 닫힘(수평), −80 = 열림
function gate(p, len = 300, col = C.plat) { const g = el('g', {}, p);
  el('rect', { x:-30, y:-190, width:60, height:190, rx:8, fill:col, stroke:C.ink, 'stroke-width':LW }, g);
  el('rect', { x:-18, y:-176, width:36, height:30, rx:4, fill:C.white, stroke:C.ink, 'stroke-width':3 }, g);
  g.bar = el('g', {}, g);
  el('rect', { x:24, y:-160, width:len, height:22, rx:11, fill:C.white, stroke:C.ink, 'stroke-width':4 }, g.bar);
  for (let x = 60; x < len; x += 70) el('rect', { x, y:-158, width:32, height:18, fill:C.red }, g.bar);
  return g; }
function gateTo(tl, g, deg, at, d = 0.5) { tl.to(g.bar, { rotation:deg, svgOrigin:'0 -150', duration:d, ease:'power2.inOut' }, at); }
// 가게/항구 창고(지붕+문): 바닥 중앙 (0,0), w×h
function shop(p, w = 260, h = 220, roof = C.arrow, txt) { const g = el('g', {}, p);
  el('rect', { x:-w / 2, y:-h, width:w, height:h, fill:C.paper2, stroke:C.ink, 'stroke-width':LW }, g);
  el('path', { d:`M${-w / 2 - 24} ${-h} L0 ${-h - 90} L${w / 2 + 24} ${-h} Z`, fill:roof, stroke:C.ink, 'stroke-width':LW, 'stroke-linejoin':'round' }, g);
  el('rect', { x:-36, y:-110, width:72, height:110, fill:C.wood, stroke:C.ink, 'stroke-width':4 }, g);
  if (txt) label(txt, 0, -h + 56, g, { size:40 }); return g; }
// 자물쇠: 중심 (0,0). g.shackle 고리
function lock(p, s = 1, col = C.red) { const g = el('g', {}, p);
  g.shackle = ln(g, 'M-26 -20 L-26 -46 Q0 -80 26 -46 L26 -20', { w:10, stroke:C.ink });
  el('rect', { x:-42, y:-22, width:84, height:70, rx:10, fill:col, stroke:C.ink, 'stroke-width':LW }, g);
  el('circle', { cx:0, cy:8, r:9, fill:C.ink }, g); gsap.set(g, { scale:s }); return g; }
// 체크/엑스 도장: 중심 (0,0)
function mark(p, ok = true, s = 1) { const g = el('g', {}, p);
  el('circle', { cx:0, cy:0, r:40, fill:ok ? C.cash : C.red, stroke:C.ink, 'stroke-width':4 }, g);
  ln(g, ok ? 'M-18 2 L-4 16 L20 -14' : 'M-15 -15 L15 15 M15 -15 L-15 15', { w:9, stroke:C.white });
  gsap.set(g, { scale:s }); return g; }
// 문서/증표(위임장): 왼쪽 위 (0,0)
function doc(p, w = 180, h = 230, col = C.white) { const g = el('g', {}, p);
  el('path', { d:`M0 0 L${w - 40} 0 L${w} 40 L${w} ${h} L0 ${h} Z`, fill:col, stroke:C.ink, 'stroke-width':LW, 'stroke-linejoin':'round' }, g);
  for (let k = 0; k < 4; k++) ln(g, `M24 ${70 + k * 36} L${w - 30} ${70 + k * 36}`, { w:4, stroke:C.faint });
  return g; }
