// 15-recap: 타임라인 1 (b1~b3). 라벨·시작초 = design/15-recap.md 표
const tl15 = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const L15 = (n, t) => tl15.addLabel(n, t);
const pop15 = (o, t, s = 0.4) => tl15.to(o, { opacity:1, duration:0.3 }, t)
  .fromTo(o, { scale:s }, { scale:1, transformOrigin:'50% 50%', duration:0.45, ease:'back.out(1.7)' }, t);
const yx = K.R.yx;
const railYr = (y, t) => { railTo(tl15, K.R, y, t, 0.6);
  tl15.to(K.R.span, { attr:{ x:yx(1945), width:yx(y) - yx(1945) }, duration:0.6 }, t); };
// 카드 k 그림 등장: 테두리 실선·선명, 그림 튀기기, 흐름 막대, 레일 연도
function card(k, t) { const c = RC.cards[k];
  tl15.to(c._bd, { opacity:1, attr:{ 'stroke-dasharray':'none' }, duration:0.3 }, t)
    .fromTo(c._fl, { opacity:0.35 }, { opacity:0.06, duration:0.6, ease:'sine.out', immediateRender:false }, t)
    .to(RC.pics[k], { opacity:1, duration:0.35 }, t)
    .fromTo(RC.pics[k], { scale:0.6 }, { scale:1, duration:0.5, ease:'back.out(1.7)' }, t)
    .to(RC.yrs[k], { attr:{ fill:COL[k] }, duration:0.3 }, t);
  if (k) tl15.to(RC.flow[k - 1], { opacity:1, duration:0.3 }, t);
  railYr(YRS[k], t); }

// t=0 = 14 끝(68.6) 상태(13 요소 + 14 슬롯 랙·위 띠·연표). 0~0.8 에 흐리게 접고, 카드 틀 9칸·메시지 줄이 뜬다
L15('b1', 0);
const old13 = [...K.p, K.card, K.mon, K.mdot, K.lx, K.lm, K.labX, K.labM, K.plus, K.key, K.stamp, ...AG.all, ...AG.old, AG.x35];
tl15.to(old13, { opacity:0, duration:0.5, ease:'power2.in' }, 0.05).to(K.tiles, { opacity:0, y:'-=10', duration:0.4, stagger:0.03 }, 0.05)
  .from(RC.cards.slice(0, 8), { opacity:0, y:'+=20', duration:0.4, stagger:0.04, ease:'power3.out' }, 0.2)
  .from(RC.yrs, { opacity:0, duration:0.3, stagger:0.04 }, 0.3)
  .to(RC.pt, { opacity:1, duration:0.35, stagger:0.03, ease:'power3.out' }, 0.3)
  .to([...RC.slots, RC.base, ...RC.gl, ...RC.glab], { opacity:0.6, duration:0.5 }, 0.4);
tl15.to(K.R.span, { attr:{ x:yx(1945), width:0 }, duration:0.6 }, 0);
railTo(tl15, K.R, 1945, 0, 0.6);
card(0, 0.8); card(1, 1.9); card(2, 3.0);
tl15.to(RC.cards[1]._bd, { attr:{ 'stroke-width':6 }, duration:0.25, yoyo:true, repeat:1 }, 3.4);

// b2 4.4 — 공개키 RSA·타원곡선, 짧아진 DES → AES
L15('b2', 4.4);
card(3, 4.4); card(4, 5.6); card(5, 6.9);
tl15.fromTo(RC.des, { attr:{ fill:C.red } }, { attr:{ fill:C.dim }, duration:0.5 }, 7.6)
  .fromTo(RC.aes, { opacity:0 }, { opacity:1, duration:0.4 }, 8.0)
  .to(RC.aes, { scale:1.2, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 8.4)
  .to(RC.pics[4], { y:-6, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 8.6);

// b3 9.8 — 양자컴퓨터가 공개키를 위협 → 격자 → 하이브리드
L15('b3', 9.8);
tl15.to(RC.qc, { opacity:1, duration:0.4 }, 9.9)
  .fromTo(RC.qc, { scale:0.35 }, { scale:0.7, duration:0.5, ease:'back.out(1.7)' }, 9.9);
RC.qa.forEach((p, i) => drawOn(tl15, p, 10.3 + i * 0.15, 0.6, 'power2.out'));
tl15.to([RC.cards[3]._bd, RC.cards[4]._bd, RC.cards[2]._bd], { attr:{ stroke:C.red }, duration:0.2 }, 10.9)
  .to([RC.cards[2], RC.cards[3], RC.cards[4]], { x:'+=5', duration:0.07, yoyo:true, repeat:5, ease:'none' }, 11.0);
drawOn(tl15, RC.qg, 11.6, 0.8, 'power2.out');
card(6, 12.2); card(7, 13.6);
tl15.to([RC.cards[2]._bd, RC.cards[3]._bd, RC.cards[4]._bd], { attr:{ stroke:C.P }, opacity:0.6, duration:0.4 }, 13.0)
  .to(RC.pics[7], { scale:1.1, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 14.6);
