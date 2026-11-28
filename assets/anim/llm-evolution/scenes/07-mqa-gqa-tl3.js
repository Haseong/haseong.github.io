// 07-mqa-gqa: 타임라인 b5(GQA 묶음 공유) · b6(Llama 3 70B 64→8, 320 KiB)
const GX = [300, 1050], GH = i => (i < 4 ? 150 + 100 * i : 900 + 100 * (i - 4));
E.grp = GX.map(cx => el('rect', { x:cx - 200, y:96, width:400, height:760, rx:16, fill:'none',
  stroke:C.line, 'stroke-width':3, 'stroke-dasharray':'10 8', opacity:0 }, $('L-a0')));
// b5 20.1 — 2023 점 튀기기, 헤드 4+4 묶음, col-1 이 둘로 갈라짐
T('b5', 20.1);
tl.to(Rr.dot, { attr:{ r:20 }, duration:0.3, yoyo:true, repeat:1, ease:'back.out(3)' }, 20.1)
  .to(E.ttl, { opacity:0, duration:0.3 }, 20.1)
  .to(E.ttl2, { opacity:1, duration:0.3 }, 20.4)
  .to(E.cnt1, { opacity:0, duration:0.3 }, 20.2);
E.heads.forEach((h, i) => tl.to(h, { x:GH(i), duration:0.7 }, 20.3));
tl.to(E.grp, { opacity:1, duration:0.4 }, 20.3)
  .set(E.cols[1], { x:675 - CW, opacity:1 }, 21.0)
  .to(E.cols[0], { x:GX[0] - CW, duration:0.8 }, 21.0)
  .to(E.cols[1], { x:GX[1] - CW, duration:0.8 }, 21.0)
  .to(E.lnT, { x:i => GX[i < 4 ? 0 : 1], duration:0.6, stagger:0.03 }, 21.5)
  .to(E.qv, { h:30, duration:0.6, ease:'back.out(1.5)' }, 22.4)
  .to(E.qb, { attr:{ fill:C.green }, duration:0.4 }, 22.4)
  .to(E.sbar[2].g, { opacity:1, duration:0.3 }, 22.8)
  .to(E.sbar[2].r, { attr:{ y:480 - 85, height:85 }, duration:0.6 }, 22.8)
  .to(E.dial[2], { opacity:1, duration:0.3 }, 23.2)
  .to(E.grp, { attr:{ stroke:C.cyan }, duration:0.3, yoyo:true, repeat:1 }, 23.8);
// b6 25.5 — Llama 3 70B: 64 헤드 / 8 세트 / 320 KiB
T('b6', 25.5);
E.n8 = el('text', { x:80, y:916, fill:C.fg, 'font-size':60, class:'mono', opacity:0 }, $('L-top'));
E.n8.textContent = '8';
gsap.set(E.n64, { attr:{ y:212 } });
tl.to(E.chip, { opacity:1, duration:0.4 }, 25.5)
  .to(E.n64, { opacity:1, duration:0.5 }, 26.0)
  .to(E.n8, { opacity:1, duration:0.5 }, 26.3)
  .to(E.cols.slice(0, 2).map(c => c._p), { opacity:1, duration:0.3 }, 27.5)
  .to(E.cols.slice(0, 2), { scaleX:1.4, x:i => GX[i] - 56, duration:0.6, ease:'back.out(1.6)' }, 27.5)
  .to(E.kib, { opacity:1, duration:0.4 }, 28.5)
  .fromTo(E.kib, { scale:0.6 }, { scale:1, duration:0.5, ease:'back.out(2)' }, 28.5);
meterGhost(tl, M, 0.72, 28.7, 0.6);
tl.to(M.ghost, { opacity:0, duration:0.4 }, 29.4)
  .to(M.fill, { opacity:0.7, duration:0.25, yoyo:true, repeat:1 }, 29.4);
