// 07-des-to-aes: 타임라인 1 (b1~b4). 시작초 = SCRIPT 07 (앞 시작 + 길이 + 0.4)
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const L = (n, t) => tl.addLabel(n, t);
const pop = (t0, o, t, s = 1.15) => tl.to(o, { scale:s, transformOrigin:'50% 50%', duration:0.2, yoyo:true, repeat:1, ease:'back.out(1.7)' }, t);

// t=0 = 06 끝: S 56 빨강, R 점 2006 구간 1985─2006
tl.set(D7.G.S.fill, { attr:{ fill:C.red } }, 0)
  .set(D7.R.span, { attr:{ x:D7.R.yx(1985), width:D7.R.yx(2006) - D7.R.yx(1985) } }, 0);

// b1 0.0 — EFF 전용 기계가 DES 열쇠를 전부 대입
L('b1', 0);
railTo(tl, D7.R, 1998, 0, 0.8);
tl.to(D7.R.span, { attr:{ x:D7.R.yx(1998), width:0 }, duration:0.6 }, 0)
  .to(D7.curve, { opacity:0.1, duration:0.6 }, 0.2)
  .to(D7.pt, { opacity:1, duration:0.4, stagger:0.03, ease:'power3.out' }, 0.2)
  .fromTo(D7.cab, { opacity:0, y:20 }, { opacity:1, y:0, duration:0.5, ease:'power3.out' }, 0.3)
  .fromTo(D7.kw, { opacity:0, y:20 }, { opacity:1, y:0, duration:0.5, ease:'power3.out' }, 0.5)
  .to(D7.bar[0].g, { opacity:1, duration:0.4 }, 0.6)
  .to(D7.chips, { opacity:1, attr:{ stroke:C.S }, duration:0.25, yoyo:true, repeat:9, stagger:{ each:0.03, grid:[8, 4], from:'start' }, ease:'sine.inOut' }, 1.2)
  .to(D7.bars, { opacity:1, duration:0.2, yoyo:true, repeat:13, stagger:0.05, ease:'sine.inOut' }, 1.2)
  .to(D7.kroll, { y:-960, duration:5.6, ease:'power1.in' }, 1.2)
  .to(D7.bar[0].f, { attr:{ width:1050 }, duration:5.8, ease:'none' }, 1.2)
  .to(D7.found, { opacity:1, duration:0.2 }, 7.0).set(D7.rows[32], { attr:{ fill:C.green }, opacity:1 }, 7.0)
  .to(D7.ok, { opacity:1, duration:0.3 }, 7.1).to(D7.desBox, { attr:{ 'stroke-width':8 }, duration:0.2 }, 7.1)
  .to(D7.des, { x:6, duration:0.06, yoyo:true, repeat:5, ease:'none' }, 7.2)
  .to(D7.n1856, { scale:1.15, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:1 }, 4.0)
  .to(D7.usd, { scale:1.15, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:1 }, 4.6)
  .to(D7.found, { opacity:0.4, duration:0.3, yoyo:true, repeat:3 }, 7.6);

// b2 8.9 — PC 10만 대와 함께: 22h15m. S 막대 붕괴
L('b2', 8.9);
const clk = { m:0 };
tl.to([D7.rows[32], D7.found, D7.ok], { opacity:0.3, duration:0.3 }, 8.9).set(D7.kroll, { y:0 }, 9.2)
  .to(D7.pcG, { opacity:1, duration:0.3 }, 8.9)
  .from(D7.pcs, { y:20, opacity:0, duration:0.3, stagger:0.04, ease:'power3.out' }, 8.9)
  .set(D7.bar[0].f, { attr:{ width:0 } }, 9.2).set(D7.timer, { opacity:1, textContent:'0h00m' }, 9.2)
  .to(D7.bar[0].f, { attr:{ width:1050 }, duration:3.2, ease:'none' }, 9.4)
  .to(D7.kroll, { y:-960, duration:3.2, ease:'none' }, 9.4)
  .to(clk, { m:1335, duration:3.2, ease:'none', onUpdate:() => { const m = Math.round(clk.m);
    D7.timer.textContent = `${(m / 60) | 0}h${String(m % 60).padStart(2, '0')}m`; } }, 9.4)
  .to(D7.pcs, { opacity:0.5, duration:0.2, yoyo:true, repeat:13, stagger:0.04 }, 9.4)
  .to(D7.chips, { opacity:1, duration:0.2, yoyo:true, repeat:7, stagger:0.02 }, 9.4)
  .to(D7.timer, { scale:1.15, transformOrigin:'100% 50%', duration:0.25, yoyo:true, repeat:1 }, 12.6);
gaugeGhost(tl, D7.G, 'S', 56, 12.6);
tl.to(D7.G.g, { x:6, duration:0.06, yoyo:true, repeat:5, ease:'none' }, 12.6)
  .to(D7.des, { x:6, duration:0.06, yoyo:true, repeat:5, ease:'none' }, 12.6);
gaugeTo(tl, D7.G, 'S', 0, 13.0, 0.8);
tl.to(D7.xS, { opacity:1, duration:0.3 }, 13.5)
  .to(D7.B.stash, { attr:{ 'stroke-width':6 }, duration:0.3, yoyo:true, repeat:1 }, 13.6);

// b3 14.8 — 공개 공모: 후보 15
L('b3', 14.8);
railTo(tl, D7.R, 1997, 14.8, 0.6);
tl.to([D7.cab, D7.kw, D7.timer, D7.bar[0].g], { opacity:0, duration:0.4, ease:'power2.in' }, 14.8)
  .to(D7.des, { scale:0.35, x:-475, y:285, svgOrigin:'675 510', opacity:0.5, duration:0.8 }, 14.9)
  .to(D7.cand, { opacity:1, duration:0.4, stagger:0.03, ease:'power3.out' }, 14.9)
  .from(D7.cand, { y:'+=24', duration:0.4, stagger:0.03, ease:'power3.out' }, 14.9)
  .to(D7.tally, { opacity:1, duration:0.3 }, 15.2);
pop(tl, D7.tally, 15.5);
tl.to(D7.pcG, { opacity:0.3, duration:0.4 }, 14.8).to(D7.pcs, { y:'-=4', duration:0.3, yoyo:true, repeat:5, stagger:0.05 }, 15.8);
tl.to(D7.cand, { y:'-=8', duration:0.4, yoyo:true, repeat:1, stagger:0.05, ease:'sine.inOut' }, 16.5);

// b4 18.2 — 결선 5 → Rijndael 1
L('b4', 18.2);
tl.to(D7.cand.filter((g, k) => !FIN.includes(k)), { opacity:0.15, duration:0.4, stagger:0.03 }, 18.6)
  .set(D7.tally, { textContent:'5' }, 19.2);
pop(tl, D7.tally, 19.2);
tl.to(FIN.map(k => D7.cand[k]), { scale:1.1, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3, stagger:0.15 }, 19.6)
  .to(FIN.filter(k => k !== 7).map(k => D7.cand[k]), { opacity:0.15, duration:0.4, stagger:0.05 }, 21.8)
  .set(D7.tally, { textContent:'1' }, 22.3);
pop(tl, D7.tally, 22.3);
tl.to(D7.cand[7], { x:375, y:345, scale:3, transformOrigin:'0 0', duration:0.9 }, 22.6)
  .to(D7.tally, { opacity:0, duration:0.3 }, 22.6)
  .to(D7.cand.filter((g, k) => k !== 7), { opacity:0, duration:0.4 }, 22.6)
  .to(D7.rij, { opacity:1, duration:0.4 }, 23.4)
  .to(D7.cand[7].firstChild, { attr:{ 'stroke-width':2 }, duration:0.3, yoyo:true, repeat:3 }, 23.6);
