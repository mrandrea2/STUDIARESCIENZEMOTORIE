/* =========================================================
   TRE SEZIONI: Unità di apprendimento (#/uda), Laboratorio pratico (#/pratica), Sport (#/sport)
   Dati: data/uda.js, data/pratica.js, data/esercizi.js, data/sport-*.js · Disegni: assets/figure.js, assets/campi.js
   Stile: assets/sezioni.css. app.js chiama PRA.<pagina>(app, H, ...) passando gli strumenti comuni (H).
   Tutto quello che lo studente scrive resta nel browser (mem._tst, mem._esp, mem._uda, mem._sp).
   ========================================================= */
window.PRA = (function () {
  "use strict";
  const S = window.SPORT, P = window.PRATICA, E = window.ESERCIZI, Z = window.ZONE, U = window.UDA;
  const FIG = window.FIG, CAMPI = window.CAMPI;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const by = (a, k, id = "id") => a.find(x => x[id] === k);
  const num = v => { v = String(v == null ? "" : v).trim().replace(",", "."); return v === "" ? NaN : parseFloat(v); };
  const f1 = v => (Math.round(v * 10) / 10).toLocaleString("it-IT"), f0 = v => Math.round(v).toLocaleString("it-IT"), f2 = v => (Math.round(v * 100) / 100).toLocaleString("it-IT");
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
  let H = {};
  const band = (o) => `<section class="band pr-band"><div class="wrap">
      <a class="crumb" href="${o.back[0]}">${H.I.back}${esc(o.back[1])}</a>
      <div class="pr-hd${o.fig ? " has" : ""}"><div><h1>${esc(o.t)}<em>${esc(o.s)}</em></h1>${o.cta || ""}</div>${o.fig ? `<div class="pr-fig">${o.fig}</div>` : ""}</div>
    </div></section>`;
  const jump = l => `<div class="lab-jump pr-jump" role="group" aria-label="Vai alla sezione">${l.map(([id, t]) => `<button type="button" data-go="${id}">${esc(t)}</button>`).join("")}</div>`;
  const bindJump = r => $$("[data-go]", r).forEach(b => b.onclick = () => { const el = document.getElementById(b.dataset.go); if (el) { el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); el.focus({ preventScroll: true }); } });
  const sec = (id, t, body, sub) => `<section class="wrap section pr-sec" id="${id}" tabindex="-1"><h2>${esc(t)}</h2>${sub ? `<p class="pr-sub">${esc(sub)}</p>` : ""}${body}</section>`;
  const topicLinks = ids => ids.map(id => H.byId[id]).filter(Boolean).map(t => `<a class="pr-tp" href="#/argomento/${t.id}">${esc(t.titolo)}</a>`).join("");
  const store = k => (H.mem[k] = H.mem[k] || {});

  /* =================== SPORT =================== */
  const sportTile = s => `<a class="sp-tile" style="--sc:${s.col}" href="#/sport/${s.id}">${CAMPI[s.campo]}<b>${esc(s.n)}</b><span>${esc(s.fr)}</span></a>`;
  const TIPO = { i: ["individuali", "Sport individuali", "Dalla corsa al parkour: tu contro il tempo, la misura, un avversario o i tuoi limiti di ieri."], s: ["squadra", "Sport di squadra", "Spazio, compagni, avversari e una palla o un disco da gestire insieme."] };
  /* gli individuali sono tanti: si dividono in famiglie (l'ordine vale anche per precedente e successivo) */
  const GRUPPI = [["Atletica e nuoto", ["corse", "salti", "lanci", "nuoto"]], ["Sport di racchetta", ["tennis", "badminton", "pickleball"]], ["Combattimento e difesa", ["judo", "scherma", "kungfu", "kravmaga"]], ["Corpo libero e forza", ["ginnastica", "parkour", "calisthenics", "pesistica", "crossfit"]], ["All'aperto e benessere", ["orienteering", "nordicwalking", "rieducazione"]]];
  const inOrdine = t => t === "i" ? [...GRUPPI.flatMap(g => g[1]).map(id => by(S, id)).filter(Boolean), ...S.filter(x => x.tipo === "i" && !GRUPPI.some(g => g[1].includes(x.id)))] : S.filter(x => x.tipo === t);
  function pageSport(app, h, b) {
    H = h; const s = by(S, b);
    if (s) return pageUnoSport(app, s);
    const tipi = b === "individuali" ? ["i"] : b === "squadra" ? ["s"] : ["i", "s"];
    tinta("#2B7A1F");
    app.innerHTML = band({ back: ["#/", "Home"], t: tipi.length === 1 ? TIPO[tipi[0]][1] : "Sport", s: "Regole essenziali, progressioni didattiche, esercizi, percorsi e un po' di storia",
      cta: `<div class="pr-seg"><a href="#/sport"${tipi.length === 2 ? ' aria-current="page"' : ""}>Tutti</a><a href="#/sport/individuali"${b === "individuali" ? ' aria-current="page"' : ""}>Individuali</a><a href="#/sport/squadra"${b === "squadra" ? ' aria-current="page"' : ""}>Di squadra</a></div>` })
      + tipi.map(t => `<section class="wrap section pr-sec"><h2>${TIPO[t][1]}</h2><p class="pr-sub">${TIPO[t][2]}</p>${t === "i" ? GRUPPI.map(([g, l]) => `<h3 class="sp-gr">${g}</h3><div class="sp-grid">${l.map(id => sportTile(by(S, id))).join("")}</div>`).join("") : `<div class="sp-grid">${inOrdine(t).map(sportTile).join("")}</div>`}</section>`).join("");
  }
  const tempoCircuito = t => {
    let m = /(\d+) secondi di lavoro, (\d+) di recupero, (\d+) giri/.exec(t); if (m) return { l: +m[1], r: +m[2], g: +m[3] };
    m = /(\d+) minuti per (?:stazione|corsia)(?:, (\d+) giri)?/.exec(t); return m ? { l: m[1] * 60, r: 20, g: +(m[2] || 1) } : null;
  };
  /* disposizione delle stazioni in palestra */
  function mappa(st) {
    const n = st.length, top = Math.ceil(n / 2), pos = st.map((_, i) => i < top ? [400 / top * (i + .5), 44] : [400 / (n - top) * (n - i - .5), 150]);
    const righe = t => { const w = t.split(" "), r = [""]; w.forEach(x => { if ((r[r.length - 1] + " " + x).trim().length > 15 && r[r.length - 1]) r.push(x); else r[r.length - 1] = (r[r.length - 1] + " " + x).trim(); }); return r.slice(0, 2); };
    const fr = pos.map((p, i) => { const q = pos[(i + 1) % n]; if (Math.abs(q[0] - p[0]) < 2) { const o = i < top ? 1 : -1, x = p[0] + o * 54; return `<path class="cp-l cp-h" d="M${p[0] + o * 21} ${p[1]}H${x}V${q[1]}H${q[0] + o * 24}"/><path class="cp-d" d="M${q[0] + o * 18} ${q[1]}l${o * 10} -5v10Z"/>`; } const L = Math.hypot(q[0] - p[0], q[1] - p[1]), u = (q[0] - p[0]) / L, v = (q[1] - p[1]) / L, a = 21, ax = q[0] - u * a, ay = q[1] - v * a; return `<path class="cp-l cp-h" d="M${p[0] + u * a} ${p[1] + v * a}L${ax} ${ay}"/><path class="cp-d" d="M${ax + u * 3} ${ay + v * 3}L${ax - u * 7 - v * 5} ${ay - v * 7 + u * 5}L${ax - u * 7 + v * 5} ${ay - v * 7 - u * 5}Z"/>`; }).join("");
    return `<svg class="cp sp-map" viewBox="0 0 400 214" aria-hidden="true"><rect class="cp-l" x="2" y="2" width="396" height="210" rx="6"/>${fr}${pos.map((p, i) => `<circle class="cp-p" cx="${p[0]}" cy="${p[1]}" r="16"/><text class="cp-t cp-k" x="${p[0]}" y="${p[1] + 5}" text-anchor="middle">${i + 1}</text>${righe(st[i][0]).map((r, j) => `<text class="cp-t" x="${p[0]}" y="${p[1] + 33 + j * 14}" text-anchor="middle">${esc(r)}</text>`).join("")}`).join("")}</svg>`;
  }
  const titoli = s => ({ reg: "Regole essenziali", casi: "Che cosa fischi?", casiS: "Sei l'arbitro. Decidi, poi apri e controlla.", ...s.et });
  function pageUnoSport(app, s) {
    const et = titoli(s);
    tinta(s.col);
    const sp = store("_sp"), t = TIPO[s.tipo], lista = inOrdine(s.tipo), i = lista.indexOf(s), pr = lista[i - 1], nx = lista[i + 1], tc = tempoCircuito(s.per.tempo);
    app.innerHTML = band({ back: ["#/sport/" + t[0], t[1]], t: s.n, s: s.fr, fig: CAMPI[s.campo], cta: `<div class="cta-row"><a class="btn white" href="#/stampa/sport-${s.id}">${H.I.print} Stampa la scheda</a></div>` })
      + `<div class="wrap">${jump([["s-regole", et.reg.split(" ")[0]], ["s-fond", "Fondamentali"], ["s-prog", "Progressione"], ["s-ese", "Esercizi"], ["s-per", "Percorso"], ["s-casi", et.casi], ["s-sto", "Storia"]])}</div>`
      + `<section class="wrap section pr-sec"><p class="sp-idea">${esc(s.idea)}</p><dl class="sp-num">${s.num.map(([v, l]) => `<div><dt>${esc(v)}</dt><dd>${esc(l)}</dd></div>`).join("")}</dl></section>`
      + sec("s-regole", et.reg, `${s.nov ? `<p class="sp-nov"><b>Che cosa è cambiato.</b> ${esc(s.nov)}</p>` : ""}<dl class="sp-reg">${s.reg.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>`)
      + sec("s-fond", "Fondamentali", `<div class="sp-fond">${s.fond.map(([a, b, c]) => `<div><h3>${esc(a)}</h3><p>${esc(b)}</p><p class="err"><b>Errore tipico:</b> ${esc(c)}</p></div>`).join("")}</div>`)
      + sec("s-prog", "Progressione didattica", `<ol class="sp-prog">${s.prog.map((p, k) => `<li class="${(sp[s.id] || 0) > k ? "ok" : ""}"><div class="pg-n" aria-hidden="true">${k + 1}</div><div><h3>${esc(p.t)}</h3><p class="pg-ob">${esc(p.ob)}</p><ul class="pg-e">${p.es.map(e => `<li>${esc(e)}</li>`).join("")}</ul><p class="pg-ok"><b>Vai avanti quando:</b> ${esc(p.ok.charAt(0).toLowerCase() + p.ok.slice(1))}</p><button class="btn small ghost" type="button" data-pg="${k + 1}" aria-pressed="${(sp[s.id] || 0) > k}">${(sp[s.id] || 0) > k ? "Tappa raggiunta" : "Ci sono arrivato"}</button></div></li>`).join("")}</ol>`, "Cinque tappe, dalla più semplice alla partita. Passa alla successiva solo quando riesci in quella che stai facendo.")
      + sec("s-ese", "Esercizi", `<div class="sp-ese pr-col">${s.ese.map(e => `<div class="pr-box"><h3>${esc(e.n)}</h3><p class="pr-meta">${esc(e.org)}, ${esc(e.q)}</p><p>${esc(e.c)}</p><dl class="fd"><div><dt>Più facile</dt><dd>${esc(e.f)}</dd></div><div><dt>Più difficile</dt><dd>${esc(e.d)}</dd></div></dl></div>`).join("")}</div>`)
      + sec("s-per", "Percorso a stazioni", `<div class="sp-per"><div class="sp-mapw">${mappa(s.per.st)}</div><div><h3>${esc(s.per.t)}</h3><p><b>Materiale:</b> ${esc(s.per.mat)}.</p><p><b>Tempi:</b> ${esc(s.per.tempo)}.</p><ol class="sp-st">${s.per.st.map(([a, b]) => `<li><b>${esc(a)}.</b> ${esc(b)}</li>`).join("")}</ol>${tc ? `<button class="btn grad" type="button" id="perGo">${H.I.play} Avvia il timer</button>` : ""}</div></div>`)
      + sec("s-casi", et.casi, `<div class="sp-casi">${s.casi.map(([q, r]) => `<details><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join("")}</div>`, et.casiS)
      + `<section class="wrap section pr-sec"><p class="sp-sic"><b>In sicurezza.</b> ${esc(s.sic)}</p></section>`
      + sec("s-sto", "Storia e collegamenti", `<div class="sp-sto"><ol>${s.sto.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ol><div class="sp-lega"><h3>Spunti per le altre materie</h3><dl>${s.lega.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></div></div>`)
      + `<section class="wrap section pr-sec"><h2>Collega alla teoria</h2><div class="pr-tps">${topicLinks(s.temi)}</div><p class="pr-src"><b>Fonti:</b> ${s.fonti.map(esc).join("; ")}.</p>
        <nav class="near">${pr ? `<a href="#/sport/${pr.id}">${H.I.back}<span><small>Precedente</small><b>${esc(pr.n)}</b></span></a>` : "<span></span>"}${nx ? `<a class="nx" href="#/sport/${nx.id}"><span><small>Successivo</small><b>${esc(nx.n)}</b></span>${H.I.arr}</a>` : ""}</nav></section>`;
    bindJump(app);
    $$("[data-pg]", app).forEach(b => b.onclick = () => { const k = +b.dataset.pg; sp[s.id] = (sp[s.id] || 0) >= k ? k - 1 : k; H.save(); H.sfx(sp[s.id] >= k ? "ok" : "tap"); $$("[data-pg]", app).forEach(x => { const on = sp[s.id] >= +x.dataset.pg; x.closest("li").classList.toggle("ok", on); x.setAttribute("aria-pressed", on); x.textContent = on ? "Tappa raggiunta" : "Ci sono arrivato"; }); });
    if (tc) $("#perGo").onclick = () => timer({ n: s.per.t, st: s.per.st.map(([a, b]) => ({ n: a, d: b })), ...tc });
  }

  /* =================== TIMER A STAZIONI =================== */
  function timer(o) {
    const seq = [{ k: "via", n: "Preparati", s: 10, i: 0 }];
    for (let g = 0; g < o.g; g++) o.st.forEach((x, i) => { seq.push({ k: "lav", n: x.n, d: x.d, fig: x.fig, s: o.l, i, g }); if (!(g === o.g - 1 && i === o.st.length - 1)) seq.push({ k: "rec", n: "Recupero", s: o.r, i: (i + 1) % o.st.length, g }); });
    const el = document.createElement("div"); el.className = "tm"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Timer: " + o.n);
    document.body.appendChild(el); document.body.classList.add("tm-on"); const prev = document.activeElement;
    let c = 0, rest = seq[0].s * 1000, end = performance.now() + rest, on = true, last = 99, iv = 0, lock = null, alive = true;
    const wake = async () => { try { lock = navigator.wakeLock && await navigator.wakeLock.request("screen"); } catch (e) { lock = null; } };
    const draw = () => {
      const x = seq[c], nx = seq.slice(c + 1).find(y => y.k === "lav"), cur = x.k === "lav" ? x : nx;
      el.dataset.k = x.k;
      el.innerHTML = `<div class="tm-top"><span>${esc(o.n)}</span><button type="button" class="tm-x" aria-label="Chiudi il timer">Chiudi</button></div>
        <div class="tm-mid"><p class="tm-st">${x.k === "lav" ? `Giro ${x.g + 1} di ${o.g}, stazione ${x.i + 1} di ${o.st.length}` : x.k === "rec" ? "Recupera e spostati" : "Si parte tra"}</p>
          <div class="tm-n" aria-live="off">0</div><h2>${esc(x.k === "lav" ? x.n : cur ? cur.n : "")}</h2>
          ${cur && cur.fig ? `<div class="tm-fig">${FIG(cur.fig)}</div>` : ""}${cur && cur.d ? `<p class="tm-d">${esc(cur.d)}</p>` : ""}</div>
        <div class="tm-bar"><i></i></div>
        <div class="tm-b"><button type="button" data-a="pre">Indietro</button><button type="button" data-a="pp" class="main">${on ? "Pausa" : "Riprendi"}</button><button type="button" data-a="nx">Avanti</button></div>`;
      $(".tm-x", el).onclick = chiudi;
      $("[data-a=pre]", el).onclick = () => vai(Math.max(0, c - 1)); $("[data-a=nx]", el).onclick = () => vai(c + 1);
      $("[data-a=pp]", el).onclick = () => { if (on) { rest = end - performance.now(); on = false; } else { end = performance.now() + rest; on = true; } $("[data-a=pp]", el).textContent = on ? "Pausa" : "Riprendi"; };
      paint();
    };
    const paint = () => { const r = on ? end - performance.now() : rest, s = Math.max(0, Math.ceil(r / 1000)), n = $(".tm-n", el); if (!n) return; n.textContent = s >= 100 ? mmss(s) : s; $(".tm-bar i", el).style.transform = `scaleX(${Math.max(0, Math.min(1, r / (seq[c].s * 1000)))})`; if (on && s !== last) { if (s <= 3 && s > 0) H.sfx("tick"); last = s; } };
    const vai = k => {
      if (k >= seq.length) { fine(); return; }
      c = k; rest = seq[c].s * 1000; end = performance.now() + rest; last = 99; if (seq[c].k === "lav") { H.sfx("ok"); H.vib(200); } else { H.sfx("flip"); H.vib([80, 60, 80]); } draw();
    };
    const tick = () => { if (on) { if (performance.now() >= end) vai(c + 1); else paint(); } };
    const fine = () => { clearInterval(iv); H.sfx("win"); el.dataset.k = "fin"; const tot = o.g * o.st.length * o.l; el.innerHTML = `<div class="tm-mid"><h2>Finito</h2><p class="tm-d">${o.g} ${o.g === 1 ? "giro" : "giri"} da ${o.st.length} stazioni: ${mmss(tot)} di lavoro effettivo. Cammina due minuti e bevi.</p></div><div class="tm-b"><button type="button" class="main tm-x">Chiudi</button></div>`; $(".tm-x", el).onclick = chiudi; $(".tm-x", el).focus(); };
    const chiudi = () => { if (!alive) return; alive = false; clearInterval(iv); document.removeEventListener("keydown", key); try { lock && lock.release(); } catch (e) { /* già rilasciato */ } el.remove(); document.body.classList.remove("tm-on"); if (prev && prev.focus) prev.focus(); };
    const key = e => { if (e.key === "Escape") chiudi(); else if (e.key === "Tab") { const f = $$("button", el); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } };
    document.addEventListener("keydown", key); H.stopOnLeave(chiudi);
    wake(); draw(); $("[data-a=pp]", el).focus(); iv = setInterval(tick, 100);
  }

  /* =================== LABORATORIO PRATICO =================== */
  const esp = () => Object.keys(H.LAB || {}).filter(id => H.byId[id]).map(id => ({ t: H.byId[id], l: H.LAB[id].filter(x => x.t === "esperienza") })).filter(x => x.l.length);
  const SEZ = () => [
    ["circuiti", "Circuiti con il timer", `${P.circuiti.length} pronti, oppure lo crei tu: scegli zona, tempo e livello.`, FIG(by(E, "squat").g)],
    ["test", "Test fisici", `${P.test.length} prove con protocollo, calcolo e registro dei risultati.`, FIG(by(E, "skip").g.slice(0, 1).concat(by(E, "squatjump").g[1]))],
    ["esercizi", "Esercizi", `${E.length} esercizi disegnati, con la versione più facile e quella più difficile.`, FIG(by(E, "rotazione").g)],
    ["esercitazioni", "Esercitazioni", `${P.lab.length} esperimenti in palestra: ipotesi, dati, grafico, conclusioni.`, FIG([by(E, "unpiede").g[0], by(E, "stella").g[1]])]
  ];
  const tinta = k => { H.setK(0); H.root.style.setProperty("--k", k); };
  function pagePratica(app, h, b, c) {
    H = h; tinta("#5B3FE0");
    if (b === "test") return pTest(app, c);
    if (b === "esercizi") return pEsercizi(app, c);
    if (b === "circuiti") return pCircuiti(app, c);
    if (b === "esercitazioni") { const l = by(P.lab, c); return l ? pLab(app, l) : pLabs(app); }
    if (b === "esperienze") return pEsperienze(app);
    const reg = Object.entries(store("_tst")).filter(([, v]) => v.length);
    app.innerHTML = band({ back: ["#/", "Home"], t: "Laboratorio pratico", s: "Test, esercizi, circuiti ed esperimenti da fare in palestra o a casa" })
      + `<section class="wrap section pr-sec"><div class="pr-doors pr-col">${SEZ().map(([k, t, d, f]) => `<a class="pr-box pr-door" href="#/pratica/${k}">${f}<b>${t}</b><span>${d}</span></a>`).join("")}</div></section>`
      + sec("p-prima", "Prima di cominciare", `<ul class="pr-check"><li><b>Riscaldati almeno 8-10 minuti.</b> Prima muovi tutto il corpo, poi le articolazioni che userai, infine il gesto a ritmo crescente.</li><li><b>Fermati se senti dolore,</b> capogiri, fiato che non torna o dolore al petto. Avvisa subito l'insegnante o un adulto.</li><li><b>Hai un infortunio, una malattia o prendi farmaci?</b> Parlane prima con l'insegnante o con il medico.</li><li><b>Spazio libero e scarpe allacciate.</b> Acqua vicino, niente anelli e orologi.</li></ul>`)
      + (reg.length ? sec("p-reg", "Il mio registro", `<div class="rg-l">${reg.map(([k, v]) => { const t = by(P.test, k, "k"); return t ? `<a href="#/pratica/test/${k}"><b>${esc(t.n)}</b><span>${val(t, v[v.length - 1].v)}</span><small>${data(v[v.length - 1].d)}, ${v.length} ${v.length === 1 ? "prova" : "prove"}</small></a>` : ""; }).join("")}</div>`, "I risultati restano solo su questo dispositivo.") : "")
      + sec("p-esp", "Esperienze legate agli argomenti", `<p class="pr-sub">Ogni argomento ha anche le sue attività pratiche, spiegate passo per passo.</p><div class="pr-bs"><a class="btn ghost" href="#/pratica/esperienze">Vedi le ${esp().reduce((a, x) => a + x.l.length, 0)} esperienze</a> <a class="btn ghost" href="#/fitness">Il mio profilo fisico</a></div>`);
  }
  const ptabs = k => `<div class="pr-seg pr-seg-s">${[["circuiti", "Circuiti"], ["test", "Test"], ["esercizi", "Esercizi"], ["esercitazioni", "Esercitazioni"]].map(([a, t]) => `<a href="#/pratica/${a}"${a === k ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</div>`;
  const BK = ["#/pratica", "Laboratorio pratico"];

  /* ---------- Test ---------- */
  const val = (t, v) => t.ris.tempo ? mmss(v) + " min" : `${f1(v)}${t.ris.u ? " " + t.ris.u : ""}`;
  const data = d => d.split("-").reverse().map(x => x.replace(/^0/, "")).slice(0, 2).join("/");
  const FASI = {
    ruffier: [[0, "eccellente"], [5, "buono"], [10, "nella media"], [15, "da migliorare"], [999, "basso: ripeti la prova e, se si conferma, parlane con l'insegnante o con il medico"]],
    harvard: [[54.9, "da migliorare"], [64.9, "sotto la media"], [79.9, "nella media"], [89.9, "buono"], [999, "eccellente"]]
  };
  const CALC = {
    bronco: { c: [], f: (v, r) => r > 100 ? { t: `Velocità media: <b>${f1(1200 / r * 3.6)} km/h</b>. A questo ritmo copri 200 metri in <b>${f0(200 / (1200 / r))} secondi</b>.` } : null },
    yoyo: { c: [], f: (v, r) => r > 0 ? { t: `VO₂max stimato: <b>${f1(r * .0084 + 36.4)} ml/kg/min</b> (formula di Bangsbo).` } : null },
    ruffier: { c: [["p1", "P1, battito a riposo", "es. 72"], ["p2", "P2, subito dopo", "es. 130"], ["p3", "P3, dopo 1 minuto", "es. 90"]], f: v => { if (![v.p1, v.p2, v.p3].every(x => x > 30 && x < 230)) return null; const i = (v.p1 + v.p2 + v.p3 - 200) / 10; return { v: i, t: `Indice: <b>${f1(i)}</b>, ${FASI.ruffier.find(([m]) => i <= m)[1]}.` }; } },
    harvard: { c: [["d", "Durata in secondi", "max 300"], ["a", "Battiti da 1' a 1'30\"", "es. 65"], ["b", "Battiti da 2' a 2'30\"", "es. 55"], ["c", "Battiti da 3' a 3'30\"", "es. 48"]], f: v => { if (!(v.d > 0 && v.d <= 300 && v.a > 10 && v.b > 10 && v.c > 10)) return null; const i = v.d * 100 / (2 * (v.a + v.b + v.c)); return { v: i, t: `Indice: <b>${f0(i)}</b>, ${FASI.harvard.find(([m]) => i <= m)[1]}.` }; } },
    rm: { c: [["k", "Carico sollevato (kg)", "es. 40"], ["n", "Ripetizioni", "da 2 a 10"]], f: v => { if (!(v.k > 0 && v.n >= 1 && v.n <= 10)) return v.n > 10 ? { t: "Con più di 10 ripetizioni la stima non è affidabile: aumenta un po' il carico." } : null; const m = v.n === 1 ? v.k : (v.k * (1 + v.n / 30) + v.k * 36 / (37 - v.n)) / 2; return { v: m, t: `Massimale stimato: <b>${f1(m)} kg</b>. Per la forza resistente (60%): ${f1(m * .6)} kg. Per crescere in forza (75-80%): da ${f1(m * .75)} a ${f1(m * .8)} kg.` }; } },
    rast: { c: [["m", "Massa corporea (kg)", "es. 62"], ["t1", "Sprint 1 (s)", "es. 5,4"], ["t2", "Sprint 2 (s)", ""], ["t3", "Sprint 3 (s)", ""], ["t4", "Sprint 4 (s)", ""], ["t5", "Sprint 5 (s)", ""], ["t6", "Sprint 6 (s)", ""]], f: v => { const t = [1, 2, 3, 4, 5, 6].map(i => v["t" + i]); if (!(v.m > 20) || !t.every(x => x > 3 && x < 15)) return null; const p = t.map(x => v.m * 1225 / x ** 3), mx = Math.max(...p), mn = Math.min(...p); return { v: mx, t: `Potenza massima <b>${f0(mx)} W</b>, minima ${f0(mn)} W, media ${f0(p.reduce((a, b) => a + b) / 6)} W. Calo: <b>${f0((mx - mn) / mx * 100)}%</b>.` }; } },
    righello: { c: [["a", "Prova 1 (cm)", "es. 18"], ["b", "Prova 2", ""], ["c", "Prova 3", ""], ["d", "Prova 4", ""], ["e", "Prova 5", ""]], f: v => { const x = [v.a, v.b, v.c, v.d, v.e]; if (!x.every(y => y > 0 && y <= 40)) return null; const m = x.sort((a, b) => a - b).slice(1, 4).reduce((a, b) => a + b) / 3; return { v: m, t: `Media: <b>${f1(m)} cm</b>, cioè un tempo di reazione di circa <b>${f0(Math.sqrt(2 * m / 981) * 1000)} millisecondi</b>.` }; } }
  };
  const fascia = (k, sex) => { const f = P.fasce[k], s = f[sex], n = f.nomi.length; return f.nomi.map((x, i) => { const u = f.u ? " " + f.u : ""; let r; if (f.basso) r = i === 0 ? `meno di ${f1(s[0])}${u}` : i === n - 1 ? `oltre ${f1(s[n - 2])}${u}` : `da ${f1(s[i - 1])} a ${f1(s[i])}${u}`; else r = i === 0 ? `da ${f1(s[0])}${u} in su` : i === n - 1 ? `meno di ${f1(s[n - 2])}${u}` : `da ${f1(s[i])} a meno di ${f1(s[i - 1])}${u}`; return [x, r]; }); };
  const inFascia = (k, sex, v) => { const f = P.fasce[k], s = f[sex]; let i = 0; if (f.basso) while (i < 4 && v >= s[i]) i++; else while (i < 4 && v < s[i]) i++; return i; };
  function storico(t) {
    const l = store("_tst")[t.k] || []; if (!l.length) return "";
    const u = l.slice(-6).reverse(), best = t.ris.basso ? Math.min(...l.map(x => x.v)) : Math.max(...l.map(x => x.v)), z = l[l.length - 1], p = l[l.length - 2];
    const d = p ? z.v - p.v : 0, su = p && d !== 0 ? (t.ris.basso ? d < 0 : d > 0) : null;
    return `<div class="st-h"><h4>Il mio registro</h4><ul class="st-b">${u.map(x => `<li><span>${data(x.d)}</span><b>${val(t, x.v)}</b>${x.v === best ? "<em>migliore</em>" : ""}</li>`).join("")}</ul><p>${p ? `${d === 0 ? "Uguale alla volta prima." : su ? "Meglio della volta prima." : "Un po' sotto la volta prima: succede, guarda l'andamento."}` : ""}</p><button class="st-del" type="button" data-del>Togli l'ultimo risultato</button></div>`;
  }
  function testCard(t, open) {
    const k = t.calc && CALC[t.calc], sex = (H.mem._pref || {}).sesso || "F";
    return `<details class="pr-box pr-tst" id="t-${t.k}" data-k="${t.k}" data-z="${t.z}"${open ? " open" : ""}><summary><span><b>${esc(t.n)}</b><small>${P.capacita[t.z]}</small></span></summary>
      <div class="tst-g"><div>
        <p class="pr-meta">Materiale: ${esc(t.mat)}. Organizzazione: ${esc(t.org)}.</p>
        <ol>${t.come.map(x => `<li>${esc(x)}</li>`).join("")}</ol>
        <p><b>Che cosa falsa la prova.</b> ${esc(t.falsa)}</p></div>
      <div class="tst-r"><p>${esc(t.leggi)}</p>
        ${k && k.c.length ? `<div class="tst-c">${k.c.map(([id, l, ph]) => `<label>${esc(l)}<input inputmode="decimal" data-c="${id}" placeholder="${esc(ph)}" autocomplete="off"></label>`).join("")}</div>` : ""}
        ${t.fascia ? `<div class="tst-sx" role="group" aria-label="Fasce di riferimento">${[["F", "Ragazze"], ["M", "Ragazzi"]].map(([a, b]) => `<button type="button" data-sx="${a}" aria-pressed="${a === sex}">${b}</button>`).join("")}</div><div data-fs></div>` : ""}
        <div class="tst-s">${t.ris.auto ? "" : `<label>${esc(t.ris.l)}${t.ris.u ? ` (${esc(t.ris.u)})` : ""}<input inputmode="${t.ris.tempo ? "text" : "decimal"}" data-v placeholder="${t.ris.tempo ? "es. 5:20" : ""}" autocomplete="off"></label>`}<button class="btn white" type="button" data-sv>Salva nel registro</button></div>
        <p class="tst-o" data-o role="status"></p>
        <div data-st>${storico(t)}</div>
        <p class="pr-links">${t.fit ? `<a href="#/fitness">Confronta con le fasce del profilo fisico</a>` : ""}${t.vo ? `<a href="#/fitness/vo2">Calcola il VO₂max</a>` : ""}${t.k === "verticale" ? `<a href="#/argomento/teoria-dellallenamento/lab">Strumento del tempo di volo</a>` : ""}</p>
        <div class="pr-tps">${topicLinks(t.temi)}</div></div></div></details>`;
  }
  function bindTest(el) {
    const t = by(P.test, el.dataset.k, "k"), k = t.calc && CALC[t.calc]; let auto = NaN, sex = (H.mem._pref || {}).sesso || "F";
    const inp = $("[data-v]", el), out = $("[data-o]", el), fs = $("[data-fs]", el);
    const legge = () => { if (!inp) return auto; const s = inp.value.trim(); if (t.ris.tempo) { if (s.includes(":")) { const [m, x] = s.split(":"); return num(m) * 60 + (num(x) || 0); } const v = num(s); return v < 30 ? v * 60 : v; } return num(s); };
    const fdraw = v => { if (!fs) return; const i = v === v ? inFascia(t.fascia, sex, v) : -1; fs.innerHTML = `<table class="tst-t"><tbody>${fascia(t.fascia, sex).map(([a, b], j) => `<tr${j === i ? ' class="me"' : ""}><th>${a}</th><td>${b}</td></tr>`).join("")}</tbody></table><small>${esc(P.fasce[t.fascia].fonte)}. Servono per orientarti, non danno un voto.</small>`; };
    const calc = () => { const r = legge(); fdraw(r); if (!k) return; const v = {}; $$("[data-c]", el).forEach(x => v[x.dataset.c] = num(x.value)); const q = k.f(v, r); auto = q && q.v != null ? q.v : NaN; if (q && q.v != null && inp && t.ris.calcola) inp.value = f1(q.v); out.innerHTML = q ? q.t : ""; };
    $$("input", el).forEach(x => x.addEventListener("input", calc)); fdraw(NaN);
    $$("[data-sx]", el).forEach(x => x.onclick = () => { sex = x.dataset.sx; (H.mem._pref = H.mem._pref || {}).sesso = sex; H.save(); $$("[data-sx]", el).forEach(y => y.setAttribute("aria-pressed", y === x)); fdraw(legge()); });
    const st = () => { $("[data-st]", el).innerHTML = storico(t); const d = $("[data-del]", el); if (d) d.onclick = () => { const a = store("_tst"); a[t.k].pop(); if (!a[t.k].length) delete a[t.k]; H.save(); st(); }; };
    $("[data-sv]", el).onclick = () => { calc(); const v = t.ris.auto ? auto : legge(); if (!(v === v) || (!["sit", "spalla", "ruffier"].includes(t.k) && v <= 0)) { out.textContent = t.ris.auto ? "Compila tutti i dati qui sopra, poi salva." : "Scrivi il risultato, poi salva."; const f = $("input", el); if (f) f.focus(); return; } const a = store("_tst"); (a[t.k] = a[t.k] || []).push({ d: H.today(), v: Math.round(v * 100) / 100 }); a[t.k] = a[t.k].slice(-30); H.save(); H.sfx("ok"); if (!k) out.textContent = "Salvato. Resta solo su questo dispositivo."; st(); };
    st();
  }
  const chips = (o, on) => `<div class="pr-chips" role="group" aria-label="Filtra">${[["", "Tutti"], ...Object.entries(o)].map(([k, t]) => `<button type="button" data-f="${k}" aria-pressed="${k === (on || "")}">${esc(t)}</button>`).join("")}</div>`;
  const bindChips = app => $$("[data-f]", app).forEach(b => b.onclick = () => { $$("[data-f]", app).forEach(x => x.setAttribute("aria-pressed", x === b)); $$("[data-z]", app).forEach(x => x.hidden = !!b.dataset.f && x.dataset.z !== b.dataset.f); H.sfx("tap"); });
  function pTest(app, c) {
    const sel = by(P.test, c, "k"), z = P.capacita[c] ? c : "";
    app.innerHTML = band({ back: BK, t: "Test fisici", s: "Misura, calcola, salva e confronta con te stesso", cta: ptabs("test") })
      + `<section class="wrap section pr-sec">${chips(P.capacita, z)}<div class="pr-tests pr-zone">${P.test.map(t => testCard(t, t === sel)).join("")}</div><p class="note">Un test vale se lo fai sempre nello stesso modo: stesso posto, stesse scarpe, stesso riscaldamento. Riprovalo dopo 6-8 settimane.</p></section>`;
    bindChips(app); $$(".pr-tst", app).forEach(bindTest); if (z) $(`[data-f="${z}"]`, app).click();
    if (sel) setTimeout(() => { const e = $("#t-" + sel.k); if (e) e.scrollIntoView({ block: "start" }); }, 60);
  }

  /* ---------- Esercizi ---------- */
  function pEsercizi(app, c) {
    app.innerHTML = band({ back: BK, t: "Esercizi", s: "Guarda la figura, leggi l'errore da evitare, scegli la versione giusta per te", cta: ptabs("esercizi") })
      + `<section class="wrap section pr-sec">${chips(Z)}<div class="ex-grid pr-zone">${E.map(e => `<article class="pr-box ex" id="e-${e.id}" data-z="${e.z}"><div class="ex-f">${FIG(e.g)}</div><h3>${esc(e.n)}</h3><p class="pr-meta">${esc(e.q)}${e.a ? `. Serve: ${esc(e.a)}` : ""}</p><p>${esc(e.c)}</p><p class="err"><b>Evita:</b> ${esc(e.e)}</p><details><summary>Che cosa allena e varianti</summary><p>${esc(e.m)}</p><dl class="fd"><div><dt>Più facile</dt><dd>${esc(e.f)}</dd></div><div><dt>Più difficile</dt><dd>${esc(e.d)}</dd></div></dl></details></article>`).join("")}</div></section>`;
    bindChips(app); if (Z[c]) $(`[data-f="${c}"]`, app).click();
    if (by(E, c)) setTimeout(() => { const e = $("#e-" + c); if (e) e.scrollIntoView({ block: "center" }); }, 60);
  }

  /* ---------- Circuiti ---------- */
  const LIV = { inizio: ["Comincio adesso", 25, 35, 2], medio: ["Mi alleno un po'", 35, 25, 3], alto: ["Mi alleno spesso", 45, 15, 3] };
  const durata = (n, l, r, g) => n * g * (l + r) - r + 10;
  function pCircuiti(app, c) {
    const pre = by(P.circuiti, c); let st, l, r, g, nome;
    app.innerHTML = band({ back: BK, t: "Circuiti con il timer", s: "Scegli un circuito pronto o crealo: il timer ti dice quando partire e quando recuperare", cta: ptabs("circuiti") })
      + `<section class="wrap section pr-sec"><div class="ci-grid pr-col">${P.circuiti.map(x => `<button class="pr-box ci" type="button" data-ci="${x.id}">${FIG(by(E, x.es[x.es.length - 1]).g)}<b>${esc(x.n)}</b><span>${esc(x.d)}</span><small>${x.es.length} esercizi, ${Math.round(durata(x.es.length, x.l, x.r, x.g) / 60)} minuti</small></button>`).join("")}</div></section>`
      + sec("c-crea", "Crea il tuo", `<div class="cr"><fieldset><legend>Che cosa vuoi allenare?</legend><div class="pr-chips">${Object.entries({ tutto: "Corpo intero", ...Z }).map(([k, t], i) => `<label><input type="radio" name="crz" value="${k}"${i ? "" : " checked"}><span>${t}</span></label>`).join("")}</div></fieldset>
          <fieldset><legend>Quanto sei allenato?</legend><div class="pr-chips">${Object.entries(LIV).map(([k, v], i) => `<label><input type="radio" name="crl" value="${k}"${i ? "" : " checked"}><span>${v[0]}</span></label>`).join("")}</div></fieldset>
          <fieldset><legend>Hai attrezzi?</legend><div class="pr-chips"><label><input type="radio" name="cra" value="" checked><span>No, solo spazio</span></label><label><input type="radio" name="cra" value="si"><span>Sì, sono in palestra</span></label></div></fieldset>
          <button class="btn grad" type="button" id="crGo">Prepara il circuito</button></div>`)
      + `<section class="wrap section pr-sec" id="ci-out" tabindex="-1" hidden></section>`;
    const out = $("#ci-out");
    const mostra = scroll => {
      out.hidden = false;
      out.innerHTML = `<h2>${esc(nome)}</h2><div class="ci-set">${[["l", "Lavoro", l, "s"], ["r", "Recupero", r, "s"], ["g", "Giri", g, ""]].map(([k, t, v, u]) => `<div><span>${t}</span><button type="button" data-s="${k}-" aria-label="${t}: meno">−</button><b data-b="${k}">${v}${u ? " " + u : ""}</b><button type="button" data-s="${k}+" aria-label="${t}: più">+</button></div>`).join("")}<p data-tot></p></div>
        <ol class="ci-l">${st.map((e, i) => `<li><div class="ex-f">${FIG(e.g)}</div><div><b>${esc(e.n)}</b><span>${esc(e.c)}</span></div><button type="button" class="ci-sw" data-sw="${i}">Cambia</button></li>`).join("")}</ol>
        <button class="btn grad full" type="button" id="ciGo">${H.I.play} Avvia il timer</button><p class="note">Fai prima il riscaldamento. Se la tecnica peggiora, allunga il recupero o togli un giro.</p>`;
      const tot = () => { $("[data-tot]", out).textContent = `Durata totale: ${mmss(durata(st.length, l, r, g))} minuti`; }; tot();
      $$("[data-s]", out).forEach(b => b.onclick = () => { const k = b.dataset.s[0], d = b.dataset.s[1] === "+" ? 1 : -1; if (k === "l") l = Math.max(10, Math.min(120, l + 5 * d)); if (k === "r") r = Math.max(5, Math.min(120, r + 5 * d)); if (k === "g") g = Math.max(1, Math.min(6, g + d)); $(`[data-b="${k}"]`, out).textContent = k === "g" ? g : (k === "l" ? l : r) + " s"; tot(); H.sfx("tap"); });
      $$("[data-sw]", out).forEach(b => b.onclick = () => { const i = +b.dataset.sw, a = E.filter(e => e.z === st[i].z && !st.includes(e) && (pal || !attr(e))); if (!a.length) return; st[i] = a[Math.floor(Math.random() * a.length)]; mostra(); const n = $(`[data-sw="${i}"]`, out); if (n) n.focus(); });
      $("#ciGo").onclick = () => timer({ n: nome, st: st.map(e => ({ n: e.n, d: e.e ? "Evita: " + e.e.charAt(0).toLowerCase() + e.e.slice(1) : "", fig: e.g })), l, r, g });
      if (scroll) { out.scrollIntoView({ behavior: "smooth", block: "start" }); out.focus({ preventScroll: true }); }
    };
    const attr = e => e.a && !["tappetino", "muro"].includes(e.a); let pal = false;
    const scegli = (id, sc) => { const x = by(P.circuiti, id); st = x.es.map(k => by(E, k)); l = x.l; r = x.r; g = x.g; nome = x.n; pal = false; $$("[data-ci]", app).forEach(b => b.setAttribute("aria-pressed", b.dataset.ci === id)); mostra(sc); };
    $$("[data-ci]", app).forEach(b => b.onclick = () => { H.sfx("tap"); scegli(b.dataset.ci, true); });
    $("#crGo").onclick = () => {
      const v = n => $(`[name=${n}]:checked`, app).value, z = v("crz"); pal = !!v("cra"); [, l, r, g] = LIV[v("crl")]; const mesc = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]), pool = E.filter(e => pal || !attr(e));
      if (z === "tutto") st = ["gambe", "alta", "core", "cardio", "gambe", "equilibrio"].reduce((a, k) => { a.push(mesc(pool.filter(e => e.z === k && !a.includes(e)))[0]); return a; }, []).filter(Boolean); else st = mesc(pool.filter(e => e.z === z)).slice(0, 6);
      nome = "Il mio circuito: " + (z === "tutto" ? "corpo intero" : Z[z].toLowerCase()); $$("[data-ci]", app).forEach(b => b.setAttribute("aria-pressed", false)); H.sfx("ok"); mostra(true);
    };
    if (pre) scegli(pre.id, false), setTimeout(() => out.scrollIntoView({ block: "start" }), 60);
  }

  /* ---------- Esercitazioni ---------- */
  function pLabs(app) {
    const st = store("_esp");
    app.innerHTML = band({ back: BK, t: "Esercitazioni", s: "Dieci domande a cui si risponde con un esperimento in palestra", cta: ptabs("esercitazioni") })
      + `<section class="wrap section pr-sec"><div class="lb-grid pr-col">${P.lab.map(l => `<a class="pr-box lb" href="#/pratica/esercitazioni/${l.id}"><b>${esc(l.n)}</b><span>${esc(l.tempo)}, ${esc(l.org)}</span>${st[l.id] && Object.keys(st[l.id].d || {}).length ? "<small>Hai già dei dati salvati</small>" : ""}</a>`).join("")}</div></section>`
      + sec("l-met", "Come si lavora", `<ol class="pr-met"><li><b>Ipotesi.</b> Scrivi che cosa ti aspetti prima di provare.</li><li><b>Misura.</b> Stesse condizioni per tutti, una sola cosa che cambia.</li><li><b>Dati.</b> Li scrivi nella tabella: medie e grafico si fanno da soli.</li><li><b>Conclusione.</b> Confronta il risultato con l'ipotesi e cerca gli errori.</li></ol>`);
  }
  function grafico(l, D) {
    const g = (r, c) => num(D[r + "-" + c]), R = l.dati.righe, Cn = l.dati.col;
    if (l.dati.tipo === "tempo") {
      const v = R.map((_, i) => g(i, 0)), ok = v.map((x, i) => [i, x]).filter(p => p[1] === p[1]); if (ok.length < 2) return `<p class="note">Il grafico compare quando inserisci almeno due valori.</p>`;
      const mx = Math.max(...ok.map(p => p[1])), mn = Math.min(...ok.map(p => p[1])), lo = Math.max(0, mn - (mx - mn) * .25), X = i => 30 + i * (360 / (R.length - 1)), Y = y => 170 - (mx === lo ? .5 : (y - lo) / (mx - lo)) * 130;
      return `<svg class="lb-c" viewBox="0 0 420 208" role="img" aria-label="Grafico dei valori"><path class="ax" d="M14 180H406"/><path class="ln" d="M${ok.map(p => X(p[0]) + " " + Y(p[1])).join("L")}"/>${ok.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="6"/><text x="${X(p[0])}" y="${Y(p[1]) - 14}" text-anchor="middle">${f1(p[1])}</text>`).join("")}${R.map((x, i) => `<text class="sm" x="${X(i)}" y="201" text-anchor="middle">${esc(x.replace("Blocco ", "").replace(" minuti", "'").replace(" minuto", "'").replace("Ritenzione", "Dopo").replace("Fine sforzo", "Fine"))}</text>`).join("")}</svg>`;
    }
    const m = Cn.map((_, c) => { const v = R.map((_, i) => g(i, c)).filter(x => x === x); return v.length ? (l.dati.somma ? v.reduce((a, b) => a + b) : v.reduce((a, b) => a + b) / v.length) : NaN; });
    if (!m.some(x => x === x)) return `<p class="note">Il grafico compare quando inserisci i primi valori.</p>`;
    const mx = Math.max(...m.filter(x => x === x).map(Math.abs)) || 1, nome = l.dati.somma ? "Totale" : "Media";
    let ex = ""; if (m.length > 1 && m[0] === m[0] && m[1] === m[1] && m[0] !== 0) ex = `<p>Differenza tra «${esc(Cn[1].l.toLowerCase())}» e «${esc(Cn[0].l.toLowerCase())}»: <b>${m[1] - m[0] > 0 ? "+" : ""}${f1(m[1] - m[0])} ${esc(Cn[0].u)}</b>${m[0] > 0 ? ` (${m[1] - m[0] > 0 ? "+" : ""}${f0((m[1] - m[0]) / m[0] * 100)}%)` : ""}.</p>`;
    if (l.dati.potenza) { const ma = num(D.massa), h = num(D.disl); if (ma > 0 && h > 0) { const p = R.map((_, i) => g(i, 0)).filter(x => x > 0).map(t => ma * 9.81 * h / t); if (p.length) ex = `<p>Lavoro: <b>${f0(ma * 9.81 * h)} joule</b>. Potenza migliore: <b>${f0(Math.max(...p))} watt</b>.</p>`; } }
    return `<div class="lb-bars">${Cn.map((x, c) => m[c] === m[c] ? `<div><span>${esc(x.l)}</span><div><i style="width:${Math.max(3, Math.abs(m[c]) / mx * 100)}%"></i></div><b>${f1(m[c])} ${esc(x.u)}</b></div>` : "").join("")}<small>${nome} dei valori inseriti</small></div>${ex}`;
  }
  function pLab(app, l) {
    const A = store("_esp"), D = A[l.id] = A[l.id] || {}; D.d = D.d || {};
    app.innerHTML = band({ back: ["#/pratica/esercitazioni", "Esercitazioni"], t: l.n, s: `${l.tempo}, ${l.org}`, cta: `<div class="cta-row"><a class="btn white" href="#/stampa/lab-${l.id}">${H.I.print} Stampa la scheda</a></div>` })
      + `<section class="wrap section pr-sec lb-p">
        <div class="lb-s"><h2>1. Ipotesi</h2><p>${esc(l.ipotesi)}</p><label class="lb-tx">La mia ipotesi<textarea rows="2" data-t="ip">${esc(D.ip)}</textarea></label></div>
        <div class="lb-s"><h2>2. Prova</h2><p><b>Materiale:</b> ${l.mat.map(esc).join(", ")}.</p><ol>${l.come.map(x => `<li>${esc(x)}</li>`).join("")}</ol></div>
        <div class="lb-s lb-dati"><h2>3. Dati</h2>
          ${l.dati.potenza ? `<div class="tst-c"><label>Massa (kg)<input inputmode="decimal" data-d="massa" value="${esc(D.d.massa)}" placeholder="es. 60"></label><label>Dislivello (m)<input inputmode="decimal" data-d="disl" value="${esc(D.d.disl)}" placeholder="es. 3,2"></label></div>` : ""}
          <div class="lb-tw"><table><thead><tr><th></th>${l.dati.col.map(c => `<th>${esc(c.l)}${c.u ? ` (${esc(c.u)})` : ""}</th>`).join("")}</tr></thead><tbody>${l.dati.righe.map((r, i) => `<tr><th>${esc(r)}</th>${l.dati.col.map((c, j) => `<td><input inputmode="decimal" data-d="${i}-${j}" value="${esc(D.d[i + "-" + j])}" aria-label="${esc(r)}, ${esc(c.l)}" autocomplete="off"></td>`).join("")}</tr>`).join("")}</tbody></table></div>
          <div id="lbG">${grafico(l, D.d)}</div></div>
        <div class="lb-s"><h2>4. Analisi</h2><ul>${l.analisi.map(x => `<li>${esc(x)}</li>`).join("")}</ul><label class="lb-tx">Le mie risposte<textarea rows="4" data-t="an">${esc(D.an)}</textarea></label></div>
        <div class="lb-s"><h2>5. Conclusione</h2><details class="lb-con"><summary>Confronta la tua risposta con la spiegazione</summary><p>${esc(l.concl)}</p></details></div>
        <h3>Per capire meglio</h3><div class="pr-tps">${topicLinks(l.temi)}</div>
        <p class="note">Quello che scrivi resta solo su questo dispositivo. <button class="st-del" type="button" id="lbX">Cancella i miei dati</button></p></section>`;
    let to = 0; const sv = () => { clearTimeout(to); to = setTimeout(H.save, 300); }; H.stopOnLeave(() => { clearTimeout(to); H.save(); });
    $$("[data-d]", app).forEach(x => x.addEventListener("input", () => { if (x.value.trim()) D.d[x.dataset.d] = x.value.trim(); else delete D.d[x.dataset.d]; $("#lbG").innerHTML = grafico(l, D.d); sv(); }));
    $$("[data-t]", app).forEach(x => x.addEventListener("input", () => { D[x.dataset.t] = x.value; sv(); }));
    $("#lbX").onclick = () => { clearTimeout(to); delete A[l.id]; H.save(); pLab(app, l); window.scrollTo(0, 0); };
  }
  function pEsperienze(app) {
    app.innerHTML = band({ back: BK, t: "Esperienze", s: "Le attività pratiche di ogni argomento, raccolte per classe" })
      + [1, 2, 3, 4, 5].map(c => { const l = esp().filter(x => H.C[c].temi.includes(x.t.id) && H.topicClass(x.t) === c); return l.length ? `<section class="wrap section pr-sec" style="${H.kVars(c)}"><h2>Classi ${H.PL[c]}</h2><div class="es-l">${l.map(x => `<div><h3><a href="#/argomento/${x.t.id}/lab">${esc(x.t.titolo)}</a></h3><ul>${x.l.map(e => `<li><b>${esc(e.titolo)}</b><span>${[e.dove, e.tempo].filter(Boolean).map(esc).join(", ")}</span></li>`).join("")}</ul></div>`).join("")}</div></section>` : ""; }).join("");
  }

  /* =================== UNITÀ DI APPRENDIMENTO =================== */
  const Q = ["", "Primo quadrimestre", "Secondo quadrimestre"];
  const MOD = (() => {
    const d = (x, y, c = "m") => `<circle class="${c}" cx="${x}" cy="${y}" r="5"/>`, w = b => `<svg class="mod" viewBox="0 0 200 110" aria-hidden="true">${b}</svg>`;
    const ar = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L; return `<path class="a" d="M${x1} ${y1}L${x2} ${y2}M${x2 - u * 7 - v * 5} ${y2 - v * 7 + u * 5}L${x2} ${y2}L${x2 - u * 7 + v * 5} ${y2 - v * 7 - u * 5}"/>`; };
    const gr = (x, y, c) => d(x - 7, y - 7, c) + d(x + 7, y - 7, c) + d(x - 7, y + 7, c) + d(x + 7, y + 7, c);
    return {
      stazioni: w([[36, 28], [100, 28], [164, 28], [164, 84], [100, 84], [36, 84]].map(([x, y]) => `<rect class="r" x="${x - 21}" y="${y - 19}" width="42" height="38" rx="5"/>` + gr(x, y)).join("") + ar(59, 28, 77, 28) + ar(123, 28, 141, 28) + ar(164, 49, 164, 63) + ar(141, 84, 123, 84) + ar(77, 84, 59, 84) + ar(36, 63, 36, 49)),
      onde: w([20, 40, 60, 80].map(y => d(24, y) + d(70, y, "y") + d(116, y)).join("") + [20, 40, 60, 80].map(y => ar(130, y, 172, y)).join("") + ar(172, 102, 24, 102)),
      coppie: w([[34, 30], [100, 30], [166, 30], [34, 80], [100, 80], [166, 80]].map(([x, y]) => `<path class="a" d="M${x - 13} ${y}H${x + 13}"/>` + d(x - 16, y) + d(x + 16, y, "y")).join("")),
      livelli: w([[10, 78, 26], [74, 58, 46], [138, 38, 66]].map(([x, y, h]) => `<rect class="r" x="${x}" y="${y}" width="52" height="${h}" rx="4"/>` + d(x + 14, y - 9) + d(x + 38, y - 9)).join("") + ar(62, 66, 74, 50) + ar(126, 46, 138, 30)),
      esperti: w([[26, 24, "m"], [26, 84, "y"]].map(([x, y, c]) => gr(x, y, c)).join("") + [[74, 24], [74, 84]].map(([x, y], i) => gr(x, y, i ? "b" : "k")).join("") + ar(94, 54, 122, 54) + [[146, 24], [182, 24], [146, 84], [182, 84]].map(([x, y]) => d(x - 7, y - 7, "m") + d(x + 7, y - 7, "y") + d(x - 7, y + 7, "k") + d(x + 7, y + 7, "b")).join("")),
      campi: w(`<rect class="r" x="30" y="16" width="140" height="66" rx="3"/><path class="a" d="M100 16V82"/>` + [[52, 32], [52, 66], [78, 49], [122, 49], [148, 32], [148, 66]].map(([x, y]) => d(x, y)).join("") + d(100, 8, "y") + [60, 80, 120, 140].map(x => d(x, 98, "b")).join("")),
      scoperta: w(`<text class="q" x="100" y="68" text-anchor="middle">?</text>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => d(100 + 66 * Math.cos(i * Math.PI / 4), 55 + 42 * Math.sin(i * Math.PI / 4), i % 3 ? "m" : "y")).join("")),
      progetto: w(`<path class="a" d="M16 60H184"/>` + [16, 72, 128, 184].map((x, i) => `<circle class="${i === 3 ? "y" : "m"}" cx="${x}" cy="60" r="${i === 3 ? 10 : 7}"/>`).join("") + [44, 100, 156].map((x, i) => `<rect class="r" x="${x - 18}" y="${i % 2 ? 78 : 18}" width="36" height="22" rx="4"/>`).join(""))
    };
  })();
  const tz = u => u.temi.map(id => H.byId[id]).filter(Boolean);
  const udaCard = u => `<a class="ud-c" href="#/uda/${u.id}"><small>${Q[u.q]}</small><b>${esc(u.t)}</b><span>${esc(u.dom)}</span><ul>${tz(u).map(t => `<li>${esc(t.titolo)}</li>`).join("")}</ul></a>`;
  function pageUda(app, h, b) {
    H = h; const u = by(U, b); if (u) return pageUnaUda(app, u);
    if (H.C[b]) H.setK(+b); else tinta("#A2480F"); const solo = H.C[b] ? [+b] : [1, 2, 3, 4, 5];
    app.innerHTML = band({ back: ["#/", "Home"], t: "Unità di apprendimento", s: "Due per ogni anno, una per quadrimestre: raccolgono gli argomenti in un percorso con lezioni, palestra e un compito di realtà", cta: `<div class="pr-seg pr-seg-s"><a href="#/uda"${solo.length > 1 ? ' aria-current="page"' : ""}>Tutte</a>${[1, 2, 3, 4, 5].map(c => `<a href="#/uda/${c}"${solo.length === 1 && solo[0] === c ? ' aria-current="page"' : ""}>${H.PLC[c].replace("Classi ", "")}</a>`).join("")}</div>` })
      + solo.map(c => `<section class="wrap section pr-sec ud-y" style="${H.kVars(c)}"><h2>Classi ${H.PL[c]}</h2><div class="ud-g">${U.filter(x => x.c === c).map(udaCard).join("")}</div></section>`).join("")
      + sec("u-mod", "Come si organizza il lavoro", `<div class="md-g pr-col">${window.UDA_MODELLI.map(m => `<div class="pr-box">${MOD[m.g]}<h3>${esc(m.n)}</h3><p class="pr-meta">${esc(m.q)}</p><p>${esc(m.c)}</p><p class="err"><b>Attenzione:</b> ${esc(m.a)}</p></div>`).join("")}</div>`, "Otto modi di organizzare una lezione, usati nelle unità.")
      + sec("u-inc", "Perché funzioni per tutti", `<dl class="sp-reg">${window.UDA_INCLUDI.map(([a, t]) => `<div><dt>${esc(a)}</dt><dd>${esc(t)}</dd></div>`).join("")}</dl>`);
  }
  const barra = l => { const n = l.p.map(x => parseInt(x[0], 10)), tot = n.reduce((a, b) => a + b, 0); return `<div class="lz-b" aria-hidden="true">${n.map((m, i) => `<i style="flex:${m}"><span>${m / tot > .06 ? m + "'" : ""}</span></i>`).join("")}</div>`; };
  const SEE = ["Su di me: che cosa ho capito di come imparo?", "Sugli altri: quando ho aiutato il gruppo e quando no?", "Sulla comunità: che cosa cambierei a scuola o fuori?"];
  const rubrica = u => [...u.rub, ...window.UDA_COMUNI];
  const pratLinks = u => [...u.test.map(k => by(P.test, k, "k")).map(t => ["#/pratica/test/" + t.k, "Test", t.n]), ...u.lab.map(k => by(P.lab, k)).map(l => ["#/pratica/esercitazioni/" + l.id, "Esercitazione", l.n]), ...[by(P.circuiti, u.circ)].map(c => ["#/pratica/circuiti/" + c.id, "Circuito", c.n])];
  function pageUnaUda(app, u) {
    H.setK(u.c); const M = store("_uda"), D = M[u.id] = M[u.id] || {}; D.r = D.r || {}; const al = U.find(x => x.c === u.c && x.q !== u.q);
    const ta = (k, l, r = 2) => `<label class="lb-tx">${esc(l)}<textarea rows="${r}" data-t="${k}">${esc(D[k])}</textarea></label>`;
    app.innerHTML = band({ back: ["#/uda/" + u.c, `Unità delle ${H.PL[u.c]}`], t: u.t, s: `Classi ${H.PL[u.c]}, ${Q[u.q].toLowerCase()}`, cta: `<div class="cta-row"><a class="btn white" href="#/stampa/uda-${u.id}">${H.I.print} Stampa l'unità</a></div>` })
      + `<div class="wrap">${jump([["u-inizio", "Domanda"], ["u-temi", "Argomenti"], ["u-piano", "Piano"], ["u-lez", "Lezione tipo"], ["u-prat", "Pratica"], ["u-comp", "Compito"], ["u-rub", "Valutazione"], ["u-fine", "Riflessione"]])}</div>`
      + `<section class="wrap section pr-sec" id="u-inizio" tabindex="-1"><div class="ud-dom"><h2>${esc(u.dom)}</h2><p>${esc(u.per)}</p></div>
          <div class="ud-agg"><h3>${esc(u.agg.r)}</h3><p>${esc(u.agg.st)}</p><ul>${u.agg.d.map(x => `<li>${esc(x)}</li>`).join("")}</ul>${ta("a", "La mia prima idea, prima di studiare", 3)}</div>
          <h3>Che cosa saprai fare</h3><ul class="ud-tr">${u.trag.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>`
      + sec("u-temi", "Gli argomenti da studiare", `<div class="grid">${tz(u).map((t, i) => H.topicCard(t, i, i + 1)).join("")}</div>`, "In quest'ordine. Ogni argomento ha lezione, manuale, schemi e ripasso.")
      + sec("u-piano", "Il piano, settimana per settimana", `<div class="ud-pl">${u.piano.map(f => `<article><header><b>${f.s.includes("-") ? "Settimane" : "Settimana"} ${esc(f.s)}</b><h3>${esc(f.t)}</h3></header><dl><div><dt>In aula</dt><dd>${esc(f.aula)}</dd></div><div><dt>In palestra</dt><dd>${esc(f.pal)}</dd></div><div><dt>A casa</dt><dd>${esc(f.casa)}</dd></div><div class="ck"><dt>Controllo</dt><dd>${esc(f.ok)}</dd></div></dl></article>`).join("")}</div>`, "Due ore di teoria e una di pratica a settimana. I tempi si adattano alla classe.")
      + sec("u-lez", "Una lezione tipo", `<div class="lz"><h3>${esc(u.lez.t)}</h3>${barra(u.lez)}<ol>${u.lez.p.map(([m, a, o]) => `<li><b>${esc(m)}</b><span>${esc(a)}<small>${esc(o)}</small></span></li>`).join("")}</ol><a class="btn small ghost" href="#/uda" data-mod>Altri modi di organizzare la lezione</a></div>`)
      + sec("u-prat", "La pratica dell'unità", `<div class="ud-pr">${pratLinks(u).map(([h2, k, n]) => `<a href="${h2}"><small>${k}</small><b>${esc(n)}</b></a>`).join("")}</div>`)
      + sec("u-comp", "Compito di realtà", `<div class="cm"><h3>${esc(u.comp.t)}</h3><p class="cm-c">${esc(u.comp.cons)}</p><p><b>Che cosa consegnate:</b> ${esc(u.comp.prod)}</p><ol>${u.comp.passi.map(x => `<li>${esc(x)}</li>`).join("")}</ol><p><b>Organizzazione:</b> ${esc(u.comp.gr)}.</p><dl class="cm-r">${window.UDA_RUOLI.map(([a, b2]) => `<div><dt>${a}</dt><dd>${b2}</dd></div>`).join("")}</dl></div>`)
      + sec("u-rub", "Come si valuta", `<div class="rb">${rubrica(u).map((r, i) => `<fieldset><legend>${esc(r[0])}</legend><div>${window.UDA_LIVELLI.map((lv, j) => `<label><input type="radio" name="rb${i}" value="${j}"${D.r[i] === j ? " checked" : ""}><span><b>${lv}</b>${esc(r[j + 1])}</span></label>`).join("")}</div></fieldset>`).join("")}</div><p id="rbO" class="rb-o" role="status"></p>`, "Tocca il livello in cui ti riconosci: è la tua autovalutazione, non un voto.")
      + sec("u-leg", "Collegamenti", `<dl class="sp-reg">${u.lega.map(([a, t]) => `<div><dt>${esc(a)}</dt><dd>${esc(t)}</dd></div>`).join("")}<div><dt>Educazione civica</dt><dd>${esc(u.civ)}</dd></div><div><dt>Agenda 2030</dt><dd>${u.ag.map(([n, t]) => `Obiettivo ${n}, ${esc(t)}`).join(". ")}.</dd></div><div><dt>Orientamento</dt><dd>${esc(u.ori)}</dd></div></dl>`)
      + sec("u-fine", "Ora penso", `<p>Torna alla domanda: <b>${esc(u.dom)}</b></p><div id="udPr">${D.a ? `<blockquote class="ud-prima"><small>All'inizio avevi scritto</small>${esc(D.a)}</blockquote>` : ""}</div>${ta("z", "Ora penso che…", 3)}${SEE.map((x, i) => ta("s" + i, x)).join("")}<p class="note">Quello che scrivi resta solo su questo dispositivo.</p>
        ${al ? `<nav class="near">${al.q < u.q ? `<a href="#/uda/${al.id}">${H.I.back}<span><small>${Q[al.q]}</small><b>${esc(al.t)}</b></span></a>` : `<span></span><a class="nx" href="#/uda/${al.id}"><span><small>${Q[al.q]}</small><b>${esc(al.t)}</b></span>${H.I.arr}</a>`}</nav>` : ""}`);
    bindJump(app);
    let to = 0; const sv = () => { clearTimeout(to); to = setTimeout(H.save, 300); }; H.stopOnLeave(() => { clearTimeout(to); H.save(); });
    $$("[data-t]", app).forEach(x => x.addEventListener("input", () => { D[x.dataset.t] = x.value; if (x.dataset.t === "a") $("#udPr").innerHTML = x.value.trim() ? `<blockquote class="ud-prima"><small>All'inizio avevi scritto</small>${esc(x.value)}</blockquote>` : ""; sv(); }));
    const ro = () => { const v = rubrica(u).map((r, i) => [r[0], D.r[i]]).filter(x => x[1] != null); const lo = v.slice().sort((a, b) => a[1] - b[1])[0]; $("#rbO").innerHTML = v.length === rubrica(u).length ? `Il criterio su cui lavorare di più è <b>${esc(lo[0].toLowerCase())}</b>: leggi la descrizione del livello successivo e scegli una cosa da fare.` : v.length ? `Ti mancano ${rubrica(u).length - v.length} criteri.` : ""; }; ro();
    $$(".rb input", app).forEach(x => x.onchange = () => { D.r[+x.name.slice(2)] = +x.value; sv(); ro(); });
    $("[data-mod]", app).onclick = () => setTimeout(() => { const m = document.getElementById("u-mod"); if (m) m.scrollIntoView({ block: "start" }); }, 80);
  }

  /* =================== STAMPA =================== */
  function stampa(app, h, b) {
    H = h; const [k, ...r] = String(b || "").split("-"), id = r.join("-"), x = k === "uda" ? by(U, id) : k === "sport" ? by(S, id) : k === "lab" ? by(P.lab, id) : null; if (!x) return false;
    const riga = n => Array.from({ length: n }, () => `<p class="pr-riga"></p>`).join(""), testa = (s, t) => `<header class="sh-h"><p>Scienze motorie e sportive · ${s} · Prof. Andrea Bertelli · Liceo Galilei Verona</p><h1>${esc(t)}</h1></header>`, box = (t, c, u) => `<section class="mp-c${u ? " unito" : ""}"><h2>${t}</h2>${c}</section>`, ul = (l, o) => `<${o || "ul"}>${l.map(y => `<li>${esc(y)}</li>`).join("")}</${o || "ul"}>`;
    let c = "", back = "";
    if (k === "uda") {
      back = "#/uda/" + id; c = testa(`Unità di apprendimento · classi ${H.PL[x.c]} · ${Q[x.q].toLowerCase()}`, x.t) + `<div class="sh-box"><h2>${esc(x.dom)}</h2><p>${esc(x.per)}</p></div>` + box("Argomenti e traguardi", `<p>${tz(x).map(t => esc(t.titolo)).join("; ")}.</p>${ul(x.trag)}`)
        + box("Aggancio: " + esc(x.agg.r.toLowerCase()), `<p>${esc(x.agg.st)}</p>${ul(x.agg.d)}`)
        + box("Piano di lavoro", `<table class="pr-tab"><thead><tr><th style="width:13%">Sett.</th><th>In aula</th><th>In palestra</th><th>A casa</th><th style="width:18%">Controllo</th></tr></thead><tbody>${x.piano.map(f => `<tr><td><b>${esc(f.s)}</b><br>${esc(f.t)}</td><td>${esc(f.aula)}</td><td>${esc(f.pal)}</td><td>${esc(f.casa)}</td><td>${esc(f.ok)}</td></tr>`).join("")}</tbody></table>`)
        + box("Lezione tipo: " + esc(x.lez.t), `<table class="pr-tab"><tbody>${x.lez.p.map(([m, a, o]) => `<tr><td style="width:12%"><b>${esc(m)}</b></td><td>${esc(a)}</td><td style="width:32%">${esc(o)}</td></tr>`).join("")}</tbody></table>`, true)
        + box("Pratica", ["Test", "Esercitazione", "Circuito"].map(k => `<p><b>${k}:</b> ${pratLinks(x).filter(y => y[1] === k).map(y => esc(y[2])).join("; ")}</p>`).join(""))
        + box("Compito di realtà: " + esc(x.comp.t), `<p>${esc(x.comp.cons)}</p><p><b>Prodotto:</b> ${esc(x.comp.prod)}</p>${ul(x.comp.passi, "ol")}<p><b>Organizzazione:</b> ${esc(x.comp.gr)}. Ruoli: ${window.UDA_RUOLI.map(([a, t]) => `${a.toLowerCase()} (${t})`).join("; ")}.</p>`)
        + box("Rubrica di valutazione", `<table class="pr-tab"><thead><tr><th>Criterio</th>${window.UDA_LIVELLI.map(l => `<th>${l}</th>`).join("")}</tr></thead><tbody>${rubrica(x).map(q => `<tr><td><b>${esc(q[0])}</b></td>${q.slice(1).map(t => `<td>${esc(t)}</td>`).join("")}</tr>`).join("")}</tbody></table>`)
        + box("Collegamenti", `<p>${x.lega.map(([a, t]) => `<b>${esc(a)}:</b> ${esc(t)}`).join(". ")}. <b>Educazione civica:</b> ${esc(x.civ)} <b>Agenda 2030:</b> ${x.ag.map(([n, t]) => `${n}, ${esc(t)}`).join("; ")}. <b>Orientamento:</b> ${esc(x.ori)}</p>`)
        + box("Perché funzioni per tutti", `${window.UDA_INCLUDI.map(([a, t]) => `<p><b>${esc(a)}.</b> ${esc(t)}</p>`).join("")}`);
    } else if (k === "sport") {
      back = "#/sport/" + id; c = testa(TIPO[x.tipo][1], x.n) + `<div class="sh-box pr-2"><p>${esc(x.idea)}</p><div class="pr-cm" style="--sc:${x.col}">${CAMPI[x.campo]}</div></div>` + box(titoli(x).reg, `${x.nov ? `<p><b>Che cosa è cambiato.</b> ${esc(x.nov)}</p>` : ""}${x.reg.map(([a, t]) => `<p><b>${esc(a)}.</b> ${esc(t)}</p>`).join("")}`)
        + box("Fondamentali", `<table class="pr-tab"><thead><tr><th style="width:22%">Gesto</th><th>Come si fa</th><th>Errore tipico</th></tr></thead><tbody>${x.fond.map(f => `<tr><td><b>${esc(f[0])}</b></td><td>${esc(f[1])}</td><td>${esc(f[2])}</td></tr>`).join("")}</tbody></table>`)
        + box("Progressione didattica", `<table class="pr-tab"><thead><tr><th style="width:24%">Tappa</th><th>Esercizi</th><th style="width:28%">Vai avanti quando</th></tr></thead><tbody>${x.prog.map((p, i) => `<tr><td><b>${i + 1}. ${esc(p.t)}</b><br>${esc(p.ob)}</td><td>${p.es.map(esc).join("<br>")}</td><td>${esc(p.ok)}</td></tr>`).join("")}</tbody></table>`)
        + box("Esercizi", x.ese.map(e => `<p><b>${esc(e.n)}</b> (${esc(e.org)}, ${esc(e.q)}). ${esc(e.c)} <i>Più facile:</i> ${esc(e.f)} <i>Più difficile:</i> ${esc(e.d)}</p>`).join(""))
        + box(esc(x.per.t), `<p><b>Materiale:</b> ${esc(x.per.mat)}. <b>Tempi:</b> ${esc(x.per.tempo)}.</p><ol>${x.per.st.map(([a, t]) => `<li><b>${esc(a)}.</b> ${esc(t)}</li>`).join("")}</ol>`)
        + box(titoli(x).casi, `<ol>${x.casi.map(q => `<li>${esc(q[0])}</li>`).join("")}</ol>`) + box("Sicurezza", `<p>${esc(x.sic)}</p>`)
        + box("Storia e collegamenti", `${x.sto.map(([a, t]) => `<p><b>${esc(a)}.</b> ${esc(t)}</p>`).join("")}${x.lega.map(([a, t]) => `<p><b>${esc(a)}:</b> ${esc(t)}</p>`).join("")}`)
        + box("Risposte ai casi", `<ol>${x.casi.map(q => `<li>${esc(q[1])}</li>`).join("")}</ol>`) + `<section class="mp-c sh-fonti"><h2>Fonti:</h2>${ul(x.fonti)}</section>`;
    } else {
      back = "#/pratica/esercitazioni/" + id; c = testa("Esercitazione in palestra", x.n) + `<p class="pr-nome">Nome e classe ______________________________ Data ______________</p><p><b>Tempo:</b> ${esc(x.tempo)}. <b>Organizzazione:</b> ${esc(x.org)}. <b>Materiale:</b> ${x.mat.map(esc).join(", ")}.</p>` + box("1. Ipotesi", `<p>${esc(x.ipotesi)}</p>${riga(2)}`) + box("2. Prova", ul(x.come, "ol"))
        + box("3. Dati", `<table class="pr-tab pr-vuota"><thead><tr><th></th>${x.dati.col.map(q => `<th>${esc(q.l)}${q.u ? ` (${esc(q.u)})` : ""}</th>`).join("")}</tr></thead><tbody>${[...x.dati.righe, ...(x.dati.tipo === "confronto" ? [x.dati.somma ? "Totale" : "Media"] : [])].map(q => `<tr><td><b>${esc(q)}</b></td>${x.dati.col.map(() => "<td></td>").join("")}</tr>`).join("")}</tbody></table>`)
        + box("4. Analisi", x.analisi.map(q => `<p>${esc(q)}</p>${riga(2)}`).join("")) + box("5. Conclusione", `<p>L'ipotesi è confermata? Quali errori di misura ci possono essere?</p>${riga(3)}`, true);
    }
    app.innerHTML = `<section class="wrap pr-bar noprint"><a class="crumb" href="${back}">${H.I.back}Torna indietro</a><div class="pr-row"><button class="btn" id="prBtn" type="button">${H.I.print} Stampa o salva in PDF</button><p class="note">Nella finestra di stampa scegli <b>Salva come PDF</b> per tenerlo sul telefono o sul computer.</p></div></section><article class="sheet pr-sheet" data-ready="1">${c}</article>`;
    $("#prBtn").onclick = () => window.print(); H.setK(k === "uda" ? x.c : 0);
    return true;
  }

  /* =================== COLLEGAMENTI DA ALTRE PAGINE =================== */
  const porte = h => { H = h; return `<section class="wrap section doors"><a class="door d-uda" href="#/uda">${MOD.progetto}<span><b>Unità di apprendimento</b><span>Due per classe, con piano di lavoro e compito di realtà.</span></span></a><a class="door d-pra" href="#/pratica">${FIG(by(E, "affondo").g)}<span><b>Laboratorio pratico</b><span>Test, esercizi, circuiti con il timer ed esperimenti.</span></span></a><a class="door d-spo" href="#/sport">${CAMPI.basket}<span><b>Sport</b><span>${S.filter(x => x.tipo === "i").length} individuali e ${S.filter(x => x.tipo === "s").length} di squadra: regole, progressioni, percorsi.</span></span></a></section>`; };
  const udaClasse = (h, c) => { H = h; return `<section class="wrap section pr-sec ud-y"><h2>Le tue due unità di apprendimento</h2><p class="pr-sub">Gli stessi argomenti, organizzati in un percorso per quadrimestre.</p><div class="ud-g">${U.filter(x => x.c === c).map(udaCard).join("")}</div></section>`; };
  /* in fondo al Laboratorio di ogni argomento: test, esercitazioni e unità collegate */
  const perTema = (h, id) => { H = h; const l = [...P.test.filter(t => t.temi.includes(id)).map(t => ["#/pratica/test/" + t.k, "Test", t.n]), ...P.lab.filter(x => x.temi.includes(id)).map(x => ["#/pratica/esercitazioni/" + x.id, "Esercitazione", x.n]), ...U.filter(u => u.temi.includes(id)).map(u => ["#/uda/" + u.id, `Unità, classi ${H.PL[u.c]}`, u.t])]; return l.length ? `<section class="pr-tema"><h2>Continua con la pratica</h2><div class="ud-pr">${l.map(([a, k, n]) => `<a href="${a}"><small>${k}</small><b>${esc(n)}</b></a>`).join("")}</div></section>` : ""; };
  const indice = () => [
    ...S.map(s => ({ u: "#/sport/" + s.id, k: "Sport", h: s.n, tx: [s.fr, s.idea, ...s.reg.flat(), ...s.fond.flat(), ...s.prog.flatMap(p => [p.t, ...p.es]), ...s.ese.map(e => e.n + " " + e.c), ...s.sto.flat(), ...s.lega.flat()].join(" ") })),
    ...U.map(u => ({ u: "#/uda/" + u.id, k: "Unità di apprendimento", h: u.t, tx: [u.dom, u.comp.t, u.comp.cons, ...u.piano.flatMap(p => [p.t, p.aula, p.pal])].join(" ") })),
    ...P.test.map(t => ({ u: "#/pratica/test/" + t.k, k: "Test", h: t.n, tx: [t.leggi, ...t.come].join(" ") })),
    ...P.lab.map(l => ({ u: "#/pratica/esercitazioni/" + l.id, k: "Esercitazione", h: l.n, tx: [l.ipotesi, l.concl].join(" ") })),
    ...E.map(e => ({ u: "#/pratica/esercizi/" + e.id, k: "Esercizio", h: e.n, tx: [e.m, e.c].join(" ") })),
    ...P.circuiti.map(c => ({ u: "#/pratica/circuiti/" + c.id, k: "Circuito", h: c.n, tx: c.d }))
  ];
  const titolo = (a, b, c) => { const x = a === "sport" ? by(S, b) : a === "uda" ? by(U, b) : null; return x ? x.n || x.t : a === "sport" ? "Sport" : a === "uda" ? "Unità di apprendimento" : a === "pratica" ? "Laboratorio pratico" : ""; };
  return { sport: pageSport, pratica: pagePratica, uda: pageUda, stampa, porte, udaClasse, perTema, indice, titolo };
})();
