// 02-des: B 통신 무대 + G 게이지 + R 레일
E.B = stageB();
E.pk = [0, 1, 2].map(k => { const g = el('g', { opacity:0 }, E.B.g);
  el('rect', { x:0, y:0, width:130, height:44, rx:10, fill:C.card2, stroke:C.CI, 'stroke-width':2 }, g);
  el('text', { x:65, y:31, fill:C.CI, 'font-size':24, class:'mono', 'text-anchor':'middle' }, g).textContent = '▨▨▨▨';
  gsap.set(g, { x:1440, y:150 }); return g; });
// 몰래 건네는 작은 열쇠 3개 (아래 경로 y250)
E.bk = [0, 1, 2].map(k => { const g = keyIcon(E.B.g, C.S, 1372, 250 + k * 22, 0.3); gsap.set(g, { opacity:0 }); return g; });
E.G = gauge(0, null);
E.R = rail(1949);
