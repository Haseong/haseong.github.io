// common.js — crypto-50y 공통: 팔레트·el·글자 칸·인물·열쇠·보안 게이지 G·연도 레일 R·재생 제어
// DESIGN-SYSTEM.md 의 색·좌표 그대로. 장면 파일보다 먼저 로드.
const NS = 'http://www.w3.org/2000/svg';
const C = { bg:'#0b0f17', card:'#121a28', card2:'#172133', line:'#263247', fg:'#e3e9f2', dim:'#9aa7bb',
  mute:'#64728a', A:'#ff9fc4', B:'#5aa9ff', E:'#b48cff', S:'#ffb547', P:'#4fd6e0', MSG:'#8fe0a6',
  CI:'#8b9bb8', hash:'#f6e27a', qu:'#e86bff', hqc:'#cddc39', red:'#ff5d5d', green:'#3ddc84', white:'#ffffff' };
function el(tag, a, p) { const e = document.createElementNS(NS, tag);
  for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
const $ = id => document.getElementById(id);
const Q = new URLSearchParams(location.search);
const LANG = Q.get('lang') === 'en' ? 'en' : 'ko';
let STRS = {};
try { const x = new XMLHttpRequest(); x.open('GET', '../strings/' + LANG + '.json', false); x.send();
  if (x.status === 200 || x.status === 0) STRS = JSON.parse(x.responseText || '{}'); } catch (e) {}
const T = (id, d) => STRS[id] != null ? STRS[id] : (d != null ? d : id);
// 예시 메시지 (ko·en 공통, 에니그마는 대문자만): 10칸, 4·2·4 묶음
const MSG = 'MEETATNINE';
const MX = i => 117 + 108 * i + (i >= 4 ? 36 : 0) + (i >= 6 ? 36 : 0);   // 글자 칸 x (A 영역 공통 좌표)

// 글자 칸: 개체색 0.10 바탕 + 밑줄 + 글자. o.w/h/fs/dash. 반환 g (g._bd 테두리, g._t 글자)
function letter(p, ch, color, x, y, o = {}) {
  const w = o.w || 96, h = o.h || 84, g = el('g', {}, p);
  g._bd = el('rect', { x:0, y:0, width:w, height:h, rx:12, fill:C.card2, stroke:o.dash ? color : C.line,
    'stroke-width':3, 'stroke-dasharray':o.dash ? '8 7' : 'none', opacity:o.dash ? 0.6 : 1 }, g);
  if (!o.dash) { el('rect', { x:0, y:0, width:w, height:h, rx:12, fill:color, opacity:0.10 }, g);
    g._u = el('rect', { x:w*0.2, y:h*0.84, width:w*0.6, height:5, rx:2.5, fill:color }, g); }
  g._t = el('text', { x:w/2, y:h*0.64, fill:color, 'font-size':o.fs || Math.round(h*0.52), 'font-weight':800,
    'font-family':'Inter,Helvetica,Arial,sans-serif', 'text-anchor':'middle' }, g); g._t.textContent = ch;
  gsap.set(g, { x, y }); return g;
}
// 인물: who = 'A' | 'B' | 'E'. 머리 원 + 어깨 + 머리글자
function avatar(p, who, x, y) { const c = C[who], g = el('g', {}, p);
  el('path', { d:'M-46 70Q-46 34 0 34Q46 34 46 70Z', fill:c, opacity:0.18, stroke:c, 'stroke-width':3 }, g);
  el('circle', { cx:0, cy:-6, r:36, fill:C.card2, stroke:c, 'stroke-width':4 }, g);
  el('text', { x:0, y:6, fill:c, 'font-size':34, class:'mono', 'text-anchor':'middle' }, g).textContent = who;
  gsap.set(g, { x, y }); return g; }
// 열쇠 220×90 (원점 왼쪽 위). s 배율
function keyIcon(p, color, x, y, s = 1) { const g = el('g', {}, p);
  el('circle', { cx:45, cy:45, r:36, fill:color, 'fill-opacity':0.12, stroke:color, 'stroke-width':10 }, g);
  el('circle', { cx:45, cy:45, r:11, fill:C.bg, stroke:color, 'stroke-width':4 }, g);
  el('rect', { x:80, y:38, width:136, height:15, rx:5, fill:color }, g);
  el('rect', { x:168, y:52, width:14, height:26, rx:3, fill:color }, g);
  el('rect', { x:194, y:52, width:14, height:18, rx:3, fill:color }, g);
  gsap.set(g, { x, y, scale:s, transformOrigin:'0 0' }); return g; }

// 보안 게이지 G (1320,730 ─ 1860,940): 2ⁿ, S·P 막대, 눈금 0~256비트. gauge(s0, p0) — p0 null 이면 점선 빈 틀
function gauge(s0 = 0, p0 = null) {
  const P = $('L-meter'), G = { x0:1420, W:360, H:44, g:el('g', {}, P) };
  el('rect', { x:1320, y:730, width:540, height:210, rx:20, fill:C.card, stroke:C.line, 'stroke-width':2 }, G.g);
  el('text', { x:1346, y:784, fill:C.fg, 'font-size':34, class:'mono' }, G.g).textContent = '2ⁿ';
  for (let k = 1; k <= 4; k++) { const x = G.x0 + G.W * k / 4;
    el('line', { x1:x, y1:792, x2:x, y2:916, stroke:C.line, 'stroke-width':2, 'stroke-dasharray':'4 5' }, G.g);
    el('text', { x, y:780, fill:C.mute, 'font-size':22, class:'mono', 'text-anchor':'middle' }, G.g).textContent = 64 * k; }
  [['S', 800, s0], ['P', 866, p0]].forEach(([k, y, v]) => {
    const b = { y, v:v || 0 }; G[k] = b;
    el('text', { x:1384, y:y + 34, fill:C[k], 'font-size':32, class:'mono' }, G.g).textContent = k;
    b.frame = el('rect', { x:G.x0, y, width:G.W, height:G.H, rx:10, fill:C.card2, stroke:v == null ? C[k] : C.line,
      'stroke-width':2, 'stroke-dasharray':v == null ? '6 6' : 'none', opacity:v == null ? 0.5 : 1 }, G.g);
    b.fill = el('rect', { x:G.x0, y, width:G.W * b.v / 256, height:G.H, rx:10, fill:C[k] }, G.g);
    b.ghost = el('line', { x1:G.x0, y1:y - 8, x2:G.x0, y2:y + G.H + 8, stroke:C[k], 'stroke-width':3,
      'stroke-dasharray':'5 4', opacity:0 }, G.g);
    b.txt = el('text', { x:1848, y:y + 33, fill:C[k], 'font-size':30, class:'mono', 'text-anchor':'end' }, G.g);
    b.txt.textContent = v ? Math.round(b.v) : ''; });
  return G;
}
function gaugeTo(tl, G, k, v, t, d = 0.8) { const b = G[k], o = { v:b.v }; b.v = v;
  tl.to(b.fill, { attr:{ width:G.W * v / 256 }, duration:d }, t)
    .to(o, { v, duration:d, onUpdate:() => { b.txt.textContent = Math.round(o.v) || ''; } }, t); }
function gaugeGhost(tl, G, k, v, t) { const b = G[k], x = G.x0 + G.W * v / 256;
  tl.set(b.ghost, { attr:{ x1:x, x2:x } }, t).to(b.ghost, { opacity:0.9, duration:0.4 }, t); }

// 연도 레일 R (1930─2030). rail(year) → { dot, yx, span }
function rail(year) {
  const R = $('L-rail'), rx0 = 160, rx1 = 1760, yr = 1000, yx = y => rx0 + (y - 1930) * (rx1 - rx0) / 100;
  el('line', { x1:rx0, y1:yr, x2:rx1, y2:yr, stroke:C.line, 'stroke-width':3 }, R);
  for (let y = 1930; y <= 2030; y += 5) { const big = y % 10 === 0;
    el('line', { x1:yx(y), y1:yr - (big ? 12 : 6), x2:yx(y), y2:yr + (big ? 12 : 6), stroke:C.mute, 'stroke-width':2 }, R);
    if (big) el('text', { x:yx(y), y:yr + 40, fill:C.mute, 'font-size':22, class:'mono', 'text-anchor':'middle' }, R).textContent = y; }
  const span = el('rect', { x:yx(year), y:yr - 5, width:0, height:10, rx:5, fill:C.P, opacity:0.45 }, R);
  const dot = el('circle', { cx:yx(year), cy:yr, r:12, fill:C.P, filter:'url(#glow)' }, R);
  const lab = el('text', { x:yx(year), y:yr - 22, fill:C.P, 'font-size':24, class:'mono', 'text-anchor':'middle' }, R);
  lab.textContent = year; return { dot, yx, span, lab };
}
function railTo(tl, Rr, year, t, d = 0.8) {
  tl.to([Rr.dot, Rr.lab], { attr:{ cx:Rr.yx(year), x:Rr.yx(year) }, duration:d }, t)
    .set(Rr.lab, { textContent:year }, t + d / 2); }
function railSpan(tl, Rr, y0, y1, t, d = 0.8) {
  tl.set(Rr.span, { attr:{ x:Rr.yx(y0) } }, t).to(Rr.span, { attr:{ width:Rr.yx(y1) - Rr.yx(y0) }, duration:d }, t); }

// 선 그리기용: pathLength=1 경로를 dashoffset 1→0 으로
function drawOn(tl, p, t, d, ease = 'none') {
  tl.set(p, { attr:{ 'stroke-dasharray':'1 1', 'stroke-dashoffset':1 }, opacity:1 }, t)
    .to(p, { attr:{ 'stroke-dashoffset':0 }, duration:d, ease }, t); }

// 재생 제어 공통: finish(tl, DUR, CUES, onUpd?)
function finish(tl, dur, cues, onUpd) {
  tl.set({}, {}, dur);
  if (onUpd) tl.eventCallback('onUpdate', onUpd);
  window.tl = tl; window.DUR = window.DURATION = dur; window.CUES = cues;
  window.seek = t => { tl.pause(); tl.seek(t, false); if (onUpd) onUpd(); };
  window.addEventListener('message', e => { const d = e.data || {};
    if (d.cmd === 'play') { tl.play(d.t || 0); } else if (d.cmd === 'pause') tl.pause(); });
  tl.eventCallback('onComplete', () => { try { parent.postMessage({ ev:'ended', dur }, '*'); } catch (e) {} });
  if (Q.has('t')) window.seek(parseFloat(Q.get('t')));
  else if (Q.get('play') !== '0') tl.play(0);
}

// ── 01~14 공통 추가 (2026-12-05, 00 은 사용 안 함) ──
// 자물쇠 80×100 (원점 왼쪽 위), s 배율. g._sh 고리, g._body 몸통
function lockIcon(p, color, x, y, s = 1) { const g = el('g', {}, p);
  g._sh = el('path', { d:'M18 46V30a22 22 0 0 1 44 0V46', fill:'none', stroke:color, 'stroke-width':8, 'stroke-linecap':'round' }, g);
  g._body = el('rect', { x:4, y:44, width:72, height:56, rx:10, fill:color, 'fill-opacity':0.14, stroke:color, 'stroke-width':6 }, g);
  el('circle', { cx:40, cy:66, r:7, fill:color }, g); el('rect', { x:37, y:68, width:6, height:18, rx:3, fill:color }, g);
  gsap.set(g, { x, y, scale:s, transformOrigin:'0 0' }); return g; }
// 캡슐 160×70 (원점 왼쪽 위): P 테두리 알약 + 안에 작은 S 열쇠
function capsule(p, x, y, s = 1) { const g = el('g', {}, p);
  el('rect', { x:0, y:0, width:160, height:70, rx:35, fill:C.P, 'fill-opacity':0.12, stroke:C.P, 'stroke-width':5 }, g);
  g._key = keyIcon(g, C.S, 30, 17, 0.4);
  gsap.set(g, { x, y, scale:s, transformOrigin:'0 0' }); return g; }
// B 통신 무대 표준 배치 (00 과 같은 좌표). stash 글자(기본 암호문 DLCFORRBVC, CIPHER). 반환 객체 B
function stageB(o = {}) {
  const b = $('L-b'), defs = document.querySelector('defs'), B = { g:b };
  el('rect', { x:1320, y:70, width:540, height:630, rx:20, fill:C.card, stroke:C.line, 'stroke-width':2 }, b);
  if (!$('gAB')) { const gr = el('linearGradient', { id:'gAB', x1:'0', x2:'1' }, defs);
    el('stop', { offset:'0', 'stop-color':C.A }, gr); el('stop', { offset:'1', 'stop-color':C.B }, gr); }
  B.air = el('line', { x1:1450, y1:200, x2:1730, y2:200, stroke:'url(#gAB)', 'stroke-width':4, 'stroke-dasharray':'10 10' }, b);
  B.waves = [0, 1, 2].map(k => el('path', { d:`M${1460 + k * 16} ${176 - k * 8}Q${1476 + k * 22} 200 ${1460 + k * 16} ${224 + k * 8}`,
    fill:'none', stroke:C.A, 'stroke-width':3, opacity:0.3 }, b));
  B.tap = el('path', { d:'M1590 200V330', fill:'none', stroke:C.E, 'stroke-width':4, 'stroke-dasharray':'1 1', pathLength:1,
    'stroke-dashoffset':0, opacity:o.tap != null ? o.tap : 1 }, b);
  B.A = avatar(b, 'A', 1400, 170); B.B = avatar(b, 'B', 1780, 170); B.E = avatar(b, 'E', 1590, 380);
  B.stash = el('rect', { x:1345, y:520, width:490, height:120, rx:16, fill:C.card2, stroke:o.stashRed ? C.red : C.E,
    'stroke-width':3, 'stroke-dasharray':'10 8' }, b);
  const s = o.stash || 'DLCFORRBVC', col = o.stashCol || C.CI;
  B.st = [...s].map((ch, i) => letter(b, ch, col, 1362 + i * 46, 552, { w:42, h:56, fs:28 }));
  return B; }
