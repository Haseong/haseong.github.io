// 11-ml-kem: 타임라인 1 (b1~b4). 라벨·시작초 = design/11-ml-kem.md
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power2.inOut' } });
const L = (n, t) => tl.addLabel(n, t);
const kgx = (k, v) => K.G.x0 + K.G.W * v / 256;
tl.set(K.G.S.ghost, { attr:{ x1:kgx('S', 256), x2:kgx('S', 256) }, opacity:0.9 }, 0)
  .set(K.G.P.ghost, { attr:{ x1:kgx('P', 128), x2:kgx('P', 128) }, opacity:0.9 }, 0);
const cnt = (node, to, t, d, fmt = v => Math.round(v)) => { const o = { v:0 };
  tl.to(o, { v:to, duration:d, ease:'power1.out', onUpdate:() => { node.textContent = fmt(o.v); } }, t); };

// b1 0.0 — 2016 NIST 공모: 빈 캡슐이 질문이 되고, 82개 칸이 쏟아진다
L('b1', 0);
railTo(tl, K.R, 2016, 0, 0.8);
tl.to([K.lwe, K.fm, K.lock, K.key, K.tg], { opacity:0, duration:0.5, ease:'power2.in' }, 0)
  .to(K.lat, { opacity:0.12, duration:0.6 }, 0)
  .to([K.cap0, K.q0], { opacity:0, scale:0.2, smoothOrigin:false, transformOrigin:'50% 50%', duration:0.7, ease:'power2.in' }, 0.3)
  .to(K.grid, { opacity:1, duration:0.2 }, 0.5)
  .from(K.cells, { opacity:0, y:'+=24', duration:0.35, stagger:{ each:0.028, from:[3, 5], grid:[7, 12] }, ease:'power3.out' }, 0.5)
  .to(K.n82, { opacity:1, duration:0.3 }, 0.6);
cnt(K.n82, 82, 0.6, 2.6);
tl.to(K.dots, { opacity:1, duration:0.3 }, 3.4)
  .from(K.dots.children, { attr:{ r:0 }, duration:0.3, stagger:0.06, ease:'back.out(1.7)' }, 3.4)
  .to(K.n25, { opacity:1, duration:0.3 }, 4.9)
  .to(K.cells.map(c => c._bd), { attr:{ stroke:C.P }, duration:0.25, yoyo:true, repeat:1, stagger:{ each:0.015, from:'start' } }, 5.2);

// b2 7.4 — 2022 SIKE: 노트북 한 코어, 약 10분
L('b2', 7.4);
railTo(tl, K.R, 2022, 7.4, 0.8);
tl.to(K.cells.filter(c => c !== K.sk), { opacity:0.15, duration:0.4 }, 7.4)
  .to([K.dots, K.n25, K.n82], { opacity:0.3, duration:0.4 }, 7.4)
  .to(K.sk, { x:130, y:330, scale:3, duration:0.8 }, 7.6)
  .to(K.skChip, { opacity:1, attr:{ x:262, y:600 }, duration:0.4 }, 8.2)
  .to(K.lap, { opacity:1, duration:0.5 }, 8.4)
  .to(K.cores[0], { attr:{ 'fill-opacity':0.8 }, duration:0.25, yoyo:true, repeat:9, ease:'sine.inOut' }, 8.9)
  .to(K.bar, { attr:{ width:520 }, duration:2.6, ease:'none' }, 8.9);
cnt(K.min, 10, 8.9, 2.6);
tl.to(K.sk._bd, { attr:{ stroke:C.red }, duration:0.2 }, 11.6)
  .to(K.skX, { opacity:1, duration:0.2 }, 11.6)
  .fromTo(K.skX, { scale:0.4 }, { scale:1, smoothOrigin:false, transformOrigin:'44px 40px', duration:0.4, ease:'back.out(1.7)' }, 11.6)
  .to(K.sk, { x:136, duration:0.06, yoyo:true, repeat:5, ease:'none' }, 11.9)
  .to(K.min, { attr:{ fill:C.red }, duration:0.3 }, 12.0)
  .to(K.min, { scale:1.1, smoothOrigin:false, transformOrigin:'100% 50%', duration:0.3, yoyo:true, repeat:3 }, 12.4);

// b3 14.3 — 새 수학은 오래 검증해야: 돋보기가 줄마다 훑는다
L('b3', 14.3);
tl.to(K.lap, { opacity:0, duration:0.4 }, 14.3).to(K.skChip, { opacity:0, duration:0.3 }, 14.3)
  .to(K.sk, { x:K.sk._x0, y:K.sk._y0, scale:1, opacity:0.6, duration:0.6 }, 14.4)
  .to(K.cells.filter(c => c !== K.sk), { opacity:1, duration:0.4 }, 14.5)
  .to(K.mag, { opacity:1, duration:0.3 }, 14.9);
for (let r = 0; r < 7; r++) { const t = 15.0 + r * 0.5, row = K.cells.filter((c, n) => Math.floor(n / 12) === r && c !== K.ky);
  tl.fromTo(K.mag, { x:80, y:266 + r * 86 }, { x:1230, y:266 + r * 86, duration:0.48, ease:'none' }, t)
    .to(row, { opacity:0.12, duration:0.3, stagger:0.03 }, t + 0.1); }
tl.to(K.mag, { x:629, y:524, duration:0.4 }, 18.5)
  .to(K.ky._bd, { attr:{ stroke:C.P, 'stroke-width':5 }, duration:0.3 }, 18.0)
  .to(K.ky, { scale:1.2, smoothOrigin:false, transformOrigin:'50% 50%', duration:0.25, yoyo:true, repeat:1 }, 18.1);

// b4 18.7 — 2024·08 FIPS 203 ML-KEM. P 게이지 192
L('b4', 18.7);
railTo(tl, K.R, 2024, 18.7, 0.8); railSpan(tl, K.R, 2016, 2024, 19.0, 0.8);
tl.to(K.mag, { opacity:0, duration:0.3 }, 18.7)
  .to([...K.cells.filter(c => c !== K.ky), K.dots, K.n25, K.n82], { opacity:0, duration:0.4 }, 18.7)
  .to(K.ky, { x:631, y:464, scale:1, duration:0.6 }, 18.8)
  .to(K.ky, { scale:8, opacity:0, smoothOrigin:false, transformOrigin:'50% 50%', duration:0.7, ease:'power2.in' }, 19.4)
  .to(K.doc, { opacity:1, duration:0.6 }, 19.7)
  .from(K.doc, { scale:0.7, smoothOrigin:false, transformOrigin:'675px 500px', duration:0.7, ease:'back.out(1.4)' }, 19.7)
  .to([K.xP, K.G.P.ghost], { opacity:0, duration:0.5 }, 21.0)
  .to(K.lat, { opacity:0.22, duration:0.6 }, 21.0);
gaugeTo(tl, K.G, 'P', 192, 21.4, 1.4);
tl.to(K.G.P.fill, { opacity:0.6, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut' }, 23.0)
  .to(K.doc.children[4], { scale:1.08, smoothOrigin:false, transformOrigin:'50% 50%', duration:0.3, yoyo:true, repeat:1 }, 23.2);
