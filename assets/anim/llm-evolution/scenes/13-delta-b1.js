// 13-delta: 요소 생성 1 — 12 끝 상태(메모·입력·Q·?·B) 복원
const E = { ins:[], bands:[], smear:[], gates:[], sub:[], layers:[] };
const A0 = $('L-a0'), A1 = $('L-a1'), A2 = $('L-a2'), B = $('L-b'), TOP = $('L-top');
const defs = document.querySelector('svg defs');
const bf = el('filter', { id:'smudge', x:'-20%', y:'-60%', width:'140%', height:'220%' }, defs);
E.blur = el('feGaussianBlur', { stdDeviation:3.6 }, bf);
E.M = meter(0.20);
E.R = rail(2020);
gsap.set(E.R.span, { attr:{ x:E.R.yx(2020), width:E.R.yx(2023) - E.R.yx(2020) } });
const tx = (p, t, x, y, c, fs, a = 'start', o = 1) => { const e = el('text', { x, y, fill:c, 'font-size':fs, class:'mono', 'text-anchor':a, opacity:o }, p); e.textContent = t; return e; };

// 입력 칩
E.insX = i => 150 + 140 * i;
for (let i = 0; i < 6; i++) { const c = chip(i, A2, { w:96, h:72 }); gsap.set(c, { x:E.insX(i), y:740, scale:1.25 }); E.ins.push(c); }
E.cur = el('rect', { x:0, y:0, width:8, height:90, rx:3, fill:C.cyan }, TOP); gsap.set(E.cur, { x:976, y:740 });

// 메모 카드 (12 끝: red 테두리, blur, smear)
E.memo = el('g', {}, A1);
E.mbd = el('rect', { x:0, y:0, width:140, height:124, rx:14, fill:C.card2, stroke:C.red, 'stroke-width':1.3 }, E.memo);
E.bandG = el('g', { filter:'url(#smudge)' }, E.memo);
for (let k = 0; k < 6; k++) {
  el('rect', { x:14, y:12+k*18, width:112, height:11, rx:4, fill:C.line, opacity:0.6 }, E.bandG);
  E.bands.push(el('rect', { x:14, y:12+k*18, width:112, height:11, rx:4, fill:WC[k], opacity:0.35 }, E.bandG));
  for (let s = 0; s < 3; s++) { const j = (k + 1 + s * 2) % 6;
    E.smear.push(el('rect', { x:20 + ((k * 23 + s * 37) % 70), y:12+k*18 + (s - 1) * 2, width:30, height:11, rx:4,
      fill:WC[j], stroke:C.red, 'stroke-width':0, opacity:0.35 }, E.bandG)); }
}
gsap.set(E.memo, { x:380, y:190, scale:3, transformOrigin:'0 0' });
E.bandY = k => 190 + 3 * (17.5 + 18 * k);       // 띠 k 중심 y (화면)
E.smXY = n => { const k = Math.floor(n / 3), s = n % 3; return [380 + 3 * (35 + ((k * 23 + s * 37) % 70)), E.bandY(k)]; };

// Q·출력·? (12 끝) — Q 는 K 로 바뀜
E.q = vec(A2, C.cyan, 980, 262, 20);
E.qL = tx(A2, 'Q', 990, 250, C.cyan, 30, 'middle');
E.kL = tx(A2, 'K', 990, 250, C.K, 30, 'middle', 0);
E.qa = el('line', { x1:972, y1:310, x2:820, y2:310, stroke:C.cyan, 'stroke-width':4, 'marker-end':'url(#ahc)', opacity:0.4 }, A2);
E.out = vec(A2, C.mute, 1160, 262, 20);
E.qo = el('line', { x1:1012, y1:310, x2:1140, y2:310, stroke:C.fg, 'stroke-width':4, 'marker-end':'url(#ah)' }, A2);
E.qm = tx(A2, '?', 1230, 330, C.red, 56, 'middle');
// 읽은 값 rd, 새 V vn, Δ
E.rd = vec(A2, C.mute, 900, 420, 20); gsap.set(E.rd, { opacity:0 });
E.rdL = tx(A2, 'read', 910, 408, C.dim, 22, 'middle', 0);
E.vn = vec(A2, C.V, 1100, 420, 20); gsap.set(E.vn, { opacity:0 });
E.vnL = tx(A2, 'V', 1110, 408, C.V, 26, 'middle', 0);
E.dA = el('line', { x1:1090, y1:470, x2:934, y2:470, stroke:C.fg, 'stroke-width':4, 'marker-end':'url(#ah)', opacity:0 }, A2);
E.dL = tx(A2, 'Δ', 1012, 458, C.V, 40, 'middle', 0);
E.dTok = []; for (let n = 0; n < 18; n++) { const d = tx(TOP, 'Δ', 0, 0, C.V, 30, 'middle', 0); gsap.set(d, { x:1012, y:470 }); E.dTok.push(d); }
