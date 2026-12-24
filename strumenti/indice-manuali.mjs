/* Legge data/manuali/*.md, controlla che siano completi e riscrive data/manuali.js (domanda guida, capitoli, parole).
   Uso: node strumenti/indice-manuali.mjs */
import fs from "node:fs";
const dir = new URL("../data/manuali/", import.meta.url), out = {}, err = [];
const ill = fs.readFileSync(new URL("../assets/illustrazioni.js", import.meta.url), "utf8");
const files = fs.readdirSync(dir).filter(f => f.endsWith(".md")), ids = files.map(f => f.slice(0, -3));
for (const f of files) {
  const id = f.slice(0, -3), s = fs.readFileSync(new URL(f, dir), "utf8");
  const one = k => (s.match(new RegExp("^" + k + ": (.+)$", "m")) || [])[1];
  for (const k of ["domanda", "risposta", "perche"]) if (!one(k)) err.push(`${id}: manca «${k}»`);
  const caps = [...s.matchAll(/^# (.+)$/gm)].map(m => m[1]), stops = [...s.matchAll(/^\? .+\|\| .+$/gm)].length;
  if (caps.length !== stops) err.push(`${id}: ${caps.length} capitoli ma ${stops} domande di controllo`);
  for (const k of ["errori", "collega", "voce", "fonti"]) if (!s.includes("\n## " + k + "\n")) err.push(`${id}: manca la parte «${k}»`);
  for (const m of s.matchAll(/^\[fig (\S+)\]/gm)) if (!new RegExp("\\b" + m[1] + ": S\\(").test(ill)) err.push(`${id}: figura «${m[1]}» inesistente`);
  for (const l of ((s.split("\n## collega\n")[1] || "").split("\n## ")[0] + "\n" + (one("prima") || "").split(", ").join(":\n") + ":").split("\n")) { const k = l.split(":")[0].trim(); if (k && !ids.includes(k)) err.push(`${id}: collegamento a «${k}» inesistente`); }
  out[id] = { q: one("domanda"), c: caps, w: s.split(/\s+/).length };
}
if (err.length) { console.error(err.join("\n")); process.exit(1); }
fs.writeFileSync(new URL("../data/manuali.js", import.meta.url), "/* File generato da strumenti/indice-manuali.mjs: non modificare a mano. I testi sono in data/manuali/ */\nwindow.MANUALI = " + JSON.stringify(out, null, 1).replace(/": \{\n\s+"q"/g, '":{"q"') + ";\n");
console.log(files.length + " manuali, " + Object.values(out).reduce((a, x) => a + x.w, 0) + " parole");
