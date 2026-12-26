// common.js — end-of-toll 공통: 팔레트·el·라벨·그리기 헬퍼·finish (Ray Dalio "Economic Machine" 화풍)
// 장면 파일보다 먼저 로드. props.js 가 이 파일의 C·el 을 쓴다.
const NS = 'http://www.w3.org/2000/svg';
const C = {
  paper:'#F4F3E6', paper2:'#EAE6D2', ink:'#222321', soft:'#6B6A62', faint:'#C9C5B0', white:'#FFFFFF',
  vest:'#9FA89C', vest2:'#BAC3B8', skin:'#FFFFFF',
  coin:'#E3B23C', coin2:'#B8862A', cash:'#59C855', cash2:'#3E993B',
  sea:'#A9C6CF', sea2:'#7FA6B3', wood:'#B07D4F', sail:'#FBF8EE', stone:'#BDB6A3',
  plat:'#2D425A', plat2:'#5C7187',          // 플랫폼(검색창·네이버·쿠팡·코레일·통신사)
  pickle:'#7A9A3A', muse:'#4F6BD8',         // 에이전트 둘 — 모든 장면 같은 색
  ad:'#E07A3F', os:'#7B5EA7', arrow:'#8E4255',
  red:'#C8453B'                             // 문제·차단에만
};
function el(tag, a, p) { const e = document.createElementNS(NS, tag);
  for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
const $ = id => document.getElementById(id);
const Q = new URLSearchParams(location.search);
const LANG = Q.get('lang') === 'en' ? 'en' : 'ko';
const CX = 960, CY = 600;                    // 장면 경계 handoff 소품 기준점

// 라벨: 대문자 condensed. o: size, fill, anchor, weight, ls(자간), rot
function label(txt, x, y, p, o = {}) {
  const t = el('text', { x, y, fill:o.fill || C.ink, 'font-size':o.size || 44, 'text-anchor':o.anchor || 'middle',
    'font-weight':o.weight || 700, 'letter-spacing':o.ls != null ? o.ls : 2, class:o.cls || 'lab' }, p);
  t.textContent = txt; if (o.rot) t.setAttribute('transform', `rotate(${o.rot} ${x} ${y})`); return t;
}
// 숫자 카운트(결정적): tl 위 tween 으로 text 갱신. fmt(v) → 문자열
function countTo(tl, t, from, to, at, d = 1, fmt = v => Math.round(v).toLocaleString('en-US')) {
  const o = { v:from }; t.textContent = fmt(from);
  tl.to(o, { v:to, duration:d, ease:'power1.out', onUpdate:() => { t.textContent = fmt(o.v); } }, at);
}
// 선 그리기: path/line/polyline 을 stroke-dash 로 그려 나감
function drawIn(tl, e, at, d = 0.8, ease = 'power1.inOut') {
  const mk = e.getAttribute('marker-end'); if (mk) { e.setAttribute('marker-end', 'none'); tl.set(e, { attr:{ 'marker-end':mk } }, at + d * 0.92); }
  const L = Math.ceil(e.getTotalLength ? e.getTotalLength() : 400) + 2;
  gsap.set(e, { attr:{ 'stroke-dasharray':L, 'stroke-dashoffset':L } });
  tl.to(e, { attr:{ 'stroke-dashoffset':0 }, duration:d, ease }, at);
}
// 손그림 곡선 화살표 (x1,y1)→(x2,y2), bend = 휨 정도(px). 반환 path (marker 포함)
function arrow(p, x1, y1, x2, y2, o = {}) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
  const b = o.bend != null ? o.bend : 60, qx = mx - dy / L * b, qy = my + dx / L * b;
  return el('path', { d:`M${x1} ${y1} Q${qx} ${qy} ${x2} ${y2}`, fill:'none', stroke:o.color || C.arrow,
    'stroke-width':o.w || 6, 'stroke-linecap':'round', 'marker-end':`url(#${o.mk || 'mk-arrow'})`,
    'stroke-dasharray':o.dash || 'none' }, p);
}
// 등장: 0 → 1 스케일 튀어나옴 (중심 기준)
function pop(tl, g, at, d = 0.5, s0 = 0) {
  tl.fromTo(g, { scale:s0, opacity:0, transformOrigin:'50% 50%' },
    { scale:1, opacity:1, duration:d, ease:'back.out(1.7)', transformOrigin:'50% 50%' }, at);
}
// 퇴장 없이 '변형' 이 기본. 꼭 빼야 할 때만: 작아지며 사라짐
function shrink(tl, g, at, d = 0.4) { tl.to(g, { scale:0, opacity:0, duration:d, ease:'back.in(1.5)', transformOrigin:'50% 50%' }, at); }
// 그룹 배치(x,y,s). gsap transform 으로 — 이후 tween 과 충돌 없음
// ⚠️ GSAP 의 transformOrigin 은 SVG 에서 bbox 기준이라 scale 시 위치가 어긋난다 → svgOrigin '0 0'(부모 좌표 원점)으로 고정.
//    이 그룹을 scale/rotate tween 할 땐 svgOrigin 을 명시하거나 pop()/wiggle() 처럼 transformOrigin 을 주면 GSAP 이 보정한다
function put(g, x, y, s = 1, r = 0) { gsap.set(g, { x, y, scale:s, rotation:r, svgOrigin:'0 0' }); return g; }
// 대기 중 미세 동작(2초 이상 정지 금지용): 유한 반복 yoyo. n = 반복 횟수
function bob(tl, g, at, n = 3, dy = -8, d = 0.5) { tl.to(g, { y:'+=' + dy, duration:d, repeat:n * 2 - 1, yoyo:true, ease:'sine.inOut' }, at); }
function wiggle(tl, g, at, n = 3, deg = 6, d = 0.25) {
  tl.to(g, { rotation:'+=' + deg, duration:d, repeat:n * 2 - 1, yoyo:true, ease:'sine.inOut', transformOrigin:'50% 100%' }, at); }

// 재생 제어 공통: finish(tl, DUR, CUES, onUpd?) — CUES = [[t, 'name'], ...]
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
