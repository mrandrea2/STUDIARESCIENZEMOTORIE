/* Disegni originali: principi per una sana alimentazione */
(function () {
  const { fig, S, T, fr, box, bt, linee, barre, oriz, omo, C, curva } = LEZ;
  const r = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join(""), N = C.n, RO = C.c, BU = C.b, AR = "#DCE6F7", PO = "#F3B9A6", GI = "#E0A32E", GR = "#9AA4BD", LB = "#A9BDE0", LR = "#E9A48F", VE = "#2E7D5B", CV = "#CFE3D8", MA = "#B98A4A";
  const ln = (d, c, w, x) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x || ""}/>`;
  const pt = (d, f, w, x) => `<path d="${d}" fill="${f}" stroke="${N}" stroke-width="${w == null ? 2 : w}" stroke-linejoin="round"${x || ""}/>`;
  const ce = (x, y, q, f, w) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" stroke="${N}" stroke-width="${w == null ? 2 : w}"/>`;
  const mela = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">` + pt("M0 -12C-10 -22 -30 -16 -28 6C-26 26 -10 34 0 28C10 34 26 26 28 6C30 -16 10 -22 0 -12Z", RO) + ln("M0 -12C0 -22 4 -28 8 -30", N, 3) + pt("M6 -24C14 -36 26 -32 28 -30C24 -20 14 -18 6 -24Z", "#3E8455", 1.600) + `</g>`;
  const goccia = (x, y, k, f) => pt(`M${x} ${y - 20 * k}C${x + 16 * k} ${y - 2 * k} ${x + 14 * k} ${y + 16 * k} ${x} ${y + 16 * k}S${x - 16 * k} ${y - 2 * k} ${x} ${y - 20 * k}Z`, f || "#6FA3E0");
  /* piatto: metà verdura e frutta, un quarto cereali, un quarto proteine */
  const piatto = (x, y, q) => ce(x, y, q + 13, "#fff", 2.500) + `<path d="M${x} ${y - q}A${q} ${q} 0 0 0 ${x} ${y + q}Z" fill="#3E8455"/><path d="M${x} ${y - q}A${q} ${q} 0 0 1 ${x + q} ${y}H${x}Z" fill="${GI}"/><path d="M${x} ${y + q}A${q} ${q} 0 0 0 ${x + q} ${y}H${x}Z" fill="${RO}"/>` + ln(`M${x} ${y - q}V${y + q}M${x} ${y}H${x + q}`, "#fff", 4) + `<circle cx="${x}" cy="${y}" r="${q}" fill="none" stroke="${N}" stroke-width="2"/>`;

  fig("pa-cover", S(ln("M36 44V108M24 44V78Q24 92 36 92Q48 92 48 78V44M36 92V214", N, 5) + piatto(180, 128, 88) + r(5, i => ce(118 + (i % 3) * 20, 92 + Math.floor(i / 3) * 40 + (i % 2) * 14, 8, "#8CC08C", 1.500)) + ce(146, 168, 11, RO, 1.500) + r(6, i => ln(`M${200 + (i % 3) * 16} ${84 + Math.floor(i / 3) * 18}l8 6`, "#fff", 4)) + pt("M196 158C206 146 232 146 238 160C230 174 206 174 196 162L186 170V148Z", "#F6D9CF", 1.800) + `<circle cx="226" cy="157" r="2.400" fill="${N}"/>` + ln("M322 44C338 60 338 96 326 112V214", N, 5) + pt("M322 44C338 60 338 96 326 112H320V44Z", "#C9D3E8", 2.500), 360, 256));

  /* tre funzioni */
  const cf = (x, c, t, s, d) => `<rect x="${x}" y="4" width="114" height="196" rx="13" fill="${c}"/>` + d + T(x + 57, 122, t, { a: "m", s: 16, w: 900 }) + T(x + 57, 144, s, { a: "m", s: 14, w: 500, l: 17.500 });
  fig("pa-funzioni", S(cf(2, PO, "Energetica", "carboidrati,\ngrassi", pt("M58 22C76 42 88 58 80 78C74 94 44 94 38 78C32 62 44 56 48 44C54 52 58 40 58 22Z", RO) + pt("M59 58C68 68 70 78 62 84C52 86 48 78 52 70C54 66 58 64 59 58Z", GI, 1.500)) + cf(123, "#F6E3BC", "Plastica", "proteine,\nminerali", [[152, 76], [184, 76], [168, 58], [152, 40], [184, 40]].map(([a, b]) => `<rect x="${a}" y="${b}" width="30" height="16" rx="2" fill="${MA}" stroke="${N}" stroke-width="2"/>`).join("") + `<rect x="152" y="58" width="14" height="16" fill="${MA}" stroke="${N}" stroke-width="2"/><rect x="200" y="58" width="14" height="16" fill="${MA}" stroke="${N}" stroke-width="2"/>`) + cf(244, CV, "Regolatrice", "vitamine, sali,\nacqua, fibre", [[288, 62, 22], [322, 44, 15]].map(([x, y, q]) => r(8, i => { const a = i * Math.PI / 4; return `<rect x="${x - 4}" y="${y - q - 6}" width="8" height="10" fill="${VE}" transform="rotate(${i * 45} ${x} ${y})"/>`; }) + ce(x, y, q, VE, 1.500) + ce(x, y, q * .38, CV, 1.500)).join("")), 360, 204));

  fig("pa-grammo", barre({ d: [["carboidrati", 4, GI, "4"], ["proteine", 4, RO, "4"], ["grassi", 9, BU, "9"]], y: { b: 11, t: [0, 3, 6, 9], n: "kilocalorie in un grammo" }, lw: .56 }));

  /* intervalli LARN */
  const XL = v => 6 + v / 70 * 340, iv = (y, t, a, b, c, s) => T(6, y, t, { s: 15.500, w: 800 }) + `<rect x="6" y="${y + 9}" width="340" height="26" rx="5" fill="#E6DFCF"/><rect x="${XL(a)}" y="${y + 9}" width="${XL(b) - XL(a)}" height="26" rx="5" fill="${c}"/>` + T((XL(a) + XL(b)) / 2, y + 27, s, { a: "m", s: 14.500, w: 900, c: c === GI ? N : "#fff" });
  fig("pa-larn", S(iv(20, "Carboidrati", 45, 60, GI, "45-60%") + iv(78, "Grassi", 20, 35, BU, "20-35%") + iv(136, "Proteine", 12, 20, RO, "") + T(XL(20) + 8, 163, "12-20%", { s: 14.500, w: 900, c: RO }) + [0, 20, 40, 60].map(v => T(XL(v), 194, v + "%", { a: v ? "m" : "", s: 14, c: C.g })).join(""), 360, 202));

  /* glicemia */
  fig("pa-glicemia", linee({ x: { a: 0, b: 180, t: [0, 60, 120, 180], n: "minuti dopo aver mangiato" }, y: { a: 60, b: 172, t: [], n: "zucchero nel sangue (schema)" }, z: [[0, 180, "transparent"]], s: [{ d: [[0, 88], [20, 118], [38, 156], [60, 132], [90, 84], [120, 76], [150, 86], [180, 88]], c: RO, n: "bibita e merendina", p: [52, 158], a: "" }, { d: [[0, 88], [30, 102], [60, 116], [90, 112], [120, 102], [150, 94], [180, 89]], c: VE, n: "pane integrale,\nlegumi, frutta", p: [116, 122], a: "" }], ml: 14 }).replace("</svg>", ln("M14 244H348", N, 2) + "</svg>"));

  /* zucchero in lattina */
  const zol = (x, y, f) => pt(`M${x} ${y}h20v20h-20Z`, f || "#fff", 1.600) + pt(`M${x} ${y}l7 -7h20l-7 7Z`, f || "#fff", 1.600) + pt(`M${x + 20} ${y}l7 -7v20l-7 7Z`, f ? "#EFC9BC" : "#E8E8EE", 1.600);
  fig("pa-zucchero", S(pt("M18 40C18 30 26 26 34 24H82C90 26 98 30 98 40V150C98 160 90 164 82 166H34C26 164 18 160 18 150Z", RO, 2.500) + `<path d="M18 74C44 92 72 60 98 78V112C72 94 44 126 18 108Z" fill="#fff"/>` + `<rect x="34" y="18" width="48" height="7" rx="3" fill="#C9D3E8" stroke="${N}" stroke-width="2"/>` + T(58, 188, "una lattina", { a: "m", s: 15, w: 800 }) + T(58, 206, "330 mL", { a: "m", w: 500 }) + T(130, 22, "35 g di zucchero, 7 zollette", { s: 15, w: 800, c: RO }) + r(7, i => zol(132 + i * 31, 42, PO)) + T(130, 100, "limite OMS per un giorno", { s: 15, w: 800 }) + r(10, i => zol(132 + (i % 7) * 31, 120 + Math.floor(i / 7) * 36)) + T(132, 200, "circa 50 g, meglio 25", { s: 14.500, w: 600 }), 360, 214));

  /* fibra per porzione */
  fig("pa-fibra", oriz({ n: "grammi di fibra in una porzione, circa", d: [["lenticchie", 12, VE], ["carciofi", 10, VE], ["pasta integrale", 6, GI], ["mela con la buccia", 4, GI], ["pasta bianca", 2, GR], ["succo di frutta", .4, GR, "quasi 0"]], b: 14, ri: 44 }));

  /* piatto con etichette */
  fig("pa-piatto", S(piatto(180, 122, 84) + T(134, 118, "verdura\ne frutta", { a: "m", s: 16, w: 900, c: "#fff" }) + T(218, 94, "cereali", { a: "m", s: 14.500, w: 900 }) + T(217, 156, "proteine", { a: "m", s: 14.500, w: 900, c: "#fff" }) + goccia(318, 62, 1.300) + T(318, 104, "acqua", { a: "m", s: 14.500, w: 800 }) + pt("M302 140H334V150L342 162V204Q342 212 334 212H302Q294 212 294 204V162L302 150Z", "#B7C24A") + `<rect x="308" y="126" width="20" height="14" rx="3" fill="${N}"/>` + T(318, 232, "olio d'oliva", { a: "m", s: 14.500, w: 800 }) + T(38, 110, "metà", { a: "m", s: 15, w: 800, c: VE }) + T(38, 130, "piatto", { a: "m", s: 15, w: 800, c: VE }), 360, 240));

  /* piramide mediterranea */
  const PI = [["ogni tanto", "carni rosse, salumi, dolci", RO], ["2-3 volte a settimana", "pesce, uova, carni bianche", "#E58A5E"], ["spesso", "legumi, yogurt, frutta secca", GI], ["a ogni pasto", "verdura, frutta, cereali, olio", "#3E8455"], ["la base", "acqua, movimento, convivialità", BU]];
  fig("pa-piramide", S(PI.map(([a, b, c], i) => { const y0 = 4 + i * 46, w0 = 16 + i * 27, w1 = 16 + (i + 1) * 27; return pt(`M${92 - w0 * .6} ${y0}H${92 + w0 * .6}L${92 + w1 * .6} ${y0 + 44}H${92 - w1 * .6}Z`, c, 2) + T(196, y0 + 18, a, { s: 14.500, w: 900 }) + T(196, y0 + 36, b.replace(", ", ",\n").split("\n").length > 1 ? b : b, { s: 14, w: 500 }).replace(/font-size="14"/, 'font-size="12.500"') + ln(`M${92 + (w0 + w1) * .3 + 5} ${y0 + 22}H190`, GR, 1.500); }).join(""), 372, 238));

  fig("pa-predimed", barre({ d: [["meno grassi", 4.4, GR, "4,4"], ["mediterranea,\nolio d'oliva", 3.8, GI, "3,8"], ["mediterranea,\nfrutta secca", 3.4, VE, "3,4"]], y: { b: 5.4, t: [0, 1, 2, 3, 4, 5], n: "infarti, ictus, morti per il cuore (%)" }, lw: .56 }));

  /* studenti italiani */
  const pz = (y, t, v, c) => T(4, y, t, { s: 14.500, w: 700 }) + r(10, i => omo({ x: 14 + i * 26, y: y + 44, k: .29, t: -90, L: [84, 92, 0], R: [96, 88, 180], A: [110, 90], B: [70, 90], col: i < Math.round(v / 10) ? c : "#D3CBB8", lon: i < Math.round(v / 10) ? c : "#D3CBB8" }).toString()) + T(356, y + 34, String(v).replace(".", ",") + "%", { a: "e", s: 19, w: 900, c });
  fig("pa-studenti", S(pz(16, "fa colazione ogni giorno di scuola", 54.1, BU) + pz(80, "mangia frutta ogni giorno", 32.7, RO) + pz(144, "mangia verdura ogni giorno", 27.8, VE), 360, 194));

  /* acqua: colore */
  const CO = ["#FBF7DC", "#F8EFA9", "#F3E06B", "#E8C63A", "#CF9B22", "#A8701A"];
  fig("pa-acqua", S(T(4, 18, "Il colore della pipì ti dice se bevi abbastanza", { s: 14.500, w: 700 }) + CO.map((c, i) => `<rect x="${4 + i * 59}" y="34" width="55" height="84" rx="9" fill="${c}" stroke="${N}" stroke-width="1.800"/>`).join("") + ln("M6 134H176", VE, 5) + ln("M184 134H240", GI, 5) + ln("M248 134H352", RO, 5) + T(90, 158, "va bene", { a: "m", s: 15.500, w: 900, c: VE }) + T(212, 158, "bevi", { a: "m", s: 15.500, w: 900, c: GI }) + T(300, 158, "bevi subito", { a: "m", s: 15.500, w: 900, c: RO }), 360, 168));

  /* ultraprocessati: da dove vengono le calorie in più */
  fig("pa-hall", barre({ d: [["carboidrati", 280, GI, "+280"], ["grassi", 230, BU, "+230"], ["proteine", 2, RO, "uguali"]], y: { b: 340, t: [0, 100, 200, 300], n: "kcal in più al giorno, senza accorgersene" }, lw: .56 }));

  /* etichetta */
  const RI = [["Energia", "470 kcal"], ["Grassi", "18 g"], ["  di cui saturi", "8 g"], ["Carboidrati", "70 g"], ["  di cui zuccheri", "24 g"], ["Fibre", "3 g"], ["Proteine", "7 g"], ["Sale", "0,8 g"]];
  fig("pa-etichetta", S(`<rect x="4" y="4" width="212" height="246" rx="8" fill="#fff" stroke="${N}" stroke-width="2.500"/>` + T(14, 26, "Biscotti, per 100 g", { s: 15, w: 900 }) + RI.map(([a, b], i) => { const y = 52 + i * 25; return ln(`M14 ${y - 17}H206`, "#D5CCB6", 1) + T(a[0] === " " ? 26 : 14, y, a.trim(), { s: 14.500, w: a[0] === " " ? 500 : 700 }) + T(206, y, b, { a: "e", s: 14.500, w: 700 }); }).join("") + T(14, 246, "", {}) + [[22, "per quanto?", "4 biscotti sono 30 g", RO, 20], [102, "saturi", "meno è meglio", RO, 97], [152, "zuccheri", "controlla qui", RO, 147], [206, "fibre", "più è meglio", VE, 172]].map(([y, a, b, c, m]) => fr(250, y - 5, 222, m, { c, w: 2.500, p: 8 }) + T(254, y, a, { s: 14.500, w: 900, c }) + T(254, y + 17, b, { s: 14, w: 500 }).replace('font-size="14"', 'font-size="12.500"')).join(""), 372, 254));

  /* due date */
  const sc = (x, c, t, d, a, b) => `<rect x="${x}" y="4" width="172" height="104" rx="10" fill="${c}"/>` + T(x + 86, 34, t, { a: "m", s: 14.500, w: 900, c: "#fff", l: 19 }) + T(x + 86, 90, d, { a: "m", s: 18, w: 900, c: "#fff" }) + T(x + 86, 134, a, { a: "m", s: 15.500, w: 900, c }) + T(x + 86, 156, b, { a: "m", s: 14, w: 500 });
  fig("pa-date", S(sc(2, RO, "Da consumare\nentro il", "12 marzo", "sicurezza", "carne, latte fresco:\ndopo non si mangia") + sc(186, VE, "Da consumarsi\npreferibilmente entro", "marzo", "qualità", "pasta, riso, biscotti:\nspesso ancora buoni"), 360, 178));

  /* impronta */
  fig("pa-co2", oriz({ n: "kg di CO₂ per produrre 100 g di proteine", d: [["carne bovina", 50, RO, "50"], ["formaggio", 10.8, GI, "11"], ["maiale", 7.6, GI, "7,6"], ["pollo", 5.7, GI, "5,7"], ["uova", 4.2, GI, "4,2"], ["legumi", .8, VE, "0,8"]], b: 56, ri: 44 }));

  /* legumi e cereali */
  fig("pa-coppia", S(`<path d="M20 40H142V76C160 66 176 78 176 92S160 118 142 108V146H20Z" fill="${GI}" stroke="${N}" stroke-width="2.500" stroke-linejoin="round"/><path d="M340 40H178V76C196 66 212 78 212 92S196 118 178 108V146H340Z" transform="translate(-20 0) translate(20 0)" fill="#3E8455" stroke="${N}" stroke-width="2.500" stroke-linejoin="round"/>`.replace(/<path d="M340[^>]*>/, `<path d="M340 40H156V74C174 66 190 78 190 92S174 118 156 110V146H340Z" fill="#3E8455" stroke="${N}" stroke-width="2.500" stroke-linejoin="round"/>`) + T(76, 88, "cereali", { a: "m", s: 18, w: 900 }) + T(76, 108, "pasta, pane, riso", { a: "m", s: 14, w: 500 }) + T(266, 80, "legumi", { a: "m", s: 18, w: 900, c: "#fff" }) + T(266, 101, "fagioli, ceci,\nlenticchie", { a: "m", s: 14, w: 600, c: "#fff" }) + T(180, 22, "Ognuno ha ciò che manca all'altro", { a: "m", s: 15, w: 800 }) + T(180, 176, "insieme: proteine complete", { a: "m", s: 15.500, w: 900, c: RO }), 360, 188));
})();
