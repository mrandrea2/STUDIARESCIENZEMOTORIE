/* Legge data/manuali/*.md, controlla che siano completi e riscrive data/manuali.js
   (q domanda guida, c capitoli, w parole, v versione dei capitoli, f file di disegni da caricare).
   Uso: node strumenti/indice-manuali.mjs   (-v per vedere anche gli avvisi) */
import fs from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { leggiFigure } from "./figure.mjs";
const R = join(dirname(fileURLToPath(import.meta.url)), ".."), dir = join(R, "data/manuali"), { dove } = leggiFigure(R), out = {}, err = [], avv = [];
const files = fs.readdirSync(dir).filter(f => f.endsWith(".md")), ids = files.map(f => f.slice(0, -3));
for (const f of files) {
  const id = f.slice(0, -3), s = fs.readFileSync(join(dir, f), "utf8"), fig = new Set();
  const one = k => (s.match(new RegExp("^" + k + ": (.+)$", "m")) || [])[1];
  for (const k of ["domanda", "risposta", "perche"]) if (!one(k)) err.push(`${id}: manca «${k}»`);
  const caps = [...s.matchAll(/^# (.+)$/gm)].map(m => m[1]), stops = [...s.matchAll(/^\? .+\|\| .+$/gm)].length, v = Number(one("versione") || 1);
  if (caps.length !== stops) err.push(`${id}: ${caps.length} capitoli ma ${stops} domande di controllo`);
  for (const k of ["errori", "collega", "voce", "fonti"].concat(v > 1 ? ["breve", "parole"] : [])) if (!s.includes("\n## " + k + "\n")) err.push(`${id}: manca la parte «${k}»`);
  for (const m of s.matchAll(/^\[fig (\S+)\]/gm)) { if (!(m[1] in dove)) err.push(`${id}: disegno «${m[1]}» inesistente`); else if (dove[m[1]]) fig.add(dove[m[1]]); }
  for (const l of ((s.split("\n## collega\n")[1] || "").split("\n## ")[0] + "\n" + (one("prima") || "").split(", ").join(":\n") + ":").split("\n")) { const k = l.split(":")[0].trim(); if (k && !ids.includes(k)) err.push(`${id}: collegamento a «${k}» inesistente`); }
  s.split("\n").forEach((l, i) => {
    if (/^\[/.test(l) && !/^\[fig \S+\]|^\[tab\]|^\[caso\] .+? \| .+? \|\| .+|^\[(esempio|sport|attenzione|formula|appr|palestra|storia)\] .+? \| .+/.test(l)) err.push(`${id} riga ${i + 1}: riquadro scritto male: ${l.slice(0, 60)}`);
    if (/PCTO|\S {2}\S/.test(l)) err.push(`${id} riga ${i + 1}: controlla il testo: ${l.slice(0, 60)}`);
    if ((l.match(/\*\*/g) || []).length % 2) err.push(`${id} riga ${i + 1}: grassetto non chiuso`);
  });
  for (const t of s.matchAll(/^\[tab\].*\n((?:\|.*\n?)+)/gm)) { const n = t[1].trim().split("\n").map(r => r.replace(/^\|\s*|\s*\|$/g, "").split("|").length); if (n.length < 2 || n.some(x => x !== n[0])) err.push(`${id}: tabella con righe di lunghezza diversa (${n})`); }
  const voce = (s.split("\n## parole\n")[1] || "").split("\n## ")[0].split("\n").filter(Boolean); voce.forEach(l => { if (l.split(" = ").length !== 2) err.push(`${id}: parola senza definizione: ${l.slice(0, 50)}`); });
  if (v > 1) { const w = s.split(/\s+/).length; if (w < 2000) avv.push(`${id}: solo ${w} parole`); if (caps.length < 6) avv.push(`${id}: solo ${caps.length} capitoli`); const nf = [...s.matchAll(/^\[fig /gm)].length; if (nf < 4) avv.push(`${id}: solo ${nf} disegni`); }
  out[id] = { q: one("domanda"), c: caps, w: s.split(/\s+/).length, ...(v > 1 ? { v } : {}), ...(fig.size ? { f: [...fig] } : {}) };
}
if (err.length) { console.error(err.join("\n")); process.exit(1); }
fs.writeFileSync(join(R, "data/manuali.js"), "/* File generato da strumenti/indice-manuali.mjs: non modificare a mano. I testi sono in data/manuali/ */\nwindow.MANUALI = " + JSON.stringify(out, null, 1).replace(/": \{\n\s+"q"/g, '":{"q"') + ";\n");
console.log(files.length + " manuali (" + Object.values(out).filter(x => x.v).length + " nuovi), " + Object.values(out).reduce((a, x) => a + x.w, 0) + " parole" + (avv.length ? `, ${avv.length} avvisi` + (process.argv.includes("-v") ? ":\n" + avv.join("\n") : "") : ""));
