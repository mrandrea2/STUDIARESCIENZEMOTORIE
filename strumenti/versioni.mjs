/* Mette a ogni file un'impronta del contenuto (?v=…) così il telefono lo riusa finché non cambia.
   Da lanciare dopo ogni modifica e prima del commit:  node strumenti/versioni.mjs
   Aggiorna: index.html (stile, script e l'elenco VERSIONI dei file caricati quando servono) e VERSIONE in sw.js.
   Se lo dimentichi il sito funziona lo stesso: chi è già passato vede la novità alla visita successiva. */
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const R = join(dirname(fileURLToPath(import.meta.url)), ".."), imp = f => createHash("sha1").update(readFileSync(join(R, f))).digest("hex").slice(0, 8);
let h = readFileSync(join(R, "index.html"), "utf8"); const visti = {};
h = h.replace(/((?:src|href)=")((?:assets|data)\/[^"?]+\.(?:js|css))(?:\?v=[0-9a-f]+)?"/g, (_, a, f) => { if (!existsSync(join(R, f))) throw new Error("manca " + f); visti[f] = imp(f); return `${a}${f}?v=${visti[f]}"`; });
/* file che app.js carica solo quando servono */
const lista = d => readdirSync(join(R, d)).map(f => d + "/" + f), dopo = [...["sport", "gesti", "tattica", "segnali", "lavagna", "torneo", "illustrazioni", "lezioni"].map(f => `assets/${f}.js`), ...lista("data/sport").filter(f => f.endsWith(".js")), ...lista("data/manuali").filter(f => f.endsWith(".md")), ...lista("data/lezioni"), ...lista("data/figure")].filter(f => !visti[f]);
const V = Object.fromEntries(dopo.sort().map(f => [f, imp(f)]));
const riga = `<script>window.VERSIONI=${JSON.stringify(V)}</script>`;
h = /<script>window\.VERSIONI=.*?<\/script>/.test(h) ? h.replace(/<script>window\.VERSIONI=.*?<\/script>/, riga) : h.replace(/(\s*)<script src="data\/topics\.js/, `$1${riga}$1<script src="data/topics.js`);
writeFileSync(join(R, "index.html"), h);
const tutto = createHash("sha1").update(h).update(["assets/fonts/fonts.css", "acrosport.html", "manifest.webmanifest"].map(imp).join()).digest("hex").slice(0, 8);
let s = readFileSync(join(R, "sw.js"), "utf8"); s = s.replace(/const VERSIONE = "[^"]*"/, `const VERSIONE = "ssm-${tutto}"`); writeFileSync(join(R, "sw.js"), s);
console.log(`${Object.keys(visti).length} file subito, ${dopo.length} quando servono, versione ssm-${tutto}`);
