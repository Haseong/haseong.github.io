// 15-recap: 타임라인 2 (b4~end) — 게이지 되감기(_CONTRACT §2) + 정리 + 재생 제어
const M = $('L-meter');
const gX = { S:tx(M, '✕', 1600, 822, C.red, 48, { opacity:0 }), P:tx(M, '✕', 1600, 888, C.red, 48, { opacity:0 }) };
const bar = (r, v, t, d = 0.45) => tl15.to(r, { attr:{ y:GB - bh(v), height:bh(v) }, duration:d }, t);
const flash = (k, t) => { tl15.fromTo(RC.cards[k]._fl, { opacity:0.45 }, { opacity:0.06, duration:0.5, ease:'sine.out', immediateRender:false }, t);
  if (t >= 15.7 && t < 21) railTo(tl15, K.R, YRS[k], t, 0.3); };
const gcol = (k, c, t) => tl15.to(K.G[k].fill, { attr:{ fill:c }, duration:0.15 }, t);

// b5 20.1(원래 15.7, 아래에서 +4.4 이동) — 되감기: 67→0, 56, P 112, 128, S 56빨강→256, P 0, P 192 → 최종 S 128 / P 192
L15('b5', 15.7);
tl15.to([RC.base, ...RC.gl, ...RC.glab, ...RC.slots], { opacity:1, duration:0.4 }, 15.7)
  .to(K.G.S.ghost, { opacity:0, duration:0.3 }, 15.7)
  .to([RC.qc, ...RC.qa, RC.qg], { opacity:0, duration:0.4 }, 15.7)
  .to(AG.gm, { opacity:0, duration:0.3 }, 15.7);   // 14 의 P 퇴역 눈금은 되감기 전에 걷는다
gaugeTo(tl15, K.G, 'S', 67, 15.8, 0.35); gaugeTo(tl15, K.G, 'P', 0, 15.8, 0.35); flash(0, 15.8); bar(RC.sb[0], 67, 15.8, 0.35);
gaugeGhost(tl15, K.G, 'S', 67, 16.2); gcol('S', C.red, 16.2); gaugeTo(tl15, K.G, 'S', 0, 16.3, 0.3);
bar(RC.sb[0], 0, 16.3, 0.3); tl15.to([gX.S, RC.x0, RC.ghost[0]], { opacity:1, duration:0.2 }, 16.5);
tl15.to([gX.S, K.G.S.ghost], { opacity:0, duration:0.2 }, 16.9); gcol('S', C.S, 16.9);
gaugeTo(tl15, K.G, 'S', 56, 16.9, 0.4); flash(1, 16.9); bar(RC.sb[1], 56, 16.9); bar(RC.sb[2], 56, 17.0); flash(2, 17.0);
tl15.to(RC.pb[2], { opacity:1, duration:0.3 }, 17.1);
gaugeTo(tl15, K.G, 'P', 112, 17.5, 0.4); flash(3, 17.5); bar(RC.sb[3], 56, 17.5); bar(RC.pb[3], 112, 17.5);
gaugeTo(tl15, K.G, 'P', 128, 18.0, 0.3); flash(4, 18.0); bar(RC.sb[4], 56, 18.0); bar(RC.pb[4], 128, 18.0);
gcol('S', C.red, 18.5); tl15.to(RC.xD, { opacity:1, duration:0.2 }, 18.5).to(K.G.g, { x:5, duration:0.06, yoyo:true, repeat:3, ease:'none' }, 18.5);
gcol('S', C.S, 18.9); gaugeTo(tl15, K.G, 'S', 256, 18.9, 0.5); flash(5, 18.9); bar(RC.sb[5], 256, 18.9, 0.5); bar(RC.pb[5], 128, 18.9);
gaugeGhost(tl15, K.G, 'P', 128, 19.6); gcol('P', C.red, 19.6); gaugeTo(tl15, K.G, 'P', 0, 19.6, 0.3);
tl15.to([gX.P, RC.x6], { opacity:1, duration:0.2 }, 19.8);
flash(6, 19.6); bar(RC.sb[6], 128, 19.6); gaugeTo(tl15, K.G, 'S', 128, 19.6, 0.4); gaugeGhost(tl15, K.G, 'S', 256, 19.6);
tl15.to([gX.P, RC.x6, K.G.P.ghost], { opacity:0, duration:0.25 }, 20.3); gcol('P', C.P, 20.3);
gaugeTo(tl15, K.G, 'P', 192, 20.3, 0.5); bar(RC.pb[6], 192, 20.3, 0.5); flash(7, 20.6); bar(RC.sb[7], 128, 20.6); bar(RC.pb[7], 192, 20.6);
tl15.to([K.G.S.fill, K.G.P.fill], { opacity:0.6, duration:0.3, yoyo:true, repeat:1 }, 21.0);

// b6 26.0(원래 21.6) — 비밀키는 길이로, 공개키는 수학을 바꿔 가며
L15('b6', 21.6);
tl15.to(RC.band.S, { opacity:1, duration:0.3, stagger:0.12 }, 21.7).to(RC.lenN, { opacity:1, duration:0.4 }, 22.0)
  .to([RC.sb[1], RC.sb[5]], { attr:{ fill:'#ffd27a' }, duration:0.3, yoyo:true, repeat:1 }, 22.2)
  .to(RC.band.P, { opacity:1, duration:0.3, stagger:0.1 }, 23.6).to(RC.mathN, { opacity:1, duration:0.4 }, 23.9)
  .to(RC.pb.filter(Boolean), { opacity:0.6, duration:0.3, yoyo:true, repeat:1 }, 24.2)
  .to([RC.pics[3], RC.pics[4], RC.pics[6]], { scale:1.12, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1, stagger:0.25 }, 24.6);

// b7 30.9(원래 26.5) — MEET AT NINE 은 그동안 다른 방식으로 잠겼다: 카드마다 다른 암호문
L15('b7', 26.5);
tl15.to(RC.pt, { y:84, duration:0.2, yoyo:true, repeat:1, stagger:0.05, ease:'sine.inOut' }, 26.6);
RC.rows.forEach((r, i) => { const t = 27.2 + i * 1.0;
  drawOn(tl15, RC.links[i], t, 0.3, 'power2.out'); flash(r._k, t + 0.2);
  tl15.to(RC.pt, { opacity:0, duration:0.15 }, t + 0.2).to(r, { opacity:1, duration:0.2 }, t + 0.25)
    .to(r, { opacity:0, duration:0.15 }, t + 0.9).to(RC.links[i], { opacity:0.2, duration:0.2 }, t + 0.9); });
tl15.to(RC.pt, { opacity:1, duration:0.3 }, 31.2);

// b8 36.3(원래 31.9) — 깨지는 역사, 그래서 바뀌는 역사: 왼→오 물결, 다음 빈 칸 ?
L15('b8', 31.9);
tl15.to([RC.lenN, RC.mathN, ...RC.band.S, ...RC.band.P], { opacity:0.3, duration:0.4 }, 31.9);
for (let k = 0; k < 8; k++) { const t = 32.0 + k * 0.22; flash(k, t);
  if (k < 7) tl15.fromTo(RC.flow[k], { opacity:0.3 }, { opacity:1, duration:0.2, immediateRender:false }, t + 0.1); }
tl15.to(RC.cards[8], { opacity:1, duration:0.4 }, 33.9)
  .to(K.R.span, { attr:{ width:K.R.yx(2035) - K.R.yx(1945) }, duration:0.8 }, 33.9);   // 레일은 14 에서 늘어난 2035 까지
railTo(tl15, K.R, 2035, 33.9, 0.8);
pop15(RC.q, 34.3, 0.4);
L15('end', 36.4);
tl15.to(RC.q, { scale:1.12, transformOrigin:'50% 50%', duration:0.4, yoyo:true, repeat:2, ease:'sine.inOut' }, 35.3)
  .to(RC.cards[8]._bd, { opacity:0.9, duration:0.4, yoyo:true, repeat:2, ease:'sine.inOut' }, 35.5)
  .to(RC.pt, { y:94, duration:0.3, yoyo:true, repeat:1, stagger:0.03, ease:'sine.inOut' }, 36.4);

// 새 문장 삽입(2026-12-05): 15.7 이후 전부 +4.4 밀고, 비운 15.7~20.1 에 b4 를 넣는다
tl15.shiftChildren(4.4, true, 15.7);
// b4 15.7 — 그 격자마저 언제든 바꿔 끼울 수 있게: 사슬 끝(격자·하이브리드)에 소켓 핀·⇄, 빈 칸에 HQC, 격자 ⇄ HQC 맞바꿨다 되돌림
L15('b4', 15.7);
tl15.to([RC.qc, ...RC.qa, RC.qg], { opacity:0, duration:0.4 }, 15.7)
  .to(RC.pins, { opacity:1, duration:0.35, stagger:0.15 }, 15.8)
  .to(RC.cards[8], { opacity:1, duration:0.4 }, 16.1)
  .to(RC.cards[8]._bd, { opacity:1, attr:{ stroke:C.hqc, 'stroke-dasharray':'none' }, duration:0.4 }, 16.1)
  .to(RC.hq, { opacity:1, duration:0.3 }, 16.2)
  .fromTo(RC.hq, { scale:0.6 }, { scale:1, transformOrigin:'50% 50%', duration:0.45, ease:'back.out(1.7)' }, 16.2);
pop15(RC.sw, 16.7, 0.4);
tl15.to(RC.pics[7], { opacity:0.15, duration:0.3 }, 17.1).to(RC.pics[7], { opacity:1, duration:0.3 }, 19.4)
  .to(RC.pics[6], { x:268, duration:0.8 }, 17.4).to(RC.hq, { x:CX(6) - 62, duration:0.8 }, 17.4)
  .to(RC.sw, { scale:1.3, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 17.5)
  .to(RC.pics[6], { x:0, duration:0.8 }, 18.5).to(RC.hq, { x:CX(8) - 62, duration:0.8 }, 18.5)
  .to(RC.pins.map(g => g.children), { opacity:0.95, duration:0.2, yoyo:true, repeat:1, stagger:0.04 }, 19.0)
  .to([RC.hq, RC.cards[8]], { opacity:0, duration:0.4 }, 19.5)
  .to(RC.cards[8]._bd, { opacity:0.5, attr:{ stroke:C.mute, 'stroke-dasharray':'9 8' }, duration:0.01 }, 19.95)
  .to([...RC.pins, RC.sw], { opacity:0.45, duration:0.4 }, 19.5);

finish15(tl15, 42.3, [[0, 'chain'], [4.4, 'curves'], [9.8, 'quantum'], [15.7, 'swapLattice'], [20.1, 'rewind'],
  [26.0, 'lengthMath'], [30.9, 'message'], [36.3, 'history']]);
