// 00-enigma: 머리 칸·봄브·열쇠 (A) + 인물·공중선·이브 상자·설정표 (B) + G 게이지 + R 레일
// 메시지 키 두 번 치기: ABCABC → NHEZCU (pt-0..5 자리)
const HK = 'ABCABC';
for (let i = 0; i < 6; i++) { const h = letter(a2, HK[i], C.S, MX(i), 100); h._c = letter(a2, HDR[i].ch, C.CI, MX(i), 100);
  gsap.set([h, h._c], { opacity:0 }); E.hdr.push(h); }
for (let i = 0; i < 3; i++) { const x1 = MX(i) + 48, x2 = MX(i + 3) + 48;
  E.arcs.push(el('path', { d:`M${x1} 200Q${(x1 + x2) / 2} ${250 + i * 14} ${x2} 200`, fill:'none', stroke:C.red,
    'stroke-width':4, opacity:0 }, a2)); }
E.hdrP = HDR.map(o => el('path', { d:pathD(o.path), pathLength:1, fill:'none', stroke:C.S, 'stroke-width':3,
  opacity:0 }, a1));
// 봄브 드럼 3×8
E.bombe = el('g', { opacity:0 }, a2);
el('rect', { x:140, y:320, width:620, height:400, rx:22, fill:C.card, stroke:C.line, 'stroke-width':3 }, E.bombe);
for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) { const cx = 190 + c * 74, cy = 400 + r * 120, g = el('g', {}, E.bombe);
  el('circle', { cx, cy, r:30, fill:C.card2, stroke:C.S, 'stroke-width':3 }, g);
  el('line', { x1:cx, y1:cy, x2:cx, y2:cy - 26, stroke:C.S, 'stroke-width':4, 'stroke-linecap':'round' }, g);
  E.drums.push({ g, cx, cy }); }
E.chipB = el('text', { x:160, y:700, fill:C.dim, 'font-size':24, class:'mono' }, E.bombe); E.chipB.textContent = 'BOMBE';
E.key = keyIcon(LT, C.S, 675 - 176, 520 - 72, 1.6); gsap.set(E.key, { opacity:0 });

// ── B: 통신 무대
const b = $('L-b');
el('rect', { x:1320, y:70, width:540, height:630, rx:20, fill:C.card, stroke:C.line, 'stroke-width':2 }, b);
const grA = el('linearGradient', { id:'gAB', x1:'0', x2:'1' }, defs);
el('stop', { offset:'0', 'stop-color':C.A }, grA); el('stop', { offset:'1', 'stop-color':C.B }, grA);
E.air = el('line', { x1:1450, y1:200, x2:1730, y2:200, stroke:'url(#gAB)', 'stroke-width':4, 'stroke-dasharray':'10 10' }, b);
E.waves = [0, 1, 2].map(k => el('path', { d:`M${1460 + k * 16} ${176 - k * 8}Q${1476 + k * 22} 200 ${1460 + k * 16} ${224 + k * 8}`,
  fill:'none', stroke:C.A, 'stroke-width':3, opacity:0.3 }, b));
E.tap = el('path', { d:'M1590 200V330', pathLength:1, fill:'none', stroke:C.E, 'stroke-width':4, 'stroke-dasharray':'1 1',
  'stroke-dashoffset':1 }, b);
E.avA = avatar(b, 'A', 1400, 170); E.avB = avatar(b, 'B', 1780, 170); E.avE = avatar(b, 'E', 1590, 380);
E.eWaves = [0, 1].map(k => el('circle', { cx:1590, cy:374, r:52 + k * 14, fill:'none', stroke:C.E, 'stroke-width':2, opacity:0 }, b));
E.pkt = el('g', { opacity:0 }, b);
el('rect', { x:0, y:0, width:130, height:44, rx:10, fill:C.card2, stroke:C.CI, 'stroke-width':2 }, E.pkt);
el('text', { x:65, y:31, fill:C.CI, 'font-size':24, class:'mono', 'text-anchor':'middle' }, E.pkt).textContent = 'DLCF…';
gsap.set(E.pkt, { x:1440, y:150 });
E.pkt2 = E.pkt.cloneNode(true); b.appendChild(E.pkt2); gsap.set(E.pkt2, { x:1525, y:150, opacity:0 });
E.ok = el('text', { x:1780, y:300, fill:C.green, 'font-size':60, class:'mono', 'text-anchor':'middle', opacity:0 }, b);
E.ok.textContent = '✓';
// 이브 상자 (1340,520 500×120): 가로챈 글자 10칸 — 처음 빈칸, b6 에서 암호문, b10 에서 평문
E.stash = el('rect', { x:1345, y:520, width:490, height:120, rx:16, fill:C.card2, stroke:C.E, 'stroke-width':3,
  'stroke-dasharray':'10 8' }, b);
E.stC = [], E.stP = [];
for (let i = 0; i < 10; i++) {
  E.stC.push(letter(b, CIPH[i], C.CI, 1362 + i * 46, 552, { w:42, h:56, fs:28 })); gsap.set(E.stC[i], { opacity:0 });
  E.stP.push(letter(b, MSG[i], C.MSG, 1362 + i * 46, 552, { w:42, h:56, fs:28 })); gsap.set(E.stP[i], { opacity:0 }); }
E.sheets = [0, 1, 2].map(k => { const g = el('g', { opacity:0 }, b);
  el('rect', { x:0, y:0, width:56, height:74, rx:8, fill:C.card2, stroke:C.S, 'stroke-width':3 }, g);
  for (let j = 0; j < 3; j++) el('rect', { x:10, y:14 + j * 14, width:36, height:5, rx:2, fill:C.S, opacity:0.6 }, g);
  el('text', { x:28, y:66, fill:C.S, 'font-size':18, class:'mono', 'text-anchor':'middle' }, g).textContent = k + 1;
  gsap.set(g, { x:1372, y:244 }); return g; });
E.q = el('text', { x:1500, y:310, fill:C.red, 'font-size':80, class:'mono', 'text-anchor':'middle', opacity:0 }, b);
E.q.textContent = '?';

// ── G · R
E.G = gauge(0, null);
E.x = el('text', { x:1600, y:833, fill:C.red, 'font-size':48, class:'mono', 'text-anchor':'middle', opacity:0 }, $('L-meter'));
E.x.textContent = '✕';
E.R = rail(1945);
