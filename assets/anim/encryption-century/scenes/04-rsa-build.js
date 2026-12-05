// 04-rsa: A 영역 — t=0 은 03 끝(_CONTRACT §5 "03 → 04") 재현, 이어서 RSA 인수 블록
gsap.defaults({ smoothOrigin:false });   // SVG transformOrigin 보정으로 x·y 가 밀리는 것 방지 (좌표 고정)
const K = { dh:[], cross:[], keys:[], two:[], pt:[] };
const a0 = $('L-a0'), a1 = $('L-a1'), a2 = $('L-a2'), LT = $('L-top'), defs = document.querySelector('defs');
// 중심 좌표 칩 (letter 래퍼)
const chip = (p, s, col, cx, cy, w, h, fs) => letter(p, s, col, cx - w / 2, cy - h / 2, { w, h, fs });
const txt = (p, s, x, y, col, fs, o = {}) => { const t = el('text', Object.assign({ x, y, fill:col, 'font-size':fs, class:'mono',
  'text-anchor':'middle' }, o), p); t.textContent = s; return t; };
const gradL = (id, c1, c2) => { const g = el('linearGradient', { id, x1:'0', x2:'1' }, defs);
  el('stop', { offset:'0', 'stop-color':c1 }, g); el('stop', { offset:'1', 'stop-color':c2 }, g); return `url(#${id})`; };

// ── 03 끝 배치 (계약 좌표)
K.gp = chip(a1, 'g=5 p=23', C.P, 675, 150, 200, 84, 34);
K.s6 = chip(a1, '6', C.A, 300, 330, 120, 84, 44);
K.s15 = chip(a1, '15', C.B, 1050, 330, 120, 84, 44);
K.m8 = chip(a1, '8', C.P, 300, 520, 120, 84, 44);
K.m19 = chip(a1, '19', C.P, 1050, 520, 120, 84, 44);
// 교차 화살표: 03 끝 경로와 같게 (362,545→990,690 / 988,545→360,690)
K.cross = [el('path', { d:'M362 545L990 690', fill:'none', stroke:C.P, 'stroke-width':4, 'marker-end':'url(#ahc)', opacity:0.35 }, a0),
  el('path', { d:'M988 545L360 690', fill:'none', stroke:C.P, 'stroke-width':4, 'marker-end':'url(#ahc)', opacity:0.35 }, a0)];
K.keys = [keyIcon(a1, C.S, 190, 735, 1), keyIcon(a1, C.S, 940, 735, 1)];
K.two = [txt(a1, '2', 300, 880, C.S, 48), txt(a1, '2', 1050, 880, C.S, 48)];
K.dh = [K.gp, K.s6, K.s15, K.m8, K.m19, ...K.cross, ...K.keys, ...K.two];

// ── 메시지 줄 y100 (b3 에 등장)
for (let i = 0; i < 10; i++) { K.pt.push(letter(a2, MSG[i], C.MSG, MX(i), 100)); gsap.set(K.pt[i], { opacity:0 }); }
K.a65 = txt(a2, '65', MX(4) + 48, 214, C.MSG, 28, { opacity:0 });

// ── 인수 블록: p·q (S) → n (P), e (P)·d (S)
K.p = chip(a1, '61', C.S, 230, 290, 180, 100, 56);
K.q = chip(a1, '53', C.S, 230, 450, 180, 100, 56);
K.x = txt(a1, '×', 230, 384, C.fg, 40, { opacity:0 });
const gSP = gradL('gSP', C.S, C.P);
K.br = [el('path', { d:'M320 290C400 290 400 370 478 370', pathLength:1, fill:'none', stroke:gSP, 'stroke-width':5 }, a0),
  el('path', { d:'M320 450C400 450 400 370 478 370', pathLength:1, fill:'none', stroke:gSP, 'stroke-width':5 }, a0)];
K.flash = K.br.map(b => { const f = b.cloneNode(); f.setAttribute('stroke', C.white); f.setAttribute('filter', 'url(#glow)');
  f.setAttribute('opacity', 0); a0.appendChild(f); return f; });
K.n = chip(a1, '3233', C.P, 640, 370, 300, 130, 76);
K.nl = txt(a1, 'n', 640, 290, C.P, 30, { opacity:0 });
K.div = txt(a1, '÷ 2', 1030, 395, C.dim, 72, { opacity:0 });
K.e = chip(a1, 'e=17', C.P, 1030, 290, 280, 100, 50);
K.d = chip(a1, 'd=2753', C.S, 1030, 450, 280, 100, 50);
K.ed = [el('path', { d:'M792 340L888 290', stroke:C.P, 'stroke-width':3, 'stroke-dasharray':'6 6' }, a0),
  el('path', { d:'M792 400L888 450', stroke:gSP, 'stroke-width':3, 'stroke-dasharray':'6 6' }, a0)];
K.rsa = txt(a1, 'RSA', 1225, 250, C.dim, 24, { opacity:0 });
// 시험 나눗셈 소수 타일 2..61 (9×2, y600·720) — b2 에서 차례로 켜진다
K.PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61];
K.pr = K.PR.map((v, i) => { const t = letter(a1, String(v), C.CI, 90 + (i % 9) * 126, 600 + Math.floor(i / 9) * 120, { w:110, h:84, fs:40 });
  gsap.set(t, { opacity:0 }); return t; });
gsap.set([K.p, K.q, K.n, K.e, K.d, ...K.br, ...K.ed], { opacity:0 });
