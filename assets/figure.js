/* FIGURE DEGLI ESERCIZI — omini disegnati da poche direzioni, originali.
   Ogni posa indica la direzione dei segmenti in gradi: 0 = destra, 90 = giù, -90 = su, 180 = sinistra.
   t busto (dall'anca alla spalla) · c capo · L gamba vicina [coscia, gamba, piede] · R gamba lontana
   A braccio vicino [braccio, avambraccio] · B braccio lontano · x posizione dell'anca · su altezza da terra
   p attrezzi fissi (SVG, pavimento a y = 160) · at attrezzi agganciati a un punto del corpo: [["m", svg], …] · filo linea tra due punti */
window.FIG = (function () {
  const D = { t: 40, h: 16, th: 27, sh: 27, ft: 9, ua: 18, fa: 18 }, W = 150, FL = 160;
  const go = (p, a, l) => [p[0] + l * Math.cos(a * Math.PI / 180), p[1] + l * Math.sin(a * Math.PI / 180)];
  const n1 = v => Math.round(v * 10) / 10;
  const path = pts => "M" + pts.map(p => n1(p[0]) + " " + n1(p[1])).join(" L");
  function man(p, ox) {
    const L = p.L || [90, 90, 0], R = p.R || L, A = p.A || [90, 90], B = p.B || A;
    const solve = o => {
      const s = go(o, p.t, D.t), k = go(o, L[0], D.th), f = go(k, L[1], D.sh), ft = go(f, L[2] == null ? 0 : L[2], D.ft);
      const k2 = go(o, R[0], D.th), f2 = go(k2, R[1], D.sh), ft2 = go(f2, R[2] == null ? 0 : R[2], D.ft);
      const e = go(s, A[0], D.ua), m = go(e, A[1], D.fa), e2 = go(s, B[0], D.ua), m2 = go(e2, B[1], D.fa);
      return { o, s, h: go(s, p.c == null ? p.t : p.c, D.h), k, f, ft, k2, f2, ft2, e, m, e2, m2 };
    };
    let q = solve([0, 0]);
    const low = Math.max(q.o[1] + 2, q.s[1] + 2, q.h[1] + 6, ...["k", "f", "ft", "k2", "f2", "ft2", "e", "m", "e2", "m2"].map(j => q[j][1]));
    const xs = Object.values(q).map(v => v[0]), mid = (Math.min(...xs) + Math.max(...xs)) / 2;
    q = solve([ox + (p.x == null ? W / 2 - mid : p.x), FL - 4 - low - (p.su || 0)]);
    const top = Math.min(...Object.values(q).map(v => v[1])) - 14;
    const att = (p.at || []).map(([j, d]) => `<g class="fg-p" transform="translate(${n1(q[j][0])} ${n1(q[j][1])})">${d}</g>`).join("") + (p.filo ? `<path class="fg-f" d="${path(p.filo.map(j => q[j]))}"/>` : "");
    return { top, s: `${att}<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <g opacity=".45" stroke-width="7"><path d="${path([q.o, q.k2, q.f2, q.ft2])}"/><path d="${path([q.s, q.e2, q.m2])}"/></g>
      <path stroke-width="11" d="${path([q.o, q.s])}"/>
      <path stroke-width="7.5" d="${path([q.o, q.k, q.f, q.ft])}"/><path stroke-width="7" d="${path([q.s, q.e, q.m])}"/></g>
      <circle cx="${n1(q.h[0])}" cy="${n1(q.h[1])}" r="9.5" fill="currentColor"/>` };
  }
  /* due (o tre) momenti affiancati, con la freccia del movimento */
  return function (pose) {
    const n = pose.length, M = pose.map((p, i) => man(p, W * i)), top = Math.min(FL - 76, ...M.map(m => m.top)), h = FL + 8 - top;
    return `<svg class="fg" viewBox="0 ${n1(top)} ${W * n} ${n1(h)}" style="--n:${n};aspect-ratio:${W * n}/${n1(h)}" aria-hidden="true">
      <path d="M8 ${FL}H${W * n - 8}" stroke="currentColor" stroke-width="2" opacity=".5"/>
      ${pose.map((p, i) => (p.p ? `<g transform="translate(${W * i} 0)" class="fg-p">${p.p}</g>` : "") + M[i].s).join("")}
      ${pose.slice(1).map((_, i) => `<path class="fg-a" d="M${W * (i + 1) - 9} ${n1(top + 12)}h16m-6 -6l7 6l-7 6"/>`).join("")}
    </svg>`;
  };
})();
