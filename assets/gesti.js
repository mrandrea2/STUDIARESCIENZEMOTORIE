/* GESTI IN MOVIMENTO — l'omino di figure.js che si muove tra pose chiave. Disegni originali.
   Un gesto: { n nome, w larghezza scena, sf sfondo SVG, tl attrezzo, ciclo, k: [pose], due: [pose della seconda figura] }
   Una posa: angoli come in figure.js (0 = destra, 90 = giù, -90 = su) e in più
     s secondi dalla posa precedente · x posizione dell'anca · pin [articolazione, x] punto fermo a terra · hy altezza dell'anca in volo
     fl altezza del piano su cui poggia · su il piede che poggia (f o f2) quando l'altro scende più in basso
     ra angolo dell'attrezzo (rb del secondo) · ap dove va l'attrezzo quando lascia la mano · b palla: [x, altezza da terra] oppure "m" "m2" "mm" "f" (attaccata) · ba arco del volo
     n nome della fase · tx che cosa fare · m muscoli al lavoro (le pose senza n sono solo di passaggio) */
window.GESTI = (function () {
  "use strict";
  const D = { t: 40, h: 16, th: 27, sh: 27, ft: 9, ua: 18, fa: 18 }, FL = 160, RD = Math.PI / 180;
  const go = (p, a, l) => [p[0] + l * Math.cos(a * RD), p[1] + l * Math.sin(a * RD)], n1 = v => Math.round(v * 10) / 10;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const vett = p => { const L = p.L || [90, 90, 0], R = p.R || L, A = p.A || [90, 90], B = p.B || A, z = (a, i, d) => a[i] == null ? d : a[i]; return [p.t, p.c == null ? p.t : p.c, L[0], L[1], z(L, 2, 0), R[0], R[1], z(R, 2, 0), A[0], A[1], B[0], B[1]]; };
  function corpo(v) {
    const o = [0, 0], s = go(o, v[0], D.t), h = go(s, v[1], D.h), k = go(o, v[2], D.th), f = go(k, v[3], D.sh), ft = go(f, v[4], D.ft), k2 = go(o, v[5], D.th), f2 = go(k2, v[6], D.sh), ft2 = go(f2, v[7], D.ft), e = go(s, v[8], D.ua), m = go(e, v[9], D.fa), e2 = go(s, v[10], D.ua), m2 = go(e2, v[11], D.fa);
    return { o, s, h, k, f, ft, k2, f2, ft2, e, m, e2, m2 };
  }
  const basso = q => Math.max(q.o[1] + 2, q.s[1] + 2, q.h[1] + 6, q.k[1], q.f[1], q.ft[1], q.k2[1], q.f2[1], q.ft2[1], q.e[1], q.m[1], q.e2[1], q.m2[1]);
  const suolo = (q, g) => (g && g.fl != null ? g.fl : FL) - 4 - (g && g.su ? Math.max(q[g.su][1], q[g.su.replace("f", "ft")][1]) : basso(q));
  /* curva morbida che passa per tutte le pose */
  function curva(T, V, t, per) {
    const n = T.length; if (n < 2) return V[0]; let i = 0; while (i < n - 2 && t > T[i + 1]) i++;
    const d = T[i + 1] - T[i] || 1, u = Math.max(0, Math.min(1, (t - T[i]) / d)), dt = T[n - 1] - T[0], dv = V[n - 1] - V[0];
    const pend = j => j > 0 && j < n - 1 ? (V[j + 1] - V[j - 1]) / (T[j + 1] - T[j - 1]) : per ? (V[1] - (V[n - 2] - dv)) / (T[1] - (T[n - 2] - dt)) : 0;
    const a = pend(i) * d, b = pend(i + 1) * d, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * V[i] + (u3 - 2 * u2 + u) * a + (-2 * u3 + 3 * u2) * V[i + 1] + (u3 - u2) * b;
  }
  /* prepara tempi, angoli e posizione dell'anca di ogni posa */
  function prepara(g, chiavi) {
    let t = 0; const T = chiavi.map((p, i) => (t += i ? (p.s || .35) : 0)), V = chiavi.map(vett), Q = V.map(corpo);
    const Y = chiavi.map((p, i) => p.hang ? p.hang[1] - Q[i].m[1] : p.hy != null ? FL - p.hy : suolo(Q[i], p));
    const X = chiavi.map((p, i) => p.hang ? p.hang[0] - Q[i].m[0] : p.pin ? p.pin[1] - Q[i][p.pin[0]][0] : p.x == null ? (g.w || 300) / 2 : p.x);
    return { g, k: chiavi, T, V, X, Y, ra: chiavi.map(p => p.ra || 0), rb: chiavi.map(p => p.rb || 0), per: g.ciclo, tot: t };
  }
  function stato(P, t) {
    const { k, T, V, X, Y } = P, n = T.length; let i = 0; while (i < n - 2 && t > T[i + 1]) i++;
    const v = V[0].map((_, j) => curva(T, V.map(a => a[j]), t, P.per)), q = corpo(v), a = k[i], b = k[i + 1] || a;
    let x, y;
    if (a.hang && b.hang) { x = a.hang[0] - q.m[0]; y = a.hang[1] - q.m[1]; }
    else {
      x = a.pin && b.pin && a.pin[0] === b.pin[0] && a.pin[1] === b.pin[1] ? a.pin[1] - q[a.pin[0]][0] : curva(T, X, t, P.per);
      y = a.hy == null && b.hy == null && !a.hang && !b.hang && a.fl === b.fl ? suolo(q, a) : curva(T, Y, t, P.per);
    }
    Object.keys(q).forEach(j => { q[j] = [q[j][0] + x, q[j][1] + y]; }); q.mm = [(q.m[0] + q.m2[0]) / 2, (q.m[1] + q.m2[1]) / 2];
    const u = T[i + 1] > T[i] ? (t - T[i]) / (T[i + 1] - T[i]) : 0, ps = p => p.b == null ? null : typeof p.b === "string" ? [q[p.b][0] + (p.bo ? p.bo[0] : 0), q[p.b][1] + (p.bo ? p.bo[1] : 0)] : [p.b[0], FL - p.b[1]];
    const pa = ps(a), pb = ps(b), palla = pa && pb ? [pa[0] + (pb[0] - pa[0]) * u, pa[1] + (pb[1] - pa[1]) * u - 4 * (b.ba || 0) * u * (1 - u)] : u < 1 ? pa : pb;
    /* ap: posizione dell'attrezzo quando lascia la mano */
    const vola = a.ap || b.ap ? j => { const f = p => p.ap ? [p.ap[0], FL - p.ap[1]] : q[j], c = f(a), d = f(b); return [c[0] + (d[0] - c[0]) * u, c[1] + (d[1] - c[1]) * u]; } : null;
    return { q, palla, vola, ra: curva(T, P.ra, t, P.per), rb: curva(T, P.rb, t, P.per) };
  }
  /* attrezzi: disegnati dall'origine verso destra, poi ruotati */
  const TL = {
    tennis: `<path d="M-3 0H15" stroke-width="4"/><ellipse cx="27" cy="0" rx="12" ry="8.5" fill="rgba(255,255,255,.14)" stroke-width="2.6"/>`,
    volano: `<path d="M-3 0H20" stroke-width="2.4"/><ellipse cx="30" cy="0" rx="10" ry="6.5" fill="rgba(255,255,255,.14)" stroke-width="2.2"/>`,
    pickle: `<path d="M-3 0H8" stroke-width="4.5"/><rect x="8" y="-8" width="20" height="16" rx="5" fill="#FFC23D" stroke="none"/>`,
    lama: `<path d="M3 0H52" stroke-width="2"/><path d="M3 -5Q8 0 3 5" stroke-width="3"/><path d="M-4 0H3" stroke-width="4"/>`,
    bastoncino: `<path d="M0 0H56" stroke-width="2.6"/>`,
    giavellotto: `<path d="M-34 0H42" stroke-width="2.6"/>`,
    bastone: `<path d="M-52 0H52" stroke-width="3.4"/>`,
    testimone: `<path d="M-7 0H9" stroke-width="5"/>`,
    disco: `<ellipse cx="9" cy="0" rx="12" ry="3.4" fill="#FFC23D" stroke="none"/>`,
    bilanciere: `<circle r="21" fill="rgba(255,194,61,.22)" stroke-width="3"/><circle r="3.6" fill="#FFC23D" stroke="none"/>`,
    ovale: `<ellipse cx="0" cy="0" rx="12" ry="7.5" fill="#FFC23D" stroke="#14213F" stroke-width="1.5"/>`,
    kettlebell: `<path d="M0 0L6 -4M0 0L6 4" stroke-width="3"/><circle cx="14" cy="0" r="8.5" fill="#FFC23D" stroke="none"/>`
  };
  const path = l => "M" + l.map(p => n1(p[0]) + " " + n1(p[1])).join("L");
  function figura(q, cl) {
    return `<g class="gs-o ${cl || ""}"><g class="gs-l"><path d="${path([q.o, q.k2, q.f2, q.ft2])}"/><path d="${path([q.s, q.e2, q.m2])}"/></g><path class="gs-t" d="${path([q.o, q.s])}"/><path class="gs-g" d="${path([q.o, q.k, q.f, q.ft])}"/><path class="gs-a" d="${path([q.s, q.e, q.m])}"/><circle cx="${n1(q.h[0])}" cy="${n1(q.h[1])}" r="9.5"/></g>`;
  }
  function fotogramma(g, t) {
    const P = g._p || (g._p = [prepara(g, g.k), ...(g.due ? [prepara(g, g.due.map((p, i) => ({ ...p, s: g.k[i].s })))] : [])]), s = stato(P[0], t), alt = P[1] && stato(P[1], t);
    const at = [].concat(g.tl || []).map(a => { const o = typeof a === "string" ? { d: a } : a, j = s.vola ? s.vola(o.j || "m") : s.q[o.j || "m"]; return `<g class="gs-p" transform="translate(${n1(j[0])} ${n1(j[1])}) rotate(${n1(s[o.v || "ra"])})">${TL[o.d]}</g>`; });
    const pl = s.palla ? `<circle class="gs-b" cx="${n1(s.palla[0])}" cy="${n1(s.palla[1])}" r="${g.br || 7}"/>` : "";
    return (alt ? figura(alt.q, "gs-2") : "") + (g.dietro ? at.join("") : "") + figura(s.q) + (g.dietro ? "" : at.join("")) + pl;
  }
  const tot = g => { fotogramma(g, 0); return g._p[0].tot; };
  const fasi = g => { fotogramma(g, 0); return g.k.map((p, i) => ({ ...p, T: g._p[0].T[i] })).filter(p => p.n); };
  const pavimento = g => g.acqua ? "" : `<path class="gs-s" d="M6 ${FL}H${(g.w || 300) - 6}"/>`;
  const box = g => `0 ${g.top == null ? 14 : g.top} ${g.w || 300} ${FL + 10 - (g.top == null ? 14 : g.top)}`;
  const scena = (g, t, cl) => `<svg class="gs ${cl || ""}" viewBox="${box(g)}" aria-hidden="true">${pavimento(g)}${g.sf ? `<g class="gs-p">${g.sf}</g>` : ""}<g data-mv>${fotogramma(g, t)}</g></svg>`;
  /* miniatura di una fase: inquadra la figura */
  function mini(g, f) {
    fotogramma(g, 0); const s = stato(g._p[0], f.T), w = 150, W = g.w || 300, cx = Math.max(w / 2, Math.min(W - w / 2, (s.q.o[0] + s.q.s[0]) / 2)), top = g.top == null ? 14 : g.top, h = FL + 8 - top;
    return `<svg class="gs gs-m" viewBox="${n1(cx - w / 2)} ${top} ${w} ${h}" aria-hidden="true">${pavimento(g)}${g.sf ? `<g class="gs-p">${g.sf}</g>` : ""}${fotogramma(g, f.T)}</svg>`;
  }
  /* il riquadro con i comandi; I = icone di app.js */
  function html(g, i, I) {
    const F = fasi(g);
    return `<div class="gst" data-gst="${i}"><div class="gst-st">${scena(g, F[0].T)}</div>
      <div class="gst-c"><button type="button" class="btn small" data-play>${I.play}<span>Guarda</span></button><button type="button" class="btn small ghost" data-lento aria-pressed="false">Al rallentatore</button></div>
      <ol class="gst-f">${F.map((f, j) => `<li><button type="button" data-f="${j}"${j ? "" : ' aria-current="step"'}>${mini(g, f)}<b>${j + 1}. ${esc(f.n)}</b></button></li>`).join("")}</ol>
      <div class="gst-x" aria-live="polite"></div></div>`;
  }
  const testo = f => `<p>${esc(f.tx)}</p>${f.m ? `<p class="gst-mu"><b>Lavorano:</b> ${esc(f.m)}</p>` : ""}`;
  function collega(r, L, I, H) {
    r.querySelectorAll("[data-gst]").forEach(b => {
      const g = L[+b.dataset.gst], F = fasi(g), mv = b.querySelector(".gst-st [data-mv]"), x = b.querySelector(".gst-x"), pl = b.querySelector("[data-play]"), le = b.querySelector("[data-lento]"), bt = [...b.querySelectorAll("[data-f]")];
      let id = 0, t = F[0].T, gia = -1, prima = 0, giri = 0, lento = false; const fine = tot(g);
      const fase = j => { if (j === gia) return; gia = j; x.innerHTML = testo(F[j]); bt.forEach((y, i) => { if (i === j) y.setAttribute("aria-current", "step"); else y.removeAttribute("aria-current"); }); };
      const mostra = () => { mv.innerHTML = fotogramma(g, t); let j = 0; F.forEach((f, i) => { if (t >= f.T - .02) j = i; }); fase(j); };
      const ferma = () => { cancelAnimationFrame(id); id = 0; pl.innerHTML = `${I.play}<span>Guarda</span>`; pl.setAttribute("aria-pressed", "false"); };
      const passo = o => { const dt = prima ? Math.min(.05, (o - prima) / 1000) : 0; prima = o; t += dt * (lento ? .3 : 1); if (t >= fine) { if (++giri < (g.ciclo ? 8 : 2)) t = g.ciclo ? t - fine : 0; else { t = fine; mostra(); ferma(); return; } } mostra(); id = requestAnimationFrame(passo); };
      pl.onclick = () => { if (id) { ferma(); return; } if (t >= fine - .01) t = 0; giri = 0; prima = 0; pl.innerHTML = `${I.stop}<span>Ferma</span>`; pl.setAttribute("aria-pressed", "true"); id = requestAnimationFrame(passo); };
      le.onclick = () => { lento = !lento; le.setAttribute("aria-pressed", String(lento)); };
      bt.forEach((y, i) => { y.onclick = () => { if (id) ferma(); t = F[i].T; mostra(); }; });
      fase(0); H.stopOnLeave(() => cancelAnimationFrame(id));
    });
  }
  /* per la stampa: le fasi una accanto all'altra */
  const stampa = g => `<div class="gst-pr"><h3>${esc(g.n)}</h3><div style="--n:${Math.max(5, fasi(g).length)}">${fasi(g).map((f, j) => `<figure>${mini(g, f)}<figcaption><b>${j + 1}. ${esc(f.n)}.</b> ${esc(f.tx)}</figcaption></figure>`).join("")}</div></div>`;
  return { html, collega, stampa, scena, fasi, tot, fotogramma, mini };
})();
