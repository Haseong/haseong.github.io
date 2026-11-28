// player-ctl.js — 장면 상세 공통 재생 제어 (각 장면 html 맨 끝에서 로드)
// · 열면 0초부터 자동 재생, 다시 보이면(스크롤·탭 복귀) 처음부터
// · ?t=초 → 그 시점 정지(캡처용) · ?play=0 → 정지 · ?ui=0 → 컨트롤 숨김(통합 플레이어 iframe)
// · postMessage: {cmd:'play',t} {cmd:'pause'} {cmd:'seek',t} / 끝나면 parent 에 {ev:'ended'}
(() => {
  const q = new URLSearchParams(location.search);
  const fixed = q.has('t'), noAuto = q.get('play') === '0', ui = q.get('ui') !== '0' && !q.has('capture') && !fixed;
  const ctl = () => window.tl;
  const dur = () => window.DUR || (ctl() && ctl().duration()) || 0;
  const seekTo = t => { if (window.seek) window.seek(t); else { ctl().pause(); ctl().seek(t, false); } };
  const restart = () => { if (!ctl()) return; seekTo(0); ctl().play(0); };

  addEventListener('message', e => { const d = e.data || {}, tl = ctl(); if (!tl) return;
    if (d.cmd === 'seek') seekTo(+d.t || 0);
    else if (typeof finish === 'undefined') {                 // 00 은 common.js(finish) 를 안 쓴다
      if (d.cmd === 'play') tl.play(d.t || 0); else if (d.cmd === 'pause') tl.pause(); }
  });

  // 스크립트 하나라도 못 받으면(서버 연결 끊김) tl 이 없다 → 최대 6번 다시 로드
  const RK = 'pc-retry:' + location.pathname, ss = { get: k => { try { return sessionStorage.getItem(k); } catch (e) { return 0; } },
    set: (k, v) => { try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch (e) {} } };
  addEventListener('load', () => {
    const tl = ctl();
    const miss = performance.getEntriesByType('resource').some(r => r.initiatorType === 'script' && r.responseStatus === 0 && r.transferSize === 0 && r.decodedBodySize === 0);
    if (!tl || miss) { const n = +(ss.get(RK) || 0);
      if (n < 6) { ss.set(RK, n + 1); setTimeout(() => location.reload(), 200 + 300 * n); }
      return; }
    ss.set(RK, null); window.__pc = 1;
    tl.eventCallback('onComplete', () => { sync();
      try { if (parent !== window) parent.postMessage({ ev:'ended', dur:dur() }, '*'); } catch (e) {} });
    if (fixed || noAuto) { if (!fixed) seekTo(0); }
    else restart();
    if (ui) makeUI();
    if (fixed || noAuto || q.get('ui') === '0') return;     // 플레이어 iframe 은 부모가 제어
    let vis = null;                                            // 화면 밖 → 정지, 다시 들어오면 처음부터
    new IntersectionObserver(es => { const v = es[es.length - 1].isIntersecting;
      if (v && vis === false) restart(); else if (!v) tl.pause(); vis = v;
    }, { threshold: 0.3 }).observe(document.getElementById('stage') || document.body);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) tl.pause(); else if (vis !== false) restart(); });
  });

  let bar, btn, rng, tm, drag = false, hideT;
  const fmt = s => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  function sync() { if (!bar || !ctl()) return; const t = ctl().time();
    btn.textContent = ctl().isActive() ? '❚❚' : '▶';
    if (!drag) rng.value = t; tm.textContent = fmt(t) + ' / ' + fmt(dur()); }
  function show() { bar.style.opacity = 1; clearTimeout(hideT);
    hideT = setTimeout(() => { if (!drag) bar.style.opacity = 0; }, 2200); }
  function makeUI() {
    const css = document.createElement('style');
    css.textContent = `#pc{position:fixed;left:0;right:0;bottom:0;height:38px;display:flex;align-items:center;gap:10px;
      padding:0 14px;background:linear-gradient(transparent,rgba(11,15,23,.85));transition:opacity .4s;z-index:9;
      font:600 12px "JetBrains Mono",ui-monospace,monospace;color:#9aa7bb}
      #pc button{background:none;border:0;color:#e3e9f2;font-size:15px;cursor:pointer;width:26px;padding:0}
      #pc input{flex:1;accent-color:#4fd6e0;height:4px;cursor:pointer}`;
    document.head.appendChild(css);
    bar = document.createElement('div'); bar.id = 'pc';
    bar.innerHTML = '<button type="button" aria-label="play/pause">❚❚</button><input type="range" min="0" step="0.1"><span></span>';
    document.body.appendChild(bar);
    [btn, rng, tm] = bar.children; rng.max = dur();
    btn.onclick = () => { const tl = ctl(); if (tl.isActive()) tl.pause();
      else if (tl.progress() >= 1) restart(); else tl.play(); sync(); };
    rng.addEventListener('input', () => { drag = true; seekTo(+rng.value); sync(); });
    rng.addEventListener('change', () => { drag = false; ctl().play(); sync(); });
    addEventListener('keydown', e => { if (e.key === ' ') { e.preventDefault(); btn.onclick(); show(); } });
    ['mousemove', 'touchstart', 'pointerdown'].forEach(k => addEventListener(k, show, { passive: true }));
    bar.addEventListener('mouseenter', () => { clearTimeout(hideT); bar.style.opacity = 1; });
    show(); setInterval(sync, 200);
  }
})();
