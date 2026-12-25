/* =========================================================
   SPORT (#/sport): elenco con filtri, scheda di ogni sport in sei parti, confronto, sfida, stampa.
   Si carica solo quando serve. Dati: data/sport/elenco.js (subito) e data/sport/<id>.js (uno alla volta).
   Disegni: campi.js, gesti.js (gesti in movimento), tattica.js (schemi di gioco), segnali.js (segnali dell'arbitro).
   Quello che lo studente fa resta nel browser: mem._sp tappe, mem._sq quiz, mem._sg parole, mem._so osservazione.
   ========================================================= */
window.SPO = (function () {
  "use strict";
  let H = {}, T = {};
  const S = window.SPORT, D = () => window.SPORT_DATI || {}, CAMPI = window.CAMPI;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const by = id => S.find(x => x.id === id), store = k => (H.mem[k] = H.mem[k] || {});
  const mescola = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const minu = t => t.charAt(0).toLowerCase() + t.slice(1), cap = t => esc(t).replace(/^./, m => m.toUpperCase()).replace(/\.$/, "");
  const TIPO = { i: ["individuali", "Sport individuali", "Dalla corsa al parkour: tu contro il tempo, la misura, un avversario o i tuoi limiti di ieri."], s: ["squadra", "Sport di squadra", "Spazio, compagni, avversari e una palla o un disco da gestire insieme."] };
  /* gli individuali sono tanti: si dividono in famiglie (l'ordine vale anche per precedente e successivo) */
  const GRUPPI = [["Atletica e nuoto", ["corse", "salti", "lanci", "nuoto"]], ["Sport di racchetta", ["tennis", "badminton", "pickleball"]], ["Combattimento e difesa", ["judo", "scherma", "kungfu", "kravmaga"]], ["Corpo libero e forza", ["ginnastica", "parkour", "calisthenics", "pesistica", "crossfit"]], ["All'aperto e benessere", ["orienteering", "nordicwalking", "rieducazione"]]];
  const inOrdine = t => t === "i" ? [...GRUPPI.flatMap(g => g[1]).map(by).filter(Boolean), ...S.filter(x => x.tipo === "i" && !GRUPPI.some(g => g[1].includes(x.id)))] : S.filter(x => x.tipo === t);
  const FILTRI = [["palla", "Con la palla"], ["gruppo", "In gruppo"], ["coppia", "In coppia"], ["aperto", "All'aperto"], ["chiuso", "In palestra"], ["resistenza", "Resistenza"], ["velocita", "Velocità"], ["forza", "Forza"], ["precisione", "Precisione"], ["mobilita", "Mobilità"], ["decisione", "Decisioni"], ["pocospazio", "Poco spazio"], ["semplice", "Facile da iniziare"]];
  const QUAL = ["Forza", "Velocità", "Resistenza", "Mobilità", "Coordinazione", "Decisioni"];
  const sv = d => `<svg viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const IC = {
    regole: sv('<path d="M4 14a5 5 0 1 0 10 0 5 5 0 1 0-10 0z"/><path d="M9 9h12v4h-7M17 9V6"/>'), tecnica: sv('<circle cx="14" cy="4.5" r="2"/><path d="m12 9-3 5 4 3-1 5M9 14l-5 1M12 9l4 2 3-2"/>'),
    tattica: sv('<circle cx="6" cy="18" r="2.6"/><path d="m15 4 5 5M20 4l-5 5"/><path d="M8 15.500c1-5 5-3 7-6" stroke-dasharray="2.500 3"/>'), allenati: sv('<path d="M3 9v6M6 6.500v11M18 6.500v11M21 9v6M6 12h12"/>'),
    storia: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>'), prova: sv('<circle cx="12" cy="12" r="9"/><path d="m8 12.500 2.800 2.800L16 9.500"/>')
  };
  const schede = s => [["regole", "Regole"], ["tecnica", "Tecnica"], ["tattica", s.tat.t === "Tattica" ? "Tattica" : "Strategia"], ["allenati", "Allenati"], ["storia", "Storia"], ["prova", "Prova"]];
  const titoli = s => ({ reg: "Regole essenziali", casi: "Che cosa fischi?", casiS: "Sei l'arbitro. Decidi, poi apri e controlla.", ...s.et });
  const tile = s => `<a class="sp-tile" style="--sc:${s.col}" href="#/sport/${s.id}">${CAMPI[s.campo]}<b>${esc(s.n)}</b><span>${esc(s.fr)}</span></a>`;
  const dl = (l, c) => `<dl class="${c || "sp-reg"}">${l.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>`;
  const blocco = (t, body, sub, id) => `<section class="pr-sec sp-b"${id ? ` id="${id}" tabindex="-1"` : ""}><h2>${esc(t)}</h2>${sub ? `<p class="pr-sub">${esc(sub)}</p>` : ""}${body}</section>`;
  const FILE = ["assets/gesti.js", "assets/tattica.js", "assets/segnali.js"];
  const dati = id => H.carica(`data/sport/${id}.js`).then(() => D()[id]);

  /* =================== ELENCO =================== */
  function elenco(app, b) {
    const tipi = b === "individuali" ? ["i"] : b === "squadra" ? ["s"] : ["i", "s"], F = new Set();
    T.tinta("#2B7A1F");
    app.innerHTML = T.band({ back: ["#/", "Home"], t: tipi.length === 1 ? TIPO[tipi[0]][1] : "Sport", s: "Regole, gesti in movimento, schemi di gioco, allenamento, storia e quiz",
      cta: `<div class="pr-seg"><a href="#/sport"${tipi.length === 2 ? ' aria-current="page"' : ""}>Tutti</a><a href="#/sport/individuali"${b === "individuali" ? ' aria-current="page"' : ""}>Individuali</a><a href="#/sport/squadra"${b === "squadra" ? ' aria-current="page"' : ""}>Di squadra</a></div>` })
      + `<section class="wrap section pr-sec sp-tools"><a href="#/sport/confronta">${H.I.groups}<span><b>Confronta due sport</b><span>Che cosa chiedono al corpo, misure, rischi.</span></span></a><a href="#/lavagna">${IC.tattica}<span><b>Lavagna tattica</b><span>Muovi le pedine, salva i passi, condividi lo schema.</span></span></a><a href="#/sport/sfida">${H.I.bolt}<span><b>Sfida sportiva</b><span>Dieci domande pescate da tutte le schede.</span></span></a><a href="#/pratica/torneo">${H.I.trophy}<span><b>Torneo e segnapunti</b><span>Calendario, arbitri, classifica e finali.</span></span></a></section>`
      + `<section class="wrap section pr-sec sp-fil"><h2>Che cosa cerchi?</h2><div class="pr-chips" role="group" aria-label="Filtri">${FILTRI.map(([k, l]) => `<button type="button" data-f="${k}" aria-pressed="false">${l}</button>`).join("")}</div><p class="note" id="spN" role="status"></p></section><div id="spL"></div>`;
    const lista = $("#spL"), n = $("#spN");
    const disegna = () => {
      if (F.size) {
        const L = tipi.flatMap(inOrdine).filter(s => [...F].every(f => s.tg.includes(f)));
        n.innerHTML = L.length ? `${L.length} ${L.length === 1 ? "sport" : "sport"} con queste caratteristiche. <button type="button" class="lk" data-via>Togli i filtri</button>` : `Nessuno sport le ha tutte insieme. <button type="button" class="lk" data-via>Togli i filtri</button>`;
        $("[data-via]", n).onclick = () => { F.clear(); $$("[data-f]", app).forEach(x => x.setAttribute("aria-pressed", "false")); disegna(); };
        lista.innerHTML = `<section class="wrap section pr-sec"><div class="sp-grid">${L.map(tile).join("")}</div></section>`; return;
      }
      n.textContent = "Tocca una o più caratteristiche: restano solo gli sport che le hanno tutte.";
      lista.innerHTML = tipi.map(t => `<section class="wrap section pr-sec"><h2>${TIPO[t][1]}</h2><p class="pr-sub">${TIPO[t][2]}</p>${t === "i" ? GRUPPI.map(([g, l]) => `<h3 class="sp-gr">${g}</h3><div class="sp-grid">${l.map(id => tile(by(id))).join("")}</div>`).join("") : `<div class="sp-grid">${inOrdine(t).map(tile).join("")}</div>`}</section>`).join("");
    };
    $$("[data-f]", app).forEach(x => x.onclick = () => { const k = x.dataset.f; if (F.has(k)) F.delete(k); else F.add(k); x.setAttribute("aria-pressed", String(F.has(k))); H.sfx("tap"); disegna(); });
    disegna();
    app.insertAdjacentHTML("beforeend", `<section class="wrap section pr-sec"><h2>Da stampare o leggere senza rete</h2><div class="cta-row">${tipi.map(t => `<a class="btn" href="docs/sport-${TIPO[t][0]}.pdf" target="_blank" rel="noopener">${H.I.doc} ${TIPO[t][1]}, PDF</a>`).join("")}</div><p class="note">Tutte le schede con regole, gesti fase per fase, schemi, esercizi, quiz e risposte. Per una sola scheda usa il pulsante Stampa nella sua pagina.</p></section>`);
  }

  /* =================== SCHEDA =================== */
  const barre = (p, q) => `<div class="sp-pf${q ? " due" : ""}">${QUAL.map((l, i) => `<div><span>${l}</span>${[p, q].filter(Boolean).map((v, j) => `<i class="v${j}" role="img" aria-label="${v[i]} su 5">${Array.from({ length: 5 }, (_, k) => `<u${k < v[i] ? ' class="on"' : ""}></u>`).join("")}</i>`).join("")}</div>`).join("")}</div>`;
  const simili = s => S.filter(x => x.id !== s.id).map(x => ({ x, d: x.p.reduce((a, v, i) => a + Math.abs(v - by(s.id).p[i]), 0) - x.tg.filter(t => s.tg.includes(t)).length * .8 })).sort((a, b) => a.d - b.d).slice(0, 3).map(o => o.x);
  /* sport con il torneo già pronto: chiave di SP in assets/torneo.js */
  const TOR = { calcio: "calcio", pallavolo: "pallavolo", basket: "basket", pallamano: "pallamano", ultimate: "ultimate", rugby: "rugby", badminton: "badminton", tennis: "tennis", pickleball: "tennis", baseball: "altro", integrati: "altro" };
  const PARTI = {
    regole: s => `<section class="pr-sec sp-b"><p class="sp-idea">${esc(s.idea)}</p>${s.num ? `<dl class="sp-num">${s.num.map(([v, l]) => `<div><dt>${esc(v)}</dt><dd>${esc(l)}</dd></div>`).join("")}</dl>` : ""}</section>`
      + blocco(titoli(s).reg, `${s.nov ? `<p class="sp-nov"><b>Che cosa è cambiato.</b> ${esc(s.nov)}</p>` : ""}${dl(s.reg)}`)
      + (s.arb ? blocco(s.arb.length > 3 ? "I segnali dell'arbitro" : "I segnali dei giudici", window.SEGNALI.html(s.arb), "Li vedi di fronte, come dal campo. In giallo le mani.") : "")
      + blocco("Misure e attrezzi", dl(s.mis, "sp-mis"))
      + `<section class="pr-sec sp-b sp-due"><div class="sp-nov"><h3>A scuola</h3><p>${esc(s.scu)}</p>${TOR[s.id] ? `<p><a class="btn small" href="#/pratica/torneo/s-${TOR[s.id]}">${H.I.trophy} Organizza un torneo</a></p>` : ""}</div><div class="sp-sic"><h3>In sicurezza</h3><p>${esc(s.sic)}</p></div></section>`
      + blocco("Parole da sapere", dl(s.glo, "sp-glo")),
    tecnica: s => (s.gst ? blocco("Gesti in movimento", `<div class="gst-l">${s.gst.map((g, i) => `<article><h3>${esc(g.n)}</h3>${window.GESTI.html(g, i, H.I)}</article>`).join("")}</div>`, "Guarda il gesto, rallentalo, poi tocca una fase per fermarti e leggere che cosa succede.") : "")
      + blocco("Fondamentali", `<div class="sp-fond">${s.fond.map(([a, b, c]) => `<div><h3>${esc(a)}</h3><p>${esc(b)}</p><p class="err"><b>Errore tipico:</b> ${esc(c)}</p></div>`).join("")}</div>`),
    tattica: s => blocco(s.ruo.t, `<div class="sp-ruo">${s.ruo.v.map(([a, b]) => `<div><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join("")}</div>`)
      + (s.sch ? blocco(s.sch.length > 1 ? "Schemi in movimento" : "Uno schema in movimento", `<div class="tts-l">${s.sch.map((x, i) => window.TATTICA.html(x, i, H.I, `#/lavagna/s/${s.id}/${i}`)).join("")}</div>${CAMPI.dim[s.campo] ? `<p class="sp-lav"><a class="btn small ghost" href="#/lavagna/${s.campo}">${IC.tattica} Disegna uno schema tuo</a></p>` : ""}`, s.sch[0].c && s.tipo === "s" ? "Pedine bianche: la tua squadra. Pedine scure: gli avversari. Avanza un passo alla volta." : "Avanza un passo alla volta e leggi che cosa cambia.") : "")
      + blocco(s.tat.t, dl(s.tat.v)),
    allenati: s => {
      const sp = store("_sp"), tc = T.tempoCircuito(s.per.tempo), tot = s.ris.reduce((a, [m]) => a + (parseInt(m, 10) || 0), 0);
      return `<div class="lab-jump pr-jump" role="group" aria-label="Vai a">${[["a-corpo", "Corpo"], ["a-ris", "Riscaldamento"], ["a-prog", "Progressione"], ["a-ese", "Esercizi"], ["a-per", "Percorso"], ["a-mod", "Sei lezioni"], ["a-inf", "Infortuni"]].map(([i, t]) => `<button type="button" data-go="${i}">${t}</button>`).join("")}</div>`
        + blocco("Che cosa chiede al corpo", `<div class="sp-corpo"><div>${barre(s.cor.p)}<p class="note">Da 1 a 5, stima indicativa per chi lo pratica a scuola o in una società.</p></div><div><p class="sp-en">${esc(s.cor.e)}</p>${dl(s.cor.m, "sp-mis sp-mu")}</div></div>
          ${s.cor.d ? `<aside class="sp-st-d"><h3>Che cosa dice la ricerca</h3><p>${esc(s.cor.d[0])}</p><p class="pr-src">${esc(s.cor.d[1])}${s.cor.d[2] ? `, <a href="https://doi.org/${esc(s.cor.d[2])}" target="_blank" rel="noopener">leggi il riassunto</a>` : ""}</p></aside>` : ""}`, "", "a-corpo")
        + blocco("Riscaldamento", `<ol class="sp-ris">${s.ris.map(([m, t]) => `<li><b>${esc(m)}</b><span>${esc(t)}</span></li>`).join("")}</ol>`, tot ? `In tutto ${tot} minuti: dal movimento generale ai gesti dello sport.` : "", "a-ris")
        + blocco("Progressione didattica", `<ol class="sp-prog">${s.prog.map((p, k) => `<li class="${(sp[s.id] || 0) > k ? "ok" : ""}"><div class="pg-n" aria-hidden="true">${k + 1}</div><div><h3>${esc(p.t)}</h3><p class="pg-ob">${esc(p.ob)}</p><ul class="pg-e">${p.es.map(e => `<li>${esc(e)}</li>`).join("")}</ul><p class="pg-ok"><b>Vai avanti quando:</b> ${esc(minu(p.ok))}</p><button class="btn small ghost" type="button" data-pg="${k + 1}" aria-pressed="${(sp[s.id] || 0) > k}">${(sp[s.id] || 0) > k ? "Tappa raggiunta" : "Ci sono arrivato"}</button></div></li>`).join("")}</ol>`, "Cinque tappe, dalla più semplice alla partita. Passa alla successiva solo quando riesci in quella che stai facendo.", "a-prog")
        + blocco("Esercizi", `<div class="sp-ese pr-col">${s.ese.map(e => `<div class="pr-box"><h3>${esc(e.n)}</h3><p class="pr-meta">${esc(e.org)}, ${esc(e.q)}</p><p>${esc(e.c)}</p><dl class="fd"><div><dt>Più facile</dt><dd>${esc(e.f)}</dd></div><div><dt>Più difficile</dt><dd>${esc(e.d)}</dd></div></dl></div>`).join("")}</div>`, "", "a-ese")
        + blocco("Percorso a stazioni", `<div class="sp-per"><div class="sp-mapw">${T.mappa(s.per.st)}</div><div><h3>${esc(s.per.t)}</h3><p><b>Materiale:</b> ${esc(s.per.mat)}.</p><p><b>Tempi:</b> ${esc(s.per.tempo)}.</p><ol class="sp-st">${s.per.st.map(([a, b]) => `<li><b>${esc(a)}.</b> ${esc(b)}</li>`).join("")}</ol>${tc ? `<button class="btn grad" type="button" id="perGo">${H.I.play} Avvia il timer</button>` : ""}</div></div>`, "", "a-per")
        + blocco("Un percorso di sei lezioni", `<ol class="sp-mod">${s.mod.map(([a, b, c], i) => `<li><b>${i + 1}. ${esc(a)}</b><span>${esc(b)}</span><em>A fine lezione: ${esc(minu(c))}</em></li>`).join("")}</ol>`, "Un modo per arrivare a giocare o a esibirsi, da adattare alla classe e agli spazi.", "a-mod")
        + blocco("Infortuni: perché succedono, come si evitano", `<div class="sp-inf">${s.inf.map(([a, b, c]) => `<div><h3>${esc(a)}</h3><p>${esc(b)}</p><p class="ok"><b>Previeni:</b> ${esc(c)}</p></div>`).join("")}</div>`, "Se il dolore è forte, gonfia o non passa in due o tre giorni, fermati e parlane con un adulto e con il medico.", "a-inf");
    },
    storia: s => blocco("La storia", `<div class="sp-sto uno"><ol>${s.sto.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ol></div>`)
      + (s.gen && s.gen.length ? blocco("Persone da conoscere", `<div class="sp-gen">${s.gen.map(([a, b]) => `<div><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join("")}</div>`) : "")
      + (s.rec ? blocco(s.rec.t, `<div class="sp-rec"><table><thead><tr><th scope="col">Gara</th><th scope="col">Uomini</th><th scope="col">Donne</th></tr></thead><tbody>${s.rec.r.map(([g, u, d]) => `<tr><th scope="row">${esc(g)}</th><td>${esc(u)}</td><td>${esc(d)}</td></tr>`).join("")}</tbody></table></div><p class="note">${esc(s.rec.n || "")} ${cap(s.rec.a)}.</p>`) : "")
      + `<section class="pr-sec sp-b sp-due"><div class="sp-ada"><h3>Per tutti</h3><p>${esc(s.ada)}</p></div><div class="sp-lega"><h3>Spunti per le altre materie</h3><dl>${s.lega.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></div></section>`
      + blocco("Collega alla teoria", `<div class="pr-tps">${T.topicLinks(s.temi)}</div><p class="pr-src"><b>Fonti:</b> ${s.fonti.map(esc).join("; ")}.</p>`),
    prova: s => blocco(titoli(s).casi, `<div class="sp-casi">${s.casi.map(([q, r]) => `<details><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join("")}</div>`, titoli(s).casiS)
      + blocco("Quiz", `<div id="spQ" class="sq"></div>`)
      + blocco("Le parole, a memoria", `<div id="spG" class="fc"></div>`, "Leggi la parola, di' a voce che cosa significa, poi gira.")
      + blocco("Osserva un compagno", `<div class="sp-oss" id="spO"></div>`, "Guardalo per due minuti mentre gioca o esegue, poi scegli. Alla fine digli prima che cosa gli riesce, poi una cosa sola da migliorare.")
      + blocco("Se ti piace, prova anche", `<div class="sp-grid">${simili(s).map(tile).join("")}</div>`, "Chiedono al corpo cose simili.")
  };
  function scheda(app, s, c) {
    const L = schede(s), k = L.some(x => x[0] === c) ? c : "regole", i = L.findIndex(x => x[0] === k), nx = L[i + 1], ord = inOrdine(s.tipo), j = ord.findIndex(x => x.id === s.id), a = ord[j - 1], z = ord[j + 1], t = TIPO[s.tipo];
    T.tinta(s.col);
    app.innerHTML = T.band({ back: ["#/sport/" + t[0], t[1]], t: s.n, s: s.fr, fig: CAMPI[s.campo], cta: `<div class="cta-row"><a class="btn white" href="#/stampa/sport-${s.id}">${H.I.print} Stampa</a><a class="btn ghost" href="#/sport/confronta/${s.id}">${H.I.groups} Confronta</a></div>` })
      + `<div class="seg-wrap sp-seg"><div class="wrap"><nav class="seg four five six" aria-label="Parti della scheda">${L.map(([x, l]) => `<a href="#/sport/${s.id}/${x}"${x === k ? ' class="on" aria-current="page"' : ""}>${IC[x]}<span>${l}</span></a>`).join("")}</nav></div></div>`
      + `<div class="wrap sp-tab">${PARTI[k](s)}
        <nav class="sp-dopo">${nx ? `<a class="btn grad" href="#/sport/${s.id}/${nx[0]}">Continua: ${minu(nx[1])} ${H.I.arr}</a>` : `<a class="btn grad" href="#/sport/${s.id}/regole">Torna alle regole</a>`}</nav>
        <nav class="near" aria-label="Altri sport">${a ? `<a href="#/sport/${a.id}">${H.I.back}<span><small>Precedente</small><b>${esc(a.n)}</b></span></a>` : "<span></span>"}${z ? `<a class="nx" href="#/sport/${z.id}"><span><small>Successivo</small><b>${esc(z.n)}</b></span>${H.I.arr}</a>` : ""}</nav></div>`;
    if (k === "tecnica" && s.gst) window.GESTI.collega(app, s.gst, H.I, H);
    if (k === "tattica" && s.sch) window.TATTICA.collega(app, s.sch, H.I, H);
    if (k === "allenati") {
      T.bindJump(app); const sp = store("_sp"), tc = T.tempoCircuito(s.per.tempo);
      $$("[data-pg]", app).forEach(b => b.onclick = () => { const n = +b.dataset.pg; sp[s.id] = (sp[s.id] || 0) >= n ? n - 1 : n; H.save(); H.sfx(sp[s.id] >= n ? "ok" : "tap"); $$("[data-pg]", app).forEach(x => { const on = sp[s.id] >= +x.dataset.pg; x.closest("li").classList.toggle("ok", on); x.setAttribute("aria-pressed", on); x.textContent = on ? "Tappa raggiunta" : "Ci sono arrivato"; }); });
      if (tc) $("#perGo").onclick = () => T.timer({ n: s.per.t, st: s.per.st.map(([x, y]) => ({ n: x, d: y })), ...tc });
    }
    if (k === "prova") { provaQuiz(s); parole(s); osserva(s); }
    const on = $(".sp-seg .on"); if (on && on.parentNode.scrollWidth > on.parentNode.clientWidth) on.parentNode.scrollLeft = on.offsetLeft - 60;
    if (c) { const g = $(".sp-seg"); window.scrollTo(0, g.offsetTop - 62); }
  }

  /* =================== QUIZ =================== */
  const domande = s => s.qz.map(([q, op, ok, sp]) => ({ q, op, ok, sp, s }));
  function quiz(el, L, o) {
    const Q = L.map(x => ({ ...x, op: mescola(x.op.map((t, i) => ({ t, ok: i === x.ok }))) })); let i = 0, p = 0; const err = [];
    const domanda = () => {
      const x = Q[i];
      el.innerHTML = `<div class="sq-top"><span>Domanda ${i + 1} di ${Q.length}</span><span>${p} ${p === 1 ? "giusta" : "giuste"}</span></div><div class="sq-bar" aria-hidden="true">${Q.map((y, j) => `<i class="${j < i ? (y.g ? "ok" : "no") : j === i ? "ora" : ""}"></i>`).join("")}</div>${o.nome ? `<p class="sq-s">${esc(x.s.n)}</p>` : ""}<h3 tabindex="-1">${esc(x.q)}</h3><div class="sq-o">${x.op.map((y, j) => `<button type="button" data-o="${j}">${esc(y.t)}</button>`).join("")}</div><div class="sq-r" aria-live="polite"></div>`;
      $$("[data-o]", el).forEach(b => b.onclick = () => {
        const y = x.op[+b.dataset.o]; x.g = y.ok; if (y.ok) p++; else err.push(x); H.sfx(y.ok ? "ok" : "no"); H.vib(y.ok ? 20 : [40, 40, 40]);
        $$("[data-o]", el).forEach((z, j) => { z.disabled = true; if (x.op[j].ok) z.classList.add("ok"); else if (z === b) z.classList.add("no"); });
        $(".sq-r", el).innerHTML = `<p><b>${y.ok ? "Giusto." : "No."}</b> ${esc(x.sp)}</p><button type="button" class="btn grad" data-av>${i + 1 < Q.length ? "Avanti" : "Vedi il risultato"}</button>`; $("[data-av]", el).onclick = () => { i++; if (i < Q.length) { domanda(); $("h3", el).focus({ preventScroll: true }); } else fine(); }; $("[data-av]", el).focus({ preventScroll: true });
      });
    };
    const fine = () => {
      const tutto = p === Q.length; if (o.fine) o.fine(p, Q.length); H.sfx(p / Q.length >= .8 ? "win" : "ok"); if (tutto && H.festa) H.festa();
      el.innerHTML = `<div class="sq-f"><p class="sq-v"><b>${p}</b> su ${Q.length}</p><p>${tutto ? "Nessun errore. Ora prova a spiegarlo a qualcuno." : p / Q.length >= .6 ? "Buona base. Rileggi le risposte qui sotto e riprova tra qualche giorno." : "Riapri la scheda, poi torna qui: la seconda volta si ricorda meglio."}</p>${err.length ? `<ul>${err.map(x => `<li><b>${esc(x.q)}</b><span>${esc(x.op.find(y => y.ok).t)}. ${esc(x.sp)}</span>${o.nome ? `<a href="#/sport/${x.s.id}">${esc(x.s.n)}</a>` : ""}</li>`).join("")}</ul>` : ""}<div class="cta-row"><button type="button" class="btn grad" data-ri>${H.I.flip} ${o.altro || "Rifai il quiz"}</button></div></div>`;
      $("[data-ri]", el).onclick = o.rifai || (() => quiz(el, mescola(L), o));
    };
    domanda();
  }
  function provaQuiz(s) {
    const el = $("#spQ"), sq = store("_sq"), r = sq[s.id];
    el.innerHTML = `<div class="sq-i"><p>${s.qz.length} domande su regole, tecnica e tattica.${r ? ` Il tuo risultato migliore è <b>${r.b} su ${r.n}</b>.` : ""}</p><button type="button" class="btn grad" data-via>${H.I.play} Comincia</button></div>`;
    $("[data-via]", el).onclick = () => quiz(el, mescola(domande(s)), { fine: (p, n) => { const x = sq[s.id]; sq[s.id] = { b: Math.max(p, x ? x.b : 0), n }; H.save(); } });
  }
  /* parole da ricordare: quelle che non sai tornano in fondo al mazzo */
  function parole(s) {
    const el = $("#spG"), sg = store("_sg"); let so = new Set(sg[s.id] || []), M = mescola(s.glo.map((_, i) => i).filter(i => !so.has(i)));
    const carta = () => {
      if (!M.length) { el.innerHTML = `<div class="fc-c fc-fin"><p><b>Le sai tutte e ${s.glo.length}.</b></p><button type="button" class="btn small" data-ri>Ricomincia</button></div>`; $("[data-ri]", el).onclick = () => { so = new Set(); sg[s.id] = []; H.save(); M = mescola(s.glo.map((_, i) => i)); carta(); }; return; }
      const [a, b] = s.glo[M[0]]; el.innerHTML = `<button type="button" class="fc-c" data-g><span>${so.size} su ${s.glo.length}</span><b>${esc(a)}</b><em>Tocca per girare</em></button>`;
      $("[data-g]", el).onclick = () => { H.sfx("flip"); el.innerHTML = `<div class="fc-c fc-r"><b>${esc(a)}</b><p>${esc(b)}</p><div class="cta-row"><button type="button" class="btn small" data-si>La sapevo</button><button type="button" class="btn small ghost" data-no>Ancora no</button></div></div>`; $("[data-si]", el).onclick = () => { so.add(M.shift()); sg[s.id] = [...so]; H.save(); H.sfx("ok"); carta(); }; $("[data-no]", el).onclick = () => { M.push(M.shift()); H.sfx("tap"); carta(); }; $("[data-si]", el).focus({ preventScroll: true }); };
    };
    carta();
  }
  const LIV = ["Non ancora", "A volte", "Quasi sempre"];
  function osserva(s) {
    const el = $("#spO"), so = store("_so"), v = so[s.id] = so[s.id] || [];
    el.innerHTML = s.oss.map((t, i) => `<fieldset><legend>${esc(t)}</legend><div>${LIV.map((l, j) => `<label><input type="radio" name="os${i}" value="${j}"${v[i] === j ? " checked" : ""}><span>${l}</span></label>`).join("")}</div></fieldset>`).join("") + `<p class="sp-oo" role="status"></p><button type="button" class="btn small ghost" data-via>Cancella le risposte</button>`;
    const dico = () => { const n = v.filter(x => x != null).length, o = $(".sp-oo", el); if (n < s.oss.length) { o.textContent = n ? `Ti mancano ${s.oss.length - n} voci.` : ""; return; } const top = v.indexOf(Math.max(...v)), lo = v.lastIndexOf(Math.min(...v)); o.innerHTML = v.every(x => x === 2) ? "<b>Tutto a posto:</b> chiedigli di spiegarti come fa." : `<b>Digli per prima cosa:</b> ${esc(minu(s.oss[top]))} <b>Poi proponi di lavorare su questo:</b> ${esc(minu(s.oss[lo]))}`; };
    $$("input", el).forEach(x => x.onchange = () => { v[+x.name.slice(2)] = +x.value; H.save(); dico(); });
    $("[data-via]", el).onclick = () => { so[s.id] = []; H.save(); osserva(s); }; dico();
  }

  /* =================== CONFRONTO =================== */
  function confronta(app, a, b) {
    T.tinta("#2B7A1F"); const A = by(a) || by("pallavolo"), B = by(b) || (by(a) ? simili(A)[0] : by("nuoto"));
    const sel = (id, v, l) => `<label for="${id}">${l}<select id="${id}">${["i", "s"].map(t => `<optgroup label="${TIPO[t][1]}">${inOrdine(t).map(x => `<option value="${x.id}"${x.id === v ? " selected" : ""}>${esc(x.n)}</option>`).join("")}</optgroup>`).join("")}</select></label>`;
    app.innerHTML = T.band({ back: ["#/sport", "Sport"], t: "Confronta due sport", s: "Che cosa chiedono al corpo, quanto spazio serve, che rischi hanno" }) + `<section class="wrap section pr-sec"><div class="cf-s">${sel("cfA", A.id, "Primo sport")}${sel("cfB", B.id, "Secondo sport")}</div><div id="cfO"><p class="mn-wait" role="status">Preparo il confronto…</p></div></section>`;
    const vai = () => { location.hash = `#/sport/confronta/${$("#cfA").value}/${$("#cfB").value}`; }; $("#cfA").onchange = vai; $("#cfB").onchange = vai;
    Promise.all([dati(A.id), dati(B.id)]).then(([x, y]) => {
      const o = $("#cfO"); if (!o) return; const d = A.p.map((v, i) => [B.p[i] - v, i]).sort((m, n) => Math.abs(n[0]) - Math.abs(m[0])), g = d[0], u = d.filter(m => m[0] === 0).map(m => QUAL[m[1]].toLowerCase());
      const riga = (t, f) => `<tr><th scope="row">${t}</th><td>${f(x)}</td><td>${f(y)}</td></tr>`;
      o.innerHTML = `<div class="cf-k"><span class="v0">${esc(A.n)}</span><span class="v1">${esc(B.n)}</span></div>${barre(A.p, B.p)}<p class="note">Da 1 a 5, stima indicativa per chi lo pratica a scuola o in una società.</p>
        <p class="sp-idea">${A.id === B.id ? "Hai scelto due volte lo stesso sport: cambiane uno." : g[0] ? `La differenza più grande è nella voce «${QUAL[g[1]].toLowerCase()}»: conta di più ${g[0] > 0 ? "nel secondo" : "nel primo"}.${u.length ? ` Chiedono invece lo stesso impegno in ${u.join(", ").replace(/, ([^,]*)$/, " e $1")}.` : ""}` : "Chiedono al corpo cose molto simili."}</p>
        <div class="sp-rec cf-t"><table><thead><tr><td></td><th scope="col">${esc(A.n)}</th><th scope="col">${esc(B.n)}</th></tr></thead><tbody>${riga("In due parole", q => esc(q.fr))}${riga("Spazio e misure", q => q.mis.slice(0, 3).map(m => `<b>${esc(m[0])}:</b> ${esc(m[1])}`).join("<br>"))}${riga("Energia", q => esc(q.cor.e))}${riga("Muscoli", q => q.cor.m.map(m => `<b>${esc(m[0])}:</b> ${esc(m[1])}`).join("<br>"))}${riga("Infortunio tipico", q => `<b>${esc(q.inf[0][0])}.</b> ${esc(q.inf[0][2])}`)}${riga("A scuola", q => esc(q.scu))}</tbody></table></div>
        <div class="cta-row"><a class="btn" href="#/sport/${A.id}">Apri ${esc(A.n)}</a><a class="btn" href="#/sport/${B.id}">Apri ${esc(B.n)}</a></div>`;
    }).catch(() => { const o = $("#cfO"); if (o) o.innerHTML = NIENTE; });
  }

  /* =================== SFIDA =================== */
  function sfida(app) {
    T.tinta("#2B7A1F"); const sq = store("_sq");
    app.innerHTML = T.band({ back: ["#/sport", "Sport"], t: "Sfida sportiva", s: "Dieci domande da dieci sport diversi" }) + `<section class="wrap section pr-sec"><div class="pr-chips" role="group" aria-label="Da quali sport">${[["", "Tutti"], ["i", "Individuali"], ["s", "Di squadra"]].map(([k, l], i) => `<button type="button" data-t="${k}" aria-pressed="${!i}">${l}</button>`).join("")}</div><div id="sfO" class="sq"></div></section>`;
    let t = ""; const el = $("#sfO");
    const inizio = () => { const r = sq["_" + (t || "t")]; el.innerHTML = `<div class="sq-i"><p>Ogni volta le domande cambiano.${r ? ` Il tuo record è <b>${r.b} su ${r.n}</b>.` : ""}</p><button type="button" class="btn grad" data-via>${H.I.play} Comincia</button></div>`; $("[data-via]", el).onclick = parti; };
    const parti = () => {
      const L = S.filter(x => !t || x.tipo === t), P = mescola(L).slice(0, 10); el.innerHTML = `<p class="mn-wait" role="status">Pesco le domande…</p>`;
      Promise.all(P.map(x => dati(x.id))).then(A => { if (!el.isConnected) return; let Q = A.map(s => mescola(domande(s))[0]); while (Q.length < 10) { const s = A[Q.length % A.length], x = mescola(domande(s)).find(q => !Q.some(z => z.q === q.q)); Q.push(x); } quiz(el, Q, { nome: 1, altro: "Un'altra sfida", rifai: parti, fine: (p, n) => { const k = "_" + (t || "t"), x = sq[k]; sq[k] = { b: Math.max(p, x ? x.b : 0), n }; H.save(); } }); }).catch(() => { el.innerHTML = NIENTE; });
    };
    $$("[data-t]", app).forEach(b => b.onclick = () => { t = b.dataset.t; $$("[data-t]", app).forEach(x => x.setAttribute("aria-pressed", String(x === b))); inizio(); }); inizio();
  }

  const NIENTE = `<div class="empty">Non riesco ad aprire la scheda. Controlla la connessione e riprova.<br><button class="btn small" style="margin-top:14px" type="button" onclick="location.reload()">Riprova</button></div>`;
  function pagina(app, h, strumenti, b, c, d) {
    H = h; T = strumenti; const s = by(b);
    if (b === "confronta") return confronta(app, c, d); if (b === "sfida") return sfida(app); if (!s) return elenco(app, b);
    const qui = location.hash; if (!D()[s.id] || !window.GESTI) { T.tinta(s.col); app.innerHTML = T.band({ back: ["#/sport/" + TIPO[s.tipo][0], TIPO[s.tipo][1]], t: s.n, s: s.fr, fig: CAMPI[s.campo] }) + `<section class="wrap section"><p class="mn-wait" role="status">Apro la scheda…</p></section>`; }
    return Promise.all([dati(s.id), ...FILE.map(H.carica)]).then(([x]) => { if (location.hash === qui) scheda(app, x, c); }).catch(() => { if (location.hash === qui) app.insertAdjacentHTML("beforeend", `<section class="wrap section">${NIENTE}</section>`); });
  }

  /* =================== STAMPA =================== */
  function foglio(x) {
    const box = (t, c, u) => `<section class="mp-c${u ? " unito" : ""}"><h2>${t}</h2>${c}</section>`, ul = (l, o) => `<${o || "ul"}>${l.map(y => `<li>${esc(y)}</li>`).join("")}</${o || "ul"}>`, pp = l => l.map(([a, t]) => `<p><b>${esc(a)}.</b> ${esc(t)}</p>`).join("");
    return `<div class="sh-box pr-2"><p>${esc(x.idea)}</p><div class="pr-cm" style="--sc:${x.col}">${CAMPI[x.campo]}</div></div>`
      + box(titoli(x).reg, `${x.nov ? `<p><b>Che cosa è cambiato.</b> ${esc(x.nov)}</p>` : ""}${pp(x.reg)}`)
      + (x.arb ? box(x.arb.length > 3 ? "I segnali dell'arbitro" : "I segnali dei giudici", `<div class="pr-sgn" style="--sc:${x.col}">${window.SEGNALI.html(x.arb)}</div>`) : "")
      + box("Misure e attrezzi", `<p>${x.mis.map(([a, t]) => `<b>${esc(a)}:</b> ${esc(t)}`).join(". ")}.</p>`)
      + (x.gst ? box("Gesti, fase per fase", `<div style="--sc:${x.col}">${x.gst.map(window.GESTI.stampa).join("")}</div>`) : "")
      + box("Fondamentali", `<table class="pr-tab"><thead><tr><th style="width:22%">Gesto</th><th>Come si fa</th><th>Errore tipico</th></tr></thead><tbody>${x.fond.map(f => `<tr><td><b>${esc(f[0])}</b></td><td>${esc(f[1])}</td><td>${esc(f[2])}</td></tr>`).join("")}</tbody></table>`)
      + box(esc(x.ruo.t), pp(x.ruo.v)) + box(esc(x.tat.t), pp(x.tat.v)) + (x.sch ? box("Schemi", `<div style="--sc:${x.col}">${x.sch.map(window.TATTICA.stampa).join("")}</div>`) : "")
      + box("Che cosa chiede al corpo", `<p>${x.cor.p.map((v, i) => `${QUAL[i].toLowerCase()} ${v}/5`).join(", ").replace(/^./, m => m.toUpperCase())} (stima indicativa).</p><p>${esc(x.cor.e)}</p><p>${x.cor.m.map(([a, t]) => `<b>${esc(a)}:</b> ${esc(t)}`).join("; ")}.</p><p><b>La ricerca.</b> ${esc(x.cor.d[0])} (${esc(x.cor.d[1])})</p>`)
      + box("Riscaldamento", `<p>${x.ris.map(([a, t]) => `<b>${esc(a)}:</b> ${esc(t)}`).join(" ")}</p>`)
      + box("Progressione didattica", `<table class="pr-tab"><thead><tr><th style="width:24%">Tappa</th><th>Esercizi</th><th style="width:28%">Vai avanti quando</th></tr></thead><tbody>${x.prog.map((p, i) => `<tr><td><b>${i + 1}. ${esc(p.t)}</b><br>${esc(p.ob)}</td><td>${p.es.map(esc).join("<br>")}</td><td>${esc(p.ok)}</td></tr>`).join("")}</tbody></table>`)
      + box("Esercizi", x.ese.map(e => `<p><b>${esc(e.n)}</b> (${esc(e.org)}, ${esc(e.q)}). ${esc(e.c)} <i>Più facile:</i> ${esc(e.f)} <i>Più difficile:</i> ${esc(e.d)}</p>`).join(""))
      + box(esc(x.per.t), `<p><b>Materiale:</b> ${esc(x.per.mat)}. <b>Tempi:</b> ${esc(x.per.tempo)}.</p><ol>${x.per.st.map(([a, t]) => `<li><b>${esc(a)}.</b> ${esc(t)}</li>`).join("")}</ol>`)
      + box("Un percorso di sei lezioni", `<table class="pr-tab"><tbody>${x.mod.map(([a, t, c], i) => `<tr><td style="width:24%"><b>${i + 1}. ${esc(a)}</b></td><td>${esc(t)}</td><td style="width:30%">${esc(c)}</td></tr>`).join("")}</tbody></table>`)
      + box("Infortuni e prevenzione", x.inf.map(([a, t, c]) => `<p><b>${esc(a)}.</b> ${esc(t)} <i>Previeni:</i> ${esc(c)}</p>`).join("")) + box("Sicurezza e adattamenti a scuola", `<p>${esc(x.sic)}</p><p>${esc(x.scu)}</p><p>${esc(x.ada)}</p>`)
      + box("Scheda di osservazione", `<table class="pr-tab"><thead><tr><th>Che cosa guardo</th>${LIV.map(l => `<th style="width:13%">${l}</th>`).join("")}</tr></thead><tbody>${x.oss.map(t => `<tr><td>${esc(t)}</td><td></td><td></td><td></td></tr>`).join("")}</tbody></table>`, true)
      + box(titoli(x).casi, `<ol>${x.casi.map(q => `<li>${esc(q[0])}</li>`).join("")}</ol>`) + box("Quiz", `<ol>${x.qz.map(([q, o]) => `<li>${esc(q)}<ol type="a">${o.map(t => `<li>${esc(t)}</li>`).join("")}</ol></li>`).join("")}</ol>`)
      + box("Parole da sapere", `<p>${x.glo.map(([a, t]) => `<b>${esc(a)}:</b> ${esc(t)}`).join(" ")}</p>`) + box("Storia", pp(x.sto) + (x.gen && x.gen.length ? pp(x.gen) : ""))
      + (x.rec ? box(esc(x.rec.t), `<table class="pr-tab"><thead><tr><th>Gara</th><th>Uomini</th><th>Donne</th></tr></thead><tbody>${x.rec.r.map(r => `<tr>${r.map(t => `<td>${esc(t)}</td>`).join("")}</tr>`).join("")}</tbody></table><p>${esc(x.rec.n || "")} ${cap(x.rec.a)}.</p>`) : "")
      + box("Collegamenti", x.lega.map(([a, t]) => `<p><b>${esc(a)}:</b> ${esc(t)}</p>`).join(""))
      + box("Risposte", `<p><b>Casi.</b> ${x.casi.map((q, i) => `${i + 1}. ${esc(q[1])}`).join(" ")}</p><p><b>Quiz.</b> ${x.qz.map(([, , k, t], i) => `${i + 1}. ${"abcd"[k]}: ${esc(t)}`).join(" ")}</p>`) + `<section class="mp-c sh-fonti"><h2>Fonti:</h2>${ul([...x.fonti, x.cor.d[1] + (x.cor.d[2] ? ", doi " + x.cor.d[2] : "")])}</section>`;
  }
  const stampa = (h, strumenti, id) => { H = h; T = strumenti; return Promise.all([dati(id), ...FILE.map(H.carica)]).then(([x]) => foglio(x)); };
  /* tutte le schede di un tipo in un solo documento: serve per i PDF di docs/ (strumenti/pdf-sport.py) */
  const stampaTutti = (h, strumenti, t) => { H = h; T = strumenti; const L = inOrdine(t); return Promise.all([Promise.all(L.map(s => dati(s.id))), ...FILE.map(H.carica)]).then(([A]) => `<section class="mp-cov"><img src="assets/logo-galilei.jpg" alt="Liceo Galilei Verona"><h1>${TIPO[t][1]}</h1><p>Regole, tecnica, tattica, allenamento, storia</p><ol>${A.map(s => `<li><b>${esc(s.n)}</b><span>${esc(s.fr)}</span></li>`).join("")}</ol><p class="mp-by">Prof. Andrea Bertelli, Liceo Statale «Galileo Galilei», Verona</p></section>${A.map(s => `<section class="sp-pag"><h1>${esc(s.n)}</h1>${foglio(s)}</section>`).join("")}`); };
  const indice = h => { H = h; return Promise.all(S.map(s => dati(s.id))).then(L => L.flatMap(s => { const u = "#/sport/" + s.id + "/", v = (k, h2, tx) => ({ u: u + k, k: "Sport", h: h2, tx: tx.flat(4).filter(x => typeof x === "string").join(" ") }); return [v("regole", s.n, [s.fr, s.idea, s.reg, s.mis, s.glo]), v("tecnica", s.n + ": tecnica", [s.fond, (s.gst || []).map(g => [g.n, g.k.map(p => p.tx)])]), v("tattica", s.n + ": " + schede(s)[2][1].toLowerCase(), [s.ruo.v, s.tat.v, (s.sch || []).map(x => [x.n, x.st.map(p => p.tx)])]), v("allenati", s.n + ": allenamento", [s.prog.map(p => [p.t, p.es]), s.ese.map(e => [e.n, e.c]), s.inf, s.cor.e, s.cor.m]), v("storia", s.n + ": storia", [s.sto, s.gen || [], s.ada, s.lega])]; })); };
  return { pagina, stampa, stampaTutti, indice, inOrdine, TIPO, simili, IC };
})();
