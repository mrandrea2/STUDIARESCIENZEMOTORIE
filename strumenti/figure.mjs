/* Apre fuori dal browser il motore delle lezioni e tutti i disegni. dove[chiave] = file in data/figure ("" se il disegno sta in assets/illustrazioni.js). */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";
export function leggiFigure(R) {
  const w = { LEZIONI: {} }; w.window = w; w.console = console; vm.createContext(w);
  const apri = f => vm.runInContext(readFileSync(join(R, f), "utf8"), w, { filename: f });
  apri("assets/illustrazioni.js"); apri("assets/lezioni.js");
  const dove = {}; Object.keys(w.ILL).forEach(k => { dove[k] = ""; });
  const dir = join(R, "data/figure");
  if (existsSync(dir)) readdirSync(dir).filter(f => f.endsWith(".js")).forEach(f => { const prima = new Set(Object.keys(w.ILL)), vecchi = { ...w.ILL }; apri("data/figure/" + f); Object.keys(w.ILL).forEach(k => { if (!prima.has(k)) dove[k] = f.slice(0, -3); else if (w.ILL[k] !== vecchi[k]) throw new Error(`disegno doppio: ${k} in ${f}`); }); });
  return { w, apri, dove };
}
