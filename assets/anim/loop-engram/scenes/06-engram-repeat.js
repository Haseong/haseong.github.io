(() => {
const PZ = ['레오', '나르도', '다', '빈치'], W = [150, 200, 110, 150], chips = (cx, y) => { let x = cx - (W.reduce((a, b) => a + b) + 60) / 2; return PZ.map((s, i) => { const g = G(A2, x + W[i] / 2, y); box(g, -W[i] / 2, -44, W[i], 88, { fill:'#F0DDB0' }); label(s, 0, 18, g, { size:48, cls:'ko', ls:0 }); g.x0 = x + W[i] / 2; x += W[i] + 20; return g; }); };
const side = (cx, at, idx) => { const L = [...Array(8)].map((_, i) => { const r = box(A1, cx - 370, 760 - i * 70, 740, 54, { fill:i < 4 ? '#BCC8D2' : '#E2E7EA' }); hide(r); fade(r, (idx ? 0.5 : 0.1) + i * 0.05, 1, 0.3); return r; });
  const c = chips(cx, 920); c.forEach((g, i) => pop(tl, g, idx ? B[2] - 0.2 + i * 0.12 : 0.2 + i * 0.3, 0.4));
  const st = 0.75; for (let i = 0; i < 4; i++) { tl.to(L[i], { attr:{ fill:T.msg }, duration:0.35 }, at + i * st); c.forEach((g, k) => tl.to(g, { y:787 - i * 70, x:cx + (g.x0 - cx) * (1 - i * 0.06), scale:0.62, duration:st * 0.8 }, at + i * st)); }
  c.forEach(g => fade(g, at + 4 * st, 0, 0.3)); const n = G(A2, cx, 507); box(n, -280, -34, 560, 74, { fill:T.msg }); label('레오나르도 다빈치', 0, 20, n, { size:50, cls:'ko', ls:0 }); hide(n); pop(tl, n, at + 4 * st, 0.5, 0.5); bob(tl, n, at + 4 * st + 0.7, 2); return L; };
const L1 = side(500, B[1], 0), L2 = side(1420, B[2] + 0.4, 1);
label('1', 500, 190, A0, { size:120, fill:T.layer }); const s = label('2', 1420, 190, A0, { size:120, fill:T.layer }); hide(s); fade(s, B[2]);
const eq = label('=', 960, 700, TOP, { size:140, fill:C.red }); hide(eq); pop(tl, eq, B[3], 0.4);
[L1, L2].forEach((L, k) => { L.slice(0, 4).forEach((r, i) => tl.to(r, { attr:{ fill:'#E9B1AA', stroke:C.red }, duration:0.4 }, B[3] + 0.2 + i * 0.12)); const t = label('REASONING', k ? 1420 : 500, 380, TOP, { size:44, fill:T.layer }); hide(t); fade(t, B[3] + 0.8);
  L.slice(5).forEach((r, i) => glow(r, B[3] + 1.4 + i * 0.4 + k * 0.2, '#BCC8D2', 0.4)); }); wiggle(tl, eq, B[3] + 0.8, 5, 6, 0.25);
finish(tl, DUR, CUES);
})();
