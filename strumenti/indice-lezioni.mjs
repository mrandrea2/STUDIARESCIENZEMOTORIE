/* Controlla tutte le lezioni (data/lezioni/*.js) e scrive l'indice leggero data/lezioni/indice.js:
   per ogni lezione n = numero di slide, m = minuti, f = file di disegni da caricare (data/figure/*.js).
   Da lanciare dopo ogni modifica a lezioni o disegni:  node strumenti/indice-lezioni.mjs */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { leggiFigure } from "./figure.mjs";
const R = join(dirname(fileURLToPath(import.meta.url)), "..");
const { w, apri, dove } = leggiFigure(R);
let err = 0, avv = 0; const E = (id, i, x) => { err++; console.log(`ERRORE  ${id} s${i + 1}: ${x}`); }, A = (id, i, x) => { avv++; if (process.argv.includes("-v")) console.log(`avviso  ${id} s${i + 1}: ${x}`); };
const TIPI = ["cover", "apri", "testo", "graf", "passi", "conf", "tab", "conto", "prova", "quiz", "caso", "miti", "chiudi", "fine", "fonti", undefined];
const par = x => String(x).split(/\s+/).filter(Boolean).length, IX = {};
for (const file of readdirSync(join(R, "data/lezioni")).filter(f => f.endsWith(".js") && f !== "indice.js").sort()) {
  const id = file.slice(0, -3); apri("data/lezioni/" + file); const D = w.LEZIONI[id];
  if (!D) { E(id, 0, "il file non definisce la lezione"); continue; }
  const f = new Set(); let words = 0;
  D.slides.forEach((s, i) => {
    if (D.v !== 2) { words += 40; const k = s.fig && s.fig.svg; if (k && dove[k]) f.add(dove[k]); return; }
    if (!TIPI.includes(s.t)) E(id, i, "tipo sconosciuto " + s.t);
    if (s.t !== "cover" && !s.h) E(id, i, "manca il titolo h");
    if (s.fig) { if (!(s.fig in dove)) E(id, i, "disegno inesistente: " + s.fig); else if (dove[s.fig]) f.add(dove[s.fig]); if (!s.cap && !["cover", "apri"].includes(s.t) && !s.alt) A(id, i, "disegno senza didascalia"); }
    if (s.t === "graf" && !s.fig) E(id, i, "grafico senza disegno");
    if (s.t === "quiz") { if (!(s.ok >= 0 && s.ok < s.o.length)) E(id, i, "risposta giusta non valida"); if (!s.pq) E(id, i, "manca la spiegazione pq"); const L = s.o.map(x => x.length), m = Math.max(...L.filter((_, k) => k !== s.ok)); if (L[s.ok] > m * 1.35) A(id, i, `la risposta giusta è la più lunga (${L[s.ok]} contro ${m})`); }
    if (s.t === "caso" && !s.a) E(id, i, "manca la soluzione"); if (s.t === "passi" && !(s.v && s.v.length > 1)) E(id, i, "passi senza elenco");
    if (s.t === "miti" && !s.v.every(v => v.length === 3 && typeof v[1] === "boolean")) E(id, i, "vero o falso scritto male");
    if (s.t === "tab" && !s.r.every(r => r.length === s.th.length)) E(id, i, "tabella con righe di lunghezza diversa");
    const T = w.LEZ.piatto({ ...s, sp: "" }).join(" "), n = par(T), q = par(s.sp || ""); words += n + q;
    if (!["cover", "apri", "quiz", "caso", "prova", "miti", "fine", "fonti", "chiudi"].includes(s.t) && !s.sp) A(id, i, "manca la spiegazione sp");
    if (n > (["tab", "miti", "caso", "fonti"].includes(s.t) ? 130 : 95)) A(id, i, `molto testo sulla slide (${n} parole)`);
    if (/PCTO| {2}|\s[,.;:]|undefined/.test(T + " " + (s.sp || ""))) E(id, i, "controlla il testo: " + (/(.{0,20})(PCTO| {2}|\s[,.;:]|undefined)(.{0,20})/.exec(T + " " + (s.sp || "")) || [""])[0]);
  });
  if (D.v === 2) { const n = D.slides.length, t = k => D.slides.filter(s => s.t === k).length; if (D.slides[0].t !== "cover" || D.slides[n - 1].t !== "fonti") E(id, 0, "deve cominciare con cover e finire con fonti"); if (!t("quiz")) A(id, 0, "nessuna domanda alla classe"); if (!t("fine")) A(id, 0, "manca la sintesi"); }
  IX[id] = { n: D.slides.length, m: Math.max(8, Math.round(words / 150)), ...(f.size ? { f: [...f] } : {}) };
}
writeFileSync(join(R, "data/lezioni/indice.js"), `/* generato da strumenti/indice-lezioni.mjs: non modificare a mano */\nwindow.LEZIONI_IDX = ${JSON.stringify(IX)};\n`);
const nuove = Object.keys(IX).filter(id => w.LEZIONI[id].v === 2).length;
console.log(`${Object.keys(IX).length} lezioni (${nuove} nuove), ${Object.values(IX).reduce((a, x) => a + x.n, 0)} slide, ${err} errori, ${avv} avvisi${avv && !process.argv.includes("-v") ? " (con -v li vedi)" : ""}`);
process.exit(err ? 1 : 0);
