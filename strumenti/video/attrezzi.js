// carrozzine, attrezzi e pose: coordinate in stature
const { corpo, smooth, rad, TAU } = require("./run");
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
const ruota = (c, x, y, r, a, o) => { c.save(); c.translate(x, y); c.beginPath(); c.arc(0, 0, r, 0, TAU); if (o.disco) { c.fillStyle = o.disco; c.fill(); } c.lineWidth = o.g; c.strokeStyle = o.gomma; c.stroke(); c.rotate(a);
  if (!o.disco) { c.lineWidth = o.rg || .003; c.strokeStyle = o.raggi; for (let i = 0; i < o.n; i++) { const q = i / o.n * TAU; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(q) * r, Math.sin(q) * r); c.stroke(); } } else { c.lineWidth = r * .10; c.strokeStyle = o.segno; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(0, 0, r * .60, i * TAU / 3, i * TAU / 3 + 1.1); c.stroke(); } }
  if (o.cerchio) { c.beginPath(); c.arc(0, 0, o.cerchio, 0, TAU); c.lineWidth = .008; c.strokeStyle = o.metallo; c.stroke(); } c.beginPath(); c.arc(0, 0, r * .10, 0, TAU); c.fillStyle = o.metallo; c.fill(); c.restore(); };
/* carrozzina da basket del 1960: tubi d'acciaio. x: mozzo, y: terra; giro: rotazione delle ruote */
function sedia60(c, x, y, H, giro, S, P) {
  const M = "rgb(214,214,214)", M2 = "rgb(120,120,120)", G = "rgb(26,26,26)", R = .172, o = { g: .016, gomma: G, raggi: "rgba(235,235,235,.75)", n: 20, metallo: M, cerchio: .150 };
  const tub = (pts, col = M, w = .013) => { c.beginPath(); c.moveTo(...pts[0]); pts.slice(1).forEach(q => c.lineTo(...q)); c.lineWidth = w; c.lineCap = c.lineJoin = "round"; c.strokeStyle = col; c.stroke(); };
  c.save(); c.translate(x, y); c.scale(H, H);
  ruota(c, .020, -R, R, giro, { ...o, raggi: "rgba(160,160,160,.5)", metallo: M2 }); ruota(c, .30, -.052, .046, giro * 3, { g: .012, gomma: G, raggi: M2, n: 5, metallo: M2 });
  tub([[-.075, -.56], [-.075, -.21], [.22, -.21], [.27, -.06]], M2); c.restore();
  const J = corpo(c, x + (.0) * H, y - .315 * H, H, { lean: 4, tn: 84, kn: 74, an: 2, tf: 88, kf: 76, af: 2, ...P }, S);
  c.save(); c.translate(x, y); c.scale(H, H);
  tub([[-.095, -.60], [-.082, -.575], [-.082, -.245], [.20, -.245], [.27, -.10], [.335, -.052], [.40, -.050]]); tub([[-.082, -.36], [.13, -.36], [.13, -.245]]); tub([[.15, -.235], [-.03, -.17]], M, .010);
  c.fillStyle = "rgb(60,60,60)"; c.beginPath(); c.roundRect(-.092, -.56, .022, .28, .01); c.fill(); ruota(c, .285, -.048, .046, giro * 3, { g: .012, gomma: G, raggi: M, n: 5, metallo: M }); ruota(c, 0, -R, R, giro, o); c.restore(); return J;
}
/* carrozzina da corsa: tre ruote, telaio in carbonio, si spinge con i pugni sul cerchio */
function sediaCorsa(c, x, y, H, f, S, col = "#e8ecff") {
  const R = .200, giro = f * TAU * 1.2, u = ((f % 1) + 1) % 1, sp = u < .46, q = sp ? u / .46 : (u - .46) / .54, e = q * q * (3 - 2 * q);
  const ang = sp ? lerp(-28, 168, e) : 0, rm = .125, m = sp ? [Math.sin(rad(ang)) * rm, -R - Math.cos(rad(ang)) * rm] : [lerp(Math.sin(rad(168)) * rm, Math.sin(rad(-28)) * rm, e) - .17 * Math.sin(Math.PI * e), lerp(-R - Math.cos(rad(168)) * rm, -R - Math.cos(rad(-28)) * rm, e) - .10 * Math.sin(Math.PI * e)];
  const hip = [-.030, -.285], mano = [m[0] - hip[0], m[1] - hip[1]], osc = Math.cos(TAU * u) * 3;
  const o = { g: .012, gomma: "#10142c", disco: "#26306b", segno: "#ff4d5e", metallo: "#e8ecff" };
  c.save(); c.translate(x, y); c.scale(H, H); c.save(); c.translate(.028, 0); c.globalAlpha = 1; ruota(c, 0, -R, R, giro, { ...o, disco: "#151c47", segno: "#7d2233" }); c.restore();
  c.lineCap = c.lineJoin = "round"; c.beginPath(); c.moveTo(-.02, -.20); c.quadraticCurveTo(.30, -.235, .66, -.150); c.lineWidth = .040; c.strokeStyle = "#b9c2e8"; c.stroke(); ruota(c, .68, -.142, .138, giro * 1.45, { g: .013, gomma: "#10142c", raggi: "#cfd6ef", rg: .008, n: 5, metallo: "#e8ecff" }); c.beginPath(); c.moveTo(.56, -.175); c.lineTo(.68, -.142); c.lineWidth = .026; c.strokeStyle = col; c.stroke(); c.restore();
  const J = corpo(c, x + hip[0] * H, y + hip[1] * H, H, { lean: 56 + osc, hd: 20, tn: 62, kn: 138, an: -40, tf: 62, kf: 138, af: -40, bn: { mano }, bf: { mano: [mano[0] + .02, mano[1]] }, primaBraccio: g => { g.save(); g.translate(-hip[0], -hip[1]);
    g.beginPath(); smooth(g, [[-.115, -.30], [-.05, -.235], [.10, -.215], [.24, -.255], [.36, -.215], [.30, -.170], [.10, -.150], [-.09, -.170]]); g.fillStyle = col; g.fill(); g.beginPath(); g.moveTo(.10, -.185); g.quadraticCurveTo(.40, -.190, .67, -.145); g.lineWidth = .030; g.lineCap = "round"; g.strokeStyle = col; g.stroke(); ruota(g, 0, -R, R, giro, o); g.beginPath(); g.arc(0, -R, rm, 0, TAU); g.lineWidth = .010; g.strokeStyle = "#ffffff"; g.stroke(); g.restore(); } }, S); return J;
}
module.exports = { ruota, sedia60, sediaCorsa, cl, lerp };
