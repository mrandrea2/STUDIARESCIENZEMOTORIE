/* L'apparato cardio-circolatorio. Fonti: materiali del prof. Bertelli e studi citati nell'ultima slide. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["apparato-cardio-circolatorio"] = {
  v: 2,
  titolo: "Il cuore e lo sport",
  sottotitolo: "Una doppia pompa, tre tipi di tubi e un numero, il battito, che ti dice quasi tutto sul tuo allenamento.",
  slides: [
    { t: "cover", fig: "ca-cover" },

    { t: "apri", h: "Perché a riposo il cuore di un maratoneta può battere solo 45 volte al minuto?", p: ["Il tuo, mentre leggi, batte probabilmente tra 65 e 85 volte. Eppure tutti e due i corpi hanno bisogno della stessa quantità di sangue.", "Scrivi la tua ipotesi. Ci torniamo alla fine."],
      sp: "Un cuore che batte 45 volte in una persona sedentaria preoccuperebbe un medico. In un fondista di solito è un ottimo segno. Per capire la differenza ci serve sapere quanto sangue esce a ogni battito, e quanto ne serve in un minuto." },

    { t: "prova", min: 3, h: "Senti il tuo cuore", l: ["Appoggia indice e medio sul **polso**, dal lato del pollice, oppure sul **collo**, di fianco alla trachea. Non usare il pollice.", "Conta i battiti per 15 secondi e moltiplica per 4. Scrivi il numero.", "Fai 20 saltelli veloci.", "Riconta subito, poi di nuovo dopo un minuto."],
      os: ["Il battito sale in pochi secondi: il sistema nervoso ha anticipato la richiesta di ossigeno dei muscoli.", "Dopo un minuto è già sceso di parecchio. Tieni i tre numeri: ti serviranno a fine lezione."],
      sp: "Il pollice ha un suo battito evidente e può confonderti: per questo si usano indice e medio. Se senti il polso al collo premi piano e da un lato solo." },

    { h: "Un muscolo grande come un pugno", fig: "ca-cuore", g: 1, cap: "Il cuore in sezione. La sua parte destra è a sinistra nel disegno",
      l: [["Atri:", "due stanze in alto, ricevono il sangue."], ["Ventricoli:", "due stanze in basso, lo spingono."], ["Setto:", "la parete che separa destra e sinistra."], ["Valvole:", "porte a senso unico."]],
      sp: "Il cuore pesa circa 300 grammi e sta al centro del torace, con la punta verso sinistra. È avvolto da un sacco, il **pericardio**; la parete muscolare si chiama **miocardio**, il rivestimento interno **endocardio**. Nei disegni il blu indica il sangue povero di ossigeno: nella realtà è rosso scuro, non blu." },

    { h: "Due pompe, due giri", fig: "ca-circolo", g: 1, cap: "Il percorso ha la forma di un otto",
      l: [["Piccola circolazione:", "ventricolo destro, polmoni, atrio sinistro."], ["Grande circolazione:", "ventricolo sinistro, tutto il corpo, atrio destro."], ["Regola:", "le arterie **partono** dal cuore, le vene **tornano**."]],
      sp: "La direzione conta più del colore. L'arteria polmonare porta sangue povero di ossigeno e le vene polmonari sangue ricco: sono l'eccezione che fa cadere molti nelle verifiche. Un globulo rosso, a riposo, completa tutti e due i giri in circa un minuto; sotto sforzo gli bastano una decina di secondi." },

    { t: "quiz", h: "La parete del ventricolo sinistro è circa tre volte più spessa di quella del destro. Perché?",
      o: ["Perché contiene più sangue del ventricolo destro", "Perché deve spingere il sangue in tutto il corpo", "Perché riceve il sangue ricco di ossigeno", "Perché si trova più vicino alla punta del cuore"], ok: 1,
      pq: "I due ventricoli spingono la **stessa quantità** di sangue. Il sinistro però lo manda lontano, contro una pressione molto più alta: più lavoro, più muscolo.",
      sp: "Se spingessero quantità diverse, in pochi minuti il sangue si accumulerebbe da una parte. Le due pompe devono restare in perfetto accordo, battito dopo battito." },

    { h: "Ogni battito ha due tempi", fig: "ca-tempi", g: 1, alt: "Durata di diastole e sistole a riposo e sotto sforzo",
      l: [["Diastole:", "il cuore si rilassa e si riempie."], ["Sistole:", "si contrae e spinge."], ["«Tum-tum»:", "è il rumore delle valvole che si chiudono."]],
      sp: "Quando il battito accelera, a ridursi è soprattutto la diastole: il tempo per riempirsi. È un problema doppio, perché proprio in diastole il cuore riceve il sangue per sé, attraverso le **coronarie**. Per questo un cuore che si riempie in fretta, come quello di chi è allenato, ha un grande vantaggio." },

    { h: "Il cuore si comanda da solo", fig: "ca-nodo", g: 1, cap: "Il percorso del segnale elettrico",
      l: [["Il segnale nasce qui:", "nel nodo seno-atriale, nell'atrio destro."], ["Il simpatico", "accelera: emozione, sforzo."], ["Il parasimpatico", "rallenta: riposo, respiro lento."]],
      sp: "Un cuore trapiantato, senza collegamenti nervosi, batte lo stesso: il ritmo nasce nel cuore. I nervi servono a cambiarlo. La breve pausa nel nodo atrio-ventricolare dà agli atri il tempo di svuotarsi prima che i ventricoli si contraggano. L'elettrocardiogramma registra proprio questo passaggio di corrente." },

    { h: "Tre tubi per tre lavori", fig: "ca-vasi", g: 1, cap: "In sezione, non in scala: un capillare è migliaia di volte più sottile di un'arteria",
      l: [["Arterie:", "resistono alla pressione e fanno da molla."], ["Capillari:", "così stretti che i globuli rossi passano in fila."], ["Vene:", "contengono più di metà del sangue."]],
      sp: "La forma dice la funzione. La parete elastica delle arterie si allarga durante la sistole e si restringe nella diastole: così il sangue continua a scorrere anche quando il cuore si riposa. Tra arterie e capillari ci sono le **arteriole**, piccoli rubinetti che si aprono o si chiudono e decidono dove mandare il sangue." },

    { h: "Come fa il sangue a risalire dai piedi", fig: "ca-pompa", g: 1, cap: "La pompa muscolare",
      p: "Dai piedi al cuore c'è più di un metro di salita, e nelle vene la pressione è quasi zero.",
      l: [["I muscoli", "si contraggono e spremono le vene."], ["Le valvole", "impediscono di tornare indietro."], ["Il respiro", "aiuta: inspirando si aspira sangue verso il torace."]],
      sp: "Ecco perché dopo uno sprint non ci si ferma di colpo. Le gambe hanno i vasi molto dilatati: se la pompa muscolare si spegne, il sangue ristagna in basso, al cervello ne arriva meno e può girarti la testa. Bastano due o tre minuti di camminata. Per lo stesso motivo in aereo o al banco conviene muovere spesso caviglie e polpacci." },

    { h: "Che cosa c'è dentro cinque litri di sangue", fig: "ca-sangue", g: 1, cap: "Se lasci riposare il sangue in una provetta, si separa",
      l: [["Trasporta", "ossigeno, zuccheri, ormoni, scorie."], ["Difende", "con i globuli bianchi."], ["Ripara", "con le piastrine."], ["Raffredda:", "porta il calore alla pelle."]],
      sp: "L'**ematocrito** è la quota di globuli rossi. Se è troppo bassa arriva meno ossigeno ai muscoli e ci si affatica presto. Se è troppo alta, per disidratazione o per doping con EPO, il sangue diventa denso e il cuore fatica: è uno dei motivi per cui il doping del sangue può uccidere." },

    { t: "conto", h: "La formula più importante", f: "Portata = gittata sistolica × frequenza", p: "Gittata sistolica: sangue spinto a ogni battito. Portata: sangue spinto in un minuto.", r: [["A riposo: 70 mL × 70 battiti", "circa 5 L/min"], ["Di corsa: 110 mL × 150 battiti", "circa 16 L/min"], ["Sforzo massimo, ragazzo: 115 mL × 200", "23 L/min"], ["Sforzo massimo, campione di fondo: 190 mL × 185", "35 L/min"]], e: "Il campione non batte più in fretta: spinge di più a ogni colpo.",
      sp: "Cinque litri al minuto sono tutto il sangue che hai. A riposo quindi il cuore lo fa circolare tutto una volta al minuto, sotto sforzo quattro o cinque volte. In un giorno, solo a riposo, fanno più di 7000 litri." },

    { t: "graf", h: "Quando corri salgono tutte e due", fig: "ca-gittata", g: 1, cap: "Andamento tipico, dal riposo allo sforzo massimo", src: "Per la gittata: Gledhill e altri, 1994",
      l: [["La frequenza", "sale quasi in linea retta."], ["La gittata", "in chi non è allenato si ferma presto, verso i 120 battiti."], ["In un fondista", "continua a crescere fino al massimo."]],
      sp: "È la differenza più grande tra un cuore allenato e uno che non lo è. Nello studio, a 190 battiti al minuto il cuore dei fondisti si riempiva il 71% più in fretta. Il segreto non è solo spingere forte: è riuscire a riempirsi bene anche quando il tempo è pochissimo." },

    { t: "graf", h: "Il sangue cambia strada", fig: "ca-flusso", g: 1, cap: "Come si divide la portata cardiaca", src: "Valori medi da W. McArdle e altri, Fisiologia applicata allo sport",
      l: [["Ai muscoli:", "dal 20% all'84%."], ["Al cervello:", "la stessa quantità, sempre."], ["A reni e digestione:", "molto meno."]],
      sp: "Le arteriole si aprono nei muscoli che lavorano e si stringono altrove. Per questo correre subito dopo un pasto abbondante dà fastidio: stomaco e muscoli vogliono sangue nello stesso momento, e vincono i muscoli. Con il caldo si aggiunge la pelle, che ne chiede per raffreddarsi: a parità di velocità il battito sale." },

    { t: "tab", h: "Che cosa cambia quando corri", th: ["", "Riposo", "Sforzo moderato", "Sforzo massimo"], r: [["Frequenza cardiaca", "60-80", "120-150", "circa 200"], ["Gittata sistolica", "70 mL", "100-110 mL", "110-120 mL"], ["Portata", "5 L/min", "12-16 L/min", "20-25 L/min"], ["Pressione massima", "110-120", "140-160", "180-200"], ["Pressione minima", "70-80", "70-80", "70-80"]],
      sp: "Valori indicativi di un ragazzo sano non allenato. La **pressione arteriosa** è la spinta del sangue sulle pareti. Il primo numero, per esempio 120, si misura durante la sistole, il secondo, 80, durante la diastole. Nella corsa sale solo il primo. Se invece sollevi un carico enorme trattenendo il fiato salgono tutti e due, e di molto: per questo si espira durante lo sforzo." },

    { t: "graf", h: "Quanto può battere il tuo cuore", fig: "ca-fcmax", g: 1, cap: "Due formule per stimare la frequenza massima. La fascia rosa è l'errore tipico: 10 battiti in più o in meno", src: "Tanaka e altri, 2001",
      l: [["220 − età:", "la formula classica. A 16 anni dà 204."], ["208 − 0,7 × età:", "più recente. A 16 anni dà 197."], ["Attenzione:", "sono medie, non il tuo valore."]],
      sp: "La massima non dipende da quanto sei allenato: è legata soprattutto all'età e alla genetica. Due compagni della stessa età possono avere 190 e 212, tutti e due sani. Se vuoi il tuo valore vero serve un test massimale, fatto con qualcuno che ti segue." },

    { t: "conto", h: "Calcola la tua frequenza di allenamento", p: "Formula di Karvonen. Esempio: 16 anni, 70 battiti a riposo, vuoi lavorare al 60%.", f: "FC = riposo + % × (massima − riposo)", r: [["Massima: 220 − 16", "204"], ["Riserva: 204 − 70", "134"], ["Il 60% della riserva: 0,60 × 134", "80"], ["Frequenza di allenamento: 70 + 80", "150 battiti"]], e: "Ora rifai il conto con la tua età e il tuo battito a riposo.",
      sp: "La differenza tra massima e riposo si chiama **frequenza di riserva**. Karvonen è più precisa della semplice percentuale della massima perché tiene conto di quanto sei allenato: il battito a riposo scende con l'allenamento, e il calcolo cambia insieme a te." },

    { h: "Ogni zona ha uno scopo", fig: "ca-zone", g: 1, cap: "Zone in percentuale della frequenza massima, valori indicativi",
      l: [["Zone chiare:", "costruiscono la base. Un fondista ci passa circa l'80% del tempo."], ["Zone scure:", "alzano il massimo, ma stancano molto."], ["La via di mezzo", "tutti i giorni è l'errore più comune."]],
      sp: "Se ogni allenamento è medio, quelli facili sono troppo duri per recuperare e quelli duri troppo facili per migliorare. Alternare giorni davvero facili e giorni davvero intensi funziona meglio." },

    { t: "graf", h: "Il battito che scende racconta quello che sai fare", fig: "ca-recupero", g: 1, cap: "Stessa corsa, due persone: andamento tipico. In azzurro il primo minuto di recupero",
      l: [["Più basso", "a riposo e a parità di velocità."], ["Scende prima", "nel primo minuto."], ["Come si misura:", "battito alla fine meno battito dopo un minuto."]],
      sp: "Riprendi i numeri della prima prova e calcola di quanto era sceso il tuo battito in un minuto. In chi è in salute scende di solito di almeno 20-30 battiti dopo uno sforzo intenso. Ripeti la stessa prova una volta al mese, nelle stesse condizioni: è uno dei modi più semplici per vedere se stai migliorando." },

    { h: "Due cuori a confronto", fig: "ca-duecuori", g: 1, alt: "Sara, non allenata: 70 millilitri e 71 battiti. Elena, fondista: 110 millilitri e 45 battiti",
      l: [["Il ventricolo sinistro", "si allarga e si irrobustisce."], ["Il volume del sangue", "aumenta."], ["I capillari nei muscoli", "si moltiplicano."], ["A riposo", "bastano meno battiti."]],
      sp: "Il cuore di Elena risparmia 26 battiti al minuto, più di 1500 all'ora. Questi cambiamenti formano il **cuore d'atleta**: sono sani e reversibili. Se smetti di allenarti, in poche settimane si riducono. Si ottengono con lavori lunghi e regolari, ma anche con intervalli intensi: la varietà aiuta." },

    { t: "graf", h: "La visita che salva la vita è nata qui", fig: "ca-veneto", cap: "Atleti veneti di 12-35 anni", src: "Corrado e altri, JAMA, 2006",
      l: [["Dal 1982", "in Italia chi fa agonismo deve fare la visita con l'elettrocardiogramma."], ["In Veneto", "le morti improvvise tra gli atleti sono calate dell'89%."], ["Su 42 386 atleti visitati", "il 2% è stato fermato per un problema al cuore."]],
      sp: "Lo studio è dell'Università di Padova. Nei ragazzi non atleti, che non facevano la visita, la frequenza delle morti improvvise nello stesso periodo non è cambiata. Un cuore allenato e uno malato a volte si assomigliano: l'elettrocardiogramma serve a distinguerli. Dolore al petto, svenimento o palpitazioni durante lo sforzo vanno sempre detti subito a un adulto." },

    { t: "caso", h: "Tre settimane a letto", p: "Nel 1966 cinque ventenni sani accettano di restare a letto per tre settimane. I ricercatori misurano la loro capacità di sforzo prima e dopo. Trent'anni più tardi ritrovano gli stessi cinque uomini, ormai cinquantenni e ingrassati, e li misurano di nuovo.",
      l: ["Secondo te quando erano messi peggio: dopo tre settimane a letto o dopo trent'anni di vita?", "Si poteva tornare indietro?"],
      a: ["Peggio dopo le **tre settimane a letto**: il consumo massimo di ossigeno era sceso da 3,3 a circa 2,4 litri al minuto. Dopo trent'anni era 2,9.", "E sì: con sei mesi di allenamento, a cinquant'anni, sono tornati a 3,3, il valore dei loro vent'anni (McGuire e altri, 2001)."],
      sp: "È uno degli esperimenti più famosi della fisiologia dello sport, condotto a Dallas. Erano solo cinque persone, ma il messaggio ha cambiato la medicina: oggi dopo un'operazione si fa alzare il paziente il prima possibile. Per il cuore stare fermi è molto peggio che invecchiare." },

    { t: "miti", h: "Vero o falso sul cuore", v: [["Le arterie portano sempre sangue ricco di ossigeno.", false, "L'arteria polmonare no. Conta la direzione: le arterie partono dal cuore."], ["Il cuore riposa tra un battito e l'altro.", true, "A riposo la diastole dura più della sistole: si ferma per più di metà del tempo."], ["Se il battito a riposo è basso c'è un problema.", false, "In chi si allena è di solito un buon segno. Va controllato se ci sono svenimenti o stanchezza insolita."], ["La frequenza massima aumenta con l'allenamento.", false, "Resta quasi uguale. Aumenta la gittata, cioè il sangue spinto a ogni battito."]],
      sp: "Prova a spiegare ogni risposta usando la formula della portata: quale dei due numeri cambia, e perché?" },

    { t: "chiudi", h: "Perché al maratoneta bastano 45 battiti", fig: "ca-duecuori", cap: "Stesso risultato, meno colpi",
      p: ["A riposo tutti hanno bisogno di circa **5 litri** di sangue al minuto.", "Un cuore non allenato ne spinge 70 mL per volta: servono 71 battiti.", "Un cuore allenato, più grande e più bravo a riempirsi, ne spinge 110 mL: gliene bastano 45."],
      sp: "Rileggi la tua ipotesi. Poi prova con i numeri: se la gittata del tuo cuore fosse 80 mL, quanti battiti ti servirebbero per arrivare a 5 litri? (5000 diviso 80 fa circa 62.)" },

    { t: "fine", h: "Sei cose da ricordare", l: ["Il cuore è una doppia pompa: la destra manda ai polmoni, la sinistra a tutto il corpo.", "Le arterie partono dal cuore, le vene tornano, nei capillari avvengono gli scambi.", "Diastole: si riempie. Sistole: spinge.", "Portata = gittata × frequenza: 5 litri a riposo, 20-25 sotto sforzo.", "220 − età stima la massima; con Karvonen calcoli la frequenza di allenamento.", "Con l'allenamento aumenta la gittata e il battito a riposo scende."],
      sp: "Copri lo schermo e racconta il viaggio di un globulo rosso, dalla punta del piede ai polmoni e ritorno, nominando ogni stanza del cuore e ogni vaso. Se ci riesci senza fermarti, sei pronto." },

    { t: "fonti", h: "Fonti", l: ["H. Tanaka e altri, «Age-predicted maximal heart rate revisited», Journal of the American College of Cardiology, 2001. doi 10.1016/s0735-1097(00)01054-8", "N. Gledhill e altri, «Endurance athletes' stroke volume does not plateau», Medicine & Science in Sports & Exercise, 1994.", "D. Corrado e altri, «Trends in sudden cardiovascular death in young competitive athletes», JAMA, 2006. doi 10.1001/jama.296.13.1593", "D. McGuire e altri, «A 30-year follow-up of the Dallas Bedrest and Training Study», Circulation, 2001; B. Saltin e altri, 1968.", "W. McArdle, F. Katch, V. Katch, Fisiologia applicata allo sport.", "E. N. Marieb, S. M. Keller, Il corpo umano, Zanichelli."] }
  ]
};
