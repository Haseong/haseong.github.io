// player-ctl.js — always-visible controller: play/pause, seek bar with sentence ticks, replay, fullscreen, caption.
// ?ui=0 / ?capture=1 / ?t= hide it. Leaving the viewport pauses; coming back resumes unless the reader paused.
(() => {
  const q = new URLSearchParams(location.search), bare = q.get('ui') === '0' || q.has('capture') || q.has('t');
  const tl = window.tl; if (!tl) { setTimeout(() => location.reload(), 600); return; }
  window.__pc = 1;
  addEventListener('message', e => { const d = e.data || {}; if (d.cmd === 'seek') window.seek(+d.t || 0); });
  if (bare) { if (q.get('play') === '0') window.seek(0); return; }
  const css = document.createElement('style');
  css.textContent = `#stage{height:calc(100vh - 84px)!important} svg{max-width:calc((100vh - 84px)*16/9)!important}
  #pc{position:fixed;left:0;right:0;bottom:0;height:84px;box-sizing:border-box;padding:4px 12px 6px;background:#222321;color:#F4F3E6;font:600 14px "Pretendard","Apple SD Gothic Neo",sans-serif}
  #cap{height:40px;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.35;word-break:keep-all}
  #row{display:flex;align-items:center;gap:8px;height:34px}
  #row button{background:none;border:0;color:#F4F3E6;font-size:17px;min-width:34px;height:34px;cursor:pointer;padding:0}
  #bar{position:relative;flex:1;height:34px} #bar input{position:absolute;inset:0;width:100%;height:34px;margin:0;accent-color:#4FB3B7;cursor:pointer;z-index:2}
  #bar i{position:absolute;top:25px;width:2px;height:6px;background:#9b9a8c} #tm{font-variant-numeric:tabular-nums;font-size:12px}
  @media(max-width:520px){#cap{font-size:12px}#pc{padding:4px 6px}}`;
  document.head.appendChild(css);
  const pc = document.createElement('div'); pc.id = 'pc';
  pc.innerHTML = '<div id="cap"></div><div id="row"><button id="pp" aria-label="재생/멈춤"></button><button id="re" aria-label="처음부터">↺</button><div id="bar"><input type="range" min="0" step="0.05" aria-label="위치"></div><span id="tm"></span><button id="fs" aria-label="전체화면">⛶</button></div>';
  document.body.appendChild(pc);
  const by = i => document.getElementById(i), r = pc.querySelector('input'); r.max = DUR;
  CUES.forEach(([t]) => { if (!t) return; const k = document.createElement('i'); k.style.left = t / DUR * 100 + '%'; by('bar').appendChild(k); });
  const f = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  let want = true, vis = false, drag = false;
  const run = () => { if (want && vis && !drag && !document.hidden) tl.play(); else tl.pause(); };
  const sync = () => { const t = tl.time(); if (!drag) r.value = t; by('tm').textContent = f(t) + ' / ' + f(DUR);
    by('pp').textContent = want && t < DUR ? '❚❚' : '▶'; let c = ''; CUES.forEach(([s, x]) => { if (t >= s - 0.01) c = x; });
    if (by('cap').textContent !== c) by('cap').textContent = c; requestAnimationFrame(sync); };
  const toggle = () => { if (tl.time() >= DUR - 0.02) { window.seek(0); want = true; } else want = !want; run(); };
  by('pp').onclick = toggle; by('stage').onclick = toggle; by('re').onclick = () => { window.seek(0); want = true; run(); };
  r.addEventListener('input', () => { drag = true; window.seek(+r.value); }); r.addEventListener('change', () => { drag = false; run(); });
  by('fs').onclick = () => { const d = document, e = d.documentElement; d.fullscreenElement ? d.exitFullscreen() : (e.requestFullscreen || e.webkitRequestFullscreen || (() => {})).call(e); };
  addEventListener('keydown', e => { if (e.key === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); toggle(); } });
  document.addEventListener('visibilitychange', run);
  window.seek(0); new IntersectionObserver(es => { vis = es[es.length - 1].isIntersecting; run(); }, { threshold:0.4 }).observe(by('stage'));
  sync();
})();
