/* Il sistema scheletrico. Fonti: materiali del prof. Bertelli e studi citati nell'ultima slide. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["sistema-scheletrico"] = {
  v: 2,
  titolo: "Lo scheletro: un cantiere vivo",
  sottotitolo: "Come sono fatte le ossa, perché cambiano con lo sport e perché la tua età è quella che conta di più.",
  slides: [
    { t: "cover", fig: "os-cover" },

    { t: "apri", h: "Perché un tennista ha un braccio con le ossa più grosse dell'altro?", p: ["È la stessa persona, con lo stesso DNA e la stessa dieta. Eppure l'omero del braccio che gioca è molto più robusto.", "Scrivi la tua ipotesi. Ci torniamo alla fine."],
      sp: "Il confronto tra le due braccia è un esperimento perfetto: tutto è uguale tranne una cosa, lo sport. Se l'osso fosse un materiale morto, come la plastica dello scheletro in laboratorio, le due braccia dovrebbero essere identiche." },

    { t: "tab", h: "Un solo tessuto, cinque lavori", th: ["Funzione", "Che cosa fa", "Un esempio"], r: [["Sostegno", "tiene in piedi il corpo e gli dà forma", "la colonna vertebrale"], ["Protezione", "fa da scudo agli organi delicati", "il cranio per il cervello"], ["Movimento", "fa da leva per i muscoli", "il femore nella corsa"], ["Sangue", "nel midollo rosso nascono le cellule del sangue", "bacino, sterno, vertebre"], ["Riserva", "conserva calcio e fosforo", "il 99% del calcio del corpo"]],
      sp: "Le prime tre funzioni si vedono, le ultime due no. Il midollo rosso produce ogni secondo milioni di globuli rossi: ossa e fiato quindi sono collegati. E quando il calcio nel sangue scende, il corpo lo preleva dalle ossa come da una banca, perché serve a far contrarre i muscoli e a trasmettere gli impulsi nervosi." },

    { h: "Le ossa da conoscere", fig: "os-scheletro", g: 1, alt: "Scheletro visto davanti con i nomi delle ossa principali",
      p: "Un adulto ha 206 ossa. Un neonato ne ha di più: crescendo alcune si uniscono.",
      l: [["Scheletro assile:", "cranio, colonna, coste, sterno."], ["Scheletro appendicolare:", "braccia, gambe e i due cingoli che li collegano al tronco."], ["Un trucco:", "l'**ulna** sta dalla parte del mignolo, il **radio** dalla parte del pollice."]],
      sp: "Le coste sono 12 paia: le prime sette arrivano allo sterno (vere), tre si uniscono a quella sopra (false), due restano libere (fluttuanti). Nel cranio l'unico osso che si muove è la mandibola. Nella gamba il peso passa quasi tutto dalla tibia; il perone, sottile, serve soprattutto ad attaccare muscoli e a guidare la caviglia." },

    { h: "Cinque forme, cinque compiti", fig: "os-forme", cap: "La forma di un osso dice che lavoro fa",
      l: [["Lunghe:", "leve per muoversi in fretta."], ["Corte:", "tante insieme, danno piccoli movimenti e robustezza."], ["Piatte:", "proteggono e offrono spazio ai muscoli."], ["Irregolari:", "fanno più cose contemporaneamente."], ["Sesamoidi:", "migliorano la leva di un tendine."]],
      sp: "La rotula è un bell'esempio di forma e funzione: allontana il tendine del quadricipite dal centro del ginocchio, e così il muscolo tira con un braccio di leva più lungo. Senza rotula servirebbe più forza per lo stesso calcio." },

    { h: "Duro e flessibile insieme", fig: "os-materiale", cap: "Servono tutti e due i materiali",
      l: [["Collagene:", "fibre che danno elasticità."], ["Sali di calcio e fosforo:", "danno durezza."], ["Insieme:", "resistono a carichi che spezzerebbero ciascuno dei due."]],
      sp: "È lo stesso principio del cemento armato: il cemento resiste alla compressione, il ferro alla trazione. Puoi verificarlo a casa: un osso di pollo lasciato qualche giorno nell'aceto perde i sali minerali e diventa morbido, tanto che si piega." },

    { t: "prova", min: 5, h: "Un osso di carta", p: "Ti servono tre fogli A4, nastro adesivo e qualche libro.", l: ["Appoggia un foglio piegato a fisarmonica e prova a metterci sopra un libro.", "Arrotola gli altri fogli e chiudili con il nastro: ottieni dei tubi alti 21 cm. Mettili in piedi.", "Appoggia un libro sui tubi. Poi un altro. Quanti ne reggono?"],
      os: ["Tre tubi di carta reggono parecchi libri, con pochi grammi di materiale.", "Un tubo resiste alla flessione e alla compressione quasi come una barra piena, ma pesa molto meno. La diafisi di un osso lungo è proprio un tubo."],
      sp: "La natura risolve due problemi con una sola forma: l'osso deve essere resistente e leggero. All'esterno il materiale compatto, dove le forze sono più alte; al centro uno spazio vuoto riempito dal midollo." },

    { h: "Dentro un osso lungo", fig: "os-lungo", g: 1, cap: "Un osso lungo in sezione",
      l: [["Diafisi:", "un tubo di osso compatto."], ["Epifisi:", "osso spugnoso, leggero, con il midollo rosso."], ["Periostio:", "la membrana che avvolge l'osso, piena di vasi e nervi."], ["Cartilagine di accrescimento:", "è lì che l'osso si allunga."]],
      sp: "Un calcio sulla tibia fa male perché colpisce il periostio, ricco di nervi e senza muscolo sopra. La cartilagine di accrescimento è presente solo finché cresci: alla fine dello sviluppo diventa osso e l'altezza si ferma. È più debole dei legamenti, quindi in un ragazzo un trauma vicino all'articolazione va sempre fatto controllare." },

    { h: "Un cantiere sempre aperto", fig: "os-rimodella", g: 1, cap: "Il rimodellamento: ogni anno si rinnova circa un decimo dello scheletro",
      l: [["Più carico:", "prevale la costruzione."], ["Meno carico:", "prevale la demolizione."], ["Stesso carico:", "l'osso si rinnova ma resta uguale."]],
      sp: "Gli osteoclasti non sono i cattivi della storia: l'osso vecchio accumula microfratture e va sostituito. Il punto è l'equilibrio. Gli osteociti sentono quanto l'osso si deforma sotto carico e, in base a quello, chiamano più demolitori o più costruttori. Per questo le ossa di oggi raccontano quello che hai fatto negli ultimi anni." },

    { t: "quiz", h: "Un astronauta passa sei mesi in orbita. Che cosa succede alle sue ossa?", p: "È sano, mangia bene e prende vitamina D.",
      o: ["Si rinforzano, perché non devono più sopportare il peso", "Restano uguali, perché la dieta contiene abbastanza calcio", "Si indeboliscono, perché manca il carico che le stimola", "Si allungano e per questo diventano più resistenti"], ok: 2,
      pq: "Senza peso gli osteociti non sentono deformazioni e prevale la demolizione. Le più colpite sono le ossa che di solito portano il corpo: bacino, femore, vertebre.",
      sp: "La colonna degli astronauti si allunga davvero di qualche centimetro, perché i dischi non sono più schiacciati, ma questo non la rende più forte. Per limitare i danni in orbita si allenano circa due ore al giorno con macchine che simulano il peso. Lo stesso problema, in piccolo, ce l'ha chi resta a letto per settimane." },

    { t: "graf", h: "Il braccio che gioca ha l'osso più spesso", fig: "os-tennis", cap: "Tennisti professionisti: omero del braccio che gioca rispetto all'altro", src: "Jones e altri, Journal of Bone and Joint Surgery, 1977",
      l: [["Che cosa vedi:", "un terzo di osso in più, nella stessa persona."], ["Perché:", "ogni colpo piega e torce l'omero, e l'osso risponde costruendo."], ["E poi resta?", "Nei lanciatori di baseball metà del vantaggio in larghezza dura tutta la vita."]],
      sp: "Lo studio sui lanciatori di baseball (Warden e altri, 2014) ha confrontato 103 giocatori di tutte le età. Il lancio aveva quasi raddoppiato la robustezza dell'omero. Chi aveva smesso da decenni conservava ancora metà dell'aumento di larghezza e un terzo di quello di robustezza. Allenare le ossa da giovani è un investimento a lunghissimo termine." },

    { t: "graf", h: "Contano gli impatti, non la fatica", fig: "os-sport", cap: "Densità del collo del femore in 255 atlete di 11 sport", src: "Nikander e altri, Journal of Bone and Mineral Research, 2005",
      l: [["Impatti forti:", "salti, ostacoli."], ["Impatti insoliti:", "scatti, frenate, cambi di direzione."], ["Nessun impatto:", "nuoto e bici fanno benissimo al cuore, ma l'osso quasi non se ne accorge."]],
      sp: "All'osso non importa quanto sudi: gli importa quanto si deforma, e in quante direzioni diverse. Bastano pochi stimoli intensi. In una scuola americana bambini di 6-10 anni hanno fatto 100 salti da una cassetta, tre volte a settimana, per sette mesi: il loro femore ha guadagnato il 4,5% di minerale in più rispetto ai compagni che facevano stretching (Fuchs e altri, 2001)." },

    { t: "graf", h: "Il conto in banca si riempie adesso", fig: "os-eta", g: 1, cap: "Andamento tipico della massa ossea nella vita",
      l: [["Il picco:", "tra i 20 e i 30 anni. Dopo si può solo conservare."], ["Il momento d'oro:", "nei due anni di crescita più rapida si deposita circa il 26% di tutto il minerale dell'adulto."], ["Chi si muove:", "parte da più in alto e arriva più tardi alla fragilità."]],
      sp: "Lo studio canadese che ha misurato quel 26% ha seguito 113 ragazzi per sei anni (Bailey e altri, 1999). Un anno dopo il picco, i più attivi avevano il 9% di osso in più dei più sedentari tra i maschi e il 17% tra le femmine. I due anni d'oro cadono in media verso i 12-13 anni nelle ragazze e i 14 nei ragazzi: per molti di voi è successo da poco o sta succedendo." },

    { t: "conto", h: "Quanto calcio hai preso oggi", f: "Fabbisogno tra 11 e 17 anni: 1300 mg al giorno", r: [["Una tazza di latte (250 mL)", "300 mg"], ["Uno yogurt (125 g)", "150 mg"], ["30 g di grana o parmigiano", "350 mg"], ["Un litro di acqua calcica", "300 mg"], ["Una manciata di mandorle (30 g)", "70 mg"]], e: "Totale: 1170 mg. Il resto arriva da verdura, legumi e pane.",
      sp: "Il calcio da solo non basta. La **vitamina D** serve per assorbirlo: la produce la pelle con il sole, e in inverno a Verona se ne produce poca. Servono anche le **proteine**, perché un terzo dell'osso è collagene. E serve il **carico**: senza stimolo meccanico il calcio non viene usato bene. Chi non beve latte può puntare su acque calciche (più di 150 mg/L in etichetta), bevande vegetali con calcio aggiunto, legumi e frutta secca." },

    { h: "La colonna è una molla", fig: "os-colonna", g: 1, cap: "Vista di lato: quattro curve",
      l: [["33-34 vertebre:", "24 mobili, le altre fuse."], ["Le curve:", "si accentuano un poco a ogni passo e ammortizzano."], ["I dischi:", "cuscinetti tra una vertebra e l'altra. Di notte si gonfiano, di giorno si schiacciano."]],
      sp: "La mattina sei più alto di uno o due centimetri rispetto alla sera, perché di notte i dischi si riempiono di liquido. Una colonna sana è dritta solo vista di fronte; di lato deve avere le sue curve. Se fossero assenti, a ogni salto il colpo arriverebbe diretto alla testa." },

    { t: "graf", h: "Quanto lavora un disco lombare", fig: "os-disco", g: 1, cap: "Misurata con un sensore dentro il disco di un volontario", src: "Wilke e altri, Spine, 1999",
      l: [["Schiena curva:", "la pressione è quattro volte e mezzo quella di chi sta in piedi."], ["Ginocchia piegate:", "scende."], ["Carico vicino al corpo:", "scende a 1,1, meno della metà."]],
      sp: "Il volontario era uno solo, quindi i numeri esatti non valgono per tutti, ma il confronto tra le posizioni è istruttivo. La sorpresa è che stare seduti rilassati, appoggiati allo schienale, carica il disco meno che stare in piedi. Il disco non ha vasi: si nutre solo grazie ai cambi di pressione. Quindi la posizione migliore è la prossima: cambiala spesso." },

    { t: "prova", min: 4, h: "Come si solleva lo zaino", l: ["Mettiti vicino allo zaino, con i piedi larghi quanto le spalle.", "Piega anche e ginocchia. La schiena resta lunga, il petto guarda avanti.", "Avvicina lo zaino al corpo prima di alzarti.", "Sali spingendo con le gambe. Per girarti muovi i piedi, non il tronco."], os: ["Il compagno controlla appoggiando un bastone lungo la schiena: deve toccare testa, dorso e bacino per tutto il movimento.", "È lo stesso schema dello stacco da terra: imparato con lo zaino, serve anche in palestra."],
      sp: "Una schiena che ogni tanto si piega non si rompe: è fatta per muoversi. Il problema è sollevare carichi pesanti, tante volte, lontano dal corpo e con i muscoli stanchi." },

    { h: "Quando la colonna ha un problema", fig: "os-ernia", cap: "Il disco visto di lato",
      l: [["Paramorfismo:", "un atteggiamento sbagliato. Si corregge con esercizio e consapevolezza."], ["Dismorfismo:", "la forma è cambiata, come nella scoliosi strutturata. Lo segue il medico."], ["Ernia del disco:", "il nucleo esce dall'anello. Molte guariscono senza operazione."], ["Osteoporosi:", "l'osso perde densità e si rompe per traumi leggeri."]],
      sp: "La scoliosi vera non è solo una curva di lato: le vertebre ruotano anche su se stesse. Per scoprirla presto c'è un controllo semplice: piegandosi in avanti, un lato della schiena appare più alto dell'altro. Se te ne accorgi, parlane con il medico: durante la crescita conviene intervenire presto. Lo zaino pesante e il banco non fanno venire la scoliosi." },

    { h: "Come si ripara una frattura", fig: "os-frattura", g: 1, cap: "I tempi cambiano con l'età, l'osso e il tipo di frattura",
      l: [["L'osso è speciale:", "guarisce ricostruendosi, senza lasciare cicatrici."], ["Il gesso", "tiene fermi i pezzi finché il callo regge."], ["Il ritorno", "è graduale: muscoli ed equilibrio si sono indeboliti."]],
      sp: "Quando si toglie il gesso il callo osseo c'è, ma il rimodellamento è appena iniziato. In più i muscoli si sono assottigliati e la propriocezione è meno precisa. Per questo prima si recupera il movimento, poi la forza, poi la corsa e solo alla fine il contatto e i salti." },

    { t: "caso", h: "Il ciclista che si rompe il polso", p: "Marco ha 17 anni, si allena in bici 12 ore a settimana da quando ne aveva 9 e non ha mai fatto altri sport. Cade da fermo e si frattura il polso. L'esame mostra una densità ossea più bassa di quella dei coetanei, eppure ha una resistenza eccezionale.",
      l: ["Com'è possibile che un atleta così allenato abbia le ossa deboli?", "Che cosa gli consiglieresti di aggiungere?"],
      a: ["In bici il peso è sulla sella: niente impatti, quindi poco stimolo per l'osso. Se in più mangia poco rispetto a quanto consuma, l'osso ha meno materiale per ricostruirsi.", "Servono salti e forza due o tre volte a settimana, energia a sufficienza, calcio e vitamina D. Il programma lo decide con il medico e l'allenatore."],
      sp: "In uno studio su ragazzi di 13 anni seguiti per un anno, i calciatori hanno guadagnato dal 6 all'8% di minerale osseo in più dei ciclisti (Vlachopoulos e altri, 2018). Non significa che la bici faccia male: significa che da sola non basta." },

    { t: "miti", h: "Vero o falso sullo scheletro", v: [["Le ossa di un adulto non cambiano più.", false, "Si rinnovano per tutta la vita: circa un decimo dello scheletro ogni anno."], ["Il midollo osseo e il midollo spinale sono la stessa cosa.", false, "Il midollo osseo sta dentro le ossa e produce sangue. Il midollo spinale è sistema nervoso e passa nel canale delle vertebre."], ["Saltare la corda fa bene alle ossa.", true, "Sono impatti brevi e ripetuti: proprio lo stimolo giusto."], ["Una colonna sana vista di lato è dritta.", false, "Di fronte sì. Di lato deve avere quattro curve."]],
      sp: "Il secondo è l'errore più frequente nelle verifiche. Un modo per ricordarlo: midollo **osseo**, come le ossa, fa il sangue; midollo **spinale**, come la spina dorsale, porta i messaggi." },

    { t: "chiudi", h: "Perché il braccio del tennista è diverso", fig: "os-tennis", cap: "Stessa persona, stimolo diverso",
      p: ["L'osso è un tessuto **vivo** che si adatta al carico.", "Ogni colpo piega l'omero del braccio che gioca. Gli osteociti lo sentono e gli osteoblasti costruiscono altro osso, proprio dove serve.", "L'altro braccio riceve meno stimoli e resta più sottile."],
      sp: "Rileggi la tua ipotesi. Prova a riscrivere la risposta usando le parole *carico*, *osteociti*, *osteoblasti*. Poi applicala a un altro caso: quale gamba avrà il femore più robusto in un saltatore in alto?" },

    { t: "fine", h: "Sei cose da ricordare", l: ["Lo scheletro sostiene, protegge, muove, produce sangue e conserva minerali.", "L'osso è duro per i sali minerali ed elastico per il collagene.", "Gli osteoclasti demoliscono, gli osteoblasti costruiscono, gli osteociti sentono il carico.", "Impatti e cambi di direzione rinforzano le ossa più di nuoto e bici.", "Il picco di massa ossea arriva tra i 20 e i 30 anni: si costruisce adesso.", "La colonna ha 33-34 vertebre, quattro curve e dischi che ammortizzano."],
      sp: "Copri lo schermo e spiega ogni punto a voce con un esempio. Se per un punto non trovi l'esempio, torna alla sua slide." },

    { t: "fonti", h: "Fonti", l: ["H. H. Jones e altri, «Humeral hypertrophy in response to exercise», Journal of Bone and Joint Surgery, 1977.", "S. Warden e altri, «Physical activity when young provides lifelong benefits to cortical bone size and strength in men», PNAS, 2014. doi 10.1073/pnas.1321605111", "R. Nikander e altri, «Femoral neck structure in adult female athletes», Journal of Bone and Mineral Research, 2005. doi 10.1359/JBMR.041119", "R. Fuchs e altri, «Jumping improves hip and lumbar spine bone mass in prepubescent children», Journal of Bone and Mineral Research, 2001. doi 10.1359/jbmr.2001.16.1.148", "D. Bailey e altri, studio sulla crescita ossea dell'Università del Saskatchewan, 1999. doi 10.1359/jbmr.1999.14.10.1672", "H. J. Wilke e altri, «New in vivo measurements of pressures in the intervertebral disc», Spine, 1999. doi 10.1097/00007632-199904150-00005", "D. Vlachopoulos e altri, studio PRO-BONE, 2018. doi 10.1016/j.jsams.2017.08.018", "SINU, LARN, assunzione raccomandata di calcio."] }
  ]
};
