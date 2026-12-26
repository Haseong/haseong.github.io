// props.js — 소품 1: 사람(막대인간)·에이전트 로봇·동전·휴대폰·광고판. 모두 (0,0) 기준 그룹 반환, put() 으로 배치
const LW = 5;                                   // 기본 선 굵기
const ln = (p, d, o = {}) => el('path', { d, fill:o.fill || 'none', stroke:o.stroke || C.ink, 'stroke-width':o.w || LW,
  'stroke-linecap':'round', 'stroke-linejoin':'round' }, p);

// 막대인간: 발바닥 (0,0), 키 ~260. o.vest 조끼색, o.hat 'cap'|'top'|null. g.armL/armR 회전 가능(어깨 기준)
function person(p, o = {}) {
  const g = el('g', {}, p), v = o.vest || C.vest;
  ln(g, 'M-22 0 Q-16 -60 -8 -110 M22 0 Q16 -60 8 -110');                          // 다리
  el('path', { d:'M-30 -112 Q-34 -170 -24 -196 L24 -196 Q34 -170 30 -112 Z', fill:v, stroke:C.ink, 'stroke-width':LW,
    'stroke-linejoin':'round' }, g);                                                // 조끼 몸통
  el('circle', { cx:0, cy:-150, r:3.5, fill:C.ink }, g); el('circle', { cx:0, cy:-130, r:3.5, fill:C.ink }, g);
  ln(g, 'M-6 -196 L0 -180 L6 -196', { w:3 });
  el('ellipse', { cx:0, cy:-232, rx:24, ry:30, fill:C.white, stroke:C.ink, 'stroke-width':LW }, g);   // 얼굴 없는 머리
  ln(g, 'M-20 -248 Q-4 -266 18 -252', { w:4 });                                     // 머리카락 한 획
  el('circle', { cx:9, cy:-232, r:3, fill:C.ink }, g);                               // 눈 점
  const arm = (sx, s) => { const a = el('g', { transform:`translate(${sx} -188)` }, g);
    ln(a, `M0 0 Q${14 * s} 40 ${10 * s} 82`); el('circle', { cx:10 * s, cy:88, r:8, fill:C.white, stroke:C.ink, 'stroke-width':4 }, a); return a; };
  g.armL = arm(-26, -1); g.armR = arm(26, 1);
  if (o.hat === 'cap') { el('path', { d:'M-26 -252 Q0 -290 26 -252 Z', fill:o.hatFill || C.plat, stroke:C.ink, 'stroke-width':4 }, g);
    ln(g, 'M18 -254 L44 -250', { w:6 }); }
  if (o.hat === 'top') { el('rect', { x:-20, y:-306, width:40, height:46, fill:C.ink }, g); ln(g, 'M-32 -260 L32 -260', { w:7 }); }
  return g;
}
// 팔 각도 tween (deg, 어깨 기준). 오른팔 -120 = 위로 듦
// 어깨 기준 회전: transform 속성(translate + rotate)을 직접 써서 GSAP svgOrigin(전역 좌표) 문제를 피한다. 결정적
function armTo(tl, arm, deg, at, d = 0.4) {
  if (Array.isArray(arm) || arm instanceof NodeList) { [...arm].forEach(a => armTo(tl, a, deg, at, d)); return; }
  if (arm._base == null) { arm._base = (arm.getAttribute('transform') || '').replace(/rotate\([^)]*\)/, '').trim(); arm._deg = 0; }
  const from = arm._deg, base = arm._base, o = { v:from }; arm._deg = deg;
  const set = () => arm.setAttribute('transform', `${base} rotate(${o.v})`);
  tl.fromTo(o, { v:from }, { v:deg, duration:d, ease:'power2.out', immediateRender:false, onUpdate:set, onReverseComplete:set }, at);
}

// 에이전트 로봇: 발바닥 (0,0), 키 ~190. col = C.pickle | C.muse. g.eye, g.ant(안테나 끝), g.armR
function robot(p, col, o = {}) {
  const g = el('g', {}, p);
  ln(g, 'M-16 0 L-14 -40 M16 0 L14 -40');
  el('rect', { x:-38, y:-112, width:76, height:74, rx:16, fill:col, stroke:C.ink, 'stroke-width':LW }, g);
  el('rect', { x:-44, y:-182, width:88, height:64, rx:22, fill:C.white, stroke:C.ink, 'stroke-width':LW }, g);
  g.eye = el('rect', { x:-26, y:-160, width:52, height:20, rx:10, fill:C.ink }, g);
  el('circle', { cx:-12, cy:-150, r:5, fill:col }, g); el('circle', { cx:12, cy:-150, r:5, fill:col }, g);
  ln(g, 'M0 -182 L0 -206', { w:4 }); g.ant = el('circle', { cx:0, cy:-212, r:8, fill:col, stroke:C.ink, 'stroke-width':4 }, g);
  const a = el('g', { transform:'translate(38 -100)' }, g); ln(a, 'M0 0 Q22 26 18 56'); el('circle', { cx:18, cy:62, r:8, fill:C.white, stroke:C.ink, 'stroke-width':4 }, a);
  const b = el('g', { transform:'translate(-38 -100)' }, g); ln(b, 'M0 0 Q-22 26 -18 56'); el('circle', { cx:-18, cy:62, r:8, fill:C.white, stroke:C.ink, 'stroke-width':4 }, b);
  g.armR = a; g.armL = b;
  if (o.tag) label(o.tag, 0, -62, g, { size:26, fill:C.white, ls:1 });
  return g;
}
// 동전: 중심 (0,0) r
function coin(p, r = 26, txt = '₩') { const g = el('g', {}, p);
  el('circle', { cx:0, cy:0, r, fill:C.coin, stroke:C.ink, 'stroke-width':4 }, g);
  el('circle', { cx:0, cy:0, r:r * 0.72, fill:'none', stroke:C.coin2, 'stroke-width':3 }, g);
  if (txt) label(txt, 0, r * 0.38, g, { size:r * 1.05, fill:C.coin2, ls:0 }); return g; }
// 지폐/수표 슬립(달리오식 기울어진 종이): 중심 (0,0)
function slip(p, txt, col = C.cash, w = 150, h = 74) { const g = el('g', {}, p);
  el('rect', { x:-w / 2, y:-h / 2, width:w, height:h, rx:6, fill:col, stroke:C.ink, 'stroke-width':4 }, g);
  el('rect', { x:-w / 2 + 9, y:-h / 2 + 9, width:w - 18, height:h - 18, rx:4, fill:'none', stroke:C.ink, 'stroke-width':2, opacity:0.4 }, g);
  label(txt, 0, h * 0.18, g, { size:h * 0.46, fill:C.ink, ls:1 }); return g; }
// 휴대폰: 왼쪽 위 (0,0), w×h. g.scr = 화면 그룹(내용 넣는 곳, 좌상 (14,40))
function phone(p, w = 220, h = 400, o = {}) { const g = el('g', {}, p);
  el('rect', { x:0, y:0, width:w, height:h, rx:30, fill:o.body || C.ink }, g);
  g.bg = el('rect', { x:12, y:36, width:w - 24, height:h - 72, rx:10, fill:o.screen || C.white }, g);
  el('rect', { x:w / 2 - 26, y:14, width:52, height:8, rx:4, fill:C.soft }, g);
  g.scr = el('g', { transform:'translate(12 36)' }, g); g.W = w - 24; g.H = h - 72; return g; }
// 광고판(AD): 왼쪽 위 (0,0)
function adCard(p, w = 160, h = 90, txt = 'AD') { const g = el('g', {}, p);
  el('rect', { x:0, y:0, width:w, height:h, rx:8, fill:C.ad, stroke:C.ink, 'stroke-width':4 }, g);
  label(txt, w / 2, h * 0.66, g, { size:h * 0.5, fill:C.white }); return g; }
// 전화 수화기: 중심 (0,0)
function handset(p, s = 1, col = C.ink) { const g = el('g', { }, p);
  el('path', { d:'M-40 -30 Q-52 0 -40 30 L-22 30 Q-28 0 -22 -30 Z M40 -30 Q52 0 40 30 L22 30 Q28 0 22 -30 Z', fill:col }, g);
  ln(g, 'M-34 -28 Q0 -60 34 -28', { w:14, stroke:col }); gsap.set(g, { scale:s }); return g; }
