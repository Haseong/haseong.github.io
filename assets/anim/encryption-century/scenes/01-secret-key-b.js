// 01-secret-key: A ③ 원타임패드 계산판 ④ 섞기 상자 + B 통신 무대 + G 게이지 + R 레일
// ③ 패드 줄 y300 (S), + 기호, 알파벳 띠 y470, 계산식 y650
for (let i = 0; i < 10; i++) {
  E.pad.push(letter(a2, PAD[i], C.S, MX(i), 300)); gsap.set(E.pad[i], { opacity:0 });
  E.plus.push(el('text', { x:MX(i) + 48, y:256, fill:C.fg, 'font-size':40, class:'mono', 'text-anchor':'middle', opacity:0 }, a1));
  E.plus[i].textContent = '+';
}
for (let j = 0; j < 26; j++) { const s = letter(a2, AZ[j], C.dim, 97 + 43 * j, 470, { w:40, h:60, fs:30 });
  gsap.set(s, { opacity:0 }); E.strip.push(s); }
E.idx = [12, 23, 9].map((n, k) => { const t = el('text', { x:97 + 43 * [12, 23, 9][k] + 20, y:560, fill:[C.MSG, C.S, C.CI][k],
  'font-size':24, class:'mono', 'text-anchor':'middle', opacity:0 }, a1); t.textContent = n; return t; });
E.mark = el('rect', { x:-4, y:-4, width:48, height:68, rx:10, fill:'none', stroke:C.MSG, 'stroke-width':5, opacity:0 }, LT);
gsap.set(E.mark, { x:97 + 43 * 12, y:470 });
E.step = el('text', { x:20, y:-14, fill:C.S, 'font-size':30, class:'mono', 'text-anchor':'middle', opacity:0 }, LT);
E.step.textContent = '+23'; gsap.set(E.step, { x:97 + 43 * 12, y:470 });
E.calc = el('text', { x:675, y:670, fill:C.fg, 'font-size':56, class:'mono', 'text-anchor':'middle', opacity:0 }, a1);
E.calc.innerHTML = `<tspan fill="${C.MSG}">12</tspan> + <tspan fill="${C.S}">23</tspan> = 35 ≡ <tspan fill="${C.CI}">9</tspan>` +
  `<tspan fill="${C.dim}" font-size="36">  mod 26</tspan>`;
E.len = el('text', { x:675, y:600, fill:C.fg, 'font-size':64, class:'mono', 'text-anchor':'middle', opacity:0 }, a1);
E.len.innerHTML = `|<tspan fill="${C.S}">K</tspan>| = |<tspan fill="${C.MSG}">M</tspan>| = 10`;
E.brk = [[400, C.S], [776, C.CI]].map(([y, c]) => el('path', { d:`M${MX(0)} ${y + (y < 600 ? -12 : 12)}V${y}H${MX(9) + 96}V${y + (y < 600 ? -12 : 12)}`,
  fill:'none', stroke:c, 'stroke-width':4, opacity:0 }, a1));

// ④ 섞기 상자 (= 02 DES 상자 모양, 라벨 없음): 375,360 600×300 + 막대 16개, 수렴·확산선, 짧은 열쇠
for (let k = 0; k < 16; k++) E.bars.push(el('rect', { x:415 + 34 * k, y:400, width:14, height:220, rx:7, fill:C.S,
  opacity:0 }, a1));
const gConv = gr1('g1c', C.MSG, C.S, 0, 184, 0, 360), gDiv = gr1('g1d', C.S, C.CI, 0, 660, 0, 800);
for (let i = 0; i < 10; i++) {
  E.conv.push(el('path', { d:`M${MX(i) + 48} 184L${415 + 58 * i + 7} 360`, pathLength:1, fill:'none', stroke:gConv,
    'stroke-width':3, opacity:0 }, a0));
  E.div.push(el('path', { d:`M${415 + 58 * i + 7} 660L${MX(i) + 48} 800`, pathLength:1, fill:'none', stroke:gDiv,
    'stroke-width':3, opacity:0 }, a0));
}
E.keyS = keyIcon(a1, C.S, 100, 465, 1); gsap.set(E.keyS, { opacity:0 });
E.kLink = el('path', { d:'M316 510H372', fill:'none', stroke:C.S, 'stroke-width':6, opacity:0 }, a0);
E.pow = el('text', { x:210, y:640, fill:C.S, 'font-size':48, class:'mono', 'text-anchor':'middle', opacity:0 }, a1);
E.pow.textContent = '2ᵏ';
E.cnt = el('text', { x:210, y:430, fill:C.red, 'font-size':40, class:'mono', 'text-anchor':'middle', opacity:0 }, a1);
E.cnt.textContent = '00000000';
E.chip = el('text', { x:130, y:225, fill:C.dim, 'font-size':24, class:'mono', opacity:0 }, a1); E.chip.textContent = 'SHANNON';

// ── B: 00 끝 상태 (이브 상자 평문·빨강, 도청선 0.3, 설정표 3장, ?)
E.B = stageB({ stash:MSG, stashCol:C.MSG, stashRed:true });
gsap.set(E.B.tap, { opacity:0.3 });
E.stO = [...OTP].map((ch, i) => letter(E.B.g, ch, C.CI, 1362 + i * 46, 552, { w:42, h:56, fs:28 }));
E.stD = [...CIPH].map((ch, i) => letter(E.B.g, ch, C.CI, 1362 + i * 46, 552, { w:42, h:56, fs:28 }));
gsap.set([...E.stO, ...E.stD], { opacity:0 });
E.sheets = [0, 1, 2].map(k => { const g = el('g', {}, E.B.g);
  el('rect', { x:0, y:0, width:56, height:74, rx:8, fill:C.card2, stroke:C.S, 'stroke-width':3 }, g);
  for (let j = 0; j < 3; j++) el('rect', { x:10, y:14 + j * 14, width:36, height:5, rx:2, fill:C.S, opacity:0.6 }, g);
  el('text', { x:28, y:66, fill:C.S, 'font-size':18, class:'mono', 'text-anchor':'middle' }, g).textContent = k + 1;
  gsap.set(g, { x:1640 + k * 20, y:240 + k * 6 }); return g; });
E.q = el('text', { x:1500, y:310, fill:C.red, 'font-size':80, class:'mono', 'text-anchor':'middle' }, E.B.g); E.q.textContent = '?';
gsap.set(E.q, { x:-14.45, y:-39.3 });
E.bk = [1368, 1748].map(x => { const k = keyIcon(E.B.g, C.S, x, 250, 0.3); gsap.set(k, { opacity:0 }); return k; });
E.pk = [0, 1, 2].map(k => { const g = el('g', { opacity:0 }, E.B.g);
  el('rect', { x:0, y:0, width:130, height:44, rx:10, fill:C.card2, stroke:C.S, 'stroke-width':2 }, g);
  el('text', { x:65, y:31, fill:C.S, 'font-size':24, class:'mono', 'text-anchor':'middle' }, g).textContent = 'XMCK…';
  gsap.set(g, { x:1440, y:300 }); return g; });

// ── G (00 끝: S 0 빨강, 고스트 67, ✕) · R (1945, 구간 1932─1945)
E.G = gauge(0, null);
E.G.S.fill.setAttribute('fill', C.red);
{ const x = E.G.x0 + E.G.W * 67 / 256; E.G.S.ghost.setAttribute('x1', x); E.G.S.ghost.setAttribute('x2', x);
  E.G.S.ghost.setAttribute('opacity', 0.9); }
E.x = el('text', { x:1600, y:833, fill:C.red, 'font-size':48, class:'mono', 'text-anchor':'middle' }, $('L-meter'));
E.x.textContent = '✕';
E.R = rail(1945);
