/* Studiare Scienze Motorie e Sportive — Prof. Andrea Bertelli
   Liceo Statale «Galileo Galilei» · Verona
   App a pagina singola, senza dipendenze. */
(function () {
  "use strict";

  /* ================= Utility ================= */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const app = $("#app");
  const root = document.documentElement;
  const T = window.TOPICS || [];
  const G = window.GAMES || {};
  const C = window.CLASSI || {};
  const byId = Object.fromEntries(T.map(t => [t.id, t]));
  const PL = { 1: "prime", 2: "seconde", 3: "terze", 4: "quarte", 5: "quinte" };
  const PLC = { 1: "Prime", 2: "Seconde", 3: "Terze", 4: "Quarte", 5: "Quinte" };
  const reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const finePointer = !!(window.matchMedia && matchMedia("(pointer: fine)").matches);

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const vib = p => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { /* non supportato */ } };
  const kVars = c => (c ? `--k:var(--c${c});--kb:var(--c${c}b)` : "--k:var(--m);--kb:var(--p)");
  const setK = c => {
    root.style.setProperty("--k", c ? `var(--c${c})` : "var(--m)");
    root.style.setProperty("--kb", c ? `var(--c${c}b)` : "var(--p)");
  };
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };

  /* ---------- Memoria locale (solo su questo dispositivo) ---------- */
  const KEY = "ssm-progressi-v1";
  let mem = {};
  try { mem = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { mem = {}; }
  mem._pref = mem._pref || {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { /* storage non disponibile */ } };
  const getBest = (tid, g) => (mem[tid] && mem[tid][g]) || 0;
  const setBest = (tid, g, v) => {
    mem[tid] = mem[tid] || {};
    if (v > (mem[tid][g] || 0)) { mem[tid][g] = v; save(); return true; }
    return false;
  };
  const GAME_KEYS = ["quiz", "vf", "abbina", "completa", "ordina", "gruppi", "flash"];
  const MAXT = GAME_KEYS.length * 3;
  const S = window.SCHEMI || {};
  const D = window.DOMANDE || {};
  const starsFor = p => (p >= 90 ? 3 : p >= 70 ? 2 : p >= 40 ? 1 : 0);
  const topicStars = tid => GAME_KEYS.reduce((a, g) => a + starsFor(getBest(tid, g)), 0);
  const passed = tid => GAME_KEYS.filter(g => getBest(tid, g) >= 70).length;
  const totalStars = () => T.filter(t => G[t.id]).reduce((a, t) => a + topicStars(t.id), 0);
  const MAX_STARS = T.filter(t => G[t.id]).length * MAXT;

  let lastClass = mem._pref.classe || 0;
  const rememberClass = c => { lastClass = c; mem._pref.classe = c; save(); };
  const topicClass = t => (t.classi.includes(lastClass) ? lastClass : t.classi.length === 5 ? 0 : t.classi[0]);

  /* ---------- Livelli ---------- */
  const LEVELS = [[0, "Principiante"], [5, "Esordiente"], [15, "Allievo"], [30, "Atleta"], [55, "Agonista"], [90, "Campione"], [140, "Fuoriclasse"], [210, "Leggenda"]];
  const levelOf = s => { let i = 0; LEVELS.forEach((l, k) => { if (s >= l[0]) i = k; }); return i; };
  function updateLvl() {
    const s = totalStars(), l = levelOf(s);
    $("#lvlBtn").innerHTML = `<i>${l + 1}</i><b>★ ${s}</b>`;
    $("#lvlBtn").setAttribute("aria-label", `${l + 1} ★ ${s}: livello ${LEVELS[l][1]}, ${s} stelle`);
  }

  /* ---------- Serie di giorni ---------- */
  function markActive() {
    const s = mem._streak || { last: "", n: 0 };
    const d = today();
    if (s.last === d) return;
    s.n = s.last === yesterday() ? s.n + 1 : 1;
    s.last = d; mem._streak = s; save();
  }
  const streakN = () => { const s = mem._streak; return s && (s.last === today() || s.last === yesterday()) ? s.n : 0; };

  /* ---------- Testo grande e suoni ---------- */
  const bigBtn = $("#bigBtn"), sndBtn = $("#sndBtn");
  const rpop = document.createElement("div");
  rpop.className = "rpop"; rpop.id = "rpop"; rpop.hidden = true; rpop.setAttribute("role", "dialog"); rpop.setAttribute("aria-label", "Leggibilità");
  rpop.innerHTML = `<b class="rp-h">Leggibilità</b>
    <label class="sw"><input type="checkbox" data-o="big"><i></i><span>Testo più grande</span></label>
    <label class="sw"><input type="checkbox" data-o="dsa"><i></i><span>Alta leggibilità<small>carattere ad alta leggibilità, più spazio, niente corsivo: pensata per chi ha DSA</small></span></label>
    <p class="rp-n">Nelle lezioni trovi anche <b>Ascolta</b>, che legge le slide ad alta voce, e la <b>sintesi da stampare</b>.</p>`;
  $(".rp-n", rpop).before(sndBtn);
  document.body.appendChild(rpop);
  const applyOpt = (k, on) => {
    root.classList.toggle(k, on);
    $$(`input[data-o="${k}"]`).forEach(i => { i.checked = on; });
    $$(`button[data-o="${k}"]`).forEach(b => b.setAttribute("aria-pressed", String(on)));
    bigBtn.setAttribute("aria-pressed", root.classList.contains("big") || root.classList.contains("dsa"));
  };
  const setOpt = (k, on) => { applyOpt(k, on); mem._pref[k] = on; save(); vib(10); };
  window.syncOpts = () => { applyOpt("big", root.classList.contains("big")); applyOpt("dsa", root.classList.contains("dsa")); };
  applyOpt("big", !!mem._pref.big); applyOpt("dsa", !!mem._pref.dsa);
  document.addEventListener("change", e => { const i = e.target; if (i.matches && i.matches("input[data-o]")) setOpt(i.dataset.o, i.checked); });
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("button[data-o], button[data-listen]");
    if (!b) return;
    if (b.dataset.o) setOpt(b.dataset.o, !root.classList.contains(b.dataset.o));
    else { const t = $("#dkTts"); if (t) { t.click(); t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); } }
  });
  const closePop = () => { rpop.hidden = true; bigBtn.setAttribute("aria-expanded", "false"); };
  bigBtn.addEventListener("click", e => { e.stopPropagation(); rpop.hidden = !rpop.hidden; bigBtn.setAttribute("aria-expanded", String(!rpop.hidden)); });
  document.addEventListener("click", e => { if (!rpop.hidden && !rpop.contains(e.target)) closePop(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closePop(); });
  window.addEventListener("hashchange", closePop);
  document.addEventListener("keydown", e => { if (e.key === "/" && !e.ctrlKey && !e.metaKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) { e.preventDefault(); location.hash = "#/cerca"; } });

  let sndOn = mem._pref.snd !== false, actx = null;
  const SPK = on => `<svg viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/>${on ? '<path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>' : '<path d="m17 9 5 6M22 9l-5 6"/>'}</svg>`;
  const applySnd = () => { sndBtn.innerHTML = SPK(sndOn) + `<span>${sndOn ? "Suoni attivi" : "Suoni spenti"}</span>`; sndBtn.setAttribute("aria-pressed", sndOn); sndBtn.setAttribute("aria-label", sndOn ? "Suoni attivi" : "Suoni spenti"); };
  applySnd();
  sndBtn.addEventListener("click", () => { sndOn = !sndOn; mem._pref.snd = sndOn; save(); applySnd(); if (sndOn) sfx("tap"); });
  function tone(f, d, type = "sine", at = 0, vol = .16) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
      const t = actx.currentTime + at, o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + d + .02);
    } catch (e) { /* audio non disponibile */ }
  }
  function sfx(k) {
    if (!sndOn) return;
    if (k === "ok") { tone(660, .12, "triangle"); tone(990, .18, "triangle", .09); }
    else if (k === "no") { tone(190, .25, "sawtooth", 0, .09); tone(140, .3, "sawtooth", .1, .08); }
    else if (k === "win") { [523, 659, 784, 1047].forEach((f, i) => tone(f, .22, "triangle", i * .11)); }
    else if (k === "lvl") { [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .2, "square", i * .08, .07)); }
    else if (k === "tick") tone(1200, .05, "square", 0, .05);
    else if (k === "flip") tone(420, .07, "triangle", 0, .08);
    else tone(520, .05, "triangle", 0, .07);
  }

  /* ---------- Icone ---------- */
  const sv = (d, w = 2.2) => `<svg viewBox="0 0 24 24" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const I = {
    doc: sv('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'),
    slides: sv('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/>'),
    play: sv('<path d="M7 4.5v15l12-7.5z"/>'),
    audio: sv('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>'),
    link: sv('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
    game: sv('<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3M15.5 12h.01M18 14h.01"/>'),
    quiz: sv('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01"/>'),
    vf: sv('<path d="m3 12 4 4 7-8"/><path d="m15 14 6 6M21 14l-6 6"/>'),
    cards: sv('<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>'),
    match: sv('<rect x="3" y="4" width="7" height="6" rx="1.5"/><rect x="14" y="14" width="7" height="6" rx="1.5"/><path d="M10 7h3a2 2 0 0 1 2 2v5"/>'),
    gap: sv('<path d="M3 7h5M3 12h3M16 12h5M3 17h18"/><rect x="9" y="9.5" width="5" height="5" rx="1"/>'),
    book: sv('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21a2 2 0 0 1 2-2h13"/>'),
    back: sv('<path d="M15 18 9 12l6-6"/>', 2.6),
    arr: sv('<path d="m9 6 6 6-6 6"/>', 2.8),
    bolt: sv('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
    flip: sv('<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/>'),
    brain: sv('<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>'),
    search: sv('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    trophy: sv('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>'),
    map: sv('<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/><path d="M10 6.5h4a3 3 0 0 1 3 3V14M7 10v4a3 3 0 0 0 3 3h4"/>'),
    order: sv('<path d="M4 6h10M4 12h7M4 18h4"/><path d="M18 4v16M15 17l3 3 3-3"/>'),
    groups: sv('<rect x="3" y="4" width="7.5" height="16" rx="2"/><rect x="13.5" y="4" width="7.5" height="16" rx="2"/><path d="M6.7 8h.1M6.7 12h.1M17.2 8h.1"/>'),
    lab: sv('<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.3 21h11.4a2 2 0 0 0 1.8-2.5L14 9V3"/><path d="M7.5 14h9"/>'),
    read: sv('<path d="M3 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H3zM21 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z"/>'),
    access: sv('<circle cx="12" cy="4.5" r="2"/><path d="M4 8.5l8 1.5 8-1.5M12 10v4.5M12 14.5 8.5 21M12 14.5l3.5 6.5"/>'),
    check: sv('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 3),
    ear: sv('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>'),
    stop: sv('<rect x="6" y="6" width="12" height="12" rx="2"/>'),
    print: sv('<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>'),
    pen: sv('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'),
    route: sv('<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H16a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h7.5"/>'),
    mic: sv('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
    phone: sv('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
    calc: sv('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>'),
    cal: sv('<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="m9 15 2 2 4-4"/>'),
    target: sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>'),
    ext: sv('<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>', 2.4),
    clip: sv('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>')
  };
  const star = on => `<svg viewBox="0 0 24 24"><path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" fill="${on ? "#FFD23F" : "rgba(255,255,255,.12)"}" stroke="${on ? "#FFD23F" : "rgba(255,255,255,.35)"}" stroke-width="1.5" stroke-linejoin="round"/></svg>`;

  /* ---------- File caricati solo quando servono ---------- */
  const LX = window.LEZIONI_IDX || {}; /* indice leggero delle lezioni: n slide, m minuti, f disegni da caricare */
  const url = f => { const v = (window.VERSIONI || {})[f]; return v ? f + "?v=" + v : f; }, CAR = {};
  const carica = f => CAR[f] || (CAR[f] = new Promise((ok, no) => { const s = document.createElement("script"); s.src = url(f); s.onload = () => ok(); s.onerror = () => { delete CAR[f]; s.remove(); no(new Error(f)); }; document.head.appendChild(s); }));

  /* ---------- Effetti ---------- */
  const cv = $("#confetti"), cx = cv.getContext && cv.getContext("2d");
  function confetti(n = 150) {
    if (reduce || !cx) return;
    const dpr = devicePixelRatio || 1, W = cv.width = innerWidth * dpr, H = cv.height = innerHeight * dpr;
    const cols = ["#FF5A1F", "#F0287A", "#9B3DF0", "#2F7BFF", "#14C8F0", "#FFD23F", "#1FD69A", "#ffffff"];
    const ps = Array.from({ length: n }, (_, i) => {
      const side = i % 2 ? 1 : -1;
      return { x: side > 0 ? W * .05 : W * .95, y: H * .75, vx: -side * (8 + Math.random() * 16) * dpr, vy: (-Math.random() * 24 - 14) * dpr, s: (6 + Math.random() * 9) * dpr, r: Math.random() * 6, vr: (Math.random() - .5) * .5, c: cols[(Math.random() * cols.length) | 0], circ: Math.random() < .3 };
    });
    let f = 0;
    (function tick() {
      cx.clearRect(0, 0, W, H);
      ps.forEach(p => {
        p.vy += .6 * dpr; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c;
        if (p.circ) { cx.beginPath(); cx.arc(0, 0, p.s / 2.4, 0, 7); cx.fill(); } else cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        cx.restore();
      });
      if (++f < 170) requestAnimationFrame(tick); else cx.clearRect(0, 0, W, H);
    })();
  }
  function countUp(el, to, suffix = "", d = 1000) {
    if (!el) return;
    if (reduce) { el.textContent = to + suffix; return; }
    const t0 = performance.now();
    (function step(t) {
      const k = Math.max(0, Math.min(1, (t - t0) / d)), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(to * e) + suffix;
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  function toast(icon, title, sub) {
    const el = document.createElement("div");
    el.className = "toast"; el.setAttribute("role", "status");
    el.innerHTML = `<i>${icon}</i><div>${esc(title)}<small>${esc(sub || "")}</small></div>`;
    document.body.appendChild(el);
    setTimeout(() => { el.style.transition = "transform .4s, opacity .4s"; el.style.opacity = "0"; el.style.transform = "translate(-50%,-140%)"; }, 3200);
    setTimeout(() => el.remove(), 3700);
  }
  let io = null;
  /* le animazioni continue si fermano quando l'elemento esce dallo schermo */
  let mo = null;
  function watchMotion() {
    if (reduce || !("IntersectionObserver" in window)) return;
    if (!mo) mo = new IntersectionObserver(en => en.forEach(x => x.target.classList.toggle("anim-off", !x.isIntersecting)), { rootMargin: "60px" });
    mo.disconnect();
    $$(".hero, .fitban, .a11y, .hl, .medal, .m3d-go, .fit-band, .sbanner").forEach(e => mo.observe(e));
  }
  function reveal() {
    watchMotion();
    const els = $$(".rv:not(.in)");
    if (reduce || !("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
    if (!io) io = new IntersectionObserver(en => en.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .08, rootMargin: "0px 0px -30px 0px" });
    els.forEach(e => io.observe(e));
  }
  function tilt() {
    if (!finePointer || reduce) return;
    $$(".tilt").forEach(el => {
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.transform = `perspective(700px) rotateX(${(.5 - y) * 10}deg) rotateY(${(x - .5) * 12}deg) translateY(-4px)`;
        el.style.setProperty("--mx", x * 100 + "%"); el.style.setProperty("--my", y * 100 + "%");
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
  }

  /* ---------- Materiali ---------- */
  function matUrls(m) {
    switch (m.tipo) {
      case "pdf": case "video": case "audio":
        if (m.url) return { embed: m.url, open: m.url };
        return { embed: `https://drive.google.com/file/d/${m.id}/preview`, open: `https://drive.google.com/file/d/${m.id}/view` };
      case "slides":
        return { embed: `https://docs.google.com/presentation/d/${m.id}/embed?start=false&loop=false`, open: `https://docs.google.com/presentation/d/${m.id}/present` };
      case "yt":
        return { embed: `https://www.youtube-nocookie.com/embed/${m.id}?rel=0&playsinline=1`, open: `https://www.youtube.com/watch?v=${m.id}` };
      case "form":
        return { embed: `https://docs.google.com/forms/d/e/${m.id}/viewform?embedded=true`, open: `https://docs.google.com/forms/d/e/${m.id}/viewform` };
      case "la":
        return { embed: `https://learningapps.org/watch?v=${m.id}`, open: `https://learningapps.org/watch?v=${m.id}` };
      default:
        return { embed: null, open: m.url };
    }
  }
  const TIPO = {
    pdf: ["Dispensa", I.doc], slides: ["Presentazione", I.slides], video: ["Video", I.play], yt: ["Video", I.play],
    audio: ["Podcast", I.audio], link: ["Link esterno", I.link], form: ["Quiz Google", I.quiz], la: ["LearningApps", I.game]
  };
  const viewer = $("#viewer"), vFrame = $("#viewerFrame");
  function openViewer(m) {
    const u = matUrls(m);
    if (!u.embed) { window.open(u.open, "_blank", "noopener"); return; }
    $("#viewerTitle").textContent = m.titolo;
    $("#viewerOpen").href = u.open;
    vFrame.src = u.embed;
    viewer.classList.toggle("audio", m.tipo === "audio");
    viewer.classList.add("open");
    document.body.style.overflow = "hidden";
    vib(8); sfx("tap");
  }
  function closeViewer() {
    if (!viewer.classList.contains("open")) return;
    viewer.classList.remove("open"); vFrame.src = "about:blank"; document.body.style.overflow = "";
  }
  $("#viewerClose").addEventListener("click", closeViewer);
  viewer.addEventListener("click", e => { if (e.target === viewer) closeViewer(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeViewer(); });

  /* ================= Componenti ================= */
  const classLabel = cl => (cl.length === 5 ? "Tutte le classi" : "Classi " + cl.map(c => PL[c]).join(", ").replace(/, ([^,]*)$/, " e $1"));

  function topicCard(t, i, n) {
    const st = G[t.id] ? topicStars(t.id) : 0, k = topicClass(t);
    const steps = t.evidenza ? [] : pathSteps(t), left = steps.filter(s => !pathDone(t.id, s.k)), d = steps.length - left.length;
    const min = left.reduce((a, s) => a + s.min, 0);
    const txt = !steps.length ? "" : !left.length ? "Percorso completato" : d ? `${d} di ${steps.length} passi, restano ${min} min` : `Da iniziare, circa ${min} min`;
    return `<a class="tcard rv${steps.length && !left.length ? " done" : ""}" href="#/argomento/${t.id}" style="${kVars(k)};--i:${i || 0}">
      <span class="n">${steps.length && !left.length ? I.check : n != null ? n : I.brain}</span>
      <span><h3>${esc(t.titolo)}</h3><p>${esc(t.sottotitolo || "")}</p></span>
      ${I.arr.replace("<svg", '<svg class="arr"')}
      ${txt ? `<span class="meta"><span class="tprog" aria-hidden="true">${steps.map(s => `<i${pathDone(t.id, s.k) ? ' class="on"' : ""}></i>`).join("")}</span><small>${txt}</small>${st ? `<small class="tst">★ ${st}</small>` : ""}</span>` : ""}
    </a>`;
  }

  function classTiles() {
    return `<div class="track">${[1, 2, 3, 4, 5].map((c, i) => {
      const ts = C[c].temi.map(id => byId[id]).filter(Boolean);
      const done = ts.reduce((a, t) => a + pathCount(t)[0], 0), all = ts.reduce((a, t) => a + pathCount(t)[1], 0), pc = Math.round(done / all * 100);
      return `<a class="lane" href="#/classe/${c}" style="${kVars(c)};--i:${i}" aria-label="Classi ${PL[c]}, ${ts.length} argomenti, percorso al ${pc}%">
        <span class="lane-in"><span class="lane-n">${c}</span>
        <span class="lane-t"><b>${PLC[c]}</b><small>${ts.length} argomenti${done ? `<i class="lp"${c === lastClass ? " data-me" : ""}>, percorso al ${pc}%</i>` : ""}</small></span>
        ${c === lastClass ? '<span class="lane-me">La tua classe</span>' : ""}${I.arr}</span>
        ${done ? `<i class="lane-p" style="width:${Math.max(2, pc)}%"></i>` : ""}
      </a>`;
    }).join("")}</div>`;
  }
  function resumeHtml(t) {
    if (!t || t.evidenza) return "";
    const n = LX[t.id] ? LX[t.id].n : 0, at = (mem._pref["lez-" + t.id] || 0) + 1, nx = pathSteps(t).find(s => !pathDone(t.id, s.k));
    const inLez = n && !pathDone(t.id, "lezione"), mp = nx && nx.k === "manuale" ? manSt(t.id) : null;
    const what = inLez ? (at > 1 ? `Lezione, slide ${at} di ${n}` : "Inizia la lezione") : mp && mp.done ? `Mini manuale, ${mp.done} capitoli su ${mp.n}` : nx ? `Prossimo passo: ${nx.h.toLowerCase()}` : "Percorso completato: tieniti in forma con un quiz";
    const href = inLez ? `#/argomento/${t.id}/lezione${at > 1 ? "/s" + at : ""}` : nx ? nx.href : `#/argomento/${t.id}/gioca`;
    return `<a class="resume" href="${href}" style="${kVars(topicClass(t))}"><span class="rs-go">${I.play}</span><span><small>Riprendi da dove eri</small><b>${esc(t.titolo)}</b><span>${what}</span></span>${inLez && at > 1 ? `<i style="width:${Math.round(at / n * 100)}%"></i>` : ""}</a>`;
  }

  function ring(v, tot, label) {
    const R = 36, L = 2 * Math.PI * R;
    return `<div class="ring" aria-label="${v} su ${tot} ${label}">
      <svg viewBox="0 0 84 84"><circle class="bg" cx="42" cy="42" r="${R}"/><circle class="fg" cx="42" cy="42" r="${R}" stroke-dasharray="${L}" stroke-dashoffset="${L}" data-to="${L * (1 - Math.min(1, v / tot))}"/></svg>
      <b><span>${v}/${tot}<small>${label}</small></span></b>
    </div>`;
  }
  const animateRing = () => requestAnimationFrame(() => requestAnimationFrame(() => $$(".ring .fg").forEach(c => { c.style.strokeDashoffset = c.dataset.to; })));

  /* ================= Home ================= */
  const WORDS = ["il cuore", "i muscoli", "il respiro", "le ossa", "la mente", "lo sport", "l'energia"];
  function evidenzaCards() {
    const m = byId["metodo-di-studio"];
    return (m && m.evidenza || []).map((e, i) => e.url ? `<a class="hl rv hl${i + 1}" href="${esc(e.url)}" target="_blank" rel="noopener" style="--i:${i}">
      <span class="hl-ic">${i ? I.bolt : I.brain}</span>
      <span class="hl-tx"><b>${esc(e.titolo)}</b><span>${esc(e.testo)}</span><small>Tocca per aprire ${I.arr}</small></span>
    </a>` : `<div class="hl nolink rv hl${i + 1}" style="--i:${i}">
      <span class="hl-ic">${i ? I.bolt : I.brain}</span>
      <span class="hl-tx"><b>${esc(e.titolo)}</b><span>${esc(e.testo)}</span></span>
    </div>`).join("");
  }
  function studyBanner() {
    if (mem._pref.banner === today()) return;
    const id = setTimeout(() => {
      if ($(".sbanr")) return;
      const el = document.createElement("div");
      el.className = "sbanr"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Metodo di studio");
      el.innerHTML = `<span class="sb-ic">${I.brain}</span>
        <a class="sb-tx" href="#/argomento/metodo-di-studio"><b>Impara a studiare meglio</b><span>Cervello in gioco · Sblocca il tuo potenziale</span></a>
        <button class="sb-x" aria-label="Chiudi">${sv('<path d="M6 6l12 12M18 6 6 18"/>', 2.6)}</button>`;
      document.body.appendChild(el);
      const close = () => { el.classList.add("out"); setTimeout(() => el.remove(), 400); };
      $(".sb-x", el).onclick = () => { mem._pref.banner = today(); save(); close(); sfx("tap"); };
      $(".sb-tx", el).onclick = () => { mem._pref.banner = today(); save(); close(); };
      stopOnLeave(close);
    }, 1800);
    stopOnLeave(() => clearTimeout(id));
  }
  /* ---------- Film della home: disegni e musica originali, file del sito, parte solo al tocco ---------- */
  const FILM = [[4, "776 a.C.", "Olimpia", "A Olimpia una gara sola: una corsa di 192 metri. La vince Corebo, un cuoco. Ai vincitori dei Giochi andava una corona d'ulivo."], [8, "1896", "Atene", "Ad Atene i primi Giochi moderni: 241 atleti, nessuna donna. Si corre su una pista di cenere soffice, con leggere scarpe di tela."], [16, "1928", "Donne e radio", "Ad Amsterdam le donne entrano nell'atletica olimpica. Chi non è allo stadio segue le gare alla radio e le immagina."], [24, "1960", "Roma", "I Giochi vanno in diretta TV in 18 Paesi europei. Pochi giorni dopo, sempre a Roma, le prime Paralimpiadi: otto sport, tutti in carrozzina."], [32, "1968", "Messico", "I Giochi arrivano a colori, su una nuova pista di gomma. Con i materassi soffici si può atterrare di schiena: nasce il salto Fosbury."], [40, "Attrezzi", "Scarpe, racchette, bici", "Scarpe: dal cuoio con i chiodi alla schiuma con lamina in carbonio. Racchette: dal legno, usato fino agli anni Ottanta, alla grafite. Bici da corsa: dai 15 chili circa dell'acciaio al limite di 6,8 chili di oggi, in carbonio."], [48, "Asta", "Bambù, metallo, fibra", "Record del mondo: 4,77 metri con il bambù (1942), 4,80 con il metallo (1960), 6,31 con la fibra (2026). L'asta in fibra si piega e restituisce la spinta. Il resto lo fanno velocità, tecnica e allenamento."], [56, "2024", "Paralimpiadi", "A Parigi 4.400 atleti in 22 sport. Carrozzine e lamine in carbonio, e una guida per chi non vede."], [64, "Oggi", "Dati e telefoni", "Sensori e telecamere misurano ogni passo. Dallo stadio al telefono: Parigi 2024 la seguono circa cinque miliardi di persone."]];
  function filmHtml() {
    return `<section class="wrap section film" id="film" aria-label="Film: come è cambiato lo sport">
      <div class="fl-box"><button class="fl-go"><img src="assets/video/evoluzione-sport.jpg" width="1280" height="720" loading="lazy" alt="Tre atleti nello stesso istante del passo: in bianco e nero nel 1896, a colori nel 1968, con i sensori oggi">
        <span class="fl-bar"><i>${I.play}</i><span><b>Guarda il film</b><small>80 secondi, con voce e musica</small></span></span></button></div>
      <div class="fl-side"><h2>Come è cambiato lo sport</h2><p>Da Olimpia a oggi: chi gareggia, con quali attrezzi e chi guarda.</p>
        <div class="fl-t">${FILM.map(([t, a, n]) => `<button data-t="${t}"><b>${a}</b><span>${n}</span></button>`).join("")}</div></div>
      <details class="fl-d"><summary>Leggi il testo e le fonti</summary><dl>${FILM.map(([, a, , x]) => `<dt>${a}</dt><dd>${x}</dd>`).join("")}</dl><p>Cambiano gli attrezzi. Cambia chi gioca. Il gesto resta.</p>
        <p class="src">Fonti: Comitato Olimpico Internazionale (Atene 1896, Roma 1960, Messico 1968, pubblico di Parigi 2024); Comitato Paralimpico Internazionale (Roma 1960, Parigi 2024); Olympedia, pista di Atene 1896; Metropolitan Museum e World History Encyclopedia, Olimpia antica; World Athletics, record del salto con l'asta; Unione Ciclistica Internazionale, peso minimo delle bici. Il 776 a.C. è la data tradizionale dei primi Giochi. Disegni animati e musica originali, non immagini d'archivio. La voce è sintetica; i sottotitoli si accendono dai comandi del video.</p>
        ${byId["dal-gioco-allo-sport"] ? `<a class="btn ghost" href="#/argomento/dal-gioco-allo-sport">${I.read} Studia «${esc(byId["dal-gioco-allo-sport"].titolo)}»</a>` : ""}</details>
    </section>`;
  }
  function bindFilm() {
    const box = $(".fl-box"); if (!box) return; let v = null;
    const segna = () => { const t = v.currentTime + .05; $$(".fl-t button").forEach((b, i) => { const on = t >= FILM[i][0] && t < (FILM[i + 1] ? FILM[i + 1][0] : 72); if (on !== b.classList.contains("on")) { b.classList.toggle("on", on); on ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"); } }); };
    const vai = t => {
      if (!v) {
        const net = navigator.connection || {}, hd = window.innerWidth >= 900 && !net.saveData;
        v = document.createElement("video"); v.controls = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.poster = "assets/video/evoluzione-sport.jpg"; v.preload = "auto";
        v.setAttribute("aria-label", "Come è cambiato lo sport"); { const k = document.createElement("track"); k.kind = "captions"; k.srclang = "it"; k.label = "Italiano"; k.src = "assets/video/evoluzione-sport.vtt"; v.appendChild(k); } v.src = `assets/video/evoluzione-sport-${hd ? 1080 : 720}.mp4`;
        v.addEventListener("timeupdate", segna);
        v.addEventListener("error", () => { toast("⚡", "Film non disponibile", "Serve la rete per guardarlo. Il testo è qui sotto."); v = null; box.innerHTML = orig; $(".fl-go", box).onclick = () => vai(0); });
        box.innerHTML = ""; box.appendChild(v);
        const w = v; stopOnLeave(() => { w.pause(); w.removeAttribute("src"); w.load(); });
      }
      const w = v, parti = () => { if (t !== null) w.currentTime = t; const p = w.play(); if (p) p.catch(() => {}); };
      w.readyState >= 1 ? parti() : w.addEventListener("loadedmetadata", parti, { once: true });
      w.focus({ preventScroll: true });
    };
    const orig = box.innerHTML;
    const inVista = () => { const r = box.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight - (innerWidth < 900 ? 90 : 0)) box.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); };
    $(".fl-go", box).onclick = () => { vai(0); inVista(); };
    $$(".fl-t button").forEach(b => b.onclick = () => { vai(Number(b.dataset.t)); inVista(); });
  }
  function pageHome() {
    setK(0);
    const lastT = mem._pref.last && byId[mem._pref.last];
    const s = totalStars(), l = levelOf(s), nx = LEVELS[l + 1];
    app.innerHTML = `
      <section class="start"><div class="wrap">
        <div><h1>Studia il corpo in movimento</h1>
        <p class="lead">Lezioni, manuali, schemi e ripasso di Scienze motorie e sportive del Liceo Galilei. Scegli la tua corsia.</p></div>
        ${resumeHtml(lastT)}
      </div></section>
      ${classTiles()}
      ${filmHtml()}
      ${window.PRA.porte(HP)}
      ${MN["metodo-di-studio"] ? `<section class="wrap section mn-home">${manBanner()}</section>` : ""}
      <section class="wrap section fb-two">
        ${window.fitBanner ? window.fitBanner() : ""}
        ${window.voBanner ? window.voBanner() : ""}
      </section>
      <section class="wrap section">
        <div class="section-head"><h2>Allena la memoria</h2></div>
        ${coachHtml()}
      </section>
      ${a11yHtml(lastT)}

      <section class="wrap section"><div class="home-two">
        <div class="rv daily-mini" id="dailyBox">${dailyHtml()}</div>
        <div style="display:grid;gap:12px;align-content:start;margin-top:12px">
          ${installCard()}
          <a class="card rv" href="#/trofei" style="--i:2;text-decoration:none;display:grid;grid-template-columns:62px 1fr auto;gap:14px;align-items:center">
            <span style="width:62px;height:62px;border-radius:50%;background:var(--grad);display:grid;place-items:center;font-weight:900;font-size:1.6rem">${l + 1}</span>
            <span><b style="font-size:1.2rem;display:block">I miei progressi</b><span class="muted" style="font-weight:700;font-size:.92rem">Livello «${LEVELS[l][1]}» · ★ ${s}${nx ? ` · ancora ${nx[0] - s} per «${nx[1]}»` : ""}</span>
            <span class="xpbar" style="margin:8px 0 0;height:8px"><i style="width:${nx ? Math.round((s - LEVELS[l][0]) / (nx[0] - LEVELS[l][0]) * 100) : 100}%"></i></span></span>
            ${I.arr.replace("<svg", '<svg style="width:26px;height:26px;stroke:#fff"')}
          </a>
        </div>
      </div></section>

      <section class="metodo-band rv">
        <div class="wrap">
          <div class="mb-txt"><h2>Metodo di studio</h2><p class="muted">Due percorsi per capire come impara il tuo cervello e per organizzarti meglio.</p></div>
          <div class="hl-grid">${evidenzaCards()}</div>
        </div>
      </section>`;
    bindDaily(); bindFilm();
  }

  /* ---------- Domanda del giorno ---------- */
  const POOL = []; T.forEach(t => (G[t.id] ? G[t.id].quiz : []).forEach(q => POOL.push({ id: t.id, q })));
  function dailyQ() {
    const d = today(); let h = 0; for (const ch of d) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const { id, q: [q, opts, ci, sp] } = POOL[h % POOL.length];
    return { id, q, opts, ci, sp };
  }
  function dailyHtml() {
    const D = dailyQ(), st = mem._daily && mem._daily.date === today() ? mem._daily : null, n = streakN();
    return `<div class="daily"><div class="in">
      <div class="top-row"><span class="badge">${I.bolt} Domanda del giorno</span>${n ? `<span class="fire">🔥 ${n} ${n === 1 ? "giorno" : "giorni"}</span>` : ""}</div>
      <h3>${esc(D.q)}</h3>
      <div class="opts">${D.opts.map((o, k) => `<button class="opt${st ? (k === D.ci ? " right" : k === st.pick ? " wrong" : " dim") : ""}" data-k="${k}" data-l="${"ABCD"[k]}" style="--i:${k}" ${st ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>
      <div class="feedback ${st ? "show " + (st.ok ? "ok" : "no") : ""}" id="dfb">${st ? `<b>${st.ok ? "Giusto! Torna domani." : "Non proprio. Domani un'altra!"}</b>${esc(D.sp)}` : ""}</div>
      <p class="src">Da: <a href="#/argomento/${D.id}">${esc(byId[D.id].titolo)}</a></p>
    </div></div>`;
  }
  function bindDaily() {
    const box = $("#dailyBox"); if (!box) return;
    const D = dailyQ();
    $$(".opt", box).forEach(b => b.addEventListener("click", () => {
      const k = Number(b.dataset.k), ok = k === D.ci;
      mem._daily = { date: today(), pick: k, ok }; markActive(); save(); logAns(D.id, "q", D.q, ok);
      $$(".opt", box).forEach((x, j) => { x.disabled = true; if (j === D.ci) x.classList.add("right"); else if (j !== k) x.classList.add("dim"); });
      if (!ok) { b.classList.add("wrong"); sfx("no"); vib([60, 40, 60]); } else { sfx("ok"); vib(25); confetti(80); }
      const fb = $("#dfb", box);
      fb.className = "feedback show " + (ok ? "ok" : "no");
      fb.innerHTML = `<b>${ok ? "Giusto! Torna domani." : "Non proprio. Domani un'altra!"}</b>${esc(D.sp)}`;
      const n = streakN(), tr = $(".top-row", box);
      if (n && !$(".fire", tr)) tr.insertAdjacentHTML("beforeend", `<span class="fire">🔥 ${n} ${n === 1 ? "giorno" : "giorni"}</span>`);
    }));
  }

  /* ================= Classi ================= */
  function pageClassi() {
    setK(0);
    app.innerHTML = `
      <section class="band"><div class="wrap">
        <h1>Le classi<em>Scegli la tua corsia</em></h1>
      </div></section>
      ${classTiles()}
      <section class="wrap section"><a class="btn ghost full" href="#/uda">${I.map} Unità di apprendimento, due per classe</a><a class="btn ghost full" style="margin-top:10px" href="#/cerca">${I.search} Cerca un argomento</a></section>`;
  }

  function pageClasse(c) {
    c = Number(c);
    if (!C[c]) return pageClassi();
    rememberClass(c); setK(c);
    const ts = C[c].temi.map(id => byId[id]).filter(Boolean);
    const st = ts.reduce((a, t) => a + (G[t.id] ? topicStars(t.id) : 0), 0);
    app.innerHTML = `
      <section class="band"><div class="wrap">
        <a class="crumb" href="#/classi">${I.back}Classi</a>
        <div class="row">
          <div><h1>Classi ${PL[c]}<em>${ts.length} argomenti nel programma</em></h1></div>
          ${ring(st, ts.length * MAXT, "stelle")}
        </div>
        <div class="cta-row"><a class="btn white" href="#/sfida/${c}">${I.bolt} Sfida delle ${PL[c]}</a><a class="btn ghost" href="#/manuali/${c}">${I.read} Mini manuali</a><a class="btn ghost" href="#/interrogazione/${c}">${I.mic} Interrogazione</a><a class="btn ghost" href="#/glossario/${c}">${I.book} Glossario</a>${c === 5 && window.ORALE ? `<a class="btn ghost" href="#/orale">${I.mic} Verso l'orale</a>` : ""}</div>
      </div></section>
      <section class="wrap section" style="padding-top:10px">
        <h2 class="vh">Argomenti</h2>
        <div class="grid">${ts.map((t, i) => topicCard(t, i, i + 1)).join("")}</div>
      </section>${window.PRA.udaClasse(HP, c)}${(() => { const l = APF.filter(a => (a.classi || []).includes(c)); return l.length ? `
      <section class="wrap section">
        <div class="section-head rv"><div><p class="kicker">Laboratorio del prof. · classi ${PL[c]}</p><h2>Esplora e <span class="gt">approfondisci</span>:</h2></div></div>
        <div class="apf-grid${l.length === 1 ? " one" : ""}">${l.map(apfTile).join("")}</div>
      </section>` : ""; })()}${c === 5 && window.ORALE ? `
      <section class="wrap section orl-cls">
        <div class="section-head rv"><p class="kicker">Esame di Stato</p><h2>Percorsi per l'<span class="gt">esame</span>:</h2><p class="muted">Sei temi per collegare le Scienze motorie alle altre discipline nel colloquio orale.</p></div>
        <div class="orl-cards">${window.ORALE.percorsi.map((p, i) => `<a class="card orl-card rv" style="--i:${i % 3}" href="#/orale/${i + 1}"><span class="orl-n">${i + 1}</span><span><b>${esc(p.titolo)}</b><small>${p.collegamenti.slice(0, 3).map(x => esc(x[0])).join(" · ")}</small></span>${I.arr}</a>`).join("")}</div>
        <a class="btn ghost full rv" href="#/orale">${I.mic} Metodo per i collegamenti e relazione FSL</a>
      </section>` : ""}
      <section class="wrap section"><div class="grid">${topicCard(byId["metodo-di-studio"])}</div></section>`;
    animateRing();
  }

  let SIDX = null;
  const flat = x => x == null ? "" : typeof x === "string" ? x : Array.isArray(x) ? x.map(flat).join(" ") : typeof x === "object" ? Object.entries(x).filter(([k]) => !["t", "svg", "bg", "src", "fig", "credit"].includes(k)).map(([, v]) => flat(v)).join(" ") : "";
  const slideIndex = () => SIDX || (SIDX = carica("assets/lezioni.js").then(() => Promise.all(T.filter(t => LX[t.id]).map(t => (L[t.id] ? Promise.resolve() : carica(`data/lezioni/${t.id}.js`)).then(() => t).catch(() => null)))).then(l => l.filter(t => t && L[t.id]).flatMap(t => L[t.id].slides.map((s, i) => ({ t, i, s })).filter(x => !["cover", "fonti"].includes(x.s.t)).map(x => { const tx = (L[t.id].v === 2 ? LEZ.piatto(x.s).join(" ") : flat([x.s.lead, x.s.big, x.s.cards, x.s.items, x.s.left, x.s.right, x.s.steps, x.s.stats, x.s.rows, x.s.defs, x.s.cols, x.s.note])).replace(/\s+/g, " ").trim(), h = sTit(L[t.id], x.s); return { t: x.t, i: x.i, h, tx, n: norm(tx), nh: norm(h) }; }))));
  const cut = (tx, at, len) => { const a = Math.max(0, at - 45), b = Math.min(tx.length, at + len + 75); return (a ? "…" : "") + esc(tx.slice(a, at)) + "<mark>" + esc(tx.slice(at, at + len)) + "</mark>" + esc(tx.slice(at + len, b)) + (b < tx.length ? "…" : ""); };
  let PIDX = null;
  const praIndex = () => PIDX || (PIDX = window.PRA.indice().map(x => { const tx = x.tx.replace(/\s+/g, " ").trim(); return { ...x, tx, n: norm(tx), nh: norm(x.h) }; }));
  let MIDX = null;
  let ZIDX = null; /* le schede degli sport si caricano alla prima ricerca */
  const spoIndex = () => ZIDX || (ZIDX = carica("assets/sport.js").then(() => window.SPO.indice(HP)).then(l => l.map(x => { const tx = x.tx.replace(/\s+/g, " ").trim(); return { ...x, tx, n: norm(tx), nh: norm(x.h) }; })).catch(() => { ZIDX = null; return []; }));
  const manIndex = () => MIDX || (MIDX = Promise.all(Object.keys(MN).filter(id => byId[id]).map(id => loadMan(id).then(M => M.cap.map((c, i) => { const tx = manText(c).slice(1).join(" "); return { t: byId[id], i, h: c.h, nh: norm(c.h), tx, n: norm(tx) }; })).catch(() => []))).then(a => a.flat()));
  function pageCerca(q) {
    setK(0);
    q = decodeURIComponent(q || "");
    app.innerHTML = `
      <section class="band"><div class="wrap">
        <h1>Cerca<em>Negli argomenti, nelle lezioni, nei manuali, negli sport e nel glossario</em></h1>
        <form class="searchbox" id="sf" role="search">${I.search}<input id="q" type="search" enterkeyhint="search" placeholder="es. cuore, judo, ormoni" value="${esc(q)}" aria-label="Cerca"></form>
      </div></section>
      <section class="wrap section"><div id="res"></div></section>`;
    const inp = $("#q"), res = $("#res");
    const run = () => {
      const n = norm(inp.value.trim());
      if (!n) {
        res.innerHTML = `<p class="kicker">Prova con</p><div class="chips">${["cuore", "muscoli", "forza", "ormoni", "doping", "sonno", "pallavolo", "caviglia", "respiro", "Paralimpiadi"].map(w => `<button class="chip" data-w="${w}">${w}</button>`).join("")}</div>`;
        $$("[data-w]", res).forEach(b => b.onclick = () => { inp.value = b.dataset.w; run(); sfx("tap"); });
        return;
      }
      const out = T.filter(t => {
        const g = G[t.id] || {};
        return norm([t.titolo, t.sottotitolo, ...(t.obiettivi || []), ...((t.sintesi || []).flat()), ...((g.flash || []).flat())].join(" ")).includes(n);
      });
      res.innerHTML = out.length ? `<p class="note" style="margin:0 0 12px">${out.length} ${out.length === 1 ? "argomento trovato" : "argomenti trovati"}</p><div class="grid">${out.map((t, i) => topicCard(t, i)).join("")}</div>` : `<div class="empty">Nessun risultato per «${esc(inp.value)}». Prova con un'altra parola.</div>`;
      if (n.length > 2) slideIndex().then(ix => {
        if (!res.isConnected || norm(inp.value.trim()) !== n || $(".s-lz", res)) return;
        const sl = ix.filter(x => x.nh.includes(n) || x.n.includes(n)).sort((a, b) => b.nh.includes(n) - a.nh.includes(n)); if (!sl.length) return;
        const em = $(".empty", res); if (em) em.remove();
        res.insertAdjacentHTML(out.length > 3 ? "afterbegin" : "beforeend", `<section class="s-sl s-lz"><h2>Dentro le lezioni</h2><p class="muted">${sl.length} slide ne parlano${sl.length > 8 ? ", ecco le prime 8" : ""}.</p>${sl.slice(0, 8).map(x => { const at = x.n.length === x.tx.length ? x.n.indexOf(n) : -1; return `<a href="#/argomento/${x.t.id}/lezione/s${x.i + 1}" style="${kVars(topicClass(x.t))}"><b>${esc(x.h)}</b><small>${esc(x.t.titolo)}, slide ${x.i + 1}</small><span>${at >= 0 ? cut(x.tx, at, n.length) : esc(x.tx.slice(0, 120)) + "…"}</span></a>`; }).join("")}</section>`);
      }).catch(() => null);
      const pr = n.length > 2 ? praIndex().filter(x => x.nh.includes(n) || x.n.includes(n)).sort((a, b) => b.nh.includes(n) - a.nh.includes(n)) : [];
      if (pr.length) { if (!out.length) res.innerHTML = ""; res.insertAdjacentHTML(pr[0].nh.includes(n) ? "afterbegin" : "beforeend", `<section class="s-sl s-pr"><h2>Pratica e unità</h2><p class="muted">${pr.length} ${pr.length === 1 ? "risultato" : "risultati"}${pr.length > 8 ? ", ecco i primi 8" : ""}.</p>${pr.slice(0, 8).map(x => { const at = x.n.length === x.tx.length ? x.n.indexOf(n) : -1; return `<a href="${x.u}" style="${kVars(0)}"><b>${esc(x.h)}</b><small>${esc(x.k)}</small>${at >= 0 ? `<span>${cut(x.tx, at, n.length)}</span>` : ""}</a>`; }).join("")}</section>`); }
      if (n.length > 2) spoIndex().then(ix => {
        if (!res.isConnected || norm(inp.value.trim()) !== n || $(".s-sp", res)) return;
        const hit = ix.filter(x => x.nh.includes(n) || x.n.includes(n)).sort((a, b) => b.nh.includes(n) - a.nh.includes(n)); if (!hit.length) return;
        const em = $(".empty", res); if (em) em.remove();
        res.insertAdjacentHTML(hit[0].nh.includes(n) ? "afterbegin" : "beforeend", `<section class="s-sl s-sp"><h2>Negli sport</h2><p class="muted">${hit.length} ${hit.length === 1 ? "risultato" : "risultati"}${hit.length > 8 ? ", ecco i primi 8" : ""}.</p>${hit.slice(0, 8).map(x => { const at = x.n.length === x.tx.length ? x.n.indexOf(n) : -1; return `<a href="${x.u}" style="${kVars(0)}"><b>${esc(x.h)}</b>${at >= 0 ? `<span>${cut(x.tx, at, n.length)}</span>` : ""}</a>`; }).join("")}</section>`);
      });
      if (n.length > 2) manIndex().then(ix => {
        if (!res.isConnected || norm(inp.value.trim()) !== n || $(".s-mn", res)) return;
        const hit = ix.filter(x => x.n.includes(n)).sort((a, b) => b.nh.includes(n) - a.nh.includes(n)); if (!hit.length) return;
        const em = $(".empty", res); if (em) em.remove();
        const h = `<section class="s-sl s-mn"><h2>Nei mini manuali</h2><p class="muted">${hit.length} ${hit.length === 1 ? "capitolo ne parla" : "capitoli ne parlano"}${hit.length > 8 ? ", ecco i primi 8" : ""}.</p>${hit.slice(0, 8).map(x => { const at = x.n.length === x.tx.length ? x.n.indexOf(n) : -1; return `<a href="#/argomento/${x.t.id}/manuale/c${x.i + 1}" style="${kVars(topicClass(x.t))}"><b>${esc(x.h)}</b><small>${esc(x.t.titolo)}, capitolo ${x.i + 1}</small><span>${at >= 0 ? cut(x.tx, at, n.length) : esc(x.tx.slice(0, 120)) + "…"}</span></a>`; }).join("")}</section>`;
        const sl = $(".s-sl:not(.s-pr)", res); if (sl) sl.insertAdjacentHTML("beforebegin", h); else res.insertAdjacentHTML("beforeend", h);
      });
      const gw = GLO.filter(x => x.n.includes(norm(n)) || x.nb.includes(norm(n))).length;
      if (gw) res.insertAdjacentHTML("beforeend", `<a class="btn ghost full" style="margin-top:16px" href="#/glossario/tutte/${encodeURIComponent(inp.value.trim())}">${I.book} ${gw} ${gw === 1 ? "parola" : "parole"} nel glossario</a>`);
      reveal();
    };
    $("#sf").addEventListener("submit", e => { e.preventDefault(); inp.blur(); history.replaceState(null, "", "#/cerca/" + encodeURIComponent(inp.value.trim())); });
    inp.addEventListener("input", run);
    run();
    if (!q && finePointer) inp.focus();
  }

  /* ================= Argomento ================= */
  function pageTopic(id, tab, game) {
    const t = byId[id];
    if (!t) return pageHome();
    const k = topicClass(t);
    setK(k);
    mem._pref.last = t.id; save();
    tab = tab || "studia";
    const g = G[t.id];
        if (t.evidenza) { pageMetodo(t, game || (tab === "manuale" ? "c1" : "")); return; }
    const hasLez = !!LX[t.id];
    if (hasLez && tab === "studia") tab = "lezione";
    const tabs = [
      hasLez ? ["lezione", "Lezione", I.slides] : ["studia", "Studia", I.book],
      MN[t.id] ? ["manuale", "Manuale", I.read] : null,
      LAB[t.id] ? ["lab", "Laboratorio", I.lab] : null,
      S[t.id] ? ["schemi", "Schemi", I.map] : null,
      g ? ["ripassa", "Ripassa", I.cards] : null,
      g ? ["gioca", "Gioca", I.game] : null
    ].filter(Boolean);
    const inGame = (tab === "gioca" && game) || tab === "ripassa";

    app.innerHTML = `
      ${inGame ? "" : `<section class="band"><div class="wrap">
        <a class="crumb" href="${k ? `#/classe/${k}` : "#/classi"}">${I.back}${k ? PLC[k] : "Classi"}</a>
        <div class="row">
          <div><h1>${esc(t.titolo)}<em>${esc(t.sottotitolo || "")}</em></h1>${t.classi.length > 1 ? `<p class="also">${esc(classLabel(t.classi))}</p>` : ""}${MN[t.id] && tab === "lezione" ? `<p class="dg"><b>Domanda guida:</b> ${esc(MN[t.id].q)}</p>` : ""}</div>
          ${g ? ring(topicStars(t.id), MAXT, "stelle") : ""}
        </div>
        ${pathHtml(t, curStep(tab, game))}
      </div></section>`}
      <div class="seg-wrap" ${inGame ? 'style="margin-top:0"' : ""}><div class="wrap">
        <nav class="seg${tabs.length > 3 ? " four" : ""}${tabs.length > 4 ? " five" : ""}${tabs.length > 5 ? " six" : ""}" aria-label="Sezioni">${tabs.map(([key, l, ic]) => `<a href="#/argomento/${t.id}/${key}" class="tb-${key}${tab === key ? " on" : ""}">${ic}<span>${key === "lab" ? '<i class="lg">Laboratorio</i><i class="sh">Lab</i>' : l}</span></a>`).join("")}</nav>
      </div></div>
      <section class="wrap">${inGame ? `<h1 class="vh">${esc(t.titolo)}</h1>` : ""}<h2 class="vh">${(tabs.find(x => x[0] === tab) || ["", "Domande"])[1]}</h2><div id="tabBody" class="tbody tbody-${tab}"></div></section>${inGame ? "" : nearHtml(t, k)}`;
    animateRing();
    bindPath();

    const body = $("#tabBody");
    if (tab === "domande" && D[t.id]) return tabDomande(body, t);
    if (tab === "manuale" && MN[t.id]) return tabManuale(body, t, game);
    if (tab === "stampa") { location.replace(`#/stampa/${t.id}`); return; }
    if (tab === "ripassa" && g) return gameFlash(body, t);
    if (tab === "gioca" && g) {
      if (game === "quiz") return gameQuiz(body, t);
      if (game === "vf") return gameVF(body, t);
      if (game === "abbina") return gameMatch(body, t);
      if (game === "completa") return gameCloze(body, t);
      if (game === "ordina" && g.ordina) return gameOrder(body, t);
      if (game === "gruppi" && g.gruppi) return gameGroups(body, t);
      if (game === "verifica") return gameVerifica(body, t);
      return gamePicker(body, t);
    }
    if (tab === "schemi" && S[t.id]) return tabSchemi(body, t);
    if (tab === "lezione" && hasLez) return tabLezione(body, t, game);
    if (tab === "lab" && LAB[t.id]) return tabLab(body, t);
    return tabStudia(body, t);
  }

  /* argomento precedente e successivo nel programma della classe */
  function nearHtml(t, k) {
    const ids = k && C[k] ? C[k].temi : [], i = ids.indexOf(t.id); if (i < 0) return "";
    const a = byId[ids[i - 1]], b = byId[ids[i + 1]];
    const one = (x, cl, l) => x ? `<a class="${cl}" href="#/argomento/${x.id}">${cl === "pv" ? I.back : ""}<span><small>${l}</small><b>${esc(x.titolo)}</b></span>${cl === "nx" ? I.arr : ""}</a>` : "<span></span>";
    return `<nav class="wrap near" aria-label="Altri argomenti delle ${PL[k]}">${one(a, "pv", "Prima")}${one(b, "nx", "Dopo")}</nav>`;
  }
  function matButton(m, i) {
    const [label, ic] = TIPO[m.tipo] || TIPO.link;
    const ext = !matUrls(m).embed;
    return `<button class="mat t-${m.tipo}" data-m="${i}"><span class="ico">${ic}</span><span><b>${esc(m.titolo)}</b><small>${esc(m.nota || label)}</small></span><span class="go">${ext ? I.link : I.arr}</span></button>`;
  }

  function tabStudia(body, t) {
    const m = t.materiali || [];
    const groups = [["Dispense e approfondimenti", ["pdf", "slides"]], ["Video", ["video", "yt"]], ["Podcast", ["audio"]], ["Link utili", ["link"]]];
    const matHtml = groups.map(([name, tipi]) => {
      const items = m.map((x, i) => [x, i]).filter(([x]) => tipi.includes(x.tipo));
      return items.length ? `<div class="mat-group"><h4>${name}</h4>${items.map(([x, i]) => matButton(x, i)).join("")}</div>` : "";
    }).join("");
    const sintesi = (t.sintesi || []).length ? `<div class="card sintesi rv"><h3>In sintesi:</h3><dl>${t.sintesi.map(([a, b]) => `<div class="item"><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></div>` : "";
    const domande = (t.domande || []).length ? `<div class="card rv"><h3>Domande guida:</h3><ol class="domande">${t.domande.map(d => `<li>${esc(d)}</li>`).join("")}</ol><p class="note">Rispondi sul quaderno dopo aver guardato i materiali.</p></div>` : "";
    const giochi = studyTiles(t);
    body.innerHTML = `<div class="two">
      <div class="col">
        <div class="card rv"><h3>Cosa imparerai:</h3><ol class="goals">${(t.obiettivi || []).map(o => `<li>${esc(o)}</li>`).join("")}</ol></div>
        ${m.length ? sintesi : ""}${domande}
      </div>
      <div class="col">
        ${m.length ? `<div class="card rv" style="--i:1">${matHtml}</div>` : sintesi}
        ${t.calcolatori ? calcolatori() : ""}
        ${giochi}
      </div>
    </div>`;
    $$("[data-m]", body).forEach(b => b.addEventListener("click", () => openViewer(m[Number(b.dataset.m)])));
    if (t.calcolatori) bindCalcolatori(body);
  }

  function calcolatori() {
    return `<div class="card rv"><h3>Calcolatori:</h3><div class="calc">
      <div><label for="cooper">Test di Cooper: metri in 12 minuti</label><input id="cooper" type="number" inputmode="numeric" min="0" max="5000" placeholder="es. 2400"><div class="out" id="cooperOut"><b>—</b>VO₂max stimato (ml/kg/min)</div></div>
      <div><label for="eta">La tua età</label><input id="eta" type="number" inputmode="numeric" min="8" max="99" placeholder="es. 16"><div class="out" id="etaOut"><b>—</b>Frequenza cardiaca massima stimata (bpm)</div></div>
    </div><p class="note">Sono stime: servono a confrontarti con te stesso nel tempo. VO₂max = (metri − 504,9) ÷ 44,73. FC max = 208 − 0,7 × età (Tanaka); la formula classica è 220 − età.</p></div>`;
  }
  function bindCalcolatori(el) {
    const c = $("#cooper", el), e = $("#eta", el);
    c.addEventListener("input", () => { const v = Number(c.value); $("#cooperOut b", el).textContent = v > 600 ? ((v - 504.9) / 44.73).toFixed(1).replace(".", ",") : "—"; });
    e.addEventListener("input", () => { const v = Number(e.value); $("#etaOut b", el).textContent = v >= 8 && v <= 99 ? Math.round(208 - 0.7 * v) + " · classica " + (220 - v) : "—"; });
  }

  /* ================= Giochi ================= */
  function gamePicker(body, t) {
    const g = G[t.id];
    const list = [
      ["quiz", "Quiz", I.quiz, `${g.quiz.length} domande con spiegazione`],
      ["vf", "Vero o falso", I.vf, "10 secondi per risposta"],
      ["abbina", "Abbina le coppie", I.match, "Termine e definizione"],
      ["completa", "Completa le frasi", I.gap, "Trova la parola giusta"],
      g.ordina ? ["ordina", "Metti in ordine", I.order, "Ricostruisci la sequenza"] : null,
      g.gruppi ? ["gruppi", "Dividi in gruppi", I.groups, "Ogni voce al suo posto"] : null,
      ["flash", "Flashcard", I.cards, `${g.flash.length} carte da imparare`]
    ].filter(Boolean);
    body.innerHTML = `<div class="game-pick">${list.map(([key, n, ic, d], i) => {
      const s = starsFor(getBest(t.id, key));
      const href = key === "flash" ? `#/argomento/${t.id}/ripassa` : `#/argomento/${t.id}/gioca/${key}`;
      return `<a class="gcard g-${key} rv${i === 0 ? " big" : ""}" href="${href}" style="--i:${i}"><span class="gi">${ic}</span><span style="display:flex;flex-direction:column;gap:4px;flex:1"><h3>${n}</h3><p>${d}</p><span class="stars-row">${[0, 1, 2].map(x => star(x < s)).join("")}</span></span></a>`;
    }).join("")}
      <a class="gcard g-verifica big rv" href="#/argomento/${t.id}/gioca/verifica" style="--i:${list.length}"><span class="gi">${I.clip}</span><span style="display:flex;flex-direction:column;gap:4px;flex:1"><h3>Simulazione di verifica</h3><p>15 domande senza aiuti, correzione alla fine e voto in decimi${getBest(t.id, "verifica") ? ` · migliore: ${votoTxt(votoDi(getBest(t.id, "verifica")))}` : ""}</p></span></a>
    </div><p class="note" style="text-align:center">1 stella dal 40% · 2 stelle dal 70% · 3 stelle dal 90%</p>`;
    if ((t.extra || []).length) {
      body.insertAdjacentHTML("beforeend", `<div class="section-head" style="margin-top:26px"><h2 style="font-size:1.5rem">Altri giochi della classe:</h2></div>` + t.extra.map((m, i) => {
        const u = matUrls(m);
        return `<div class="embed rv" style="--i:${i}"><header><b>${esc(m.titolo)}</b><a class="btn small ghost" href="${esc(u.open)}" target="_blank" rel="noopener">Apri ↗</a></header>${u.embed ? `<button class="embed-load" type="button" data-src="${esc(u.embed)}" data-t="${esc(m.titolo)}">${I.play}<span>Carica il gioco</span><small>Si apre da un servizio esterno (${/learningapps/.test(u.embed) ? "LearningApps" : "Google"})</small></button>` : `<div style="padding:16px">${esc(m.nota || "")}</div>`}</div>`;
      }).join(""));
      $$(".embed-load", body).forEach(b => b.addEventListener("click", () => { b.outerHTML = `<iframe src="${b.dataset.src}" title="${b.dataset.t}" allowfullscreen></iframe>`; }));
    }
  }

  const stageTop = (t, right) => `<div class="stage-top"><a class="back" href="#/argomento/${t.id}/gioca">${I.back} Giochi</a>${right || ""}</div>`;
  const dotsHtml = (n, i, res) => `<div class="dots">${Array.from({ length: n }, (_, k) => `<i class="${k < i ? (res[k] ? "ok" : "no") : k === i ? "cur" : ""}"></i>`).join("")}</div>`;
  function plus(card, txt) { const s = document.createElement("span"); s.className = "plus"; s.textContent = txt; card.appendChild(s); setTimeout(() => s.remove(), 1200); }
  function rightFx(card, txt) { plus(card, txt || "+1"); vib(25); sfx("ok"); }
  function wrongFx(card) { vib([60, 40, 60]); sfx("no"); card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake"); }
  const scrollToEl = el => setTimeout(() => el && el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" }), 140);

  function finish(t, gameKey, pct) {
    const before = levelOf(totalStars());
    const nuovo = setBest(t.id, gameKey, pct);
    markActive(); updateLvl();
    if (gameKey === "quiz") markStep(t.id, "quiz");
    const after = levelOf(totalStars());
    if (after > before) setTimeout(() => { toast(after + 1, `Livello ${after + 1}: ${LEVELS[after][1]}!`, "Hai sbloccato un nuovo livello"); sfx("lvl"); confetti(220); }, 1300);
    return nuovo;
  }

  function showResult(body, t, gameKey, pct, msg, again) {
    const nuovo = finish(t, gameKey, pct);
    const s = starsFor(pct);
    const frase = pct >= 90 ? "Fenomenale!" : pct >= 70 ? "Ottimo lavoro!" : pct >= 40 ? "Buon inizio!" : "Non mollare!";
    const sub = pct >= 90 ? "Argomento padroneggiato." : pct >= 70 ? "Gioco superato: punta alle 3 stelle." : pct >= 40 ? "Ripassa e riprova: ci sei quasi." : "Riparti dalle flashcard, poi riprova.";
    body.innerHTML = `<div class="stage"><div class="qcard result">
      <div class="big" id="bigNum">0%</div>
      <div class="stars">${[0, 1, 2].map(i => star(i < s)).join("")}</div>
      <h2>${frase}</h2>
      <p style="margin:0 0 10px">${sub}<br><span class="muted">${msg || ""}</span></p>
      ${nuovo && pct > 0 ? '<span class="record">Nuovo record!</span>' : ""}
      ${(gameKey === "quiz" || gameKey === "vf") && pct < 100 ? `<p class="note">Gli errori sono nel <a href="#/ripasso" style="color:#fff">Ripasso mirato</a>: torneranno domani.</p>` : ""}
      <div class="cta-row"><button class="btn grad" id="again">Gioca ancora</button><a class="btn ghost" href="#/argomento/${t.id}/gioca">Altri giochi</a><a class="btn ghost" href="#/argomento/${t.id}">Torna allo studio</a></div>
    </div></div>`;
    countUp($("#bigNum", body), pct, "%");
    if (pct >= 70) { confetti(pct >= 90 ? 220 : 120); vib([30, 60, 30]); sfx("win"); }
    $("#again", body).onclick = () => again(body, t);
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  /* ---------- Quiz ---------- */
  function gameQuiz(body, t) {
    const qs = shuffle(G[t.id].quiz).map(([q, opts, ci, sp]) => ({ q, sp, o: shuffle(opts.map((x, i) => ({ x, ok: i === ci }))) }));
    let i = 0, score = 0; const res = [];
    function draw() {
      if (i >= qs.length) return showResult(body, t, "quiz", Math.round(score / qs.length * 100), `${score} risposte giuste su ${qs.length}.`, gameQuiz);
      const q = qs[i];
      body.innerHTML = `<div class="stage">${stageTop(t, dotsHtml(qs.length, i, res))}
        <div class="tbar prog"><i style="transform:scaleX(${i / qs.length})"></i></div>
        <div class="qcard" id="qc"><span class="qn">Domanda ${i + 1} di ${qs.length}</span><h2>${esc(q.q)}</h2>
          <div class="opts">${q.o.map((o, k) => `<button class="opt" data-k="${k}" data-l="${"ABCD"[k]}" style="--i:${k}">${esc(o.x)}</button>`).join("")}</div>
          <div class="feedback" id="fb"></div>
          <div class="next-row"><button class="btn" id="next" hidden>${i + 1 < qs.length ? "Avanti" : "Vedi il risultato"} ${I.arr}</button></div>
        </div></div>`;
      const card = $("#qc", body);
      $$(".opt", body).forEach(b => b.addEventListener("click", () => {
        const k = Number(b.dataset.k), ok = q.o[k].ok;
        $$(".opt", body).forEach((x, j) => { x.disabled = true; if (q.o[j].ok) x.classList.add("right"); else if (j !== k) x.classList.add("dim"); });
        if (ok) { score++; rightFx(card); } else { b.classList.add("wrong"); wrongFx(card); }
        res[i] = ok; logAns(t.id, "q", q.q, ok);
        const fb = $("#fb", body); fb.className = "feedback show " + (ok ? "ok" : "no");
        fb.innerHTML = `<b>${ok ? "Giusto!" : "Non proprio."}</b>${esc(q.sp)}`;
        const n = $("#next", body); n.hidden = false; scrollToEl(n);
      }));
      $("#next", body).onclick = () => { i++; sfx("tap"); draw(); window.scrollTo(0, 0); };
    }
    draw();
  }

  /* ---------- Vero o falso ---------- */
  function gameVF(body, t) {
    const qs = shuffle(G[t.id].vf);
    let i = 0, score = 0, timer = null; const res = [];
    const SEC = 10;
    function draw() {
      clearInterval(timer);
      if (i >= qs.length) return showResult(body, t, "vf", Math.round(score / qs.length * 100), `${score} su ${qs.length} corrette.`, gameVF);
      const [s, v, sp] = qs[i];
      let left = SEC, done = false;
      body.innerHTML = `<div class="stage">${stageTop(t, `<span class="pill k" id="tm">${left} s</span>`)}
        <div class="tbar" id="tb"><i></i></div>
        <div class="qcard" id="qc"><span class="qn">Affermazione ${i + 1} di ${qs.length}</span><h2>${esc(s)}</h2>
          <div class="vf-btns"><button class="v" data-v="1"><span>✓</span>Vero</button><button class="f" data-v="0"><span>✕</span>Falso</button></div>
          <div class="feedback" id="fb"></div>
          <div class="next-row"><button class="btn" id="next" hidden>${i + 1 < qs.length ? "Avanti" : "Vedi il risultato"} ${I.arr}</button></div>
        </div>
        <div style="display:flex;justify-content:center;margin-top:16px">${dotsHtml(qs.length, i, res)}</div></div>`;
      const tm = $("#tm", body), tb = $("#tb", body), bar = $("#tb i", body), card = $("#qc", body);
      function answer(choice) {
        if (done) return; done = true; clearInterval(timer);
        const ok = choice === v; res[i] = ok; logAns(t.id, "v", s, ok);
        $$(".vf-btns button", body).forEach(b => { b.disabled = true; if ((b.dataset.v === "1") === v) b.classList.add("right"); });
        if (ok) { score++; rightFx(card); } else wrongFx(card);
        const fb = $("#fb", body); fb.className = "feedback show " + (ok ? "ok" : "no");
        fb.innerHTML = `<b>${choice === null ? "Tempo scaduto!" : ok ? "Esatto!" : "Sbagliato."}</b>È ${v ? "vero" : "falso"}: ${esc(sp)}`;
        const n = $("#next", body); n.hidden = false; scrollToEl(n);
      }
      $$(".vf-btns button", body).forEach(b => b.addEventListener("click", () => answer(b.dataset.v === "1")));
      requestAnimationFrame(() => { bar.style.transform = `scaleX(${(left - 1) / SEC})`; });
      timer = setInterval(() => {
        left--; tm.textContent = left + " s";
        bar.style.transform = `scaleX(${Math.max(0, left - 1) / SEC})`;
        tb.classList.toggle("mid", left <= 6 && left > 3); tb.classList.toggle("low", left <= 3);
        if (left <= 3 && left > 0) { vib(15); sfx("tick"); }
        if (left <= 0) answer(null);
      }, 1000);
      $("#next", body).onclick = () => { i++; sfx("tap"); draw(); window.scrollTo(0, 0); };
    }
    draw();
    stopOnLeave(() => clearInterval(timer));
  }

  /* ---------- Flashcard ---------- */
  function gameFlash(body, t) {
    const all = G[t.id].flash;
    let deck = shuffle(all.map((c, k) => k)), known = new Set(), pos = 0, round = 1;
    function draw() {
      if (!deck.length) {
        finish(t, "flash", 100);
        body.innerHTML = `<div class="stage"><div class="qcard result">
          <div class="big">${all.length}/${all.length}</div><div class="stars">${star(1)}${star(1)}${star(1)}</div>
          <h2>Tutte memorizzate!</h2><p>${round > 1 ? `Ce l'hai fatta in ${round} giri.` : "Al primo giro, complimenti."} Ora mettiti alla prova con i giochi.</p>
          <div class="cta-row"><a class="btn grad" href="#/argomento/${t.id}/gioca">${I.game} Vai ai giochi</a><button class="btn ghost" id="again">Ricomincia</button></div>
        </div></div>`;
        confetti(170); vib([30, 60, 30]); sfx("win");
        $("#again", body).onclick = () => gameFlash(body, t);
        return;
      }
      if (pos >= deck.length) { deck = shuffle(deck.filter(k => !known.has(k))); pos = 0; round++; return draw(); }
      const [f, b] = all[deck[pos]];
      body.innerHTML = `<div class="stage">
        <div class="stage-top"><span class="pill">Giro ${round} · ${pos + 1}/${deck.length}</span><span class="pill k">${known.size}/${all.length} imparate</span></div>
        <div class="tbar prog" style="margin-bottom:16px"><i style="transform:scaleX(${known.size / all.length})"></i></div>
        <div class="flash-wrap"><button class="flash" id="card" aria-label="Gira la carta">
          <span class="face front"><b>${esc(f)}</b><span class="hint">${I.flip} Tocca per girare</span></span>
          <span class="face back"><span>${esc(b)}</span><span class="hint">${I.flip} Tocca per tornare</span></span>
        </button></div>
        <div class="flash-ctrl"><button class="btn no" id="no">Da ripassare</button><button class="btn yes" id="yes">La so ✓</button></div>
        <p class="note" style="text-align:center">Rispondi ad alta voce prima di girare. Puoi anche scorrere la carta: a destra «la so», a sinistra «da ripassare».</p>
      </div>`;
      const card = $("#card", body);
      let sx = null, moved = false;
      card.onclick = () => { if (moved) return; card.classList.toggle("flip"); vib(8); sfx("flip"); };
      const go = yes => {
        card.classList.remove("flip"); card.classList.add(yes ? "out-r" : "out-l"); vib(yes ? 20 : [20, 30, 20]); sfx(yes ? "ok" : "tap");
        if (yes) known.add(deck[pos]);
        setTimeout(() => { pos++; draw(); }, reduce ? 0 : 280);
      };
      card.addEventListener("touchstart", e => { sx = e.touches[0].clientX; moved = false; }, { passive: true });
      card.addEventListener("touchmove", e => { if (sx == null) return; const dx = e.touches[0].clientX - sx; if (Math.abs(dx) > 10) { moved = true; card.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)${card.classList.contains("flip") ? " rotateY(180deg)" : ""}`; } }, { passive: true });
      card.addEventListener("touchend", e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; card.style.transform = ""; if (Math.abs(dx) > 90) go(dx > 0); setTimeout(() => { moved = false; }, 50); });
      $("#yes", body).onclick = () => go(true);
      $("#no", body).onclick = () => go(false);
      setBest(t.id, "flash", Math.round(known.size / all.length * 100));
    }
    draw();
  }

  /* ---------- Abbina ---------- */
  function gameMatch(body, t) {
    const pairs = shuffle(G[t.id].abbina).slice(0, 6);
    const L = shuffle(pairs.map((p, k) => ({ k, s: p[0] }))), R = shuffle(pairs.map((p, k) => ({ k, s: p[1] })));
    let sel = null, found = 0, errors = 0;
    const t0 = Date.now();
    body.innerHTML = `<div class="stage">${stageTop(t, `<span class="pill k" id="err">Errori: 0</span>`)}
      <div class="tbar prog"><i id="mbar" style="transform:scaleX(0)"></i></div>
      <div class="qcard" id="qc"><span class="qn">Abbina le coppie</span><h2 style="margin-bottom:16px">Tocca un termine, poi la sua definizione.</h2>
        <div class="match"><div class="mcol">${L.map((x, i) => `<button class="tile" data-side="L" data-k="${x.k}" style="--i:${i}">${esc(x.s)}</button>`).join("")}</div>
        <div class="mcol">${R.map((x, i) => `<button class="tile r" data-side="R" data-k="${x.k}" style="--i:${i + 6}">${esc(x.s)}</button>`).join("")}</div></div>
      </div></div>`;
    const card = $("#qc", body);
    $$(".tile", body).forEach(b => b.addEventListener("click", () => {
      if (b.classList.contains("done")) return;
      vib(8); sfx("tap");
      if (!sel || sel.dataset.side === b.dataset.side) { if (sel) sel.classList.remove("sel"); sel = b; b.classList.add("sel"); return; }
      if (sel.dataset.k === b.dataset.k) {
        [sel, b].forEach(x => { x.classList.remove("sel"); x.classList.add("done"); x.disabled = true; });
        found++; sel = null; vib(25); sfx("ok");
        $("#mbar", body).style.transform = `scaleX(${found / pairs.length})`;
        if (found === pairs.length) {
          const sec = Math.round((Date.now() - t0) / 1000), pct = Math.max(0, 100 - errors * 10);
          setTimeout(() => showResult(body, t, "abbina", pct, `Tutte le coppie in ${sec} secondi con ${errors} ${errors === 1 ? "errore" : "errori"}.`, gameMatch), 500);
        }
      } else {
        errors++; $("#err", body).textContent = "Errori: " + errors;
        const a = sel; a.classList.remove("sel"); sel = null;
        [a, b].forEach(x => { x.classList.add("err"); setTimeout(() => x.classList.remove("err"), 450); });
        vib([50, 30, 50]); sfx("no");
      }
    }));
  }

  /* ---------- Completa ---------- */
  function gameCloze(body, t) {
    const frasi = shuffle(G[t.id].completa), words = [];
    const parsed = frasi.map(f => f.split(/(\{[^}]+\})/).map(part => { const m = part.match(/^\{([^}]+)\}$/); if (m) { words.push(m[1]); return { w: m[1] }; } return { s: part }; }));
    const bank = shuffle(Array.from(new Set(words)));
    let n = 0;
    body.innerHTML = `<div class="stage">${stageTop(t)}
      <div class="qcard cloze" id="qc"><span class="qn">Completa le frasi</span><h2 style="margin-bottom:16px">Scegli la parola giusta per ogni spazio.</h2>
        ${parsed.map((p, i) => `<p style="animation:rise .45s var(--ease) both;animation-delay:${i * 80}ms">${p.map(x => x.s != null ? esc(x.s) : `<select data-w="${esc(x.w)}" aria-label="Parola mancante ${++n}"><option value="">scegli…</option>${bank.map(b => `<option>${esc(b)}</option>`).join("")}</select>`).join("")}</p>`).join("")}
        <div class="next-row"><button class="btn" id="check">Verifica</button></div>
      </div></div>`;
    $$("select", body).forEach(s => s.addEventListener("change", () => { vib(8); sfx("tap"); }));
    $("#check", body).onclick = () => {
      const sels = $$("select", body); let ok = 0;
      sels.forEach(s => {
        const right = s.value === s.dataset.w; if (right) ok++;
        s.classList.add(right ? "right" : "wrong"); s.disabled = true;
        if (!right) s.insertAdjacentHTML("afterend", `<span class="sol">→ ${esc(s.dataset.w)}</span>`);
      });
      const pct = Math.round(ok / sels.length * 100);
      if (pct < 100) wrongFx($("#qc", body)); else rightFx($("#qc", body), "100%");
      const nr = $("#check", body).parentElement;
      nr.innerHTML = `<button class="btn" id="fine">${ok}/${sels.length} giuste · vedi il risultato ${I.arr}</button>`;
      $("#fine", body).onclick = () => showResult(body, t, "completa", pct, `${ok} parole giuste su ${sels.length}.`, gameCloze);
      scrollToEl($("#fine", body));
    };
  }

  /* ================= Lezione a slide ================= */
  const L = window.LEZIONI = window.LEZIONI || {}; /* si riempie quando si apre una lezione */
  const LAB = window.LAB || {};
  const apriFig = f => carica("assets/illustrazioni.js").then(() => carica("assets/lezioni.js")).then(() => Promise.all((f || []).map(x => carica(`data/figure/${x}.js`))));
  const apriLez = id => apriFig(LX[id].f).then(() => L[id] || carica(`data/lezioni/${id}.js`)).then(() => L[id]);
  const sTit = (D, s) => s.t === "cover" ? D.titolo : String(s.h || s.title || "").replace(/\*+/g, "");
  const rich = s => esc(s).replace(/&lt;em&gt;/g, "<em>").replace(/&lt;\/em&gt;/g, "</em>");
  function slideHtml(s, i, n, deckTitle) {
    const bg = s.t === "key" || s.dark ? "dark" : s.bg || (i % 3 === 2 ? "blue" : "ivory");
    const head = s.t === "cover" ? "" : `<p class="sk">${esc(s.kicker || "")}</p><h3 class="st">${rich(s.title)}</h3>`;
    const foot = s.t === "cover" ? "" : `<span class="sf">${esc(deckTitle)} · ${i + 1}</span>`;
    const note = s.note ? `<p class="sn">${esc(s.note)}</p>` : "";
    let body = "";
    switch (s.t) {
      case "cover":
        return `<div class="sl s-cover"><div class="cv-l"><p class="sk">${esc(s.kicker)}</p><h2 class="st">${esc(s.title)}</h2><p class="cv-sub">${esc(s.sub)}</p><p class="cv-by">Prof. Andrea Bertelli · Liceo Galilei, Verona</p></div><div class="cv-r"><img src="assets/logo-galilei.jpg" alt="Liceo Galilei Verona"></div></div>`;
      case "cards":
        body = `${s.lead ? `<p class="sl-lead">${esc(s.lead)}</p>` : ""}<div class="sgrid g${s.grid || s.cards.length}${s.line ? " line" : ""}">${s.cards.map((c, k) => `<div class="sc${c.dark ? " d" : ""}${c.accent ? " a" : ""}" style="--k:${k}">${c.n ? `<b class="sbig">${esc(c.n)}</b>` : ""}<b class="sh">${esc(c.h)}</b><span>${esc(c.p)}</span></div>`).join("")}</div>`; break;
      case "key":
        body = `<p class="sl-lead">${esc(s.lead)}</p><div class="defs">${s.defs.map(([a, b]) => `<p><b>${esc(a)}</b> = ${esc(b)}</p>`).join("")}</div>`; break;
      case "list":
        body = `<ol class="slist">${s.items.map(([a, b], k) => `<li style="--k:${k}"><span class="ln">${k + 1}</span><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ol>`; break;
      case "split":
        body = `${s.lead ? `<p class="sl-lead">${esc(s.lead)}</p>` : ""}<div class="ssplit${s.arrow ? " arr" : ""}">${[s.left, s.right].map((c, k) => `<div class="sc" style="--k:${k}"><b class="sh">${esc(c.h)}</b><ul>${c.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join(s.arrow ? '<span class="sarrow">→</span>' : "")}</div>`; break;
      case "stack": {
        const tot = s.rows.reduce((a, r) => a + r.size, 0);
        body = `<div class="sstack"><div class="bar">${s.rows.map(r => `<span class="${r.hl ? "vc" : ""}${r.dark ? " dk" : ""}" style="flex:${r.size / tot}">${esc(r.abbr)}</span>`).join("")}</div>
          <div class="rows">${s.rows.map(r => `<div class="${r.hl ? "vc" : ""}"><b>${esc(r.h)}</b><span>${esc(r.v)} · ${esc(r.p)}</span></div>`).join("")}</div></div>`; break;
      }
      case "stats":
        body = `<div class="sgrid g${s.grid || s.stats.length}">${s.stats.map((c, k) => `<div class="sc${c.dark ? " d" : ""}" style="--k:${k}"><b class="sbig${c.blue ? " bl" : ""}">${esc(c.big)}</b>${c.h ? `<b class="sh">${esc(c.h)}</b>` : ""}<span>${esc(c.p)}</span></div>`).join("")}</div>`; break;
      case "formula":
        body = `<div class="sform"><b>${rich(s.big)}</b><span>${esc(s.caption)}</span></div><div class="sgrid g2 line">${s.cols.map((c, k) => `<div class="sc plain" style="--k:${k}"><b class="sh">${esc(c.h)}</b><span>${esc(c.p)}</span></div>`).join("")}</div>`; break;
      case "table":
        body = `<div class="stable"><table><thead><tr>${s.head.map((h, k) => `<th${k === s.head.length - 1 ? ' class="hot"' : ""}>${esc(h)}</th>`).join("")}</tr></thead><tbody>${s.rows.map(r => `<tr>${r.map((c, k) => k ? `<td>${esc(c)}</td>` : `<th>${esc(c)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`; break;
      case "steps":
        body = `<div class="sgrid g${s.steps.length} steps">${s.steps.map((c, k) => `<div class="sc${s.lastDark && k === s.steps.length - 1 ? " d" : ""}" style="--k:${k}"><b class="sbig">${k + 1}</b><b class="sh">${esc(c.h)}</b><span>${esc(c.p)}</span></div>`).join("")}</div>`; break;
      case "points":
        body = `${s.lead ? `<p class="sl-lead">${esc(s.lead)}</p>` : ""}<ul class="spts">${s.items.map((x, k) => Array.isArray(x) ? `<li style="--k:${k}"><b>${esc(x[0])}</b> ${esc(x[1])}</li>` : `<li style="--k:${k}">${esc(x)}</li>`).join("")}</ul>`; break;
      case "fonti":
        return `<div class="sl s-fonti b-ivory">${head}<ul class="sfonti">${s.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>${note}${foot}</div>`;
      case "end":
        return `<div class="sl s-end b-dark"><p class="sk">${esc(s.kicker)}</p><h3 class="st">${esc(s.title)}</h3><ol class="send">${s.items.map((x, k) => `<li style="--k:${k}">${esc(x)}</li>`).join("")}</ol><span class="sf">${esc(deckTitle)} · ${i + 1}</span></div>`;
    }
    if (s.fig) return `<div class="sl s-${s.t} b-${bg} has-fig">${head}<div class="sxw"><div class="sxt">${body}${note}</div>${figHtml(s.fig)}</div>${foot}</div>`;
    return `<div class="sl s-${s.t} b-${bg}">${head}${body}${note}${foot}</div>`;
  }

  /* immagine di una slide: disegno nostro (svg) oppure immagine esterna (src) con disegno di riserva */
  function figHtml(f) {
    const ILL = window.ILL || {};
    const svg = f.svg && ILL[f.svg] ? ILL[f.svg] : "";
    const cap = f.cap || f.credit ? `<figcaption>${f.cap ? esc(f.cap) : ""}${f.credit ? `<small class="cr">${esc(f.credit)}</small>` : ""}</figcaption>` : "";
    if (f.src) return `<figure class="sfig${svg ? "" : " nofb"}"><div class="im"><img src="${esc(f.src)}" alt="${esc(f.alt || f.cap || "")}" loading="lazy" referrerpolicy="no-referrer" onerror="this.closest('figure').classList.add('nf')">${svg ? `<div class="fb">${svg}</div>` : ""}</div>${cap}</figure>`;
    return `<figure class="sfig"><div class="im" role="img" aria-label="${esc(f.alt || f.cap || "")}">${svg}</div>${cap}</figure>`;
  }

  function deckHtml(t) {
    const D = L[t.id], n = D.slides.length;
    return `<div class="deck" id="deck" tabindex="0" aria-roledescription="presentazione" aria-label="${esc(D.titolo)}">
      <div class="deck-top"><span class="deck-c"><b id="dkN">1</b> / ${n}</span><div class="deck-prog"><i id="dkP"></i></div>
        <button class="dbtn tts" id="dkTts" aria-label="Ascolta la slide" aria-pressed="false">${I.ear}<span>Ascolta</span></button>
        <button class="dbtn tx" id="dkIdx" aria-expanded="false" aria-controls="dkList">${sv('<path d="M4 6h16M4 12h16M4 18h10"/>')}<span>Indice</span></button>
        <button class="dbtn" id="dkFs" aria-label="Schermo intero">${sv('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>')}</button></div>
      <div class="deck-stage" id="dkS">${D.slides.map((s, i) => `<section class="slide${i ? "" : " on"}" data-i="${i}" aria-hidden="${i ? "true" : "false"}">${D.v === 2 ? LEZ.slide(s, i, D) + LEZ.spiega(s) : slideHtml(s, i, n, D.titolo)}</section>`).join("")}</div>
      <div class="deck-nav"><button class="dnav" id="dkPrev" aria-label="Slide precedente">${I.back}</button>
        <div class="deck-mid"><p id="dkT"></p><div class="deck-dots" aria-hidden="true">${D.slides.map((_, i) => `<i data-i="${i}"${i ? "" : ' class="on"'}></i>`).join("")}</div></div>
        <button class="dnav nx" id="dkNext" aria-label="Slide successiva">${I.arr}</button></div>
      <div class="deck-index" id="dkList" hidden><ol>${D.slides.map((s, i) => `<li><button data-go="${i}"><span>${i + 1}</span>${esc(sTit(D, s))}</button></li>`).join("")}</ol></div>
      ${D.v === 2 ? '<div class="dk-sp" id="dkSp" aria-live="polite"></div>' : ""}
    </div>`;
  }

  function bindDeck(root, t) {
    const deck = $("#deck", root); if (!deck) return;
    const slides = $$(".slide", deck), dots = $$(".deck-dots i", deck), n = slides.length, D = L[t.id];
    let cur = 0;
    const key = "lez-" + t.id;
    let pronto = false;
    if (D.v === 2) $("#dkS", deck).addEventListener("click", e => LEZ.clic(e, sfx));
    const label = () => {
      dots.forEach((d, j) => { d.classList.toggle("on", j === cur); d.classList.toggle("ok", j < cur); });
      $("#dkT", deck).innerHTML = cur < n - 1 ? `<span>Dopo:</span> ${esc(sTit(D, D.slides[cur + 1]))}` : "Lezione finita: passa agli schemi";
      const sp = $("#dkSp", deck); if (sp) sp.innerHTML = LEZ.spiega(D.slides[cur]).replace(/^<div class="dia-sp">|<\/div>$/g, "");
    };
    label();
    const go = (k, dir) => {
      k = Math.max(0, Math.min(n - 1, k)); if (k === cur) return;
      const d = dir || (k > cur ? 1 : -1);
      slides[cur].classList.remove("on"); slides[cur].setAttribute("aria-hidden", "true");
      slides[k].classList.remove("in-l", "in-r"); void slides[k].offsetWidth;
      slides[k].classList.add("on", d > 0 ? "in-r" : "in-l"); slides[k].setAttribute("aria-hidden", "false");
      cur = k; label();
      $("#dkN", deck).textContent = k + 1;
      $("#dkP", deck).style.width = ((k + 1) / n * 100) + "%";
      $("#dkPrev", deck).disabled = k === 0;
      $("#dkNext", deck).classList.toggle("fin", k === n - 1);
      mem._pref[key] = k; save(); sfx("flip");
      if (k === n - 1) { markActive(); markStep(t.id, "lezione"); }
      if (deck._onGo) deck._onGo(k);
      if (pronto && !document.fullscreenElement && !deck.classList.contains("fake-fs") && deck.getBoundingClientRect().top < 40) deck.scrollIntoView({ block: "start" }); /* si riparte dall'alto della slide */
    };
    deck._go = go; deck._cur = () => cur;
    $("#dkPrev", deck).onclick = () => go(cur - 1);
    $("#dkNext", deck).onclick = () => { if (cur === n - 1) { location.hash = `#/argomento/${t.id}/schemi`; return; } go(cur + 1); };
    dots.forEach(d => d.onclick = () => go(Number(d.dataset.i)));
    const onKey = e => {
      if (e.altKey || e.ctrlKey || e.metaKey || deck.classList.contains("read") || $("#viewer").classList.contains("open") || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === "PageDown" || e.key === "PageUp") { if (!document.fullscreenElement && !deck.classList.contains("fake-fs")) return; e.preventDefault(); return go(cur + (e.key === "PageDown" ? 1 : -1)); } /* telecomando per le presentazioni */
      if (e.key === "ArrowRight") go(cur + 1); else if (e.key === "ArrowLeft") go(cur - 1); else if (e.key === "Escape") showIdx(false);
    };
    document.addEventListener("keydown", onKey); stopOnLeave(() => document.removeEventListener("keydown", onKey));
    let sx = null, sy = null;
    const st = $("#dkS", deck);
    st.addEventListener("touchstart", e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    st.addEventListener("touchend", e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(cur + (dx < 0 ? 1 : -1)); sx = null; });
    $("#dkFs", deck).onclick = () => {
      try { if (document.fullscreenElement) document.exitFullscreen(); else if (deck.requestFullscreen) deck.requestFullscreen(); else deck.classList.toggle("fake-fs"); } catch (e) { deck.classList.toggle("fake-fs"); }
    };
    const list = $("#dkList", deck);
    const showIdx = on => {
      list.hidden = !on; $("#dkIdx", deck).setAttribute("aria-expanded", String(on)); if (!on) return;
      $$("[data-go]", list).forEach((b, j) => { if (j === cur) { b.setAttribute("aria-current", "true"); list.scrollTop = Math.max(0, b.offsetTop - 90); b.focus({ preventScroll: true }); } else b.removeAttribute("aria-current"); });
    };
    $("#dkIdx", deck).onclick = () => showIdx(list.hidden);
    $$("[data-go]", list).forEach(b => b.onclick = () => { go(Number(b.dataset.go)); showIdx(false); });
    $("#dkPrev", deck).disabled = true;
    $("#dkP", deck).style.width = (1 / n * 100) + "%";
    const saved = mem._pref[key];
    if (saved > 0 && saved < n) go(saved, 1);
    pronto = true;
    bindTts(deck, t);
  }

  function videoHtml(m, i) {
    if (m.tipo === "yt") return `<button class="vid" data-m="${i}"><span class="vth"><i>${I.play}</i></span><b>${esc(m.titolo)}</b><small>YouTube</small></button>`;
    return `<button class="vid" data-m="${i}"><span class="vth dv"><i>${m.tipo === "audio" ? I.audio : I.play}</i></span><b>${esc(m.titolo)}</b><small>${m.tipo === "audio" ? "Podcast" : "Video"} del prof.</small></button>`;
  }
  function tabLezione(body, t, sub) {
    if (!L[t.id] || !window.LEZ) {
      body.innerHTML = `<p class="dia-wait" role="status">Apro la lezione…</p>`;
      apriLez(t.id).then(() => { if (body.isConnected && $(".dia-wait", body)) tabLezione(body, t, sub); }).catch(() => { if (body.isConnected) body.innerHTML = `<div class="empty">Non riesco ad aprire la lezione. Controlla la connessione e riprova.<br><button class="btn small" style="margin-top:14px" type="button" onclick="location.reload()">Riprova</button></div>`; });
      return;
    }
    const m = t.materiali || [];
    const vids = m.map((x, i) => [x, i]).filter(([x]) => ["yt", "video", "audio"].includes(x.tipo));
    const docs = m.map((x, i) => [x, i]).filter(([x]) => ["pdf", "slides", "link", "form", "la"].includes(x.tipo));
    body.innerHTML = `
      <div class="lez-intro">
        <div class="lez-mode"><button class="mode on" data-mode="slide">${I.slides}<span>Slide</span></button><button class="mode" data-mode="read">${I.read}<span>Leggi tutto</span></button><a class="mode" href="#/stampa/${t.id}">${I.print}<span>Stampa<span class="xl"> la sintesi</span></span></a></div>
        <div class="rd-bar" role="group" aria-label="Per leggere meglio"><span title="Per leggere meglio">${I.access}</span><button type="button" data-o="big" aria-pressed="false">A+ <b>Testo grande</b></button><button type="button" data-o="dsa" aria-pressed="false"><i class="dsa-a">Aa</i> <b>Alta leggibilità</b></button><button type="button" data-listen>${I.ear} <b>Ascolta</b></button></div></div>
      ${deckHtml(t)}
      ${tipsHtml(t)}
      ${apfSection(t)}
      ${vids.length ? `<section class="lez-vid rv"><h3 class="lez-h">Guarda e ascolta:</h3><div class="vid-grid">${vids.map(([x, i]) => videoHtml(x, i)).join("")}</div></section>` : ""}
      <div class="two" style="margin-top:18px">
        <div class="col"><div class="card rv obs"><h3>Lo so spiegare?</h3><p class="muted">Tocca una volta se lo sai quasi, due volte se lo sai spiegare a un compagno.</p><ul class="ob">${(t.obiettivi || []).map((o, i) => `<li><button type="button" data-ob="${i}"><i aria-hidden="true"></i><span>${esc(o)}</span></button></li>`).join("")}</ul><p class="ob-n" aria-live="polite"></p></div>
          ${docs.length ? `<div class="card rv" style="--i:1"><h3>Dispense e approfondimenti:</h3>${docs.map(([x, i]) => matButton(x, i)).join("")}</div>` : ""}</div>
        <div class="col">
          ${LAB[t.id] ? `<div class="card lab-cta rv"><h3>Ora sperimenta:</h3><p>Esperienze pratiche, strumenti per misurarti${(LAB[t.id] || []).some(x => x.t === "3d") ? " e modelli 3D" : ""}.</p><a class="btn white full" href="#/argomento/${t.id}/lab">${I.lab} Vai al laboratorio</a></div>` : ""}
          ${studyTiles(t)}
        </div>
      </div>`;
    $$("[data-m]", body).forEach(b => b.addEventListener("click", () => { const x = m[Number(b.dataset.m)]; openViewer(x); if (["yt", "video", "audio"].includes(x.tipo)) markStep(t.id, "video"); }));
    bindGoals(body, t);
    const at = /^s\d+$/.test(sub || "") ? Math.min(L[t.id].slides.length, Number(sub.slice(1))) : 0;
    if (at) mem._pref["lez-" + t.id] = at - 1;
    bindDeck(body, t);
    const deck = $("#deck", body);
    if (at) setTimeout(() => { const el = deck.classList.contains("read") ? $(`.slide[data-i="${at - 1}"]`, deck) : deck; el.scrollIntoView({ block: "start" }); }, 60);
    if ("IntersectionObserver" in window) {
      const last = $$(".slide", deck).pop();
      const ob = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && deck.classList.contains("read")) { markStep(t.id, "lezione"); ob.disconnect(); } }), { threshold: .5 });
      ob.observe(last); stopOnLeave(() => ob.disconnect());
    }
    if (sub === "video" && vids.length) {
      setTimeout(() => { const v = $(".lez-vid", body); if (v) v.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); openViewer(vids[0][0]); markStep(t.id, "video"); }, 350);
    }
    const setMode = md => {
      $$(".lez-mode button.mode", body).forEach(b => b.classList.toggle("on", b.dataset.mode === md));
      deck.classList.toggle("read", md === "read");
      mem._pref.mode = md; save();
    };
    $$(".lez-mode button.mode", body).forEach(b => b.addEventListener("click", () => setMode(b.dataset.mode)));
    if (mem._pref.mode === "read") setMode("read");
  }

  function bindGoals(body, t) {
    const L3 = ["da studiare", "lo so quasi", "lo so spiegare"], bs = $$("[data-ob]", body); if (!bs.length) return;
    mem._ob = mem._ob || {}; const st = mem._ob[t.id] = mem._ob[t.id] || {};
    const paint = () => {
      bs.forEach(b => { const v = st[b.dataset.ob] || 0; b.dataset.v = v; b.setAttribute("aria-label", `${t.obiettivi[b.dataset.ob]}: ${L3[v]}`); });
      const ok = bs.filter(b => b.dataset.v === "2").length;
      $(".ob-n", body).textContent = ok === bs.length ? "Sai spiegare tutto: prova la simulazione di verifica." : `Sai spiegare ${ok} ${ok === 1 ? "punto" : "punti"} su ${bs.length}.`;
    };
    bs.forEach(b => b.onclick = () => { st[b.dataset.ob] = ((st[b.dataset.ob] || 0) + 1) % 3; save(); vib(8); sfx("tap"); paint(); });
    paint();
  }
  function tabLab(body, t) {
    if (window.renderLab) window.renderLab(body, t, LAB[t.id], apfSection(t));
    $$(".lab-card", body).forEach((c, i) => c.classList.add("lc" + (i % 6 + 1)));
    body.insertAdjacentHTML("beforeend", PRA.perTema(HP, t.id));
    reveal();
  }

  /* ================= Percorso guidato ================= */
  /* riquadri «Schemi» e «Ripasso»: due colori ben distinti */
  function studyTiles(t) {
    const sc = S[t.id] ? `<a class="stile st-schemi rv" href="#/argomento/${t.id}/schemi"><span class="stile-ic">${I.map}</span><span class="stile-tx"><b>Schemi</b><span>Mappe e tabelle per fissare i concetti</span></span>${I.arr}</a>` : "";
    const gi = G[t.id] ? `<a class="stile st-ripasso rv" href="#/argomento/${t.id}/gioca" style="--i:1"><span class="stile-ic">${I.game}</span><span class="stile-tx"><b>Ripasso</b><span>Quiz e 6 giochi · fino a ${MAXT} stelle</span></span>${I.arr}</a>` : "";
    const ve = G[t.id] ? `<a class="stile st-ver rv" href="#/piano/${t.id}" style="--i:2"><span class="stile-ic">${I.cal}</span><span class="stile-tx"><b>Verifica in arrivo?</b><span>Piano di studio giorno per giorno e simulazione con il voto</span></span>${I.arr}</a>` : "";
    const gl = gloOf(t.id).length ? `<a class="stile st-glo rv" href="#/glossario/${t.id}"><span class="stile-ic">${I.book}</span><span class="stile-tx"><b>Parole chiave</b><span>${gloOf(t.id).length} termini da sapere definire</span></span>${I.arr}</a>` : "";
    const it = D[t.id] ? `<a class="stile st-int rv" href="#/interrogazione/${t.id}" style="--i:1"><span class="stile-ic">${I.mic}</span><span class="stile-tx"><b>Interrogazione</b><span>Esponi a voce e confronta con la risposta modello</span></span>${I.arr}</a>` : "";
    const mn = MN[t.id] ? `<a class="stile st-man" href="#/argomento/${t.id}/manuale"><span class="stile-ic">${I.read}</span><span class="stile-tx"><b>Mini manuale</b><span>${MN[t.id].c.length} capitoli con esempi e domande · ${manMin(t.id)} minuti</span></span>${I.arr}</a>` : "";
    return sc || gi ? `${mn ? `<div class="stiles one">${mn}</div>` : ""}<div class="stiles">${sc}${gi}</div>${gl || it ? `<div class="stiles">${gl}${it}</div>` : ""}${ve ? `<div class="stiles one">${ve}</div>` : ""}` : "";
  }
  function pathSteps(t) {
    const m = t.materiali || [], out = [];
    const vi = m.findIndex(x => ["yt", "video", "audio"].includes(x.tipo));
    if (vi >= 0) out.push({ k: "video", s: "Video", h: m[vi].tipo === "audio" ? "Ascolta il podcast" : "Guarda il video", min: 10, href: `#/argomento/${t.id}/lezione/video` });
    out.push(LX[t.id] ? { k: "lezione", s: "Lezione", h: "Leggi la lezione", min: LX[t.id].m, href: `#/argomento/${t.id}/lezione` } : { k: "lezione", s: "Materiali", h: "Studia i materiali", min: 20, href: `#/argomento/${t.id}/studia` });
    if (MN[t.id]) out.push({ k: "manuale", s: "Manuale", h: "Studia il mini manuale", min: manMin(t.id), href: `#/argomento/${t.id}/manuale` });
    if (S[t.id]) out.push({ k: "schema", s: "Schema", h: "Guarda lo schema", min: 5, href: `#/argomento/${t.id}/schemi` });
    if (G[t.id]) out.push({ k: "quiz", s: "Quiz", h: "Fai il quiz", min: Math.max(5, Math.ceil(G[t.id].quiz.length * .6)), href: `#/argomento/${t.id}/gioca/quiz` });
    if (D[t.id]) out.push({ k: "domanda", s: "Domanda", h: "Rispondi alla domanda aperta", min: 10, href: `#/argomento/${t.id}/domande` });
    return out;
  }
  const pathDone = (id, k) => !!(mem._path && mem._path[id] && mem._path[id][k]);
  const pathCount = t => { const st = pathSteps(t); return [st.filter(s => pathDone(t.id, s.k)).length, st.length]; };
  function markStep(id, k, on = true) {
    const t = byId[id]; if (!t || !pathSteps(t).some(s => s.k === k)) return;
    mem._path = mem._path || {}; mem._path[id] = mem._path[id] || {};
    if (!!mem._path[id][k] === on) return;
    if (on) mem._path[id][k] = today(); else delete mem._path[id][k];
    save(); refreshPath(id);
    if (on) {
      markActive();
      const [d, n] = pathCount(t);
      if (d === n) setTimeout(() => { toast("✓", "Percorso completato!", t.titolo); sfx("win"); confetti(160); }, 500);
    }
  }
  const curStep = (tab, game) => tab === "manuale" ? "manuale" : tab === "lezione" ? (game === "video" ? "video" : "lezione") : tab === "schemi" ? "schema" : tab === "gioca" && game === "quiz" ? "quiz" : tab === "domande" ? "domanda" : "";
  function pathHtml(t, cur) {
    const st = pathSteps(t), [done] = pathCount(t), next = st.find(s => !pathDone(t.id, s.k)), tot = st.reduce((a, s) => a + s.min, 0);
    return `<div class="path${st.length > 5 ? " p6" : ""}" id="path" data-id="${t.id}" data-cur="${cur || ""}">
      <div class="path-h"><b>${I.route} Il tuo percorso</b><span>${done === st.length ? "Completato" : `${done} di ${st.length} fatti, circa ${tot} minuti in tutto`}</span></div>
      <ol class="path-s">${st.map((s, i) => { const ok = pathDone(t.id, s.k); return `<li class="${ok ? "ok" : ""}${next === s ? " nx" : ""}${cur === s.k ? " cur" : ""}">
        <button class="pck" type="button" data-k="${s.k}" aria-pressed="${ok}" aria-label="${ok ? "" : i + 1 + ", "}${ok ? "Fatto" : "da fare"}: ${esc(s.h)}">${ok ? I.check : i + 1}</button>
        <a href="${s.href}"><b class="lg">${esc(s.h)}</b><b class="sh">${s.s}</b><small>${s.min} min</small></a></li>`; }).join("")}</ol>
    </div>`;
  }
  function refreshPath(id) {
    const el = $("#path"); if (!el || el.dataset.id !== id) return;
    const sc = $(".path-s", el).scrollLeft;
    el.outerHTML = pathHtml(byId[id], el.dataset.cur); bindPath();
    $(".path-s").scrollLeft = sc;
  }
  function bindPath() {
    const el = $("#path"); if (!el) return;
    $$(".pck", el).forEach(b => b.onclick = () => { vib(10); sfx("tap"); markStep(el.dataset.id, b.dataset.k, !pathDone(el.dataset.id, b.dataset.k)); });
    const c = $(".nx", el) || $(".cur", el), ol = $(".path-s", el);
    if (c && ol.scrollWidth > ol.clientWidth) ol.scrollLeft = Math.max(0, c.offsetLeft - 16);
  }
  function pathChip(t) {
    const [d, n] = pathCount(t);
    return d ? `<span class="chip pc${d === n ? " full" : ""}">${d === n ? "Percorso ✓" : `Percorso ${d}/${n}`}</span>` : "";
  }

  /* ---------- Accessibilità: banner in home ---------- */
  function a11yHtml(lastT) {
    const lz = lastT && LX[lastT.id] ? lastT.id : "sistema-scheletrico";
    return `<section class="wrap section"><div class="a11y rv">
      <div class="a11y-h"><span class="a11y-ic">${I.access}</span><div><h2>Leggi meglio, ascolta, studia a modo tuo</h2><p class="a11y-s">Accessibilità per DSA e per tutti</p></div></div>
      <div class="a11y-g">
        <label class="a11y-t"><input type="checkbox" data-o="big"><span class="at-ic">A+</span><span class="at-tx"><b>Testo più grande</b><small>Ingrandisce tutto il sito</small></span><i class="at-sw"></i></label>
        <label class="a11y-t"><input type="checkbox" data-o="dsa"><span class="at-ic dsa-a">Aa</span><span class="at-tx"><b>Alta leggibilità</b><small>Carattere per DSA, più spazio, niente corsivo</small></span><i class="at-sw"></i></label>
        <a class="a11y-t" href="#/argomento/${lz}/lezione"><span class="at-ic">${I.ear}</span><span class="at-tx"><b>Ascolta le lezioni</b><small>Tocca «Ascolta» sulle slide: il sito le legge ad alta voce</small></span><em>Prova</em></a>
        <div class="a11y-t"><span class="at-ic">${I.print}</span><span class="at-tx"><b>Sintesi da stampare</b><small>Ogni lezione in PDF, da evidenziare e annotare</small></span></div>
        <div class="a11y-t"><span class="at-ic">${I.phone}</span><span class="at-tx"><b>Anche senza rete</b><small>Installa il sito sul telefono e studia sul bus</small></span></div>
      </div>
      <p class="note" style="margin:12px 0 0">Le impostazioni restano salvate su questo dispositivo. Le ritrovi sempre nel pulsante ${I.access.replace("<svg", '<svg style="width:16px;height:16px;vertical-align:-3px;stroke:currentColor;display:inline-block"')} <b>Aa</b> in alto.</p>
    </div></section>`;
  }

  /* ---------- Come studiare l'argomento ---------- */
  function tipsHtml(t) {
    const c = (window.CONSIGLI || {})[t.id]; if (!c) return "";
    return `<details class="tips rv"><summary>${I.brain}<span><b>Come studiarlo</b><small>${c.length} consigli per questo argomento</small></span></summary>
      <ol>${c.map(([h, p]) => `<li><b>${esc(h)}</b><span>${esc(p)}</span></li>`).join("")}</ol>
      <p class="tips-n">Il metodo: segui il percorso qui sopra, un passo alla volta, e torna sulle domande aperte qualche giorno dopo.</p></details>`;
  }

  /* ---------- App installabile e offline ---------- */
  let installEv = null;
  const standalone = () => !!((window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone);
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  function installCard() {
    if (standalone()) return "";
    return `<div class="card inst rv" id="instCard"${installEv || isIOS ? "" : " hidden"}><h3>${I.phone} Studia anche senza rete</h3>
      <p>Installa il sito sul telefono: lezioni, schemi e giochi si aprono anche sul bus o in palestra, senza connessione.</p>
      ${isIOS ? `<p class="note" style="margin:0">Su iPhone e iPad: tocca <b>Condividi</b>, poi <b>Aggiungi alla schermata Home</b>.</p>` : `<button class="btn white full" id="instBtn" type="button">Installa l'app</button>`}</div>`;
  }
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEv = e; const c = $("#instCard"); if (c) c.hidden = false; });
  window.addEventListener("appinstalled", () => { installEv = null; const c = $("#instCard"); if (c) c.remove(); });
  document.addEventListener("click", e => {
    if (!e.target.closest || !e.target.closest("#instBtn") || !installEv) return;
    installEv.prompt(); installEv.userChoice.finally(() => { installEv = null; const c = $("#instCard"); if (c) c.hidden = true; });
  });
  window.addEventListener("offline", () => toast("⚡", "Sei offline", "Lezioni, schemi e giochi funzionano; video e PDF tornano con la rete."));
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    /* quando arriva una versione nuova del sito, ricarica una volta sola per mostrarla */
    const had = !!navigator.serviceWorker.controller; let done = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (had && !done) { done = true; location.reload(); } });
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(r => r.update()).catch(() => { /* niente offline */ }));
  }

  /* ---------- Domande aperte ---------- */
  function tabDomande(body, t) {
    const Q = D[t.id];
    mem._ans = mem._ans || {}; const A = mem._ans[t.id] = mem._ans[t.id] || {};
    body.innerHTML = `
      <div class="dom-intro rv"><p class="kicker">Domande aperte</p><h2>Scrivi, poi confronta:</h2>
        <p class="muted">Rispondi con parole tue, come in una verifica o all'interrogazione. Poi apri la risposta modello e spunta i punti chiave che hai toccato. Quello che scrivi resta solo su questo dispositivo.</p></div>
      <div class="dom-list">${Q.map(([q, r, pts], i) => `<article class="card dom rv" data-i="${i}" style="--i:${i % 2}">
        <span class="dom-n">${i + 1}</span><h3>${esc(q)}</h3>
        <textarea rows="5" placeholder="Scrivi qui la tua risposta…" aria-label="La tua risposta alla domanda ${i + 1}">${esc((A[i] && A[i].t) || "")}</textarea>
        <div class="dom-act"><button class="btn small dom-go" type="button">${I.check} Confronta</button><span class="dom-sc" aria-live="polite"></span></div>
        <div class="dom-m" hidden><b class="dom-l">Risposta modello</b><p>${esc(r)}</p><b class="dom-l">Quali punti chiave hai toccato?</b>
          <div class="dom-pts">${pts.map((p, k) => `<label><input type="checkbox" data-k="${k}"><span>${esc(p)}</span></label>`).join("")}</div></div>
      </article>`).join("")}</div>
      <div class="cta-row" style="justify-content:center;margin-top:20px"><a class="btn ghost" href="#/interrogazione/${t.id}">${I.mic} Prova a voce</a><a class="btn ghost" href="#/stampa/${t.id}">${I.print} Sintesi da stampare</a><a class="btn grad" href="#/argomento/${t.id}/gioca">${I.game} Vai ai giochi</a></div>`;
    $$(".dom", body).forEach(card => {
      const i = Number(card.dataset.i), pts = Q[i][2], ta = $("textarea", card), m = $(".dom-m", card), sc = $(".dom-sc", card);
      const st = () => (A[i] = A[i] || { t: "", p: [] });
      const score = () => {
        const n = (st().p || []).length, pct = n / pts.length;
        sc.textContent = `${n}/${pts.length} punti chiave · ${pct >= .75 ? "risposta completa!" : pct >= .5 ? "quasi: aggiungi i punti mancanti" : "rileggi la lezione e riprova"}`;
        sc.className = "dom-sc " + (pct >= .75 ? "ok" : pct >= .5 ? "mid" : "no");
      };
      const open = () => {
        m.hidden = false; st().shown = true;
        $$("input", m).forEach(x => { x.checked = (st().p || []).includes(Number(x.dataset.k)); });
        score(); save(); markStep(t.id, "domanda");
      };
      ta.addEventListener("input", () => { st().t = ta.value; save(); });
      $(".dom-go", card).onclick = () => {
        if (ta.value.trim().length < 15 && m.hidden) { sc.textContent = "Scrivi almeno qualche riga prima di confrontare."; sc.className = "dom-sc no"; ta.focus(); return; }
        vib(10); sfx("flip"); open(); m.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
      };
      $$("input", m).forEach(x => x.addEventListener("change", () => {
        st().p = $$("input", m).filter(y => y.checked).map(y => Number(y.dataset.k)); save(); score(); sfx(x.checked ? "ok" : "tap");
      }));
      if (A[i] && A[i].shown) open();
    });
  }

  /* ---------- Ascolta la slide (sintesi vocale del browser) ---------- */
  function slideParts(el) {
    const c = el.cloneNode(true);
    $$(".sf, .im, svg, .ln", c).forEach(x => x.remove());
    $$("h2, h3, p, li, th, td, figcaption, .sh, .sc span, .sbig, .send li", c).forEach(x => x.append("\n"));
    return c.textContent.replace(/→/g, ", ").replace(/·/g, ",").replace(/≈/g, "circa ").replace(/×/g, " per ").replace(/–/g, " - ")
      .split(/\n+/).map(x => x.replace(/\s+/g, " ").trim()).filter(x => x && x !== ",");
  }
  function bindTts(deck, t) {
    const btn = $("#dkTts", deck); if (!btn) return;
    if (!("speechSynthesis" in window) || !window.SpeechSynthesisUtterance) { btn.hidden = true; return; }
    const synth = window.speechSynthesis, slides = $$(".slide", deck), n = slides.length;
    let on = false, tok = 0;
    const voice = () => { const vs = (synth.getVoices() || []).filter(v => /^it/i.test(v.lang)); return vs.find(v => v.localService) || vs[0]; }; /* prima le voci installate sul dispositivo: il testo non esce dal telefono */
    const set = v => { on = v; btn.setAttribute("aria-pressed", String(v)); btn.classList.toggle("on", v); btn.innerHTML = v ? `${I.stop}<span>Stop</span>` : `${I.ear}<span>Ascolta</span>`; slides.forEach(s => s.classList.remove("speaking")); };
    const stop = () => { tok++; try { synth.cancel(); } catch (e) { /* niente */ } set(false); };
    const speak = k => {
      const my = ++tok; try { synth.cancel(); } catch (e) { /* niente */ }
      slides.forEach((s, j) => s.classList.toggle("speaking", j === k && deck.classList.contains("read")));
      const D = L[t.id], parts = D.v === 2 ? [sTit(D, D.slides[k])].concat(k ? LEZ.piatto(D.slides[k]) : [D.sottotitolo]).map(x => x.replace(/→/g, ", ").replace(/≈/g, "circa ").replace(/×/g, " per ").replace(/–/g, " - ")) : slideParts(slides[k]); let i = 0;
      const next = () => {
        if (!on || my !== tok) return;
        if (i >= parts.length) {
          if (k >= n - 1) { stop(); return; }
          if (deck.classList.contains("read")) { slides[k + 1].scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); speak(k + 1); }
          else deck._go(k + 1);
          return;
        }
        const u = new SpeechSynthesisUtterance(parts[i++]);
        u.lang = "it-IT"; u.rate = .96; const v = voice(); if (v) u.voice = v;
        u.onend = () => setTimeout(next, 120);
        u.onerror = e => { if (e.error !== "interrupted" && e.error !== "canceled") setTimeout(next, 120); };
        synth.speak(u);
      };
      next();
    };
    deck._onGo = k => { if (on && !deck.classList.contains("read")) speak(k); };
    btn.addEventListener("click", () => {
      if (on) return stop();
      set(true); vib(10);
      let k = deck._cur();
      if (deck.classList.contains("read")) { k = slides.findIndex(s => s.getBoundingClientRect().bottom > 140); if (k < 0) k = 0; }
      speak(k);
    });
    stopOnLeave(stop);
    window.addEventListener("pagehide", stop);
  }

  /* ---------- Sintesi stampabile ---------- */
  function slidePrint(s) {
    const ILL = window.ILL || {};
    const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
    const ol = a => `<ol>${a.map(x => `<li>${x}</li>`).join("")}</ol>`;
    let b = "";
    switch (s.t) {
      case "cards": b = (s.lead ? `<p>${esc(s.lead)}</p>` : "") + ul(s.cards.map(c => `<b>${esc(c.h)}${c.n && !/^\d+$/.test(c.n) ? ` (${esc(c.n)})` : ""}:</b> ${esc(c.p)}`)); break;
      case "steps": b = ol(s.steps.map(c => `<b>${esc(c.h)}:</b> ${esc(c.p)}`)); break;
      case "list": b = ol(s.items.map(([a, c]) => `<b>${esc(a)}:</b> ${esc(c)}`)); break;
      case "points": b = (s.lead ? `<p>${esc(s.lead)}</p>` : "") + ul(s.items.map(x => Array.isArray(x) ? `<b>${esc(x[0])}</b> ${esc(x[1])}` : esc(x))); break;
      case "split": b = (s.lead ? `<p>${esc(s.lead)}</p>` : "") + `<div class="sh-2">${[s.left, s.right].map(c => `<div><b>${esc(c.h)}</b>${ul(c.items.map(esc))}</div>`).join("")}</div>`; break;
      case "key": b = `<p>${esc(s.lead)}</p>` + ul(s.defs.map(([a, c]) => `<b>${esc(a)}</b> = ${esc(c)}`)); break;
      case "stats": b = ul(s.stats.map(c => `<b>${esc(c.big)}</b>${c.h ? ` ${esc(c.h)}` : ""}: ${esc(c.p)}`)); break;
      case "formula": b = `<p class="sh-f">${rich(s.big)}</p><p>${esc(s.caption)}</p>` + ul(s.cols.map(c => `<b>${esc(c.h)}:</b> ${esc(c.p)}`)); break;
      case "stack": b = ul(s.rows.map(r => `<b>${esc(r.h)}:</b> ${esc(r.v)} · ${esc(r.p)}`)); break;
      case "table": b = `<table><thead><tr>${s.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${s.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`; break;
      case "end": return `<section class="sh-box sh-end"><h2>${esc(s.title)}</h2>${ol(s.items.map(esc))}</section>`;
      default: return "";
    }
    const fig = s.fig && s.fig.svg && ILL[s.fig.svg] ? `<figure class="sh-fig">${ILL[s.fig.svg]}${s.fig.cap ? `<figcaption>${esc(s.fig.cap)}</figcaption>` : ""}</figure>` : "";
    return `<section class="sh-s${fig ? " has-fig" : ""}"><p class="sh-k">${esc(s.kicker || "")}</p><h2>${rich(s.title)}</h2>${fig}${b}${s.note ? `<p class="sh-note">${esc(s.note)}</p>` : ""}</section>`;
  }
  function pageStampa(id) {
    const t = byId[id];
    if (!t || !LX[t.id]) return pageHome();
    setK(topicClass(t));
    if (!L[t.id] || !window.LEZ) { app.innerHTML = `<p class="dia-wait" role="status">Preparo le pagine…</p>`; apriLez(id).then(() => { if ($(".dia-wait", app)) pageStampa(id); }).catch(() => { app.innerHTML = `<p class="dia-wait">Non riesco a caricare la lezione. Controlla la connessione e riprova.</p>`; }); return; }
    const Z = L[t.id], fonti = Z.slides.find(s => s.t === "fonti"), Q = D[t.id] || [];
    const d = new Date().toLocaleDateString("it-IT");
    app.innerHTML = `
      <section class="wrap pr-bar noprint">
        <a class="crumb" href="#/argomento/${t.id}">${I.back}Torna alla lezione</a>
        <div class="pr-row"><button class="btn grad" id="prBtn" type="button">${I.print} Stampa o salva in PDF</button>
        <p class="note">Nella finestra di stampa scegli <b>Salva come PDF</b> per tenerla sul telefono o sul computer.</p></div>
      </section>
      <article class="sheet">
        <header class="sh-h"><p>Scienze motorie e sportive · ${esc(classLabel(t.classi))} · Prof. Andrea Bertelli · Liceo Galilei Verona</p>
          <h1>${esc(t.titolo)}</h1><p class="sh-sub">${esc(Z.titolo)}${Z.v === 2 ? "." : ":"} ${esc(Z.sottotitolo)}</p></header>
        ${(t.obiettivi || []).length ? `<section class="sh-box"><h2>Che cosa devi sapere</h2><ol>${t.obiettivi.map(o => `<li>${esc(o)}</li>`).join("")}</ol></section>` : ""}
        ${Z.v === 2 ? LEZ.stampa(Z) : Z.slides.map(slidePrint).join("")}
        ${(t.sintesi || []).length ? `<section class="sh-s"><h2>Parole chiave</h2><dl class="sh-dl">${t.sintesi.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl></section>` : ""}
        ${Q.length ? `<section class="sh-s sh-q"><h2>Domande per il ripasso</h2>${Q.map(([q, r], i) => `<div class="sh-qa"><p><b>${i + 1}. ${esc(q)}</b></p><p>${esc(r)}</p></div>`).join("")}</section>` : ""}
        ${fonti ? `<section class="sh-s sh-fonti"><h2>Fonti</h2><ul>${(fonti.l || fonti.items).map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>` : ""}
        <footer class="sh-foot">Studiare Scienze Motorie e Sportive · sintesi stampata il ${d}</footer>
      </article>`;
    $("#prBtn").onclick = () => window.print();
  }

  /* ---------- Verso l'orale (classe quinta) ---------- */
  function pageOrale(n) {
    const O = window.ORALE; if (!O) return pageHome();
    const op = Math.min(Math.max(Number(n) || 1, 1), O.percorsi.length) - 1;
    setK(5);
    app.innerHTML = `
      <section class="band"><div class="wrap">
        <span class="ghost" aria-hidden="true">5</span>
        <a class="crumb" href="#/classe/5">${I.back}Quinte</a>
        <p class="kicker">Esame di Stato</p><h1>Verso l'orale<em>sei percorsi tra corpo, sport e mondo</em></h1>
        <p class="lead" style="max-width:62ch">${esc(O.intro)}</p>
      </div></section>
      <section class="wrap section" style="padding-top:10px">
        <h2 class="vh">I percorsi</h2><div class="orl-list">${O.percorsi.map((p, i) => `<details class="card orl rv" style="--i:${i % 2}" id="perc-${i + 1}"${i === op ? " open" : ""}>
          <summary><span class="orl-n">${i + 1}</span><span><b>${esc(p.titolo)}</b><small>${p.collegamenti.map(c => esc(c[0])).join(" · ")}</small></span></summary>
          <p class="orl-idea">${esc(p.idea)}</p>
          <div class="orl-g">
            <div><h3>Parti da qui</h3><div class="chips">${p.argomenti.filter(id => byId[id]).map(id => `<a class="chip" href="#/argomento/${id}">${esc(byId[id].titolo)}</a>`).join("")}</div>
              <h3>Domande guida</h3><ol>${p.domande.map(d => `<li>${esc(d)}</li>`).join("")}</ol>
              <h3>Spunti ed esempi</h3><ul>${p.spunti.map(d => `<li>${esc(d)}</li>`).join("")}</ul></div>
            <div><h3>Collegamenti</h3><dl class="orl-dl">${p.collegamenti.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl></div>
          </div>
        </details>`).join("")}</div>
      </section>
      <section class="wrap section">
        <div class="section-head rv"><h2>Come costruire un <span class="gt">collegamento</span>:</h2></div>
        <ol class="orl-met">${O.metodo.map(([a, b], i) => `<li class="card rv" style="--i:${i}"><span>${i + 1}</span><b>${esc(a)}</b><p>${esc(b)}</p></li>`).join("")}</ol>
      </section>
      <section class="wrap section">
        <div class="card orl-pcto rv"><p class="kicker">FSL · Formazione scuola-lavoro</p><h3>La relazione sul percorso:</h3><p class="muted">${esc(O.pcto.intro)}</p>
          <ol class="goals">${O.pcto.parti.map(([a, b]) => `<li><b>${esc(a)}.</b> ${esc(b)}</li>`).join("")}</ol>
          <p class="note">${esc(O.pcto.consiglio)}</p></div>
      </section>`;
    if (n) setTimeout(() => { const d = $("#perc-" + (op + 1)); if (d) d.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }, 120);
  }

  /* ---------- Privacy e cookie ---------- */
  function pagePrivacy() {
    setK(0);
    app.innerHTML = `
      <section class="band"><div class="wrap">
        <a class="crumb" href="#/">${I.back}Home</a>
        <p class="kicker">Informativa</p><h1>Privacy e cookie<em>che cosa fa, e che cosa non fa, questo sito</em></h1>
      </div></section>
      <section class="wrap section prv">
        <div class="card prv-sum rv"><h2>In breve:</h2><ul>
          <li><b>Nessun cookie.</b> Il sito non usa cookie, né tecnici né di profilazione.</li>
          <li><b>Nessun tracciamento.</b> Niente statistiche, Google Analytics, pixel, pubblicità o profilazione.</li>
          <li><b>Nessuna registrazione.</b> Non chiediamo nome, email, classe o altri dati personali.</li>
          <li><b>I tuoi progressi restano sul tuo dispositivo</b> e non vengono inviati a nessuno, nemmeno al prof.</li>
        </ul></div>

        <div class="card rv"><h3>Che cosa resta sul tuo dispositivo</h3>
          <p>Per farti ritrovare i progressi, il sito usa la memoria locale del browser (<i>localStorage</i>) e, se lo installi, la memoria dell'app per funzionare offline (<i>service worker</i>). Vi salva:</p>
          <ul><li>stelle, livello, giochi completati, percorso degli argomenti;</li><li>preferenze: classe, testo grande, alta leggibilità, suoni;</li><li>le risposte che scrivi alle domande aperte e nei mini manuali;</li><li>i capitoli e gli obiettivi che segni come saputi o da rivedere;</li><li>le domande da rivedere nel Ripasso mirato e le date delle verifiche che inserisci;</li><li>il numero e il risultato delle interrogazioni simulate (la voce non viene registrata né inviata);</li><li>i profili del Laboratorio fitness;</li><li>i risultati dei test, i dati delle esercitazioni e le tappe degli sport che segni;</li><li>gli schemi della lavagna tattica e i tornei che crei. Se copi il link, lo schema o il torneo sono scritti dentro l'indirizzo: li legge chi lo riceve, il sito non li conserva;</li><li>le riflessioni e l'autovalutazione che scrivi nelle unità di apprendimento;</li><li>una copia delle pagine del sito, per aprirle senza rete.</li></ul>
          <p>Questi dati non lasciano il dispositivo e il gestore del sito non può vederli. Sono strumenti tecnici necessari alle funzioni che usi tu: per questo, come prevedono l'art. 122 del Codice privacy e le Linee guida del Garante sui cookie (10 giugno 2021), non serve un banner di consenso.</p>
          <button class="btn ghost" id="wipe" type="button">Cancella tutti i dati di questo sito dal dispositivo</button>
          <p class="tnote" id="wipeMsg" aria-live="polite"></p>
        </div>

        <div class="card rv"><h3>Il server che ospita il sito</h3>
          <p>Il sito è ospitato da Vercel Inc. Come ogni server web, per consegnare le pagine e per motivi di sicurezza riceve dati tecnici della richiesta, come l'indirizzo IP e il tipo di browser, che conserva nei propri registri per un periodo limitato. Il gestore del sito non usa questi dati e non ha attivato strumenti di statistica.</p>
        </div>

        <div class="card rv"><h3>Contenuti esterni: solo quando li apri tu</h3>
          <p>Alcuni materiali arrivano da altri servizi. Nessuno si carica da solo: partono solo quando tocchi il pulsante per aprirli.</p>
          <ul><li><b>Video delle lezioni</b>: YouTube in modalità privacy avanzata (youtube-nocookie.com). Il film nella pagina iniziale invece è un file del sito.</li><li><b>Dispense e moduli</b>: Google Drive e Google Moduli.</li><li><b>Giochi esterni</b>: LearningApps.</li><li><b>Modelli 3D</b>: Sketchfab, con l'opzione «do not track».</li><li><b>Laboratori di approfondimento del prof.</b> («Metabolismo 3D», «Cellule in equilibrio»): siti separati, ospitati da Vercel, che si aprono in una nuova scheda.</li><li><b>Link</b> ad altri siti, anche tramite bit.ly.</li></ul>
          <p>Quando apri uno di questi contenuti, il servizio riceve il tuo indirizzo IP e può usare cookie propri, secondo la sua informativa privacy.</p>
        </div>

        <div class="card rv"><h3>Altre informazioni</h3>
          <ul><li><b>Caratteri tipografici</b>: sono ospitati sul sito, senza richieste a Google Fonts.</li>
          <li><b>Ascolta la slide</b>: usa le voci del tuo browser e preferisce quelle installate sul dispositivo. Se il dispositivo offre solo voci online, il testo letto può essere elaborato dal fornitore del browser.</li>
          <li><b>Studenti minorenni</b>: il sito non raccoglie dati personali, quindi non chiede alcun consenso ai genitori.</li></ul>
          <p>Per domande: prof. Andrea Bertelli, Liceo Statale «Galileo Galilei» di Verona, attraverso i canali istituzionali della scuola.</p>
          <p class="tnote">Ultimo aggiornamento: 24 dicembre 2026.</p>
        </div>
      </section>`;
    $("#wipe").onclick = async () => {
      if (!window.confirm("Cancellare progressi, risposte, profili fitness e preferenze salvati da questo sito su questo dispositivo?")) return;
      try { localStorage.clear(); } catch (e) { /* niente */ }
      try { if (window.caches) for (const k of await caches.keys()) await caches.delete(k); } catch (e) { /* niente */ }
      try { if (navigator.serviceWorker) for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); } catch (e) { /* niente */ }
      $("#wipeMsg").textContent = "Fatto: i dati del sito sono stati cancellati. La pagina si ricarica.";
      setTimeout(() => location.replace(location.pathname + "#/"), 1500);
    };
  }

  /* ================= Metodo di studio ================= */
  function pageMetodo(t, sub) {
    setK(0);
    app.innerHTML = `
      <section class="band"><div class="wrap">
        <span class="ghost" aria-hidden="true">?!</span>
        <a class="crumb" href="#/classi">${I.back}Classi</a>
        <p class="kicker">Per tutte le classi</p><h1>${esc(t.titolo)}<em>${esc(t.sottotitolo)}</em></h1>
      </div></section>
      <section class="wrap section" style="padding-top:6px">
        <div class="hl-grid">${evidenzaCards()}</div>
      </section>
      <section class="wrap section">
        <div class="card rv"><h3>Con questi due percorsi imparerai a:</h3><ol class="goals">${t.obiettivi.map(o => `<li>${esc(o)}</li>`).join("")}</ol></div>
      </section>
      ${MN[t.id] ? `<section class="wrap section"><div class="section-head"><h2>Mini manuale: come studiare</h2></div><div id="mnBody" class="tbody tbody-manuale"></div></section>` : ""}`;
    if (MN[t.id]) tabManuale($("#mnBody"), t, sub);
  }

  /* ================= Schemi riassuntivi ================= */
  const PAL = ["var(--o)", "var(--m)", "var(--p)", "var(--b)", "var(--cy)", "var(--ok)", "var(--gold)", "var(--o)"], PALT = [1, 0, 0, 1, 1, 1, 1, 1].map(x => x ? "#0C1130" : "#fff"); /* testo leggibile sopra ogni colore */
  function schemaHtml(sc, n) {
    const head = `<div class="sc-head"><span class="sc-n">${n}</span><h3>${esc(sc.titolo)}:</h3></div>`;
    if (sc.tipo === "hub") {
      return `${head}<div class="hub"><div class="hub-c"><span>${esc(sc.centro)}</span></div>
        <div class="hub-v">${sc.voci.map(([a, b], i) => `<div class="hub-i" style="--c:${PAL[i % PAL.length]};--i:${i}"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("")}</div></div>`;
    }
    if (sc.tipo === "flow") {
      return `${head}<ol class="flow">${sc.voci.map(([a, b], i) => `<li style="--c:${PAL[i % PAL.length]};--i:${i}"><span class="fn">${i + 1}</span><div><b>${esc(a)}</b><span>${esc(b)}</span></div></li>`).join("")}</ol>`;
    }
    if (sc.tipo === "cycle") {
      const N = sc.voci.length, R = 118, cx = 160, cy = 160;
      const pts = sc.voci.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / N; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
      const arcs = pts.map((p, i) => {
        const a1 = -Math.PI / 2 + i * 2 * Math.PI / N + .32, a2 = -Math.PI / 2 + (i + 1) * 2 * Math.PI / N - .32;
        const x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1), x2 = cx + R * Math.cos(a2), y2 = cy + R * Math.sin(a2);
        return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} A${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" marker-end="url(#ah)"/>`;
      }).join("");
      return `${head}<div class="cyc"><svg viewBox="0 0 320 320" class="cyc-svg" aria-hidden="true">
          <defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="rgba(255,255,255,.7)"/></marker></defs>
          <g class="cyc-arcs" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="3" stroke-linecap="round">${arcs}</g>
          ${pts.map(([x, y], i) => `<g class="cyc-node" style="--i:${i}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="24" style="fill:${PAL[i % PAL.length]}"/><text x="${x.toFixed(1)}" y="${(y + 7).toFixed(1)}" text-anchor="middle">${i + 1}</text></g>`).join("")}
          <circle cx="${cx}" cy="${cy}" r="58" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.15)"/>
          <text x="${cx}" y="${cy + 6}" text-anchor="middle" class="cyc-mid">↻</text>
        </svg>
        <ol class="flow mini">${sc.voci.map(([a, b], i) => `<li style="--c:${PAL[i % PAL.length]};--i:${i}"><span class="fn">${i + 1}</span><div><b>${esc(a)}</b><span>${esc(b)}</span></div></li>`).join("")}</ol></div>`;
    }
    if (sc.tipo === "compare") {
      return `${head}<div class="cmp" style="--n:${sc.colonne.length}">${sc.colonne.map((c, i) => `<div class="cmp-c" style="--c:${PAL[(i * 2) % PAL.length]};--ct:${PALT[(i * 2) % PAL.length]};--i:${i}"><header><b>${esc(c.nome)}</b>${c.sotto ? `<small>${esc(c.sotto)}</small>` : ""}</header><ul>${c.voci.map(v => `<li>${esc(v)}</li>`).join("")}</ul></div>`).join("")}</div>`;
    }
    if (sc.tipo === "bars") {
      return `${head}<div class="bars">${sc.voci.map(([a, v, lab, d], i) => `<div class="bar-r" style="--c:${PAL[i % PAL.length]};--i:${i}"><div class="bar-l"><b>${esc(a)}</b><span>${esc(lab)}</span></div><div class="bar-t"><i style="--w:${v}%"></i></div>${d ? `<p>${esc(d)}</p>` : ""}</div>`).join("")}</div>`;
    }
    return "";
  }
  function tabSchemi(body, t) {
    const list = S[t.id] || [];
    markStep(t.id, "schema");
    body.innerHTML = `<p class="note" style="margin:8px 0 16px">${list.length} schemi per ripassare l'argomento a colpo d'occhio. Prova a spiegarli ad alta voce, poi mettiti alla prova.</p>
      <div class="schemi">${list.map((sc, i) => `<div class="card schema sc-${sc.tipo} rv" style="--i:${i % 2}">${schemaHtml(sc, i + 1)}</div>`).join("")}</div>
      ${G[t.id] ? `<div class="cta-row" style="justify-content:center"><a class="btn grad" href="#/argomento/${t.id}/gioca">${I.game} Mettiti alla prova</a></div>` : ""}`;
  }

  /* ---------- Metti in ordine ---------- */
  function gameOrder(body, t) {
    const rounds = shuffle(G[t.id].ordina).slice(0, 2);
    let r = 0, okTot = 0, allTot = 0;
    function draw() {
      if (r >= rounds.length) return showResult(body, t, "ordina", Math.round(okTot / allTot * 100), `${okTot} posizioni giuste su ${allTot}.`, gameOrder);
      const [title, steps] = rounds[r];
      let pool = shuffle(steps.map((s, i) => ({ s, i })));
      while (steps.length > 2 && pool.every((p, k) => p.i === k)) pool = shuffle(pool);
      const chosen = [];
      body.innerHTML = `<div class="stage">${stageTop(t, `<span class="pill k">${r + 1}/${rounds.length}</span>`)}
        <div class="qcard" id="qc"><span class="qn">Metti in ordine</span><h2>${esc(title)}</h2>
          <ol class="slots" id="slots">${steps.map((_, i) => `<li data-i="${i}"><span class="fn">${i + 1}</span><span class="sl"></span></li>`).join("")}</ol>
          <p class="note" style="margin:6px 0 10px">Tocca le voci nell'ordine giusto. Tocca una voce già messa per toglierla.</p>
          <div class="pool" id="pool">${pool.map((p, k) => `<button class="tile" data-i="${p.i}" style="--i:${k}">${esc(p.s)}</button>`).join("")}</div>
          <div class="feedback" id="fb"></div>
          <div class="next-row"><button class="btn" id="check" disabled>Verifica</button></div>
        </div></div>`;
      const slots = $$("#slots li", body), check = $("#check", body), card = $("#qc", body);
      const paint = () => {
        slots.forEach((li, k) => { const c = chosen[k]; li.classList.toggle("full", c != null); $(".sl", li).textContent = c != null ? steps[c] : ""; });
        $$("#pool .tile", body).forEach(b => { b.disabled = chosen.includes(Number(b.dataset.i)); });
        check.disabled = chosen.length < steps.length;
      };
      $$("#pool .tile", body).forEach(b => b.addEventListener("click", () => { if (chosen.length < steps.length) { chosen.push(Number(b.dataset.i)); vib(8); sfx("tap"); paint(); } }));
      slots.forEach((li, k) => li.addEventListener("click", () => { if (li.classList.contains("locked") || chosen[k] == null) return; chosen.splice(k, 1); sfx("flip"); paint(); }));
      check.onclick = () => {
        let ok = 0;
        slots.forEach((li, k) => { const good = chosen[k] === k; if (good) ok++; li.classList.add("locked", good ? "right" : "wrong"); if (!good) li.insertAdjacentHTML("beforeend", `<small class="sol">→ ${esc(steps[k])}</small>`); });
        okTot += ok; allTot += steps.length;
        $$("#pool .tile", body).forEach(b => b.disabled = true);
        const fb = $("#fb", body), all = ok === steps.length;
        fb.className = "feedback show " + (all ? "ok" : "no");
        fb.innerHTML = `<b>${all ? "Sequenza perfetta!" : `${ok} su ${steps.length} al posto giusto`}</b>${all ? "Hai ricostruito tutto l'ordine." : "Guarda le correzioni in verde."}`;
        if (all) rightFx(card, "+" + ok); else wrongFx(card);
        check.parentElement.innerHTML = `<button class="btn" id="next">${r + 1 < rounds.length ? "Prossima sequenza" : "Vedi il risultato"} ${I.arr}</button>`;
        $("#next", body).onclick = () => { r++; draw(); window.scrollTo(0, 0); };
        scrollToEl($("#next", body));
      };
    }
    draw();
  }

  /* ---------- Dividi in gruppi ---------- */
  function gameGroups(body, t) {
    const [title, groups] = G[t.id].gruppi;
    const items = shuffle(groups.flatMap(([g, vs], gi) => vs.map(v => ({ v, gi }))));
    let i = 0, ok = 0;
    const res = [];
    function draw() {
      if (i >= items.length) return showResult(body, t, "gruppi", Math.round(ok / items.length * 100), `${ok} voci su ${items.length} nel gruppo giusto.`, gameGroups);
      const it = items[i];
      body.innerHTML = `<div class="stage">${stageTop(t, dotsHtml(items.length, i, res))}
        <div class="tbar prog"><i style="transform:scaleX(${i / items.length})"></i></div>
        <div class="qcard" id="qc"><span class="qn">Dividi in gruppi · ${i + 1} di ${items.length}</span><h2 style="font-size:1.15rem;color:var(--muted);margin:8px 0 14px">${esc(title)}</h2>
          <div class="gitem" id="gi">${esc(it.v)}</div>
          <div class="gbtns" style="--n:${groups.length}">${groups.map(([g], k) => `<button data-g="${k}" style="--c:${PAL[(k * 2) % PAL.length]};--i:${k}">${esc(g)}</button>`).join("")}</div>
          <div class="feedback" id="fb"></div>
          <div class="next-row"><button class="btn" id="next" hidden>${i + 1 < items.length ? "Avanti" : "Vedi il risultato"} ${I.arr}</button></div>
        </div></div>`;
      const card = $("#qc", body);
      $$(".gbtns button", body).forEach(b => b.addEventListener("click", () => {
        const k = Number(b.dataset.g), good = k === it.gi;
        $$(".gbtns button", body).forEach(x => { x.disabled = true; if (Number(x.dataset.g) === it.gi) x.classList.add("right"); });
        if (good) { ok++; rightFx(card); $("#gi", body).classList.add("ok"); } else { b.classList.add("wrong"); wrongFx(card); $("#gi", body).classList.add("no"); }
        res[i] = good;
        const fb = $("#fb", body); fb.className = "feedback show " + (good ? "ok" : "no");
        fb.innerHTML = `<b>${good ? "Giusto!" : "Non qui."}</b>«${esc(it.v)}» va in: ${esc(groups[it.gi][0])}.`;
        const n = $("#next", body); n.hidden = false; scrollToEl(n);
      }));
      $("#next", body).onclick = () => { i++; sfx("tap"); draw(); window.scrollTo(0, 0); };
    }
    draw();
  }

  /* ================= Sfida lampo ================= */
  function pageSfida(c) {
    c = Number(c);
    if (!C[c]) {
      setK(0);
      app.innerHTML = `
        <section class="band"><div class="wrap">
          <span class="ghost" aria-hidden="true">⚡</span>
          <p class="kicker">Gioco a tempo</p><h1>Sfida lampo<em>quanto sei veloce?</em></h1>
          <p>10 domande miste, 15 secondi per ognuna. Più rispondi in fretta, più punti fai. Le risposte giuste di fila fanno salire il moltiplicatore 🔥</p>
        </div></section>
        <section class="wrap section" style="padding-top:6px">
          <h2 class="rv" style="margin-bottom:16px">Scegli la classe:</h2>
          <div class="class-pick">${[1, 2, 3, 4, 5].map((k, i) => { const rec = getBest("_sfida", "c" + k); return `<button class="rv" data-c="${k}" style="${kVars(k)};--i:${i}">${k}<sup style="font-size:.4em">e</sup><small>${rec ? "Record " + rec : PLC[k]}</small></button>`; }).join("")}</div>
        </section>`;
      $$("[data-c]", app).forEach(b => b.onclick = () => { vib(10); sfx("tap"); location.hash = "#/sfida/" + b.dataset.c; });
      return;
    }
    setK(c);
    const pool = [];
    C[c].temi.forEach(id => (G[id] ? G[id].quiz : []).forEach(q => pool.push({ id, q })));
    const qs = shuffle(pool).slice(0, 10).map(({ id, q: [q, opts, ci, sp] }) => ({ id, q, sp, o: shuffle(opts.map((x, i) => ({ x, ok: i === ci }))) }));
    let i = 0, pts = 0, streak = 0, best = 0, right = 0, timer = null;
    const SEC = 15;
    app.innerHTML = `<section class="wrap" style="padding-top:14px"><div id="sf"></div></section>`;
    const box = $("#sf");
    function draw() {
      clearInterval(timer);
      if (i >= qs.length) {
        const nuovo = setBest("_sfida", "c" + c, pts);
        markActive();
        const pct = Math.round(right / qs.length * 100);
        box.innerHTML = `<div class="stage"><div class="qcard result">
          <p class="kicker" style="justify-content:center">Sfida lampo · ${PL[c]}</p>
          <div class="big" id="bigNum">0</div><p class="muted" style="margin:4px 0 0;font-weight:900">punti</p>
          <div class="stars">${[0, 1, 2].map(k => star(k < starsFor(pct))).join("")}</div>
          <p><b>${right} giuste su ${qs.length}</b> · serie migliore: ${best}</p>
          ${nuovo && pts > 0 ? '<span class="record">Nuovo record!</span>' : `<p class="muted">Il tuo record: ${getBest("_sfida", "c" + c)} punti</p>`}
          <div class="cta-row"><button class="btn grad" id="again">Gioca ancora</button><a class="btn ghost" href="#/classe/${c}">Torna agli argomenti</a></div>
        </div></div>`;
        countUp($("#bigNum"), pts, "", 1300);
        if (pct >= 70) { confetti(pct >= 90 ? 240 : 130); vib([30, 60, 30]); sfx("win"); }
        $("#again").onclick = () => pageSfida(c);
        window.scrollTo(0, 0);
        return;
      }
      const q = qs[i];
      let left = SEC, done = false;
      const mult = Math.min(1 + Math.floor(streak / 2) * 0.5, 3);
      box.innerHTML = `<div class="stage">
        <div class="stage-top"><a class="back" href="#/sfida">${I.back} Esci</a>${streak >= 2 ? `<span class="streak">🔥 ×${String(mult).replace(".", ",")}</span>` : ""}<span class="pill k"><span class="score" id="sc">${pts}</span> pt</span></div>
        <div class="tbar" id="tb"><i></i></div>
        <div class="qcard" id="qc"><span class="qn">${i + 1}/${qs.length} · ${esc(byId[q.id].titolo)}</span><h2>${esc(q.q)}</h2>
          <div class="opts">${q.o.map((o, k) => `<button class="opt" data-k="${k}" data-l="${"ABCD"[k]}" style="--i:${k}">${esc(o.x)}</button>`).join("")}</div>
          <div class="feedback" id="fb"></div>
          <div class="next-row"><button class="btn" id="next" hidden>${i + 1 < qs.length ? "Avanti" : "Vedi il risultato"} ${I.arr}</button></div>
        </div></div>`;
      const tb = $("#tb"), bar = $("#tb i"), card = $("#qc");
      function answer(k) {
        if (done) return; done = true; clearInterval(timer);
        const ok = k !== null && q.o[k].ok, btns = $$(".opt", box);
        btns.forEach((x, j) => { x.disabled = true; if (q.o[j].ok) x.classList.add("right"); else if (j !== k) x.classList.add("dim"); });
        let gain = 0;
        if (ok) {
          gain = Math.round((50 + left * 10) * mult); pts += gain; streak++; right++; best = Math.max(best, streak);
          rightFx(card, "+" + gain);
          const sc = $("#sc"); sc.textContent = pts; sc.classList.add("bump"); setTimeout(() => sc.classList.remove("bump"), 320);
        } else { if (k !== null) btns[k].classList.add("wrong"); streak = 0; wrongFx(card); }
        logAns(q.id, "q", q.q, ok);
        const fb = $("#fb"); fb.className = "feedback show " + (ok ? "ok" : "no");
        fb.innerHTML = `<b>${k === null ? "Tempo scaduto!" : ok ? `Giusto! +${gain} punti` : "Sbagliato."}</b>${esc(q.sp)}`;
        const n = $("#next"); n.hidden = false; scrollToEl(n);
      }
      $$(".opt", box).forEach(b => b.addEventListener("click", () => answer(Number(b.dataset.k))));
      $("#next").onclick = () => { i++; sfx("tap"); draw(); window.scrollTo(0, 0); };
      requestAnimationFrame(() => { bar.style.transform = `scaleX(${(left - 1) / SEC})`; });
      timer = setInterval(() => {
        left--; bar.style.transform = `scaleX(${Math.max(0, left - 1) / SEC})`;
        tb.classList.toggle("mid", left <= 9 && left > 4); tb.classList.toggle("low", left <= 4);
        if (left <= 3 && left > 0) { vib(15); sfx("tick"); }
        if (left <= 0) answer(null);
      }, 1000);
    }
    draw();
    stopOnLeave(() => clearInterval(timer));
  }

  /* ================= Trofei ================= */
  function pageTrofei() {
    setK(0);
    const s = totalStars(), l = levelOf(s), nx = LEVELS[l + 1], n = streakN();
    const pct = nx ? Math.round((s - LEVELS[l][0]) / (nx[0] - LEVELS[l][0]) * 100) : 100;
    app.innerHTML = `
      <section class="band"><div class="wrap">
        <span class="ghost" aria-hidden="true">★</span>
        <p class="kicker">I miei progressi</p><h1>Trofei<em>stelle, livelli e record</em></h1>
      </div></section>
      <section class="wrap section" style="padding-top:6px"><div class="two">
        <div class="col">
          <div class="card level-card rv">
            <div class="medal"><b>${l + 1}</b></div>
            <h2>${LEVELS[l][1]}</h2>
            <p class="muted" style="margin:6px 0 0;font-weight:700">★ <span id="stc">0</span> stelle su ${MAX_STARS}</p>
            <div class="xpbar"><i id="xp" style="width:0"></i></div>
            <p class="note" style="margin:0">${nx ? `Ancora ${nx[0] - s} stelle per diventare «${nx[1]}»` : "Hai raggiunto il livello massimo!"}</p>
            <div class="cta-row" style="justify-content:center"><span class="fire">🔥 ${n} ${n === 1 ? "giorno" : "giorni"} di fila</span></div>
          </div>
          <div class="card rv"><h3>Livelli:</h3><div class="ranks">${LEVELS.map(([min, name], k) => `<div class="rank${s >= min ? " got" : ""}${k === l ? " cur" : ""}"><i>${k + 1}</i><span>${name}</span><small>★ ${min}</small></div>`).join("")}</div></div>
        </div>
        <div class="col">
          <div class="card rv"><h3>Per classe:</h3><div class="cprog">${[1, 2, 3, 4, 5].map(c => {
            const ts = C[c].temi, st = ts.reduce((a, id) => a + (G[id] ? topicStars(id) : 0), 0), mx = ts.length * MAXT;
            return `<a href="#/classe/${c}" style="${kVars(c)}"><span class="ord">${c}</span><span><b>${PLC[c]}</b><span class="bar"><i style="width:${Math.round(st / mx * 100)}%"></i></span></span><small class="muted" style="font-weight:800">★ ${st}/${mx}</small></a>`;
          }).join("")}</div></div>
          <div class="card rv"><h3>Record Sfida lampo:</h3><div class="ranks">${[1, 2, 3, 4, 5].map(c => { const r = getBest("_sfida", "c" + c); return `<div class="rank${r ? " got" : ""}"><i>${c}</i><span>${PLC[c]}</span><small>${r ? r + " punti" : "—"}</small></div>`; }).join("")}</div>
            <a class="btn full" href="#/sfida" style="margin-top:14px">${I.bolt} Gioca la sfida</a></div>
          <div class="stiles one"><a class="stile st-ver rv" href="#/ripasso"><span class="stile-ic">${I.target}</span><span class="stile-tx"><b>Ripasso mirato</b><span>${errDue().length} da rivedere oggi · ${errAll().length} in memoria</span></span>${I.arr}</a></div>
          <div class="card rv"><h3>Azzera i progressi</h3><p class="muted" style="margin:0 0 14px">Stelle e record sono salvati solo su questo dispositivo. Azzerarli non si può annullare.</p><button class="btn ghost full" id="reset">Azzera tutto</button></div>
        </div>
      </div></section>`;
    countUp($("#stc"), s, "", 1200);
    requestAnimationFrame(() => requestAnimationFrame(() => { $("#xp").style.width = pct + "%"; }));
    let armed = false;
    $("#reset").onclick = e => {
      if (!armed) { armed = true; e.currentTarget.textContent = "Tocca di nuovo per confermare"; e.currentTarget.style.borderColor = "var(--no)"; setTimeout(() => { armed = false; const b = $("#reset"); if (b) { b.textContent = "Azzera tutto"; b.style.borderColor = ""; } }, 4000); return; }
      const pref = mem._pref; mem = { _pref: pref }; save(); updateLvl(); sfx("no"); pageTrofei(); reveal();
    };
  }

  /* ================= Approfondimenti: laboratori del prof. come riquadri ================= */
  const APF = window.APPROF || [];
  const APF_ART = {
    atp: `<svg viewBox="0 0 200 200" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"><path d="M100 22 158 55v66l-58 33-58-33V55z" stroke-width="7" opacity=".9"/><path d="M100 46 137 67v42l-37 21-37-21V67z" stroke-width="4" opacity=".45"/><path d="M108 58 78 100h22l-8 40 32-46h-22z" fill="#fff" stroke="none"/><circle cx="100" cy="22" r="9" fill="#fff" stroke="none"/><circle cx="158" cy="121" r="9" fill="#fff" stroke="none"/><circle cx="42" cy="121" r="9" fill="#fff" stroke="none"/><path d="M24 172c22-14 44 14 66 0s44 14 66 0 22-6 22-6" stroke-width="5" opacity=".55"/></svg>`,
    cellula: `<svg viewBox="0 0 200 200" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"><path d="M100 18c42 0 78 28 80 74s-30 88-78 90-84-34-84-82 40-82 82-82z" stroke-width="7" opacity=".9"/><circle cx="92" cy="98" r="34" stroke-width="5" opacity=".6"/><path d="M78 84c10 6 18 6 28 0M78 98c10 6 18 6 28 0M78 112c10 6 18 6 28 0M80 80v36M104 80v36" stroke-width="3.5"/><ellipse cx="146" cy="72" rx="13" ry="7" transform="rotate(35 146 72)" stroke-width="4" opacity=".7"/><ellipse cx="142" cy="140" rx="13" ry="7" transform="rotate(-30 142 140)" stroke-width="4" opacity=".7"/><circle cx="52" cy="58" r="5" fill="#fff" stroke="none" opacity=".8"/><circle cx="56" cy="146" r="6" fill="#fff" stroke="none" opacity=".8"/></svg>`
  };
  function apfTile(a, i) {
    return `<a class="apf apf-${esc(a.col || "a")} rv" style="--i:${i || 0}" href="${esc(a.url)}" target="_blank" rel="noopener" aria-label="${esc(a.titolo)}: ${esc(a.sotto)}. Si apre in una nuova scheda">
      <span class="apf-art" aria-hidden="true">${APF_ART[a.art] || ""}</span>
      <span class="apf-tx"><span class="apf-tag">${esc(a.tag)}</span><b>${esc(a.titolo)}</b><em>${esc(a.sotto)}</em>
        <span class="apf-p">${esc(a.testo)}</span>
        <span class="apf-ch">${(a.punti || []).map(p => `<i>${esc(p)}</i>`).join("")}</span>
        <span class="apf-go">${esc(a.cta || "Apri")} ${I.ext}</span></span></a>`;
  }
  function apfSection(t) {
    const l = APF.filter(a => (a.temi || []).includes(t.id));
    return l.length ? `<section class="apf-sec"><h3 class="lez-h rv">Approfondisci:</h3><div class="apf-grid${l.length === 1 ? " one" : ""}">${l.map(apfTile).join("")}</div></section>` : "";
  }

  /* ================= Ripasso mirato: gli errori tornano dopo 1, 3 e 7 giorni ================= */
  const ymd = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return ymd(d); };
  const dparse = s => { const [y, m, d] = String(s).split("-").map(Number); return new Date(y, m - 1, d); };
  const ddiff = (a, b) => Math.round((dparse(b) - dparse(a)) / 864e5);
  const dlabel = s => { const n = ddiff(today(), s); return n === 0 ? "Oggi" : n === 1 ? "Domani" : n === -1 ? "Ieri" : dparse(s).toLocaleDateString("it-IT", { weekday: "short", day: "numeric", month: "short" }); };
  const hashS = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); };
  const GAP = [1, 3, 7];
  const QIDX = {};
  T.forEach(t => {
    const g = G[t.id]; if (!g) return;
    (g.quiz || []).forEach(q => { QIDX[t.id + "|q|" + hashS(q[0])] = { tid: t.id, k: "q", d: q }; });
    (g.vf || []).forEach(q => { QIDX[t.id + "|v|" + hashS(q[0])] = { tid: t.id, k: "v", d: q }; });
  });
  /* registra una risposta: sbagliata → torna domani; giusta al momento del ripasso → intervallo più lungo */
  function logAns(tid, k, text, ok, review) {
    const key = tid + "|" + k + "|" + hashS(text);
    if (!QIDX[key]) return;
    mem._err = mem._err || {};
    const e = mem._err[key];
    if (!ok) { mem._err[key] = { b: 0, d: addDays(GAP[0]), n: (e ? e.n : 0) + 1 }; save(); return; }
    if (!e || (!review && e.d > today())) return;
    e.b++;
    if (e.b >= GAP.length) delete mem._err[key]; else e.d = addDays(GAP[e.b]);
    save();
  }
  const errAll = () => Object.keys(mem._err || {}).filter(k => QIDX[k]);
  const errDue = () => errAll().filter(k => mem._err[k].d <= today());

  function pageRipasso() {
    setK(0);
    const all = errAll(), due = errDue();
    const byT = {}; all.forEach(k => { const id = QIDX[k].tid; byT[id] = (byT[id] || 0) + 1; });
    const next = all.filter(k => !due.includes(k)).map(k => mem._err[k].d).sort()[0];
    app.innerHTML = `
      <section class="band"><div class="wrap">
        <span class="ghost" aria-hidden="true">↻</span>
        <a class="crumb" href="#/">${I.back}Home</a>
        <p class="kicker">Memoria a lungo termine</p><h1>Ripasso mirato<em>solo quello che non sai ancora</em></h1>
        <p>Le domande che sbagli nei quiz, nel vero o falso, nella sfida e nelle simulazioni tornano qui <b>dopo 1, 3 e 7 giorni</b>. Tre risposte giuste distanziate e la domanda è consolidata.</p>
      </div></section>
      <section class="wrap section" style="padding-top:6px"><div id="rp"></div></section>`;
    const box = $("#rp");
    const home = () => {
      box.innerHTML = `<div class="two">
        <div class="col">
          <div class="card rp-now rv">
            <div class="rp-num"><b>${due.length}</b><span>${due.length === 1 ? "domanda da rivedere oggi" : "domande da rivedere oggi"}</span></div>
            ${due.length ? `<button class="btn grad full" id="rpGo">${I.bolt} Inizia il ripasso · circa ${Math.max(1, Math.round(due.length * .5))} min</button>`
              : all.length ? `<p class="muted" style="margin:0 0 12px">Per oggi sei a posto. Prossimo ripasso: <b style="color:#fff">${dlabel(next).toLowerCase()}</b>.</p><button class="btn ghost full" id="rpAll">Ripassa in anticipo (${all.length})</button>`
              : `<p class="muted" style="margin:0 0 12px">Qui non c'è ancora niente: gioca un quiz o prova una simulazione di verifica. Gli errori arrivano qui da soli.</p><a class="btn full" href="${lastClass ? `#/classe/${lastClass}` : "#/classi"}">Vai agli argomenti</a>`}
          </div>
          ${(() => { const r = Object.keys(MN).filter(id => byId[id]).flatMap(id => manSt(id).bad.map(i => [id, i])); return r.length ? `<div class="card"><h3>Capitoli da rivedere:</h3><div class="rp-top">${r.slice(0, 8).map(([id, i]) => `<a href="#/argomento/${id}/manuale/c${i + 1}"><span>${esc(MN[id].c[i])}<small>${esc(byId[id].titolo)}</small></span>${I.arr}</a>`).join("")}</div><p class="note">Sono le domande dei mini manuali a cui hai risposto «Da rivedere».</p></div>` : ""; })()}
          ${all.length ? `<div class="card rv"><h3>Dove sbagli di più:</h3><div class="rp-top">${Object.entries(byT).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([id, n]) => `<a href="#/argomento/${id}"><span>${esc(byId[id].titolo)}</span><b>${n}</b></a>`).join("")}</div><p class="note">Tocca un argomento per riguardare lezione e schemi prima di riprovare.</p></div>` : ""}
        </div>
        <div class="col">
          <div class="card rv" style="--i:1"><h2 class="vh">Il metodo</h2><h3>Perché funziona:</h3>
            <ol class="rp-why">
              <li><b>Dimentichiamo in fretta.</b><span>Dopo un giorno resta una parte di ciò che hai studiato: è la curva dell'oblio.</span></li>
              <li><b>Ripescare rinforza.</b><span>Sforzarti di ricordare una risposta la fissa più che rileggerla.</span></li>
              <li><b>Distanziare conviene.</b><span>Tre ripassi brevi in giorni diversi valgono più di un'ora la sera prima.</span></li>
            </ol>
          </div>
          <a class="stile st-ver rv" href="#/piano" style="--i:2"><span class="stile-ic">${I.cal}</span><span class="stile-tx"><b>Verso la verifica</b><span>Scrivi la data: il piano giorno per giorno lo prepara il sito</span></span>${I.arr}</a>
        </div></div>`;
      const go = $("#rpGo", box) || $("#rpAll", box);
      if (go) go.onclick = () => { sfx("tap"); session(go.id === "rpAll" ? all : due); };
      reveal();
    };
    const session = keys => {
      const qs = shuffle(keys).slice(0, 15).map(key => {
        const { tid, k, d } = QIDX[key];
        return k === "q" ? { tid, k, q: d[0], sp: d[3], o: shuffle(d[1].map((x, i) => ({ x, ok: i === d[2] }))) } : { tid, k, q: d[0], v: d[1], sp: d[2] };
      });
      let i = 0, right = 0; const res = [];
      const draw = () => {
        if (i >= qs.length) {
          markActive();
          box.innerHTML = `<div class="stage"><div class="qcard result">
            <p class="kicker" style="justify-content:center">Ripasso mirato</p>
            <div class="big">${right}/${qs.length}</div>
            <h2>${right === qs.length ? "Tutte ricordate!" : right >= qs.length / 2 ? "Ci sei quasi!" : "Serve ancora un giro."}</h2>
            <p style="margin:6px 0 10px">Le risposte giuste tornano più avanti, a intervalli più lunghi. Quelle sbagliate le ritrovi <b>domani</b>.</p>
            <div class="cta-row"><a class="btn grad" href="#/">Torna alla home</a><a class="btn ghost" href="#/piano">${I.cal} Verso la verifica</a></div>
          </div></div>`;
          if (right === qs.length) { confetti(160); sfx("win"); }
          window.scrollTo(0, 0);
          return;
        }
        const q = qs[i];
        box.innerHTML = `<div class="stage">
          <div class="stage-top"><a class="back" href="#/">${I.back} Esci</a>${dotsHtml(qs.length, i, res)}</div>
          <div class="qcard" id="qc"><span class="qn">${i + 1}/${qs.length} · ${esc(byId[q.tid].titolo)}</span><h2>${esc(q.q)}</h2>
            ${q.k === "q" ? `<div class="opts">${q.o.map((o, k) => `<button class="opt" data-k="${k}" data-l="${"ABCD"[k]}" style="--i:${k}">${esc(o.x)}</button>`).join("")}</div>`
              : `<div class="vf-btns"><button class="v" data-v="1"><span>✓</span>Vero</button><button class="f" data-v="0"><span>✕</span>Falso</button></div>`}
            <div class="feedback" id="fb"></div>
            <div class="next-row"><button class="btn" id="next" hidden>${i + 1 < qs.length ? "Avanti" : "Vedi il risultato"} ${I.arr}</button></div>
          </div></div>`;
        const card = $("#qc", box);
        const done = (ok, pre) => {
          res[i] = ok; if (ok) { right++; rightFx(card); } else wrongFx(card);
          logAns(q.tid, q.k, q.q, ok, true);
          const fb = $("#fb", box); fb.className = "feedback show " + (ok ? "ok" : "no");
          fb.innerHTML = `<b>${ok ? "Giusto: l'hai ricordata!" : "Non ancora: torna domani."}</b>${pre || ""}${esc(q.sp)}<a class="fb-l" href="#/argomento/${q.tid}/lezione">Rivedi la lezione</a>`;
          const n = $("#next", box); n.hidden = false; scrollToEl(n);
        };
        $$(".opt", box).forEach(b => b.addEventListener("click", () => {
          const k = Number(b.dataset.k), ok = q.o[k].ok;
          $$(".opt", box).forEach((x, j) => { x.disabled = true; if (q.o[j].ok) x.classList.add("right"); else if (j !== k) x.classList.add("dim"); });
          if (!ok) b.classList.add("wrong");
          done(ok);
        }));
        $$(".vf-btns button", box).forEach(b => b.addEventListener("click", () => {
          $$(".vf-btns button", box).forEach(x => { x.disabled = true; if ((x.dataset.v === "1") === q.v) x.classList.add("right"); });
          done((b.dataset.v === "1") === q.v, `È ${q.v ? "vero" : "falso"}: `);
        }));
        $("#next", box).onclick = () => { i++; sfx("tap"); draw(); window.scrollTo(0, 0); };
      };
      draw(); window.scrollTo(0, 0);
    };
    home();
  }

  /* ================= Simulazione di verifica: senza aiuti, con il voto ================= */
  const votoDi = pct => { const v = pct <= 60 ? 2 + pct / 60 * 4 : 6 + (pct - 60) / 40 * 4; return Math.round(v * 2) / 2; };
  const votoTxt = v => Math.floor(v) + (v % 1 ? "½" : "");
  function gameVerifica(body, t) {
    const g = G[t.id];
    const qs = shuffle(g.quiz).slice(0, 10).map(([q, opts, ci, sp]) => ({ k: "q", q, sp, o: shuffle(opts.map((x, i) => ({ x, ok: i === ci }))) }))
      .concat(shuffle(g.vf).slice(0, 5).map(([q, v, sp]) => ({ k: "v", q, v, sp })));
    const ans = []; let i = 0;
    const best = getBest(t.id, "verifica");
    const intro = () => {
      body.innerHTML = `<div class="stage">${stageTop(t)}
        <div class="qcard ver-intro"><span class="qn">Simulazione di verifica</span><h2>${esc(t.titolo)}: come in classe.</h2>
          <ul class="ver-rules">
            <li><b>${qs.length} domande</b><span>${qs.filter(x => x.k === "q").length} a risposta multipla e ${qs.filter(x => x.k === "v").length} vero o falso</span></li>
            <li><b>Nessun aiuto</b><span>Le correzioni arrivano solo alla fine, tutte insieme</span></li>
            <li><b>Voto in decimi</b><span>Una stima per capire a che punto sei: sufficienza al 60%</span></li>
          </ul>
          ${best ? `<p class="note" style="margin:0 0 14px">Il tuo risultato migliore: <b style="color:#fff">${votoTxt(votoDi(best))}</b> (${best}%)</p>` : ""}
          <button class="btn grad full" id="verGo">Inizia la verifica ${I.arr}</button>
          <p class="note" style="text-align:center">Consiglio: chiudi il quaderno e rispondi senza guardare gli appunti.</p>
        </div></div>`;
      $("#verGo", body).onclick = () => { sfx("tap"); draw(); window.scrollTo(0, 0); };
    };
    const draw = () => {
      if (i >= qs.length) return end();
      const q = qs[i]; let pick = null;
      body.innerHTML = `<div class="stage">${stageTop(t, `<span class="pill">${i + 1} / ${qs.length}</span>`)}
        <div class="tbar prog"><i style="transform:scaleX(${i / qs.length})"></i></div>
        <div class="qcard"><span class="qn">${q.k === "q" ? "Scegli la risposta" : "Vero o falso?"}</span><h2>${esc(q.q)}</h2>
          ${q.k === "q" ? `<div class="opts">${q.o.map((o, k) => `<button class="opt" data-k="${k}" data-l="${"ABCD"[k]}" style="--i:${k}">${esc(o.x)}</button>`).join("")}</div>`
            : `<div class="vf-btns ver-vf"><button class="v" data-k="1"><span>✓</span>Vero</button><button class="f" data-k="0"><span>✕</span>Falso</button></div>`}
          <div class="next-row ver-next"><button class="btn ghost" id="skip" type="button">Salta</button><button class="btn" id="next" disabled>${i + 1 < qs.length ? "Conferma" : "Consegna"} ${I.arr}</button></div>
        </div></div>`;
      $$("[data-k]", body).forEach(b => b.addEventListener("click", () => {
        pick = Number(b.dataset.k); vib(8); sfx("tap");
        $$("[data-k]", body).forEach(x => x.classList.toggle("sel", x === b));
        $("#next", body).disabled = false;
      }));
      const go = p => { ans[i] = p; i++; draw(); window.scrollTo(0, 0); };
      $("#next", body).onclick = () => go(pick);
      $("#skip", body).onclick = () => go(null);
    };
    const end = () => {
      const ok = qs.map((q, k) => ans[k] !== null && ans[k] !== undefined && (q.k === "q" ? q.o[ans[k]].ok : (ans[k] === 1) === q.v));
      const right = ok.filter(Boolean).length, pct = Math.round(right / qs.length * 100), voto = votoDi(pct);
      qs.forEach((q, k) => logAns(t.id, q.k, q.q, ok[k]));
      const nuovo = setBest(t.id, "verifica", pct); markActive();
      const wrong = qs.length - right;
      const frase = voto >= 8 ? "Preparazione solida." : voto >= 6 ? "Sufficiente: ora punta più in alto." : "Non ancora: sai già cosa ripassare.";
      body.innerHTML = `<div class="stage"><div class="qcard result">
          <p class="kicker" style="justify-content:center">Simulazione · ${esc(t.titolo)}</p>
          <div class="big">${votoTxt(voto)}</div><p class="muted" style="margin:4px 0 0;font-weight:900">voto indicativo · ${right} giuste su ${qs.length}</p>
          <h2 style="margin-top:14px">${frase}</h2>
          ${nuovo && pct > 0 ? '<span class="record">Il tuo risultato migliore!</span>' : ""}
          <p class="note">È una stima per orientarti: il voto vero lo decide il prof., anche con domande aperte.</p>
          <div class="cta-row"><button class="btn grad" id="again">Rifai con domande diverse</button>${wrong ? `<a class="btn ghost" href="#/ripasso">Ripasso mirato · ${wrong} ${wrong === 1 ? "errore salvato" : "errori salvati"}</a>` : ""}<a class="btn ghost" href="#/argomento/${t.id}">Torna allo studio</a></div>
        </div>
        <h3 class="lez-h" style="margin-top:26px">La correzione:</h3>
        <ol class="ver-rev">${qs.map((q, k) => {
          const mine = ans[k] === null || ans[k] === undefined ? "non data" : q.k === "q" ? q.o[ans[k]].x : ans[k] === 1 ? "Vero" : "Falso";
          const giusta = q.k === "q" ? q.o.find(o => o.ok).x : q.v ? "Vero" : "Falso";
          return `<li class="${ok[k] ? "ok" : "no"}"><b>${esc(q.q)}</b>
            <span class="vr-a">${ok[k] ? "✓" : "✕"} La tua risposta: ${esc(mine)}</span>
            ${ok[k] ? "" : `<span class="vr-c">Risposta corretta: ${esc(giusta)}</span>`}
            <span class="vr-s">${esc(q.sp)}</span></li>`;
        }).join("")}</ol></div>`;
      if (voto >= 6) { confetti(voto >= 8 ? 220 : 110); sfx("win"); vib([30, 60, 30]); }
      $("#again", body).onclick = () => gameVerifica(body, t);
      window.scrollTo(0, 0);
    };
    intro();
  }

  /* ================= Verso la verifica: piano di studio giorno per giorno ================= */
  function planTasks(t) {
    const out = [], id = t.id, a = `#/argomento/${id}`;
    out.push({ h: LX[id] ? "Studia la lezione" : "Studia i materiali", s: "Leggi una volta, poi chiudi e ripeti a voce i punti chiave.", href: a + (LX[id] ? "/lezione" : "/studia"), done: pathDone(id, "lezione") });
    if (MN[id]) out.push({ h: "Studia il mini manuale", s: "Un capitolo alla volta: rispondi alla domanda prima di guardare la soluzione.", href: a + "/manuale", done: pathDone(id, "manuale") });
    if (S[id]) out.push({ h: "Ripassa con gli schemi", s: "Copri lo schema e prova a rifarlo sul quaderno.", href: a + "/schemi", done: pathDone(id, "schema") });
    if (G[id]) out.push({ h: "Flashcard", s: "Rispondi a voce prima di girare la carta.", href: a + "/ripassa", done: getBest(id, "flash") > 0 });
    if (G[id]) out.push({ h: "Quiz e giochi", s: "Leggi sempre la spiegazione, anche quando indovini.", href: a + "/gioca", done: getBest(id, "quiz") > 0 });
    if (D[id]) out.push({ h: "Domande aperte", s: "Scrivi senza guardare, poi confronta con la traccia.", href: a + "/domande", done: pathDone(id, "domanda") });
    if (G[id]) out.push({ h: "Simulazione di verifica", s: "Come in classe: senza aiuti, con il voto.", href: a + "/gioca/verifica", done: getBest(id, "verifica") > 0 });
    out.push({ h: "Ripasso finale", s: "Solo gli errori e gli schemi. Poi a letto presto: il sonno fissa i ricordi.", href: "#/ripasso", fin: true, done: false });
    return out;
  }
  function planOf(v) {
    const t = byId[v.id]; if (!t) return null;
    const tasks = planTasks(t), m = tasks.length, n = Math.max(1, ddiff(v.c, v.d));
    tasks.forEach((x, i) => { const k = m === 1 ? 0 : Math.round(i * (n - 1) / (m - 1)); const d = dparse(v.c); d.setDate(d.getDate() + k); x.d = ymd(d) > v.d ? v.d : ymd(d); });
    const real = tasks.filter(x => !x.fin);
    return { t, tasks, done: real.filter(x => x.done).length, tot: real.length, left: ddiff(today(), v.d), now: tasks.find(x => !x.done && x.d <= today()), next: tasks.find(x => !x.done) };
  }
  const verList = () => {
    const l = (mem._ver || []).filter(v => byId[v.id] && ddiff(v.d, today()) <= 3);
    if (mem._ver && l.length !== mem._ver.length) { mem._ver = l; save(); }
    return l.slice().sort((a, b) => (a.d < b.d ? -1 : 1));
  };
  const leftTxt = n => n < 0 ? "passata" : n === 0 ? "è oggi" : n === 1 ? "è domani" : `tra ${n} giorni`;

  function pagePiano(pre) {
    setK(0);
    const order = lastClass ? [lastClass].concat([1, 2, 3, 4, 5].filter(c => c !== lastClass)) : [1, 2, 3, 4, 5];
    app.innerHTML = `
      <section class="band"><div class="wrap">
        <span class="ghost" aria-hidden="true">✓</span>
        <a class="crumb" href="#/">${I.back}Home</a>
        <p class="kicker">Organizzati</p><h1>Verso la verifica<em>un po' ogni giorno, senza ansia</em></h1>
        <p>Scegli l'argomento e la data: il sito divide lo studio in passi brevi e ti dice che cosa fare oggi.</p>
      </div></section>
      <section class="wrap section" style="padding-top:6px"><div class="two">
        <div class="col">
          <form class="card pn-form rv" id="pnForm"><h2 class="vh">Le tue verifiche</h2><h3>Aggiungi una verifica:</h3>
            <label class="pn-f"><span>Argomento</span><select id="pnT" required>${order.map(c => `<optgroup label="Classi ${PL[c]}">${C[c].temi.map(id => byId[id] ? `<option value="${id}"${pre === id ? " selected" : ""}>${esc(byId[id].titolo)}</option>` : "").join("")}</optgroup>`).join("")}</select></label>
            <label class="pn-f"><span>Data della verifica</span><input id="pnD" type="date" required min="${today()}" value="${addDays(7)}"></label>
            <button class="btn full" type="submit">${I.cal} Crea il piano</button>
            <p class="note">Resta salvato solo su questo dispositivo.</p>
          </form>
          <div class="card rv" style="--i:1"><h3>Il metodo:</h3>
            <ol class="rp-why">
              <li><b>Parti presto.</b><span>Meglio 20 minuti per cinque giorni che due ore la sera prima.</span></li>
              <li><b>Mettiti alla prova.</b><span>Quiz, domande aperte e simulazione ti dicono che cosa sai davvero.</span></li>
              <li><b>Il giorno prima, leggero.</b><span>Ripassa gli errori e dormi: è nel sonno che la memoria si consolida.</span></li>
            </ol>
          </div>
        </div>
        <div class="col" id="pnList"></div>
      </div></section>`;
    const list = $("#pnList");
    const draw = () => {
      const vs = verList();
      list.innerHTML = vs.length ? vs.map((v, k) => {
        const p = planOf(v), days = [];
        p.tasks.forEach(x => { const g = days.find(y => y.d === x.d); if (g) g.l.push(x); else days.push({ d: x.d, l: [x] }); });
        return `<article class="card pn-card rv" style="--i:${k};${kVars(topicClass(p.t))}">
          <header><div><p class="kicker">${esc(dlabel(v.d))} · ${leftTxt(p.left)}</p><h3>${esc(p.t.titolo)}</h3></div><button class="pn-x" type="button" data-rm="${esc(v.id)}|${esc(v.d)}" aria-label="Elimina questa verifica">${sv('<path d="M6 6l12 12M18 6 6 18"/>', 2.6)}</button></header>
          <div class="pn-bar"><i style="width:${Math.round(p.done / p.tot * 100)}%"></i></div><p class="pn-st">${p.done} passi fatti su ${p.tot}</p>
          <ol class="pn-days">${days.map(g => `<li class="${g.d === today() ? "today" : ""}"><span class="pn-d">${esc(dlabel(g.d))}</span><div>${g.l.map(x => `<a href="${x.href}" class="${x.done ? "ok" : !x.fin && x.d < today() ? "late" : ""}"><i>${x.done ? I.check : ""}</i><span><b>${esc(x.h)}${!x.done && !x.fin && x.d < today() ? " <em>da recuperare</em>" : ""}</b><small>${esc(x.s)}</small></span></a>`).join("")}</div></li>`).join("")}</ol>
        </article>`;
      }).join("") : `<div class="empty rv">Nessuna verifica in programma.<br>Aggiungine una: il piano compare qui.</div>`;
      $$("[data-rm]", list).forEach(b => b.onclick = () => { const [id, d] = b.dataset.rm.split("|"); mem._ver = (mem._ver || []).filter(v => !(v.id === id && v.d === d)); save(); sfx("tap"); draw(); });
      reveal();
    };
    $("#pnForm").addEventListener("submit", e => {
      e.preventDefault();
      const id = $("#pnT").value, d = $("#pnD").value;
      if (!byId[id] || !/^\d{4}-\d{2}-\d{2}$/.test(d) || d < today()) return;
      mem._ver = (mem._ver || []).filter(v => v.id !== id).concat({ id, d, c: today() }); save();
      toast("✓", "Piano creato", byId[id].titolo); sfx("ok"); draw();
    });
    draw();
  }

  /* riquadri in home: ripasso, verifica, sfida */
  function coachHtml() {
    const due = errDue().length, all = errAll().length, v = verList().filter(x => x.d >= today())[0], p = v && planOf(v);
    return `<div class="coach">
      <a class="coach-t ct-rip rv" href="#/ripasso"><span class="coach-ic">${I.target}</span>${due ? `<i class="coach-n">${due}</i>` : ""}<b>Ripasso mirato</b>
        <span>${due ? `${due} ${due === 1 ? "domanda" : "domande"} da rivedere oggi` : all ? "Per oggi sei a posto: gli errori tornano al momento giusto" : "Gli errori dei quiz tornano qui dopo 1, 3 e 7 giorni"}</span></a>
      <a class="coach-t ct-ver rv" href="#/piano" style="--i:1"><span class="coach-ic">${I.cal}</span><b>Verso la verifica</b>
        <span>${p ? `${esc(p.t.titolo)} ${leftTxt(p.left)}${p.now ? ` · oggi: ${esc(p.now.h.toLowerCase())}` : p.next ? ` · prossimo passo ${esc(dlabel(p.next.d).toLowerCase())}` : ""}` : "Scrivi la data: il piano giorno per giorno lo prepara il sito"}</span></a>
      <a class="coach-t ct-sfi rv" href="#/sfida${lastClass ? "/" + lastClass : ""}" style="--i:2"><span class="coach-ic">${I.bolt}</span><b>Sfida lampo</b>
        <span>10 domande a tempo${lastClass ? ` delle ${PL[lastClass]}` : ""}: quanto sei veloce?</span></a>
      <a class="coach-t ct-int rv" href="#/interrogazione" style="--i:1"><span class="coach-ic">${I.mic}</span><b>Interrogazione</b>
        <span>Tre domande da esporre a voce${lastClass ? `, programma delle ${PL[lastClass]}` : ""}: poi confronti con la risposta modello</span></a>
      <a class="coach-t ct-glo rv" href="#/glossario" style="--i:2"><span class="coach-ic">${I.book}</span><b>Glossario</b>
        <span>${GLO.length} parole chiave spiegate in una riga, con la modalità «mettiti alla prova»</span></a>
    </div>`;
  }

  /* ================= Glossario (dalle flashcard di ogni argomento) ================= */
  const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const GLO = [];
  (function () {
    const seen = {};
    T.forEach(t => ((G[t.id] && G[t.id].flash) || []).forEach(([a, b]) => {
      const k = norm(a).trim();
      if (!k || a.length > 60 || /\?\s*$/.test(a) || seen[k]) return;
      seen[k] = 1; GLO.push({ a, b, id: t.id, n: k, nb: norm(b) });
    }));
    GLO.sort((x, y) => x.n.localeCompare(y.n, "it"));
  })();
  const gloOf = id => GLO.filter(x => x.id === id);
  function pageGlossario(arg, q0) {
    setK(0);
    let cls = /^[1-5]$/.test(arg || "") ? Number(arg) : 0, tid = byId[arg] ? arg : "";
    if (!arg && lastClass) cls = lastClass;
    let test = false;
    app.innerHTML = `
      <section class="band"><div class="wrap">
        <span class="ghost" aria-hidden="true">Az</span>
        <a class="crumb" href="${tid ? `#/argomento/${tid}` : "#/"}">${I.back}${tid ? esc(byId[tid].titolo) : "Home"}</a>
        <p class="kicker">Le parole della materia</p><h1>Glossario<em>${GLO.length} termini spiegati in una riga</em></h1>
        <form class="searchbox" id="gf" role="search">${I.search}<input id="gq" type="search" enterkeyhint="search" placeholder="es. ATP, sinapsi, VO₂max" value="${esc(decodeURIComponent(q0 || ""))}" aria-label="Cerca una parola nel glossario"></form>
      </div></section>
      <section class="wrap section" style="padding-top:6px">
        <div class="glo-bar">
          <div class="glo-f" role="group" aria-label="Filtra per classe">
            <button class="glo-c" data-c="0">Tutte</button>${[1, 2, 3, 4, 5].map(c => `<button class="glo-c" data-c="${c}">${PLC[c]}</button>`).join("")}
            ${tid ? `<button class="glo-c on" data-t="1">${esc(byId[tid].titolo)} ✕</button>` : ""}
          </div>
          <button class="btn small ghost" id="gTest" aria-pressed="false">${I.cards} Mettiti alla prova</button>
        </div>
        <p class="note" id="gInfo" aria-live="polite" style="margin:14px 0 0"></p>
        <nav class="glo-az" id="gAz" aria-label="Vai alla lettera"></nav>
        <div id="gList"></div>
      </section>`;
    const inp = $("#gq"), list = $("#gList"), az = $("#gAz"), info = $("#gInfo"), tb = $("#gTest");
    const run = () => {
      const n = norm(inp.value.trim());
      const ids = tid ? [tid] : cls ? C[cls].temi.concat("metodo-di-studio") : null;
      const out = GLO.filter(x => (!ids || ids.includes(x.id)) && (!n || x.n.includes(n) || x.nb.includes(n)));
      $$(".glo-c[data-c]").forEach(b => b.classList.toggle("on", !tid && Number(b.dataset.c) === cls));
      const groups = {}; out.forEach(x => { const l = /[a-z]/.test(x.n[0]) ? x.n[0].toUpperCase() : "#"; (groups[l] = groups[l] || []).push(x); });
      const letters = Object.keys(groups);
      info.textContent = out.length ? `${out.length} ${out.length === 1 ? "parola" : "parole"}${test ? " · tocca una parola per scoprire la definizione" : ""}` : "";
      az.innerHTML = letters.length > 3 ? letters.map(l => `<button data-l="${l}">${l}</button>`).join("") : "";
      list.className = "glo-list" + (test ? " test" : "");
      list.innerHTML = out.length ? letters.map(l => `<section class="glo-g" id="glo-${l}"><h2 class="glo-h">${l}</h2><div class="glo-items">${groups[l].map(x => `<article class="glo-i">
          <button class="glo-t" type="button"${test ? ' aria-expanded="false"' : ""}>${esc(x.a)}</button>
          <div class="glo-d"><p>${esc(x.b)}</p>${tid ? "" : `<a href="#/argomento/${x.id}">${esc(byId[x.id].titolo)} ${I.arr}</a>`}</div>
        </article>`).join("")}</div></section>`).join("")
        : `<div class="empty" style="margin-top:16px">Nessuna parola per «${esc(inp.value)}»${cls || tid ? `. <button class="btn small ghost" id="gAll" style="margin-top:12px">Cerca in tutte le classi</button>` : ". Prova con un'altra parola."}</div>`;
      const ga = $("#gAll"); if (ga) ga.onclick = () => { cls = 0; tid = ""; const tc = $(".glo-c[data-t]"); if (tc) tc.remove(); run(); };
    };
    list.addEventListener("click", e => {
      const b = e.target.closest(".glo-t"); if (!b || !test) return;
      const it = b.parentElement, on = it.classList.toggle("open"); b.setAttribute("aria-expanded", on); sfx("flip"); vib(8);
    });
    az.addEventListener("click", e => { const b = e.target.closest("[data-l]"); if (!b) return; const g = document.getElementById("glo-" + b.dataset.l); if (g) window.scrollTo({ top: g.getBoundingClientRect().top + window.scrollY - 120, behavior: reduce ? "auto" : "smooth" }); });
    $$(".glo-c").forEach(b => b.onclick = () => { if (b.dataset.t) { tid = ""; b.remove(); } else { cls = Number(b.dataset.c); tid = ""; const tc = $(".glo-c[data-t]"); if (tc) tc.remove(); } sfx("tap"); run(); });
    tb.onclick = () => { test = !test; tb.setAttribute("aria-pressed", test); tb.classList.toggle("grad", test); tb.classList.toggle("ghost", !test); tb.innerHTML = test ? `${I.check} Mostra le definizioni` : `${I.cards} Mettiti alla prova`; sfx("tap"); run(); };
    $("#gf").addEventListener("submit", e => { e.preventDefault(); inp.blur(); });
    inp.addEventListener("input", run);
    run();
  }

  /* ================= Interrogazione simulata (esposizione orale) ================= */
  function pageInterrogazione(arg) {
    setK(0);
    const tid = byId[arg] && D[arg] ? arg : "";
    let cls = /^[1-5]$/.test(arg || "") ? Number(arg) : tid ? 0 : lastClass;
    const synth = "speechSynthesis" in window && window.SpeechSynthesisUtterance ? window.speechSynthesis : null;
    let timer = 0;
    const stop = () => { clearInterval(timer); if (synth) synth.cancel(); };
    stopOnLeave(stop);
    app.innerHTML = `
      <section class="band"><div class="wrap">
        <span class="ghost" aria-hidden="true">?!</span>
        <a class="crumb" href="${tid ? `#/argomento/${tid}/domande` : "#/"}">${I.back}${tid ? esc(byId[tid].titolo) : "Home"}</a>
        <p class="kicker">Allenati a esporre</p><h1>Interrogazione<em>${tid ? esc(byId[tid].titolo.toLowerCase()) : "tre domande, rispondi a voce"}</em></h1>
        <p>Sapere una cosa e <b>saperla dire</b> sono due abilità diverse. Rispondi ad alta voce come davanti al prof., poi confronta con la risposta modello.</p>
      </div></section>
      <section class="wrap section" style="padding-top:6px"><div id="ib" class="int-box"></div></section>`;
    const box = $("#ib");
    const pool = () => {
      const ids = tid ? [tid] : cls ? C[cls].temi.filter(id => D[id]) : T.filter(t => D[t.id] && !t.evidenza).map(t => t.id);
      if (tid) return shuffle(D[tid].map((q, i) => ({ id: tid, q }))).slice(0, 3);
      return shuffle(ids).slice(0, 3).map(id => ({ id, q: shuffle(D[id])[0] }));
    };
    const setup = () => {
      const st = mem._int || {};
      box.innerHTML = `<div class="card int-set rv">
        ${tid ? "" : `<p class="kicker">Su quale programma?</p><div class="glo-f" style="margin-bottom:18px">${[1, 2, 3, 4, 5].map(c => `<button class="glo-c${c === cls ? " on" : ""}" data-c="${c}">${PLC[c]}</button>`).join("")}<button class="glo-c${cls ? "" : " on"}" data-c="0">Tutto</button></div>`}
        <p class="kicker">Come funziona</p>
        <ol class="int-how">
          <li><b>Leggi o ascolta</b> la domanda e prenditi qualche secondo per pensare.</li>
          <li><b>Rispondi a voce</b> per circa due minuti: definisci, spiega, fai un esempio sportivo.</li>
          <li><b>Confronta</b> con la risposta modello e spunta i punti chiave che hai detto.</li>
        </ol>
        <button class="btn grad full" id="iGo">${I.mic} Inizia l'interrogazione</button>
        ${st.n ? `<p class="note" style="margin:14px 0 0;text-align:center">Interrogazioni fatte: <b>${st.n}</b> · ultima: ${st.last}% dei punti chiave${st.best ? ` · migliore: ${st.best}%` : ""}</p>` : ""}
      </div>`;
      $$(".glo-c", box).forEach(b => b.onclick = () => { cls = Number(b.dataset.c); sfx("tap"); setup(); });
      $("#iGo").onclick = () => { const qs = pool(); if (!qs.length) return; sfx("go"); ask(qs, 0, []); };
      reveal();
    };
    const ask = (qs, i, res) => {
      stop();
      const { id, q: [q, r, pts] } = qs[i]; let s = 0;
      box.innerHTML = `<article class="card int-q">
        <div class="int-top"><span class="int-n">Domanda ${i + 1} di ${qs.length}</span><span class="chip">${esc(byId[id].titolo)}</span></div>
        <h2>${esc(q)}</h2>
        <div class="int-clock" aria-hidden="true"><b id="iT">0:00</b><span class="xpbar"><i id="iBar" style="width:0"></i></span><small>consigliati 2:00</small></div>
        <div class="int-steps" aria-label="Scaletta per rispondere"><span><i>1</i>Definisci</span><span><i>2</i>Spiega</span><span><i>3</i>Fai un esempio</span><span><i>4</i>Collega</span></div>
        <div class="int-act">${synth ? `<button class="btn small ghost" id="iSay" type="button">${I.ear} Ascolta la domanda</button>` : ""}<button class="btn grad" id="iDone" type="button">${I.check} Ho risposto: confronta</button></div>
        <div class="dom-m" id="iM" hidden><b class="dom-l">Risposta modello</b><p>${esc(r)}</p><b class="dom-l">Quali punti chiave hai detto?</b>
          <div class="dom-pts">${pts.map((p, k) => `<label><input type="checkbox" data-k="${k}"><span>${esc(p)}</span></label>`).join("")}</div>
          <button class="btn full" id="iNext" type="button" style="margin-top:14px">${i + 1 < qs.length ? "Prossima domanda" : "Vedi il risultato"} ${I.arr}</button></div>
      </article>`;
      const tEl = $("#iT"), bar = $("#iBar");
      timer = setInterval(() => { s++; tEl.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); bar.style.width = Math.min(100, s / 120 * 100) + "%"; if (s === 120) { tEl.classList.add("ok"); sfx("ok"); } }, 1000);
      const say = $("#iSay"); if (say) say.onclick = () => { synth.cancel(); const u = new SpeechSynthesisUtterance(q); u.lang = "it-IT"; u.rate = .95; synth.speak(u); };
      $("#iDone").onclick = () => {
        clearInterval(timer); if (synth) synth.cancel();
        $("#iDone").hidden = true; if (say) say.hidden = true;
        const m = $("#iM"); m.hidden = false; sfx("flip"); m.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
      };
      $$("#iM input").forEach(x => x.addEventListener("change", () => sfx(x.checked ? "ok" : "tap")));
      $("#iNext").onclick = () => {
        res.push({ id, q, n: $$("#iM input").filter(x => x.checked).length, tot: pts.length, s });
        if (i + 1 < qs.length) { ask(qs, i + 1, res); window.scrollTo(0, 0); } else end(res);
      };
    };
    const end = res => {
      stop();
      const n = res.reduce((a, x) => a + x.n, 0), tot = res.reduce((a, x) => a + x.tot, 0), pct = Math.round(n / tot * 100);
      const st = mem._int = mem._int || {}; st.n = (st.n || 0) + 1; st.last = pct; st.best = Math.max(st.best || 0, pct); save();
      const msg = pct >= 80 ? "Esposizione completa: sei pronto per l'interrogazione." : pct >= 55 ? "Buona base: rivedi i punti che ti sono sfuggiti e riprova." : "Per ora mancano troppi punti chiave: ripassa la lezione, poi riprova a voce.";
      if (pct >= 80) { confetti(90); sfx("win"); }
      box.innerHTML = `<div class="card int-end">
        <div class="rp-num"><b>${pct}%</b><span>dei punti chiave · ${n} su ${tot}</span></div>
        <p class="int-msg">${msg}</p>
        <div class="int-res">${res.map(x => { const ok = x.n / x.tot >= .75, mid = x.n / x.tot >= .5; return `<div class="int-r ${ok ? "ok" : mid ? "mid" : "no"}"><b>${x.n}/${x.tot}</b><span>${esc(x.q)}<small>${esc(byId[x.id].titolo)} · hai parlato ${Math.floor(x.s / 60)}:${String(x.s % 60).padStart(2, "0")}</small></span>${ok ? "" : `<a class="btn small ghost" href="#/argomento/${x.id}/${MN[x.id] ? "manuale" : "lezione"}">Ripassa</a>`}</div>`; }).join("")}</div>
        <div class="cta-row" style="justify-content:center"><button class="btn grad" id="iAgain">${I.mic} Altre tre domande</button><a class="btn ghost" href="${tid ? `#/argomento/${tid}/domande` : "#/"}">${tid ? "Torna alle domande" : "Torna alla home"}</a></div>
      </div>`;
      $("#iAgain").onclick = () => { const qs = pool(); sfx("go"); ask(qs, 0, []); window.scrollTo(0, 0); };
      window.scrollTo(0, 0);
    };
    setup();
  }

  /* ================= Mini manuali (testi in data/manuali/*.md, caricati solo quando servono) ================= */
  const MN = window.MANUALI || {};
  const manMem = id => { mem._man = mem._man || {}; const m = mem._man[id] = mem._man[id] || {}, v = MN[id].v || 1; if ((m.v || 1) !== v) { m.s = {}; m.p = 0; m.v = v; } m.s = m.s || {}; return m; }; /* capitoli cambiati: si riparte, restano le risposte scritte */
  const manSt = id => { const n = MN[id].c.length, mm = (mem._man && mem._man[id]) || {}, st = ((mm.v || 1) === (MN[id].v || 1) && mm.s) || {}, k = Object.keys(st).filter(i => i < n); return { n, done: k.length, bad: k.filter(i => st[i] === 0).map(Number) }; };
  const manMin = id => Math.max(5, Math.round(MN[id].w / 170));
  const manCache = {};
  function parseMan(src) {
    const M = { prima: [], cap: [], breve: [], parole: [], errori: [], collega: [], voce: [], fonti: [] }; let sez = "", cur = null, li = null;
    src.split(/\r?\n/).forEach(l => {
      l = l.trim(); if (!l) { li = null; return; }
      let m;
      if ((m = l.match(/^## (\w+)$/))) { sez = m[1]; cur = null; return; }
      if (sez) {
        if (sez === "errori") M.errori.push(l.split(" => ")); else if (sez === "parole") M.parole.push(l.split(" = ")); else if (sez === "collega") { const i = l.indexOf(":"); M.collega.push([l.slice(0, i), l.slice(i + 1).trim()]); } else if (M[sez]) M[sez].push(l);
        return;
      }
      if ((m = l.match(/^# (.+)$/))) { cur = { h: m[1], b: [], q: "", a: "" }; M.cap.push(cur); li = null; return; }
      if (!cur) { if ((m = l.match(/^(\w+): (.+)$/))) M[m[1]] = m[1] === "prima" ? m[2].split(", ") : m[2]; return; }
      if ((m = l.match(/^\? (.+?) \|\| (.+)$/))) { cur.q = m[1]; cur.a = m[2]; return; }
      if ((m = l.match(/^\[fig (\S+)\] ?(.*?)(?: @ (.+))?$/))) { cur.b.push({ t: "fig", k: m[1], c: m[2], f: m[3] }); li = null; return; }
      if ((m = l.match(/^\[tab\] ?(.*)$/))) { li = { t: "tab", h: m[1], r: [] }; cur.b.push(li); return; }
      if (l[0] === "|" && li && li.t === "tab") { li.r.push(l.replace(/^\|\s*|\s*\|$/g, "").split(/\s*\|\s*/)); return; }
      if ((m = l.match(/^\[caso\] (.+?) \| (.+?) \|\| (.+)$/))) { cur.b.push({ t: "caso", h: m[1], p: m[2], a: m[3] }); li = null; return; }
      if ((m = l.match(/^\[(esempio|sport|attenzione|formula|appr|palestra|storia)\] (.+?) \| (.+)$/))) { cur.b.push({ t: m[1], h: m[2], p: m[3] }); li = null; return; }
      if ((m = l.match(/^(- |\d+\. )(.+)$/))) { const t = m[1] === "- " ? "ul" : "ol"; if (!li || li.t !== t) { li = { t, i: [] }; cur.b.push(li); } li.i.push(m[2]); return; }
      li = null; cur.b.push({ t: "p", p: l });
    });
    return M;
  }
  const loadMan = id => manCache[id] || (manCache[id] = Promise.all([fetch(url(`data/manuali/${id}.md`)).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); }), apriFig(MN[id].f)]).then(a => parseMan(a[0])).catch(e => { delete manCache[id]; throw e; }));
  const inl = x => esc(x).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<em>$1</em>");
  const plain = x => x.replace(/\*+/g, "");
  const capT = h => esc(h) + (/[?!:]$|: /.test(h) ? "" : ":");
  const BOX = { esempio: "Esempio", sport: "Nello sport", attenzione: "Attenzione", appr: "Per chi vuole saperne di più", palestra: "Prova in palestra", storia: "Una storia", caso: "Caso da risolvere" };
  function manBlock(b, sol) { /* sol: elenco delle soluzioni, solo nella stampa */
    if (b.t === "p") return `<p>${inl(b.p)}</p>`;
    if (b.t === "ul" || b.t === "ol") return `<${b.t}>${b.i.map(x => `<li>${inl(x)}</li>`).join("")}</${b.t}>`;
    if (b.t === "fig") { const v = (window.ILL || {})[b.k]; return v ? `<figure class="mn-fig"><div role="img" aria-label="${esc(plain(b.c))}">${v}</div>${b.c ? `<figcaption>${inl(b.c)}${b.f ? `<small class="mn-src">${inl(b.f)}</small>` : ""}</figcaption>` : ""}</figure>` : ""; }
    if (b.t === "tab") { const [th, ...r] = b.r; return `<div class="mn-tb">${b.h ? `<b>${inl(b.h)}</b>` : ""}<table><thead><tr>${th.map(x => `<th scope="col">${inl(x)}</th>`).join("")}</tr></thead><tbody>${r.map(q => `<tr>${q.map((x, k) => k ? `<td data-h="${esc(plain(th[k] || ""))}">${inl(x)}</td>` : `<th scope="row">${inl(x)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`; }
    if (b.t === "formula") return `<div class="mn-fo"><b>${inl(b.h)}</b><span>${inl(b.p)}</span></div>`;
    return `<div class="mn-box bx-${b.t}"><b><i>${BOX[b.t]}</i> ${inl(b.h)}</b>${b.p.split(" // ").map(x => `<p>${inl(x)}</p>`).join("")}${b.a ? (sol ? `<p class="mp-so"><b>Soluzione ${sol.push(b.a)} in fondo.</b></p>` : `<details class="mn-ca"><summary>Mostra la soluzione</summary>${b.a.split(" // ").map(x => `<p>${inl(x)}</p>`).join("")}</details>`) : ""}</div>`;
  }
  const manText = c => [c.h].concat(c.b.flatMap(b => b.t === "p" ? [b.p] : b.i ? b.i : b.t === "fig" ? [] : b.t === "tab" ? [b.h + "."].concat(b.r.slice(1).map(r => r.map((x, k) => k ? `${b.r[0][k]}: ${x}` : x).join(", ") + ".")) : [b.h + ".", ...b.p.split(" // ")])).filter(x => x && x !== ".").map(plain);
  const voceIt = () => { const vs = (speechSynthesis.getVoices() || []).filter(v => /^it/i.test(v.lang)); return vs.find(v => v.localService) || vs[0]; };
  /* legge ad alta voce un capitolo; un secondo tocco ferma */
  function bindSay(btn, parts) {
    if (!btn) return;
    if (!("speechSynthesis" in window) || !window.SpeechSynthesisUtterance) { btn.hidden = true; return; }
    const set = on => { btn.setAttribute("aria-pressed", String(on)); btn.innerHTML = on ? `${I.stop}<span>Ferma</span>` : `${I.ear}<span>Ascolta</span>`; };
    btn.onclick = () => {
      const on = btn.getAttribute("aria-pressed") === "true";
      $$(".mn-say[aria-pressed=true]").forEach(b => b._stop && b._stop());
      if (on) return;
      let live = true, i = 0; set(true); vib(10); speechSynthesis.cancel();
      btn._stop = () => { live = false; speechSynthesis.cancel(); set(false); };
      const next = () => {
        if (!live) return; if (i >= parts.length) return btn._stop();
        const u = new SpeechSynthesisUtterance(parts[i++]); u.lang = "it-IT"; u.rate = .96; const v = voceIt(); if (v) u.voice = v;
        u.onend = () => setTimeout(next, 140); u.onerror = e => { if (e.error !== "interrupted" && e.error !== "canceled") setTimeout(next, 140); };
        speechSynthesis.speak(u);
      };
      next();
    };
    set(false);
  }
  const manIcon = (st, i) => st[i] === 1 ? I.check : st[i] === 0 ? I.flip : i + 1;
  function tabManuale(body, t, sub) {
    const id = t.id, mm = manMem(id);
    body.innerHTML = `<p class="mn-wait" role="status">Apro il manuale…</p>`;
    loadMan(id).then(M => { if (body.isConnected) draw(M); }).catch(() => { if (body.isConnected) body.innerHTML = `<div class="empty">Non riesco ad aprire il manuale. Controlla la connessione e riprova.<br><button class="btn small" style="margin-top:14px" type="button" onclick="location.reload()">Riprova</button></div>`; });
    function draw(M) {
      const n = M.cap.length, link = k => `#/argomento/${k}${MN[k] ? "/manuale" : ""}`;
      body.innerHTML = `<div class="mn">
        <nav class="mn-idx" aria-label="Capitoli del manuale"><b class="mn-ih">Capitoli</b><ol>${M.cap.map((c, i) => `<li><button type="button" data-c="${i}"><span class="mn-i"></span>${esc(c.h)}</button></li>`).join("")}<li><button type="button" data-c="fine"><span class="mn-i">${I.target}</span>Per l'interrogazione</button></li></ol>
          <a class="btn small ghost" href="#/stampa/${id}/manuale">${I.print} Stampa o PDF</a></nav>
        <article class="mn-sheet">
          <header class="mn-q"><p class="mn-l">Domanda guida</p><h2>${esc(M.domanda)}</h2><p>${inl(M.perche)}</p>
            <label for="mnA">Prima di leggere, scrivi la tua idea. Alla fine la confronterai.</label>
            <textarea id="mnA" rows="2" placeholder="Secondo me…">${esc(mm.a || "")}</textarea>
            ${M.prima.length ? `<p class="mn-pre">Ti aiuta sapere già: ${M.prima.map(k => `<a href="${link(k)}">${esc(byId[k].titolo)}</a>`).join(", ")}.</p>` : ""}</header>
          ${M.cap.map((c, i) => `<section class="mn-c" id="mnc${i}"><div class="mn-h"><h3>${capT(c.h)}</h3><button class="mn-say" type="button"></button></div>
            ${c.b.map(b => manBlock(b)).join("")}
            <div class="mn-stop" data-i="${i}"><b>Fermati e rispondi</b><p>${inl(c.q)}</p>
              <button class="btn small mn-show" type="button" aria-expanded="false">Mostra la risposta</button>
              <div class="mn-ans" hidden><p>${inl(c.a)}</p><div class="mn-rate" role="group" aria-label="Com'è andata?"><button type="button" data-v="1">${I.check} La sapevo</button><button type="button" data-v="0">${I.flip} Da rivedere</button></div></div></div></section>`).join("")}
          <section class="mn-c mn-end" id="mncfine">${M.breve.length ? `<div class="mn-h"><h3>In breve:</h3></div><ul>${M.breve.map(x => `<li>${inl(x)}</li>`).join("")}</ul>` : ""}
            ${M.parole.length ? `<div class="mn-h"><h3>Le parole da saper definire:</h3></div><dl class="mn-pa">${M.parole.map(([a, b]) => `<div><dt>${inl(a)}</dt><dd>${inl(b)}</dd></div>`).join("")}</dl>` : ""}
            <div class="mn-h"><h3>Gli errori più comuni:</h3></div>
            <dl class="mn-err">${M.errori.map(([a, b]) => `<div><dt>«${inl(a.replace(/\.$/, ""))}»</dt><dd>${inl(b)}</dd></div>`).join("")}</dl>
            ${(D[id] || []).length ? `<div class="mn-h"><h3>Le domande dell'interrogazione:</h3></div><p>Rispondi a voce, poi apri e controlla.</p><ul class="mn-iq">${D[id].map(([q, a]) => `<li><details><summary>${esc(q)}</summary><p>${esc(a)}</p></details></li>`).join("")}</ul>` : ""}
            <div class="mn-h"><h3>Spiegalo in un minuto:</h3></div>
            <p>Chiudi gli occhi e prova a esporre tutto l'argomento a voce, come all'interrogazione. Poi confronta con questo esempio.</p>
            <details class="mn-voce"><summary>Leggi l'esempio</summary>${M.voce.map(x => `<p>${inl(x)}</p>`).join("")}<button class="mn-say" type="button"></button></details>
            <div class="mn-h"><h3>Torna alla domanda guida:</h3></div>
            <p class="mn-dg">${esc(M.domanda)}</p>
            <p class="mn-was"${mm.a ? "" : " hidden"}>All'inizio avevi scritto: <em id="mnWas">${esc(mm.a || "")}</em></p>
            <label for="mnB">E adesso, come risponderesti?</label>
            <textarea id="mnB" rows="4" placeholder="Ora penso che…">${esc(mm.b || "")}</textarea>
            <button class="btn small mn-conf" type="button" aria-expanded="false">Confronta con una risposta</button>
            <p class="mn-ris" hidden>${inl(M.risposta)}</p>
            <div class="mn-h"><h3>Collega:</h3></div>
            <ul class="mn-col">${M.collega.filter(([k]) => byId[k]).map(([k, x]) => `<li><a href="${link(k)}">${esc(byId[k].titolo)}</a>: ${inl(x)}</li>`).join("")}</ul>
            <div class="mn-h"><h3>Per approfondire:</h3></div>
            <ul class="mn-fon">${M.fonti.map(x => `<li>${inl(x)}</li>`).join("")}</ul></section>
        </article></div>
        <div class="mn-next" id="mnNext" aria-live="polite"></div>`;
      const go = i => { const el = $("#mnc" + i, body); if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); };
      const upd = () => {
        const s = manSt(id);
        $$(".mn-idx [data-c]", body).forEach(b => { const i = b.dataset.c; if (i === "fine") return; $(".mn-i", b).innerHTML = manIcon(mm.s, +i); b.className = mm.s[i] === 1 ? "ok" : mm.s[i] === 0 ? "bad" : ""; b.setAttribute("aria-label", M.cap[i].h + (mm.s[i] === 1 ? ", lo sai" : mm.s[i] === 0 ? ", da rivedere" : "")); });
        $("#mnNext", body).innerHTML = `<div><b>${s.done < n ? `Capitoli controllati: ${s.done} di ${n}` : s.bad.length ? `Hai finito. Da rivedere: ${s.bad.length} ${s.bad.length === 1 ? "capitolo" : "capitoli"}` : "Hai finito e sapevi tutte le risposte"}</b>
          <span>${s.done < n ? "Rispondi alla domanda in fondo a ogni capitolo: è lì che si impara davvero." : s.bad.length ? "Rileggili domani, non subito: ricordare dopo una notte vale di più." : "Rifallo tra tre giorni per essere sicuro che resti."}</span></div>
          <div class="cta-row">${s.bad.slice(0, 3).map(i => `<button class="btn small ghost" type="button" data-c="${i}">${I.flip} ${esc(M.cap[i].h)}</button>`).join("")}${t.evidenza ? "" : `<a class="btn small white" href="#/argomento/${id}/schemi">${I.map} Passa agli schemi</a><a class="btn small ghost" href="#/argomento/${id}/gioca/quiz">${I.quiz} Fai il quiz</a>`}</div>`;
        $$("[data-c]", body).forEach(b => { b.onclick = () => { sfx("tap"); go(b.dataset.c); }; });
      };
      $$(".mn-stop", body).forEach(el => {
        const i = +el.dataset.i, ans = $(".mn-ans", el), bt = $(".mn-show", el);
        const mark = () => $$("[data-v]", el).forEach(b => b.setAttribute("aria-pressed", String(mm.s[i] === +b.dataset.v)));
        const open = () => { ans.hidden = false; bt.hidden = true; mark(); };
        bt.onclick = () => { open(); sfx("flip"); const f = $("[data-v]", el); if (f) f.focus({ preventScroll: true }); };
        $$("[data-v]", el).forEach(b => b.onclick = () => { mm.s[i] = +b.dataset.v; mm.d = today(); save(); mark(); vib(10); sfx(b.dataset.v === "1" ? "ok" : "tap"); upd(); if (manSt(id).done === n) markStep(id, "manuale"); });
        if (mm.s[i] != null) mark();
      });
      $("#mnA", body).oninput = e => { mm.a = e.target.value; save(); $("#mnWas", body).textContent = mm.a; $(".mn-was", body).hidden = !mm.a.trim(); };
      $("#mnB", body).oninput = e => { mm.b = e.target.value; save(); };
      $(".mn-conf", body).onclick = e => { $(".mn-ris", body).hidden = false; e.currentTarget.hidden = true; sfx("flip"); };
      $$(".mn-c", body).forEach((c, i) => { if (M.cap[i]) bindSay($(".mn-say", c), manText(M.cap[i])); });
      bindSay($(".mn-voce .mn-say", body), M.voce.flatMap(x => x.split(/(?<=\.) /)).map(plain));
      const hush = () => $$(".mn-say[aria-pressed=true]", body).forEach(b => b._stop()); stopOnLeave(hush);
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const k = e.target.id.slice(3); $$(".mn-idx [data-c]", body).forEach(b => b.toggleAttribute("aria-current", b.dataset.c === k)); if (k !== "fine") { mm.p = +k; save(); } }), { rootMargin: "-30% 0px -60%" });
        $$(".mn-c", body).forEach(c => io.observe(c)); stopOnLeave(() => io.disconnect());
      }
      upd();
      const m = /^c(\d+)$/.exec(sub || ""); if (m) setTimeout(() => { const el = $("#mnc" + (m[1] - 1), body); if (el) el.scrollIntoView({ block: "start" }); }, 80);
    }
  }
  /* scaffale: tutti i mini manuali, classe per classe */
  const manRow = id => { const s = manSt(id), t = byId[id]; return `<a class="mn-row${s.done === s.n ? " ok" : ""}" href="#/argomento/${id}/manuale${s.done && s.done < s.n ? "/c" + (((mem._man[id] || {}).p || 0) + 1) : ""}"><span><b>${esc(t.titolo)}</b><span>${esc(MN[id].q)}</span></span><small>${s.done === s.n ? (s.bad.length ? `${s.bad.length} da rivedere` : "Completato") : s.done ? `${s.done} di ${s.n} capitoli` : `${manMin(id)} min`}</small></a>`; };
  function pageManuali(c) {
    c = Number(c); setK(C[c] ? c : 0);
    const cl = C[c] ? [c] : [1, 2, 3, 4, 5], met = "metodo-di-studio";
    app.innerHTML = `
      <section class="band"><div class="wrap"><a class="crumb" href="${C[c] ? `#/classe/${c}` : "#/"}">${I.back}${C[c] ? PLC[c] : "Home"}</a>
        <h1>Mini manuali${C[c] ? ` delle ${PL[c]}` : ""}<em>Per studiare a casa: spiegazioni, esempi svolti, errori comuni e domande di controllo</em></h1></div></section>
      <section class="wrap section mn-lib">
        ${MN[met] ? `<div class="mn-shelf"><div class="mn-sh"><h2>Comincia da qui</h2></div>${manRow(met)}</div>` : ""}
        ${cl.map(k => `<div class="mn-shelf" style="${kVars(k)}"><div class="mn-sh"><h2>${C[c] ? "I manuali del programma" : `Classi ${PL[k]}`}</h2><a class="btn small ghost" href="docs/mini-manuali-${PL[k]}.pdf" target="_blank" rel="noopener">${I.doc} Tutti in PDF</a></div>${C[k].temi.filter(id => MN[id]).map(manRow).join("")}</div>`).join("")}
        ${C[c] ? `<a class="btn ghost full" href="#/manuali">Vedi i manuali di tutte le classi</a>` : ""}
      </section>`;
  }
  const manBanner = () => { const ids = Object.keys(MN); if (!ids.length) return ""; const c = lastClass; return `<a class="mn-ban" href="#/manuali${c ? "/" + c : ""}"><span class="mn-bi">${I.read}</span><span><b>Mini manuali di studio</b><span>${c ? `${C[c].temi.filter(id => MN[id]).length} per le ${PL[c]}: ` : ""}spiegazioni complete, esempi svolti, errori comuni e domande per controllare se hai capito.</span></span>${I.arr}</a>`; };

  /* versione da stampare: le risposte sono in fondo, così ci si può mettere alla prova sulla carta */
  function manPrint(t, M) {
    const sol = [], Q = D[t.id] || [];
    return `<section class="mp"><header class="sh-h"><p>Scienze motorie e sportive · Mini manuale · ${esc(classLabel(t.classi))} · Prof. Andrea Bertelli · Liceo Galilei Verona</p><h1>${esc(t.titolo)}</h1></header>
      <div class="sh-box"><h2>${esc(M.domanda)}</h2><p>${inl(M.perche)}</p></div>
      ${M.cap.map((c, i) => `<section class="mp-c"><h2>${i + 1}. ${capT(c.h)}</h2>${c.b.map(b => manBlock(b, sol)).join("")}<p class="mp-q"><b>Fermati e rispondi.</b> ${inl(c.q)}</p></section>`).join("")}
      ${M.breve.length ? `<section class="mp-c"><h2>In breve:</h2><ul>${M.breve.map(x => `<li>${inl(x)}</li>`).join("")}</ul></section>` : ""}
      ${M.parole.length ? `<section class="mp-c"><h2>Le parole da saper definire:</h2><dl class="sh-dl">${M.parole.map(([a, b]) => `<dt>${inl(a)}</dt><dd>${inl(b)}</dd>`).join("")}</dl></section>` : ""}
      <section class="mp-c"><h2>Gli errori più comuni:</h2><table><thead><tr><th>Si sente dire</th><th>In realtà</th></tr></thead><tbody>${M.errori.map(([a, b]) => `<tr><td>${inl(a)}</td><td>${inl(b)}</td></tr>`).join("")}</tbody></table></section>
      <section class="mp-c"><h2>Spiegalo in un minuto:</h2>${M.voce.map(x => `<p>${inl(x)}</p>`).join("")}</section>
      ${Q.length ? `<section class="mp-c"><h2>Le domande dell'interrogazione:</h2>${Q.map(([q, a]) => `<p><b>${esc(q)}</b> ${esc(a)}</p>`).join("")}</section>` : ""}
      <section class="mp-c mp-r"><h2>Risposte:</h2><p><b>Domanda guida.</b> ${inl(M.risposta)}</p><ol>${M.cap.map(c => `<li>${inl(c.a)}</li>`).join("")}</ol>${sol.length ? `<h2>Soluzioni dei casi:</h2><ol>${sol.map(x => `<li>${inl(x.replace(/ \/\/ /g, " "))}</li>`).join("")}</ol>` : ""}</section>
      <section class="mp-c sh-fonti"><h2>Per approfondire:</h2><ul>${M.fonti.map(x => `<li>${inl(x)}</li>`).join("")}</ul></section></section>`;
  }
  function pageStampaMan(ids, tit, back) {
    app.innerHTML = `<section class="wrap pr-bar noprint"><a class="crumb" href="${back}">${I.back}Torna indietro</a>
        <div class="pr-row"><button class="btn" id="prBtn" type="button">${I.print} Stampa o salva in PDF</button><p class="note">Nella finestra di stampa scegli <b>Salva come PDF</b> per tenerlo sul telefono o sul computer.</p></div></section>
      <article class="sheet mp-s"><p class="mn-wait">Preparo le pagine…</p></article>`;
    $("#prBtn").onclick = () => window.print();
    Promise.all(ids.map(loadMan)).then(Ms => {
      const el = $(".mp-s"); if (!el) return;
      el.innerHTML = (tit ? `<section class="mp-cov"><img src="assets/logo-galilei.jpg" alt="Liceo Galilei Verona"><h1>${esc(tit)}</h1><p>Mini manuali di Scienze motorie e sportive</p><ol>${ids.map((id, i) => `<li><b>${esc(byId[id].titolo)}</b><span>${esc(Ms[i].domanda)}</span></li>`).join("")}</ol><p class="mp-by">Prof. Andrea Bertelli, Liceo Statale «Galileo Galilei», Verona</p></section>` : "") + ids.map((id, i) => manPrint(byId[id], Ms[i])).join("") + `<footer class="sh-foot">Studiare Scienze Motorie e Sportive · studiarescienzemotorie.vercel.app</footer>`;
      el.dataset.ready = "1";
    }).catch(() => { const el = $(".mp-s"); if (el) el.innerHTML = "<p>Non riesco a caricare i manuali. Controlla la connessione e riprova.</p>"; });
  }

  /* ================= Router ================= */
  let leaveFns = [];
  function stopOnLeave(fn) { leaveFns.push(fn); }
  /* strumenti comuni passati alle sezioni di assets/pratica.js */
  const PRA = window.PRA, HP = { root, I, byId, C, PL, PLC, LAB, mem, save, sfx, vib, today, setK, kVars, topicClass, topicCard, stopOnLeave, carica, festa: () => confetti(), dire: bindSay };

  function route() {
    leaveFns.forEach(f => f()); leaveFns = [];
    closeViewer();
    const [a, b, c, d] = (location.hash.replace(/^#\/?/, "") || "").split("/").filter(Boolean);
    let navKey = "home";
    if (a === "classi") { pageClassi(); navKey = "classi"; }
    else if (a === "classe") { pageClasse(b); navKey = "classi"; }
    else if (a === "argomento") { pageTopic(b, c, d); navKey = "classi"; }
    else if (a === "sfida") { pageSfida(b); navKey = "sfida"; }
    else if (a === "trofei") { pageTrofei(); navKey = "trofei"; }
    else if (a === "cerca") { pageCerca(b); navKey = "cerca"; }
    else if (a === "orale") { pageOrale(b); navKey = "classi"; }
    else if (a === "fitness" && window.pageFitness) { setK(0); window.pageFitness(app); navKey = ""; if (b === "vo2") setTimeout(() => { const v = $(".fit-vo2"); if (v) { v.classList.add("in"); v.scrollIntoView({ behavior: "smooth", block: "start" }); } }, 150); }
    else if (a === "privacy") { pagePrivacy(); navKey = ""; }
    else if (a === "stampa" && PRA.stampa(app, HP, b)) navKey = "";
    else if (a === "stampa") { const cs = /^classe-([1-5])$/.exec(b || ""); if (cs) { setK(+cs[1]); pageStampaMan(C[cs[1]].temi.filter(id => MN[id]), "Classi " + PL[cs[1]], "#/manuali/" + cs[1]); } else if (c === "manuale" && MN[b] && byId[b]) { setK(topicClass(byId[b])); pageStampaMan([b], "", `#/argomento/${b}/manuale`); } else pageStampa(b); navKey = "classi"; }
    else if (a === "manuali") { pageManuali(b); navKey = "classi"; }
    else if (a === "ripasso") { pageRipasso(); navKey = ""; }
    else if (a === "piano") { pagePiano(b); navKey = ""; }
    else if (a === "glossario") { pageGlossario(b, c); navKey = ""; }
    else if (a === "interrogazione") { pageInterrogazione(b); navKey = ""; }
    else if (a === "sport" || a === "pratica" || a === "uda" || a === "lavagna") { PRA[a](app, HP, b, c, d); navKey = a === "lavagna" ? "sport" : a; }
    else pageHome();
    const cl = a === "classe" || a === "manuali" ? Number(b) : (a === "argomento" || a === "stampa") && byId[b] ? topicClass(byId[b]) : a === "orale" ? 5 : 0;
    root.classList.toggle("printing", a === "stampa");
    $$(".bnav [data-nav]").forEach(x => x.classList.toggle("on", x.dataset.nav === navKey));
    if (window.syncOpts) window.syncOpts();
    $$(".nav [data-nav]").forEach(x => x.classList.toggle("on", x.dataset.nav === navKey || (cl && x.dataset.nav === "c" + cl)));
    app.classList.remove("page"); void app.offsetWidth; app.classList.add("page");
    const t = (a === "argomento" || a === "stampa") && byId[b];
    const pt = PRA.titolo(a, b, c);
    document.title = (t ? t.titolo + " · " : pt ? pt + " · " : "") + "Studiare Scienze Motorie e Sportive";
    const seg = a === "argomento" && c && c !== "studia" && $(".seg-wrap");
    if (seg && !(c === "gioca" && d) && c !== "ripassa") window.scrollTo(0, seg.offsetTop - 62); else window.scrollTo(0, 0);
    updateLvl(); reveal(); tilt();
  }
  window.addEventListener("hashchange", route);
  route();
})();
