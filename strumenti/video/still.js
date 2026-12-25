const S = require("./scene"), fs = require("fs"); const ts = process.argv.slice(3).map(Number), cols = 3, w = 640, h = 360;
const cv = S.createCanvas(S.W, S.H), c = cv.getContext("2d"), o = S.createCanvas(cols * (w + 8), Math.ceil(ts.length / cols) * (h + 8)), oc = o.getContext("2d");
ts.forEach((t, i) => { const a = Date.now(); S.frame(c, t); oc.drawImage(cv, (i % cols) * (w + 8), Math.floor(i / cols) * (h + 8), w, h); if (process.env.MS) console.log(t, Date.now() - a, "ms"); });
fs.writeFileSync(process.argv[2], o.toBuffer("image/png"));
