// 12-hybrid: 타임라인 2 (b6~end) + 재생 제어
const pkRun = t => H.pk.forEach((p, k) => tl.set(p, { x:1440, y:174 }, t + k * 0.7)
  .to(p, { opacity:1, duration:0.2 }, t + k * 0.7).to(p, { x:1656, duration:1.0, ease:'none' }, t + k * 0.7)
  .to(p, { opacity:0, duration:0.2 }, t + k * 0.7 + 0.9));

// b6 23.5 — 클라우드플레어로 들어오는 연결의 73%
L('b6', 23.5);
tl.to(H.doc, { opacity:0.35, duration:0.4 }, 23.5)
  .to(H.waf, { opacity:1, duration:0.4 }, 23.6)
  .from(H.wc, { opacity:0, duration:0.2, stagger:0.006 }, 23.6)
  .to(H.wc.slice(0, 73), { attr:{ fill:C.P, stroke:C.P }, duration:0.15, stagger:0.03 }, 24.4);
const hp = { v:0 };
tl.to(hp, { v:73, duration:2.2, ease:'none', onUpdate:() => { H.pct.textContent = Math.round(hp.v) + '%'; } }, 24.4);
pkRun(24.2);
tl.to(H.pct, { scale:1.15, smoothOrigin:false, transformOrigin:'100% 50%', duration:0.3, yoyo:true, repeat:1 }, 26.8)
  .to(H.wc.slice(0, 73), { attr:{ 'fill-opacity':0.6 }, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 27.2);

// b7 29.4 — 양자컴퓨터 이후에도 대화가 지켜진다
L('b7', 29.4);
pkRun(29.4);
drawOn(tl, H.eB, 29.9, 0.35, 'power2.out');
tl.to(H.eX, { opacity:1, duration:0.2 }, 30.3).to([H.eB, H.eX], { opacity:0, duration:0.3 }, 31.0)
  .to(H.G.P.fill, { opacity:0.6, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 29.8)
  .to(H.key.firstChild, { attr:{ 'stroke-width':14 }, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 30.2)
  .to(H.key, { y:'-=8', duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 31.6);

// b8 33.3 — 지금 모아 둔 암호문을 나중에 여는 공격(HNDL)도 막는다
L('b8', 33.3);
tl.to([...H.cp, H.hg], { opacity:0, duration:0.6 }, 33.4)
  .to(H.B.stash, { attr:{ stroke:C.E }, duration:0.4 }, 33.8)
  .to(H.sl, { opacity:1, duration:0.3, stagger:0.2 }, 34.2)
  .fromTo(H.sl, { scale:0.1 }, { scale:0.4, duration:0.4, stagger:0.2, ease:'back.out(1.7)' }, 34.2)
  .to(H.B.st, { y:'-=6', duration:0.25, yoyo:true, repeat:1, stagger:0.04 }, 34.8)
  .to([H.lkX._body, H.lkM._body], { attr:{ 'stroke-width':9 }, duration:0.3, yoyo:true, repeat:3 }, 35.0)
  .to(H.wc.slice(0, 73), { attr:{ 'fill-opacity':0.6 }, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 35.6);

// b9 37.7 — 남은 건 상대가 누구인지 증명하는 서명
L('b9', 37.7);
tl.to([H.waf, H.doc, H.mg], { opacity:0, duration:0.4 }, 37.7)
  .to(H.stamp, { opacity:1, duration:0.4 }, 38.1)
  .fromTo(H.stamp, { scale:0.5 }, { scale:1, smoothOrigin:false, svgOrigin:'1080 760', duration:0.5, ease:'back.out(1.7)' }, 38.1);
pop(H.sq, 38.5, '50% 70%');
tl.to(H.stamp, { attr:{ 'stroke-dashoffset':42 }, duration:3.2, ease:'none' }, 39.0)
  .to(H.sq, { scale:1.12, smoothOrigin:false, transformOrigin:'50% 70%', duration:0.4, yoyo:true, repeat:3, ease:'sine.inOut' }, 39.4)
  .to(H.key, { x:'+=10', duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 40.4);

finish(tl, 42.7, [[0, 'whichMath'], [4.9, 'both'], [7.8, 'combine'], [14.7, 'oneFails'], [18.1, 'rfc'],
  [23.5, 'share73'], [29.4, 'safeLater'], [33.3, 'stopHNDL'], [37.7, 'signature']]);
