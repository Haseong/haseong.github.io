// 05-memory-wall: A 공급표(회사칩·연도·칸·자물쇠) + 수요/공급 막대
const TX = LANG === 'en' ? { s:'Samsung', h:'SK hynix', srv:'Server DRAM', dram:'DRAM' }
  : { s:'삼성', h:'SK하이닉스', srv:'서버 D램', dram:'D램' };
(() => {
  const A1 = $('L-a1');
  E.tab = el('g', { opacity:0 }, A1);
  const co = (s, y) => { const g = el('g', {}, E.tab); gsap.set(g, { x:110, y });
    el('rect', { x:0, y:0, width:220, height:48, rx:10, fill:C.card, stroke:C.line, 'stroke-width':2 }, g);
    el('text', { x:110, y:32, fill:C.dim, 'font-size':22, class:'mono', 'text-anchor':'middle' }, g).textContent = s; return g; };
  E.co = [co(TX.s, 386), co(TX.h, 556)];
  E.yr = [2027, 2028, 2029].map((y, c) => { const t = el('text', { x:520 + 260 * c, y:320, fill:C.mute, 'font-size':30,
    class:'mono', 'text-anchor':'middle' }, E.tab); t.textContent = y; return t; });
  E.cell = []; E.lock = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
    const x = 410 + 260 * c, y = 350 + 170 * r;
    const q = el('rect', { x, y, width:220, height:120, rx:14, fill:C.card2, stroke:C.line, 'stroke-width':3 }, E.tab);
    // HBM 물량 막대(보라)가 칸을 채움
    const f = el('rect', { x:x + 16, y:y + 74, width:0, height:26, rx:6, fill:C.vio, opacity:0.8 }, E.tab);
    const lk = el('g', { opacity:0 }, E.tab); gsap.set(lk, { x:x + 110, y:y + 46 });
    el('path', { d:'M-14 0 V-12 A14 14 0 0 1 14 -12 V0', fill:'none', stroke:C.red, 'stroke-width':5 }, lk);
    el('rect', { x:-22, y:-2, width:44, height:36, rx:6, fill:C.red }, lk);
    q._f = f; E.cell.push(q); E.lock.push(lk);
  }
  E.c28 = el('rect', { x:654, y:334, width:252, height:322, rx:18, fill:'none', stroke:C.red, 'stroke-width':3,
    'stroke-dasharray':'12 8', opacity:0 }, E.tab);
  // 수요 vs 공급 막대
  E.sd = el('g', { opacity:0 }, A1);
  const icon = (x, y, f) => { const g = el('g', {}, E.sd); gsap.set(g, { x, y });
    el('rect', { x:0, y:0, width:44, height:36, rx:6, fill:'none', stroke:f, 'stroke-width':3 }, g);
    for (let k = 0; k < 3; k++) el('rect', { x:7, y:6 + k * 9, width:30, height:5, rx:2, fill:f }, g); return g; };
  icon(110, 726, C.vio); icon(110, 806, C.red);
  E.sup = el('rect', { x:180, y:724, width:0, height:40, rx:8, fill:C.vio }, E.sd);
  E.dem = el('rect', { x:180, y:804, width:0, height:40, rx:8, fill:C.red, opacity:0.85 }, E.sd);
  E.supT = el('rect', { x:580, y:714, width:4, height:60, fill:C.vio, opacity:0.9 }, E.sd);
  E.x2 = el('text', { x:1240, y:840, fill:C.red, 'font-size':52, class:'mono', 'text-anchor':'end', opacity:0 }, E.sd);
  E.x2.textContent = '×2+';
})();
