// 01-secret-key: A 영역 ① 00 끝 배치 재현(기계·열쇠·줄) ② 대칭 상자 E·D (design/01-secret-key.md)
// 00-enigma-calc.js 를 읽기 전용으로 함께 로드해 기계 좌표·배선(AZ RX CY fwd …)을 그대로 쓴다
const E = { pt:[], ct:[], ctO:[], ctH:[], pad:[], plus:[], strip:[], bars:[], conv:[], div:[] };
const a0 = $('L-a0'), a1 = $('L-a1'), a2 = $('L-a2'), LT = $('L-top'), defs = document.querySelector('defs');
function gr1(id, c1, c2, x1, y1, x2, y2) {
  const g = el('linearGradient', { id, gradientUnits:'userSpaceOnUse', x1, y1, x2, y2 }, defs);
  el('stop', { offset:0, 'stop-color':c1 }, g); el('stop', { offset:1, 'stop-color':c2 }, g); return `url(#${id})`; }
const PAD = 'XMCKLQRUWB';
const OTP = [...MSG].map((m, i) => AZ[(AZ.indexOf(m) + AZ.indexOf(PAD[i])) % 26]).join('');   // JQGDLJECJF

// ① 00 의 56.4초 상태: 기계 0.3 (회전자 III 위치 B 배선, 창 글자 H N V), 숫자·칩 0.12, 램프·키캡
E.mach = el('g', { opacity:0.3 }, a0);
el('rect', { x:UKW, y:RY0, width:70, height:RH, rx:14, fill:C.card, stroke:C.line, 'stroke-width':3 }, E.mach);
for (let k = 0; k < 13; k++) { const y1 = CY(k), j = AZ.indexOf(REFL[k]);
  if (j > k) el('path', { d:`M${UKW + 70} ${y1}H${UKW + 34 - k * 1.6}V${CY(j)}H${UKW + 70}`, fill:'none',
    stroke:C.line, 'stroke-width':2 }, E.mach); }
ORD.forEach((r, i) => {
  el('rect', { x:RX[i], y:RY0, width:RWID, height:RH, rx:18, fill:C.card, stroke:C.line, 'stroke-width':3 }, E.mach);
  const w = el('g', { opacity:0.55 }, E.mach), p = i < 2 ? 0 : 1;
  for (let k = 0; k < 26; k++) {
    el('circle', { cx:RX[i], cy:CY(k), r:3, fill:C.mute }, E.mach); el('circle', { cx:RX[i] + RWID, cy:CY(k), r:3, fill:C.mute }, E.mach);
    el('line', { x1:RX[i] + RWID, y1:CY(k), x2:RX[i], y2:CY(fwd(r, k, p)), stroke:C.line, 'stroke-width':1.6 }, w); }
  el('text', { x:RX[i] + 70, y:RY0 + RH + 40, fill:C.dim, 'font-size':28, class:'mono', 'text-anchor':'middle' }, E.mach).textContent = r;
  el('text', { x:RX[i] + 70, y:278, fill:C.S, 'font-size':36, class:'mono', 'text-anchor':'middle' }, E.mach).textContent = 'HNV'[i];
});
el('rect', { x:ETW, y:RY0, width:20, height:RH, rx:8, fill:C.card2, stroke:C.line, 'stroke-width':3 }, E.mach);
E.mach2 = el('g', {}, a1);   // 자식마다 0.12 (00 과 같음)
el('text', { x:1035, y:290, fill:C.S, 'font-size':52, class:'mono', 'text-anchor':'middle', transform:'translate(-70.44 -15)', opacity:0.12 }, E.mach2).textContent = '≈1.6×10²⁰';
el('text', { x:130, y:285, fill:C.dim, 'font-size':24, class:'mono', opacity:0.12 }, E.mach2).textContent = 'ENIGMA';
HDR.forEach(o => el('path', { d:pathD(o.path), fill:'none', stroke:C.S, 'stroke-width':3, pathLength:1, 'stroke-dasharray':'1 1', opacity:0.12 }, E.mach2));
E.lamp = el('circle', { cx:LAMP[0], cy:LAMP[1], r:64, fill:C.card2, stroke:C.CI, 'stroke-width':4 }, a1);
E.keycap = el('rect', { x:KEY[0], y:KEY[1], width:140, height:110, rx:20, fill:C.card2, stroke:C.MSG, 'stroke-width':3 }, a1);

// 평문 줄 y100 · 암호문 줄 y800 (00 의 DLCFORRBVC → OTP 암호문 → 해치 칸)
for (let i = 0; i < 10; i++) {
  E.pt.push(letter(a2, MSG[i], C.MSG, MX(i), 100));
  E.ct.push(letter(a2, CIPH[i], C.CI, MX(i), 800));
  const h = letter(a2, '', C.CI, MX(i), 800);
  el('rect', { x:0, y:0, width:96, height:84, rx:12, fill:'url(#hatch)', opacity:0.55 }, h);
  gsap.set(h, { opacity:0 }); E.ctH.push(h);
  E.ctO.push(letter(a2, OTP[i], C.CI, MX(i), 800)); gsap.set(E.ctO[i], { opacity:0 });
}
// 열쇠 (00 끝: 중심 675,520, s1.6) + 복사본(오른쪽 D 상자로, 거울상)
E.key = keyIcon(LT, C.S, 675 - 176, 520 - 72, 1.6);
E.key2 = keyIcon(LT, C.S, 675 - 176, 520 - 72, 1.6); gsap.set(E.key2, { opacity:0 });
E.keyG = keyIcon(LT, C.S, 228, 446, 1.2); gsap.set(E.keyG, { opacity:0 });

// ② 대칭 상자: E (왼쪽) · D (오른쪽), 평문 → E → 암호문 → D → 평문 고리
E.boxE = el('rect', { x:110, y:250, width:500, height:500, rx:24, fill:C.card, stroke:C.line, 'stroke-width':3, opacity:0 }, a0);
E.boxD = el('rect', { x:740, y:250, width:500, height:500, rx:24, fill:C.card, stroke:C.line, 'stroke-width':3, opacity:0 }, a0);
E.fE = el('text', { x:360, y:340, fill:C.fg, 'font-size':48, class:'mono', 'text-anchor':'middle', opacity:0 }, a1);
E.fE.innerHTML = `<tspan fill="${C.CI}">C</tspan> = E(<tspan fill="${C.S}">K</tspan>, <tspan fill="${C.MSG}">M</tspan>)`;
E.fD = el('text', { x:990, y:340, fill:C.fg, 'font-size':48, class:'mono', 'text-anchor':'middle', opacity:0 }, a1);
E.fD.innerHTML = `<tspan fill="${C.MSG}">M</tspan> = D(<tspan fill="${C.S}">K</tspan>, <tspan fill="${C.CI}">C</tspan>)`;
E.kl = [360, 990].map(x => { const t = el('text', { x, y:640, fill:C.S, 'font-size':44, class:'mono', 'text-anchor':'middle', opacity:0 }, a1);
  t.textContent = 'K'; return t; });
E.eq = el('text', { x:675, y:530, fill:C.fg, 'font-size':80, class:'mono', 'text-anchor':'middle', opacity:0 }, a1);
E.eq.textContent = '=';
E.axis = el('line', { x1:675, y1:230, x2:675, y2:770, stroke:C.S, 'stroke-width':3, 'stroke-dasharray':'10 10', opacity:0 }, a0);
E.arr = [[360, 190, 244, C.MSG, C.S], [360, 756, 796, C.S, C.CI], [990, 796, 756, C.CI, C.S], [990, 244, 190, C.S, C.MSG]]
  .map(([x, y1, y2, c1, c2], k) => el('path', { d:`M${x} ${y1}V${y2}`, fill:'none', stroke:gr1('g1a' + k, c1, c2, x, y1, x, y2),
    'stroke-width':6, 'marker-end':'url(#ah)', opacity:0 }, a1));
