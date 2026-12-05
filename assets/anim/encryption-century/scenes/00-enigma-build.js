// 00-enigma: A 영역 요소 (design/00-enigma.md 좌표 그대로)
let c0; const E = { pt:[], ct:[], rot:[], win:[], strip:[], wire3:[], paths:[], lampT:[], keyT:[], hdr:[], arcs:[], drums:[] };
const a0 = $('L-a0'), a1 = $('L-a1'), a2 = $('L-a2'), LT = $('L-top'), defs = document.querySelector('defs');

// 평문 줄 y100 · 암호문 틀 y800
for (let i = 0; i < 10; i++) {
  E.pt.push(letter(a2, MSG[i], C.MSG, MX(i), 100));
  c0 = letter(a2, '', C.CI, MX(i), 800, { dash:1 }); const c = letter(a2, CIPH[i], C.CI, MX(i), 800); c._dash = c0;
  gsap.set(c, { opacity:0 }); E.ct.push(c);
}
E.cur = el('rect', { x:-5, y:-5, width:106, height:94, rx:16, fill:'none', stroke:C.fg, 'stroke-width':4, opacity:0 }, LT);
gsap.set(E.cur, { x:MX(0), y:100 });

// 기계: 반사판 · 회전자 I II III · 입구판
E.mach = el('g', {}, a0);
E.ukw = el('rect', { x:UKW, y:RY0, width:70, height:RH, rx:14, fill:C.card, stroke:C.line, 'stroke-width':3 }, E.mach);
for (let k = 0; k < 13; k++) { const y1 = CY(k), y2 = CY(AZ.indexOf(REFL[k]));
  if (AZ.indexOf(REFL[k]) > k) el('path', { d:`M${UKW + 70} ${y1}H${UKW + 34 - k * 1.6}V${y2}H${UKW + 70}`, fill:'none',
    stroke:C.line, 'stroke-width':2 }, E.mach); }
ORD.forEach((r, i) => {
  const g = el('g', {}, E.mach);
  E.rot.push(el('rect', { x:RX[i], y:RY0, width:RWID, height:RH, rx:18, fill:C.card, stroke:C.line, 'stroke-width':3 }, g));
  for (let k = 0; k < 26; k++) { el('circle', { cx:RX[i], cy:CY(k), r:3, fill:C.mute }, g);
    el('circle', { cx:RX[i] + RWID, cy:CY(k), r:3, fill:C.mute }, g); }
  el('text', { x:RX[i] + RWID / 2, y:RY0 + RH + 40, fill:C.dim, 'font-size':28, class:'mono', 'text-anchor':'middle' }, g).textContent = r;
  // 배선: I·II 는 위치 A 고정, III 은 스텝마다 그룹 교체 (위치 A~K)
  const wires = p => { const w = el('g', { opacity:0.55 }, g);
    for (let k = 0; k < 26; k++) el('line', { x1:RX[i] + RWID, y1:CY(k), x2:RX[i], y2:CY(fwd(r, k, p)),
      stroke:C.line, 'stroke-width':1.6 }, w); return w; };
  if (i < 2) wires(0); else for (let p = 0; p <= 10; p++) { const w = wires(p); if (p) gsap.set(w, { opacity:0 }); E.wire3.push(w); }
  // 창 + 글자 띠 (A~Z × 4, 50px 간격)
  const wx = RX[i] + 25, clip = el('clipPath', { id:'wc' + i }, defs);
  el('rect', { x:wx, y:240, width:90, height:50, rx:10 }, clip);
  E.win.push(el('rect', { x:wx, y:240, width:90, height:50, rx:10, fill:C.card2, stroke:C.S, 'stroke-width':3 }, a1));
  const sg = el('g', { 'clip-path':`url(#wc${i})` }, a1), st = el('g', {}, sg);
  for (let n = 0; n < 104; n++) el('text', { x:wx + 45, y:278 + n * 50, fill:C.S, 'font-size':36, class:'mono',
    'text-anchor':'middle' }, st).textContent = AZ[n % 26];
  E.strip.push(st);
});
el('rect', { x:ETW, y:RY0, width:20, height:RH, rx:8, fill:C.card2, stroke:C.line, 'stroke-width':3 }, E.mach);

// 램프 · 키 (글자 10개 겹쳐 두고 하나씩)
E.lamp = el('circle', { cx:LAMP[0], cy:LAMP[1], r:64, fill:C.card2, stroke:C.CI, 'stroke-width':4 }, a1);
E.glow = el('circle', { cx:LAMP[0], cy:LAMP[1], r:60, fill:C.CI, opacity:0, filter:'url(#glow)' }, a1);
E.keycap = el('rect', { x:KEY[0], y:KEY[1], width:140, height:110, rx:20, fill:C.card2, stroke:C.MSG, 'stroke-width':3 }, a1);
for (let i = 0; i < 10; i++) {
  E.lampT.push(el('text', { x:LAMP[0], y:LAMP[1] + 22, fill:C.bg, 'font-size':64, class:'mono', 'text-anchor':'middle', opacity:0 }, a1));
  E.lampT[i].textContent = ENC[i].ch;
  E.keyT.push(el('text', { x:KEY[0] + 70, y:KEY[1] + 74, fill:C.MSG, 'font-size':58, class:'mono', 'text-anchor':'middle', opacity:0 }, a1));
  E.keyT[i].textContent = MSG[i];
  E.paths.push(el('path', { d:pathD(ENC[i].path), pathLength:1, fill:'none', stroke:C.white, 'stroke-width':5,
    'stroke-linejoin':'round', opacity:0, filter:'url(#glow)' }, a1));
}
E.decP = el('path', { d:pathD(enigma(CIPH, 'AAA')[0].path), pathLength:1, fill:'none', stroke:C.MSG, 'stroke-width':5,
  'stroke-linejoin':'round', opacity:0, filter:'url(#glow)' }, a1);
E.decT = el('text', { x:LAMP[0], y:LAMP[1] + 22, fill:C.bg, 'font-size':64, class:'mono', 'text-anchor':'middle', opacity:0 }, a1);
E.decT.textContent = enigma(CIPH, 'AAA')[0].ch;   // = M
E.decK = el('text', { x:KEY[0] + 70, y:KEY[1] + 74, fill:C.CI, 'font-size':58, class:'mono', 'text-anchor':'middle', opacity:0 }, a1);
E.decK.textContent = CIPH[0];
E.num = el('text', { x:1035, y:290, fill:C.S, 'font-size':52, class:'mono', 'text-anchor':'middle', opacity:0 }, a1);
E.num.textContent = '≈1.6×10²⁰';
E.ne = el('text', { x:0, y:0, fill:C.fg, 'font-size':60, class:'mono', 'text-anchor':'middle', opacity:0 }, LT);
E.ne.textContent = '≠';
E.cmp = [1, 2].map(i => el('line', { x1:MX(i) + 48, y1:184, x2:MX(i) + 48, y2:800, stroke:C.MSG, 'stroke-width':3,
  'stroke-dasharray':'8 8', opacity:0 }, a0));
E.chipE = el('text', { x:130, y:285, fill:C.dim, 'font-size':24, class:'mono', opacity:0 }, a1); E.chipE.textContent = 'ENIGMA';
