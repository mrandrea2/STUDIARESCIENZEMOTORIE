/* SEGNALI DELL'ARBITRO visti di fronte. Disegni originali.
   Un segnale: { n nome, d che cosa vuol dire, a braccio a sinistra di chi guarda, b braccio a destra, fr frecce del movimento }
   Un braccio: { g: [braccio, avambraccio] in gradi (0 = destra, 90 = giù, -90 = su) oppure m: [x, y] dove arriva la mano (v = 1 o -1 gomito),
     h forma della mano: p aperta · d dita unite · u pugno · t pollice in su · 1-5 dita · c cartellino · f bandiera · r direzione della mano, k colore } */
window.SEGNALI = (function () {
  "use strict";
  const RD = Math.PI / 180, go = (p, a, l) => [p[0] + l * Math.cos(a * RD), p[1] + l * Math.sin(a * RD)], n1 = v => Math.round(v * 10) / 10, P = p => n1(p[0]) + " " + n1(p[1]), LB = 21;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function mano(p, r, h, k) {
    const dita = (n, l, ap) => Array.from({ length: n }, (_, i) => `<path class="sg-d" d="M${P(p)}L${P(go(p, r + (i - (n - 1) / 2) * ap, l))}"/>`).join("");
    const palmo = q => `<circle class="sg-m" cx="${n1(p[0])}" cy="${n1(p[1])}" r="${q}"/>`;
    if (h === "u") return palmo(5.6);
    if (h === "t") return palmo(5.4) + `<path class="sg-d" d="M${P(p)}l0 -11"/>`;
    if (h === "d") return `<path class="sg-y" d="M${P(p)}L${P(go(p, r, 10))}"/>`;
    if (h === "c") return palmo(4.6) + `<rect x="${n1(p[0] - 6)}" y="${n1(p[1] - 21)}" width="12" height="17" rx="1.6" fill="${k || "#FFC23D"}" stroke="#fff" stroke-width="1.4"/>` + (k === "#C8102E" ? "" : "");
    if (h === "f") return palmo(4.6) + `<path d="M${P(p)}v-26" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M${n1(p[0])} ${n1(p[1] - 26)}h20l-5 6l5 6h-20z" fill="${k || "#fff"}" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/>`;
    if (/^[1-5]$/.test(h)) return palmo(4.6) + dita(+h, 12.5, +h > 3 ? 19 : 22);
    return palmo(4.6) + dita(4, 11, 13);
  }
  function braccio(b, sx) {
    const S = sx ? [45, 45] : [75, 45]; let e, m;
    if (b.m) { const dx = b.m[0] - S[0], dy = b.m[1] - S[1], L = Math.min(Math.hypot(dx, dy), LB * 2 - .5), an = Math.atan2(dy, dx) / RD, al = Math.acos(L / (2 * LB)) / RD * (b.v || (sx ? 1 : -1)); e = go(S, an + al, LB); m = b.m; }
    else { const g = b.g || [sx ? 102 : 78, sx ? 96 : 84]; e = go(S, g[0], LB); m = go(e, g[1], LB); }
    const r = b.r == null ? Math.atan2(m[1] - e[1], m[0] - e[0]) / RD : b.r;
    return { l: `<path class="sg-b" d="M${P(S)}L${P(e)}L${P(m)}"/>`, h: b.h === "" ? "" : mano(m, r, b.h || "u", b.k) };
  }
  /* fr: [x1, y1, cx, cy, x2, y2] con la punta in fondo (2 = anche all'inizio) */
  const punta = (p, q) => { const a = Math.atan2(q[1] - p[1], q[0] - p[0]) / RD; return `M${P(go(q, a + 145, 6))}L${P(q)}L${P(go(q, a - 145, 6))}`; };
  const freccia = f => `<path class="sg-f" d="M${f[0]} ${f[1]}Q${f[2]} ${f[3]} ${f[4]} ${f[5]}${punta([f[2], f[3]], [f[4], f[5]])}${f[6] ? punta([f[2], f[3]], [f[0], f[1]]) : ""}"/>`;
  function svg(s) {
    const A = braccio(s.a || {}, 1), B = braccio(s.b || {}, 0), dv = s.dv === "a" ? [B, A] : [A, B];
    return `<svg class="sg" viewBox="-14 -28 148 138" aria-hidden="true"><path class="sg-t" d="M47 37h26a8 8 0 0 1 8 8l-4 62H43l-4-62a8 8 0 0 1 8-8z"/><path class="sg-g" d="M54 37l6 8l6-8M60 47v58"/><circle class="sg-c" cx="60" cy="21" r="11.5"/>${dv.map(x => x.l).join("")}${dv.map(x => x.h).join("")}${(s.fr || []).map(freccia).join("")}</svg>`;
  }
  const html = L => `<ul class="sgn">${L.map(s => `<li>${svg(s)}<b>${esc(s.n)}</b><span>${esc(s.d)}</span></li>`).join("")}</ul>`;
  return { svg, html };
})();
