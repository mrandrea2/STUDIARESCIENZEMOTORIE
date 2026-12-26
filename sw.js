/* Service worker: rende il sito installabile, veloce e consultabile anche senza rete.
   I file hanno un'impronta nell'indirizzo (?v=…, la mette strumenti/versioni.mjs): se il file non cambia si usa subito la copia salvata,
   se cambia l'indirizzo è nuovo e si scarica. La pagina index.html invece si chiede sempre alla rete, così le novità arrivano subito.
   VERSIONE la aggiorna strumenti/versioni.mjs. */
const VERSIONE = "ssm-bbd03896";
const EXTRA = ["./", "index.html", "manifest.webmanifest", "assets/favicon.svg", "assets/icon-192.png", "assets/icon-512.png", "assets/icon-maskable-512.png", "assets/icon-180.png", "assets/logo-galilei.jpg", "acrosport.html", "assets/fonts/fonts.css", "assets/fonts/archivo-latin-wdth-normal.woff2", "assets/fonts/archivo-latin-ext-wdth-normal.woff2", "assets/fonts/oswald-latin-wght-normal.woff2", "assets/fonts/source-serif-4-latin-opsz-italic.woff2", "assets/fonts/atkinson-hyperlegible-latin-400-normal.woff2", "assets/fonts/atkinson-hyperlegible-latin-700-normal.woff2", "assets/fonts/inter-latin-wght-normal.woff2", "assets/fonts/source-serif-4-latin-opsz-normal.woff2"];
const FERMO = /\?v=[0-9a-f]{8}$/; /* indirizzo con l'impronta */

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const cache = await caches.open(VERSIONE), prima = (await caches.keys()).filter(k => k !== VERSIONE);
    let files = EXTRA.slice();
    try {
      const html = await (await fetch("index.html", { cache: "no-cache" })).text();
      const subito = [...html.matchAll(/(?:src|href)="([^"#:]+\.(?:js|css|jpg|png|svg|webmanifest)(?:\?v=[0-9a-f]+)?)"/g)].map(m => m[1]);
      const m = /window\.VERSIONI=(\{.*?\})</.exec(html), dopo = m ? Object.entries(JSON.parse(m[1])).map(([f, v]) => `${f}?v=${v}`) : []; /* schede degli sport e testi dei manuali */
      files = Array.from(new Set(files.concat(subito, dopo)));
    } catch (err) { /* offline al primo avvio: si salva quello che si può */ }
    /* i file con la stessa impronta si copiano dalla versione precedente, senza riscaricarli */
    const uno = async f => { if (FERMO.test(f)) for (const k of prima) { const c = await (await caches.open(k)).match(f); if (c) return cache.put(f, c); } return cache.add(new Request(f, { cache: "no-cache" })); };
    await Promise.all(files.map(f => uno(f).catch(() => null)));
    self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== VERSIONE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

const visti = new Set(); /* file già ricontrollati da quando il service worker è acceso */
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin !== location.origin) return; /* video, PDF, modelli 3D: solo online */
  if (req.headers.has("range") || /\.(mp4|pdf)$/.test(url.pathname)) return; /* film e manuali da stampare: li scarica il browser */

  e.respondWith((async () => {
    const cache = await caches.open(VERSIONE);
    if (FERMO.test(url.href)) { /* copia salvata subito; in secondo piano si controlla una volta che sia ancora buona */
      const hit = await cache.match(req);
      if (hit) { if (!visti.has(url.href)) { visti.add(url.href); e.waitUntil(new Promise(r => setTimeout(r, 4000)).then(() => fetch(req, { cache: "no-cache" })).then(r => r.ok ? cache.put(req, r) : null).catch(() => visti.delete(url.href))); } return hit; }
    }
    const key = req.mode === "navigate" ? "index.html" : req;
    const net = fetch(req, { cache: "no-cache" }).then(r => { if (r.ok) cache.put(key, r.clone()); return r; }).catch(() => null);
    const slow = new Promise(res => setTimeout(() => res("lenta"), 3500));
    const first = await Promise.race([net, slow]);
    if (first && first !== "lenta") return first;
    const hit = await cache.match(key, { ignoreSearch: true });
    if (hit) { e.waitUntil(net); return hit; }
    const r = await net;
    return r || (req.mode === "navigate" ? cache.match("index.html") : Response.error());
  })());
});
