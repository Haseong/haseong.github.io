// 01-attention: 밀도 보강 타임라인 (tl1 뒤)
// b1 — 00 잔상은 0.15 로 남겨 둠(지우지 않음): ghost 퇴장 tween 을 뒤로 미룸
tl.set(E.ghost, { opacity:0.15, y:0 }, 0.61).to(E.ghost, { opacity:0, y:40, duration:0.6, ease:'power2.in' }, 4.9);
// b2 — 점수표 옆: 행 미니칩·출력 카드 틀 + 아래 쌍 36칸
tl.to(E.lrow, { opacity:0.9, duration:0.3, stagger:0.06, ease:'power3.out' }, 5.2)
  .to(E.oc, { opacity:1, duration:0.4 }, 5.3)
  .to(E.orow, { opacity:0.2, duration:0.3, stagger:0.05 }, 5.4)
  .to(E.pb, { opacity:1, duration:0.3 }, 5.4)
  .to(E.pc, { opacity:0.35, duration:0.15, stagger:0.02 }, 5.5);
// b4 — w5 행 출력 켜짐
tl.to(E.orow[5], { opacity:1, duration:0.4 }, 17.6)
  .to(E.lrow[5]._bd, { attr:{ stroke:C.cyan }, duration:0.3 }, 15.7).to(E.lrow[5]._bd, { attr:{ stroke:C.line }, duration:0.3 }, 21.1);
// b5 — 모든 행 동시에
tl.to(E.orow, { opacity:1, duration:0.4 }, 22.0)
  .to(E.pc, { opacity:0.9, duration:0.3 }, 22.0);
// b6 — 첫 단어 연결: w0 행·w5 행 강조
tl.to(E.orow.slice(1, 5), { opacity:0.35, duration:0.4 }, 26.0).to(E.orow.slice(1, 5), { opacity:1, duration:0.4 }, 29.6);
// b7 — 순서 몰라: 행 미니칩 섞였다 돌아옴, 출력도 그대로 → red
E.lrow.forEach((c, i) => tl.to(c, { y:420 + [3, 4, 2, 0, 1, 5][i] * 68, duration:0.8 }, 30.5).to(c, { y:420 + i * 68, duration:1.0 }, 32.6));
tl.to(E.oc, { attr:{ stroke:C.red }, duration:0.3 }, 31.6).to(E.oc, { attr:{ stroke:C.line }, duration:0.4 }, 36.6);
// b8 — RoPE: 출력 행이 위치만큼 조금씩 달라짐
E.orow.forEach((g, r) => tl.to(g, { x:-6 * r, duration:0.6 }, 35.8 + r * 0.12).to(g, { x:0, duration:0.6 }, 38.4));
// b9 — 층 카드 8장(y400~872)이 들어오면 막대는 층 오른쪽(x660~)으로 좁힘
tl.to(E.pb, { attr:{ x:650, width:620 }, duration:0.6 }, 41.2)
  .to(E.pc, { x:(k) => 360 - k * 10.6, attr:{ width:12 }, duration:0.6 }, 41.2);
// b9 — 층 카드가 왼쪽으로 들어옴: 미니칩·출력 카드 비킴(격자가 720 으로 이동)
tl.to([...E.lrow], { opacity:0, x:'-=40', duration:0.4 }, 41.2)
  .to([E.oc, ...E.orow], { opacity:0.25, x:'+=0', duration:0.4 }, 41.2)
  .to(E.oc, { opacity:0, duration:0.3 }, 41.6).to(E.orow, { opacity:0, duration:0.3 }, 41.6);
// b10 — 쌍 36 → 144: 칸이 4배로 쪼개짐
E.pc2 = [...Array(144)].map((_, k) => el('rect', { x:664 + k * 4.12, y:890, width:3, height:30, rx:1, fill:WC[k % 6], opacity:0 }, $('L-a1')));
tl.to(E.pc, { opacity:0, duration:0.3 }, 46.2)
  .to(E.pc2, { opacity:0.9, duration:0.1, stagger:0.004 }, 46.2)
  .to(E.pb, { attr:{ stroke:C.red }, duration:0.3 }, 47.4);
// handoff: 02 시작 배치(기존)로 — 막대 퇴장
tl.to([E.pb, ...E.pc2], { opacity:0, duration:0.6 }, 54.4);
