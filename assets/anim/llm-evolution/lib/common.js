// common.js — 01~15 장면 공통: 팔레트·el·단어칩·연도 레일 R·M 메모리 게이지·재생 제어
// 00-rnn 과 같은 값(색·칩 크기·레일 좌표)을 쓴다. 장면 파일보다 먼저 로드.
const NS = 'http://www.w3.org/2000/svg';
const C = { bg:'#0b0f17', card:'#121a28', card2:'#172133', line:'#263247', fg:'#e3e9f2',
  dim:'#9aa7bb', mute:'#64728a', cyan:'#4fd6e0', K:'#5aa9ff', V:'#ffb547', vio:'#b48cff',
  red:'#ff5d5d', green:'#3ddc84', steel:'#8b9bb8', pink:'#ff8fd0', white:'#ffffff' };
function el(tag, a, p) { const e = document.createElementNS(NS, tag);
  for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
const $ = id => document.getElementById(id);
const Q = new URLSearchParams(location.search);
const LANG = Q.get('lang') === 'en' ? 'en' : 'ko';
const STR = { ko:['고양이가','공을','쫓아','집까지','신나게','달렸다'], en:['The','cat','chased','the','ball','home'] };
const WORDS = STR[LANG];
const WC = ['#7fb8ff','#f4c06b','#8fe0a6','#c9a2ff','#ff9fc4','#6fd8d0'];
// 00 handoff out 반원 배치(칩 왼쪽 위 좌표)
const HP = [...Array(6)].map((_, i) => { const a = Math.PI*(1-i/5); return [675+330*Math.cos(a), 520-330*Math.sin(a)]; });

// 단어칩: i = 단어 번호(0~5, 색 고정). w,h 기본 160×124. 반환 g (g._bd 테두리, g._t 글자)
function chip(i, p, o = {}) {
  const w = o.w || 160, h = o.h || 124, fs = o.fs || Math.round(h * 0.27);
  const g = el('g', {}, p);
  g._bd = el('rect', { x:0, y:0, width:w, height:h, rx:16, fill:C.card2, stroke:o.stroke || C.line, 'stroke-width':3 }, g);
  el('rect', { x:0, y:0, width:w, height:h, rx:16, fill:WC[i % 6], opacity:0.10 }, g);
  g._u = el('rect', { x:w*0.14, y:h*0.84, width:w*0.72, height:Math.max(3, h*0.05), rx:3, fill:WC[i % 6] }, g);
  g._t = el('text', { x:w/2, y:h*0.58, fill:WC[i % 6], 'font-size':fs, 'font-weight':700, 'text-anchor':'middle' }, g);
  g._t.textContent = o.text != null ? o.text : WORDS[i % 6];
  g._w = w; g._h = h; return g;
}
// 벡터 칸(세로 4칸) — color 는 단어색 또는 C.K/C.V/C.cyan
function vec(p, color, x, y, s = 18) { const g = el('g', {}, p);
  for (let k = 0; k < 4; k++) el('rect', { x:0, y:k*(s+3), width:s, height:s, rx:3, fill:color, opacity:0.35+0.15*k }, g);
  gsap.set(g, { x, y }); return g; }
// KV 쌍(K 파랑 위, V 주황 아래). wc 가 있으면 단어색 밑줄
function kvPair(p, x, y, w = 28, h = 60, wc) { const g = el('g', {}, p);
  el('rect', { x:0, y:0, width:w, height:h/2-2, rx:4, fill:C.K }, g);
  el('rect', { x:0, y:h/2+2, width:w, height:h/2-2, rx:4, fill:C.V }, g);
  if (wc) el('rect', { x:0, y:h+5, width:w, height:4, rx:2, fill:wc }, g);
  gsap.set(g, { x, y }); return g; }

// 연도 레일 R (00 과 동일 좌표). rail(year) → { dot, yx, span }
function rail(year) {
  const R = $('L-rail'), rx0 = 160, rx1 = 1760, yr = 1000, yx = y => rx0 + (y - 2014) * (rx1 - rx0) / 12;
  el('line', { x1:rx0, y1:yr, x2:rx1, y2:yr, stroke:C.line, 'stroke-width':3 }, R);
  for (let y = 2014; y <= 2026; y++) { const big = (y - 2014) % 3 === 0;
    el('line', { x1:yx(y), y1:yr-(big?12:7), x2:yx(y), y2:yr+(big?12:7), stroke:C.mute, 'stroke-width':2 }, R);
    if (big) el('text', { x:yx(y), y:yr+40, fill:C.mute, 'font-size':22, class:'mono', 'text-anchor':'middle' }, R).textContent = y; }
  const span = el('rect', { x:yx(year), y:yr-5, width:0, height:10, rx:5, fill:C.cyan, opacity:0.45 }, R);
  const dot = el('circle', { cx:yx(year), cy:yr, r:12, fill:C.cyan, filter:'url(#glow)' }, R);
  return { dot, yx, span };
}
// 레일 점 이동(+선택: 구간 표시 y0~y1)
function railTo(tl, Rr, year, t, d = 0.8) { tl.to(Rr.dot, { attr:{ cx:Rr.yx(year) }, duration:d }, t); }
function railSpan(tl, Rr, y0, y1, t, d = 0.8) {
  tl.set(Rr.span, { attr:{ x:Rr.yx(y0) } }, t).to(Rr.span, { attr:{ width:Rr.yx(y1) - Rr.yx(y0) }, duration:d }, t); }

// M 메모리 게이지 (1320,730 ─ 1860,940). meter(v0) — v 는 0~1
function meter(v0 = 0) {
  const P = $('L-meter'), M = { x0:1500, y0:800, W:340, H:64 };
  M.g = el('g', {}, P);
  el('rect', { x:1320, y:730, width:540, height:210, rx:20, fill:C.card, stroke:C.line, 'stroke-width':2 }, M.g);
  const hb = el('g', {}, M.g);                                     // hbm- 칩: 4단 적층 + 핀
  for (let k = 0; k < 4; k++) el('rect', { x:1350+k*4, y:770+k*22, width:120-k*8, height:18, rx:4,
    fill:C.card2, stroke:C.vio, 'stroke-width':2.5 }, hb);
  for (let k = 0; k < 6; k++) el('rect', { x:1356+k*19, y:860, width:8, height:12, fill:C.vio, opacity:0.6 }, hb);
  el('text', { x:1410, y:908, fill:C.vio, 'font-size':24, class:'mono', 'text-anchor':'middle' }, M.g).textContent = 'HBM';
  M.hbm = hb;
  M.frame = el('rect', { x:M.x0, y:M.y0, width:M.W, height:M.H, rx:12, fill:C.card2, stroke:C.line, 'stroke-width':2 }, M.g);
  M.fill = el('rect', { x:M.x0, y:M.y0, width:M.W*v0, height:M.H, rx:12, fill:C.vio }, M.g);
  M.extra = el('g', {}, M.g);                                     // 장면별 추가 조각(분홍 등)
  M.ghost = el('line', { x1:M.x0+M.W*v0, y1:M.y0-14, x2:M.x0+M.W*v0, y2:M.y0+M.H+14, stroke:C.vio,
    'stroke-width':3, 'stroke-dasharray':'6 5', opacity:0 }, M.g);
  M.txt = el('text', { x:M.x0+M.W, y:M.y0+M.H+52, fill:C.vio, 'font-size':30, class:'mono', 'text-anchor':'end' }, M.g);
  M.v = v0; M.setTxt = v => { M.txt.textContent = Math.round(v*100) + '%'; }; M.setTxt(v0);
  return M;
}
// 게이지 값 tween (숫자도 함께). tl 위에 결정적으로 기록
function meterTo(tl, M, v, t, d = 0.8) {
  const o = { v:M.v }; M.v = v;
  tl.to(M.fill, { attr:{ width:M.W*v }, duration:d }, t)
    .to(o, { v, duration:d, onUpdate:() => M.setTxt(o.v) }, t);
}
function meterGhost(tl, M, v, t, d = 0.6) {
  tl.to(M.ghost, { opacity:0.9, attr:{ x1:M.x0+M.W*v, x2:M.x0+M.W*v }, duration:d }, t); }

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
