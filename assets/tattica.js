/* SCHEMI DI GIOCO animati e LAVAGNA — pedine sui campi in scala di campi.js. Disegni originali.
   Uno schema: { n nome, c campo (chiave di CAMPI) oppure vz: [larghezza, altezza] campo vuoto con sf disegno in metri, z: [x, y, w, h] ritaglio in metri,
     g: { sigla: [x, y] } pedine (con la x davanti = avversario, con il punto davanti = cinesino), b: chi ha la palla oppure [x, y],
     st: [{ tx, m: { sigla: [x, y] o [[x, y] di passaggio, [x, y] arrivo] }, b, s secondi }] } */
window.TATTICA = (function () {
  "use strict";
  const n1 = v => Math.round(v * 10) / 10, esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const dim = s => s.c ? CAMPI.dim[s.c] : s.vz;
  /* geometria: metri -> unità del disegno, come in campi.js */
  function geo(s) {
    const [w, h] = dim(s), S = 344 / w, X = x => 20 + x * S, Y = y => 12 + y * S, z = s.z || [-(22 / S), -(10 / S), w + 44 / S, h + 20 / S], vb = [X(z[0]), Y(z[1]), z[2] * S, z[3] * S], r = s.r || Math.max(5.2, Math.min(12.5, Math.max(vb[2] / 30, vb[3] / 19)));
    return { S, X, Y, vb, r };
  }
  const fondo = s => {
    if (s.c) return CAMPI[s.c].replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
    const G = geo(s), [w, h] = s.vz; return `<rect class="cp-l" x="${n1(G.X(0))}" y="${n1(G.Y(0))}" width="${n1(w * G.S)}" height="${n1(h * G.S)}"/>${s.sf ? `<g transform="translate(20 12) scale(${n1(G.S * 100) / 100})" class="sch-sf">${s.sf}</g>` : ""}`;
  };
  /* posizioni all'inizio di ogni passo */
  function posti(s) {
    if (s._p) return s._p; const P = [Object.fromEntries(Object.entries(s.g).map(([k, v]) => [k, v.slice()]))], B = [s.b == null ? null : s.b];
    s.st.forEach(q => { const p = { ...P[P.length - 1] }; Object.entries(q.m || {}).forEach(([k, v]) => { p[k] = Array.isArray(v[0]) ? v[v.length - 1] : v; }); P.push(p); B.push(q.b === undefined ? B[B.length - 1] : q.b); });
    return (s._p = { P, B });
  }
  const lungo = (a, v, u) => { const L = Array.isArray(v[0]) ? [a, ...v] : [a, v]; if (L.length === 2) return [a[0] + (L[1][0] - a[0]) * u, a[1] + (L[1][1] - a[1]) * u]; const [p, q, r] = L, w = 1 - u; return [w * w * p[0] + 2 * w * u * (2 * q[0] - (p[0] + r[0]) / 2) + u * u * r[0], w * w * p[1] + 2 * w * u * (2 * q[1] - (p[1] + r[1]) / 2) + u * u * r[1]]; };
  const morbido = u => u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
  function pedina(k, p, G) {
    const x = n1(G.X(p[0])), y = n1(G.Y(p[1])), r = n1(G.r);
    if (k[0] === ".") return `<path class="tk-c" d="M${x} ${n1(y - r * .9)}l${n1(r * .85)} ${n1(r * 1.6)}h${n1(-r * 1.7)}z"/>`;
    const av = k[0] === "x", t = av ? k.slice(1) : k;
    return `<g class="tk${av ? " tk-x" : ""}" data-tk="${esc(k)}" transform="translate(${x} ${y})"><circle r="${r}"/>${t ? `<text y="${n1(r * .36)}" font-size="${n1(r * (t.length > 1 ? .92 : 1.12))}">${esc(t)}</text>` : ""}</g>`;
  }
  const dove = (b, P, G) => b == null ? null : typeof b === "string" ? [G.X(P[b][0]) + G.r * .95, G.Y(P[b][1]) - G.r * .72] : [G.X(b[0]), G.Y(b[1])];
  const palla = (q, G) => q ? `<circle class="tk-b" cx="${n1(q[0])}" cy="${n1(q[1])}" r="${n1(G.r * .52)}"/>` : "";
  /* freccia da una pedina all'arrivo: accorciata per non finire sotto la pedina */
  function freccia(a, v, G, cl) {
    const c = Array.isArray(v[0]) ? v[0] : null, b = c ? v[1] : v, A = [G.X(a[0]), G.Y(a[1])], Z = [G.X(b[0]), G.Y(b[1])], K = c ? [2 * G.X(c[0]) - (A[0] + Z[0]) / 2, 2 * G.Y(c[1]) - (A[1] + Z[1]) / 2] : [(A[0] + Z[0]) / 2, (A[1] + Z[1]) / 2];
    if (Math.hypot(Z[0] - A[0], Z[1] - A[1]) < G.r * 1.1 && !c) return ""; const an = Math.atan2(Z[1] - K[1], Z[0] - K[0]), t = G.r * .62, E = [Z[0] - G.r * 1.2 * Math.cos(an), Z[1] - G.r * 1.2 * Math.sin(an)], pt = o => `${n1(E[0] + t * Math.cos(an + o))} ${n1(E[1] + t * Math.sin(an + o))}`;
    return `<path class="tk-f ${cl || ""}" d="M${n1(A[0])} ${n1(A[1])}Q${n1(K[0])} ${n1(K[1])} ${n1(Z[0])} ${n1(Z[1])}"/><path class="tk-f ${cl || ""}" d="M${pt(2.55)}L${n1(E[0])} ${n1(E[1])}L${pt(-2.55)}"/>`;
  }
  /* passo i (0 = situazione iniziale) all'istante u: 0 inizio, 1 fine */
  function quadro(s, i, u) {
    const G = geo(s), { P, B } = posti(s), q = s.st[i - 1], a = P[Math.max(0, i - 1)], w = morbido(u); let ora = {}, fr = "", pl;
    Object.keys(P[0]).forEach(k => { const v = q && q.m && q.m[k]; ora[k] = v ? lungo(a[k], v, w) : a[k]; if (v && u > 0) fr += freccia(a[k], v, G, k[0] === "x" ? "tk-fx" : ""); });
    if (!q) pl = dove(B[0], ora, G);
    else {
      const b0 = B[i - 1], b1 = B[i];
      if (b0 === b1 || q.b === undefined) pl = dove(b1, ora, G);
      else { const da = dove(b0, a, G), al = dove(b1, P[i], G), v = Math.min(1, u * 1.15); pl = da && al ? [da[0] + (al[0] - da[0]) * v, da[1] + (al[1] - da[1]) * v] : al; if (da && al && u > 0) fr += `<path class="tk-f tk-p" d="M${n1(da[0])} ${n1(da[1])}L${n1(al[0])} ${n1(al[1])}"/>`; }
    }
    return fr + Object.entries(ora).sort((m, n) => (m[0][0] === "x" ? 0 : 1) - (n[0][0] === "x" ? 0 : 1)).map(([k, p]) => pedina(k, p, G)).join("") + palla(pl, G);
  }
  const svg = (s, i, u, cl) => { const G = geo(s); return `<svg class="tt ${cl || ""}" viewBox="${G.vb.map(n1).join(" ")}" aria-hidden="true"><g class="tt-c">${fondo(s)}</g><g data-tt>${quadro(s, i, u)}</g></svg>`; };
  function html(s, i, I, link) {
    return `<div class="tts" data-tts="${i}"><h3>${esc(s.n)}</h3><div class="tts-st">${svg(s, 0, 0)}</div>
      <div class="tts-c"><button type="button" class="tts-b" data-ind aria-label="Passo precedente">${I.back}</button><ol>${s.st.map((_, j) => `<li><button type="button" data-p="${j + 1}" aria-label="Passo ${j + 1}">${j + 1}</button></li>`).join("")}</ol><button type="button" class="btn small" data-av>${I.play}<span>Comincia</span></button></div>
      <p class="tts-x" aria-live="polite">${esc(s.st.length)} passi. Le frecce continue sono spostamenti, quelle tratteggiate sono la palla.</p>${link && s.c ? `<a class="tts-m" href="${link}">Modificalo nella lavagna</a>` : ""}</div>`;
  }
  function collega(r, L, I, H) {
    r.querySelectorAll("[data-tts]").forEach(b => {
      const s = L[+b.dataset.tts], g = b.querySelector("[data-tt]"), x = b.querySelector(".tts-x"), av = b.querySelector("[data-av]"), pp = [...b.querySelectorAll("[data-p]")], fermo = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("calmo");
      let i = 0, id = 0;
      const eti = () => { pp.forEach((y, j) => { if (j + 1 === i) y.setAttribute("aria-current", "step"); else y.removeAttribute("aria-current"); y.classList.toggle("ok", j + 1 < i); }); av.innerHTML = i >= s.st.length ? `${I.refresh || I.play}<span>Da capo</span>` : `${I.play}<span>${i ? "Avanti" : "Comincia"}</span>`; };
      const vai = j => {
        cancelAnimationFrame(id); i = j; eti(); if (!i) { g.innerHTML = quadro(s, 0, 0); x.textContent = "Situazione di partenza."; return; }
        const q = s.st[i - 1], T = (q.s || 1.5) * 1000; x.innerHTML = `<b>${i}.</b> ${esc(q.tx)}`; if (fermo) { g.innerHTML = quadro(s, i, 1); return; }
        const t0 = performance.now(), passo = o => { const u = Math.min(1, Math.max(.001, (o - t0) / T)); g.innerHTML = quadro(s, i, u); if (u < 1) id = requestAnimationFrame(passo); }; id = requestAnimationFrame(passo);
      };
      av.onclick = () => vai(i >= s.st.length ? 0 : i + 1); b.querySelector("[data-ind]").onclick = () => vai(Math.max(0, i - 1)); pp.forEach((y, j) => { y.onclick = () => vai(j + 1); });
      eti(); H.stopOnLeave(() => cancelAnimationFrame(id));
    });
  }
  const stampa = s => `<div class="gst-pr tt-pr"><h3>${esc(s.n)}</h3><div>${s.st.map((q, j) => `<figure>${svg(s, j + 1, 1)}<figcaption><b>${j + 1}.</b> ${esc(q.tx)}</figcaption></figure>`).join("")}</div></div>`;
  return { html, collega, stampa, svg, quadro, geo, fondo, dim, pedina, palla };
})();
