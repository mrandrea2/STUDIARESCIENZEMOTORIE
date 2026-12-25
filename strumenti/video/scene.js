const { createCanvas, GlobalFonts } = require("@napi-rs/canvas");
["AxBlack", "AxBold", "AxSemi", "AxMed", "AxNarrow"].forEach(f => GlobalFonts.registerFromPath(__dirname + "/" + f + ".ttf", f));
const { runner, knee, hipH, STRIDE, mod1, TAU } = require("./run"), St = require("./styles");
const W = 1920, H = 1080, FPS = 30, END = 65.5;
const P = { x: 790, y: 120, w: 1070, h: 820 }, RX = 1330, GY = 840, RH = 600;
const g = v => `rgb(${v},${v},${v})`, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
const io = x => { x = cl(x); return x * x * (3 - 2 * x); }, out = x => 1 - Math.pow(1 - cl(x), 3), inn = x => Math.pow(cl(x), 3), seg = (t, a, b) => cl((t - a) / (b - a));
const rnd = s => { let x = Math.imul(s ^ 0x9E3779B9, 0x85EBCA6B); x ^= x >>> 13; x = Math.imul(x, 0xC2B2AE35); x ^= x >>> 16; return (x >>> 0) / 4294967296; };
const pre = (w, h, f) => { const cv = createCanvas(w, h), c = cv.getContext("2d"); f(c, w, h); return cv; };
const C5 = ["#CF420C", "#D01C66", "#7F2BD6", "#1F62E0", "#0A8073"], NOTTE = "#0C1130";

/* ---------- tempo e fase: un passo ogni terzo di secondo, a tempo con la musica ---------- */
const BASE = 1.5; let vRal = .18, vRew = -.55;
const vel = t => {
  if (t >= 36 && t < 40) return lerp(1, vRal, io(seg(t, 36, 36.35)) * (1 - io(seg(t, 39.3, 39.8))));
  if (t >= 44.6 && t < 47.8) { if (t < 45) return lerp(1, vRew, io(seg(t, 44.6, 45))); if (t < 46.1) return vRew; if (t < 46.3) return lerp(vRew, 0, io(seg(t, 46.1, 46.3))); return lerp(0, 1, io(seg(t, 47.1, 47.6))); }
  return 1;
};
const DT = 1 / 240; let PH = [];
const integra = () => { PH = [0]; for (let i = 1; i <= (END + 1) / DT; i++) PH.push(PH[i - 1] + BASE * vel((i - .5) * DT) * DT); };
const at = t => { const x = cl(t, 0, END + .9) / DT, i = Math.floor(x); return lerp(PH[i], PH[i + 1] ?? PH[i], x - i); };
(function () { // dopo rallentatore e replay la corsa torna esattamente a tempo
  const fix = (get, set, a, b) => { integra(); const d = at(b) - at(a), tgt = Math.round(d * 2) / 2; let lo = get() - .4, hi = get() + .4; for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; set(m); integra(); at(b) - at(a) < tgt ? lo = m : hi = m; } };
  fix(() => vRal, v => vRal = v, 36, 40); fix(() => vRew, v => vRew = v, 44, 48);
})();
const DIST = t => at(t) * STRIDE * RH; // strada percorsa in pixel

/* ---------- testo ---------- */
function righe(c, L, x, y, px, lh, font, col, t0, t1, t) {
  const a = io(seg(t, t0, t0 + .22)) * (1 - io(seg(t, t1 - .18, t1))); if (a <= 0) return;
  c.save(); c.globalAlpha *= a; c.font = `${px}px ${font}`; c.fillStyle = col; c.textAlign = "left"; c.textBaseline = "alphabetic"; L.forEach((r, i) => c.fillText(r, x, y + i * lh)); c.restore();
}
const ANNI = [[4, "1887"], [8, "1896"], [16, "1928"], [24, "1960"], [32, "1968"], [40, "2018"], [48, "2024"]];
function anno(c, t, col) { // contatore a rullo
  let k = -1; ANNI.forEach((a, i) => { if (t >= a[0]) k = i; }); if (k < 0 || t > 56.2) return;
  const cur = ANNI[k][1], prev = k ? ANNI[k - 1][1] : null, px = 214, y = 360, x0 = 82, w = 158;
  c.save(); if (t > 55.9) c.globalAlpha *= 1 - seg(t, 55.9, 56.15); c.font = `${px}px AxBlack`; c.fillStyle = col; c.textBaseline = "alphabetic"; c.textAlign = "center"; c.beginPath(); c.rect(x0 - 10, y - 176, w * 4 + 40, 200); c.clip();
  for (let i = 0; i < 4; i++) { const x = x0 + w * (i + .5), s = out(seg(t, ANNI[k][0] + i * .05, ANNI[k][0] + .5 + i * .05));
    if (prev && prev[i] === cur[i]) c.fillText(cur[i], x, y); else { if (prev && s < 1) c.fillText(prev[i], x, y - s * 215); c.fillText(cur[i], x, y + (1 - s) * 215); } }
  c.restore();
}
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

/* ---------- 1. cronofotografia ---------- */
const CEL = pre(260, 260, (c, w, h) => { c.fillStyle = g(206); c.fillRect(0, 0, w, h); c.strokeStyle = g(172); c.lineWidth = 1.4; for (let x = 0; x <= w; x += 26) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 226); c.stroke(); } for (let y = 18; y < 226; y += 26) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } c.fillStyle = g(150); c.fillRect(0, 226, w, 34); c.fillStyle = g(120); c.fillRect(0, 226, w, 2); });
function s1(c, t) {
  const cw = 260, gx = 10, x0 = P.x, y0 = P.y, hh = (P.h - 20) / 3, zi = 5; // casella che si ingrandisce
  const z = Math.pow(3, io(seg(t, 5.9, 7.9))), cx = x0 + 1 * (cw + gx) + cw / 2, gy = y0 + 1 * (hh + gx) + 230;
  const k = io(seg(t, 5.9, 7.9)), tx = lerp(cx, RX, k), ty = lerp(gy, GY, k);
  c.save(); gate(c, 6 + 20 * k); c.fillStyle = g(18); c.fillRect(P.x, P.y, P.w, P.h); c.translate(tx, ty); c.scale(z, z); c.translate(-cx, -gy);
  const st = Math.floor(t * 3 + 1e-6);
  for (let i = 0; i < 12; i++) { const col = i % 4, r = Math.floor(i / 4), x = x0 + col * (cw + gx), y = y0 + r * (hh + gx);
    if (z > 1.05 && Math.hypot(col - 1, r - 1) > 2.3) continue;
    c.save(); c.beginPath(); c.rect(x, y, cw, hh); c.clip(); c.drawImage(CEL, x, y, cw, hh);
    if (i <= st) { const run = i === zi && t > 5.33, p = run ? at(t) : i / 12 + .02; c.globalAlpha = i === st && t < 4 ? cl((t * 3 - st) * 5 + .2) : 1; ombra(c, x + cw / 2, y + 230, 200, p, .25); runner(c, x + cw / 2, y + 230, 200, p, St.R1896); }
    else { c.fillStyle = "rgba(18,18,18,.72)"; c.fillRect(x, y, cw, hh); }
    if (t > 4 && t < 5.9) { const cur = Math.floor(at(t) * 12) % 12; if (i !== cur) { c.fillStyle = `rgba(18,18,18,${.34 * seg(t, 4, 4.3) * (1 - seg(t, 5.5, 5.9))})`; c.fillRect(x, y, cw, hh); } }
    c.restore(); }
  c.restore();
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
  if (r > 0) { c.save(); c.beginPath(); c.arc(RX, 560, r, 0, TAU); c.clip(); const spon = t > 36 ? 1 : 0; stadio(c, t, { cielo: "#1268c4", sole: "#2a86e6", spon });
    c.fillStyle = "#071638"; c.fillRect(150, 640, 26, 80); c.fillRect(640, 640, 26, 80); c.beginPath(); c.roundRect(52, 396, 724, 272, 18); c.fill(); c.strokeStyle = "#ffc22e"; c.lineWidth = 6; c.stroke();
    if (t > 36.1) { const al = io(seg(t, 36.1, 36.7)) * (1 - io(seg(t, 39.2, 39.7))); if (al > 0) for (let i = 4; i >= 1; i--) { const dp = i * .125, x = RX - dp * STRIDE * RH * .95; const col = ["#ffc22e", "#ff7a2e", "#e8357a", "#8f3fd1"][i - 1]; const M = {}; for (const k of ["skin", "skinS", "skinF", "shirt", "shirtS", "shirtF", "shorts", "shortsS", "shortsF", "shoe", "shoeF", "hairC", "sock"]) M[k] = col; GC.clearRect(0, 0, 640, 760); runner(GC, 320, 700, RH, p - dp, { ...St.R1968, ...M, bib: null, sole: col, eye: col, strap: 0 }); c.save(); c.globalAlpha = al * (1.02 - i * .12); c.drawImage(GHO, x - 320, GY - 700); c.restore(); } }
    c.restore(); }
  if (t > 32) { ombra(c, RX, GY, RH, p, .28 * seg(t, 32.6, 33.2)); runner(c, RX, GY, RH, p, St.R1968); }
}

/* ---------- 6. Sensori 2018 ---------- */
const PTS = ["sh", "hip", "knee", "ank", "toe"];
function s6bg(c, t) { c.fillStyle = NOTTE; c.fillRect(0, 0, W, H); const d = DIST(t); c.strokeStyle = "#27346f"; c.lineWidth = 2.5; for (let i = 0; i < 8; i++) { const y = 730 + 350 * Math.pow(i / 7, 1.7); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } const step = 260, o = d % step; for (let i = -14; i < 26; i++) { const x = i * step - o, X = RX + (x - RX) * 1, X2 = RX + (x - RX) * 2.6; c.beginPath(); c.moveTo(X, 730); c.lineTo(X2, 1080 + 200); c.stroke(); } }
const NUDO = createCanvas(4, 4).getContext("2d");
const giunti = p => runner(NUDO, RX, GY, RH, p, St.ROGGI, { only: 1 });
function s6(c, t) {
  const p = at(t); s6bg(c, t);
  const on = io(seg(t, 41, 41.6)), rep = io(seg(t, 44.5, 44.8)) * (1 - io(seg(t, 47.4, 47.7)));
  // traiettorie: la strada percorsa da anca, ginocchio e caviglia
  const tr = [["hip", "#ffc22e"], ["knee", "#ff5fa0"], ["ank", "#37d6ff"]]; c.lineWidth = 6; c.lineJoin = "round"; c.lineCap = "round";
  if (on > 0) for (const [k, col] of tr) { let prev = null; for (let i = 0; i < 130; i++) { const q = p - i * .01, j = giunti(q)[k], x = j[0] - i * .01 * STRIDE * RH; if (x < 740) break; if (prev) { c.globalAlpha = on * cl((x - 740) / 260) * .9; c.strokeStyle = col; c.beginPath(); c.moveTo(prev[0], prev[1]); c.lineTo(x, j[1]); c.stroke(); } prev = [x, j[1]]; } } c.globalAlpha = 1;
  ombra(c, RX, GY, RH, p, .5); const J = runner(c, RX, GY, RH, p, St.ROGGI);
  if (on > 0) { c.globalAlpha = on; c.strokeStyle = "#ffffff"; c.lineWidth = 5; c.beginPath(); PTS.forEach((k, i) => i ? c.lineTo(...J[k]) : c.moveTo(...J[k])); c.stroke(); PTS.forEach(k => { c.fillStyle = "#ffffff"; c.beginPath(); c.arc(J[k][0], J[k][1], 12, 0, TAU); c.fill(); c.fillStyle = "#D01C66"; c.beginPath(); c.arc(J[k][0], J[k][1], 6.5, 0, TAU); c.fill(); });
    const a1 = Math.atan2(J.hip[1] - J.knee[1], J.hip[0] - J.knee[0]), a2 = Math.atan2(J.ank[1] - J.knee[1], J.ank[0] - J.knee[0]); c.strokeStyle = "#ffc22e"; c.lineWidth = 7; c.beginPath(); let da = a2 - a1; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU; c.arc(J.knee[0], J.knee[1], 46, a1, a1 + da, da < 0); c.stroke();
    // dati a destra: sono quelli veri dell'animazione
    const al = on * (1 - rep); if (al > 0) { c.globalAlpha = al; c.textAlign = "left"; c.textBaseline = "alphabetic"; [[330, Math.round(180 - Math.abs(da) * 180 / Math.PI) + "°", "al ginocchio", "#ffc22e"], [520, "180", "passi al minuto", "#ffffff"], [690, "0,20 s", "contatto a terra", "#37d6ff"]].forEach(([y, a, b, col], i) => { if (i && t < 41.6 + i * .33) return; c.fillStyle = col; c.font = "84px AxBlack"; c.fillText(a, 1548, y); c.fillStyle = "#c9d3f5"; c.font = "42px AxNarrow"; c.fillText(b, 1551, y + 46); }); }
    c.globalAlpha = 1; }
  if (rep > 0) { // replay: la stessa azione, avanti e indietro
    c.globalAlpha = rep; const x = 960, y = 150, w = 760, h = 770, l = 90; c.strokeStyle = "#ffffff"; c.lineWidth = 10; c.lineCap = "butt"; [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].forEach(([a, b, u, v]) => { c.beginPath(); c.moveTo(a + l * u, b); c.lineTo(a, b); c.lineTo(a, b + l * v); c.stroke(); });
    const by = 980, k = cl((at(t) - at(44.6) + 1) / 1.35); c.fillStyle = "#3a4a8f"; c.beginPath(); c.roundRect(x, by, w, 16, 8); c.fill(); c.fillStyle = "#ffc22e"; c.beginPath(); c.roundRect(x, by, w * k, 16, 8); c.fill(); c.beginPath(); c.arc(x + w * k, by + 8, 20, 0, TAU); c.fill(); c.globalAlpha = 1; }
}

/* ---------- 7. Telefoni 2024 ---------- */
const CUORE = (c, x, y, s, col) => { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(0, 14); c.bezierCurveTo(-26, -6, -14, -24, 0, -11); c.bezierCurveTo(14, -24, 26, -6, 0, 14); c.fillStyle = col; c.fill(); c.restore(); };
const PHW = 470, PHH = 960, PHX = RX - PHW / 2, PHY = 60;
const SFONDI = [["#1268c4", "#d6481d"], ["#7F2BD6", "#1F62E0"], ["#D01C66", "#ffc22e"], ["#0A8073", "#CF420C"], ["#CF420C", "#7F2BD6"], ["#1F62E0", "#0A8073"]];
const STL = [St.ROGGI, St.R1968, St.R1896, St.ROGGI, St.R1928, St.R1960];
function telefono(c, t, i, full) {
  const p = at(t); c.fillStyle = "#05070f"; c.beginPath(); c.roundRect(PHX - 16, PHY - 16, PHW + 32, PHH + 32, 74); c.fill(); c.save(); c.beginPath(); c.roundRect(PHX, PHY, PHW, PHH, 58); c.clip();
  if (full) stadio(c, t, { cielo: "#2b1a78", velo: "rgba(43,26,120,.35)", pista: "#1F62E0", spon: 1 }); else { const [a, b] = SFONDI[i % 6]; c.fillStyle = a; c.fillRect(PHX, PHY, PHW, PHH); c.fillStyle = b; c.fillRect(PHX, 712, PHW, 400); c.fillStyle = "rgba(255,255,255,.85)"; c.fillRect(PHX, 712, PHW, 8); c.fillRect(PHX, 872, PHW, 10); }
  ombra(c, RX, GY, RH, p, .3); runner(c, RX, GY, full ? RH : 640, p + (full ? 0 : (i * 5 % 12) / 12), full ? St.ROGGI : STL[i % 6]);
  if (full) { const n = Math.floor(t * 3); for (let k = n - 8; k <= n; k++) { const b = k / 3, a = t - b; if (a < 0 || a > 2.4 || b < 48.8) continue; const x = PHX + PHW - 78 + (k % 2 ? 30 : -30) + Math.sin(a * 3 + k) * 16, y = 880 - a * 270; c.globalAlpha = cl(a * 6) * (1 - seg(a, 1.6, 2.4)); CUORE(c, x, y, 1.9 + rnd(k) * .7, ["#ff4d7d", "#ffc22e", "#ffffff"][Math.floor(rnd(k + 9) * 3)]); } c.globalAlpha = 1;
    for (let k = 0; k < 4; k++) { const b = 49 + k * .667, a = t - b; if (a < 0) continue; const y = 965 - (Math.min(3, Math.floor((t - 49) / .667)) - k) * 74 + (1 - out(cl(a * 4))) * 40; if (y < 700) continue; c.globalAlpha = cl(a * 5) * .95; c.fillStyle = TINTE[k * 2 % 8]; c.beginPath(); c.arc(PHX + 54, y, 24, 0, TAU); c.fill(); c.fillStyle = "rgba(255,255,255,.94)"; c.beginPath(); c.roundRect(PHX + 90, y - 26, [190, 130, 220, 160][k], 52, 26); c.fill(); c.fillStyle = "#8793c4"; c.beginPath(); c.roundRect(PHX + 112, y - 6, [146, 86, 176, 116][k], 12, 6); c.fill(); } c.globalAlpha = 1; }
  c.fillStyle = "#05070f"; c.beginPath(); c.roundRect(RX - 62, PHY + 18, 124, 30, 15); c.fill(); c.restore();
}
const CACHE = new Map();
function s7(c, t) {
  if (t < 48.7) { s6(c, t); }
  const f = io(seg(t, 48, 48.65)); if (f < 1) { c.save(); c.beginPath(); c.rect(0, 0, W, H); const yy = lerp(1100, 0, f); c.restore(); }
  c.fillStyle = "#D01C66"; c.save(); c.globalAlpha = 1; c.beginPath(); c.rect(0, H - H * f, W, H * f); c.fill(); c.restore();
  const z = Math.exp(Math.log(.30) * io(seg(t, 51.4, 53.6))), oy = lerp(1100, 0, out(seg(t, 48.1, 48.8)));
  c.save(); c.translate(RX, 540 + oy); c.scale(z, z); c.translate(-RX, -540);
  if (t > 51.5) { let n = 0; for (let r = -2; r <= 2; r++) for (let q = -3; q <= 4; q++) { if (!q && !r) continue; const i = (q + 4) + (r + 2) * 9, D = Math.max(Math.abs(q), Math.abs(r)), b = 51.6 + D * .333 + rnd(i) * .25, k = out(seg(t, b, b + .3)) * io(seg(RX + (q * 545 - 251) * z, 715, 760)); if (k <= .01) continue; c.save(); c.translate(q * 545, r * 1050 + (q % 2 ? 260 : 0)); c.translate(RX, 540); c.scale(k, k); c.translate(-RX, -540); telefono(c, t, i, false); c.restore(); } }
  telefono(c, t, 0, true); c.restore();
}

/* ---------- 8. Cinque corsie ---------- */
const FIN = ["R1896", "R1928", "R1960", "R1968", "ROGGI"];
function s8(c, t) {
  c.fillStyle = NOTTE; c.fillRect(0, 0, W, H); const p = at(t);
  for (let i = 0; i < 5; i++) { const y0 = 560 + i * 104, b = 56 + i * .3333, k = out(seg(t, b, b + .55)); if (k <= 0) continue; c.fillStyle = C5[i]; c.fillRect(0, y0, W * k, 105); }
  c.fillStyle = "rgba(255,255,255,.9)"; for (let i = 0; i < 6; i++) { const k = out(seg(t, 56 + i * .3333, 56.55 + i * .3333)); c.fillRect(0, 558 + i * 104, W * k, 5); }
  for (let i = 0; i < 5; i++) { const y = 560 + i * 104 + 74, b = 56.2 + i * .3333, k = out(seg(t, b, b + .9)), X = 1660 - i * 318, h = 356; if (k <= 0) continue; const x = lerp(-300, X, k) + 26 * Math.sin(t * .9 + i * 1.9); ombra(c, x, y, h, p, .3); runner(c, x, y, h, p, St[FIN[i]]); }
}

/* ---------- regia ---------- */
function frame(c, t) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
  if (t < 33.7) { c.fillStyle = g(17); c.fillRect(0, 0, W, H); }
  if (t < 8.9) s1(c, t);
  if (t >= 8 && t < 16) { const r = 760 * io(seg(t, 8, 8.8)), q = 760 * (1 - io(seg(t, 15.3, 15.95))); c.save(); c.beginPath(); c.arc(RX, 540, Math.min(r, q), 0, TAU); if (t > 8.9 && t < 15.3) { c.beginPath(); c.rect(0, 0, W, H); } else if (t > 15) { c.save(); gate(c); c.fillStyle = g(8); c.fillRect(P.x, P.y, P.w, P.h); c.restore(); c.beginPath(); c.arc(RX, 540, q, 0, TAU); } c.clip(); s2(c, t); c.restore(); }
  if (t >= 16 && t < 24) s3(c, t);
  if (t >= 24 && t < 33.7) { if (t < 32) s4(c, t); else { s4(c, 31.999); s5(c, t); } } else if (t >= 32 && t < 40) s5(c, t);
  if (t >= 40 && t < 48) { const x = W * io(seg(t, 40, 41)); if (x < W) s5(c, Math.min(t, 40)); c.save(); c.beginPath(); c.rect(0, 0, x, H); c.clip(); s6(c, t); c.restore(); if (x < W) { c.fillStyle = "#37d6ff"; c.fillRect(x - 5, 0, 10, H); } }
  if (t >= 48 && t < 56) s7(c, t);
  if (t >= 56) { if (t < 57.9) { s7(c, 55.999); } const y = H * (1 - io(seg(t, 56, 56.35))); c.save(); c.beginPath(); c.rect(0, y, W, H); c.clip(); s8(c, t); c.restore(); }
  // testi
  righe(c, ["Come abbiamo", "imparato", "a guardare", "lo sport"], 90, 330, 67, 88, "AxBlack", g(244), -.5, 3.95, t);
  anno(c, t, t < 32.6 ? g(246) : "#ffffff");
  const b = g(214);
  CAP(c, ["La fotografia", "ferma la corsa,", "un istante", "alla volta."], 4.25, 8.05, t, b);
  CAP(c, ["Ad Atene i primi", "Giochi moderni:", "241 atleti,", "nessuna donna."], 8.35, 12.1, t, b);
  CAP(c, ["Chi non è allo", "stadio li segue", "sui giornali."], 12.2, 16.05, t, b);
  CAP(c, ["La radio porta lo", "sport in casa.", "Chi ascolta", "lo immagina."], 16.35, 20.1, t, b);
  CAP(c, ["Ad Amsterdam", "le donne entrano", "nell'atletica", "olimpica."], 20.2, 24.05, t, b);
  CAP(c, ["Roma: i Giochi", "in diretta TV", "in 18 Paesi", "europei."], 24.35, 28.1, t, b);
  CAP(c, ["Lo stadio adesso", "è anche il salotto", "di casa."], 28.2, 32.05, t, b);
  const T5 = "#ffffff"; righe(c, ["Dal Messico in diretta,", "e finalmente a colori."], 92, 440, 0, 0, "AxSemi", T5, 0, 0, t);
  CAP5(c, ["Dal Messico i Giochi", "arrivano in diretta", "e a colori."], 32.9, 36.1, t); CAP5(c, ["Il rallentatore svela", "il gesto. Gli sponsor", "pagano lo spettacolo."], 36.2, 40.2, t);
  CAP(c, ["Sensori e", "telecamere", "misurano", "ogni passo."], 40.6, 44.1, t, "#ffffff");
  CAP(c, ["Ai Mondiali di", "calcio arriva il", "VAR: l'arbitro", "rivede l'azione."], 44.2, 48.05, t, "#ffffff");
  CAP(c, ["Ogni telefono", "è uno stadio:", "si guarda, si filma,", "si commenta."], 48.5, 52.1, t, "#ffffff");
  CAP(c, ["Cinque miliardi", "di persone", "seguono i Giochi", "di Parigi."], 52.2, 56.05, t, "#ffffff");
  righe(c, ["Cambiano gli schermi."], 90, 190, 108, 0, "AxBlack", "#ffffff", 56.7, 99, t); righe(c, ["Il gesto resta."], 90, 318, 108, 0, "AxBlack", "#ffc22e", 58.7, 99, t);
  righe(c, ["Studiare Scienze Motorie e Sportive"], 94, 420, 46, 0, "AxSemi", "#c9d3f5", 61.4, 99, t);
}
function CAP5(c, L, a, b, t) { righe(c, L, 92, 470, 61, 74, "AxSemi", "#ffffff", a, b, t); }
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
