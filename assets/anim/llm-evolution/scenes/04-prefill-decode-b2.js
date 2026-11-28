// 04-prefill-decode: B — 03 끝 수치 → 점수표·타일·FA칩·스텝 막대, 모델칩, 레일, M
(() => {
  const B = $('L-b'), A1 = $('L-a1');
  const tx = (x, y, s, fill, fs, o = {}) => { const t = el('text', Object.assign({ x, y, fill, 'font-size':fs, class:'mono' }, o), B);
    t.textContent = s; return t; };
  // 03 끝 B 수치
  E.model = el('g', {}, A1); gsap.set(E.model, { x:1380, y:160 });
  el('rect', { x:0, y:0, width:200, height:40, rx:10, fill:C.card, stroke:C.line, 'stroke-width':2 }, E.model);
  el('text', { x:100, y:27, fill:C.dim, 'font-size':20, class:'mono', 'text-anchor':'middle' }, E.model).textContent = 'Llama 3 70B';
  E.old = [tx(1380, 270, '320 KiB', C.vio, 48), tx(1380, 350, '× 128K', C.fg, 34), tx(1380, 450, '40 GiB', C.vio, 72)];
  // 점수표 8×8 (1400,120 400×400)
  E.sg = el('g', { opacity:0 }, B); gsap.set(E.sg, { x:1400, y:120 });
  E.sgF = el('rect', { x:-8, y:-8, width:410, height:410, rx:12, fill:'none', stroke:C.line, 'stroke-width':3 }, E.sg);
  E.sc = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const q = el('rect', { x:c * 50, y:r * 50, width:44, height:44, rx:5, fill:WC[c % 6], opacity:0.08 }, E.sg);
    q._v = 0.25 + 0.6 * Math.abs(Math.sin(r * 1.3 + c * 0.7)); q._r = r; q._c = c; E.sc.push(q); }
  E.tile = el('rect', { x:-5, y:-5, width:104, height:104, rx:8, fill:'none', stroke:C.cyan, 'stroke-width':5, opacity:0 }, E.sg);
  E.fa = el('g', { opacity:0 }, B); gsap.set(E.fa, { x:1490, y:540 });
  el('rect', { x:0, y:0, width:220, height:40, rx:10, fill:C.card, stroke:C.line, 'stroke-width':2 }, E.fa);
  el('text', { x:110, y:27, fill:C.dim, 'font-size':20, class:'mono', 'text-anchor':'middle' }, E.fa).textContent = 'FlashAttention';
  // 디코드 1스텝 막대 (1360,600 480×56)
  E.stepG = el('g', { opacity:0 }, B);
  el('rect', { x:1360, y:600, width:480, height:56, rx:10, fill:'none', stroke:C.line, 'stroke-width':2 }, E.stepG);
  E.stC = el('rect', { x:1360, y:600, width:0, height:56, rx:10, fill:C.white }, E.stepG);
  E.stR = el('rect', { x:1400, y:600, width:0, height:56, rx:10, fill:C.vio }, E.stepG);
  E.stF = el('rect', { x:1398, y:596, width:444, height:64, rx:12, fill:'none', stroke:C.red, 'stroke-width':4, opacity:0 }, E.stepG);
  E.bw = tx(1840, 700, 'TB/s', C.vio, 30, { 'text-anchor':'end', opacity:0 });
  E.R = rail(2019);
  gsap.set(E.R.span, { attr:{ x:E.R.yx(2019), width:E.R.yx(2023) - E.R.yx(2019) } });
  gsap.set(E.R.dot, { attr:{ cx:E.R.yx(2019) } });
  E.M = meter(0.55);
})();
