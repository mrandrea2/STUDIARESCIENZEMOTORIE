/* Disegni originali: i test motori */
(function () {
  const { fig, S, T, fr, box, bt, linee, barre, oriz, omo, C, curva } = LEZ;
  const r = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join(""), N = C.n, RO = C.c, BU = C.b, AR = "#DCE6F7", PO = "#F3B9A6", GI = "#E0A32E", GR = "#9AA4BD", LB = "#A9BDE0", LR = "#E9A48F", VE = "#2E7D5B";
  const ln = (d, c, w, x) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x || ""}/>`;
  const vo = { t: -58, c: -54, L: [12, 60, -20], R: [22, 74, -10], A: [-30, -20], B: [-46, -34] };
  const metro = (x, y, w, n, f, passo) => `<rect x="${x}" y="${y}" width="${w}" height="24" fill="${GI}" stroke="${N}" stroke-width="2"/>` + r(n + 1, i => `<path d="M${(x + w * i / n).toFixed(1)} ${y}v${i % (passo || 5) ? 7 : 13}" stroke="${N}" stroke-width="1.500"/>`) + (f || []).map(([p, t]) => T(x + w * p / n, y + 41, t, { a: "m", s: 14, w: 700 })).join("");

  fig("tm-cover", S(`<circle cx="276" cy="64" r="46" fill="#fff" stroke="${N}" stroke-width="5"/><rect x="267" y="4" width="18" height="13" rx="3" fill="${N}"/>` + r(12, i => { const a = i * Math.PI / 6; return `<path d="M${(276 + 36 * Math.sin(a)).toFixed(1)} ${(64 - 36 * Math.cos(a)).toFixed(1)}L${(276 + 41 * Math.sin(a)).toFixed(1)} ${(64 - 41 * Math.cos(a)).toFixed(1)}" stroke="${N}" stroke-width="2.500"/>`; }) + ln("M276 64L296 44", RO, 4) + `<circle cx="276" cy="64" r="4" fill="${N}"/>` + ln("M52 214C90 132 190 118 262 210", GR, 3, ' stroke-dasharray="3 8"') + omo({ x: 128, y: 196, k: 1.250, ...vo, col: RO, lon: LR }) + metro(14, 218, 332, 30, [], 5), 360, 250));

  /* stesso salto, dieci volte */
  const SA = [198, 203, 200, 196, 201, 204, 199, 202, 197, 200];
  fig("tm-ripetute", linee({ x: { a: .4, b: 10.6, t: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], n: "tentativi dello stesso ragazzo" }, y: { a: 190, b: 211, t: [190, 195, 200, 205, 210], n: "salto in lungo da fermo (cm)" }, z: [[.4, 10.6, "transparent"]], s: [{ d: SA.map((v, i) => [i + 1, v]), c: BU, pt: 1, dr: 1, w: 1.500 }, { d: [[.4, 200], [10.6, 200]], c: RO, dr: 1, tr: 1, w: 2.500 }], m: [] }).replace("</svg>", T(346, 118, "media: 200", { a: "e", s: 14, w: 800, c: RO }).replace('y="118"', 'y="42"') + "</svg>"));

  /* bersagli */
  const ber = (x, P, c, t, s) => [46, 31, 16].map((q, i) => `<circle cx="${x}" cy="54" r="${q}" fill="${["#fff", AR, PO][i]}" stroke="${N}" stroke-width="1.800"/>`).join("") + P.map(([a, b]) => `<circle cx="${x + a}" cy="${54 + b}" r="4.800" fill="${c}" stroke="#fff" stroke-width="1.300"/>`).join("") + T(x, 124, t, { a: "m", s: 15, w: 900, l: 18 }) + T(x, 164, s, { a: "m", s: 14, w: 500 });
  fig("tm-bersagli", S(ber(58, [[28, -22], [34, -17], [27, -13], [35, -25], [22, -19], [31, -28]], RO, "affidabile,\nnon valido", "sempre uguale,\nma sbagliato") + ber(180, [[-34, 12], [20, 30], [36, -10], [-14, -34], [5, 8], [-26, -14]], GR, "non\naffidabile", "ogni volta\nun numero diverso") + ber(302, [[-5, 5], [7, -4], [1, 9], [-8, -6], [9, 5], [2, -1]], VE, "valido e\naffidabile", "sul bersaglio,\nogni volta"), 360, 188));

  /* cronometro a mano */
  const X0 = t => 20 + t * 60;
  fig("tm-crono", S(T(4, 18, "La stessa corsa di 30 metri", { s: 15.500, w: 800 }) + T(4, 48, "fotocellule", { w: 700 }) + `<rect x="20" y="54" width="300" height="26" rx="5" fill="${BU}"/>` + T(170, 72, "5,0 secondi", { a: "m", s: 15.500, w: 800, c: "#fff" }) + T(4, 108, "cronometro a mano", { w: 700 }) + `<rect x="20" y="114" width="300" height="26" rx="5" fill="none" stroke="${GR}" stroke-width="2" stroke-dasharray="4 4"/><rect x="34" y="114" width="284" height="26" rx="5" fill="${RO}"/>` + T(176, 132, "4,8 secondi", { a: "m", s: 15.500, w: 800, c: "#fff" }) + ln("M27 144V164", N, 2) + T(4, 182, "parti in ritardo: aspetti\ndi vederlo muovere", { w: 600 }) + ln("M319 144V164", N, 2) + T(356, 182, "ti fermi puntuale:\nlo vedi arrivare", { a: "e", w: 600 }), 360, 206));

  /* ordine dei test */
  const st = (x, t, s, c, h) => `<rect x="${x}" y="${150 - h}" width="80" height="${h}" rx="7" fill="${c}"/>` + T(x + 40, 172, t, { a: "m", s: 14.500, w: 900 }) + T(x + 40, 190, s, { a: "m", s: 14, w: 500, l: 16 });
  fig("tm-ordine", S(ln("M4 151H356", N, 2.500) + T(4, 16, "quanta fatica lascia", { w: 700 }) + st(4, "1", "equilibrio,\nmobilità", C.a, 20) + st(96, "2", "salti,\nvelocità", GI, 44) + st(188, "3", "forza,\naddominali", "#E58A5E", 76) + st(280, "4", "resistenza", RO, 124) + fr(24, 100, 238, 34, { c: GR, w: 3, p: 11 }), 360, 214));

  /* salto in lungo da fermo: dove si misura */
  const pi = (x, y, c) => `<path d="M${x} ${y}c0-9 6-11 14-11s18 2 24 5 6 9 0 11-16-1-22 1-16 4-16-6z" fill="${c}"/>`;
  fig("tm-lungo", S(omo({ x: 116, y: 128, k: 1.100, ...vo, col: RO, lon: LR }) + ln("M36 160C80 92 190 84 262 150", GR, 2.500, ' stroke-dasharray="3 8"') + ln("M4 170H356", N, 2.500) + ln("M34 158V196", N, 5) + pi(262, 166, BU) + pi(286, 160, LB) + ln("M36 188H260", VE, 4) + ln("M36 181V195M260 181V195", VE, 4) + T(148, 210, "giusto: fino al tallone più indietro", { a: "m", s: 14.500, w: 800, c: VE }) + ln("M36 226H322", RO, 2.500, ' stroke-dasharray="6 6"') + ln("M322 220V232", RO, 2.500) + T(180, 246, "sbagliato: fino alle punte", { a: "m", s: 14.500, w: 700, c: RO }) + T(4, 152, "linea", { w: 700 }), 360, 252));

  /* tempo di volo */
  const H = t => 9.81 * t * t / 8 * 100;
  fig("tm-volo", linee({ x: { a: .28, b: .74, t: [.3, .4, .5, .6, .7], n: "tempo in aria (secondi)" }, y: { a: 0, b: 70, t: [0, 20, 40, 60], n: "altezza del salto (cm)" }, s: [{ d: Array.from({ length: 24 }, (_, i) => [.28 + i * .02, H(.28 + i * .02)]), c: RO }], m: [[.4, H(.4), "0,40 s = 20 cm", 10, 12, ""], [.5, H(.5), "0,50 s = 31 cm", 10, 12, ""], [.6, H(.6), "0,60 s = 44 cm", -10, -8, "e"], [.7, H(.7), "0,70 s = 60 cm", -10, -8, "e"]] }));

  /* il trucco dell'atterraggio */
  const col = (x, t, h, p, c, l, s) => ln(`M${x - 66} 168H${x + 66}`, N, 3) + omo({ x, y: 167, k: .92, ...p, col: c, lon: l }) + T(x, 192, t, { a: "m", s: 15.500, w: 900, c }) + T(x, 212, h, { a: "m", s: 14.500, w: 600 });
  fig("tm-trucco", S(col(88, "gambe tese", "31 cm: è il salto vero", { t: -90, L: [88, 90, 40], R: [92, 90, 40], A: [100, 80], B: [80, 100] }, VE, "#8FBFA8") + col(272, "gambe raccolte", "38 cm: tempo rubato", { t: -72, c: -84, L: [16, 122, 0], R: [24, 126, 0], A: [40, -10], B: [60, 10] }, RO, LR) + T(180, 14, "Lo stesso salto, due atterraggi", { a: "m", s: 15.500, w: 800 }) + T(88, 38, "0,50 s in aria", { a: "m", w: 600 }) + T(272, 38, "0,56 s in aria", { a: "m", w: 600 }), 360, 220));

  /* beep test */
  const gr = (i) => { const x = 40 + i * 30.8, v = 8.5 + i * .5, h = (v - 7) * 26; return `<rect x="${x}" y="${204 - h}" width="28" height="${h}" rx="3" fill="${i < 3 ? C.a : i < 7 ? GI : RO}"/>` + T(x + 14, 204 - h - 6, String(v).replace(".", ","), { a: "m", s: 13, w: 700 }) + T(x + 14, 221, i + 1 + "", { a: "m", s: 14, c: C.g }); };
  fig("tm-beep", S(T(4, 16, "velocità (km/h)", { w: 700 }) + r(10, gr) + ln("M36 204H352", N, 2.500) + T(194, 242, "minuti", { a: "m", w: 700 }) + [[4, "5 minuti", "790 m"], [7, "8 minuti", "1370 m"], [9, "10 minuti", "1790 m"]].map(([i, a, b], k) => T([62, 180, 298][k], 264, a, { a: "m", w: 600 }) + T([62, 180, 298][k], 283, b, { a: "m", s: 16.500, w: 900 })).join(""), 360, 290));

  /* validità: quanto un test da campo indovina */
  const vb = (y, t, v, c, s) => T(4, y, t, { s: 14, w: 700 }) + `<rect x="4" y="${y + 7}" width="300" height="17" rx="4" fill="#DDD6C4"/><rect x="4" y="${y + 7}" width="${300 * v}" height="17" rx="4" fill="${c}"/>` + T(312, y + 21, s, { s: 15.500, w: 900 });
  fig("tm-validita", S(T(4, 16, "0 = non c'entra niente, 1 = indovina sempre", { w: 600, c: C.g }) + vb(44, "Beep test e VO₂max, adulti", .94, VE, "0,94") + vb(92, "Beep test e VO₂max, ragazzi", .78, GI, "0,78") + vb(140, "Sit and reach e muscoli dietro la coscia", .67, GI, "0,67") + vb(188, "Sit and reach e schiena", .35, RO, "0,35"), 360, 218));

  /* cambiamento vero o errore */
  const Y = v => 214 - (v - 190) * 8, ban = (v, x, t, s, c) => `<rect x="${x - 34}" y="${Y(v + 2.1)}" width="68" height="${4.2 * 8}" rx="6" fill="${c}" opacity=".28"/>` + ln(`M${x - 34} ${Y(v)}H${x + 34}`, c, 4) + T(x, v === 200 ? Y(v - 2.1) + 18 : Y(v + 2.1) - 8, v + " cm", { a: "m", s: 16, w: 900 }) + T(x, 236, t, { a: "m", s: 14.500, w: 800 }) + T(x, 254, s, { a: "m", s: 14, w: 600, c });
  fig("tm-mdc", S(r(6, i => `<path d="M40 ${Y(190 + i * 4)}H354" stroke="#D5CCB6"/>` + T(34, Y(190 + i * 4) + 5, 190 + i * 4 + "", { a: "e", s: 13, c: C.g })) + `<rect x="40" y="${Y(204.2)}" width="314" height="${Y(200) - Y(204.2)}" fill="${GR}" opacity=".16"/>` + ban(200, 86, "settembre", "partenza", N) + ban(203, 194, "gennaio", "forse", GI) + ban(209, 304, "maggio", "sì, migliorato", VE) + ln(`M40 ${Y(204.2)}H354`, RO, 2, ' stroke-dasharray="5 5"') + T(44, Y(204.2) - 6, "", {}), 360, 262));

  /* percentili */
  const G = z => Math.exp(-z * z / 2), PX = z => 180 + z * 58, PY = z => 176 - G(z) * 140, ar = (a, b, c) => { let d = `M${PX(a)} 176`; for (let i = 0; i <= 20; i++) { const z = a + (b - a) * i / 20; d += `L${PX(z).toFixed(1)} ${PY(z).toFixed(1)}`; } return `<path d="${d}L${PX(b)} 176Z" fill="${c}"/>`; };
  fig("tm-percentili", S(ar(-3, -1.282, PO) + ar(-1.282, -.674, "#F6E3BC") + ar(-.674, .674, C.a) + ar(.674, 1.282, "#CFE3D8") + ar(1.282, 3, "#8FBFA8") + ln("M6 177H354", N, 2.500) + [[-1.282, "10°"], [-.674, "25°"], [0, "50°"], [.674, "75°"], [1.282, "90°"]].map(([z, t]) => ln(`M${PX(z)} 177V${PY(z)}`, N, z ? 1.500 : 3) + T(PX(z), 196, t, { a: "m", s: 15, w: 800 })).join("") + T(180, 222, "il 50° percentile è il centro del gruppo,\nnon un 5 in pagella", { a: "m", s: 14.500, w: 600 }) + T(180, 18, "tanti studenti qui", { a: "m", w: 600 }) + T(6, 146, "pochi", { w: 600 }) + T(354, 146, "pochi", { a: "e", w: 600 }), 360, 246));

  /* fasce degli studenti italiani */
  const FA = [[100, 145, 180, 214], [132, 181, 218, 254]], CF = [PO, "#F6E3BC", C.a, "#CFE3D8", "#8FBFA8"], K = v => 6 + (v - 60) / 230 * 348;
  const fas = (y, t, q) => T(6, y - 10, t, { s: 15.500, w: 900 }) + [60, ...q].map((v, i) => { const b = q[i] || 290; return `<rect x="${K(v)}" y="${y}" width="${K(b) - K(v) - 1.500}" height="42" rx="3" fill="${CF[i]}"/>` + T((K(v) + K(b)) / 2, y + 27, ["scarsa", "debole", "media", "buona", "ottima"][i], { a: "m", s: 14, w: 700 }); }).join("") + q.map(v => T(K(v), y + 60, v + "", { a: "m", s: 14, w: 700 })).join("");
  fig("tm-fasce", S(fas(28, "Ragazze", FA[0]) + fas(126, "Ragazzi", FA[1]) + T(6, 212, "centimetri", { w: 600, c: C.g }), 360, 218));

  /* due profili */
  const AS = ["resistenza", "forza", "salto", "velocità", "mobilità"], pt = (i, v, q) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [180 + Math.cos(a) * v * q, 132 + Math.sin(a) * v * q]; };
  const po = (V, c) => `<path d="M${V.map((v, i) => pt(i, v, 18.5).map(z => z.toFixed(1)).join(" ")).join("L")}Z" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="3.500" stroke-linejoin="round"/>`;
  fig("tm-profilo", S([1, 2, 3, 4, 5].map(k => `<path d="M${AS.map((_, i) => pt(i, k, 18.5).map(z => z.toFixed(1)).join(" ")).join("L")}Z" fill="${k === 5 ? "#fff" : "none"}" stroke="#C9C0AA" stroke-width="1.200"/>`).reverse().join("") + AS.map((t, i) => { const [x, y] = pt(i, 5, 18.5); return ln(`M180 132L${x.toFixed(1)} ${y.toFixed(1)}`, "#C9C0AA", 1.200) + T(x + [0, 8, 6, -6, -8][i], y + [-10, 4, 20, 20, 4][i], t, { a: ["m", "", "m", "m", "e"][i], s: 14.500, w: 800 }); }).join("") + po([2, 4, 5, 4, 2], RO) + po([5, 2, 2, 3, 4], BU) + `<rect x="6" y="232" width="14" height="14" rx="3" fill="${RO}"/>` + T(26, 244, "Marta", { s: 15, w: 800 }) + `<rect x="92" y="232" width="14" height="14" rx="3" fill="${BU}"/>` + T(112, 244, "Lucia", { s: 15, w: 800 }) + T(354, 244, "1 = scarsa, 5 = ottima", { a: "e", w: 500 }), 360, 252));
})();
