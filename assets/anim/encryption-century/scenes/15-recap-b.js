// 15-recap: 위 메시지 줄 MEET AT NINE · 아래 그래프(카드마다 S·P 막대) · 암호문 줄 · 마지막 빨강 ✕
// 메시지 줄: MX(i) 좌표, y100 (13 의 위 타일 띠 자리)
RC.pt = [...MSG].map((ch, i) => letter(a2, ch, C.MSG, MX(i), 100)); gsap.set(RC.pt, { opacity:0 });
// 암호문 줄 4개 (같은 자리에 겹쳐 두고 하나씩): 에니그마 · 01 원타임패드 · AES · SHA-256 지문 앞 10자
const PAD = 'XMCKLQRUWB', OTP = [...MSG].map((m, i) => String.fromCharCode(65 + (m.charCodeAt(0) - 65 + PAD.charCodeAt(i) - 65) % 26)).join('');
RC.rows = [['DLCFORRBVC', C.CI, 0], [OTP, C.CI, 1], ['d53050f79e', C.CI, 5], ['6606404268', C.hash, 3]].map(([s, col, k]) => {
  const g = el('g', { opacity:0 }, a2); g._k = k;
  [...s].map((ch, i) => letter(g, ch, col, MX(i), 100)); return g; });
// 메시지 → 카드 연결선 (MSG → 카드색)
RC.links = RC.rows.map(r => { const id = 'gm' + r._k; grad(id, C.MSG, COL[r._k]);
  return el('path', { d:`M${MX(r._k === 5 ? 6 : r._k === 3 ? 4 : r._k) + 48} 188L${CX(r._k) + 50} 244`, fill:'none', stroke:`url(#${id})`, 'stroke-width':5, 'marker-end':'url(#ah)', opacity:0 }, a1); });

// 그래프: 바닥 y880, 높이 = v/256×220. 카드 k 아래 S(왼)·P(오) 막대 폭 40
const GB = 880, GH = 220, bh = v => v / 256 * GH;
RC.base = el('line', { x1:70, y1:GB, x2:1290, y2:GB, stroke:C.line, 'stroke-width':3, opacity:0 }, a0);
RC.gl = [64, 128, 192, 256].map(v => el('line', { x1:70, y1:GB - bh(v), x2:1150, y2:GB - bh(v), stroke:C.line, 'stroke-width':1.5,
  'stroke-dasharray':'4 6', opacity:0 }, a0));
RC.glab = [128, 256].map(v => tx(a0, v, 1200, GB - bh(v), C.mute, 22, { opacity:0 }));
// [S, P] 카드별 최종값. null = 막대 없음. P 의 0 은 빈 틀
const VAL = [[67, null], [56, null], [56, 0], [56, 112], [56, 128], [256, 128], [128, 192], [128, 192]];
RC.sb = []; RC.pb = []; RC.bx = [];
VAL.forEach(([s, p], k) => {
  RC.sb.push(el('rect', { x:CX(k) - 46, y:GB, width:40, height:0, rx:6, fill:C.S }, a1));
  RC.pb.push(p == null ? null : el('rect', { x:CX(k) + 6, y:GB - (p ? 0 : 24), width:40, height:p ? 0 : 24, rx:6, opacity:p ? 1 : 0,
    fill:p ? C.P : 'none', stroke:C.P, 'stroke-width':p ? 0 : 3, 'stroke-dasharray':'6 6' }, a1)); });
// 무너진 표시: 0번 S 67→0 빨강 ✕, 6번 아래 P 0 ✕ (쇼어, 09) 후 192 로 회복
RC.x0 = tx(a1, '✕', CX(0) - 26, GB - 30, C.red, 40, { opacity:0 });
RC.x6 = tx(a1, '✕', CX(6) + 26, GB - 30, C.red, 40, { opacity:0 });
RC.xD = tx(a1, '✕', CX(1) - 26, GB - bh(56) - 26, C.red, 34, { opacity:0 });   // DES 56 (98년)
RC.ghost = [el('rect', { x:CX(0) - 46, y:GB - bh(67), width:40, height:bh(67), rx:6, fill:'none', stroke:C.S, 'stroke-width':2,
  'stroke-dasharray':'5 4', opacity:0 }, a1)];
// S 줄(길이)·P 줄(수학) 묶음 강조 띠 — 카드 아래 y540
RC.band = { S:[0, 1, 5].map(k => el('rect', { x:CX(k) - 62, y:532, width:124, height:12, rx:6, fill:C.S, opacity:0 }, a1)),
  P:[2, 3, 4, 6, 7].map(k => el('rect', { x:CX(k) - 62, y:532, width:124, height:12, rx:6, fill:C.P, opacity:0 }, a1)) };
RC.lenN = tx(a1, '56 → 128 → 256', 330, 600, C.S, 34, { opacity:0 });
RC.mathN = tx(a1, 'RSA → ECC → ML-KEM', 830, 600, C.P, 34, { opacity:0 });
// 양자 위협 표시(b3): 작은 양자칩 + 빨강 점선 → 카드 3·4, cyan → 카드 6
RC.qc = el('g', { opacity:0 }, a1);
el('rect', { x:-50, y:-50, width:100, height:100, rx:14, fill:C.card2, stroke:C.qu, 'stroke-width':4 }, RC.qc);
for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) el('circle', { cx:-20 + 40 * c, cy:-20 + 40 * r, r:12, fill:C.qu, 'fill-opacity':0.25, stroke:C.qu, 'stroke-width':3 }, RC.qc);
gsap.set(RC.qc, { x:(CX(3) + CX(4)) / 2, y:600, scale:0.7 });
RC.qa = [3, 4].map(k => el('path', { d:`M${(CX(3) + CX(4)) / 2 + (k === 3 ? -30 : 30)} 572L${CX(k)} 528`, pathLength:1, fill:'none', stroke:C.red,
  'stroke-width':4, 'stroke-dasharray':'1 1', 'marker-end':'url(#ahr)', opacity:0 }, a1));
RC.qg = el('path', { d:`M${(CX(3) + CX(4)) / 2 + 42} 600C${CX(5)} 600 ${CX(6)} 600 ${CX(6)} 528`, pathLength:1, fill:'none',
  stroke:C.P, 'stroke-width':4, 'marker-end':'url(#ahc)', opacity:0 }, a1);
// 그래프 빈 자리 틀(카드마다 S·P 점선, 높이 256) — 되감기 전에도 구조가 보이게
RC.slots = [];
for (let k = 0; k < 8; k++) [CX(k) - 46, CX(k) + 6].forEach(x => RC.slots.push(el('rect', { x, y:GB - GH, width:40, height:GH, rx:6,
  fill:C.card2, stroke:C.line, 'stroke-width':2, 'stroke-dasharray':'5 6', opacity:0 }, a0)));
// 새 b4 (그 격자마저 바꿔 끼울 수 있게): 격자·하이브리드 카드(6·7) 아래 소켓 핀, 7·8 사이 아래 ⇄, 빈 칸(8)에 HQC 자물쇠
RC.pins = [6, 7].map(k => { const g = el('g', { opacity:0 }, a1);
  for (let j = 0; j < 4; j++) el('rect', { x:CX(k) - 56 + 30 * j, y:552, width:22, height:14, rx:4, fill:C.fg, opacity:0.55 }, g);
  return g; });
RC.sw = tx(a1, '⇄', (CX(7) + CX(8)) / 2, 604, C.fg, 40, { opacity:0 });
RC.hq = el('g', { opacity:0 }, RC.g); gsap.set(RC.hq, { x:CX(8) - 62, y:260 });
lockIcon(RC.hq, C.hqc, 22, 60, 1.0); tx(RC.hq, 'HQC', 62, 200, C.hqc, 24);
RC.g.insertBefore(RC.cards[6], RC.hq);   // 맞바꿀 때 격자 그림이 8번 칸 바탕에 가리지 않게
