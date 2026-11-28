// 12-linear-attn: 요소 생성 1 — 11 끝 상태 복원 + 메모 카드
const E = { ins:[], kv:[], bands:[], smear:[], layers:[] };
const A0 = $('L-a0'), A1 = $('L-a1'), A2 = $('L-a2'), B = $('L-b'), TOP = $('L-top');
const defs = document.querySelector('svg defs');
E.blurF = el('filter', { id:'smudge', x:'-20%', y:'-60%', width:'140%', height:'220%' }, defs);
E.blur = el('feGaussianBlur', { stdDeviation:0 }, E.blurF);
E.M = meter(0.48);
E.R = rail(2024);

// 11 끝: 가라앉은 모델 (opacity 0.35)
E.model = el('g', { opacity:0.35 }, A0);
el('rect', { x:280, y:330, width:440, height:340, rx:24, fill:'none', stroke:C.steel, 'stroke-width':4 }, E.model);
el('circle', { cx:420, cy:240, r:46, fill:C.card, stroke:C.steel, 'stroke-width':4 }, E.model);
el('circle', { cx:620, cy:250, r:34, fill:C.card, stroke:C.pink, 'stroke-width':4 }, E.model);
for (let k = 0; k < 4; k++) { el('rect', { x:300, y:344+82*k, width:400, height:62, rx:14, fill:C.card2, stroke:C.steel, 'stroke-width':2.5 }, E.model);
  el('rect', { x:314, y:356+82*k, width:170, height:38, rx:8, fill:'url(#hatch)', opacity:0.7 }, E.model);
  el('rect', { x:516, y:356+82*k, width:170, height:38, rx:8, fill:'url(#hatch)', opacity:0.7 }, E.model); }
el('path', { d:'M420 330 L420 286', stroke:C.steel, 'stroke-width':4, fill:'none' }, E.model);
el('path', { d:'M620 330 L620 284', stroke:C.pink, 'stroke-width':4, fill:'none' }, E.model);
const mt = el('text', { x:668, y:236, fill:C.pink, 'font-size':26, class:'mono' }, E.model); mt.textContent = 'MTP';
vec(E.model, C.cyan, 501, 248, 18);
el('path', { d:'M520 290 C560 200 700 160 820 212', fill:'none', stroke:C.cyan, 'stroke-width':4 }, E.model);
el('path', { d:'M620 216 C700 150 900 140 1010 212', fill:'none', stroke:C.cyan, 'stroke-width':4 }, E.model);

// 입력 칩 w0~w5 (보이는 120×90 at 150+140i, 740)
E.insX = i => 150 + 140 * i;
for (let i = 0; i < 6; i++) { const c = chip(i, A2, { w:96, h:72 }); gsap.set(c, { x:E.insX(i), y:740, scale:1.25 }); E.ins.push(c); }
E.cur = el('rect', { x:0, y:0, width:8, height:90, rx:3, fill:C.cyan }, TOP); gsap.set(E.cur, { x:976, y:740 });
// KV 14쌍 (11 끝)
for (let k = 0; k < 14; k++) E.kv.push(kvPair(A1, 110 + 44 * k, 860, 28, 60, WC[k % 6]));
E.kvBad = E.kv.slice(12).map(g => el('rect', { x:-4, y:-4, width:36, height:78, rx:6, fill:'none', stroke:C.red, 'stroke-width':3 }, g));

// 메모 카드: 00 메모 기하 × 3 at (380,190)
E.memo = el('g', { opacity:0 }, A1);
E.mbd = el('rect', { x:0, y:0, width:140, height:124, rx:14, fill:C.card2, stroke:C.cyan, 'stroke-width':1.3 }, E.memo);
E.bandG = el('g', { filter:'url(#smudge)' }, E.memo);
for (let k = 0; k < 6; k++) {
  el('rect', { x:14, y:12+k*18, width:112, height:11, rx:4, fill:C.line, opacity:0.6 }, E.bandG);
  E.bands.push(el('rect', { x:14, y:12+k*18, width:112, height:11, rx:4, fill:WC[k], opacity:0, 'transform-origin':'14px 0' }, E.bandG));
  // 겹쳐 써지는 다른 단어색 조각 3개 (b6)
  for (let s = 0; s < 3; s++) { const j = (k + 1 + s * 2) % 6;
    E.smear.push(el('rect', { x:20 + ((k * 23 + s * 37) % 70), y:12+k*18 + (s - 1) * 2, width:30, height:11, rx:4, fill:WC[j], opacity:0 }, E.bandG)); }
}
// 장면 중 메모는 크게(S=4.6 at 80,80), 40.3~41.8 에 handoff 기하(380,190 ×3)로 복귀
E.MS = 4.6; E.MX = 80; E.MY = 80;
gsap.set(E.memo, { x:E.MX, y:E.MY, scale:E.MS, transformOrigin:'0 0' });
E.memoXY = k => [E.MX + E.MS * 70, E.MY + E.MS * (17 + 18 * k)];   // 띠 k 중심(화면)
// KV 잔상 줄: 흡수된 뒤에도 흐리게 남고, b3 에서 오른쪽 끝까지 자람(길이 N)
E.kvg = [];
for (let k = 0; k < 27; k++) { const g = kvPair(A0, 110 + 44 * k, 860, 28, 60, WC[k % 6]); gsap.set(g, { opacity:0 }); E.kvg.push(g); }
