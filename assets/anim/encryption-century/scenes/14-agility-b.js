// 14-agility: 슬롯 랙 추가 요소 (13 P9 = K.p[7] 안) · 위 띠 · 아래 띠(MSG 줄·연표)
const RK = K.p[7];
// 깨질 전제: ML-KEM 자물쇠 몸통 위 빨강 점선 금 (b5)
AG.crk = el('path', { d:'M28 46L44 70L32 86L52 100', fill:'none', stroke:C.red, 'stroke-width':3, 'stroke-dasharray':'5 4',
  'stroke-linecap':'round', opacity:0 }, K.lNew);
// 소켓 핀 4개 × 칸 3개 (b6)
AG.pins = [130, 500, 920].map(sx => { const g = el('g', { opacity:0 }, RK);
  for (let j = 0; j < 4; j++) el('rect', { x:sx + 72 + 50 * j, y:604, width:36, height:22, rx:5, fill:C.fg, opacity:0.55 }, g);
  return g; });
AG.sw = [480, 890].map(x => tx(RK, '⇄', x, 664, C.fg, 40, { opacity:0 }));
// 자물쇠에 수학 이름(lock 자식 → 같이 움직인다)
const lab = (g, s, col, y = 26) => { const t = tx(g, s, 40, y, col, s.length > 3 ? 12 : 14); gsap.set(t, { opacity:0 }); return t; };
AG.lweL = lab(K.lNew, 'LWE', C.P);
AG.hqL = lab(K.lNext, 'HQC', HQ, 128); AG.codeL = lab(K.lNext, 'CODE', HQ);
AG.neq = tx(RK, '≠', 890, 420, C.fg, 48, { opacity:0 });
// 하이브리드: 13 아래 띠의 X25519 자물쇠(K.lx)가 다시 올라온다. 이름은 자물쇠 자식으로
AG.lxL = lab(K.lx, 'X25519', C.P, 128);
AG.hp = tx(RK, '+', 665, 430, C.fg, 44, { opacity:0 });
AG.lxX = tx(RK, '✕', 580, 470, C.red, 80, { opacity:0 });

// ── 위 띠 (b6): CRYPTO-AGILITY + 교체 이력
AG.tb = agG(a2);
AG.tAg = chip(AG.tb, 'CRYPTO-AGILITY', 80, 90, 470, 80, C.fg, 34);
AG.hist = ['DES→AES', 'RSA→ECC', 'ECC→ML-KEM'].map((s, k) => chip(AG.tb, s, 590 + 225 * k, 90, 210, 80, C.dim, s.length > 8 ? 22 : 26));
[AG.tAg, ...AG.hist].forEach(g => gsap.set(g, { opacity:0 }));

// ── 아래 띠 (b8): MSG 줄 + ✓  (작은 글자 칸 64×60)
AG.mx = i => 120 + 72 * i + (i >= 4 ? 28 : 0) + (i >= 6 ? 28 : 0);
AG.bm = [...MSG].map((ch, i) => { const g = letter(a2, ch, C.MSG, AG.mx(i), 735, { w:64, h:60, fs:32 }); gsap.set(g, { opacity:0 }); return g; });
AG.bok = tx(agG(a2), '✓', 935, 765, C.green, 64, { opacity:0 });

// ── 아래 띠 (b9): 연표 2026 ─ 2030 ─ 2035 (NIST IR 8547)
AG.yx = y => 140 + (y - 2026) * 1060 / 9;
AG.tlg = agG(a1, { opacity:0 });
AG.seg1 = el('line', { x1:AG.yx(2026), y1:820, x2:AG.yx(2030), y2:820, stroke:C.P, 'stroke-width':6 }, AG.tlg);
AG.seg2 = el('line', { x1:AG.yx(2030), y1:820, x2:AG.yx(2035), y2:820, stroke:C.red, 'stroke-width':6, 'stroke-dasharray':'16 12' }, AG.tlg);
[2026, 2030, 2035].forEach(y => { el('line', { x1:AG.yx(y), y1:800, x2:AG.yx(y), y2:840, stroke:y === 2026 ? C.P : C.red, 'stroke-width':4 }, AG.tlg);
  tx(AG.tlg, y, AG.yx(y) - (y === 2035 ? 20 : 0), 880, y === 2026 ? C.P : C.red, 32); });
AG.ir = tx(AG.tlg, 'IR 8547', 760, 912, C.dim, 24);
AG.x35 = tx(a1, '✕', 1200, 765, C.red, 72, { opacity:0 });
AG.old = ['RSA', 'ECC'].map((s, k) => { const g = chip(a1, s, 160 + 190 * k, 720, 160, 64, C.P, 30); gsap.set(g, { opacity:0 }); return g; });
