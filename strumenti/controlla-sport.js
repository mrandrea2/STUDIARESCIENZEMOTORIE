/* Controllo veloce delle schede degli sport: doppioni, date in ordine, quiz completi. Dalla cartella del sito: node strumenti/controlla-sport.js */
global.window={};const fs=require("fs");const d="data/sport/";fs.readdirSync(d).forEach(f=>new Function("window",fs.readFileSync(d+f,"utf8"))(window));
const R={I:1,V:5,X:10};const rom=x=>[...x].reduce((a,c,i,A)=>a+(R[c]<(R[A[i+1]]||0)?-R[c]:R[c]),0);
for(const s of Object.values(window.SPORT_DATI)){
 const du=(n,a)=>{const v=new Set();a.forEach(x=>{const k=JSON.stringify(x);if(v.has(k))console.log(s.id,"doppione in",n,k.slice(0,80));v.add(k)})};
 du("fonti",s.fonti);du("glo",s.glo);du("reg",s.reg);du("mis",s.mis);du("sto",s.sto);du("qz",s.qz.map(q=>q[0]));du("ese",s.ese.map(e=>e.n));
 const y=t=>{let m;if(/a\.C\./.test(t)){m=/(\d+)/.exec(t);if(m)return -m[1];m=/([IVX]+)/.exec(t);return -rom(m[1])*100}m=/([12]\d{3})/.exec(t);if(m)return +m[1];m=/\b([IVX]+)\b/.exec(t);if(m)return rom(m[1])*100-100;return null};
 let u=-1e9;s.sto.forEach(([t])=>{const a=y(t);if(a!=null){if(a<u)console.log(s.id,"ordine:",s.sto.map(x=>x[0]).join(" | "));u=Math.max(u,a)}});
 s.qz.forEach(q=>{if(q[1].length!==4||!(q[2]>=0&&q[2]<4)||!q[3])console.log(s.id,"quiz",q[0]);if(new Set(q[1]).size!==4)console.log(s.id,"opzioni doppie",q[0])});
 s.casi.forEach(c=>{if(c.length!==2)console.log(s.id,"caso",c[0])});
 if(!/[.?!»]$/.test(s.idea))console.log(s.id,"idea senza punto");
}
console.log("ok");
