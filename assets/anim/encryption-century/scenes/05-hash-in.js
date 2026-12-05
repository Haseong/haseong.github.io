// 05-hash: t=0 = 04 끝 배치. 04-rsa-build.js · 04-rsa-b.js 를 그대로 불러온 뒤 04 의 DUR 상태를 재현한다
const gSet = (G, k, v) => { const b = G[k]; b.v = v; gsap.set(b.fill, { attr:{ width:G.W * v / 256 } });
  b.txt.textContent = v ? v : ''; gsap.set(b.frame, { attr:{ stroke:C.line, 'stroke-dasharray':'none' }, opacity:1 }); };
gsap.set([...K.dh, ...K.pr, K.div, K.qm, K.okB, K.pk1, K.pk2], { opacity:0 });
gsap.set(B4.B, { opacity:1 });
gsap.set([...K.pt, K.a65, K.p, K.q, K.n, K.e, K.d, K.x, ...K.br, ...K.ed, K.nl, K.rsa], { opacity:0.35 });
gsap.set([...K.enc.all.slice(1), ...K.enc.f], { opacity:0.25 });
gsap.set([K.enc.c[0], K.sig.c[0], K.sig.f[0], K.sig.ar[0], K.sig.ic[0], K.sig.ok], { opacity:0 });
gsap.set([K.sig.c[1], K.sig.c[2], K.sig.ar[1], K.sig.ic[1], K.seal, K.ruler, K.r829, K.t829, K.rExt, K.doc, K.heavy], { opacity:1 });
gsap.set([...K.sig.f.slice(1)], { opacity:0.6 });
gsap.set([K.t2020, K.tCore], { opacity:0.4 });
[...K.enc.ar, K.sig.ar[1], ...K.br].forEach(p => p.setAttribute('stroke-dasharray', 'none'));
gsap.set(K.seal, { attr:{ stroke:C.red } });
gsap.set(K.rFill, { attr:{ width:BX(2048) - 90 } }); K.rTxt.textContent = '2048'; gsap.set(K.rTxt, { attr:{ x:BX(2048) + 20 } });
gsap.set(K.r829, { attr:{ width:BX(829) - 90 } }); gsap.set(K.rExt, { attr:{ width:BX(3072) - BX(2048) } });
gSet(K.G, 'P', 112);
// 레일: 04 끝 = 점 1977, 구간 1977─2020
gsap.set([K.R.dot, K.R.lab], { attr:{ cx:K.R.yx(1977), x:K.R.yx(1977) } }); K.R.lab.textContent = 1977;
gsap.set(K.R.span, { attr:{ x:K.R.yx(1977), width:K.R.yx(2020) - K.R.yx(1977) } });
