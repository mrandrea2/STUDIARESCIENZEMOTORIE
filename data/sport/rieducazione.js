/* Rieducazione funzionale — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).rieducazione = {
  id: "rieducazione",
  tipo: "i",
  n: "Rieducazione funzionale",
  col: "#1D62A2",
  campo: "rieducazione",
  fr: "Dall'infortunio al campo, un gradino alla volta.",
  tg: ["chiuso", "tecnica", "semplice", "pocospazio"],
  idea: "Rieducare non vuol dire aspettare che passi: vuol dire ridare al corpo, nell'ordine giusto, movimento, forza, equilibrio e gesto sportivo. Si sale di un gradino quando si superano i controlli, non quando sono passati i giorni. Decidono i professionisti sanitari: qui impari a capire il percorso.",
  num: [
    ["5", "le tappe, dalla protezione al ritorno"],
    ["90%", "la forza minima rispetto all'altra gamba, nei criteri più usati"],
    ["9 mesi", "il tempo minimo consigliato da molti protocolli dopo la ricostruzione del crociato"],
    ["24 ore", "il tempo in cui un fastidio da esercizio dovrebbe sparire"]
  ],
  mis: [
    ["Elastici", "resistenza che cresce mentre si allunga"],
    ["Tavoletta e cuscino instabile", "allenano l'equilibrio della caviglia"],
    ["Gradino", "15-30 cm, per discese controllate"],
    ["Goniometro", "misura in gradi quanto si muove un'articolazione"],
    ["Scala del dolore", "da 0 a 10: di solito si lavora sotto 3"],
    ["Metro e nastro", "bastano per il test di salto su una gamba"]
  ],
  reg: [
    ["Chi fa che cosa", "Il medico fa la diagnosi. Il fisioterapista cura il recupero. Il laureato in Scienze motorie accompagna il ritorno alla forma e alla prestazione, quando la fase sanitaria è finita."],
    ["Primi giorni", "Proteggi, solleva, comprimi e informati. Evita il riposo totale prolungato. Gli antinfiammatori solo se li indica il medico."],
    ["Poi", "Carico graduale, fiducia, attività aerobica che non fa male, esercizi. Le due fasi si ricordano con la sigla inglese PEACE and LOVE."],
    ["Il dolore guida", "Un fastidio leggero che passa in giornata di solito si accetta. Se il dolore aumenta, compare gonfiore o dura il giorno dopo, si torna indietro di un gradino."],
    ["Criteri, non date", "Si avanza quando ci sono movimento completo, niente gonfiore, forza simile all'altro lato e gesti sicuri."],
    ["La testa", "La paura di farsi male di nuovo è normale e va allenata, con situazioni graduali."]
  ],
  scu: "Gli esercizi si provano da sani, come prevenzione: equilibrio, forza su una gamba, atterraggi. Chi è infortunato non resta in panchina: arbitra, cronometra, filma, tiene il diario del proprio recupero.",
  sic: "Questa scheda serve per capire e per prevenire, non per curarsi da soli. Se hai un infortunio segui solo le indicazioni di medico e fisioterapista e avvisa l'insegnante. In palestra gli esercizi si provano da sani.",
  glo: [
    ["Isometria", "Contrazione senza movimento: spesso il primo esercizio possibile."],
    ["Eccentrica", "Fase in cui il muscolo frena mentre si allunga."],
    ["Propriocezione", "Sentire la posizione del corpo senza guardarlo."],
    ["Indice di simmetria", "Il risultato di una gamba diviso per quello dell'altra, in percentuale."],
    ["Carico", "Tutto ciò che stimola il tessuto: peso, ripetizioni, velocità, salti."],
    ["Compenso", "Un movimento sbagliato che aggira la parte debole."],
    ["Recidiva", "Lo stesso infortunio che si ripete."],
    ["Rimodellamento", "La fase in cui il tessuto nuovo si organizza e diventa resistente."]
  ],
  gst: [
    {
      n: "Discesa controllata dal gradino",
      w: 220,
      top: -8,
      sf: "<path d=\"M50 160V142H110V160\" stroke-width=\"3\" fill=\"rgba(255,194,61,.25)\"/>",
      k: [
        {
          n: "In piedi",
          t: -90,
          L: [90, 90, 0],
          R: [66, 84, -10],
          A: [84, 70],
          pin: ["f", 102],
          fl: 142,
          su: "f",
          tx: "Un piede sul gradino, l'altro sospeso davanti. Mani ai fianchi o avanti per equilibrio.",
          m: "medio gluteo, che tiene il bacino dritto"
        },
        {
          n: "Scendi piano",
          s: 1.4,
          t: -76,
          L: [48, 108, 0],
          R: [50, 80, -10],
          A: [30, 10],
          pin: ["f", 102],
          fl: 142,
          su: "f",
          tx: "Tre secondi. Il ginocchio va avanti nella direzione del secondo dito del piede.",
          m: "quadricipite, che frena"
        },
        {
          n: "Sfiora",
          s: 0.8,
          t: -68,
          L: [24, 118, 0],
          R: [58, 84, -14],
          A: [16, 0],
          pin: ["f", 102],
          fl: 142,
          su: "f",
          tx: "Il tallone tocca appena terra, senza appoggiare peso.",
          m: "quadricipite e gluteo"
        },
        {
          n: "Risali",
          s: 1,
          t: -90,
          L: [90, 90, 0],
          R: [66, 84, -10],
          A: [84, 70],
          pin: ["f", 102],
          fl: 142,
          su: "f",
          tx: "Spingi con il tallone sul gradino. Se il ginocchio cade in dentro, abbassa il gradino.",
          m: "quadricipite e gluteo"
        }
      ]
    },
    {
      n: "Atterraggio su una gamba",
      w: 220,
      top: -4,
      k: [
        {
          n: "Salto piccolo",
          t: -84,
          L: [84, 96, 40],
          R: [60, 140, 70],
          A: [20, -20],
          B: [60, 20],
          x: 92,
          hy: 84,
          tx: "Pochi centimetri, in avanti. Lo sguardo è sul punto di arrivo.",
          m: "polpaccio"
        },
        {
          n: "Contatto",
          s: 0.22,
          t: -76,
          L: [66, 104, 12],
          R: [70, 150, 80],
          A: [20, 0],
          B: [120, 90],
          pin: ["f", 128],
          tx: "Avampiede, poi tutto il piede. Ginocchio già piegato.",
          m: "polpaccio e quadricipite"
        },
        {
          n: "Ammortizza",
          s: 0.2,
          t: -62,
          L: [38, 114, 0],
          R: [84, 160, 90],
          A: [8, -8],
          B: [150, 140],
          pin: ["f", 128],
          tx: "Anca e ginocchio cedono insieme. Il bacino resta orizzontale.",
          m: "quadricipite, gluteo, ischiocrurali"
        },
        {
          n: "Fermo",
          s: 1.6,
          t: -66,
          L: [44, 112, 0],
          R: [84, 160, 90],
          A: [6, -6],
          B: [152, 146],
          pin: ["f", 128],
          tx: "Tieni tre secondi senza spostare il piede. Solo allora la prova è riuscita.",
          m: "muscoli della caviglia e medio gluteo"
        }
      ]
    }
  ],
  fond: [
    ["Movimento completo", "Prima si recupera l'ampiezza, senza dolore e senza forzare.", "Saltare questa fase per arrivare subito ai pesi."],
    ["Attivazione", "Contrazioni isometriche: il muscolo lavora senza muovere l'articolazione.", "Trattenere il fiato."],
    ["Forza su un lato", "Esercizi su una gamba sola, per non far lavorare al posto suo quella sana.", "Guardare solo l'esercizio a due gambe: nasconde le differenze."],
    ["Equilibrio", "Superfici e situazioni sempre meno prevedibili.", "Restare per settimane sullo stesso esercizio facile."],
    ["Atterraggio", "Ginocchio in linea con il piede, discesa morbida.", "Lasciar cadere il ginocchio in dentro."]
  ],
  ruo: {
    t: "Chi lavora con te",
    v: [
      ["Medico dello sport o ortopedico", "Fa la diagnosi, decide esami e cure, dà il via libera."],
      ["Fisioterapista", "Guida il recupero: dolore, movimento, forza."],
      ["Chinesiologo", "Laureato in Scienze motorie: con la fase sanitaria finita riporta alla forma e alla prestazione. Dal 2021 la legge riconosce il chinesiologo sportivo e quello delle attività preventive e adattate."],
      ["Psicologo", "Aiuta con la paura di rifarsi male e con la frustrazione dell'attesa."],
      ["Tu", "Fai gli esercizi, racconti sintomi e dubbi, rispetti i tempi: è metà del risultato."]
    ]
  },
  tat: {
    t: "Tre percorsi a confronto",
    v: [
      ["Distorsione lieve di caviglia", "Pochi giorni di protezione, poi movimento ed equilibrio. Spesso si torna a giocare in due-sei settimane, se si superano i controlli."],
      ["Stiramento muscolare", "Corsa graduale e forza in allungamento. Tornare al primo giorno senza dolore è la causa più comune delle ricadute."],
      ["Ricostruzione del crociato", "Mesi di forza, salti e controllo. Molti protocolli chiedono almeno nove mesi, più i test superati."],
      ["Tendine che fa male", "Il riposo totale lo indebolisce: serve un carico dosato, che cresce piano."]
    ]
  },
  cor: {
    p: [3, 1, 2, 4, 4, 2],
    e: "Un tessuto guarisce in tre tempi: infiammazione, riparazione, rimodellamento. Il carico giusto al momento giusto dice alle fibre come disporsi. Troppo poco le lascia deboli, troppo le rovina.",
    m: [
      ["Caviglia", "peronieri e polpaccio, che la stabilizzano"],
      ["Ginocchio", "quadricipite e ischiocrurali in equilibrio tra loro"],
      ["Anca", "medio gluteo, che impedisce al ginocchio di cadere in dentro"],
      ["Tronco", "addominali e schiena, base di ogni gesto"]
    ],
    d: [
      "Nei pallavolisti che avevano già avuto una distorsione, un programma con la tavoletta di equilibrio ha ridotto le ricadute.",
      "Verhagen e altri, American Journal of Sports Medicine, 2004",
      "10.1177/0363546503262177"
    ]
  },
  inf: [
    ["Ricaduta", "Il dolore passa prima che tornino forza e controllo.", "Test su una gamba, confronto con l'altra, rientro a tappe."],
    ["Compenso", "Si zoppica o si carica l'altra gamba e nasce un secondo problema.", "Specchio, video, esercizi su un lato alla volta."],
    ["Paura del movimento", "Si evita il gesto che ha fatto male.", "Situazioni graduali: prima da solo, poi con un compagno, poi in partita."]
  ],
  ris: [
    ["2 min", "Cammino con cambi di appoggio: punta, tallone, bordi del piede."],
    ["3 min", "Mobilità di caviglia e anca, ginocchio al muro."],
    ["3 min", "Ponte, squat, polpacci: dieci lente per tipo."],
    ["2 min", "Equilibrio su un piede, 30 secondi per lato."]
  ],
  prog: [
    {
      t: "Proteggi",
      ob: "Ridurre gonfiore e dolore",
      es: ["Movimenti piccoli e senza dolore delle articolazioni vicine", "Allenamento del resto del corpo, se il medico è d'accordo"],
      ok: "il gonfiore è diminuito e cammini senza zoppicare."
    },
    {
      t: "Muovi",
      ob: "Recuperare l'ampiezza",
      es: ["Caviglia: disegna l'alfabeto con il piede, ginocchio al muro", "Contrazioni isometriche da 20-30 secondi"],
      ok: "il movimento è uguale all'altro lato."
    },
    {
      t: "Rinforza",
      ob: "Ridare forza",
      es: ["Da due gambe a una gamba: squat, ponte, polpacci", "Discese lente in 3-4 secondi"],
      ok: "arrivi ad almeno l'80% dell'altra gamba."
    },
    {
      t: "Controlla",
      ob: "Equilibrio, salti, corsa",
      es: ["Equilibrio a stella, atterraggi su due piedi e poi su uno", "Corsa a intervalli: 1 minuto di corsa e 1 di cammino"],
      ok: "salti su una gamba almeno il 90% rispetto all'altra."
    },
    {
      t: "Torna",
      ob: "Rientrare nello sport",
      es: ["Gesti del tuo sport da soli, poi con un compagno, poi in partita ridotta", "Allenamento intero prima della gara intera"],
      ok: "hai il via libera di chi ti segue e hai di nuovo fiducia nel gesto."
    }
  ],
  ese: [
    {
      n: "Le mie due gambe",
      org: "a coppie",
      q: "3 prove per lato",
      c: "Salto in lungo su una gamba con arrivo fermo. Dividi il risultato più basso per il più alto e moltiplica per 100: è l'indice di simmetria.",
      f: "Solo equilibrio su un piede.",
      d: "Tre salti di fila."
    },
    {
      n: "Alfabeto con la caviglia",
      org: "individuale",
      q: "1 volta per piede",
      c: "Seduto, disegna in aria le lettere con la punta del piede.",
      f: "Metà alfabeto.",
      d: "In equilibrio sull'altro piede."
    },
    {
      n: "Equilibrio che cambia",
      org: "a coppie",
      q: "4 volte 30 secondi",
      c: "Su un piede, il compagno ti lancia una palla in punti diversi.",
      f: "Palla consegnata in mano.",
      d: "Su un tappetino morbido."
    },
    {
      n: "Scrivi il protocollo",
      org: "gruppi di 4",
      q: "20 minuti",
      c: "Un caso: distorsione di caviglia lieve in una pallavolista. Scrivete tappe, esercizi e criteri per salire di gradino.",
      f: "Con le tappe già scritte.",
      d: "Aggiungete il ritorno al muro e alla schiacciata."
    },
    {
      n: "Discesa dal gradino",
      org: "a coppie",
      q: "3 × 8 per gamba",
      c: "Su un gradino, scendi piano fino a sfiorare terra con il tallone dell'altro piede. Il compagno controlla il ginocchio.",
      f: "Gradino basso.",
      d: "In quattro secondi."
    },
    {
      n: "Orologio",
      org: "individuale",
      q: "2 giri per piede",
      c: "In equilibrio al centro, tocca con l'altro piede le ore di un orologio disegnato a terra.",
      f: "Ore 12, 3 e 9.",
      d: "Ora chiamata dal compagno."
    },
    {
      n: "Diario del recupero",
      org: "gruppi di 3",
      q: "20 minuti",
      c: "Inventate due settimane di un atleta infortunato: dolore, esercizi, umore. Un altro gruppo decide se può salire di gradino.",
      f: "Una settimana.",
      d: "Inserite un errore da scoprire."
    },
    {
      n: "Passeggero cieco",
      org: "a coppie",
      q: "3 volte 1 minuto",
      c: "In equilibrio su un piede a occhi chiusi, il compagno ti sfiora le spalle in punti diversi: resta fermo.",
      f: "Occhi aperti.",
      d: "Su un materassino."
    }
  ],
  per: {
    t: "Circuito caviglia e ginocchio",
    mat: "tappetini, elastici, step, coni, palla",
    tempo: "40 secondi di lavoro, 30 di recupero, 2 giri",
    st: [
      ["Ginocchio al muro", "Tallone sempre a terra."],
      ["Ponte", "Su due gambe o su una."],
      ["Polpacci", "Salita veloce, discesa lenta."],
      ["Stella", "Tocca le tre direzioni."],
      ["Passi laterali", "Con elastico sopra le ginocchia."],
      ["Atterraggio", "Dal gradino, fermo per 3 secondi."]
    ]
  },
  mod: [
    ["Che cos'è un infortunio?", "Tessuti, fasi di guarigione, che cosa fare nei primi giorni.", "Sai spiegare perché il riposo totale non basta."],
    ["Muovere", "Ampiezza di caviglia, ginocchio, anca; misure.", "Confronti i due lati."],
    ["Forza su una gamba", "Ponte, gradino, squat; compensi da osservare.", "Il ginocchio resta in linea."],
    ["Equilibrio e atterraggi", "Stella, salti su due piedi e su uno.", "Atterri fermo per tre secondi."],
    ["Test e criteri", "Salto su una gamba, indice di simmetria, discussione di un caso.", "Decidi in base ai dati."],
    ["Prevenire", "Ogni gruppo costruisce un riscaldamento di dieci minuti per uno sport e lo guida.", "La classe lo esegue bene."]
  ],
  casi: [
    ["Tre settimane dopo una distorsione un ragazzo non ha dolore, ma su una gamba salta il 75% rispetto all'altra. Può giocare la partita?", "Non ancora: manca forza e controllo. Il rischio di farsi male di nuovo è alto."],
    ["Dopo l'esercizio di ieri il ginocchio è più gonfio. Si continua?", "No: si torna al gradino prima e si avvisa chi segue il recupero."],
    ["Una compagna ha sentito uno schiocco nel ginocchio, che si è gonfiato in poche ore. Aspettate qualche giorno?", "No, serve subito una visita medica. Schiocco e gonfiore rapido sono segnali da non ignorare."]
  ],
  qz: [
    ["Quando si passa al gradino successivo?", ["Quando sono passate due settimane", "Quando si superano i controlli", "Quando il dolore scompare per un giorno", "Quando lo decide la squadra"], 1, "Contano movimento, gonfiore, forza e controllo del gesto."],
    ["Perché il riposo totale prolungato è sconsigliato?", ["Perché le articolazioni ferme si consumano di più che in movimento", "Perché i tessuti hanno bisogno di stimoli per diventare forti", "Perché il dolore, senza movimento, di notte diventa sempre più forte", "Perché dopo una settimana a letto si perde tutta la forza"], 1, "Dopo i primi giorni serve un carico graduale, scelto da chi ti segue."],
    ["Salti 120 cm con la gamba infortunata e 150 con l'altra. L'indice è", ["70%", "75%", "80%", "90%"], 2, "120 ÷ 150 × 100 = 80%: sotto il 90% richiesto di solito."],
    ["Il giorno dopo gli esercizi il ginocchio è gonfio. Che cosa significa?", ["Che il carico era troppo: si torna indietro", "Che sta funzionando: si può aumentare", "Che è normale: si continua allo stesso modo", "Che bisogna fermarsi del tutto per un mese"], 0, "Il gonfiore è un segnale oggettivo: si scala e si avvisa chi segue il recupero."],
    ["Quale muscolo aiuta il ginocchio a non cadere in dentro?", ["Il bicipite del braccio", "Il gran pettorale", "Il tibiale anteriore", "Il medio gluteo"], 3, "Stabilizza il bacino e controlla la posizione della coscia."],
    ["Chi dà il via libera dopo un infortunio serio?", ["L'allenatore", "Il compagno di squadra più esperto", "Il medico, con chi segue il recupero", "Tu, quando ti senti pronto"], 2, "La decisione è condivisa, ma la responsabilità sanitaria è del medico."]
  ],
  oss: [
    "Controlla l'allineamento di anca, ginocchio e piede.",
    "Esegue lentamente, senza compensare.",
    "Racconta con precisione che cosa sente.",
    "Rispetta i criteri prima di aumentare.",
    "Aiuta un compagno infortunato a partecipare."
  ],
  sto: [
    ["II secolo", "Galeno cura i gladiatori a Pergamo e studia ferite, muscoli e movimento."],
    ["1813", "A Stoccolma Per Henrik Ling apre un istituto di ginnastica con una parte dedicata alla cura: è una delle radici della fisioterapia."],
    ["1914-1918", "Milioni di feriti e mutilati di guerra: gli eserciti creano reparti per la rieducazione."],
    ["2019", "Gli studiosi canadesi Blaise Dubois e Jean-François Esculier propongono PEACE and LOVE al posto del vecchio consiglio «ghiaccio e riposo»."]
  ],
  gen: [
    ["Gianmarco Tamberi", "Nel 2016 si rompe un legamento della caviglia poche settimane prima dei Giochi. Cinque anni dopo vince l'oro a Tokyo e porta in pista il vecchio gesso, con la scritta «Road to Tokyo»."],
    ["Ludwig Guttmann", "Neurologo fuggito dalla Germania nazista. Dimostra che lo sport restituisce forza, autonomia e voglia di vivere ai feriti di guerra: da lì nascono le Paralimpiadi."]
  ],
  ada: "Per molte persone la rieducazione è il primo passo verso uno sport nuovo: basket in carrozzina, nuoto, handbike. Il Comitato Italiano Paralimpico collabora con unità spinali e centri di riabilitazione per far provare gli sport.",
  lega: [
    ["Scienze", "Infiammazione, riparazione, rimodellamento: le tre fasi della guarigione di un tessuto."],
    ["Storia", "La Grande guerra e i mutilati: come cambia lo sguardo della società sulla disabilità."],
    ["Matematica", "L'indice di simmetria è un rapporto: calcolalo con i tuoi dati e discuti l'errore di misura."]
  ],
  temi: ["il-primo-soccorso", "le-articolazioni", "sistema-muscolare"],
  fonti: [
    "Dubois ed Esculier, Soft-tissue injuries simply need PEACE and LOVE, British Journal of Sports Medicine (2020)",
    "Revisione sui criteri di ritorno allo sport dopo la ricostruzione del crociato, The Knee (2025)",
    "Verhagen e altri, American Journal of Sports Medicine (2004)",
    "Decreto legislativo 36 del 2021, articolo 41"
  ],
  et: { reg: "Principi essenziali", casi: "Che cosa decidi?", casiS: "Segui il percorso di un atleta infortunato. Rispondi, poi apri e controlla." }
};
