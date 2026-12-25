const { createCanvas, GlobalFonts } = require("@napi-rs/canvas");
["AxBlack", "AxBold", "AxSemi", "AxMed", "AxNarrow"].forEach(f => GlobalFonts.registerFromPath(__dirname + "/" + f + ".ttf", f));
const { runner, corpo, knee, hipH, STRIDE, mod1, TAU } = require("./run"), St = require("./styles"), { sedia60, sediaCorsa } = require("./attrezzi");
const W = 1920, H = 1080, FPS = 30, END = 81.5;
const P = { x: 790, y: 120, w: 1070, h: 820 }, RX = 1330, GY = 840, RH = 600;
const g = v => `rgb(${v},${v},${v})`, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
const io = x => { x = cl(x); return x * x * (3 - 2 * x); }, out = x => 1 - Math.pow(1 - cl(x), 3), inn = x => Math.pow(cl(x), 3), seg = (t, a, b) => cl((t - a) / (b - a));
const rnd = s => { let x = Math.imul(s ^ 0x9E3779B9, 0x85EBCA6B); x ^= x >>> 13; x = Math.imul(x, 0xC2B2AE35); x ^= x >>> 16; return (x >>> 0) / 4294967296; };
const pre = (w, h, f) => { const cv = createCanvas(w, h), c = cv.getContext("2d"); f(c, w, h); return cv; };
const C5 = ["#CF420C", "#D01C66", "#7F2BD6", "#1F62E0", "#0A8073"], NOTTE = "#0C1130";

/* ---------- tempo e fase: un passo ogni terzo di secondo, a tempo con la musica ---------- */
const at = t => t * 1.5;
const DIST = t => at(t) * STRIDE * RH; // strada percorsa in pixel

/* ---------- testo ---------- */
function righe(c, L, x, y, px, lh, font, col, t0, t1, t) {
  const a = io(seg(t, t0, t0 + .22)) * (1 - io(seg(t, t1 - .18, t1))); if (a <= 0) return;
  c.save(); c.globalAlpha *= a; c.font = `${px}px ${font}`; c.fillStyle = col; c.textAlign = "left"; c.textBaseline = "alphabetic"; L.forEach((r, i) => c.fillText(r, x, y + i * lh)); c.restore();
}
const ANNI = [[4, "776@"], [8, "1896"], [16, "1928"], [24, "1960"], [32, "1968"], [56, "2024"], [64, "Oggi"]];
function anno(c, t, col) { // contatore a rullo; @ = a.C.
  let k = -1; ANNI.forEach((a, i) => { if (t >= a[0]) k = i; }); if (k < 0 || t > 72.2 || (t >= 40 && t < 56)) return;
  const cur = ANNI[k][1], prev = k ? ANNI[k - 1][1] : null, px = 214, y = 360, x0 = 82, w = 158, f = (ch, x, yy) => { if (ch === "@") { c.save(); c.font = "72px AxBlack"; c.fillText("a.C.", x + 6, yy); c.restore(); } else c.fillText(ch, x, yy); };
  c.save(); if (t > 71.9) c.globalAlpha *= 1 - seg(t, 71.9, 72.15); c.font = `${px}px AxBlack`; c.fillStyle = col; c.textBaseline = "alphabetic"; c.textAlign = "center"; c.beginPath(); c.rect(x0 - 10, y - 176, w * 4 + 60, cur === "Oggi" ? 236 : 200); c.clip();
  if (cur === "Oggi") { const s = out(seg(t, 64, 64.5)); if (s < 1) [...prev].forEach((ch, i) => c.fillText(ch, x0 + w * (i + .5), y - s * 240)); c.font = "186px AxBlack"; c.textAlign = "left"; c.fillText(cur, x0 - 4, y - 14 + (1 - s) * 260); c.restore(); return; }
  for (let i = 0; i < 4; i++) { const x = x0 + w * (i + .5), s = out(seg(t, ANNI[k][0] + i * .05, ANNI[k][0] + .5 + i * .05));
    if (prev && prev[i] === cur[i]) f(cur[i], x, y); else { if (prev && s < 1) f(prev[i], x, y - s * 240); f(cur[i], x, y + (1 - s) * 240); } }
  c.restore();
}
function parola(c, t, txt, a, b, col = "#fff") { const s = out(seg(t, a, a + .35)); if (t < a || t >= b) return; c.save(); c.beginPath(); c.rect(70, 200, 700, 200); c.clip(); c.font = "112px AxBlack"; const px = Math.min(112, 112 * 640 / c.measureText(txt).width); c.font = `${px}px AxBlack`; c.fillStyle = col; c.textAlign = "left"; c.textBaseline = "alphabetic"; c.fillText(txt, 88, 360 + (1 - s) * 180); c.restore(); }
const CAP = (c, L, a, b, t, col) => righe(c, L, 92, 470, 61, 74, "AxSemi", col, a, b, t);

/* ---------- pellicola ---------- */
const NOISE = [0, 1, 2, 3, 4, 5].map(k => pre(535, 410, (c, w, h) => { const im = c.createImageData(w, h), d = im.data; for (let i = 0; i < w * h; i++) { const v = rnd(i * 7 + k * 991 + 13); d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v > .5 ? 255 : 0; d[i * 4 + 3] = Math.abs(v - .5) * 60; } c.putImageData(im, 0, 0); }));
const VIG = pre(P.w, P.h, (c, w, h) => { const q = c.createRadialGradient(w / 2, h / 2, h * .42, w / 2, h / 2, h * .86); q.addColorStop(0, "rgba(0,0,0,0)"); q.addColorStop(1, "rgba(0,0,0,.62)"); c.fillStyle = q; c.fillRect(0, 0, w, h); });
const SCAN = pre(W, H, (c, w, h) => { c.fillStyle = "rgba(0,0,0,.30)"; for (let y = 0; y < h; y += 6) c.fillRect(0, y, w, 2.5); });
function gate(c, r = 26) { c.beginPath(); c.roundRect(P.x, P.y, P.w, P.h, r); c.clip(); }
function film(c, t, k = 1) {
  const f = Math.floor(t * 15); c.save(); c.globalAlpha = .42 * k; c.drawImage(NOISE[Math.floor(t * 10) % 6], P.x, P.y, P.w, P.h); c.globalAlpha = k; c.drawImage(VIG, P.x, P.y);
  const s = Math.floor(t * 7.5); for (let i = 0; i < 3; i++) if (rnd(s * 5 + i) < .30) { const x = P.x + P.w * rnd(s * 3 + i * 17); c.fillStyle = `rgba(255,255,255,${.22 * k})`; c.fillRect(x, P.y, 2.2, P.h); }
  for (let i = 0; i < 4; i++) if (rnd(f * 11 + i) < .4) { c.fillStyle = `rgba(10,10,10,${.55 * k})`; c.beginPath(); c.ellipse(P.x + P.w * rnd(f * 23 + i), P.y + P.h * rnd(f * 29 + i), 3 + 6 * rnd(f + i), 2 + 3 * rnd(f + i * 3), rnd(f + i) * 3, 0, TAU); c.fill(); }
  c.fillStyle = `rgba(0,0,0,${(.05 + .05 * rnd(f + 77)) * k})`; c.fillRect(P.x, P.y, P.w, P.h); c.restore();
}
const ombra = (c, x, y, h, p, a = .3) => { const u = hipH(p); c.fillStyle = `rgba(0,0,0,${a})`; c.beginPath(); c.ellipse(x + h * .01, y + h * .006, h * .20 * (1.5 - u), h * .014, 0, 0, TAU); c.fill(); };

/* ---------- 1. Olimpia: un fregio come sui vasi ---------- */
const GRECA = pre(1100, 30, (c, w, h) => { c.fillStyle = g(186); c.fillRect(0, 0, w, h); c.strokeStyle = g(24); c.lineWidth = 3.4; c.lineJoin = "miter"; c.beginPath(); for (let x = -4; x < w; x += 38) { c.moveTo(x, 26); c.lineTo(x, 5); c.lineTo(x + 29, 5); c.lineTo(x + 29, 19); c.lineTo(x + 13, 19); c.lineTo(x + 13, 12); c.moveTo(x, 26); c.lineTo(x + 38, 26); } c.stroke(); });
const ARGILLA = pre(1070, 820, (c, w, h) => { c.fillStyle = g(188); c.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { c.fillStyle = rnd(i) > .5 ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.05)"; c.beginPath(); c.ellipse(rnd(i + 7e3) * w, rnd(i + 3e3) * h, 4 + 14 * rnd(i + 9), 2 + 4 * rnd(i + 5), rnd(i) * 3, 0, TAU); c.fill(); } });
function s1(c, t) {
  const cw = 267.5, bh = 263, bx = i => P.x + (i % 4) * cw + cw / 2, by = i => P.y + 30 + Math.floor(i / 4) * bh + 218, zi = 5;
  const k = io(seg(t, 5.9, 7.9)), z = Math.pow(3, k), cx = bx(zi) - 6, gy = by(zi), tx = lerp(cx, RX, k), ty = lerp(gy, GY, k);
  c.save(); gate(c, 6 + 20 * k); c.translate(tx, ty); c.scale(z, z); c.translate(-cx, -gy); c.drawImage(ARGILLA, P.x, P.y);
  for (let r = 0; r < 4; r++) c.drawImage(GRECA, P.x - 10, P.y + r * bh); for (let r = 0; r < 3; r++) { c.fillStyle = g(24); c.fillRect(P.x, P.y + 30 + r * bh + 220, P.w, 13); }
  const st = Math.floor(t * 3 + 1e-6); for (let i = 0; i < 12 && i <= st; i++) { const corre = i === zi && t > 5.33, a = i === st && t < 4 ? cl((t * 3 - st) * 5 + .2) : 1; c.save(); c.globalAlpha = a; runner(c, bx(i) - 6, by(i) + 2, 200, corre ? at(t) : i * 5 / 12 + .02, St.VASO); c.restore(); }
  c.restore(); c.save(); gate(c, 6 + 20 * k); film(c, t, .5); c.restore();
}

/* ---------- 2. Atene 1896 ---------- */
const FOLLA = pre(2400, 330, (c, w, h) => { // gradinate chiare e spettatori col cappello
  c.fillStyle = g(214); c.fillRect(0, 0, w, h);
  for (let r = 0; r < 7; r++) { const y = 18 + r * 46; c.fillStyle = g(228 - r * 5); c.fillRect(0, y + 26, w, 20); c.fillStyle = g(176 - r * 4); c.fillRect(0, y + 44, w, 3);
    for (let i = 0; i < 60; i++) { const k = r * 100 + i; if (rnd(k) < .10) continue; const x = i * 40 + 20 + (rnd(k + 5) - .5) * 14, s = .82 + r * .05, d = 40 + rnd(k + 9) * 60, y1 = y + 30;
      c.fillStyle = g(d); c.beginPath(); c.roundRect(x - 13 * s, y1 - 4, 26 * s, 30, 9); c.fill(); c.fillStyle = g(168 + rnd(k + 2) * 30); c.beginPath(); c.arc(x, y1 - 11, 8 * s, 0, TAU); c.fill();
      const q = rnd(k + 3); if (q < .42) { c.fillStyle = g(26); c.fillRect(x - 7.5 * s, y1 - 33 * s, 15 * s, 17 * s); c.fillRect(x - 11 * s, y1 - 18 * s, 22 * s, 3); } else if (q < .8) { c.fillStyle = g(238); c.fillRect(x - 8 * s, y1 - 25 * s, 16 * s, 8 * s); c.fillRect(x - 13 * s, y1 - 18 * s, 26 * s, 3); c.fillStyle = g(40); c.fillRect(x - 8 * s, y1 - 20 * s, 16 * s, 2.5); } else { c.fillStyle = g(70); c.beginPath(); c.ellipse(x, y1 - 17 * s, 15 * s, 5 * s, 0, 0, TAU); c.fill(); c.beginPath(); c.arc(x, y1 - 18 * s, 8 * s, Math.PI, 0); c.fill(); } } } });
const CENERE = pre(2400, 260, (c, w, h) => { const q = c.createLinearGradient(0, 0, 0, h); q.addColorStop(0, g(138)); q.addColorStop(1, g(98)); c.fillStyle = q; c.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { const y = Math.pow(rnd(i), .7) * h; c.fillStyle = g(80 + rnd(i + 4000) * 90); c.fillRect(rnd(i + 9000) * w, y, 14 + 34 * y / h, 2 + 2 * y / h); } c.fillStyle = "rgba(235,235,235,.75)"; c.fillRect(0, 26, w, 5); c.fillRect(0, 208, w, 9); });
const tile = (c, im, d, x, y, w, h) => { const o = ((d % im.width) + im.width) % im.width; for (let q = -o; q < w; q += im.width) c.drawImage(im, x + q, y, im.width, h ?? im.height); };
function s2(c, t) {
  const tt = Math.floor(t * 15) / 15 + 1e-4, f = Math.floor(t * 15), d = DIST(tt), p = at(tt), jx = (rnd(f * 3) - .5) * 3.2, jy = (rnd(f * 3 + 1) - .5) * 4;
  c.save(); gate(c); c.fillStyle = g(226); c.fillRect(P.x, P.y, P.w, P.h); c.translate(jx, jy);
  c.fillStyle = g(204); c.beginPath(); c.moveTo(P.x - 9, 330); for (let i = 0; i <= 20; i++) { const x = P.x - 10 + i * 56; c.lineTo(x, 262 + 34 * Math.sin((x + d * .03) / 190) + 14 * Math.sin((x + d * .03) / 61)); } c.lineTo(P.x + P.w + 9, 420); c.lineTo(P.x - 9, 420); c.fill();
  tile(c, FOLLA, d * .16, P.x - 9, 312, P.w + 18); c.fillStyle = g(236); c.fillRect(P.x - 9, 634, P.w + 18, 62); c.fillStyle = g(150); c.fillRect(P.x - 9, 690, P.w + 18, 7); c.fillStyle = g(250); c.fillRect(P.x - 9, 630, P.w + 18, 6);
  tile(c, CENERE, d, P.x - 9, 697, P.w + 18);
  const o = d % 760; for (let q = -o; q < P.w + 60; q += 760) { c.fillStyle = g(248); c.fillRect(P.x + q, 640, 13, 78); c.fillStyle = g(70); c.fillRect(P.x + q, 640, 13, 10); }
  const x2 = lerp(1010, 880, seg(t, 8, 16)), x3 = lerp(1600, 1760, seg(t, 8, 16));
  ombra(c, x3, 772, 500, p + .3); runner(c, x3, 772, 500, p + .3, { ...St.R1896, stache: 0, shorts: g(190), shortsS: g(160), shortsF: g(110), hem: g(60), band: null, hairC: g(90) });
  ombra(c, x2, 772, 500, p + .62); runner(c, x2, 772, 500, p + .62, { ...St.R1896, shirt: g(120), shirtS: g(96), shirtF: g(70), band: null, hairC: g(20) });
  ombra(c, RX, GY, RH, p); runner(c, RX, GY, RH, p, St.R1896);
  c.restore(); c.save(); gate(c); film(c, t); c.restore();
}

/* ---------- 3. Radio 1928 ---------- */
let AMP = () => .5; exports.setAmp = f => { AMP = f; };
const OFF = createCanvas(P.w, P.h), oc = OFF.getContext("2d");
function radio(c, x, y, s, t, on) { // base a terra, al centro
  c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-150, 0); c.lineTo(-150, -250); c.bezierCurveTo(-150, -400, -70, -452, 0, -452); c.bezierCurveTo(70, -452, 150, -400, 150, -250); c.lineTo(150, 0); c.closePath(); const q = c.createLinearGradient(-150, 0, 150, 0); q.addColorStop(0, g(78)); q.addColorStop(.6, g(112)); q.addColorStop(1, g(64)); c.fillStyle = q; c.fill();
  c.save(); c.scale(.82, .82); c.translate(0, -50); c.beginPath(); c.moveTo(-122, -196); c.lineTo(-122, -262); c.bezierCurveTo(-122, -376, -60, -424, 0, -424); c.bezierCurveTo(60, -424, 122, -376, 122, -262); c.lineTo(122, -196); c.closePath(); c.fillStyle = g(lerp(30, 52, on)); c.fill(); c.clip(); c.fillStyle = g(100); [-74, -25, 25, 74].forEach(v => c.fillRect(v - 7, -440, 14, 260)); c.fillRect(-140, -300, 280, 13); c.restore();
  c.fillStyle = g(lerp(40, 246, on)); c.beginPath(); c.roundRect(-84, -170, 168, 58, 12); c.fill(); if (on > .1) { c.fillStyle = g(90); for (let i = 0; i < 13; i++) c.fillRect(-72 + i * 12, -164, 2.5, i % 3 ? 14 : 24); c.fillStyle = g(20); const nx = -70 + 140 * (.62 + .30 * Math.exp(-(t - 16.3) * 1.6) * Math.cos((t - 16.3) * 9)); c.fillRect(nx, -168, 5, 54); }
  [-62, 62].forEach(v => { c.fillStyle = g(34); c.beginPath(); c.arc(v, -56, 25, 0, TAU); c.fill(); c.fillStyle = g(130); c.fillRect(v - 2.5, -78, 5, 20); }); c.fillStyle = g(50); c.fillRect(-160, -14, 320, 14); c.restore();
}
function s3(c, t) {
  const on = io(seg(t, 16.1, 16.7)), a = AMP(t), p = at(t);
  c.save(); gate(c); const bg = c.createLinearGradient(0, P.y, 0, P.y + P.h); bg.addColorStop(0, g(20)); bg.addColorStop(1, g(38)); c.fillStyle = bg; c.fillRect(P.x, P.y, P.w, P.h);
  const sx = 955, sy = 572;
  if (on > 0) { const q = c.createRadialGradient(sx, sy + 110, 10, sx, sy + 110, 900); q.addColorStop(0, `rgba(255,255,255,${.30 * on})`); q.addColorStop(.35, `rgba(255,255,255,${.10 * on})`); q.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = q; c.fillRect(P.x, P.y, P.w, P.h);
    c.lineCap = "round"; for (let i = 0; i < 9; i++) { const r = ((t * 260 + i * 120) % 1080), al = on * .55 * Math.pow(1 - r / 1080, 1.4) * cl(r / 120); c.strokeStyle = `rgba(255,255,255,${al})`; c.lineWidth = 4 + 5 * a; c.beginPath(); c.arc(sx, sy, 90 + r, -.95, .62); c.stroke(); } }
  // la corsa immaginata: fatta di onde sonore, sempre più nitida
  const v = io(seg(t, 16.8, 17.6)); if (v > 0) { oc.clearRect(0, 0, P.w, P.h); oc.save(); oc.translate(-P.x, -P.y); runner(oc, RX, GY, RH, p, St.R1928); oc.restore(); oc.globalCompositeOperation = "destination-in"; oc.fillStyle = "#000"; oc.beginPath(); const per = 14, k = lerp(.34, .80, io(seg(t, 18.5, 22.5)));
    for (let x = 0; x < P.w; x += per) { const w = per * cl(k + .30 * a * Math.sin(x * .05 - t * 14), .16, 1.02); oc.rect(x + (per - w) / 2, 0, w, P.h); } oc.fill(); oc.globalCompositeOperation = "source-over"; c.globalAlpha = v; c.drawImage(OFF, P.x, P.y); c.globalAlpha = 1; }
  // terreno: la forma d'onda della musica
  c.strokeStyle = g(235); c.lineWidth = 5; c.lineJoin = "round"; c.globalAlpha = on; c.beginPath(); for (let x = 1100; x <= P.x + P.w + 5; x += 5) { const e = cl((x - 1100) / 90), b = 1 - .72 * Math.exp(-Math.pow((x - RX) / 130, 2)), y = GY + 5 + e * b * (6 + 40 * a) * Math.sin(x * .062 - t * 26) * Math.sin(x * .013 + t * 3) ; x === 1100 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); c.globalAlpha = 1;
  c.fillStyle = g(16); c.fillRect(P.x, 868, 322, 80); c.fillStyle = g(30); c.fillRect(P.x, 868, 322, 7); radio(c, sx, 870, .92, t, on);
  // chi ascolta, di spalle
  const n = Math.sin(t * TAU * .75) * 3; c.fillStyle = g(8); [[1586, .84, 0], [1694, .64, 1], [1796, .92, 0]].forEach(([x, s, b], i) => { const y = 950 + (i % 2 ? n : -n); c.beginPath(); c.arc(x, y - 116 * s, 45 * s, 0, TAU); c.fill(); if (b) { c.beginPath(); c.arc(x + 30 * s, y - 158 * s, 17, 0, TAU); c.fill(); } c.beginPath(); c.roundRect(x - 88 * s, y - 62 * s, 176 * s, 130, 58 * s); c.fill(); });
  film(c, t, .7); c.restore();
}

/* ---------- 4. Televisione 1960 ---------- */
const SCX = P.x + P.w / 2, SCY = P.y + P.h / 2, SW = 1070, SH = 820;
function schermo(c, t, p, S, det, fase = 0) { // contenuto dello schermo in coordinate del riquadro P
  c.fillStyle = g(150); c.fillRect(P.x, P.y, P.w, P.h);
  if (det) { const d = DIST(t); c.fillStyle = g(178); c.fillRect(P.x, P.y, P.w, 330); c.fillStyle = g(120); c.fillRect(P.x, 430, P.w, 210); const o = (d * .14) % 26; for (let r = 0; r < 7; r++) for (let q = -o - 26; q < P.w + 26; q += 26) { const id = Math.floor((d * .14 + q + 1) / 26) + r * 71; c.fillStyle = g(70 + rnd(id) * 150); c.beginPath(); c.arc(P.x + q + (r % 2) * 13, 446 + r * 30, 9, 0, TAU); c.fill(); }
    c.fillStyle = g(214); c.fillRect(P.x, 640, P.w, 56); c.fillStyle = g(104); c.fillRect(P.x, 696, P.w, 300); c.fillStyle = g(226); [720, 782, 902].forEach((y, i) => c.fillRect(P.x, y, P.w, 5 + i * 2)); const q2 = d % 900; for (let q = -q2; q < P.w; q += 900) { c.fillStyle = g(130); c.fillRect(P.x + q, 642, 420, 52); } }
  else { c.fillStyle = g(90); c.fillRect(P.x, 700, P.w, 300); }
  if (det) ombra(c, RX, GY, RH, p, .35); runner(c, det ? RX : SCX, GY, det ? RH : 680, p + fase, S);
}
function tv(c, t, p, det, S, fase) { // televisore: lo schermo coincide con P
  c.fillStyle = g(46); c.beginPath(); c.roundRect(P.x - 90, P.y - 80, P.w + 380, P.h + 160, 60); c.fill(); c.fillStyle = g(70); c.beginPath(); c.roundRect(P.x - 66, P.y - 56, P.w + 332, P.h + 112, 44); c.fill();
  c.fillStyle = g(22); c.beginPath(); c.roundRect(P.x - 26, P.y - 26, P.w + 52, P.h + 52, 90); c.fill();
  const kx = P.x + P.w + 160; [250, 440].forEach(y => { c.fillStyle = g(200); c.beginPath(); c.arc(kx, y, 62, 0, TAU); c.fill(); c.fillStyle = g(40); c.fillRect(kx - 8, y - 56, 16, 50); }); c.fillStyle = g(38); for (let i = 0; i < 9; i++) c.fillRect(kx - 72, 580 + i * 34, 144, 14);
  c.fillStyle = g(46); c.fillRect(P.x + 120, P.y + P.h + 78, 60, 150); c.fillRect(P.x + P.w + 60, P.y + P.h + 78, 60, 150);
  c.strokeStyle = g(180); c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); c.moveTo(SCX + 40, P.y - 80); c.lineTo(SCX - 260, P.y - 520); c.moveTo(SCX + 120, P.y - 80); c.lineTo(SCX + 460, P.y - 500); c.stroke();
  c.save(); c.beginPath(); c.roundRect(P.x, P.y, P.w, P.h, 70); c.clip(); schermo(c, t, p, S, det, fase); if (det) { c.drawImage(SCAN, 0, 0); const by = P.y + ((t * 150) % (P.h + 240)) - 200; const q = c.createLinearGradient(0, by, 0, by + 200); q.addColorStop(0, "rgba(255,255,255,0)"); q.addColorStop(.5, "rgba(255,255,255,.10)"); q.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = q; c.fillRect(P.x, by, P.w, 200); c.drawImage(VIG, P.x, P.y); } c.restore();
}
function s4(c, t) {
  const p = at(t), k1 = io(seg(t, 25.4, 27.2)), k2 = io(seg(t, 28.2, 30.4)), z = Math.exp(lerp(0, Math.log(.52), k1) + lerp(0, Math.log(.088 / .52), k2)), ox = lerp(0, -40, k1) * (1 - k2), oy = lerp(0, 20, k1) * (1 - k2);
  c.save(); gate(c); c.fillStyle = g(24); c.fillRect(P.x, P.y, P.w, P.h); c.translate(SCX + ox, SCY + oy); c.scale(z, z); c.translate(-SCX, -SCY);
  const PX = 3050, PY = 2280, near = z > .3;
  const rooms = []; if (near) rooms.push([0, 0]); else for (let r = -2; r <= 2; r++) for (let q = -2; q <= 2; q++) rooms.push([q, r]);
  if (!near) { c.fillStyle = g(30); c.fillRect(SCX - 9000, SCY - 7000, 18000, 14000); }
  for (const [q, r] of rooms) { const id = q * 7 + r * 31 + 200, dist = Math.hypot(q, r * 1.2), acc = q || r ? cl((t - (29.0 + dist * .62 + rnd(id) * .3)) * 6) : 1;
    c.save(); c.translate(q * PX, r * PY);
    const wx = SCX + 110 - 1250, wy = SCY - 960, ww = 2500, wh = 1780; if (!near) { c.fillStyle = g(52); c.fillRect(wx - 60, wy - 60, ww + 120, wh + 150); }
    c.beginPath(); if (near) c.rect(SCX - 4000, SCY - 3000, 8000, 6000); else c.rect(wx, wy, ww, wh); c.clip();
    c.fillStyle = g(near ? 92 : Math.round(lerp(14, 108 + rnd(id + 3) * 40, acc))); c.fillRect(SCX - 4000, SCY - 3000, 8000, 6000);
    if (acc > 0) { c.globalAlpha = acc; if (near) { c.fillStyle = g(100); for (let i = -12; i < 14; i++) c.fillRect(SCX + i * 300, SCY - 3000, 130, 3500); } c.fillStyle = g(near ? 58 : 60); c.fillRect(SCX - 4000, SCY + 560, 8000, 3000);
      tv(c, t, p, near || (!q && !r && z > .14), q || r ? [St.R1960, St.R1928, St.R1896][Math.floor(rnd(id + 8) * 2.2) % 3] : St.R1960, q || r ? 0 : 0);
      const heads = near ? [[-560, 1.35], [120, 1.5], [840, 1.3]] : [[-520, 1.5], [220, 1.6], [900, 1.35]].slice(0, 1 + Math.floor(rnd(id + 1) * 3)); c.fillStyle = g(8); const ya = near ? 1010 : 800, n = Math.sin(t * TAU * .75 + id) * 14; heads.forEach(([x, s], i) => { const X = SCX + x, Y = SCY + ya + (i % 2 ? n : -n); c.beginPath(); c.arc(X, Y - 170 * s, 100 * s, 0, TAU); c.fill(); c.beginPath(); c.roundRect(X - 200 * s, Y - 60 * s, 400 * s, 600, 130 * s); c.fill(); }); }
    c.restore(); }
  c.restore();
  // accensione del tubo catodico
  const s = t - 24; if (s < .5) { const hh = P.h * out(seg(s, .16, .46)), ww = P.w * out(seg(s, 0, .16)); c.save(); gate(c); c.beginPath(); c.rect(P.x, P.y, P.w, P.h); c.roundRect(SCX - ww / 2, SCY - Math.max(4, hh) / 2, ww, Math.max(4, hh), 10); c.fillStyle = g(8); c.fill("evenodd"); c.fillStyle = `rgba(255,255,255,${.75 * (1 - seg(s, .12, .46))})`; c.fillRect(SCX - ww / 2, SCY - Math.max(4, hh) / 2, ww, Math.max(4, hh)); c.restore(); }
  c.save(); gate(c); film(c, t, .45); c.restore();
}

/* ---------- 4b. Roma 1960: le prime Paralimpiadi ---------- */
const PALESTRA = pre(P.w, P.h, (c, w, h) => { c.fillStyle = g(150); c.fillRect(0, 0, w, h); for (let i = 0; i < 5; i++) { c.fillStyle = g(222); c.fillRect(40 + i * 218, 40, 150, 250); c.fillStyle = g(120); c.fillRect(110 + i * 218, 40, 9, 250); c.fillRect(40 + i * 218, 160, 150, 8); } c.fillStyle = g(120); c.fillRect(0, 340, w, 160);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 40; i++) { const k = r * 97 + i, x = i * 28 + (r % 2) * 14, y = 372 + r * 42; if (rnd(k) < .12) continue; c.fillStyle = g(50 + rnd(k + 1) * 60); c.beginPath(); c.roundRect(x - 12, y + 4, 24, 34, 9); c.fill(); c.fillStyle = g(150 + rnd(k + 2) * 60); c.beginPath(); c.arc(x, y - 3, 9, 0, TAU); c.fill(); }
  c.fillStyle = g(74); c.fillRect(0, 496, w, 26); const q = c.createLinearGradient(0, 520, 0, h); q.addColorStop(0, g(176)); q.addColorStop(1, g(204)); c.fillStyle = q; c.fillRect(0, 522, w, h - 522); c.strokeStyle = g(150); c.lineWidth = 2; for (let i = 0; i < 9; i++) { const y = 522 + 298 * Math.pow(i / 8, 1.5); c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } c.strokeStyle = g(245); c.lineWidth = 7; c.beginPath(); c.moveTo(0, 706); c.lineTo(w, 706); c.stroke(); });
function s4b(c, t) {
  c.save(); gate(c); const f = Math.floor(t * 15), h = 400, y = 832; c.drawImage(PALESTRA, P.x, P.y); c.save(); c.translate((rnd(f * 3) - .5) * 2.4, (rnd(f * 3 + 1) - .5) * 2.4);
  // canestro
  const hx = 1742, hy = 236; c.fillStyle = g(60); c.fillRect(hx + 92, 150, 16, 690); c.fillRect(hx + 40, 178, 60, 12); c.fillStyle = g(244); c.fillRect(hx + 30, 130, 14, 150); c.fillStyle = g(40); c.fillRect(hx - 52, hy, 84, 8);
  const spinta = [28.05, 28.72], strada = q => { let x = 905; for (const s of spinta) x += 165 * out(seg(q, s, s + 1.1)); return x; }, x = strada(t), giro = (x - 905) / (h * .172);
  const tiro = 30.0, rel = tiro + .06, carica = io(seg(t, 29.35, 29.8)), su = io(seg(t, 29.85, 30.1)); let bn, bf, lean = 4, hd = 0; const q = spinta.find(s => t < s + .62);
  const cerchio = a => [Math.sin(a * Math.PI / 180) * .15, .143 - Math.cos(a * Math.PI / 180) * .15];
  if (t < 29.35) { const u = q === undefined ? 1 : cl((t - q) / .42); const w = t < spinta[1] && t > spinta[0] + .42 ? io(seg(t, spinta[0] + .42, spinta[1])) : 0; const a = w ? lerp(75, -25, w) : lerp(-25, 75, io(u)); bn = { mano: cerchio(a) }; bf = { mano: [cerchio(a)[0] + .02, cerchio(a)[1]] }; lean = 4 + 12 * Math.sin(Math.PI * cl(u)); }
  const petto = [.17, -.20], alto = [.19, -.52], teso = [.30, -.70];
  if (t >= 29.35) { const a = su > 0 ? [lerp(alto[0], teso[0], su), lerp(alto[1], teso[1], su)] : [lerp(lerp(cerchio(75)[0], petto[0], cl(carica * 2)), alto[0], cl(carica * 2 - 1)), lerp(lerp(cerchio(75)[1], petto[1], cl(carica * 2)), alto[1], cl(carica * 2 - 1))]; bn = { mano: a }; bf = { mano: [a[0] + .015, a[1] + .015] }; lean = lerp(4, -3, carica); hd = -14 * carica; }
  const dx = 1560 - 30 * out(seg(t, 28.3, 29.6)), al = io(seg(t, 29.55, 30.0)); // difensore, girato verso l'attaccante
  c.save(); c.translate(dx, 0); c.scale(-1, 1); ombra(c, 30, y - 46, h * 1.3, 0, .22); sedia60(c, 0, y - 46, h * .94, -(1560 - dx) / 60, St.D1960, { lean: 2, hd: -12 * al, bn: al > 0 ? { mano: [lerp(.12, .18, al), lerp(-.06, -.60, al)] } : { mano: cerchio(20) }, bf: al > 0 ? { mano: [lerp(.14, .24, al), lerp(-.06, -.56, al)] } : { mano: cerchio(24) } }); c.restore();
  ombra(c, x + 50, y, h * 1.4, 0, .28); const J = sedia60(c, x, y, h, giro, St.C1960, { lean, hd, bn, bf });
  // palla: in grembo, poi in mano, poi in volo verso il canestro
  let b; if (t < 29.35) b = [x + .20 * h, y - .43 * h]; else if (t < rel) { b = [J.mano[0] + 16, J.mano[1] - 24]; const k = cl(carica * 2); b = [lerp(x + .20 * h, b[0], k), lerp(y - .43 * h, b[1], k)]; } else { const u = cl((t - rel) / 1.0), p0 = [x + .30 * h + 22, y - (.315 + .70) * h - 30], p1 = [hx - 10, hy + 4]; b = [lerp(p0[0], p1[0], u), lerp(p0[1], p1[1], u) - 4 * 62 * u * (1 - u)]; if (u >= 1) { const v = t - rel - 1.0; b = [p1[0], Math.min(y - 26, p1[1] + 900 * v * v)]; const gg = v - Math.sqrt((y - 26 - p1[1]) / 900); if (gg > 0) b[1] = y - 26 - Math.abs(Math.sin(gg * 7)) * 60 * Math.exp(-gg * 2.4); } }
  const pal = () => { c.fillStyle = g(96); c.beginPath(); c.arc(b[0], b[1], 25, 0, TAU); c.fill(); c.strokeStyle = g(36); c.lineWidth = 2.6; c.stroke(); c.save(); c.translate(b[0], b[1]); c.rotate(t * 5); c.beginPath(); c.moveTo(-25, 0); c.lineTo(25, 0); c.moveTo(0, -25); c.lineTo(0, 25); c.stroke(); c.restore(); }; pal();
  const sw = seg(t, rel + 1, rel + 1.12) * (1 - seg(t, rel + 1.2, rel + 1.6)); c.strokeStyle = g(236); c.lineWidth = 3; for (let i = 0; i <= 5; i++) { c.beginPath(); c.moveTo(hx - 50 + i * 16, hy + 8); c.lineTo(hx - 38 + i * 11 + (i % 2 ? 5 : -5) * sw, hy + 62 + 14 * sw); c.stroke(); } for (let j = 1; j < 4; j++) { c.beginPath(); c.moveTo(hx - 50 + j * 3, hy + 8 + j * 15); c.lineTo(hx + 30 - j * 3, hy + 8 + j * 15); c.stroke(); }
  c.restore(); film(c, t, .9); c.restore();
}

/* ---------- 5. Colore 1968 ---------- */
const TINTE = ["#ffc22e", "#f2642b", "#d8344a", "#fff3da", "#17a398", "#8f3fd1", "#ff8fb1", "#2aa9e0"];
const TRIB = pre(2600, 210, (c, w, h) => { c.fillStyle = "#0d2a66"; c.fillRect(0, 0, w, h); for (let r = 0; r < 6; r++) for (let i = 0; i < 100; i++) { const k = r * 211 + i, x = i * 26 + (r % 2) * 13, y = 22 + r * 34; if (rnd(k) < .06) continue; c.fillStyle = TINTE[Math.floor(rnd(k + 1) * 8)]; c.beginPath(); c.roundRect(x - 10, y + 2, 20, 26, 8); c.fill(); c.fillStyle = ["#e7b18d", "#8a4a2b", "#c98962", "#5b321d"][Math.floor(rnd(k + 2) * 4)]; c.beginPath(); c.arc(x, y - 4, 7.5, 0, TAU); c.fill(); } });
const PISTA = pre(2600, 372, (c, w, h) => { c.fillStyle = "#d6481d"; c.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { const y = rnd(i) * h; c.fillStyle = rnd(i + 5) > .5 ? "rgba(255,255,255,.10)" : "rgba(90,15,0,.14)"; c.fillRect(rnd(i + 900) * w, y, 18 + 40 * y / h, 2 + 2 * y / h); } c.fillStyle = "#fff6e6"; [[0, 5], [58, 5], [160, 8], [316, 11]].forEach(([y, s]) => c.fillRect(0, y, w, s)); });
const SPON = ["SCARPE", "BIBITE", "OROLOGI", "AUTO"], SPC = ["#ffc22e", "#D01C66", "#fff3da", "#17a398"], SPT = ["#D01C66", "#ffffff", "#0d2a66", "#ffffff"];
function stadio(c, t, st) { const d = DIST(t); c.fillStyle = st.cielo; c.fillRect(0, 0, W, H); if (st.sole) { c.fillStyle = st.sole; c.beginPath(); c.arc(1330, 330, 250, 0, TAU); c.fill(); }
  tile(c, TRIB, d * .13, 0, 452, W); if (st.velo) { c.fillStyle = st.velo; c.fillRect(0, 452, W, 210); } c.fillStyle = "#0a1f4d"; c.fillRect(0, 446, W, 10);
  const o = d * .55; for (let i = Math.floor(o / 470) - 1; i * 470 - o < W; i++) { const x = i * 470 - o, m = ((i % 4) + 4) % 4, a = st.spon ?? 0; c.fillStyle = a > .5 ? SPC[m] : "#f4f1e8"; c.fillRect(x, 640, 462, 72); if (a > .5) { c.fillStyle = SPT[m]; c.font = "54px AxBlack"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(SPON[m], x + 231, 679); } }
  if (st.pista) { c.fillStyle = st.pista; c.fillRect(0, 712, W, 372); c.fillStyle = "rgba(255,255,255,.9)"; [[712, 5], [770, 5], [872, 8], [1028, 11]].forEach(([y, s]) => c.fillRect(0, y, W, s)); } else tile(c, PISTA, d, 0, 712, W); }
const GHO = createCanvas(640, 760), GC = GHO.getContext("2d");
function s5(c, t) {
  const p = at(t), r0 = 2100 * out(seg(t, 32, 33.5)), cols = ["#D01C66", "#f2642b", "#ffc22e", "#17a398", "#7F2BD6", "#0d2a66"];
  if (t < 33.6) { for (let i = 0; i < cols.length; i++) { const r = 2700 * io(seg(t, 32 + i * .075, 33.1 + i * .09)); if (r > 0) { c.fillStyle = cols[i]; c.beginPath(); c.arc(RX, 560, r, 0, TAU); c.fill(); } } }
  const r = t < 33.7 ? 2700 * io(seg(t, 32.42, 33.65)) : 1e4;
  if (r > 0) { c.save(); c.beginPath(); c.arc(RX, 560, r, 0, TAU); c.clip(); const spon = 0; stadio(c, t, { cielo: "#1268c4", sole: "#2a86e6", spon });
    c.fillStyle = "#071638"; c.fillRect(150, 640, 26, 80); c.fillRect(640, 640, 26, 80); c.beginPath(); c.roundRect(52, 396, 724, 272, 18); c.fill(); c.strokeStyle = "#ffc22e"; c.lineWidth = 6; c.stroke();
    c.restore(); }
  if (t > 32) { ombra(c, RX, GY, RH, p, .28 * seg(t, 32.6, 33.2)); runner(c, RX, GY, RH, p, St.R1968); }
}

/* ---------- 5b. 1968: il salto di schiena ---------- */
const chiavi = (K, x) => { let i = 0; while (i < K.length - 2 && x > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], q = io(seg(x, a[0], b[0])); return a.slice(1).map((v, k) => lerp(v, b[k + 1], q)); };
const FOS = [[0, 0, 4, 62, 84, -20, 8, 120, 60, 0], [.24, -34, -8, 40, 80, -14, 30, 150, 40, -10], [.5, -98, -26, -34, 92, -28, 86, -14, 20, -36], [.74, -124, -2, 40, 26, 34, 32, 40, 20, 6], [1, -102, 6, 92, 26, 82, 32, 120, 10, 18]];
function salto(c, q, S, a = 1) { const HH = 440, G2 = 892, bar = G2 - 1.13 * HH, Y0 = G2 - .55 * HH, YA = bar - .115 * HH, YE = G2 - 128 - .13 * HH, x = lerp(1185, 1590, q), y = Y0 * (1 - q) * (1 - 2 * q) + YA * 4 * q * (1 - q) + YE * q * (2 * q - 1), [rot, lean, tn, kn, tf, kf, b, e, hd] = chiavi(FOS, q), s = lerp(1, -1, io(seg(q, .02, .24))), sx = Math.abs(s) < .12 ? .12 * Math.sign(s || 1) : s;
  c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(sx, 1); corpo(c, 0, 0, HH, { rot, lean, tn, kn, an: -14, tf, kf, af: -14, bn: [b, e], bf: [b - 8, e + 6], hd }, S); c.restore(); }
function s5b(c, t) {
  stadio(c, 36, { cielo: "#1268c4", sole: "#2a86e6", spon: 0 }); c.fillStyle = "#071638"; c.fillRect(150, 640, 26, 80); c.fillRect(640, 640, 26, 80); c.beginPath(); c.roundRect(52, 396, 724, 272, 18); c.fill(); c.strokeStyle = "#ffc22e"; c.lineWidth = 6; c.stroke();
  const HH = 440, G2 = 892, bar = G2 - 1.13 * HH, bx = 1392, q = seg(t, 36.667, 39.0), giu = io(seg(t, 38.86, 39.08)) * (1 - .55 * io(seg(t, 39.08, 39.7)));
  c.fillStyle = "#e9edf8"; c.fillRect(bx + 34, bar - 66, 13, G2 - bar + 20);
  c.fillStyle = "rgba(60,10,0,.28)"; c.beginPath(); c.ellipse(1640, G2 + 22, 270, 20, 0, 0, TAU); c.fill(); // materasso
  c.fillStyle = "#17a398"; c.beginPath(); c.moveTo(1424, G2 + 16); c.lineTo(1424, G2 - 132); c.quadraticCurveTo(1500, G2 - 158, 1590, G2 - 150 + 62 * giu); c.quadraticCurveTo(1690, G2 - 158, 1866, G2 - 134); c.lineTo(1866, G2 + 16); c.closePath(); c.fill(); c.fillStyle = "#0d7a72"; c.fillRect(1424, G2 - 58, 442, 74); c.fillStyle = "#fff3da"; for (let i = 0; i < 4; i++) c.fillRect(1470 + i * 112, G2 - 34, 62, 12);
  c.strokeStyle = "#ffc22e"; c.lineWidth = 10; c.lineCap = "round";
  const col = ["#ffc22e", "#ff7a2e", "#e8357a", "#8f3fd1"]; [.27, .42, .57, .75].forEach((k, i) => { if (q <= k + .04) return; const M = {}; for (const n of ["skin", "skinS", "skinF", "shirt", "shirtS", "shirtF", "shorts", "shortsS", "shortsF", "shoe", "shoeF", "hairC", "sole", "eye"]) M[n] = col[i]; GG.clearRect(0, 0, W, H); salto(GG, k, { ...St.SALTO, ...M, bib: null, strap: 0 }); c.save(); c.globalAlpha = .62 * seg(q, k + .04, k + .12) * (1 - .5 * seg(t, 39.4, 40)); c.drawImage(GF, 0, 0); c.restore(); });
  c.beginPath(); c.moveTo(bx + 40, bar - 40); c.lineTo(bx - 34, bar + 26); c.stroke();
  if (t < 36.667) { const x = lerp(890, 1185, seg(t, 36, 36.667)); ombra(c, x, G2, HH, at(t), .28); runner(c, x, G2, HH, at(t), { ...St.SALTO, bib: null }); } else { if (q < .4) ombra(c, lerp(1185, 1590, q), G2, HH, 0, .28 * (1 - q * 2.4)); salto(c, q, { ...St.SALTO, bib: null }); }
  c.fillStyle = "#e9edf8"; c.fillRect(bx - 42, bar - 6, 15, G2 - bar + 26); c.beginPath(); c.arc(bx - 34, bar + 26, 9, 0, TAU); c.fillStyle = "#ffc22e"; c.fill();
}
const GF = createCanvas(W, H), GG = GF.getContext("2d");

/* ---------- 6. Sensori 2018 ---------- */
const PTS = ["sh", "hip", "knee", "ank", "toe"];
function s6bg(c, t) { c.fillStyle = NOTTE; c.fillRect(0, 0, W, H); const d = DIST(t); c.strokeStyle = "#27346f"; c.lineWidth = 2.5; for (let i = 0; i < 8; i++) { const y = 730 + 350 * Math.pow(i / 7, 1.7); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } const step = 260, o = d % step; for (let i = -14; i < 26; i++) { const x = i * step - o, X = RX + (x - RX) * 1, X2 = RX + (x - RX) * 2.6; c.beginPath(); c.moveTo(X, 730); c.lineTo(X2, 1080 + 200); c.stroke(); } }
const NUDO = createCanvas(4, 4).getContext("2d");
const giunti = p => runner(NUDO, RX, GY, RH, p, St.RSENS, { only: 1 });
function s6(c, t) {
  const p = at(t); s6bg(c, t);
  const on = io(seg(t, 40.7, 41.2)), rep = 0;
  // traiettorie: la strada percorsa da anca, ginocchio e caviglia
  const tr = [["hip", "#ffc22e"], ["knee", "#ff5fa0"], ["ank", "#37d6ff"]]; c.lineWidth = 6; c.lineJoin = "round"; c.lineCap = "round";
  if (on > 0) for (const [k, col] of tr) { let prev = null; for (let i = 0; i < 130; i++) { const q = p - i * .01, j = giunti(q)[k], x = j[0] - i * .01 * STRIDE * RH; if (x < 740) break; if (prev) { c.globalAlpha = on * cl((x - 740) / 260) * .9; c.strokeStyle = col; c.beginPath(); c.moveTo(prev[0], prev[1]); c.lineTo(x, j[1]); c.stroke(); } prev = [x, j[1]]; } } c.globalAlpha = 1;
  ombra(c, RX, GY, RH, p, .5); const J = runner(c, RX, GY, RH, p, St.RSENS);
  if (on > 0) { c.globalAlpha = on; c.strokeStyle = "#ffffff"; c.lineWidth = 5; c.beginPath(); PTS.forEach((k, i) => i ? c.lineTo(...J[k]) : c.moveTo(...J[k])); c.stroke(); PTS.forEach(k => { c.fillStyle = "#ffffff"; c.beginPath(); c.arc(J[k][0], J[k][1], 12, 0, TAU); c.fill(); c.fillStyle = "#D01C66"; c.beginPath(); c.arc(J[k][0], J[k][1], 6.5, 0, TAU); c.fill(); });
    const a1 = Math.atan2(J.hip[1] - J.knee[1], J.hip[0] - J.knee[0]), a2 = Math.atan2(J.ank[1] - J.knee[1], J.ank[0] - J.knee[0]); c.strokeStyle = "#ffc22e"; c.lineWidth = 7; c.beginPath(); let da = a2 - a1; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU; c.arc(J.knee[0], J.knee[1], 46, a1, a1 + da, da < 0); c.stroke();
    // dati a destra: sono quelli veri dell'animazione
    const al = on * (1 - rep); if (al > 0) { c.globalAlpha = al; c.textAlign = "left"; c.textBaseline = "alphabetic"; [[330, Math.round(180 - Math.abs(da) * 180 / Math.PI) + "°", "al ginocchio", "#ffc22e"], [520, "180", "passi al minuto", "#ffffff"], [690, "0,20 s", "contatto a terra", "#37d6ff"]].forEach(([y, a, b, col], i) => { if (i && t < 41 + i * .333) return; c.fillStyle = col; c.font = "84px AxBlack"; c.fillText(a, 1548, y); c.fillStyle = "#c9d3f5"; c.font = "42px AxNarrow"; c.fillText(b, 1551, y + 46); }); }
    c.globalAlpha = 1; }
}

/* ---------- 7. Telefoni 2024 ---------- */
const CUORE = (c, x, y, s, col) => { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(0, 14); c.bezierCurveTo(-26, -6, -14, -24, 0, -11); c.bezierCurveTo(14, -24, 26, -6, 0, 14); c.fillStyle = col; c.fill(); c.restore(); };
const PHW = 470, PHH = 960, PHX = RX - PHW / 2, PHY = 60;
const SFONDI = [["#1268c4", "#d6481d"], ["#7F2BD6", "#1F62E0"], ["#D01C66", "#ffc22e"], ["#0A8073", "#CF420C"], ["#CF420C", "#7F2BD6"], ["#1F62E0", "#0A8073"]];
const STL = [St.ROGGI, St.R1968, St.R1896, St.CIECO, St.R1928, St.VASOR];
function telefono(c, t, i, full) {
  const p = at(t); c.fillStyle = "#05070f"; c.beginPath(); c.roundRect(PHX - 16, PHY - 16, PHW + 32, PHH + 32, 74); c.fill(); c.save(); c.beginPath(); c.roundRect(PHX, PHY, PHW, PHH, 58); c.clip();
  if (full) stadio(c, t, { cielo: "#2b1a78", velo: "rgba(43,26,120,.35)", pista: "#1F62E0", spon: 1 }); else { const [a, b] = SFONDI[i % 6]; c.fillStyle = a; c.fillRect(PHX, PHY, PHW, PHH); c.fillStyle = b; c.fillRect(PHX, 712, PHW, 400); c.fillStyle = "rgba(255,255,255,.85)"; c.fillRect(PHX, 712, PHW, 8); c.fillRect(PHX, 872, PHW, 10); }
  ombra(c, RX, GY, RH, p, .3); if (!full && i % 5 === 2) sediaCorsa(c, RX - 120, GY + 6, 430, p * 1 + i * .3, St.CORSA); else runner(c, RX, GY, full ? RH : 640, p + (full ? 0 : (i * 5 % 12) / 12), full ? St.RSENS : STL[i % 6]);
  if (full) { const n = Math.floor(t * 3); for (let k = n - 8; k <= n; k++) { const b = k / 3, a = t - b; if (a < 0 || a > 2.4 || b < 48.6) continue; const x = PHX + PHW - 78 + (k % 2 ? 30 : -30) + Math.sin(a * 3 + k) * 16, y = 880 - a * 270; c.globalAlpha = cl(a * 6) * (1 - seg(a, 1.6, 2.4)); CUORE(c, x, y, 1.9 + rnd(k) * .7, ["#ff4d7d", "#ffc22e", "#ffffff"][Math.floor(rnd(k + 9) * 3)]); } c.globalAlpha = 1;
    for (let k = 0; k < 4; k++) { const b = 48.7 + k * .5, a = t - b; if (a < 0) continue; const y = 965 - (Math.min(3, Math.floor((t - 48.7) / .5)) - k) * 74 + (1 - out(cl(a * 4))) * 40; if (y < 700) continue; c.globalAlpha = cl(a * 5) * .95; c.fillStyle = TINTE[k * 2 % 8]; c.beginPath(); c.arc(PHX + 54, y, 24, 0, TAU); c.fill(); c.fillStyle = "rgba(255,255,255,.94)"; c.beginPath(); c.roundRect(PHX + 90, y - 26, [190, 130, 220, 160][k], 52, 26); c.fill(); c.fillStyle = "#8793c4"; c.beginPath(); c.roundRect(PHX + 112, y - 6, [146, 86, 176, 116][k], 12, 6); c.fill(); } c.globalAlpha = 1; }
  c.fillStyle = "#05070f"; c.beginPath(); c.roundRect(RX - 62, PHY + 18, 124, 30, 15); c.fill(); c.restore();
}
const CACHE = new Map();
function s7(c, t) {
  if (t < 48.7) { s6(c, t); }
  const f = io(seg(t, 48, 48.65)); if (f < 1) { c.save(); c.beginPath(); c.rect(0, 0, W, H); const yy = lerp(1100, 0, f); c.restore(); }
  c.fillStyle = "#D01C66"; c.save(); c.globalAlpha = 1; c.beginPath(); c.rect(0, H - H * f, W, H * f); c.fill(); c.restore();
  const z = Math.exp(Math.log(.30) * io(seg(t, 49.3, 51.2))), oy = lerp(1100, 0, out(seg(t, 48.1, 48.8)));
  c.save(); c.translate(RX, 540 + oy); c.scale(z, z); c.translate(-RX, -540);
  if (t > 49.35) { let n = 0; for (let r = -2; r <= 2; r++) for (let q = -3; q <= 4; q++) { if (!q && !r) continue; const i = (q + 4) + (r + 2) * 9, D = Math.max(Math.abs(q), Math.abs(r)), b = 49.4 + D * .3 + rnd(i) * .2, k = out(seg(t, b, b + .3)) * io(seg(RX + (q * 545 - 251) * z, 715, 760)); if (k <= .01) continue; c.save(); c.translate(q * 545, r * 1050 + (q % 2 ? 260 : 0)); c.translate(RX, 540); c.scale(k, k); c.translate(-RX, -540); telefono(c, t, i, false); c.restore(); } }
  telefono(c, t, 0, true); c.restore();
}

/* ---------- 8. Cinque corsie ---------- */
const FIN = ["VASOR", "R1896", "R1928", "R1968", "CORSA"];
function s8(c, t) {
  c.fillStyle = NOTTE; c.fillRect(0, 0, W, H); const p = at(t);
  for (let i = 0; i < 5; i++) { const y0 = 560 + i * 104, b = 56 + i * .3333, k = out(seg(t, b, b + .55)); if (k <= 0) continue; c.fillStyle = C5[i]; c.fillRect(0, y0, W * k, 105); }
  c.fillStyle = "rgba(255,255,255,.9)"; for (let i = 0; i < 6; i++) { const k = out(seg(t, 56 + i * .3333, 56.55 + i * .3333)); c.fillRect(0, 558 + i * 104, W * k, 5); }
  for (let i = 0; i < 5; i++) { const y = 560 + i * 104 + 74, b = 56.2 + i * .3333, k = out(seg(t, b, b + .9)), X = 1660 - i * 318, h = 356; if (k <= 0) continue; const x = lerp(-300, X, k) + 26 * Math.sin(t * .9 + i * 1.9); ombra(c, x + (i === 4 ? 70 : 0), y, h * (i === 4 ? 1.6 : 1), p, .3); if (i === 4) sediaCorsa(c, x - 60, y, h * .98, p, St.CORSA); else runner(c, x, y, h, p, St[FIN[i]]); }
}

/* ---------- 6b. Gli attrezzi: ieri in bianco e nero, oggi a colori ---------- */
const OG = require("./oggetti"), ATT = [["Scarpe", "#CF420C", "#e9662f", ["Ieri: cuoio e chiodi."], ["Oggi: schiuma e", "lamina in carbonio."]], ["Racchetta", "#0A8073", "#23a596", ["Legno, fino agli", "anni Ottanta."], ["Grafite: più leggera", "e più grande."]], ["Bici", "#D01C66", "#e84a8b", ["Acciaio: 15 chili."], ["Carbonio: meno", "di sette."]]], DUR = 8 / 3;
function quadro(c, k, nuova, t) { const u = t - 40 - k * DUR, A = ATT[k]; c.fillStyle = nuova ? A[1] : g(44); c.fillRect(0, 0, W, H); c.fillStyle = nuova ? A[2] : g(80); c.beginPath(); c.arc(1330, 520, 400, 0, TAU); c.fill(); const b = (t * 1.5 % 1 + 1) % 1; c.save();
  if (k === 0) { const v = Math.abs(Math.sin(Math.PI * t * 1.5)), giu = Math.exp(-((t * 1.5) % 1) * 7); ombraP(c, 1330, 800, 380 - 90 * v, .34); c.translate(1330, 668 - 150 * v); c.rotate(-.10 * v); c.scale(1.02, 1.02); OG.scarpa(c, nuova, giu); }
  if (k === 1) { const q = (t * 1.5 + .0) % 1, d = Math.abs(q < .5 ? q * 2 : 2 - q * 2), colpo = Math.exp(-q * 9); c.translate(1270, 560); c.rotate(.42 + .16 * colpo); c.scale(1.02, 1.02); OG.racchetta(c, nuova); c.restore(); c.save(); const X = 1270 + 82 + 470 * d, Y = 384 - 210 * d + 60 * d * d; c.fillStyle = nuova ? "#e3ff4a" : g(236); c.beginPath(); c.arc(X, Y, 44, 0, TAU); c.fill(); c.save(); c.clip(); c.strokeStyle = nuova ? "#ffffff" : g(150); c.lineWidth = 6; c.beginPath(); c.arc(X - 46, Y, 44, 0, TAU); c.stroke(); c.beginPath(); c.arc(X + 46, Y, 44, 0, TAU); c.stroke(); c.restore(); }
  if (k === 2) { ombraP(c, 1330, 906, 560, .34); c.fillStyle = "rgba(255,255,255,.55)"; const o = (t * 620) % 300; for (let i = -1; i < 8; i++) c.fillRect(i * 300 - o + (i ? 0 : 0), 930, 150, 9); c.translate(1322, 700); c.scale(.98, .98); OG.bici(c, nuova, t * 3.1); }
  c.restore(); }
const ombraP = (c, x, y, r, a) => { c.fillStyle = `rgba(0,0,0,${a})`; c.beginPath(); c.ellipse(x, y, r, r * .07, 0, 0, TAU); c.fill(); };
function s6b(c, t) { const k = Math.min(2, Math.floor((t - 40) / DUR + 1e-6)), u = t - 40 - k * DUR, inx = io(seg(u, 0, .3)), wx = io(seg(u, 1.18, 1.5));
  if (inx < 1) { if (k) quadro(c, k - 1, true, t); else s5b(c, 39.999); c.save(); c.beginPath(); c.rect(W * (1 - inx), 0, W, H); c.clip(); quadro(c, k, false, t); c.restore(); } else if (wx < 1) quadro(c, k, false, t);
  if (wx > 0) { c.save(); c.beginPath(); c.rect(0, 0, W * wx, H); c.clip(); quadro(c, k, true, t); c.restore(); if (wx < 1) { c.fillStyle = "#fff"; c.fillRect(W * wx - 6, 0, 12, H); } }
  const a0 = 40 + k * DUR, A = ATT[k]; parola(c, t, A[0], a0 + .06, a0 + DUR); righe(c, A[3], 92, 470, 61, 74, "AxSemi", "#ffffff", a0 + .15, a0 + DUR + .1, t); righe(c, A[4], 92, 470 + A[3].length * 74 + 26, 61, 74, "AxBold", "#ffffff", a0 + 1.3, a0 + DUR + .1, t); }

/* ---------- 7b. L'asta: il materiale cambia il record ---------- */
const MT = 92, G3 = 930, AST = [{ x: 1085, h: 4.77, L: 4.05, fl: .005, a: "1942", m: "bambù", S: "A42", c: "#d9d9d4", t: 48 }, { x: 1395, h: 4.80, L: 4.05, fl: .001, a: "1960", m: "metallo", S: "A60", c: "#aeb6c8", t: 50.667 }, { x: 1700, h: 6.31, L: 5.15, fl: .27, a: "2026", m: "fibra", S: "A26", c: "#ffc22e", t: 53.0 }];
St.A42 = { ...St.R1896, stache: 0, shoe: g(40), shoeF: g(26), shortsLen: .5 }; St.A60 = { ...St.R1960, bib: null }; St.A26 = { ...St.R1968, fem: 0, hair: "", hairC: "#e8c86a", skin: "#f0b98f", skinS: "#d69a70", skinF: "#9c6a49", bib: null, sock: null, shorts: "#0d2a66", shortsS: "#091e4c", shortsF: "#061433", shoe: "#D01C66", shoeF: "#8b1145" };
const POS = [[.20, 12, 0, 74, 84, -24, 10], [.33, -26, 4, 44, 60, -34, 16], [.45, -92, 14, 96, 50, 92, 40], [.56, -160, 6, 44, 24, 40, 20], [.66, -180, 0, 12, 6, 6, 6], [.76, -92, 14, 56, 14, 44, 12], [.88, -30, 4, 40, 40, 14, 50], [1, 38, 6, 66, 66, 52, 58]];
function astista(c, A, u, S, scia) { const HH = 1.86 * MT, up = .605 * HH, Lp = A.L * MT, th0 = Math.asin(2.28 / A.L), base = [A.x, G3 - 4]; let mano, corda;
  const pw = q => { const th = lerp(th0, Math.PI / 2 - .015, chiavi([[.20, 0], [.33, .30], [.45, .62], [.56, .90], [.66, 1]], cl(q, .2, .66))[0]), k = 1 - A.fl * chiavi([[.20, 0], [.33, .62], [.45, 1], [.56, .45], [.66, 0]], cl(q, .2, .66))[0]; return [base[0] - Math.cos(th) * Lp * k, base[1] - Math.sin(th) * Lp * k, k]; };
  if (u < .20) { const k = u / .20, D = Math.cos(th0) * Lp, x = A.x - D - (1 - k) * 210, y = G3; const S0 = 1.46 * MT, hx = x + lerp(16, 0, k), hy = y - lerp(1.02, 2.28, io(cl(k * 1.4 - .4))) * MT, tilt = lerp(-.62, 0, k); const bx = lerp(x + Lp * .80, base[0], io(cl(k * 1.4 - .4))), by = lerp(y - 1.02 * MT - Lp * .42, base[1], io(cl(k * 1.4 - .4))); ombraP(c, x, G3 + 4, 60, .28); runner(c, x, y, HH, u * A.v * 1.5 + .1, S); return { p0: [bx, by], p1: [hx, hy], k: 1 }; }
  const [rot, lean, tn, kn, tf, kf] = chiavi(POS, u); let px, py, bn, bf, asta;
  const bacino = q => { const [mx, my] = pw(q), r = chiavi(POS, q)[0] * Math.PI / 180, pl = up * chiavi([[.20, 1], [.33, .97], [.45, .72], [.56, .80], [.66, 1]], cl(q, .2, .66))[0]; return [mx - Math.sin(r) * pl, my + Math.cos(r) * pl]; };
  if (u <= .66) { [px, py] = bacino(u); const [mx, my, k] = pw(u); asta = { p0: base, p1: [mx, my], k }; }
  else { const P0 = bacino(.66), PA = [A.x + .42 * MT, G3 - (A.h + .30) * MT], P1 = [A.x + 1.55 * MT, G3 - .95 * MT]; if (u < .76) { const q = (u - .66) / .10; px = lerp(P0[0], PA[0], q); py = lerp(P0[1], PA[1], 1 - (1 - q) * (1 - q)); } else { const q = (u - .76) / .24; px = lerp(PA[0], P1[0], q); py = lerp(PA[1], P1[1], q * q); } const q = seg(u, .66, 1), [mx, my] = pw(.66); asta = { p0: [base[0] - 130 * q * q, base[1]], p1: [mx - 260 * q * q, my + 60 * q * q], k: 1 }; }
  const s = lerp(1, -1, io(seg(u, .55, .66))), sx = Math.abs(s) < .16 ? .16 * Math.sign(s || 1) : s, lib = seg(u, .67, .80), a1 = lerp(179, 96, lib); c.save(); c.translate(px, py); c.scale(sx, 1); corpo(c, 0, 0, HH, { rot: sx < 0 ? -rot : rot, lean, tn, kn, an: -20, tf, kf, af: -20, bn: [a1, 4 + 20 * lib], bf: [a1 - 5, 6 + 20 * lib], hd: 0 }, S); c.restore(); return asta; }
function asta(c, a, col, w = 9) { const [x0, y0] = a.p0, [x1, y1] = a.p1, dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), b = l * Math.sqrt(Math.max(0, (1 / (a.k * a.k) - 1) * .42)), n = [dy / l, -dx / l], sgn = -1; c.beginPath(); c.moveTo(x0, y0); c.bezierCurveTo(x0 + dx * .22 + n[0] * b * sgn * 1.15, y0 + dy * .22 + n[1] * b * sgn * 1.15, x0 + dx * .72 + n[0] * b * sgn * 1.15, y0 + dy * .72 + n[1] * b * sgn * 1.15, x1, y1); c.lineWidth = w; c.lineCap = "round"; c.strokeStyle = col; c.stroke(); }
function s7b(c, t) { c.fillStyle = "#1F62E0"; c.fillRect(0, 0, W, H); c.fillStyle = "#2f74f0"; for (let m = 1; m < 10; m += 2) c.fillRect(0, G3 - (m + 1) * MT, W, MT); c.fillStyle = "#163f9c"; c.fillRect(0, G3, W, H - G3); c.fillStyle = "rgba(255,255,255,.8)"; c.fillRect(0, G3, W, 6);
  c.font = "36px AxNarrow"; c.textAlign = "left"; c.textBaseline = "middle"; for (let m = 2; m <= 8; m += 2) { c.fillStyle = "rgba(255,255,255,.75)"; c.fillText(m + " m", 792, G3 - m * MT); }
  AST.forEach((A, i) => { const a = io(seg(t, A.t - .1, A.t + .3)); if (a <= 0) return; const by = G3 - A.h * MT, bx = A.x + .42 * MT, T = 2.35, u = (t - A.t) / T, ok = seg(u, .74, .84); A.v = T; c.save(); c.globalAlpha = a;
    c.fillStyle = "#0d2a66"; c.beginPath(); c.roundRect(A.x + 26, G3 - 58, 196, 60, 14); c.fill(); c.fillStyle = "#e8ecff"; c.fillRect(bx + 22, by - 8, 9, G3 - by); c.fillStyle = ok > 0 ? "#ffc22e" : "#ffffff"; c.fillRect(bx - 74, by - 5, 148, 10); c.restore();
    if (u >= 0 && u < 1.0) { const P = AST_C(c, A, u); } else if (u >= 1) { c.save(); c.globalAlpha = seg(u, 1, 1.12); asta(c, { p0: [A.x - 40, G3 - 4], p1: [A.x - 40, G3 - A.L * MT], k: 1 }, A.c, 10); if (i === 0) { c.fillStyle = "#77776f"; for (let q = 1; q < 8; q++) c.fillRect(A.x - 47, G3 - q * A.L * MT / 8, 14, 5); } c.restore(); }
    c.globalAlpha = a; c.textAlign = "center"; c.fillStyle = "#ffffff"; c.font = "44px AxBlack"; c.textBaseline = "alphabetic"; c.fillText(A.a, A.x + 60, G3 + 60); c.font = "44px AxNarrow"; c.fillText(A.m, A.x + 60, G3 + 110); if (ok > 0) { c.globalAlpha = ok; c.font = "66px AxBlack"; c.fillStyle = "#ffc22e"; const z = 1 + .25 * (1 - ok); c.save(); c.translate(bx + 6, by - 34); c.scale(z, z); c.fillText(A.h.toFixed(2).replace(".", ","), 0, 0); c.restore(); } c.globalAlpha = 1; }); }
function AST_C(c, A, u) { AC.clearRect(0, 0, W, H); const P = astista(AC, A, u, St[A.S]); asta(c, P, A.c, 10); c.drawImage(AF, 0, 0); return P; }
const AF = createCanvas(W, H), AC = AF.getContext("2d");

/* ---------- 8b. Paralimpiadi 2024 ---------- */
function s8p(c, t) { const p = at(t), z = lerp(1, .70, io(seg(t, 59.8, 60.8))), k = io(seg(t, 59.8, 60.9)); stadio(c, t, { cielo: "#0A8073", sole: "#17a08f", velo: "rgba(10,60,80,.25)", pista: "#7F2BD6", spon: 0 });
  const cx = lerp(1190, 1560, k), cy = lerp(GY + 40, GY - 6, k), h = RH * z * (1 + .06 * (1 - k)); const x2 = lerp(200, 1400, io(seg(t, 60, 61.3))), x3 = lerp(-200, 1010, io(seg(t, 60.4, 61.8)));
  if (k > 0) { const hh = RH * .72; ombra(c, x3 - 20, GY + 96, hh, p, .3); const Jg = runner(c, x3 - 64, GY + 62, hh, p, St.GUIDA), J = null; ombra(c, x3 + 20, GY + 96, hh, p, .3); const Jc = runner(c, x3 + 34, GY + 92, hh, p, St.CIECO); c.beginPath(); c.moveTo(...Jg.mano); c.quadraticCurveTo((Jg.mano[0] + Jc.manoF[0]) / 2, Math.max(Jg.mano[1], Jc.manoF[1]) + 34, ...Jc.manoF); c.lineWidth = 7; c.strokeStyle = "#ffc22e"; c.stroke(); }
  if (k > 0) { ombra(c, x2, GY + 40, RH * .72, p, .3); runner(c, x2, GY + 40, RH * .72, p + .25, St.ROGGI); }
  ombraP(c, cx + h * .25, cy + 6, h * .52, .3); sediaCorsa(c, cx, cy, h, p, St.CORSA);
  c.fillStyle = "#04262b"; c.fillRect(150, 640, 26, 80); c.fillRect(640, 640, 26, 80); c.beginPath(); c.roundRect(52, 396, 724, 272, 18); c.fill(); c.strokeStyle = "#d8ff3e"; c.lineWidth = 6; c.stroke(); }

/* ---------- regia ---------- */
function frame(c, t) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
  if (t < 33.7) { c.fillStyle = g(17); c.fillRect(0, 0, W, H); }
  if (t < 8.9) s1(c, t);
  if (t >= 8 && t < 16) { const r = 760 * io(seg(t, 8, 8.8)), q = 760 * (1 - io(seg(t, 15.3, 15.95))); c.save(); c.beginPath(); c.arc(RX, 540, Math.min(r, q), 0, TAU); if (t > 8.9 && t < 15.3) { c.beginPath(); c.rect(0, 0, W, H); } else if (t > 15) { c.save(); gate(c); c.fillStyle = g(8); c.fillRect(P.x, P.y, P.w, P.h); c.restore(); c.beginPath(); c.arc(RX, 540, q, 0, TAU); } c.clip(); s2(c, t); c.restore(); }
  if (t >= 16 && t < 24) s3(c, t);
  if (t >= 24 && t < 28.3) { const y = P.h * io(seg(t, 27.95, 28.25)); c.save(); gate(c); c.translate(0, -y); s4(c, t); c.restore(); if (y > 0) { c.save(); gate(c); c.translate(0, P.h - y); s4b(c, Math.max(28, t)); c.restore(); } }
  if (t >= 28.3 && t < 33.7) s4b(c, Math.min(t, 31.999));
  if (t >= 32 && t < 36) s5(c, t);
  if (t >= 36 && t < 40) s5b(c, t);
  if (t >= 40 && t < 48) s6b(c, t);
  if (t >= 48 && t < 56) { const f = io(seg(t, 48, 48.35)); if (f < 1) quadro(c, 2, true, t); c.save(); c.beginPath(); c.rect(0, H * (1 - f), W, H); c.clip(); s7b(c, t); c.restore(); parola(c, t, "Asta", 48.1, 56); }
  if (t >= 56 && t < 65) { const r = 2200 * io(seg(t, 56, 56.7)); if (r < 2200) { s7b(c, 55.999); c.save(); c.beginPath(); c.arc(RX, 700, r, 0, TAU); c.clip(); s8p(c, t); c.restore(); } else if (t < 64) s8p(c, t); }
  if (t >= 64 && t < 68) { const x = W * io(seg(t, 64, 64.9)); if (x < W) s8p(c, t); c.save(); c.beginPath(); c.rect(0, 0, x, H); c.clip(); s6(c, t - 24); c.restore(); if (x < W) { c.fillStyle = "#37d6ff"; c.fillRect(x - 5, 0, 10, H); } }
  if (t >= 68 && t < 72) s7(c, t - 20);
  if (t >= 72) { if (t < 72.4) s7(c, 51.999); const y = H * (1 - io(seg(t, 72, 72.35))); c.save(); c.beginPath(); c.rect(0, y, W, H); c.clip(); s8(c, t - 16); c.restore(); }
  // testi
  righe(c, ["Come è", "cambiato", "lo sport"], 88, 330, 104, 116, "AxBlack", g(244), -.5, 3.95, t);
  anno(c, t, t < 32.6 ? g(246) : "#ffffff"); const b = g(214), w = "#ffffff";
  CAP(c, ["A Olimpia una gara", "sola: una corsa di", "192 metri. La vince", "Corebo, un cuoco."], 4.25, 8.05, t, b);
  CAP(c, ["Ad Atene i primi", "Giochi moderni:", "241 atleti,", "nessuna donna."], 8.35, 12.1, t, b);
  CAP(c, ["Si corre sulla", "cenere soffice,", "con leggere scarpe", "di tela."], 12.2, 16.05, t, b);
  CAP(c, ["Ad Amsterdam", "le donne entrano", "nell'atletica", "olimpica."], 16.35, 20.1, t, b);
  CAP(c, ["Chi non è allo", "stadio segue le", "gare alla radio", "e le immagina."], 20.2, 24.05, t, b);
  CAP(c, ["Roma: i Giochi", "in diretta TV", "in 18 Paesi", "europei."], 24.35, 28.0, t, b);
  CAP(c, ["Subito dopo, le", "prime Paralimpiadi:", "otto sport, tutti", "in carrozzina."], 28.15, 32.03, t, b);
  CAP(c, ["Dal Messico a colori,", "su una nuova pista", "di gomma."], 32.9, 36.02, t, w); CAP(c, ["Con i materassi soffici", "si salta di schiena:", "nasce il Fosbury."], 36.05, 40.02, t, w);
  if (t >= 48 && t < 56) { CAP(c, ["Cambia il materiale,", "cambia il record."], 48.3, 52.7, t, w); CAP(c, ["La fibra si piega,", "poi restituisce la", "spinta: un metro", "e mezzo in più."], 52.8, 56.05, t, w); }
  CAP(c, ["Parigi, Paralimpiadi:", "4.400 atleti,", "22 sport."], 56.5, 60.1, t, w); CAP(c, ["Carrozzine e lamine in", "carbonio, e una guida", "per chi non vede."], 60.2, 64.1, t, w);
  CAP(c, ["Sensori e", "telecamere", "misurano", "ogni passo."], 64.5, 68.05, t, w);
  CAP(c, ["Dallo stadio al", "telefono: Parigi", "la seguono in", "cinque miliardi."], 68.45, 72.05, t, w);
  righe(c, ["Cambiano gli attrezzi."], 90, 170, 92, 0, "AxBlack", w, 72.6, 99, t); righe(c, ["Cambia chi gioca."], 90, 284, 92, 0, "AxBlack", w, 74, 99, t); righe(c, ["Il gesto resta."], 90, 398, 92, 0, "AxBlack", "#ffc22e", 75.33, 99, t);
  righe(c, ["Studiare Scienze Motorie e Sportive"], 94, 480, 44, 0, "AxSemi", "#c9d3f5", 77.4, 99, t);
}
Object.assign(exports, { frame, W, H, FPS, END, at, createCanvas });
/* copertina: lo stesso passo in tre epoche */
exports.copertina = c => {
  const Y = 965, HH = 850, p = .80, w = W / 3;
  const parte = (k, f) => { c.save(); c.beginPath(); c.rect(k * w, 0, w, H); c.clip(); f(k * w + w / 2 - 22); c.restore(); };
  parte(0, x => { c.fillStyle = g(218); c.fillRect(0, 0, W, H); c.save(); c.scale(1.35, 1.35); c.drawImage(FOLLA, -120, 210); c.restore(); c.fillStyle = g(240); c.fillRect(0, 700, W, 90); c.save(); c.translate(0, 785); c.scale(1.2, 1.2); c.drawImage(CENERE, -300, 0); c.restore(); ombra(c, x, Y, HH, p); runner(c, x, Y, HH, p, St.R1896); c.globalAlpha = .45; c.drawImage(NOISE[1], 0, 0, W, H); c.globalAlpha = 1; });
  parte(1, x => { c.fillStyle = "#1268c4"; c.fillRect(0, 0, W, H); c.fillStyle = "#2a86e6"; c.beginPath(); c.arc(x + 20, 330, 290, 0, TAU); c.fill(); c.save(); c.scale(1.3, 1.3); c.drawImage(TRIB, -300, 335); c.restore(); c.fillStyle = "#ffc22e"; c.fillRect(0, 700, W, 86); c.save(); c.translate(0, 785); c.drawImage(PISTA, -200, 0); c.restore(); ombra(c, x, Y, HH, p); runner(c, x, Y, HH, p, St.R1968); });
  parte(2, x => { c.fillStyle = "#1c2768"; c.fillRect(0, 0, W, H); c.strokeStyle = "#4458ad"; c.lineWidth = 3; for (let i = 0; i < 7; i++) { const y = 785 + 295 * Math.pow(i / 6, 1.6); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } for (let i = -5; i < 6; i++) { c.beginPath(); c.moveTo(x + i * 110, 785); c.lineTo(x + i * 330, 1200); c.stroke(); }
    ombra(c, x, Y, HH, p, .5); const J = runner(c, x, Y, HH, p, { ...St.ROGGI, shorts: "#0d1440", shortsS: "#080d2c", shortsF: "#05081f" }); c.strokeStyle = "#fff"; c.lineWidth = 8; c.beginPath(); PTS.forEach((k, i) => i ? c.lineTo(...J[k]) : c.moveTo(...J[k])); c.stroke(); PTS.forEach(k => { c.fillStyle = "#fff"; c.beginPath(); c.arc(...J[k], 19, 0, TAU); c.fill(); c.fillStyle = "#D01C66"; c.beginPath(); c.arc(...J[k], 10, 0, TAU); c.fill(); }); });
};
