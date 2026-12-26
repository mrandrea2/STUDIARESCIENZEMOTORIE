/* Disegni originali: adattamenti fisiologici all'allenamento */
(function () {
  const { fig, S, T, fr, box, bt, linee, barre, oriz, omo, C, curva } = LEZ;
  const r = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join(""), N = C.n, RO = C.c, BU = C.b, AR = "#DCE6F7", PO = "#F3B9A6", GI = "#E0A32E", GR = "#9AA4BD", LB = "#A9BDE0", LR = "#E9A48F", VE = "#2E7D5B", CV = "#CFE3D8", GC = "#F6E3BC";
  const ln = (d, c, w, x) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x || ""}/>`;
  const pt = (d, f, w, x) => `<path d="${d}" fill="${f}" stroke="${N}" stroke-width="${w == null ? 2 : w}" stroke-linejoin="round"${x || ""}/>`;
  const ce = (x, y, q, f, w) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" stroke="${N}" stroke-width="${w == null ? 2 : w}"/>`;
  const corre = { t: -74, L: [28, 100, -10], R: [128, 178, 130], A: [128, 40], B: [40, -40] };

  fig("af-cover", S(`<rect x="4" y="4" width="172" height="244" rx="16" fill="${AR}"/><rect x="184" y="4" width="172" height="244" rx="16" fill="${PO}" opacity=".7"/>` + omo({ x: 88, y: 218, k: 1.150, ...corre, col: BU, lon: LB }) + ln("M20 222H160", N, 3) + omo({ x: 270, y: 218, k: 1.150, t: -90, L: [70, 110, 0], R: [110, 70, 180], A: [-40, -80], B: [-140, -100], col: RO, lon: RO }) + ln("M206 84H334", N, 6) + [[212, 34], [328, 34]].map(([x]) => `<rect x="${x - 6}" y="62" width="12" height="44" rx="4" fill="${N}"/>`).join("") + ln("M200 222H340", N, 3), 360, 252));

  /* catena del segnale */
  fig("af-segnale", S([["contrazione", "tensione, calcio, poca energia", RO, "#fff"], ["interruttori nella cellula", "AMPK, mTOR", GI, N], ["geni accesi", "si copia la ricetta", BU, "#fff"], ["proteine nuove", "per 24-48 ore", "#3E8455", "#fff"]].map(([a, b, f, c], i) => bt(40, 4 + i * 60, 280, 44, a + "\n" + b, { f, c, s: 14.500 }) + (i < 3 ? fr(180, 50 + i * 60, 180, 63 + i * 60, { w: 4, p: 10 }) : "")).join(""), 360, 232));

  const PI = Array.from({ length: 141 }, (_, i) => { const x = i / 10; let y = 6; for (let k = 0; k < 6; k++) { const u = x - (.6 + k * 2.200); if (u > 0) y += 34 * (u / .5) * Math.exp(1 - u / .5) * .62; } return [x, y]; });
  const SC = Array.from({ length: 71 }, (_, i) => { const x = i / 5; let y = 46; for (let k = 0; k < 6; k++) { const u = x - (.8 + k * 2.200); if (u > 0) y += 9 * (1 - Math.exp(-u / .7)); } return [x, y]; });
  fig("af-somma", linee({ x: { a: 0, b: 14, t: [[0, "0"], [7, "una settimana"], [14, "due"]], n: "una seduta ogni due giorni" }, y: { a: 0, b: 114, t: [], n: "(schema)" }, ml: 14, s: [{ d: PI, c: GI, n: "", p: [0, 0] }, { d: SC, c: BU, n: "", p: [0, 0] }] }).replace("</svg>", T(348, 40, "proteine del muscolo", { a: "e", s: 14, w: 800, c: BU }) + T(14, 176, "nuove proteine", { s: 14, w: 800, c: "#8A5200" }) + ln("M14 244H348", N, 2) + "</svg>").replace(T(14, 176, "nuove proteine", { s: 14, w: 800, c: "#8A5200" }), T(200, 172, "picchi dopo ogni seduta", { a: "m", s: 14, w: 800, c: "#8A5200" })));

  fig("af-vie", S([["lungo e facile", "AMPK, PGC-1α", "mitocondri", "capillari", LB, BU], ["breve e pesante", "mTOR", "miofibrille", "fibre più grosse", LR, RO]].map(([a, b, c, d, f, k], i) => { const x = 4 + i * 180; return bt(x, 4, 172, 40, a, { f: k, c: "#fff", s: 16 }) + fr(x + 86, 48, x + 86, 66, { w: 4, p: 11 }) + bt(x, 70, 172, 36, b, { f: C.s, s: 14.500 }) + fr(x + 86, 110, x + 86, 128, { w: 4, p: 11 }) + `<rect x="${x}" y="132" width="172" height="58" rx="10" fill="${f}"/>` + T(x + 86, 156, c, { a: "m", s: 16.500, w: 900 }) + T(x + 86, 177, d, { a: "m", s: 14.500, w: 600 }); }).join(""), 360, 194));

  /* Fick */
  fig("af-fick", S(T(180, 22, "VO₂", { a: "m", s: 24, w: 900 }) + T(180, 48, "=", { a: "m", s: 20, w: 900 }) + `<rect x="4" y="60" width="164" height="142" rx="12" fill="${PO}"/><rect x="192" y="60" width="164" height="142" rx="12" fill="${LB}"/>` + T(180, 138, "×", { a: "m", s: 22, w: 900 }) + pt("M86 148C54 126 52 100 70 96C80 94 86 102 86 108C86 102 92 94 102 96C120 100 118 126 86 148Z", RO, 2.500) + T(86, 84, "quanto ne arriva", { a: "m", s: 14.500, w: 900 }) + T(86, 170, "portata cardiaca", { a: "m", w: 700 }) + T(86, 189, "battiti × gittata", { a: "m", w: 500 }) + `<ellipse cx="274" cy="122" rx="50" ry="22" fill="${RO}" stroke="${N}" stroke-width="2.500"/>` + r(5, i => `<ellipse cx="${242 + i * 16}" cy="${i % 2 ? 114 : 130}" rx="6" ry="3.500" fill="${GI}" stroke="${N}" stroke-width="1.200"/>`) + T(274, 84, "quanto ne prende", { a: "m", s: 14.500, w: 900 }) + T(274, 170, "differenza", { a: "m", w: 700 }) + T(274, 189, "artero-venosa", { a: "m", w: 700 }), 360, 208));

  /* fibra prima e dopo */
  const fib = (x, q, cap, mit, tit) => ce(x, 100, q, PO, 2.500) + r(cap, i => { const a = i / cap * 2 * Math.PI - .4; return ce((x + (q + 9) * Math.cos(a)).toFixed(1), (100 + (q + 9) * Math.sin(a)).toFixed(1), 6.500, RO, 1.500); }) + mit.map(([a, b]) => `<ellipse cx="${x + a}" cy="${100 + b}" rx="9" ry="4.500" fill="${GI}" stroke="${N}" stroke-width="1.300"/>`).join("") + T(x, 20, tit, { a: "m", s: 16, w: 900 });
  fig("af-fibra", S(fib(88, 48, 4, [[-16, -14], [18, 8], [-10, 22]], "prima") + fib(262, 48, 7, [[-22, -20], [6, -28], [26, -10], [-26, 4], [2, -4], [24, 12], [-10, 20], [14, 32], [-24, 28]], "dopo mesi") + fr(158, 100, 184, 100, { w: 4, p: 12 }) + ce(40, 190, 6.500, RO, 1.500) + T(54, 195, "capillari", { w: 700 }) + `<ellipse cx="216" cy="190" rx="9" ry="4.500" fill="${GI}" stroke="${N}" stroke-width="1.300"/>` + T(232, 195, "mitocondri", { w: 700 }), 360, 202));

  fig("af-risposta", oriz({ n: "VO₂max guadagnato in 20 settimane, mL al minuto", d: [["chi risponde poco", 40, GR, "quasi zero"], ["in media", 400, BU, "400"], ["chi risponde molto", 1000, RO, "oltre 1000"]], b: 1420, ri: 52, mr: 40 }));

  fig("af-forza", oriz({ n: "aumento dopo 35 giorni", d: [["forza", 39, RO, "+39%"], ["attivazione nervosa", 35, BU, "+35%"], ["sezione del muscolo", 7, GI, "+7%"]], b: 50, ri: 52, mr: 40 }));

  /* tempi dei tessuti */
  fig("af-tempi", S([["plasma", 0, 34, BU], ["sistema nervoso", 6, 92, BU], ["muscolo", 44, 210, RO], ["tendine", 104, 236, GI], ["osso", 160, 236, VE]].map(([a, x0, x1, c], i) => { const y = 34 + i * 34; return T(4, y + 14, a, { s: 14, w: 800 }) + `<rect x="${120 + x0}" y="${y}" width="${x1 - x0}" height="20" rx="6" fill="${c}"/>`; }).join("") + ln("M120 206H356", N, 2.500) + [["giorni", 120, ""], ["settimane", 180, ""], ["mesi", 286, "m"], ["anno", 356, "e"]].map(([t, x, a]) => T(x, 224, t, { a, s: 14, w: 700, c: C.g })).join("") + T(120, 20, "quando il cambiamento si vede", { w: 700 }), 360, 230));

  fig("af-hiit", barre({ d: [["corsa lunga\nal 70%", 0, GR, "quasi 0"], ["15 secondi\ne 15", 5.5, BU, "+5,5%"], ["4 volte\n4 minuti", 7.2, RO, "+7,2%"]], y: { b: 8.6, t: [0, 2, 4, 6, 8], n: "aumento del VO₂max in 8 settimane" }, lw: .55 }));

  fig("af-detraining", linee({ x: { a: 0, b: 84, t: [0, 21, 56, 84], n: "giorni senza allenarsi" }, y: { a: 78, b: 104, t: [80, 85, 90, 95, 100], n: "VO₂max, in per cento" }, s: [{ d: [[0, 100], [12, 95.6], [21, 93], [38, 88], [56, 84], [84, 84]], c: RO }], m: [[21, 93, "−7%", 10, -4, ""], [56, 84, "−16%", 6, -14, ""]] }));

  fig("af-memoria", linee({ x: { a: 0, b: 12, t: [], n: "mesi" }, y: { a: 0, b: 112, t: [], n: "muscolo (schema)" }, ml: 14, z: [[0, 4, AR, "alleno"], [4, 8, "#EFE6D3", "pausa"], [8, 12, CV, "riprendo"]], s: [{ d: [[0, 12], [1, 24], [2, 40], [3, 56], [4, 70], [5, 56], [6, 38], [7, 24], [8, 18], [8.7, 44], [9.5, 68], [10.5, 80], [12, 86]], c: RO }], m: [] }).replace("</svg>", ln("M14 244H348", N, 2) + "</svg>"));

  fig("af-concorrenza", oriz({ n: "quanto si perde facendo anche resistenza (effetto)", d: [["forza massima", .06, GR, "−0,06"], ["massa muscolare", .01, GR, "−0,01"], ["forza esplosiva", .28, RO, "−0,28"]], b: .38, ri: 52, mr: 40 }));

  fig("af-vita", barre({ d: [["fumo", 1.41, GR, "1,4"], ["diabete", 1.40, GR, "1,4"], ["sotto\nla media", 1.41, BU, "1,4"], ["ultimi\ne primi", 5.04, RO, "5"]], y: { b: 6, t: [0, 1, 2, 3, 4, 5], n: "rischio di morte (1 = confronto)" }, lw: .62 }));

  fig("af-settimana", S([["lun", "forza", RO], ["mar", "facile", BU], ["mer", "riposo", ""], ["gio", "forza", RO], ["ven", "intervalli", GI], ["sab", "facile", BU], ["dom", "riposo", ""]].map(([g, t, c], i) => { const y = 4 + i * 31; return T(4, y + 18, g, { s: 15, w: 800 }) + `<rect x="54" y="${y}" width="${c ? 302 : 302}" height="26" rx="7" fill="${c || C.s}"/>` + T(68, y + 18, { forza: "forza, 40 minuti", facile: "corsa facile, 40 minuti", intervalli: "4 volte 4 minuti", riposo: "riposo o mobilità" }[t], { s: 14.500, w: 800, c: c === GI || !c ? N : "#fff" }); }).join(""), 360, 222));
})();
