// 05-hash: 타임라인 2 (b5~end) + 재생 제어
const brk = (c, t) => { tl.to(c.box, { attr:{ stroke:C.red }, duration:0.3 }, t)
  .to(c.g, { x:6, duration:0.06, yoyo:true, repeat:5, ease:'none' }, t + 0.2)
  .to(c.mark, { opacity:1, duration:0.3 }, t + 0.6)
  .fromTo(c.mark, { scale:0.4 }, { scale:1, transformOrigin:'50% 50%', duration:0.4, ease:'back.out(1.7)' }, t + 0.6); };

// b5 20.6 — MD5 (1992) → 2004 충돌
L('b5', 20.6);
railTo(tl, K.R, 1992, 20.6, 0.8);
tl.to(H.sha1.g, { opacity:0.35, duration:0.3 }, 20.6).to(H.sha2.g, { opacity:0.35, duration:0.3 }, 20.6)
  .to(H.md5.yr, { opacity:1, duration:0.1 }, 20.6).set(H.md5.yr, { textContent:'1992' }, 20.6);
railSpan(tl, K.R, 1992, 2004, 21.6, 1.2);
tl.set(H.md5.yr, { textContent:'2004' }, 22.8);
H.md5.ar.forEach(a => tl.to(a, { attr:{ 'stroke-width':7 }, duration:0.25, yoyo:true, repeat:1 }, 22.4));
brk(H.md5, 23.0);
tl.to(H.md5.hb[0], { attr:{ stroke:C.red }, duration:0.3 }, 23.2)
  .to(H.md5.mark, { scale:1.15, transformOrigin:'50% 50%', duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 24.4);

// b6 26.5 — SHA-1 도 2017 년 충돌, ≈9.2×10¹⁸ 번
L('b6', 26.5);
tl.to(H.md5.g, { opacity:0.45, duration:0.3 }, 26.5).to(H.md5.mark, { opacity:0.45, duration:0.3 }, 26.5)
  .to(H.sha1.g, { opacity:1, duration:0.3 }, 26.5);
railTo(tl, K.R, 2017, 26.6, 1.0);
railSpan(tl, K.R, 1992, 2017, 26.6, 1.0);
tl.set(H.sha1.yr, { textContent:'2017' }, 27.2);
H.sha1.ar.forEach(a => tl.to(a, { attr:{ 'stroke-width':7 }, duration:0.25, yoyo:true, repeat:1 }, 27.6));
brk(H.sha1, 28.2);
tl.to(H.sha1.hb[0], { attr:{ stroke:C.red }, duration:0.3 }, 28.4).to(H.cnt, { opacity:1, duration:0.3 }, 29.2);
const cv = { v:0 };
tl.to(cv, { v:9.2, duration:2.4, ease:'power2.out', onUpdate:() => { H.cnt.textContent = '≈' + cv.v.toFixed(1) + '×10¹⁸'; } }, 29.2)
  .to(H.cnt, { scale:1.12, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 31.8);

// b7 33.9 — 그래서 SHA-2 · SHA-3
L('b7', 33.9);
tl.to([H.sha1.g, H.sha1.mark, H.cnt], { opacity:0.45, duration:0.3 }, 33.9)
  .to(H.sha2.g, { opacity:1, duration:0.3 }, 33.9)
  .to(H.sha2.box, { attr:{ stroke:C.hash }, duration:0.3 }, 34.0)
  .to(H.sha2.mark, { opacity:1, duration:0.3 }, 34.4)
  .fromTo(H.sha2.mark, { scale:0.4 }, { scale:1, transformOrigin:'50% 50%', duration:0.4, ease:'back.out(1.7)' }, 34.4)
  .to(H.funT, { scale:1.15, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 34.8)
  .to(H.d1, { y:'-=8', duration:0.2, yoyo:true, repeat:1, stagger:0.04, ease:'sine.inOut' }, 35.6);

// b8 37.8 — 서명은 가벼워졌지만 공개키는 여전히 크다: 128 비트에 3072
L('b8', 37.8);
tl.to(K.seal, { attr:{ 'stroke-width':8 }, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut' }, 37.8)
  .to([...H.l2, ...H.d2, H.tick, H.ne, H.len], { opacity:0, duration:0.4 }, 38.4)
  .to(H.cards.map(c => c.g), { opacity:0.2, duration:0.5 }, 38.6)
  .to([H.md5.mark, H.sha1.mark, H.sha2.mark, H.cnt], { opacity:0.2, duration:0.5 }, 38.6)
  .to(H.fun, { opacity:0.3, duration:0.5 }, 38.6).to(H.d1, { opacity:0.5, duration:0.5 }, 38.6)
  .set(K.rTxt, { textContent:'2048', attr:{ x:BX(2048) } }, 38.8)
  .set(K.rExt, { opacity:0 }, 38.8).set(K.ruler, { opacity:1 }, 38.8)
  .fromTo([K.ruler, K.rTxt], { opacity:0 }, { opacity:1, duration:0.4, immediateRender:false }, 38.9);
const rv = { v:2048 };
tl.to(K.rFill, { attr:{ width:1140 }, duration:1.8 }, 39.6)
  .to(rv, { v:3072, duration:1.8, onUpdate:() => { K.rTxt.textContent = Math.round(rv.v); } }, 39.6)
  .to(K.rTxt, { attr:{ x:1180 }, duration:1.8 }, 39.6);
gaugeTo(tl, K.G, 'P', 128, 40.4, 1.2);
tl.to(K.ruler.firstChild, { attr:{ stroke:C.red, 'stroke-width':4 }, duration:0.3 }, 42.2)
  .to(K.ruler, { x:6, duration:0.06, yoyo:true, repeat:5, ease:'none' }, 42.4)
  .to(K.rTxt, { fill:C.red, duration:0.3 }, 42.4)
  .to(K.G.P.fill, { opacity:0.6, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 43.2);
L('end', 46.8);
tl.to(K.rFill, { opacity:0.6, duration:0.4, yoyo:true, repeat:5, ease:'sine.inOut' }, 44.0);

finish(tl, 48.3, [[0, 'fingerprint'], [5.4, 'fixed'], [10.3, 'avalanche'], [14.2, 'collision'], [20.6, 'md5'],
  [26.5, 'sha1'], [33.9, 'sha2'], [37.8, 'bigkey']]);
