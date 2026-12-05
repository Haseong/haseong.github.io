// 06-ecc-ecdh: 열쇠 크기 패널 · 휴대폰 · DES 상자 (_CONTRACT §5 "06 → 07" 좌표)
// 크기 패널 80,680 1170×250 : X25519 32칸(8×4) · RSA 384칸(32×12)
V.panel = el('g', { opacity:0 }, a2);
el('rect', { x:80, y:680, width:1170, height:255, rx:20, fill:C.card, stroke:C.line, 'stroke-width':2 }, V.panel);
txt(V.panel, 'X25519', 110, 722, C.P, 30, { 'text-anchor':'start' });
txt(V.panel, 'RSA', 470, 722, C.dim, 30, { 'text-anchor':'start' });
V.xg = el('g', {}, V.panel); V.xc = [];
for (let k = 0; k < 32; k++) V.xc.push(el('rect', { x:110 + (k % 8) * 30, y:745 + Math.floor(k / 8) * 30, width:26, height:26, rx:5,
  fill:C.P, opacity:0 }, V.xg));
V.rc = [];
for (let k = 0; k < 384; k++) V.rc.push(el('rect', { x:470 + (k % 32) * 16, y:738 + Math.floor(k / 32) * 16, width:13, height:13,
  rx:3, fill:C.dim, opacity:0 }, V.panel));
V.x32 = txt(V.panel, '', 230, 910, C.P, 40);
V.r384 = txt(V.panel, '', 1150, 840, C.dim, 44);
V.x12 = txt(V.panel, '×12', 1150, 900, C.fg, 36, { opacity:0 });
V.c25519 = txt(a2, 'Curve25519', 90, 276, C.dim, 22, { 'text-anchor':'start', opacity:0 });

// 휴대폰 (1030,170 200×380)
V.phone = el('g', { opacity:0 }, a2);
el('rect', { x:1030, y:170, width:200, height:380, rx:32, fill:C.card2, stroke:C.fg, 'stroke-width':4 }, V.phone);
el('rect', { x:1050, y:215, width:160, height:280, rx:10, fill:C.bg, stroke:C.line, 'stroke-width':2 }, V.phone);
el('rect', { x:1105, y:188, width:50, height:8, rx:4, fill:C.line }, V.phone);
el('circle', { cx:1130, cy:520, r:12, fill:'none', stroke:C.line, 'stroke-width':3 }, V.phone);
V.pk = lockIcon(V.phone, C.P, 1100, 410, 0.75);

// DES 상자 (02 와 같은 모양)
V.des = el('g', { opacity:0 }, a2);
V.desBox = el('rect', { x:375, y:360, width:600, height:300, rx:24, fill:C.card, stroke:C.S, 'stroke-width':4 }, V.des);
V.bars = [];
for (let k = 0; k < 16; k++) V.bars.push(el('rect', { x:415 + 34 * k, y:400, width:14, height:220, rx:7, fill:C.S, opacity:0.5 }, V.des));
V.desT = txt(V.des, 'DES', 675, 340, C.S, 48);
V.des56 = txt(V.des, '2⁵⁶', 675, 720, C.S, 40);
