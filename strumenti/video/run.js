// Corridore di profilo: angoli articolari realistici, altezza del bacino ricavata dall'appoggio.
const rad = d => d * Math.PI / 180, TAU = Math.PI * 2, mod1 = p => ((p % 1) + 1) % 1;
function spline(keys) { // Hermite periodica
  const n = keys.length, T = i => keys[((i % n) + n) % n][0] + Math.floor(i / n), V = i => keys[((i % n) + n) % n][1];
  const m = i => (V(i + 1) - V(i - 1)) / (T(i + 1) - T(i - 1));
  return p => { p = mod1(p); let i = 0; while (i < n - 1 && keys[i + 1][0] <= p) i++; if (p < keys[0][0]) i = -1;
    const h = T(i + 1) - T(i), s = (p - T(i)) / h, s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * V(i) + (s3 - 2 * s2 + s) * h * m(i) + (-2 * s3 + 3 * s2) * V(i + 1) + (s3 - s2) * h * m(i + 1); };
}
const thigh = spline([[0, 27], [.08, 21], [.16, 8], [.24, -10], [.31, -23], [.38, -26], [.47, -14], [.57, 14], [.67, 42], [.76, 56], [.85, 52], [.93, 38]]);
const knee = spline([[0, 17], [.07, 34], [.14, 40], [.22, 30], [.30, 17], [.36, 30], [.44, 66], [.53, 100], [.61, 112], [.70, 98], [.79, 66], [.88, 28], [.95, 14]]);
const ankle = spline([[0, 4], [.08, 14], [.16, 22], [.23, 10], [.30, -20], [.36, -26], [.45, -12], [.58, 2], [.72, 6], [.88, 6]]); // + flessione dorsale
const L = { th: .245, sh: .246, tr: .30, ua: .172, fa: .148, nk: .05 };
const add = (a, b) => [a[0] + b[0], a[1] + b[1]], dir = (a, l) => [Math.sin(a) * l, Math.cos(a) * l]; // a=0 giù, + avanti
const SOLE = [[-.050, .034], [.0, .036], [.066, .037], [.108, .030]];
function leg(p, blade) {
  const q = mod1(p), t = rad(thigh(p)), k = rad(Math.max(4, knee(p))), s = t - k, f = s + Math.PI / 2 + rad(blade ? 2 + 6 * Math.max(0, Math.sin(q / .3 * Math.PI)) * (q < .3) : ankle(p));
  const K = dir(t, L.th), A = add(K, dir(s, L.sh)); // rispetto all'anca, y in giù
  const u = [Math.sin(f), Math.cos(f)], v = [-u[1], u[0]]; // u: tallone→punta, v: verso la suola
  const pitch = Math.atan2(-u[1], u[0]), mtp = !blade && q > .12 && q < .37 ? Math.max(0, Math.min(rad(42), -pitch)) * Math.min(1, (.37 - q) / .05) : 0;
  return { t, k, s, f, K, A, u, v, mtp, pt: (x, y) => [A[0] + u[0] * x + v[0] * y, A[1] + u[1] * x + v[1] * y] };
}
function legA(td, kd, ad = 0) { const t = rad(td), k = rad(kd), s = t - k, f = s + Math.PI / 2 + rad(ad), K = dir(t, L.th), A = add(K, dir(s, L.sh)), u = [Math.sin(f), Math.cos(f)], v = [-u[1], u[0]];
  return { t, k, s, f, K, A, u, v, mtp: 0, pt: (x, y) => [A[0] + u[0] * x + v[0] * y, A[1] + u[1] * x + v[1] * y] }; }
const low = l => Math.max(...SOLE.map(q => { if (q[0] <= .066 || !l.mtp) return l.pt(q[0], q[1])[1]; const X = q[0] - .062, Y = q[1] - .037; return l.pt(.062 + X * Math.cos(l.mtp) + Y * Math.sin(l.mtp), .037 - X * Math.sin(l.mtp) + Y * Math.cos(l.mtp))[1]; }));
// altezza del bacino: in appoggio il punto più basso del piede sta a terra, in volo arco dolce
const HN = 240, mkHT = bl => {
  const raw = []; for (let i = 0; i < HN; i++) { const p = i / HN; raw.push(Math.max(low(leg(p, bl)), low(leg(p + .5)))); }
  const st = i => { const p = mod1(i / HN), q = mod1(p + .5); return p < .30 || q < .30; };
  const out = raw.slice(); const h0 = raw[Math.round(.30 * HN)], h1 = raw[Math.round(.5 * HN)];
  for (let i = 0; i < HN; i++) { const p = mod1(i / HN) % .5; if (p > .30) { const s = (p - .30) / .20; out[i] = h0 + (h1 - h0) * s + .030 * 4 * s * (1 - s); } }
  let a = out; for (let k = 0; k < 3; k++) a = a.map((_, i) => { let s = 0, w = 0; for (let j = -6; j <= 6; j++) { const g = 7 - Math.abs(j); s += a[(i + j + HN) % HN] * g; w += g; } return s / w; });
  return a;
}, HT0 = mkHT(false), HT1 = mkHT(true);
const hipH = (p, bl) => { const HT = bl ? HT1 : HT0, x = mod1(p) * HN, i = Math.floor(x), f = x - i; return HT[i % HN] * (1 - f) + HT[(i + 1) % HN] * f; };
// velocità del suolo (altezze per ciclo): velocità media del piede in appoggio
const STRIDE = (() => { const a = leg(.04).pt(.05, .036)[0], b = leg(.26).pt(.05, .036)[0]; return (a - b) / .22; })();

function smooth(c, P, close = true) { // curva morbida per i punti
  const n = P.length; c.moveTo(P[0][0], P[0][1]);
  for (let i = 0; i < (close ? n : n - 1); i++) { const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n], k = .17;
    c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k, p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k, p2[0], p2[1]); }
  if (close) c.closePath();
}
function limb(c, a, b, prof, fill, shade) { // prof: [t, davanti, dietro]
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, d = [dx / l, dy / l], n = [d[1], -d[0]];
  const at = (t, o) => [a[0] + dx * t + n[0] * o, a[1] + dy * t + n[1] * o];
  const F = prof.map(q => at(q[0], q[1])), B = prof.map(q => at(q[0], -q[2])).reverse();
  c.beginPath(); smooth(c, [...F, ...B]); c.fillStyle = fill; c.fill(); if (INC) { c.lineWidth = .0065; c.strokeStyle = INC; c.stroke(); }
  if (shade) { const M = prof.map(q => at(q[0], -q[2] * .15 + q[1] * .12)); c.beginPath(); smooth(c, [...M, ...B]); c.fillStyle = shade; c.fill(); }
}
let INC = null;
const P_TH = [[-.05, .040, .046], [.12, .056, .060], [.38, .056, .054], [.7, .043, .038], [.95, .034, .029], [1.04, .026, .024]];
const P_SH = [[-.05, .026, .024], [.04, .032, .031], [.26, .030, .047], [.52, .025, .036], [.82, .018, .019], [1.04, .015, .019]];
const P_UA = [[-.10, .018, .018], [.06, .030, .030], [.4, .029, .028], [.9, .022, .021], [1.04, .016, .016]];
const P_FA = [[-.05, .018, .018], [.16, .024, .024], [.55, .020, .019], [.95, .014, .013], [1.04, .010, .010]];
const knob = (c, l, K, sk, sh) => { const m = l.t - l.k / 2, f = [Math.cos(m), -Math.sin(m)]; c.beginPath(); c.ellipse(K[0] + f[0] * .002, K[1] + f[1] * .002, .033, .031, 0, 0, TAU); c.fillStyle = sk; c.fill(); if (sh) { c.beginPath(); c.ellipse(K[0] - f[0] * .020, K[1] - f[1] * .020, .010, .024, -m, 0, TAU); c.fillStyle = sh; c.fill(); } };
const short = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

function drawLeg(c, l, o, S, far) {
  const H = o, K = add(o, l.K), A = add(o, l.A), pt = (x, y) => add(o, l.pt(x, y));
  const sk = far ? S.skinF : S.skin, sh = far ? null : S.skinS, shoe = far ? S.shoeF : S.shoe;
  if (S.blade && !far) { // protesi da corsa: invaso sotto il ginocchio e lamina elastica
    const m = short(K, A, .40); limb(c, H, K, P_TH, sk, sh);
    limb(c, K, short(K, A, .46), [[-.06, .030, .028], [.1, .036, .038], [.6, .034, .040], [1, .024, .026]], S.socket, S.socketS);
    const lx = A[0] - K[0], ly = A[1] - K[1], q = Math.hypot(lx, ly), d = [lx / q, ly / q], n = [d[1], -d[0]];
    const g = (t, w) => [K[0] + lx * t + n[0] * w, K[1] + ly * t + n[1] * w], toe = pt(.085, .032), toe2 = pt(.03, .036);
    c.beginPath(); const s0 = g(.40, -.010); c.moveTo(s0[0], s0[1]); const c1 = g(.60, -.020), c2 = g(.84, -.062), m1 = g(1.06, -.034);
    c.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], m1[0], m1[1]); { const m2 = g(1.17, -.018); c.quadraticCurveTo(m2[0], m2[1], toe[0], toe[1]); }
    c.lineWidth = .025; c.lineCap = "round"; c.lineJoin = "round"; c.strokeStyle = S.bladeC; c.stroke();
    if (S.shortsLen) shorts(c, H, K, S, far); return;
  }
  limb(c, K, A, P_SH, sk, sh);
  if (S.sock) limb(c, short(K, A, .80), A, [[0, .021, .022], [1.05, .019, .021]], S.sock);
  limb(c, H, K, P_TH, sk, sh); knob(c, l, K, sk, sh);
  // scarpa: l'avampiede si piega quando il tallone si alza in appoggio
  const up = [[-.026, -.020], [-.046, -.004], [-.053, .018], [-.049, .034]], bend = l.mtp || 0;
  const F = (x, y) => { if (x <= .062 || !bend) return pt(x, y); const X = x - .062, Y = y - .037, cs = Math.cos(bend), sn = Math.sin(bend); return pt(.062 + X * cs + Y * sn, .037 - X * sn + Y * cs); };
  const poly = [...up.map(q => pt(...q)), pt(-.01, .036), pt(.03, .036), F(.066, .037), F(.098, .035), F(.112, .024), F(.098, .010), F(.064, -.002), pt(.032, -.014), pt(.018, -.030), pt(-.01, -.030)];
  c.beginPath(); smooth(c, poly); c.fillStyle = shoe; c.fill(); if (INC) { c.lineWidth = .0065; c.strokeStyle = INC; c.stroke(); }
  if (!far && S.sole) { c.beginPath(); const so = [pt(-.049, .033), pt(.0, .036), pt(.045, .036), F(.07, .037), F(.104, .030)]; c.moveTo(...so[0]); so.slice(1).forEach(q => c.lineTo(...q)); c.lineWidth = .009; c.lineCap = "round"; c.lineJoin = "round"; c.strokeStyle = S.sole; c.stroke(); }
  if (S.shortsLen) shorts(c, H, K, S, far);
}
function shorts(c, H, K, S, far) {
  const e = S.shortsLen, w = S.loose || 1, pr = [[-.10, .046, .056], [.1, .062 * w, .066 * w], [e * .6, .063 * w, .064 * w], [e, .062 * w, .062 * w]];
  const dx = K[0] - H[0], dy = K[1] - H[1], l = Math.hypot(dx, dy), n = [dy / l, -dx / l], at = (t, o) => [H[0] + dx * t + n[0] * o, H[1] + dy * t + n[1] * o];
  c.beginPath(); const F = pr.map(q => at(q[0], q[1])), B = pr.map(q => at(q[0], -q[2])).reverse();
  c.moveTo(...F[0]); F.slice(1).forEach(q => c.lineTo(...q)); B.forEach(q => c.lineTo(...q)); c.closePath(); c.lineJoin = "round"; c.lineWidth = .012; c.fillStyle = c.strokeStyle = far ? S.shortsF : S.shorts; c.fill(); c.stroke();
  if (!far && S.shortsS) { c.beginPath(); const M = pr.map(q => at(q[0], -q[2] * .1)); c.moveTo(...M[0]); M.slice(1).forEach(q => c.lineTo(...q)); B.forEach(q => c.lineTo(...q)); c.closePath(); c.fillStyle = S.shortsS; c.fill(); }
  if (S.hem) { c.beginPath(); c.moveTo(...at(e - .03, .060 * w)); c.lineTo(...at(e - .03, -.060 * w)); c.lineWidth = .012; c.strokeStyle = far ? S.hemF || S.hem : S.hem; c.stroke(); }
}
function drawArm(c, S0, p, S, far) {
  let a, e; if (Array.isArray(p)) [a, e] = [rad(p[0]), rad(p[1])];
  else if (p && p.mano) { const l1 = L.ua, l2 = L.fa + .02, dx = p.mano[0] - S0[0], dy = p.mano[1] - S0[1], d = Math.min(l1 + l2 - .002, Math.max(.06, Math.hypot(dx, dy))), q = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))); a = Math.atan2(dx, dy) - q; e = Math.PI - Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2)))); }
  else { const s = Math.cos(TAU * (p + .28)); a = rad(-12 + 42 * s + (s > 0 ? 4 : 0)); e = rad(98 + 14 * Math.cos(TAU * (p + .30))); }
  const E = add(S0, dir(a, L.ua)), W = add(E, dir(a + e, L.fa)), hd = [Math.sin(a + e), Math.cos(a + e)];
  const sk = far ? S.skinF : S.skin, sh = far ? null : S.skinS;
  limb(c, S0, E, P_UA, sk, sh); limb(c, E, W, P_FA, sk, sh);
  const h = add(W, [hd[0] * .018, hd[1] * .018]); c.save(); c.translate(...h); c.rotate(Math.atan2(hd[1], hd[0])); c.beginPath(); c.roundRect(-.024, -.024, .056, .047, .021); c.fillStyle = sk; c.fill();
  if (sh) { c.beginPath(); c.moveTo(-.004, -.006); c.quadraticCurveTo(.018, -.012, .024, .002); c.lineWidth = .009; c.lineCap = 'round'; c.strokeStyle = sh; c.stroke(); } c.restore();
  if (S.sleeve) limb(c, S0, short(S0, E, S.sleeve), [[-.25, .024, .026], [.2, .038, .038], [1, .040, .040]], far ? S.shirtF : S.shirt, far ? null : S.shirtS);
  return { E, W };
}
/* c: contesto · x,y: punto a terra sotto il bacino (px) · H: statura (px) · p: fase del ciclo */
function runner(c, x, y, H, p, S, opt = {}) {
  const N = leg(p, S.blade), F = leg(p + .5), h = hipH(p, S.blade), lean = rad(8 + 1.6 * Math.cos(TAU * 2 * (p - .1)));
  c.save(); c.translate(x, y); c.scale(H, H); const J = disegna(c, [0, -h], lean, N, F, p + .5, p, S, lean * .35, p, opt.only); c.restore(); J.kneeDeg = knee(p);
  for (const k in J) if (Array.isArray(J[k])) J[k] = [x + J[k][0] * H, y + J[k][1] * H]; return J;
}
/* figura in posa libera. x,y: bacino (px) · P: rot rotazione del corpo, lean busto, tn,kn,an gamba vicina, tf,kf,af lontana, bn e bf braccia ([spalla, gomito] o {mano:[x,y]}), hd testa */
function corpo(c, x, y, H, P, S) {
  c.save(); c.translate(x, y); c.rotate(rad(P.rot || 0)); c.scale(H, H);
  const J = disegna(c, [0, 0], rad(P.lean || 0), legA(P.tn, P.kn, P.an), legA(P.tf, P.kf, P.af), P.bn, P.bf, S, rad(P.hd ?? (P.lean || 0) * .35), P.fase || 0, false, P); c.restore();
  const r = rad(P.rot || 0), cs = Math.cos(r), sn = Math.sin(r); for (const k in J) if (Array.isArray(J[k])) { const [a, b] = J[k]; J[k] = [x + (a * cs - b * sn) * H, y + (a * sn + b * cs) * H]; } return J;
}
function disegna(c, o, lean, N, F, bn, bf, S, hrot, p, only, P = {}) {
  INC = S.inc || null;
  const up = q => [Math.sin(lean) * q, -Math.cos(lean) * q], fr = [Math.cos(lean), Math.sin(lean)];
  const T = (a, b) => { const u = up(a); return [o[0] + u[0] + fr[0] * b, o[1] + u[1] + fr[1] * b]; };
  const Sh = T(L.tr - .025, .002), J = { hip: o, knee: add(o, N.K), ank: add(o, N.A), toe: add(o, N.pt(.1, .03)), heel: add(o, N.pt(-.05, .034)), knF: add(o, F.K), anF: add(o, F.A), toF: add(o, F.pt(.1, .03)), sh: Sh, test: T(L.tr + .1, .036) };
  if (only) return J;
  const lineaC = () => { if (INC) { c.lineWidth = .0065; c.strokeStyle = INC; c.stroke(); } };
  J.manoF = drawArm(c, T(L.tr - .03, .012), bf, S, true).W; if (P.traBraccia) P.traBraccia(c, J);
  if (!P.nogambe) drawLeg(c, F, [o[0] + .006, o[1]], S, true); if (P.traGambe) P.traGambe(c, J);
  const nb = T(L.tr - .01, .012), ht = T(L.tr + .098, .036); limb(c, nb, T(L.tr + .07, .024), [[-.2, .036, .036], [.5, .030, .030], [1.1, .030, .030]], S.skin, S.skinS); head(c, ht, hrot, S, p);
  if (!P.nogambe) drawLeg(c, N, o, S, false);
  const V = S.fem ? .92 : 1, front = [[-.035, .050], [.05, .054], [.13, .052 * V], [.20, .066], [.255, .056], [L.tr - .002, .024]], back = [[L.tr + .004, -.026], [.25, -.058], [.17, -.056], [.09, -.046], [.02, -.058], [-.035, -.060]];
  c.beginPath(); smooth(c, [...front, ...back].map(q => T(q[0], q[1]))); c.fillStyle = S.shirt; c.fill(); lineaC();
  if (S.shirtS) { c.beginPath(); smooth(c, [[-.035, -.012], [.06, -.010], [.15, -.014], [.23, -.016], [L.tr - .02, -.018], ...back].map(q => T(q[0], q[1]))); c.fillStyle = S.shirtS; c.fill(); }
  if (S.band) { c.save(); c.beginPath(); smooth(c, [...front, ...back].map(q => T(q[0], q[1]))); c.clip(); c.beginPath(); c.moveTo(...T(S.band[1], -.1)); c.lineTo(...T(S.band[1], .1)); c.lineWidth = S.band[2]; c.strokeStyle = S.band[0]; c.stroke(); c.restore(); }
  c.beginPath(); smooth(c, [[-.066, .050], [-.02, .070], [.034, .056], [.036, -.056], [-.02, -.074], [-.066, -.056]].map(q => T(q[0], q[1]))); c.fillStyle = S.shorts; c.fill();
  if (S.shortsS) { c.beginPath(); smooth(c, [[-.066, -.018], [-.02, -.014], [.034, -.012], [.036, -.056], [-.02, -.074], [-.066, -.056]].map(q => T(q[0], q[1]))); c.fillStyle = S.shortsS; c.fill(); }
  if (S.bib) { c.save(); c.translate(...T(.135, .004)); c.rotate(lean); c.fillStyle = S.bib[0]; c.fillRect(-.040, -.034, .080, .066); if (S.bib[2]) { c.fillStyle = S.bib[1]; c.font = '.052px AxBlack'; c.textAlign = "center"; c.textBaseline = "middle"; c.save(); c.scale(.78, 1); c.fillText(S.bib[2], 0, .002); c.restore(); } c.restore(); }
  if (S.strap) { c.beginPath(); c.ellipse(...T(L.tr - .035, .004), .030, .036, lean, 0, TAU); c.fillStyle = S.skin; c.fill(); }
  if (P.primaBraccio) P.primaBraccio(c, J); J.mano = drawArm(c, Sh, bn, S, false).W; INC = null; return J;
}
function head(c, at, rot, S, p) {
  c.save(); c.translate(...at); c.rotate(rot); c.scale(1.12, 1.12); const bob = Math.sin(TAU * 2 * (p - .05));
  if (S.hair === "pony") { c.save(); c.translate(-.050, -.030); c.rotate(-.25 + .35 * bob); c.beginPath(); c.moveTo(.01, -.016); c.bezierCurveTo(-.05, -.030, -.10, .0, -.115, .035); c.bezierCurveTo(-.08, .030, -.04, .030, .008, .016); c.closePath(); c.fillStyle = S.hairC; c.fill(); c.restore(); }
  if (S.hair === "afro") { c.beginPath(); c.arc(-.012, -.026, .078, 0, TAU); c.fillStyle = S.hairC; c.fill(); }
  // profilo: fronte, naso, labbra, mento, mandibola, nuca
  const f = [[.030, -.068], [.047, -.046], [.049, -.022], [.052, -.012], [.066, .006], [.053, .014], [.055, .024], [.051, .031], [.052, .040], [.046, .056], [.028, .062], [.004, .046], [-.026, .036], [-.048, .016], [-.056, -.020], [-.046, -.054], [-.012, -.074]];
  c.beginPath(); smooth(c, f); c.fillStyle = S.skin; c.fill(); if (INC) { c.lineWidth = .006; c.strokeStyle = INC; c.stroke(); }
  if (S.skinS) { c.beginPath(); smooth(c, [[-.004, .02], [.022, .044], [.046, .056], [.028, .062], [.004, .046], [-.026, .036], [-.048, .016], [-.03, .0]]); c.fillStyle = S.skinS; c.fill(); }
  c.beginPath(); c.ellipse(.036, -.012, .0055, .0075, 0, 0, TAU); c.fillStyle = S.eye || "#1a1a1a"; c.fill();
  c.fillStyle = S.hairC; c.beginPath();
  if (S.hair === "bob") { smooth(c, [[.050, -.040], [.036, -.074], [-.004, -.088], [-.052, -.070], [-.076, -.022], [-.072 - .008 * bob, .030], [-.036, .036], [-.018, .012], [-.004, -.014], [.020, -.036]]); }
  else if (S.hair === "afro") { smooth(c, [[.050, -.046], [.030, -.090], [-.03, -.100], [-.078, -.062], [-.082, -.006], [-.050, .028], [-.022, .004], [-.004, -.024], [.022, -.040]]); }
  else { smooth(c, [[.051, -.044], [.040, -.074], [.0, -.088], [-.046, -.072], [-.064, -.030], [-.056, .010], [-.040, .014], [-.024, -.010], [-.006, -.018], [.004, -.040], [.026, -.050]]); }
  c.fill();
  if (S.headband) { c.beginPath(); c.moveTo(.052, -.040); c.quadraticCurveTo(-.01, -.050, -.070, -.026); c.lineWidth = .015; c.lineCap = "round"; c.strokeStyle = S.headband; c.stroke(); }
  if (S.hair !== "bob" && S.hair !== "afro") { c.beginPath(); c.ellipse(-.014, -.004, .010, .015, .1, 0, TAU); c.fillStyle = S.skinS || S.skin; c.fill(); }
  if (S.barba) { c.beginPath(); smooth(c, [[.054, .026], [.060, .060], [.036, .088], [.006, .062], [-.022, .030], [-.012, .010], [.010, .030], [.036, .030]]); c.fillStyle = S.hairC; c.fill(); if (INC) { c.lineWidth = .006; c.strokeStyle = INC; c.stroke(); } }
  if (S.benda) { c.beginPath(); c.moveTo(.060, -.014); c.quadraticCurveTo(-.0, -.026, -.066, -.012); c.lineWidth = .030; c.lineCap = "butt"; c.strokeStyle = S.benda; c.stroke(); }
  if (S.casco) { c.beginPath(); smooth(c, [[.060, -.034], [.052, -.072], [.014, -.098], [-.040, -.090], [-.090, -.050], [-.104, -.022], [-.060, -.012], [-.030, -.004], [-.010, -.030], [.030, -.036]]); c.fillStyle = S.casco; c.fill(); c.beginPath(); c.moveTo(.046, -.050); c.quadraticCurveTo(.0, -.074, -.070, -.046); c.lineWidth = .010; c.strokeStyle = S.cascoS || "rgba(0,0,0,.3)"; c.stroke(); }
  if (S.stache) { c.beginPath(); smooth(c, [[.062, .016], [.052, .014], [.030, .024], [.026, .030], [.048, .027], [.060, .024]]); c.fillStyle = S.hairC; c.fill(); }
  c.restore();
}
module.exports = { runner, corpo, rad, dir, L, knee, thigh, hipH, STRIDE, mod1, spline, smooth, TAU };
