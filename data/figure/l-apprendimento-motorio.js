/* Disegni originali: l'apprendimento motorio */
(function () {
  const { fig, S, T, fr, box, bt, linee, barre, oriz, omo, C, curva } = LEZ;
  const r = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join(""), N = C.n, RO = C.c, BU = C.b, AR = "#DCE6F7", PO = "#F3B9A6", GI = "#E0A32E", GR = "#9AA4BD", LB = "#A9BDE0", LR = "#E9A48F", VE = "#2E7D5B", CV = "#CFE3D8", GC = "#F6E3BC";
  const ln = (d, c, w, x) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x || ""}/>`;
  const pal = (x, y, q, c) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${c || GI}" stroke="${N}" stroke-width="2"/>`;
  const tiro = { t: -84, L: [78, 100, 0], R: [98, 104, 0], A: [-50, -82], B: [-68, -80] };
  const cane = (x, y) => ln(`M${x} ${y}H${x + 38}`, RO, 5) + r(4, i => ln(`M${x + 3 + i * 9} ${y + 3}L${x + 8 + i * 7} ${y + 26}`, GR, 1.600)) + ln(`M${x + 40} ${y - 36}V${y + 22}`, N, 5) + ln(`M${x + 40} ${y - 6}H${x + 54}V${y + 124}`, N, 4);

  fig("am-cover", S(ln("M6 220H354", N, 3) + omo({ x: 60, y: 219, k: 1.250, ...tiro, col: RO, lon: LR }) + ln("M96 56C150 6 210 20 232 160", GR, 2.500, ' stroke-dasharray="3 8"') + ln("M96 56C170 -30 290 -20 334 40", GR, 2.500, ' stroke-dasharray="3 8"') + ln("M96 56C160 -16 246 -8 282 78", VE, 4) + pal(284, 86, 11) + cane(264, 98) + pal(236, 209, 9, "#E3DAC5"), 360, 228).replace("0 0 360 228", "0 -14 360 242"));

  fig("am-due", barre({ g: [["fine lezione", [9, 6], null, ["9", "6"]], ["tre giorni dopo,\nsenza aiuti", [4, 7], null, ["4", "7"]]], n: ["Ada", "Leo"], c: [RO, BU], y: { b: 11, t: [0, 2, 4, 6, 8, 10], n: "servizi buoni su 10 (esempio)" } }));

  /* anelli */
  const ca = (y, t, a, b, c, ch) => T(4, y, t, { s: 16, w: 900, c: ch ? BU : RO }) + bt(4, y + 12, 92, 40, a, { f: N, c: "#fff", s: 14.500 }) + fr(100, y + 32, 130, y + 32, { w: 3.500, p: 11 }) + bt(134, y + 12, 92, 40, b, { f: ch ? BU : RO, c: "#fff", s: 14.500 }) + fr(230, y + 32, 260, y + 32, { w: 3.500, p: 11 }) + bt(264, y + 12, 92, 40, c, { f: C.s, s: 14.500 });
  fig("am-anelli", S(ca(18, "Anello aperto: gesti rapidi", "programma", "muscoli", "gesto") + T(180, 92, "parte e non si corregge", { a: "m", w: 600 }) + ca(128, "Anello chiuso: gesti lenti", "programma", "muscoli", "gesto", 1) + ln("M310 184V208H50", BU, 3.500) + fr(50, 208, 50, 184, { c: BU, w: 3.500, p: 12 }) + T(180, 228, "i sensi correggono mentre ti muovi", { a: "m", w: 600 }), 360, 236));

  /* durata dei gesti e soglia */
  const D = [["pugno", 100, RO], ["battuta nel baseball", 150, RO], ["servizio nel tennis, solo il colpo", 180, RO], ["alzata nella pallavolo", 450, BU], ["passo sulla trave", 900, BU]];
  fig("am-tempo", oriz({ n: "durata in millesimi di secondo, circa", d: D.map(d => [d[0], d[1], d[2]]), b: 1000, ri: 46, u_: "in rosso: sotto i 200 non c'è tempo per correggere" }));

  /* firma */
  const fi = "M4 26C10 4 20 2 20 14S8 34 14 34S28 14 32 16S30 34 36 32S46 14 50 18S46 34 54 32S60 6 66 4S62 34 70 32S78 18 84 20S80 34 90 30L116 24";
  fig("am-firma", S(`<rect x="4" y="54" width="118" height="78" rx="4" fill="#fff" stroke="${N}" stroke-width="2"/><g transform="translate(24 78) scale(.66)">${ln(fi, BU, 4)}</g>` + `<rect x="140" y="4" width="216" height="140" rx="6" fill="#24523F" stroke="#8A5A00" stroke-width="7"/><g transform="translate(158 48) scale(1.540)">${ln(fi, "#fff", 3)}</g>` + T(63, 156, "sul foglio", { a: "m", s: 15.500, w: 900 }) + T(63, 174, "muovi le dita", { a: "m", w: 500 }) + T(248, 172, "alla lavagna", { a: "m", s: 15.500, w: 900 }) + T(248, 190, "muovi la spalla", { a: "m", w: 500 }), 360, 198));

  /* vincoli */
  fig("am-vincoli", S(`<path d="M180 40L320 198H40Z" fill="${AR}" stroke="${N}" stroke-width="2.500" stroke-linejoin="round"/>` + bt(106, 6, 148, 50, "individuo\nstatura, forza", { f: RO, c: "#fff", s: 15 }) + bt(2, 172, 148, 50, "compito\nregole, attrezzo", { f: BU, c: "#fff", s: 15 }) + bt(210, 172, 148, 50, "ambiente\nspazio, terreno", { f: GI, s: 15 }) + `<circle cx="180" cy="126" r="40" fill="#fff" stroke="${N}" stroke-width="2.500"/>` + T(180, 131, "gesto", { a: "m", s: 19, w: 900 }), 360, 228));

  /* fasi */
  fig("am-fasi", linee({ x: { a: 0, b: 10, t: [], n: "pratica" }, y: { a: 0, b: 116, t: [], n: "" }, ml: 14, z: [[0, 2.6, PO, "cognitiva"], [2.6, 6.4, GC, "associativa"], [6.4, 10, CV, "autonoma"]], s: [{ d: [[.15, 92], [1.5, 68], [3, 42], [5, 24], [7.5, 13], [9.9, 9]], c: RO, n: "errori", p: [1.1, 82] }, { d: [[.15, 6], [1.5, 10], [3, 22], [5, 46], [7.5, 74], [9.9, 86]], c: BU, n: "attenzione libera", p: [9.9, 94], a: "e" }] }).replace("</svg>", ln("M14 244H348", N, 2) + "</svg>").replace('y="15"', 'y="15"'));

  /* gradi di libertà */
  fig("am-gradi", S(ln("M6 190H170M190 190H354", N, 3) + omo({ x: 84, y: 189, k: 1.200, t: -90, L: [88, 90, 0], R: [96, 92, 0], A: [-8, -8], B: [96, 92], col: GR, lon: "#C3CADB" }) + omo({ x: 262, y: 189, k: 1.200, t: -66, L: [58, 112, 0], R: [124, 128, 60], A: [-40, -10], B: [150, 118], col: RO, lon: LR }) + pal(140, 82, 9) + pal(322, 62, 9) + ln("M330 54C344 40 348 34 352 24", GI, 3, ' stroke-dasharray="2 6"') + T(88, 214, "principiante", { a: "m", s: 16, w: 900 }) + T(88, 233, "blocca le articolazioni", { a: "m", w: 500 }) + T(272, 214, "esperto", { a: "m", s: 16, w: 900, c: RO }) + T(272, 233, "le libera e usa lo slancio", { a: "m", w: 500 }), 360, 240));

  /* a blocchi e casuale */
  const CQ = { A: RO, B: BU, C: GI }, se = (y, s) => [...s].map((c, i) => `<rect x="${4 + i * 29.400}" y="${y}" width="26" height="34" rx="6" fill="${CQ[c]}"/>` + T(17 + i * 29.400, y + 23, c, { a: "m", s: 16, w: 900, c: c === "C" ? N : "#fff" })).join("");
  fig("am-blocchi", S(T(4, 18, "A blocchi", { s: 16, w: 900 }) + se(28, "AAAABBBBCCCC") + T(4, 80, "facile adesso, si dimentica prima", { w: 600 }) + T(4, 116, "Casuale", { s: 16, w: 900 }) + se(126, "BCABACCBACAB") + T(4, 178, "più errori adesso, spesso resta di più", { w: 600 }) + T(4, 206, "A servizio, B ricezione, C palleggio", { w: 700, c: C.g }), 360, 214));

  fig("am-baseball", barre({ d: [["ordine casuale", 56.7, VE, "+57%"], ["a blocchi", 24.8, GI, "+25%"], ["nessun extra", 6.2, GR, "+6%"]], y: { b: 68, t: [0, 20, 40, 60], n: "miglioramento nelle battute (%)" }, lw: .56 }));

  fig("am-dubbio", oriz({ n: "vantaggio della pratica casuale", d: [["in laboratorio", .75, VE, "0,75"], ["sul campo", .34, GI, "0,34, incerto"], ["negli adulti", .54, VE, "0,54"], ["nei giovani", .12, GR, "0,12, quasi nullo"]], b: .9, ri: 50, mr: 90 }));

  /* distribuita */
  const gi = "LMMGVSD", cl = (y, f) => [...gi].map((g, i) => `<rect x="${4 + i * 50.500}" y="${y}" width="46" height="58" rx="7" fill="#fff" stroke="#D5CCB6" stroke-width="1.500"/>` + T(27 + i * 50.500, y + 16, g, { a: "m", s: 14, w: 700, c: C.g }) + (f[i] ? `<rect x="${10 + i * 50.500}" y="${y + 54 - f[i] * 32}" width="34" height="${f[i] * 32}" rx="4" fill="${f[i] > .5 ? RO : VE}"/>` : "")).join("");
  fig("am-distribuita", S(T(4, 18, "Concentrata: due ore il sabato", { s: 15.500, w: 900, c: RO }) + cl(28, [0, 0, 0, 0, 0, 1, 0]) + T(4, 118, "Distribuita: mezz'ora quattro volte", { s: 15.500, w: 900, c: VE }) + cl(128, [.25, 0, .25, 0, .25, 0, .25]) + T(4, 210, "stesso tempo totale, ricordi più solidi", { w: 600 }), 360, 218));

  /* feedback che si riduce */
  const pu = (y, f) => r(20, i => { const s = f(i); return `<circle cx="${12 + i * 17.600}" cy="${y}" r="${s ? 7.500 : 4}" fill="${s ? RO : "#CFC6B0"}"/>`; });
  fig("am-feedback", S(T(4, 18, "Sempre: diventa una stampella", { s: 15.500, w: 900 }) + pu(42, () => 1) + T(4, 88, "Sempre meno: impari a sentire da solo", { s: 15.500, w: 900, c: VE }) + pu(112, i => i < 5 || [6, 8, 11, 15].includes(i)) + ln("M4 142H348", GR, 2) + fr(300, 142, 354, 142, { c: GR, w: 2, p: 9 }) + T(4, 162, "prove, una dopo l'altra", { w: 600, c: C.g }) + `<circle cx="222" cy="158" r="7" fill="${RO}"/>` + T(234, 163, "con correzione", { w: 600 }), 360, 172));

  /* focus */
  fig("am-focus", S(ln("M4 208H172M188 208H356", N, 3) + omo({ x: 62, y: 207, k: 1.050, ...tiro, col: GR, lon: "#C3CADB" }) + omo({ x: 226, y: 207, k: 1.050, ...tiro, col: VE, lon: "#8FBFA8" }) + pal(82, 70, 9) + pal(246, 70, 9) + `<circle cx="74" cy="100" r="17" fill="none" stroke="${RO}" stroke-width="3.500"/>` + ln("M92 94L112 84", RO, 2.500) + T(116, 82, "piega\nil polso", { s: 14.500, w: 800, c: RO }) + ln("M256 60C284 30 314 36 326 74", VE, 3.500, ' stroke-dasharray="2 7"') + ln("M314 88H344", RO, 5) + ln("M346 62V104", N, 4) + T(86, 230, "focus interno", { a: "m", s: 15.500, w: 900, c: RO }) + T(86, 248, "penso al corpo", { a: "m", w: 500 }) + T(272, 230, "focus esterno", { a: "m", s: 15.500, w: 900, c: VE }) + T(272, 248, "penso all'effetto", { a: "m", w: 500 }), 360, 254).replace("0 0 360 254", "0 24 360 230"));

  fig("am-mente", barre({ d: [["pratica vera", 53, BU, "+53%"], ["solo\nimmaginata", 35, VE, "+35%"], ["niente", 0, GR, "0"]], y: { b: 64, t: [0, 20, 40, 60], n: "forza di un dito dopo 12 settimane (%)" }, lw: .56 }));

  /* curva di apprendimento */
  fig("am-curva", linee({ x: { a: 0, b: 100, t: [], n: "ore di pratica" }, y: { a: 0, b: 108, t: [], n: "abilità (schema)" }, ml: 14, z: [[34, 58, GC, "plateau"]], s: [{ d: [[0, 6], [6, 30], [14, 46], [24, 55], [34, 58], [46, 59], [58, 60], [68, 70], [80, 79], [100, 88]], c: RO }], m: [[8, 34, "all'inizio si vola", 10, 12, ""], [74, 75, "poi si riparte", -4, -14, "e"]] }).replace("</svg>", ln("M14 244H348", N, 2) + "</svg>"));

  fig("am-pratica", S(T(4, 18, "Che cosa spiega le differenze tra atleti", { s: 15, w: 700 }) + [["tutti gli atleti", 18, 48], ["solo i campioni", 1, 132]].map(([t, v, y]) => T(4, y, t, { s: 15.500, w: 900 }) + `<rect x="4" y="${y + 10}" width="352" height="34" rx="7" fill="#DDD6C4"/><rect x="4" y="${y + 10}" width="${Math.max(6, 352 * v / 100)}" height="34" rx="${v < 5 ? 2 : 7}" fill="${RO}"/>` + T(v < 5 ? 18 : 74, y + 32, v < 5 ? "1% ore di pratica mirata" : "18% ore di pratica mirata", { s: 14.500, w: 800 })).join("") + T(4, 200, "Il resto: genetica, età, allenatore, salute, fortuna.", { w: 600 }), 360, 208));
})();
