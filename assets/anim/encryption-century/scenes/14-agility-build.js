// 14-agility: 원타임패드 묶음(위) · 배달 선 · 아래 줄 틀 (design/14-agility.md). 13 의 K·tx·chip·grad·a0~LT·P9 를 그대로 쓴다
const AG = { all:[] }, HQ = C.hqc;   // HQC 고유색 (DESIGN-SYSTEM 팔레트 HQC lime, 14 부터)
const agG = (p, o = {}) => { const g = el('g', o, p); AG.all.push(g); return g; };

// ── 원타임패드 묶음 (b2): MSG y100 · + · 열쇠 y230 · = · 암호문 y360 · 아래 줄 y520
AG.otp = agG(a2);
AG.pad = 'XMCKLQRUWB';   // 01 장면과 같은 열쇠
AG.ct = [...MSG].map((m, i) => String.fromCharCode(65 + (m.charCodeAt(0) - 65 + AG.pad.charCodeAt(i) - 65) % 26)).join('');   // JQGDLJECJF
AG.m = [...MSG].map((ch, i) => letter(AG.otp, ch, C.MSG, MX(i), 100));
AG.k = [...AG.pad].map((ch, i) => letter(AG.otp, ch, C.S, MX(i), 260));
AG.c = [...AG.ct].map((ch, i) => letter(AG.otp, ch, C.CI, MX(i), 430));
AG.plus = [...MSG].map((_, i) => tx(AG.otp, '+', MX(i) + 48, 222, C.fg, 34));
AG.eq = [...MSG].map((_, i) => tx(AG.otp, '=', MX(i) + 48, 392, C.fg, 34));
AG.y49 = tx(AG.otp, '1949', 150, 600, C.dim, 30);
AG.kk = tx(AG.otp, '|K| = |M|', 370, 600, C.S, 40);
AG.ok = tx(AG.otp, '✓', 580, 600, C.green, 64);
AG.n128 = tx(AG.otp, '2¹²⁸', 760, 600, C.S, 48);
AG.lwe = chip(AG.otp, 'ML-KEM', 870, 562, 200, 76, C.P, 30);
AG.lweT = tx(AG.otp, 'LWE', 1115, 600, C.P, 26);
AG.unp = tx(AG.otp, '?', 1225, 604, C.red, 84);
[...AG.m, ...AG.k, ...AG.c, ...AG.plus, ...AG.eq, AG.y49, AG.kk, AG.ok, AG.n128, AG.lwe, AG.lweT, AG.unp]
  .forEach(e => gsap.set(e, { opacity:0 }));

// ── 열쇠 배달 선 (b3): 열쇠 줄 끝 → 밥, 빨강 ✕
AG.top = agG(LT);
AG.dl = el('path', { d:'M1262 302C1420 302 1560 250 1735 205', pathLength:1, fill:'none', stroke:C.red, 'stroke-width':4,
  'marker-end':'url(#ahr)', opacity:0 }, AG.top);
AG.dk = keyIcon(AG.top, C.S, 1262, 288, 0.3); gsap.set(AG.dk, { opacity:0 });
AG.dlx = tx(AG.top, '✕', 1610, 300, C.red, 60, { opacity:0 });

// ── 13 끝의 다음 칸 아래 ∞ (b1)
AG.inf = tx(agG(a2), '∞', 1085, 598, C.dim, 64, { opacity:0 });

// ── 연도 레일 2035 까지 연장 (b9). L-rail 에 남아 15 에서도 보인다
{ const R = $('L-rail'), x0 = K.R.yx(2030), x1 = K.R.yx(2035);
  AG.rx = el('line', { x1:x0, y1:1000, x2:x1, y2:1000, stroke:C.line, 'stroke-width':3, opacity:0 }, R);
  AG.rxT = el('line', { x1:x1, y1:988, x2:x1, y2:1012, stroke:C.mute, 'stroke-width':2, opacity:0 }, R);
  AG.rxL = el('text', { x:x1, y:1040, fill:C.mute, 'font-size':22, class:'mono', 'text-anchor':'middle', opacity:0 }, R);
  AG.rxL.textContent = 2035;
  R.insertBefore(AG.rx, R.firstChild); }

// ── 게이지 P 막대 위 RSA(112)·ECC(128) 퇴역 표시 (b9). 15 의 되감기 직전까지 남는다
AG.gm = el('g', { opacity:0 }, $('L-meter'));
[112, 128].forEach(v => { const x = K.G.x0 + K.G.W * v / 256;
  el('line', { x1:x, y1:856, x2:x, y2:920, stroke:C.red, 'stroke-width':4 }, AG.gm); });
