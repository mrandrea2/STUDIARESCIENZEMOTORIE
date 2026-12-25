/* CAMPI DI GIOCO in scala, disegnati dalle misure dei regolamenti. Disegni originali.
   Le righe sono bianche: il colore di fondo lo dà il riquadro dello sport. Le scritte (.cp-t) si nascondono nelle anteprime. */
window.CAMPI = (function () {
  const n1 = v => Math.round(v * 10) / 10;
  /* w, h in metri · f(disegno) · o: {bw, bh} etichette delle misure, m margine */
  function campo(w, h, f, o = {}) {
    const S = 344 / w, X = x => n1(20 + x * S), Y = y => n1(12 + y * S), out = [];
    const d = {
      S,
      r: (x, y, a, b, c = "cp-l") => out.push(`<rect class="${c}" x="${X(x)}" y="${Y(y)}" width="${n1(a * S)}" height="${n1(b * S)}"/>`),
      l: (x1, y1, x2, y2, c = "cp-l") => out.push(`<path class="${c}" d="M${X(x1)} ${Y(y1)}L${X(x2)} ${Y(y2)}"/>`),
      c: (x, y, r, c = "cp-l") => out.push(`<circle class="${c}" cx="${X(x)}" cy="${Y(y)}" r="${n1(r * S)}"/>`),
      dot: (x, y, r = 3, c = "cp-d") => out.push(`<circle class="${c}" cx="${X(x)}" cy="${Y(y)}" r="${r}"/>`),
      /* arco di centro x,y, raggio r, da a0 a a1 gradi (0 = destra, 90 = giù) */
      a: (x, y, r, a0, a1, c = "cp-l") => { const q = a => [X(x + r * Math.cos(a * Math.PI / 180)), Y(y + r * Math.sin(a * Math.PI / 180))], [p, z] = [q(a0), q(a1)]; out.push(`<path class="${c}" d="M${p}A${n1(r * S)} ${n1(r * S)} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 1 : 0} ${z}"/>`); },
      t: (x, y, s, an = "middle", c = "cp-t") => out.push(`<text class="${c}" x="${X(x)}" y="${n1(+Y(y) + 4)}" text-anchor="${an}">${s}</text>`),
      raw: s => out.push(s), X, Y
    };
    f(d);
    const H = n1(12 + h * S);
    out.push(`<text class="cp-t cp-m" x="${X(w / 2)}" y="${H + 21}" text-anchor="middle">${o.bw || String(w).replace(".", ",") + " m"}</text>`);
    out.push(`<text class="cp-t cp-m" transform="translate(${X(w) + 14} ${Y(h / 2)}) rotate(90)" text-anchor="middle">${o.bh || String(h).replace(".", ",") + " m"}</text>`);
    return `<svg class="cp" viewBox="0 0 396 ${H + 28}" aria-hidden="true">${out.join("")}</svg>`;
  }
  const racchette = (w, h, sing, serv, bh, extra) => campo(w, h, d => {
    d.r(0, 0, w, h); d.l(w / 2, -.4, w / 2, h + .4, "cp-n");
    if (sing) { d.l(0, sing, w, sing); d.l(0, h - sing, w, h - sing); }
    extra(d);
  }, { bh });
  /* misure in metri, per gli schemi di gioco e la lavagna */
  const dim = { pallavolo: [18, 9], basket: [28, 15], calcio: [40, 20], pallamano: [40, 20], rugby: [100, 60], ultimate: [100, 37], baseball: [18, 18], baskin: [28, 15], tennis: [23.77, 10.97], badminton: [13.4, 6.1], pickleball: [13.41, 6.1], scherma: [18, 5.4], judo: [14, 14] };
  return {
    dim, campo,
    pallavolo: campo(18, 9, d => {
      d.r(0, 0, 18, 9); d.r(6, 0, 6, 9, "cp-f"); d.l(6, 0, 6, 9); d.l(12, 0, 12, 9); d.l(9, -.5, 9, 9.5, "cp-n");
      [[7.3, 7.5, 2], [7.3, 4.5, 3], [7.3, 1.5, 4], [3, 7.5, 1], [3, 4.5, 6], [3, 1.5, 5]].forEach(([x, y, n]) => { d.c(x, y, .72, "cp-p cp-z"); d.t(x, y, n, "middle", "cp-t cp-k"); });
      d.t(14.9, 4.5, "zona di difesa"); d.t(10.5, 8.6, "3 m");
    }),
    basket: campo(28, 15, d => {
      d.r(0, 0, 28, 15); d.l(14, 0, 14, 15); d.c(14, 7.5, 1.8);
      [0, 1].forEach(k => {
        const x = v => k ? 28 - v : v;
        d.r(k ? 22.2 : 0, 5.05, 5.8, 4.9, "cp-l cp-f"); d.a(x(5.8), 7.5, 1.8, k ? 270 : -90, k ? 90 : 90);
        d.l(x(0), .9, x(2.99), .9); d.l(x(0), 14.1, x(2.99), 14.1); d.a(x(1.575), 7.5, 6.75, k ? 257.9 : -77.9, k ? 102.1 : 77.9); d.dot(x(1.575), 7.5, 4);
      });
      d.t(10, 2.2, "6,75 m"); d.t(3, 4.2, "area");
    }),
    calcio: campo(40, 20, d => {
      d.r(0, 0, 40, 20); d.l(20, 0, 20, 20); d.c(20, 10, 3); d.dot(20, 10);
      [0, 1].forEach(k => {
        const x = v => k ? 40 - v : v;
        d.a(x(0), 8.42, 6, k ? 180 : 0, k ? 270 : -90); d.l(x(6), 8.42, x(6), 11.58); d.a(x(0), 11.58, 6, k ? 180 : 0, k ? 90 : 90);
        d.dot(x(6), 10); d.dot(x(10), 10); d.r(k ? 40 : -1, 8.5, 1, 3, "cp-n");
      });
      d.t(6.9, 13.3, "6 m", "start"); d.t(11, 9, "10 m", "start"); d.t(20, 18.6, "calcio a 5");
    }),
    pallamano: campo(40, 20, d => {
      d.r(0, 0, 40, 20); d.l(20, 0, 20, 20);
      [0, 1].forEach(k => {
        const x = v => k ? 40 - v : v, s = k ? 180 : 0, q = k ? 270 : -90;
        d.a(x(0), 8.5, 6, s, q); d.l(x(6), 8.5, x(6), 11.5); d.a(x(0), 11.5, 6, s, 90);
        const b = 70.8; d.a(x(0), 8.5, 9, s, k ? 180 + b : -b, "cp-l cp-h"); d.l(x(9), 8.5, x(9), 11.5, "cp-l cp-h"); d.a(x(0), 11.5, 9, s, k ? 180 - b : b, "cp-l cp-h");
        d.l(x(7), 9.5, x(7), 10.5); d.r(k ? 40 : -1, 8.5, 1, 3, "cp-n");
      });
      d.t(2.8, 10, "6 m"); d.t(10, 10, "9 m", "start"); d.t(29.8, 10, "7 m: rigore", "end");
    }),
    rugby: campo(100, 60, d => {
      d.r(-0, 0, 100, 60); [50].forEach(x => d.l(x, 0, x, 60)); [22, 78].forEach(x => d.l(x, 0, x, 60)); [40, 60].forEach(x => d.l(x, 0, x, 60, "cp-l cp-h"));
      d.r(-4.6, 0, 4.6, 60, "cp-f"); d.r(100, 0, 4.6, 60, "cp-f"); [0, 100].forEach(x => { d.l(x, 27.2, x, 32.8, "cp-n"); });
      d.t(11, 9, "22 m"); d.t(97, 52, "linea di meta", "end"); d.t(31, 30, "10 m", "middle");
    }, { bw: "fino a 100 m tra le due linee di meta", bh: "fino a 70 m" }),
    ultimate: campo(100, 37, d => {
      d.r(0, 0, 100, 37); d.r(0, 0, 18, 37, "cp-l cp-f"); d.r(82, 0, 18, 37, "cp-l cp-f");
      d.t(9, 18.5, "meta"); d.t(91, 18.5, "meta"); d.t(50, 18.5, "64 m di gioco");
      [[25, 9], [31, 22], [40, 12], [47, 27], [60, 15], [68, 25], [74, 10]].forEach(([x, y]) => d.dot(x, y, 4, "cp-d cp-z"));
    }),
    baseball: campo(18, 18, d => {
      /* casa base in basso, campo ruotato di 45 gradi */
      const q = [[9, 17.4], [17.4, 9], [9, .6], [.6, 9]], k = 13 / 18, m = (a, b) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
      const b1 = m(q[0], q[1]), b3 = m(q[0], q[3]), b2 = [b1[0] + b3[0] - q[0][0], b1[1] + b3[1] - q[0][1]];
      const P = a => a.map(z => `${d.X(z[0])} ${d.Y(z[1])}`).join("L");
      d.raw(`<path class="cp-l" d="M${P(q)}Z"/><path class="cp-l cp-f" d="M${P([q[0], b1, b2, b3])}Z"/>`);
      const j = 4.5 / 18, n = v => [q[0][0] + (v[0] - q[0][0]) * j, q[0][1] + (v[1] - q[0][1]) * j];
      d.raw(`<path class="cp-l cp-h" d="M${P([n(q[1]), n(q[3])])}"/>`);
      [[q[0], "casa", 0, 1.1], [b1, "1ª", 1.2, 0], [b2, "2ª", 0, -1], [b3, "3ª", -1.2, 0]].forEach(([p, t, dx, dy]) => { d.raw(`<rect class="cp-b" x="${d.X(p[0]) - 6}" y="${d.Y(p[1]) - 6}" width="12" height="12" transform="rotate(45 ${d.X(p[0])} ${d.Y(p[1])})"/>`); if (dy <= 0) d.t(p[0] + dx, p[1] + dy, t); });
      d.t(9, 9.2, "13 m tra le basi"); d.t(12.1, 16.4, "casa base", "start");
    }, { bw: "Baseball5: quadrato valido di 18 m per lato", bh: " " }),
    baskin: campo(28, 15, d => {
      d.r(0, 0, 28, 15); d.l(14, 0, 14, 15);
      [0, 1].forEach(k => {
        const x = v => k ? 28 - v : v;
        d.r(k ? 22.2 : 0, 5.05, 5.8, 4.9); d.a(x(1.575), 7.5, 6.75, k ? 257.9 : -77.9, k ? 102.1 : 77.9); d.l(x(0), .9, x(2.99), .9); d.l(x(0), 14.1, x(2.99), 14.1); d.dot(x(1.575), 7.5, 4);
      });
      d.a(14, 0, 3, 180, 0, "cp-l cp-f"); d.a(14, 15, 3, 180, 360, "cp-l cp-f"); d.dot(14, .5, 4); d.dot(14, 14.5, 4);
      d.t(14.4, 4.1, "canestro", "start"); d.t(14.4, 5.4, "laterale", "start"); d.t(14.4, 10.9, "raggio 3 m", "start");
    }),
    tennis: racchette(23.77, 10.97, 1.37, 0, "10,97 m", d => {
      [5.485, 18.285].forEach(x => d.l(x, 1.37, x, 9.6)); d.l(5.485, 5.485, 18.285, 5.485);
      d.t(8.7, 3.5, "battuta"); d.t(15.1, 7.7, "battuta"); d.t(2.7, 5.5, "fondo"); d.t(20.5, .75, "corridoio");
    }),
    badminton: racchette(13.4, 6.1, .46, 0, "6,10 m", d => {
      [4.72, 8.68].forEach(x => d.l(x, 0, x, 6.1)); [.76, 12.64].forEach(x => d.l(x, 0, x, 6.1)); d.l(0, 3.05, 4.72, 3.05); d.l(8.68, 3.05, 13.4, 3.05);
      d.t(2.7, 1.7, "servizio"); d.t(5.7, 3.05, "1,98 m"); d.t(10.6, 4.5, "servizio");
    }),
    pickleball: racchette(13.41, 6.1, 0, 0, "6,10 m", d => {
      d.r(4.575, 0, 4.26, 6.1, "cp-f"); [4.575, 8.835].forEach(x => d.l(x, 0, x, 6.1)); d.l(0, 3.05, 4.575, 3.05); d.l(8.835, 3.05, 13.41, 3.05);
      d.t(5.65, 1.4, "niente"); d.t(5.65, 1.95, "volée"); d.t(2.3, 1.6, "servizio"); d.t(11.1, 4.6, "servizio"); d.t(7.75, 3.05, "2,13 m");
    }),
    corse: campo(176, 92, d => {
      for (let i = 0; i < 8; i++) { const o = i * 2.6, r = 46 - o, x0 = 46, x1 = 130; d.raw(`<path class="cp-l${i ? " cp-s" : ""}" d="M${d.X(x0)} ${d.Y(o)}H${d.X(x1)}A${n1(r * d.S)} ${n1(r * d.S)} 0 0 1 ${d.X(x1)} ${d.Y(92 - o)}H${d.X(x0)}A${n1(r * d.S)} ${n1(r * d.S)} 0 0 1 ${d.X(x0)} ${d.Y(o)}Z"/>`); }
      d.l(130, 73.8, 130, 92, "cp-n"); d.t(88, 40, "prima corsia: 400 m"); d.t(88, 52, "larghezza corsia: 1,22 m"); d.t(127, 66, "arrivo");
      d.l(30, 92, 46, 92);
    }, { bw: "rettilineo dei 100 m", bh: " " }),
    salti: campo(56, 27, d => {
      d.r(0, 2, 42, 1.8, "cp-l cp-f"); d.r(44, 1.2, 11, 3.4, "cp-l cp-g"); d.l(43, 1.6, 43, 4.2, "cp-n"); d.t(0, 6.6, "Salto in lungo: rincorsa di almeno 40 m", "start"); d.t(49.5, 6.8, "sabbia"); d.t(43, 9.3, "asse di battuta");
      const X = d.X, Y = d.Y; d.raw(`<path class="cp-l cp-h" d="M${X(12)} ${Y(12.6)}H${X(28)}Q${X(39)} ${Y(13)} ${X(42)} ${Y(18.6)}"/>`);
      d.r(39, 19.6, 10, 5.4, "cp-l cp-f"); d.l(38, 19.1, 50, 19.1, "cp-n"); d.t(44, 22.4, "materassi"); d.t(51, 19.2, "asticella", "start");
      d.t(0, 17.6, "Salto in alto: rincorsa", "start"); d.t(0, 20.4, "dritta e poi curva", "start");
    }, { bw: " ", bh: " " }),
    lanci: campo(40, 24, d => {
      const a = 17.46 * Math.PI / 180, L = 34, cx = 3.4, cy = 12;
      d.raw(`<path class="cp-l cp-f" d="M${d.X(cx)} ${d.Y(cy)}L${d.X(cx + L * Math.cos(a))} ${d.Y(cy - L * Math.sin(a))}A${n1(L * d.S)} ${n1(L * d.S)} 0 0 1 ${d.X(cx + L * Math.cos(a))} ${d.Y(cy + L * Math.sin(a))}Z"/>`);
      [12, 19, 26].forEach(r => d.a(cx, cy, r, -17.46, 17.46, "cp-l cp-h")); d.c(cx, cy, 2.1, "cp-l cp-w"); d.a(cx, cy, 2.4, -34, 34, "cp-n");
      d.t(25.9, 12, "34,92°"); d.t(1.2, 16.4, "pedana del peso", "start"); d.t(1.2, 18.6, "diametro 2,135 m", "start");
    }, { bw: "il lancio è valido solo dentro il settore", bh: " " }),
    nuoto: campo(25, 12.5, d => {
      d.r(0, 0, 25, 12.5); for (let i = 1; i < 6; i++) d.l(0, i * 2.083, 25, i * 2.083, "cp-l cp-h");
      d.l(5, 0, 5, 12.5, "cp-l cp-s"); d.l(20, 0, 20, 12.5, "cp-l cp-s"); d.l(15, 0, 15, 12.5, "cp-n");
      for (let i = 0; i < 6; i++) d.r(-.9, .7 + i * 2.083, .7, .7, "cp-b");
      d.t(5, 3.15, "bandierine a 5 m"); d.t(14.6, 7.3, "15 m: si riemerge", "end"); d.t(20.6, 11.45, "corsia");
    }, { bh: "6 corsie" }),
    ginnastica: campo(14, 8, d => {
      d.r(0, 0, 14, 8);
      const o = (x, y, r, c = "cp-p") => d.c(x, y, r, c);
      [[2.4, 2, "A"], [4.4, 2, "A"], [3.4, 2, "B"]].forEach(([x, y, t], i) => { o(x, y, .48, i === 2 ? "cp-b" : "cp-p"); });
      [[8.6, 2], [9.8, 2], [11, 2], [9.2, 1.4], [10.4, 1.4]].forEach(([x, y], i) => o(x, y, .48, i > 2 ? "cp-b" : "cp-p"));
      [[2.6, 5.4], [3.8, 5.4], [3.2, 5.4]].forEach(([x, y], i) => o(x, y, .48, i === 2 ? "cp-b" : "cp-p"));
      o(1.4, 5.4, .3, "cp-d"); o(5, 5.4, .3, "cp-d");
      [[9, 5], [10.6, 5], [9, 6.2], [10.6, 6.2], [9.8, 5.6]].forEach(([x, y], i) => o(x, y, .48, i > 3 ? "cp-b" : "cp-p"));
      d.t(3.4, 3.4, "figura a 3"); d.t(9.8, 3.4, "figura a 5"); d.t(3.2, 6.8, "con due assistenti"); d.t(9.8, 7.4, "base a quadrato");
    }, { bw: "bianco: base · giallo: agile · puntino: assistenza", bh: " " }),
    orienteering: campo(30, 16, d => {
      const P = (a, c) => d.raw(`<path class="${c}" d="${a}"/>`), X = d.X, Y = d.Y;
      P(`M${X(0)} ${Y(12)}C${X(6)} ${Y(8)} ${X(10)} ${Y(15)} ${X(16)} ${Y(12)}S${X(26)} ${Y(8)} ${X(30)} ${Y(11)}`, "cp-l cp-s"); P(`M${X(0)} ${Y(9)}C${X(7)} ${Y(5)} ${X(11)} ${Y(12)} ${X(17)} ${Y(9)}S${X(26)} ${Y(5)} ${X(30)} ${Y(8)}`, "cp-l cp-s"); P(`M${X(0)} ${Y(5)}C${X(7)} ${Y(1)} ${X(12)} ${Y(8)} ${X(18)} ${Y(5)}S${X(26)} ${Y(2)} ${X(30)} ${Y(4)}`, "cp-l cp-s");
      const pt = [[3, 13.4], [8, 7], [15, 3], [21, 9.6], [27, 4.4]];
      d.raw(`<path class="cp-o" d="M${X(3)} ${Y(12.3)}l${n1(.95 * d.S)} ${n1(1.7 * d.S)}h${n1(-1.9 * d.S)}Z"/>`);
      pt.slice(1).forEach(([x, y], i) => { d.c(x, y, 1.05, "cp-o"); if (i === 3) d.c(x, y, .65, "cp-o"); else d.t(x + 1.5, y - .8, i + 1, "start", "cp-t cp-y"); });
      pt.slice(1).forEach(([x, y], i) => { const [a, b] = pt[i], L = Math.hypot(x - a, y - b), u = (x - a) / L, v = (y - b) / L; d.l(a + u * 1.25, b + v * 1.25, x - u * 1.25, y - v * 1.25, "cp-o"); });
      d.t(5, 14.2, "partenza", "start"); d.t(27, 7, "arrivo");
      d.raw(`<path class="cp-n" d="M${X(29)} ${Y(15)}V${Y(12.4)}m-5 7l5 -7l5 7"/>`); d.t(27.9, 14.4, "nord", "end");
    }, { bw: "cerchi: punti di controllo da toccare in ordine", bh: " " }),
    judo: campo(14, 14, d => {
      d.r(0, 0, 14, 14); d.r(3, 3, 8, 8, "cp-l cp-f"); d.l(5, 6.6, 5, 7.4, "cp-n"); d.l(9, 6.6, 9, 7.4, "cp-n"); d.t(7, 4.2, "zona di combattimento"); d.t(7, 1.7, "zona di sicurezza: 3 m"); d.t(7, 9.6, "8 × 8 m (fino a 10 × 10)"); d.dot(7, 12.4, 5); d.t(7.7, 12.4, "arbitro", "start");
    }, { bh: " " }),
    scherma: campo(18, 5.4, d => {
      d.r(0, 1.6, 2, 1.8, "cp-s cp-l"); d.r(16, 1.6, 2, 1.8, "cp-s cp-l"); d.r(2, 1.6, 14, 1.8); d.r(2, 1.6, 2, 1.8, "cp-f"); d.r(14, 1.6, 2, 1.8, "cp-f");
      d.l(9, 1.6, 9, 3.4, "cp-l cp-h"); [7, 11].forEach(x => d.l(x, 1.6, x, 3.4, "cp-n")); [4, 14].forEach(x => d.l(x, 1.6, x, 3.4));
      d.t(7, 1, "in guardia"); d.t(11, 1, "in guardia"); d.t(3, 4.1, "ultimi 2 m"); d.t(15, 4.1, "ultimi 2 m"); d.t(9, 4.1, "centro");
    }, { bw: "pedana di 14 m, larga da 1,5 a 2 m", bh: " " }),
    pesistica: campo(10, 5.4, d => {
      d.r(3, .7, 4, 4); d.l(3.9, 2.7, 6.1, 2.7, "cp-n"); [[3.72, .5], [6.1, .5]].forEach(([x]) => d.r(x, 2.05, .18, 1.3, "cp-b")); [[3.5], [6.32]].forEach(([x]) => d.r(x, 2.25, .18, .9, "cp-b"));
      d.t(5, 4.2, "pedana 4 × 4 m"); d.dot(1.4, 2.7, 5); d.dot(8.6, 2.7, 5); d.dot(5, .3, 5); d.t(1.4, 3.4, "giudice"); d.t(8.6, 3.4, "giudice"); d.t(5.4, .3, "capo giuria", "start");
    }, { bw: "tre giudici: vale la maggioranza", bh: " " }),
    kungfu: campo(14, 8, d => {
      d.r(0, 0, 14, 8); d.r(.25, .25, 13.5, 7.5, "cp-l cp-s");
      d.raw(`<path class="cp-o" d="M${d.X(2)} ${d.Y(5.6)}L${d.X(6)} ${d.Y(5.6)}L${d.X(8.4)} ${d.Y(2.6)}L${d.X(12)} ${d.Y(2.6)}L${d.X(12)} ${d.Y(5.6)}L${d.X(8.6)} ${d.Y(5.6)}"/>`);
      [[2, 5.6, 1], [6, 5.6, 2], [8.4, 2.6, 3], [12, 2.6, 4], [12, 5.6, 5]].forEach(([x, y, n]) => { d.c(x, y, .5, "cp-p"); d.t(x, y, n, "middle", "cp-t cp-k"); });
      d.t(4.4, 2.2, "una forma è un tragitto"); d.t(4.4, 3, "con posizioni precise"); d.t(7, 7.1, "la giuria siede ai lati");
    }),
    kravmaga: campo(20, 11, d => {
      d.c(6.6, 5.5, 5, "cp-l cp-h"); d.c(6.6, 5.5, 2.5, "cp-l cp-f"); d.dot(6.6, 5.5, 9); d.dot(10.6, 5.5, 9, "cp-b");
      d.t(5.3, 5.5, "tu"); d.t(6.6, 7.15, "contatto"); d.t(6.6, 9.2, "sicurezza");
      const X = d.X, Y = d.Y; d.raw(`<path class="cp-o" d="M${X(6.2)} ${Y(4.6)}Q${X(7)} ${Y(2)} ${X(15.6)} ${Y(2)}m-9 -6l9 6l-9 6"/>`);
      d.r(16.2, .7, 3, 2.6, "cp-l cp-f"); d.t(17.7, 2, "uscita"); d.t(12.4, 5.2, "esci di lato,", "start"); d.t(12.4, 6.2, "non all'indietro", "start");
    }, { bw: "prima la distanza, poi la via d'uscita", bh: " " }),
    parkour: campo(30, 12, d => {
      const X = d.X, Y = d.Y, S = d.S;
      d.l(0, 10, 30, 10); d.r(4, 8.4, 3.4, 1.6, "cp-l cp-f"); d.r(10, 6.4, 2.2, 3.6, "cp-l cp-f"); d.r(16, 7.6, 1.1, 2.4, "cp-l cp-f"); d.r(19.4, 7.6, 1.1, 2.4, "cp-l cp-f"); d.r(23.4, 4.6, 2.6, 5.4, "cp-l cp-f");
      d.raw(`<path class="cp-o" d="M${X(.8)} ${Y(9.4)}L${X(3.6)} ${Y(9.4)}Q${X(5.7)} ${Y(5.6)} ${X(8)} ${Y(9.2)}Q${X(9.2)} ${Y(5.2)} ${X(11.1)} ${Y(5.8)}Q${X(14)} ${Y(4.4)} ${X(16.5)} ${Y(7)}Q${X(18.2)} ${Y(4.6)} ${X(20)} ${Y(7)}Q${X(22)} ${Y(5)} ${X(24.4)} ${Y(4)}Q${X(27.4)} ${Y(3.6)} ${X(28.4)} ${Y(9.2)}"/>`);
      d.t(5.7, 11.1, "passaggio"); d.t(11.1, 11.1, "salita"); d.t(18.2, 11.1, "precisione"); d.t(24.7, 11.1, "muro"); d.t(28.2, 2.4, "atterraggio", "end"); d.t(0, 6.9, "partenza", "start");
    }, { bw: "una linea: il percorso lo scegli tu", bh: " " }),
    calisthenics: campo(16, 8, d => {
      d.l(0, 7.6, 16, 7.6);
      [1, 4.6].forEach(x => d.l(x, 1.6, x, 7.6)); d.l(1, 1.6, 4.6, 1.6, "cp-n"); d.t(2.8, .8, "sbarra alta"); d.t(2.8, 5, "2,4 m");
      [6.4, 9.6].forEach(x => d.l(x, 4.4, x, 7.6)); d.l(6.4, 4.4, 9.6, 4.4, "cp-n"); d.l(6.7, 4.05, 9.9, 4.05, "cp-l cp-s"); d.t(8, 3.3, "parallele"); d.t(8, 6.2, "1,2 m");
      [11.4, 14.6].forEach(x => d.l(x, 5.4, x, 7.6)); d.l(11.4, 5.4, 14.6, 5.4, "cp-n"); d.t(13, 4.6, "sbarra bassa"); d.t(13, 6.7, "0,9 m");
    }, { bw: "altezze indicative di un'area per esercizi", bh: " " }),
    crossfit: campo(24, 11, d => {
      const riga = (y, n, f) => { d.t(0, y + .8, n, "start"); f(y); };
      riga(0, "AMRAP", y => { d.r(6, y, 17, 1.6, "cp-b"); d.t(14.5, y + .8, "lavoro continuo", "middle", "cp-t cp-k"); });
      riga(2.9, "EMOM", y => { for (let i = 0; i < 5; i++) { d.r(6 + i * 3.4, y, 2.1, 1.6, "cp-b"); d.r(8.1 + i * 3.4, y, 1.3, 1.6, "cp-f"); } });
      riga(5.8, "A tempo", y => { d.r(6, y, 11.6, 1.6, "cp-b"); d.t(11.8, y + .8, "finisci prima possibile", "middle", "cp-t cp-k"); d.l(23, y - .3, 23, y + 1.9, "cp-n"); d.t(20.3, y + .8, "limite"); });
      riga(8.7, "Tabata", y => { for (let i = 0; i < 8; i++) d.r(6 + i * 2.13, y, 1.42, 1.6, "cp-b"); });
    }, { bw: "giallo: lavoro · vuoto: recupero", bh: " " }),
    nordicwalking: campo(24, 9, d => {
      const X = d.X, Y = d.Y, piede = (x, y) => d.raw(`<ellipse class="cp-p" cx="${X(x)}" cy="${Y(y)}" rx="${n1(.95 * d.S)}" ry="${n1(.38 * d.S)}"/>`);
      [[2, 5.5], [10, 5.5], [18, 5.5]].forEach(([x, y]) => piede(x, y)); [[6, 3.6], [14, 3.6], [22, 3.6]].forEach(([x, y]) => piede(x, y));
      [[8, 1.6], [16, 1.6]].forEach(([x, y]) => { d.dot(x, y, 5, "cp-b"); }); [[4, 7.5], [12, 7.5], [20, 7.5]].forEach(([x, y]) => { d.dot(x, y, 5, "cp-b"); });
      d.l(10, 5.1, 8, 1.9, "cp-l cp-h"); d.l(14, 4, 12, 7.2, "cp-l cp-h");
      d.t(8, .5, "bastoncino sinistro"); d.t(12, 8.7, "bastoncino destro"); d.raw(`<path class="cp-l" d="M${X(19.6)} ${Y(1.4)}h30m-7 -5l7 5l-7 5"/>`);
    }, { bw: "la punta si pianta tra i due piedi", bh: " " }),
    rieducazione: campo(25, 12, d => {
      ["Proteggi", "Muovi", "Rinforza", "Controlla", "Torna"].forEach((t, i) => { const h = 2.6 + i * 1.9; d.r(i * 5, 12 - h, 5, h, "cp-l cp-f"); d.t(i * 5 + 2.5, 12 - h + 1.1, t); d.c(i * 5 + 2.5, 12 - h - .95, .8, "cp-p"); d.t(i * 5 + 2.5, 12 - h - .95, i + 1, "middle", "cp-t cp-k"); });
    }, { bw: "si sale quando superi i controlli, non a giorni", bh: " " })
  };
})();
