// 03-diffie-hellman: b2~b3 비대칭 무대 (build 다음에 로드). 큰 카드 둘: 왼쪽 P(공개, 자물쇠) · 오른쪽 S(개인, 열쇠)
H.card = [[110, C.P], [700, C.S]].map(([x, c]) => el('rect', { x, y:230, width:540, height:640, rx:28, fill:c, 'fill-opacity':0.05,
  stroke:c, 'stroke-width':3, opacity:0 }, a0));
// 자물쇠 s2.4 (192×240) 중심 (380,470), 열쇠 s1.4 (308×126) 중심 (970,470)
gsap.set(H.lock, { x:380 - 96, y:470 - 130, scale:2.4 });
gsap.set(H.keyR, { x:970 - 154, y:470 - 63, scale:1.4 });
gsap.set(H.ne, { attr:{ y:494, 'font-size':72 } });
H.neBg = el('rect', { x:645, y:430, width:60, height:80, rx:12, fill:C.bg }, a1); a1.appendChild(H.ne);
gsap.set(H.neBg, { opacity:0 });
gsap.set(H.pubL, { attr:{ x:380, y:280 } }); gsap.set(H.prvL, { attr:{ x:970, y:280 } });
gsap.set(H.ring, { attr:{ cx:970, cy:480, r:180 } });
// 복제 자물쇠: 왼쪽 카드 아래 줄 (누구에게나) — A·B·E 머리글자 아래
H.copyXY = [[150, 640], [340, 640], [530, 640]];
H.copyWho = ['A', 'B', 'E'].map((w, k) => tx(a1, H.copyXY[k][0] + 36, 790, w, C[w], 30, { opacity:0 }));
