// 10-speculative: 요소 3 — B 영역: 한 번 읽기 1 vs 5, 시간 막대, 카운터 (1320,70─1860,700)
E.bcard = el('rect', { x:1320, y:70, width:540, height:630, rx:20, fill:C.card, stroke:C.line, 'stroke-width':2 }, B);
// 위: HBM → GPU 통로 (가중치 읽기)
E.bus = el('rect', { x:1350, y:104, width:480, height:30, rx:15, fill:C.card2, stroke:C.vio, 'stroke-width':2, opacity:0 }, B);
E.busF = el('rect', { x:1350, y:104, width:0, height:30, rx:15, fill:C.vio, opacity:0.8 }, B);
const tb = (t, x, y, c, fs = 26, a = 'start') => { const e = el('text', { x, y, fill:c, 'font-size':fs, class:'mono', 'text-anchor':a, opacity:0 }, B); e.textContent = t; return e; };
E.tW = tb('W', 1350, 170, C.steel, 26);
// rd-1 / rd-5: 칩 1개 / 5개 + 같은 길이 막대
E.rdc1 = [0].map(k => el('rect', { x:1350, y:196, width:22, height:34, rx:5, fill:WC[0], opacity:0 }, B));
E.rdc5 = [0,1,2,3,4].map(k => el('rect', { x:1350 + k*26, y:250, width:22, height:34, rx:5, fill:WC[k], opacity:0 }, B));
E.rd1 = el('rect', { x:1490, y:198, width:0, height:30, rx:8, fill:C.fg, opacity:0.85 }, B);
E.rd5 = el('rect', { x:1490, y:252, width:0, height:30, rx:8, fill:C.fg, opacity:0.85 }, B);
E.approx = tb('≈', 1820, 256, C.green, 48, 'middle');
// 시간 막대 solo / spec
E.tsl = tb('1×', 1350, 380, C.dim, 26); E.tsp = tb('spec', 1350, 450, C.green, 26);
E.tbSf = el('rect', { x:1440, y:354, width:380, height:36, rx:8, fill:'none', stroke:C.dim, 'stroke-width':2, 'stroke-dasharray':'6 6', opacity:0 }, B);
E.tbPf = el('rect', { x:1440, y:424, width:380, height:36, rx:8, fill:'none', stroke:C.green, 'stroke-width':2, 'stroke-dasharray':'6 6', opacity:0 }, B);
E.tbS = el('rect', { x:1440, y:354, width:0, height:36, rx:8, fill:C.dim, opacity:0.8 }, B);
E.tbP = el('rect', { x:1440, y:424, width:0, height:36, rx:8, fill:C.green, opacity:0.9 }, B);
// 카운터
E.cg = tb('×2–3', 1460, 570, C.green, 52, 'middle'); E.cd = tb('×2–2.5', 1720, 570, C.green, 52, 'middle');
E.ng = tb('Google', 1460, 612, C.dim, 20, 'middle'); E.nd = tb('DeepMind', 1720, 612, C.dim, 20, 'middle');
E.sep = el('line', { x1:1350, y1:500, x2:1830, y2:500, stroke:C.line, 'stroke-width':2, opacity:0 }, B);
// 읽기 눈금 줄 (A 맨 아래 y898): 가중치 읽기 1회 = 칸 1개. 켜지면 vio
E.tick = [...Array(16)].map((_, k) => el('rect', { x:160 + k*70, y:898, width:58, height:30, rx:7, fill:C.card2, stroke:C.vio, 'stroke-width':2, opacity:0 }, A0));
E.tickF = E.tick.map((r, k) => el('rect', { x:160 + k*70, y:898, width:58, height:30, rx:7, fill:C.vio, opacity:0 }, A1));
// 학생 무게 블록 아이콘 (B 맨 아래, b9)
E.bS = el('rect', { x:1350, y:640, width:0, height:36, rx:8, fill:'url(#hatch)', stroke:C.pink, 'stroke-width':3, opacity:0 }, B);
