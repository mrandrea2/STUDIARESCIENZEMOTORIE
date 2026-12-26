/* LEZIONI (window.LEZ) — slide con spiegazione, domande alla classe, prove pratiche, grafici e disegni.
   Si carica solo quando si apre una lezione, un manuale o una stampa.

   UNA SLIDE  { t: tipo, h: titolo (una frase che dice il concetto; i due punti si aggiungono da soli), p: testo o [testi], l: [["Parola", "spiegazione"], …],
                fig: chiave del disegno, cap: didascalia, src: fonte dei dati, g: 1 disegno grande, sp: spiegazione sotto la slide ("\n" = a capo) }
   Tipi: cover · apri (domanda di partenza: h, p) · testo (se manca t) · graf (grafico: l = come si legge) · passi (v: [[titolo, testo], …]) · conf (c: [{ h, l }, …]) ·
         tab (th, r) · conto (f: formula, r: [["che cosa", "conto"], …], e: esito) · prova (l: passi, os: che cosa osservi, min) ·
         quiz (o: opzioni, ok: indice, pq: perché) · caso (p, a: soluzione) · miti (v: [[frase, vero?, perché], …]) · chiudi (p: risposta alla domanda di partenza) · fine (l) · fonti (l)
   Colori con un significato: avorio = spiego, blu = pensa, corallo = prova tu.
   DISEGNI  LEZ.fig("chiave", LEZ.S(`…`)) in data/figure/<argomento>.js. Larghezza 360, scritte da 14 in su. */
window.LEZ = (function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<em>$1</em>");
  const nudo = s => String(s == null ? "" : s).replace(/\*+/g, "");
  const tit = h => md(h) + (/[?!:.…]$/.test(nudo(h)) ? "" : ":");
  const arr = x => x == null ? [] : Array.isArray(x) ? x : [x];
  const ILL = window.ILL = window.ILL || {};

  /* =================== DISEGNI =================== */
  const C = { n: "#14213F", c: "#CF4226", b: "#2F5FB8", a: "#BFD0EC", s: "#E3DAC5", g: "#5A6175", w: "#FFFFFF", r: "#F3B9A6", v: "#2E7D5B", y: "#E0A32E", m: "#A9BDE0" };
  const n1 = v => Math.round(v * 10) / 10;
  const S = (corpo, w, h) => `<svg class="fgl" viewBox="0 0 ${w || 360} ${h || 290}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${corpo}</svg>`;
  /* testo: T(x, y, "riga\\nriga", { s: corpo, w: peso, c: colore, a: "m" centro | "e" destra, i: corsivo, l: interlinea }) */
  const SC = { "#CF4226": "#B5341A", "#E0A32E": "#7F5200", "#BFD0EC": "#2F5FB8" }; /* colori troppo chiari per una scritta */
  function T(x, y, t, o) {
    o = o || {}; o = { ...o, c: SC[o.c] && !o.f ? SC[o.c] : o.c }; const s = o.s || 14, R = String(t).split("\n"), an = o.a === "m" ? ' text-anchor="middle"' : o.a === "e" ? ' text-anchor="end"' : "";
    return `<text x="${n1(x)}" y="${n1(y)}" font-size="${s}" font-weight="${o.w || 600}" fill="${o.c || C.n}"${an}${o.i ? ' font-style="italic"' : ""}>${R.length > 1 ? R.map((r, i) => `<tspan x="${n1(x)}"${i ? ` dy="${o.l || n1(s * 1.18)}"` : ""}>${esc(r)}</tspan>`).join("") : esc(t)}</text>`;
  }
  /* freccia dritta (o curva con cx, cy) con la punta piena */
  function fr(x1, y1, x2, y2, o) {
    o = o || {}; const c = o.c || C.n, w = o.w || 3, p = o.p || 9, q = o.cx == null, a = Math.atan2(y2 - (q ? y1 : o.cy), x2 - (q ? x1 : o.cx)), bx = x2 - Math.cos(a) * p * .9, by = y2 - Math.sin(a) * p * .9;
    const L = (u, v) => `${n1(x2 - Math.cos(a) * p * u + Math.sin(a) * p * v)} ${n1(y2 - Math.sin(a) * p * u - Math.cos(a) * p * v)}`;
    return `<path d="M${n1(x1)} ${n1(y1)} ${q ? "L" : `Q${n1(o.cx)} ${n1(o.cy)} `}${n1(bx)} ${n1(by)}" fill="none" stroke="${c}" stroke-width="${w}"${o.d ? ` stroke-dasharray="${o.d}"` : ""} stroke-linecap="round"/><path d="M${n1(x2)} ${n1(y2)} L${L(1.25, .62)} L${L(1.25, -.62)}Z" fill="${c}"/>`;
  }
  const box = (x, y, w, h, o) => { o = o || {}; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r == null ? 8 : o.r}" fill="${o.f || C.w}"${o.k ? ` stroke="${o.k}" stroke-width="${o.sw || 2}"` : ""}/>`; };
  /* riquadro con testo centrato */
  const bt = (x, y, w, h, t, o) => { o = o || {}; const s = o.s || 14, R = String(t).split("\n").length; return box(x, y, w, h, o) + T(x + w / 2, y + h / 2 + s * .35 - (R - 1) * s * .59, t, { s, w: o.w || 700, c: o.c, a: "m" }); };
  /* curva morbida che non inventa massimi (interpolazione monotona) */
  function curva(P) {
    const n = P.length; if (n < 3) return "M" + P.map(p => n1(p[0]) + " " + n1(p[1])).join("L"); const d = [], m = [];
    for (let i = 0; i < n - 1; i++) d[i] = (P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0] || 1e-6);
    m[0] = d[0]; m[n - 1] = d[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]);
    let s = `M${n1(P[0][0])} ${n1(P[0][1])}`; for (let i = 0; i < n - 1; i++) { const h = (P[i + 1][0] - P[i][0]) / 3; s += `C${n1(P[i][0] + h)} ${n1(P[i][1] + m[i] * h)} ${n1(P[i + 1][0] - h)} ${n1(P[i + 1][1] - m[i + 1] * h)} ${n1(P[i + 1][0])} ${n1(P[i + 1][1])}`; }
    return s;
  }
  const it = v => String(v).replace(".", ",").replace("-", "−");
  /* assi: x e y = { a: minimo, b: massimo, t: [tacche], n: nome dell'asse, f: come scrivere le tacche } */
  function assi(o, m, w, h) {
    const X = v => m.l + (v - o.x.a) / (o.x.b - o.x.a) * (w - m.l - m.r), Y = v => h - m.b - (v - o.y.a) / (o.y.b - o.y.a) * (h - m.t - m.b); let g = "";
    (o.y.t || []).forEach(v => { g += `<path d="M${m.l} ${n1(Y(v))}H${w - m.r}" stroke="${v === (o.y.z == null ? o.y.a : o.y.z) ? C.n : "#D5CCB6"}" stroke-width="${v === (o.y.z == null ? o.y.a : o.y.z) ? 2 : 1}"/>` + (o.y.nt ? "" : T(m.l - 7, Y(v) + 4.5, o.y.f ? o.y.f(v) : it(v), { s: 13, a: "e", c: C.g })); });
    (o.x.t || []).forEach(v => { const k = Array.isArray(v) ? v[0] : v, t = Array.isArray(v) ? v[1] : o.x.f ? o.x.f(v) : it(v); g += T(X(k), h - m.b + 18, t, { s: 13, a: "m", c: C.g }); });
    if (o.x.n) g += T((m.l + w - m.r) / 2, h - 5, o.x.n, { s: 14, a: "m", w: 700 }); if (o.y.n) g += T(4, 15, o.y.n, { s: 14, w: 700 });
    return { X, Y, g };
  }
  /* grafico a linee: s = [{ d: [[x, y], …], c, n: nome, p: [x, y] posizione del nome, a: ancora, tr: tratteggio, ar: 1 area piena, dr: 1 linee dritte, pt: 1 punti }]
     z = [[x0, x1, colore, nome]] fasce · m = [[x, y, "testo", dx, dy, ancora]] punti segnati · v = [[x, "testo", colore]] linee verticali */
  function linee(o) {
    const w = o.w || 360, h = o.h || 290, m = { l: o.ml || 44, r: o.mr || 12, t: o.mt || 30, b: o.mb || 46 }, A = assi(o, m, w, h), { X, Y } = A; let g = "";
    (o.z || []).forEach(z => { g += `<rect x="${n1(X(z[0]))}" y="${m.t}" width="${n1(X(z[1]) - X(z[0]))}" height="${h - m.b - m.t}" fill="${z[2]}"/>` + (z[3] ? T((X(z[0]) + X(z[1])) / 2, m.t + 15, z[3], { s: z[4] || 13, a: "m", w: 700, c: z[5] }) : ""); });
    g += A.g; (o.v || []).forEach(v => { g += `<path d="M${n1(X(v[0]))} ${m.t}V${h - m.b}" stroke="${v[2] || C.g}" stroke-width="1.6" stroke-dasharray="5 5"/>` + (v[1] ? T(X(v[0]) + (v[3] || 5), m.t + (v[4] || 13), v[1], { s: 13, c: v[2] || C.g, a: v[5] }) : ""); });
    o.s.forEach(s => { const P = s.d.map(p => [X(p[0]), Y(p[1])]), d = s.dr ? "M" + P.map(p => n1(p[0]) + " " + n1(p[1])).join("L") : curva(P), c = s.c || C.c; if (s.ar) g += `<path d="${d}L${n1(P[P.length - 1][0])} ${n1(Y(o.y.a))}L${n1(P[0][0])} ${n1(Y(o.y.a))}Z" fill="${s.ar === 1 ? c : s.ar}" opacity=".22"/>`; g += `<path class="gl" d="${d}" fill="none" stroke="${c}" stroke-width="${s.w || 3.6}" stroke-linecap="${s.cap || "round"}" stroke-linejoin="round"${s.tr ? ` stroke-dasharray="${s.tr === 1 ? "7 6" : s.tr}"` : ""}/>`; if (s.pt) g += P.map(p => `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="5" fill="${c}" stroke="#F5F2EA" stroke-width="2"/>`).join(""); if (s.n) g += T(X(s.p[0]), Y(s.p[1]), s.n, { s: 14, w: 800, c: s.ct || c, a: s.a }); });
    (o.m || []).forEach(p => { g += `<circle cx="${n1(X(p[0]))}" cy="${n1(Y(p[1]))}" r="5.5" fill="${C.n}" stroke="#F5F2EA" stroke-width="2"/>` + T(X(p[0]) + (p[3] || 0), Y(p[1]) + (p[4] == null ? -10 : p[4]), p[2], { s: 13, w: 700, a: p[5] }); });
    return S(g + (o.x_ || ""), w, h);
  }
  /* colonne: d = [["nome", valore, colore, "scritta"]], oppure g = [["nome", [v1, v2]]] con n = ["serie 1", "serie 2"] e c = [colori]; pila: 1 per sovrapporle */
  function barre(o) {
    const w = o.w || 360, h = o.h || 290, y = { a: 0, ...o.y }, R = o.g || o.d.map(d => [d[0], [d[1]], [d[2]], [d[3]]]), righe = Math.max(...R.map(r => String(r[0]).split("\n").length)), m = { l: o.ml || (y.nt ? 10 : 44), r: o.mr || 8, t: o.mt || (o.n ? 54 : 32), b: o.mb || 12 + righe * 15.5 }, z = y.a < 0 ? 0 : y.a;
    const A = assi({ x: { a: 0, b: R.length }, y: { ...y, z } }, m, w, h), { X, Y } = A, col = o.c || [C.c, C.b, C.a], k = o.pila ? 1 : R[0][1].length, L = (X(1) - X(0)) * (o.lw || (k > 1 ? .78 : .62)); let g = A.g;
    if (o.n) { let x = m.l; o.n.forEach((t, i) => { g += box(x, 27, 13, 13, { f: col[i], r: 3 }) + T(x + 18, 38.5, t, { s: 13, w: 700 }); x += 30 + t.length * 7.3; }); }
    R.forEach((r, i) => { let base = z; r[1].forEach((v, j) => { const c = (r[2] && r[2][j]) || col[j], x = X(i + .5) - L / 2 + (o.pila ? 0 : j * L / k), b = L / k - (k > 1 ? 3 : 0), y0 = Y(o.pila ? base : z), y1 = Y(o.pila ? base + v : v), al = Math.max(1.5, Math.abs(y1 - y0)), sc = r[3] && r[3][j] != null ? r[3][j] : o.nv ? "" : it(v) + (o.u || "");
      g += `<rect x="${n1(x)}" y="${n1(Math.min(y0, y1))}" width="${n1(b)}" height="${n1(al)}" rx="${o.pila ? 0 : 3}" fill="${c}"/>`; if (sc) g += o.pila ? (al > 17 ? T(x + b / 2, (y0 + y1) / 2 + 5, sc, { s: 13, a: "m", w: 800, c: c === C.a || c === C.s || c === C.r ? C.n : C.w }) : "") : T(x + b / 2, v < 0 ? y1 + 15 : y1 - 6, sc, { s: k > 1 ? 13 : 15, a: "m", w: 800 }); base += v; });
      g += T(X(i + .5), h - m.b + 17, r[0], { s: 13, a: "m", w: 700, l: 15.5 }); });
    return S(g + (o.x_ || ""), w, h);
  }
  /* barre orizzontali: d = [["nome", valore, colore, "scritta"]], b = massimo */
  function oriz(o) {
    const w = o.w || 360, ri = o.ri || 46, t0 = o.n ? 26 : 6, h = t0 + o.d.length * ri + (o.u_ ? 20 : 4), mx = o.b || Math.max(...o.d.map(d => d[1])); let g = o.n ? T(4, 15, o.n, { s: 14, w: 700 }) : "";
    o.d.forEach((d, i) => { const y = t0 + i * ri, L = Math.max(3, d[1] / mx * (w - (o.mr || 62))); g += T(4, y + 14, d[0], { s: 14, w: 700 }) + `<rect x="4" y="${n1(y + 20)}" width="${n1(L)}" height="${ri - 28}" rx="3" fill="${d[2] || C.c}"/>` + T(L + 11, y + 20 + (ri - 28) / 2 + 5, d[3] == null ? it(d[1]) + (o.u || "") : d[3], { s: 14, w: 800 }); });
    return S(g + (o.u_ ? T(4, h - 4, o.u_, { s: 13, c: C.g }) : ""), w, h);
  }
  /* catena verticale di riquadri uniti da frecce: v = ["testo", ["testo", colore, colore testo]] */
  function catena(v, o) {
    o = o || {}; const w = o.w || 360, bw = o.bw || 250, bh = o.bh || 38, gap = o.gap || 20, x = o.x == null ? (w - bw) / 2 : o.x; let g = "", y = o.y || 4;
    v.forEach((q, i) => { const [t, f, c] = Array.isArray(q) ? q : [q]; const al = bh + (String(t).split("\n").length - 1) * 15; g += bt(x, y, bw, al, t, { f: f || C.w, k: f ? null : C.n, c: c || (f && f !== C.a && f !== C.s && f !== C.r ? C.w : C.n), s: o.s || 14.5 }); y += al; if (i < v.length - 1) { g += fr(x + bw / 2, y + 2, x + bw / 2, y + gap - 2, { p: 8 }); y += gap; } });
    return S(g + (o.x_ || ""), w, o.h || y + 4);
  }
  /* omino stilizzato, stesse pose di assets/figure.js (angoli: 0 = destra, 90 = giù): omo({ x, y: pavimento, k: scala, t, c, L, R, A, B, su, col, lon })
     mu = muscoli in evidenza [["L0", lato, colore, larghezza]]: segmenti b busto, L0 L1 R0 R1 A0 A1 B0 B1; lato 1 = davanti, −1 = dietro, 0 = tutto. .P = punti del corpo */
  function omo(p) {
    const k = p.k || 1, D = { t: 40 * k, h: 16 * k, th: 27 * k, sh: 27 * k, ft: 9 * k, ua: 18 * k, fa: 18 * k }, go = (o, a, l) => [o[0] + l * Math.cos(a * Math.PI / 180), o[1] + l * Math.sin(a * Math.PI / 180)];
    const L = p.L || [90, 90, 0], R = p.R || L, A = p.A || [90, 90], B = p.B || A, col = p.col || C.n, lon = p.lon || "#8794B3";
    const solve = o => { const s = go(o, p.t, D.t), kn = go(o, L[0], D.th), f = go(kn, L[1], D.sh), ft = go(f, L[2] == null ? 0 : L[2], D.ft), k2 = go(o, R[0], D.th), f2 = go(k2, R[1], D.sh), ft2 = go(f2, R[2] == null ? 0 : R[2], D.ft), e = go(s, A[0], D.ua), m = go(e, A[1], D.fa), e2 = go(s, B[0], D.ua), m2 = go(e2, B[1], D.fa); return { o, s, h: go(s, p.c == null ? p.t : p.c, D.h), k: kn, f, ft, k2, f2, ft2, e, m, e2, m2 }; };
    let q = solve([0, 0]); const low = Math.max(q.o[1] + 2, q.s[1] + 2, ...["k", "f", "ft", "k2", "f2", "ft2", "e", "m", "e2", "m2"].map(j => q[j][1]));
    q = solve([p.x || 0, (p.y || 0) - 4 * k - low - (p.su || 0)]);
    const pa = a => "M" + a.map(z => n1(z[0]) + " " + n1(z[1])).join(" L"), SG = { b: ["o", "s"], L0: ["o", "k"], L1: ["k", "f"], R0: ["o", "k2"], R1: ["k2", "f2"], A0: ["s", "e"], A1: ["e", "m"], B0: ["s", "e2"], B1: ["e2", "m2"] };
    const mus = (p.mu || []).map(([g, la, c, w]) => { const [a, b] = SG[g].map(j => q[j]), l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], nn = [u[1], -u[0]], off = (la || 0) * 2.6 * k, i = (z, t) => [z[0] + u[0] * t + nn[0] * off, z[1] + u[1] * t + nn[1] * off]; return `<path d="${pa([i(a, l * .16), i(b, -l * .16)])}" stroke="${c || C.c}" stroke-width="${n1((w || (la ? 4.6 : 7)) * k)}" stroke-linecap="round" fill="none"/>`; }).join("");
    const svg = `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="${lon}" stroke-width="${n1(7 * k)}"><path d="${pa([q.o, q.k2, q.f2, q.ft2])}"/><path d="${pa([q.s, q.e2, q.m2])}"/></g><path stroke="${col}" stroke-width="${n1(11 * k)}" d="${pa([q.o, q.s])}"/><path stroke="${col}" stroke-width="${n1(8 * k)}" d="${pa([q.o, q.k, q.f, q.ft])}"/>${p.dietro ? "" : `<path stroke="${col}" stroke-width="${n1(7 * k)}" d="${pa([q.s, q.e, q.m])}"/>`}</g><circle cx="${n1(q.h[0])}" cy="${n1(q.h[1])}" r="${n1(9.5 * k)}" fill="${col}"/>${mus}`;
    return { P: q, toString: () => svg };
  }
  const fig = (k, svg) => { ILL[k] = svg; };

  /* =================== SLIDE =================== */
  const figura = (s, cls) => { const v = ILL[s.fig]; return v ? `<figure class="${cls || "dia-f"}"><div role="img" aria-label="${esc(nudo(s.alt || s.cap || s.h))}">${v}</div>${s.cap || s.src ? `<figcaption>${s.cap ? md(s.cap) : ""}${s.src ? `<small>${md(s.src)}</small>` : ""}</figcaption>` : ""}</figure>` : ""; };
  const lista = l => l && l.length ? `<ul class="dia-l">${l.map(x => Array.isArray(x) ? `<li><b>${md(x[0])}</b> ${md(x[1])}</li>` : `<li>${md(x)}</li>`).join("")}</ul>` : "";
  const par = p => arr(p).map(x => `<p>${md(x)}</p>`).join("");
  const FONDO = { apri: "blu", quiz: "blu", caso: "blu", miti: "blu", fine: "blu", chiudi: "blu", prova: "cor" };
  const ETI = { apri: "Domanda di partenza", quiz: "Fermati e rispondi", caso: "Caso da risolvere", miti: "Vero o falso?", prova: "Prova tu", chiudi: "Torniamo alla domanda", fine: "In sintesi", graf: "Leggi il grafico" };
  function corpo(s, I) {
    switch (s.t) {
      case "passi": return par(s.p) + `<ol class="dia-p n${s.v.length}">${s.v.map(([a, b], k) => `<li><i>${k + 1}</i><b>${md(a)}</b><span>${md(b)}</span></li>`).join("")}</ol>`;
      case "conf": return par(s.p) + `<div class="dia-c n${s.c.length}">${s.c.map(c => `<div><b>${md(c.h)}</b><ul>${c.l.map(x => `<li>${md(x)}</li>`).join("")}</ul></div>`).join("")}</div>`;
      case "tab": return par(s.p) + `<div class="dia-tb"><table><thead><tr>${s.th.map(x => `<th scope="col">${md(x)}</th>`).join("")}</tr></thead><tbody>${s.r.map(r => `<tr>${r.map((x, k) => k ? `<td data-h="${esc(nudo(s.th[k]))}">${md(x)}</td>` : `<th scope="row">${md(x)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      case "conto": return par(s.p) + `<p class="dia-fo">${md(s.f)}</p><dl class="dia-k">${s.r.map(([a, b]) => `<div><dt>${md(a)}</dt><dd>${md(b)}</dd></div>`).join("")}</dl>${s.e ? `<p class="dia-e">${md(s.e)}</p>` : ""}`;
      case "prova": return par(s.p) + `<ol class="dia-n">${s.l.map(x => `<li>${md(x)}</li>`).join("")}</ol>` + svela("Che cosa succede?", s.os);
      case "quiz": return par(s.p) + `<div class="dia-o" role="group" aria-label="Risposte">${s.o.map((x, k) => `<button type="button" data-r="${k === s.ok ? 1 : 0}"><i>${"ABCD"[k]}</i><span>${md(x)}</span></button>`).join("")}</div><p class="dia-pq" role="status" hidden>${md(s.pq)}</p>`;
      case "caso": return par(s.p) + lista(s.l) + svela("Mostra la soluzione", s.a);
      case "miti": return `<div class="dia-mt">${s.v.map(([a, v, b]) => `<button type="button" data-mito aria-expanded="false"><b>${md(a)}</b><span hidden><strong class="${v ? "ve" : "fa"}">${v ? "Vero" : "Falso"}.</strong> ${md(b)}</span></button>`).join("")}</div>`;
      case "fine": return `<ol class="dia-n">${s.l.map(x => `<li>${md(x)}</li>`).join("")}</ol>`;
      case "fonti": return `<ul class="dia-ft">${s.l.map(x => `<li>${md(x)}</li>`).join("")}</ul>`;
      default: return par(s.p) + lista(s.l);
    }
  }
  const svela = (t, x) => x ? `<button type="button" class="dia-sv" data-s aria-expanded="false">${t}</button><div class="dia-ss" hidden>${par(x)}</div>` : "";
  function slide(s, i, D, logo) {
    if (s.t === "cover") return `<div class="dia dia-cover"><div class="dia-cl"><h2>${md(D.titolo)}</h2><p>${md(D.sottotitolo)}</p><small><img src="${logo || "assets/logo-galilei.jpg"}" alt="Liceo Galilei Verona">Prof. Andrea Bertelli</small></div><div class="dia-cr">${s.fig ? figura(s, "dia-cf") : ""}</div></div>`;
    const f = figura(s), e = s.e_ || ETI[s.t], lungo = nudo(s.h).length > 62, np = piatto({ ...s, sp: "", pq: "", os: "", a: "" }).join(" ").split(/\s+/).length, z0 = np < 28 ? 1.24 : np < 44 ? 1.14 : np < 64 ? 1.05 : np > 100 ? .9 : np > 82 ? .95 : 1, z = f || s.t === "tab" ? z0 : Math.min(1.3, z0 * 1.2); /* poco testo, caratteri più grandi */
    return `<div class="dia dia-${s.t || "testo"} fo-${FONDO[s.t] || "avo"}${f ? " cf" : ""}${s.g ? " gr" : ""}" style="--z:${z}">${e ? `<p class="dia-et">${esc(e)}${s.min ? `, ${s.min} ${s.min === 1 ? "minuto" : "minuti"}` : ""}</p>` : ""}<h3 class="dia-t${lungo ? " lu" : ""}">${tit(s.h)}</h3><div class="dia-b"><div class="dia-x">${corpo(s)}</div>${f}</div><p class="dia-pie"><span>${esc(nudo(D.titolo))}</span><span>${i + 1}</span></p></div>`;
  }
  const spiega = s => s.sp ? `<div class="dia-sp"><b>Spiegazione</b>${String(s.sp).split("\n").map(x => `<p>${md(x)}</p>`).join("")}</div>` : "";
  /* tocchi dentro la slide: risposte, soluzioni, vero o falso */
  function clic(e, suono) {
    const b = e.target.closest("[data-r],[data-s],[data-mito]"); if (!b) return false; const su = suono || (() => {});
    if (b.dataset.r != null) { const g = b.parentElement, giusta = b.dataset.r === "1"; if (g.dataset.fatto) return true; if (giusta || g.querySelector(".no")) { g.dataset.fatto = 1; g.querySelectorAll("[data-r]").forEach(x => { if (x.dataset.r === "1") x.classList.add("si"); x.setAttribute("aria-disabled", "true"); }); g.nextElementSibling.hidden = false; } b.classList.add(giusta ? "si" : "no"); su(giusta ? "ok" : "no"); return true; }
    const x = b.dataset.s != null ? b.nextElementSibling : b.querySelector("span"), ap = x.hidden; x.hidden = !ap; b.setAttribute("aria-expanded", String(ap)); if (b.dataset.s != null && ap) b.hidden = true; su("flip"); return true;
  }
  /* testo semplice di una slide: ricerca e lettura ad alta voce */
  const piatto = s => [].concat(arr(s.p), (s.l || []).map(x => Array.isArray(x) ? x.join(" ") : x), (s.v || []).map(x => s.t === "miti" ? `${x[0]} ${x[1] ? "Vero" : "Falso"}. ${x[2]}` : x.join(". ")), (s.c || []).map(c => c.h + ". " + c.l.join(". ")), (s.r || []).map(r => r.join(", ")), s.f || [], s.e || [], s.o || [], s.pq || [], arr(s.os), arr(s.a), s.sp ? String(s.sp).split("\n") : []).map(nudo).filter(Boolean);

  /* =================== STAMPA =================== */
  function stampa(D) {
    let k = 0; const sol = [];
    const una = s => {
      if (["cover", "fonti"].includes(s.t)) return "";
      const f = ILL[s.fig] ? `<figure class="sh-fig">${ILL[s.fig]}${s.cap || s.src ? `<figcaption>${md(s.cap || "")}${s.src ? ` <small>${md(s.src)}</small>` : ""}</figcaption>` : ""}</figure>` : ""; let b = "";
      const da = x => { sol.push(x); return `<p class="sh-r"><em>Soluzione ${sol.length} in fondo.</em></p>`; };
      if (s.t === "quiz") b = par(s.p) + `<ol class="sh-abc">${s.o.map(x => `<li>${md(x)}</li>`).join("")}</ol>` + da(`${"ABCD"[s.ok]}. ${s.pq}`);
      else if (s.t === "caso") b = par(s.p) + lista(s.l) + da(arr(s.a).join(" "));
      else if (s.t === "miti") b = `<ul>${s.v.map(v => `<li><b>${md(v[0])}</b> ${v[1] ? "Vero" : "Falso"}. ${md(v[2])}</li>`).join("")}</ul>`;
      else if (s.t === "prova") b = par(s.p) + `<ol>${s.l.map(x => `<li>${md(x)}</li>`).join("")}</ol>` + (s.os ? da(arr(s.os).join(" ")) : "");
      else if (s.t === "passi") b = par(s.p) + `<ol>${s.v.map(v => `<li><b>${md(v[0])}</b> ${md(v[1])}</li>`).join("")}</ol>`;
      else if (s.t === "conf") b = par(s.p) + `<div class="sh-2">${s.c.map(c => `<div><b>${md(c.h)}</b><ul>${c.l.map(x => `<li>${md(x)}</li>`).join("")}</ul></div>`).join("")}</div>`;
      else b = corpo(s);
      return `<section class="sh-s${f ? " has-fig" : ""}"><h2>${++k}. ${tit(s.h)}</h2>${f}${b}${s.sp ? String(s.sp).split("\n").map(x => `<p>${md(x)}</p>`).join("") : ""}</section>`;
    };
    const c = D.slides.map(una).join("");
    return c + (sol.length ? `<section class="sh-s"><h2>Soluzioni</h2><ol>${sol.map(x => `<li>${md(x)}</li>`).join("")}</ol></section>` : "");
  }
  return { slide, spiega, clic, piatto, stampa, fig, S, T, fr, box, bt, curva, linee, barre, oriz, catena, omo, C, md, tit, nudo };
})();
