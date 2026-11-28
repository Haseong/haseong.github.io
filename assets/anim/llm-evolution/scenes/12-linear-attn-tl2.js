// 12-linear-attn: 타임라인 2 (b5~b8) + finish
// b5 21.1 — 00 RNN 메모 잔상이 돌아와 메모 카드와 겹침
T('b5', 21.1);
tl.to([E.kvn, E.mul, E.tile], { opacity:0, duration:0.3 }, 21.1)
  .to([E.kvn, E.mul, E.tile], { opacity:0.2, duration:0.4 }, 25.0)
  .to(E.rnn, { opacity:1, duration:0.5, ease:'power3.out' }, 21.1)
  .from(E.rnn, { y:460, duration:0.6, ease:'back.out(1.7)' }, 21.1)
  .to(E.rb, { opacity:0.9, duration:0.25, stagger:0.2 }, 21.7)
  .to(E.bands, { opacity:1, duration:0.15, yoyo:true, repeat:1, stagger:0.2 }, 21.7)
  .to(E.rnn, { x:E.MX, y:E.MY, scale:E.MS, duration:1.2 }, 23.4)
  .to(E.rnn, { opacity:0, duration:0.5 }, 24.4)
  .to(E.mbd, { attr:{ 'stroke-width':2.4 }, duration:0.3, yoyo:true, repeat:1 }, 24.6);

// b6 26.0 — 계속 더하기: 띠마다 다른 단어색 조각이 겹쳐 쌓임
T('b6', 26.0);
[3, 4, 5, 0].forEach((i, s) => beat(i, 26.0 + s * 1.2));
tl.to(E.smear, { opacity:0.75, duration:0.4, stagger:{ each:0.22, from:'start' } }, 26.4);

// b7 31.4 — 뭉개짐: blur, Q 가 읽어도 답이 흐림
T('b7', 31.4);
tl.to(E.blur, { attr:{ stdDeviation:3 }, duration:1.6 }, 31.4)
  .to(E.out, { opacity:0.3, duration:0.3 }, 31.4)
  .to(E.qa, { attr:{ stroke:C.cyan }, opacity:0.4, duration:0.3, yoyo:true, repeat:1 }, 32.4)
  .to(E.mbd, { attr:{ stroke:C.white }, duration:0.15, yoyo:true, repeat:1 }, 33.0)
  .set(E.out.querySelectorAll('rect'), { attr:{ fill:C.mute } }, 33.3)
  .to(E.out, { opacity:1, duration:0.4 }, 33.3)
  .to(E.smear, { x:'+=4', duration:0.6, yoyo:true, repeat:3, stagger:0.01, ease:'sine.inOut' }, 33.6);

// b8 36.3 — 기억이 흐려진다: red (이 장면 첫 red)
T('b8', 36.3);
tl.to(E.qm, { opacity:1, duration:0.4, ease:'back.out(1.7)' }, 36.3)
  .to(E.mbd, { attr:{ stroke:C.red }, duration:0.3 }, 36.5)
  .to(E.memo, { x:'+=6', duration:0.05, yoyo:true, repeat:5 }, 36.6)
  .to(E.bands.concat(E.smear), { opacity:0.35, duration:0.5, yoyo:true, repeat:3, ease:'sine.inOut' }, 37.2)
  .to(E.blur, { attr:{ stdDeviation:3.6 }, duration:1.5 }, 38.0);
T('end', 40.3);
// handoff 복귀 (40.3~41.3): 13 in 기하로
tl.to(E.memo, { x:380, y:190, scale:3, duration:1.0 }, 40.3)
  .to(E.q, { x:980, y:262, scale:1, duration:1.0 }, 40.3)
  .to(E.out, { x:1160, y:262, scale:1, duration:1.0 }, 40.3)
  .to(E.qL, { attr:{ x:990, y:250, 'font-size':30 }, duration:1.0 }, 40.3)
  .to(E.qa, { attr:{ x1:972, y1:310, x2:820, y2:310, 'stroke-width':4 }, duration:1.0 }, 40.3)
  .to(E.qo, { attr:{ x1:1012, y1:310, x2:1140, y2:310, 'stroke-width':4 }, duration:1.0 }, 40.3)
  .to(E.qm, { attr:{ x:1230, y:330, 'font-size':56 }, duration:1.0 }, 40.3)
  .to([E.kvg, E.kvn, E.mul, E.tile], { opacity:0, duration:0.6 }, 40.3);
finish(tl, 41.8, [[0, 'memo'], [5.4, 'kv'], [10.8, 'fixed'], [15.7, 'n'], [21.1, 'rnn'], [26.0, 'overlap'], [36.3, 'blur']]);
