// player.js — 루트 통합 플레이어: 16장면을 영상 하나처럼 이어 재생 (index.html)
const SC = [ // [파일, 길이(s, cues/NN.json duration), ko 제목, en 제목] — 00 승인 후 01~15 추가
  ["00-enigma", 56.4, "에니그마: 글자마다 바뀌는 키", "Enigma: a new key for every letter"],
  ["01-secret-key", 45.4, "섀넌: 키 하나로 잠그고 연다 (비밀키·대칭키)", "Shannon: one key locks and unlocks (secret / symmetric key)"],
  ["02-des", 44.3, "DES: 컴퓨터 시대의 표준 비밀키", "DES: the secret-key standard of the computer age"],
  ["03-diffie-hellman", 54.6, "디피–헬만: 자물쇠는 나눠 주고 비밀은 둘이 만든다 (공개키·비대칭키)", "Diffie–Hellman: share the lock, make the secret together (public / asymmetric key)"],
  ["04-rsa", 49.3, "RSA: 곱하기는 쉽고 쪼개기는 어렵다", "RSA: easy to multiply, hard to factor"],
  ["05-hash", 48.3, "해시: 메시지의 지문", "Hash: a fingerprint of the message"],
  ["06-ecc-ecdh", 49.2, "타원곡선과 ECDH: 32바이트 키", "Elliptic curves and ECDH: a 32-byte key"],
  ["07-des-to-aes", 46.8, "DES → AES", "DES → AES"],
  ["08-tls13", 47.2, "TLS 1.3: 자물쇠 아이콘 뒤의 조립", "TLS 1.3: the assembly behind the padlock"],
  ["09-shor", 48.8, "쇼어: 양자컴퓨터가 노리는 곳", "Shor: where quantum computers strike"],
  ["10-lattice", 50.6, "격자와 LWE: 잡음 섞인 방정식", "Lattices and LWE: equations with noise"],
  ["11-ml-kem", 47.3, "ML-KEM: 양자내성 키 캡슐", "ML-KEM: a quantum-safe key capsule"],
  ["12-hybrid", 42.7, "하이브리드: 자물쇠 두 개를 함께", "Hybrid: two locks at once"],
  ["13-ai-shock", 66.2, "2026년 가을: AI가 암호를 두드리다", "Autumn 2026: AI knocks on cryptography"],
  ["14-agility", 68.6, "크립토 애자일리티: 깨질 것을 전제로", "Crypto-agility: built to be replaced"],
  ["15-recap", 42.3, "한 줄로 이어 보기", "The whole chain in one line"],
];
const LANG = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ko';
const TX = {
  ko: { title:'암호화 100년 — 에니그마에서 양자내성암호까지', alt:'English', altQ:'?lang=en', detail:'상세',
        play:'재생 (Space)', pause:'일시정지 (Space)', prev:'이전 장 (←)', next:'다음 장 (→)', fs:'전체화면', start:'재생' },
  en: { title:'100 Years of Encryption — from Enigma to Post-Quantum', alt:'한국어', altQ:'?', detail:'Detail',
        play:'Play (Space)', pause:'Pause (Space)', prev:'Previous (←)', next:'Next (→)', fs:'Fullscreen', start:'Play' },
}[LANG];
const N = SC.length, OFF = [0];
SC.forEach((s, i) => OFF.push(OFF[i] + s[1]));
const TOT = OFF[N];
const $ = id => document.getElementById(id);
const nn = i => String(i).padStart(2, '0');
const title = i => SC[i][LANG === 'en' ? 3 : 2];
const fmt = s => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const sceneAt = g => { let i = 0; while (i < N - 1 && g >= OFF[i + 1]) i++; return i; };
const qs = s => s + (LANG === 'en' ? '&lang=en' : '');

// ---- 상태: 시계는 부모가 쥔다 (G = 전체 초). 장면 tl 은 매 프레임 seek 로 따라온다 ----
// 이중 버퍼: 보이는 프레임 A, 다음 장면을 숨겨 미리 로드하는 프레임 B. 준비되면 교체(검정 배경 유지, 흰 화면 없음)
let G = 0, playing = true, drag = false, cur = -1, last = 0, waitN = 0, autoBlocked = false;
const RATE = Math.max(0.1, Math.min(16, parseFloat(new URLSearchParams(location.search).get('rate')) || 1));   // 테스트용 가속
const FR = [$('f'), $('f2')];
const slot = FR.map(el => ({ el, i: -1, ready: false }));
let vis = 0;                                            // 보이는 슬롯 번호
const tlOf = s => { try { const w = s.el.contentWindow; return s.ready && w && w.tl && w.__pc === 1 ? w : null; } catch (e) { return null; } };
const url = i => 'scenes/' + SC[i][0] + '.html' + qs('?ui=0&play=0');
function want(s, i) {                                   // 슬롯 s 에 장면 i 를 (없으면) 로드
  if (s.i === i) return; s.i = i; s.ready = false; s.el.src = url(i); }
FR.forEach((el, k) => el.addEventListener('load', () => {
  const s = slot[k], w = (() => { try { return el.contentWindow; } catch (e) { return null; } })();
  if (!w) return;
  const ok = () => { if (w.tl && w.__pc === 1) { w.tl.pause(); s.ready = true; hook(w); return true; } };
  if (!ok()) { let n = 0; const iv = setInterval(() => { if (ok() || ++n > 100) clearInterval(iv); }, 50); }
}));
function hook(w) { if (w.__hooked) return; w.__hooked = 1;
  w.addEventListener('keydown', key); w.addEventListener('click', () => toggle()); }
function show(k) { if (vis === k) return; vis = k;
  FR[k].style.visibility = 'visible'; FR[k].style.zIndex = 2;
  FR[1 - k].style.zIndex = 1; FR[1 - k].style.visibility = 'hidden'; }
const globalT = () => G;
const localT = () => G - OFF[Math.max(0, cur)];

// 프레임 루프
function frame(now) {
  const dt = Math.min(0.25, (now - last) / 1000); last = now;
  const i = sceneAt(G), A = slot[vis], B = slot[1 - vis];
  if (A.i !== i) {                                      // 장면이 바뀌어야 한다
    if (B.i !== i) want(B, i);
    const wb = tlOf(B);
    if (wb) { wb.seek(G - OFF[i]); show(1 - vis); }     // 준비된 뒤에만 교체 → 깜빡임 없음
  }
  const S = slot[vis], w = tlOf(S);
  if (S.i === i && w) {
    waitN = 0;
    if (playing && !drag && !document.hidden) { G = Math.min(TOT, G + dt * RATE); if (G >= TOT) { G = TOT - 0.01; playing = false; } }
    const li = Math.min(SC[i][1], G - OFF[i]);
    if (Math.abs(w.tl.time() - li) > 0.001) w.seek(li);
    // 다음 장면 미리 로드 (남은 시간 8초 이내, 숨긴 슬롯)
    const o = slot[1 - vis];
    if (i < N - 1 && SC[i][1] - li < 8 && o.i !== i + 1) want(o, i + 1);
    if (cur !== i) { cur = i; history.replaceState(null, '', location.pathname + location.search + '#' + nn(i)); }
  } else if (playing && ++waitN > 300) {                // 5초 넘게 준비 안 되면 해당 프레임 다시 로드
    waitN = 0; const s = slot[1 - vis].i === i ? slot[1 - vis] : slot[vis]; s.i = -1; want(s, i);
  }
  if (!drag) ui();
  requestAnimationFrame(frame);
}
// rAF 가 멈추는 환경(백그라운드 탭) 대비: 시계는 rAF 가 돌 때만 흐른다 → 복귀하면 그 자리에서 이어감
function load(i, t = 0, play = playing) {
  i = Math.max(0, Math.min(N - 1, i));
  seekG(OFF[i] + Math.max(0, Math.min(SC[i][1] - 0.05, t)), play); }
function seekG(g, play = playing) { G = Math.max(0, Math.min(TOT - 0.05, g)); playing = play; $('big').style.display = 'none'; ui(); }
function setPlay(p) { if (p && G >= TOT - 0.05) G = 0; playing = p; autoBlocked = false; $('big').style.display = 'none'; ui(); }
const toggle = () => setPlay(!playing);
document.addEventListener('visibilitychange', () => { last = performance.now(); });

function ui() {
  const g = globalT(), p = (g / TOT) * 100;
  $('fill').style.width = p + '%'; $('knob').style.left = p + '%';
  $('tm').textContent = fmt(g) + ' / ' + fmt(TOT);
  $('now').textContent = cur < 0 ? '' : nn(cur) + ' · ' + title(cur);
  $('pp').textContent = playing ? '❚❚' : '▶'; $('pp').title = playing ? TX.pause : TX.play;
  document.querySelectorAll('#list li').forEach((li, k) => li.classList.toggle('on', k === cur));
}
// ---- 슬라이드바 (초 단위, 챕터 눈금, 툴팁) ----
const trk = $('trk'), tip = $('tip');
for (let i = 1; i < N; i++) { const k = document.createElement('div'); k.className = 'tick';
  k.style.left = (OFF[i] / TOT * 100) + '%'; $('rail').appendChild(k); }
const gAt = x => { const r = trk.getBoundingClientRect(); return Math.round(Math.max(0, Math.min(1, (x - r.left) / r.width)) * TOT); };
function hover(x) { const g = Math.min(gAt(x), TOT - 1), i = sceneAt(g), r = trk.getBoundingClientRect();
  tip.innerHTML = '<b>' + nn(i) + '</b>' + title(i) + ' · ' + fmt(g);
  tip.style.display = 'block';
  tip.style.left = Math.max(tip.offsetWidth / 2, Math.min(r.width - tip.offsetWidth / 2, x - r.left)) + 'px'; }

function scrub(x) { const g = gAt(x); seekG(g, false); hover(x);
  const p = g / TOT * 100; $('fill').style.width = p + '%'; $('knob').style.left = p + '%';
  $('tm').textContent = fmt(g) + ' / ' + fmt(TOT); }
trk.addEventListener('pointerdown', e => { drag = true;
  trk.setPointerCapture(e.pointerId); scrub(e.clientX); });
trk.addEventListener('pointermove', e => { hover(e.clientX); if (drag) scrub(e.clientX); });
trk.addEventListener('pointerup', e => { if (!drag) return; drag = false; scrub(e.clientX); setPlay(true); });
trk.addEventListener('pointerleave', () => { if (!drag) tip.style.display = 'none'; });

// ---- 버튼·키 ----
$('pp').onclick = toggle;
$('big').onclick = () => setPlay(true);
$('prev').onclick = () => load(localT() > 3 ? cur : cur - 1, 0, true);
$('next').onclick = () => load(cur + 1, 0, true);
$('fs').onclick = () => { const p = $('player');
  if (document.fullscreenElement) document.exitFullscreen();
  else (p.requestFullscreen || p.webkitRequestFullscreen || (() => {})).call(p); };
function key(e) {
  if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.key === ' ') { e.preventDefault(); toggle(); }
  else if (e.key === 'ArrowRight') load(cur + 1, 0, true);
  else if (e.key === 'ArrowLeft') load(cur - 1, 0, true);
  else if (e.key === 'f') $('fs').onclick();
}
addEventListener('keydown', key);
['prev', 'next', 'fs'].forEach(k => $(k).title = TX[k]);

// ---- 목록 ----
const L = $('list');
SC.forEach((s, i) => { const li = document.createElement('li');
  li.innerHTML = `<span class="n">${nn(i)}</span><span class="t"></span><span class="d">${fmt(s[1])}</span>` +
    `<a target="_blank" rel="noopener" href="scenes/${s[0]}.html${LANG === 'en' ? '?lang=en' : ''}">${TX.detail} ↗</a>`;
  li.querySelector('.t').textContent = title(i);
  li.onclick = e => { if (e.target.tagName === 'A') return; load(i, 0, true); scrollTo({ top: 0, behavior: 'smooth' }); };
  L.appendChild(li); });
document.title = TX.title; $('ttl').textContent = TX.title; document.documentElement.lang = LANG;
$('alt').textContent = TX.alt; $('alt').href = location.pathname + TX.altQ;

// ---- 시작: #NN 또는 #t=초 ----
function fromHash() { const h = location.hash.slice(1);
  if (h.startsWith('t=')) return seekG(parseFloat(h.slice(2)) || 0, true);
  const n = parseInt(h, 10); load(isNaN(n) ? 0 : n, 0, true); }
addEventListener('hashchange', () => { const h = location.hash.slice(1);
  if (h.startsWith('t=') || parseInt(h, 10) !== cur) fromHash(); });
fromHash();

requestAnimationFrame(t => { last = t; requestAnimationFrame(frame); });
// 테스트·디버그용 상태 (vis 슬롯, 장면, 전체·장면 시간, 보이는 프레임의 tl 시간)
window.__P = () => { const S = slot[vis], w = tlOf(S);
  return { G: +G.toFixed(2), cur, vis, si: S.i, ready: !!w, tlT: w ? +w.tl.time().toFixed(2) : null, playing,
    other: slot[1 - vis].i, otherReady: !!tlOf(slot[1 - vis]) }; };
