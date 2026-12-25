/* Scherma — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).scherma = {
  id: "scherma",
  tipo: "i",
  n: "Scherma",
  col: "#3D4A7A",
  campo: "scherma",
  fr: "Una conversazione velocissima fatta di domande e risposte.",
  tg: ["chiuso", "velocita", "decisione", "coppia", "precisione"],
  idea: "Toccare senza farsi toccare. Ogni azione è una domanda a cui l'altro risponde con una parata, una fuga o un contrattacco. Chi capisce prima le intenzioni dell'altro vince, anche se è meno veloce.",
  num: [
    ["3", "le armi: fioretto, spada, sciabola"],
    ["5", "stoccate in girone, in 3 minuti"],
    ["15", "stoccate negli assalti a eliminazione"],
    ["14 m", "la lunghezza della pedana"]
  ],
  mis: [
    ["Pedana", "14 m, larga da 1,50 a 2 m"],
    ["Fioretto", "lama di 90 cm, al massimo 500 g; punta che scatta a 500 g di pressione"],
    ["Spada", "lama di 90 cm, al massimo 770 g; punta a 750 g"],
    ["Sciabola", "lama di 88 cm, al massimo 500 g; basta il contatto"],
    ["Protezioni", "maschera, corazzetta, divisa, guanto; giubbetto metallico in fioretto e sciabola"],
    ["Assalto", "5 stoccate in 3 minuti nel girone, 15 in tre tempi da 3 minuti a eliminazione"]
  ],
  reg: [
    ["Fioretto", "Si tocca solo di punta e solo il tronco. Conta la convenzione: ha ragione chi ha iniziato l'attacco o chi ha parato."],
    ["Spada", "Si tocca di punta su tutto il corpo. Nessuna convenzione: chi tocca per primo segna, e se si toccano insieme segnano entrambi."],
    ["Sciabola", "Di punta, di taglio e controtaglio, dalla cintura in su. Vale la convenzione."],
    ["Pedana", "Uscire di lato fa perdere un metro. Uscire dal fondo con entrambi i piedi vale una stoccata per l'altro."],
    ["Cartellini", "Giallo per l'avvertimento, rosso con una stoccata all'avversario, nero per l'espulsione."],
    ["Saluto", "Si saluta l'avversario, l'arbitro e il pubblico prima e dopo l'assalto."]
  ],
  scu: "Con fioretti di plastica e maschere leggere si gioca ovunque: bastano una striscia di nastro di dieci metri e un cerchio come bersaglio. Prima si lavora sulla distanza, senza arma, toccando la spalla del compagno.",
  sic: "Maschera sempre, anche con le armi di plastica. Mai puntare l'arma verso chi non è in guardia. Le armi si portano con la punta verso il basso.",
  glo: [
    ["Convenzione", "La regola di fioretto e sciabola che assegna il punto a chi ha la priorità."],
    ["Stoccata", "Il colpo valido, il «punto»."],
    ["Affondo", "Distensione del braccio e passo lungo della gamba davanti."],
    ["Parata", "Azione della lama che devia quella dell'avversario."],
    ["Cavazione", "Passare con la punta sotto la lama dell'altro per liberarsi."],
    ["Misura", "La distanza tra i due schermidori."],
    ["In guardia", "Posizione di partenza e comando dell'arbitro: en garde."],
    ["Assalto", "Il combattimento tra due schermidori."]
  ],
  gst: [
    {
      n: "Affondo",
      w: 340,
      tl: "lama",
      sf: "<circle cx=\"318\" cy=\"84\" r=\"11\" stroke-width=\"2.4\"/><circle cx=\"318\" cy=\"84\" r=\"3\" fill=\"#FFC23D\" stroke=\"none\"/><path d=\"M318 96V160\" stroke-width=\"2\"/>",
      k: [
        {
          n: "In guardia",
          t: -88,
          L: [36, 98, 0],
          R: [142, 84, 0],
          A: [48, 2],
          B: [206, -70],
          ra: -4,
          pin: ["f2", 74],
          tx: "Piedi ad angolo retto, ginocchia piegate, busto dritto. La punta guarda il bersaglio.",
          m: "quadricipiti e adduttori"
        },
        {
          n: "Distendi il braccio",
          s: 0.35,
          t: -87,
          L: [36, 98, 0],
          R: [142, 84, 0],
          A: [6, 0],
          B: [206, -60],
          ra: -1,
          pin: ["f2", 74],
          tx: "Prima il braccio, sempre. Nel fioretto è il gesto che ti dà la priorità.",
          m: "deltoide e tricipite"
        },
        {
          n: "Lancia il piede",
          s: 0.2,
          t: -84,
          L: [12, 40, -22],
          R: [148, 126, 30],
          A: [2, 0],
          B: [186, 176],
          ra: 0,
          pin: ["f2", 74],
          tx: "Il piede davanti sfiora il pavimento, la gamba dietro si distende con forza.",
          m: "gluteo e polpaccio della gamba dietro"
        },
        {
          n: "Affondo",
          s: 0.18,
          t: -78,
          L: [16, 92, 0],
          R: [144, 145, 20],
          A: [2, 0],
          B: [164, 160],
          ra: 0,
          pin: ["f2", 74],
          tx: "Ginocchio sopra il piede, busto dritto, braccio dietro che bilancia. Tocca e fermati.",
          m: "quadricipite e gluteo, che frenano"
        },
        {
          n: "Torna in guardia",
          s: 0.4,
          t: -88,
          L: [36, 98, 0],
          R: [142, 84, 0],
          A: [48, 2],
          B: [206, -70],
          ra: -4,
          pin: ["f2", 74],
          tx: "Spingi con il tallone davanti e rientra: chi resta in affondo è un bersaglio facile.",
          m: "quadricipite"
        }
      ]
    }
  ],
  fond: [
    ["Guardia", "Piedi ad angolo retto, ginocchia piegate, busto dritto, arma davanti.", "Stare con le gambe distese."],
    ["Passo avanti e indietro", "Muovi prima il piede dalla parte in cui vai, senza saltellare.", "Unire i talloni."],
    ["Affondo", "Distendi prima il braccio, poi lancia il piede davanti spingendo con la gamba dietro.", "Partire con il piede e distendere il braccio dopo."],
    ["Parata e risposta", "Sposta la lama dell'altro con la parte forte della tua, poi rispondi subito.", "Fare parate troppo larghe."]
  ],
  ruo: {
    t: "Le azioni",
    v: [
      ["Attacco semplice", "Braccio disteso e affondo, in un tempo solo."],
      ["Finta", "Minacci un bersaglio per farlo proteggere, poi ne colpisci un altro."],
      ["Parata e risposta", "Sposti la lama dell'altro e riparti subito."],
      ["Contrattacco", "Colpisci mentre l'altro sta ancora arrivando: funziona se sei in anticipo netto."],
      ["Seconda intenzione", "Attacchi per farti parare e hai già pronta la replica."]
    ]
  },
  tat: {
    t: "Tattica",
    v: [
      ["La distanza è la tua prima difesa", "Se l'altro deve fare un passo prima dell'affondo, hai il tempo di vederlo partire."],
      ["Cambia ritmo", "Passi uguali diventano prevedibili. Rallenta, poi accelera di colpo."],
      ["Raccogli informazioni", "Nei primi scambi prova azioni piccole per scoprire come reagisce: para, arretra o contrattacca?"],
      ["Gestisci la pedana", "Tenere l'altro negli ultimi due metri vale quasi una stoccata: può solo venire avanti."],
      ["Nella spada il pari può bastare", "Se sei in vantaggio, il colpo doppio ti avvicina alla vittoria. Nel fioretto e nella sciabola no."]
    ]
  },
  sch: [
    {
      n: "Attacco, parata, risposta",
      vz: [14, 5],
      sf: "<rect x=\"0\" y=\"1.4\" width=\"14\" height=\"2.2\" class=\"cp-f\"/><path d=\"M7 1.4V3.6M5 1.4V3.6M9 1.4V3.6\" class=\"cp-l cp-h\"/><path d=\"M2 1.4V3.6M12 1.4V3.6\" class=\"cp-l\"/>",
      g: { A: [4.8, 2.5], x: [9.2, 2.5] },
      st: [
        { tx: "A avanza e distende il braccio per primo: nel fioretto e nella sciabola ora la priorità è sua.", m: { A: [6.9, 2.5] }, s: 0.9 },
        { tx: "B fa un piccolo passo indietro e para: sposta la lama. La priorità passa a lui.", m: { x: [9.8, 2.5] }, s: 0.8 },
        { tx: "Risposta immediata: B va in affondo mentre A sta ancora tornando in guardia.", m: { x: [8.2, 2.5], A: [6.4, 2.5] }, s: 0.7 },
        {
          tx: "Se A avesse arretrato subito dopo l'attacco, la risposta sarebbe caduta nel vuoto. La distanza decide più della lama.",
          m: { A: [4.6, 2.5], x: [7.6, 2.5] },
          s: 1.1
        }
      ]
    }
  ],
  cor: {
    p: [3, 5, 3, 4, 5, 5],
    e: "Azioni di pochi secondi e pause frequenti, ma una gara può durare tutta la giornata. Servono scatti esplosivi e una testa lucida per ore.",
    m: [
      ["Affondo", "quadricipite e gluteo della gamba davanti, che frena"],
      ["Spinta", "polpaccio e gluteo della gamba dietro"],
      ["Braccio armato", "deltoide e muscoli dell'avambraccio"],
      ["Guardia", "adduttori e core, sempre attivi"]
    ],
    d: [
      "In un torneo internazionale si tira davvero solo per il 18% del tempo totale: da 17 a 48 minuti in una giornata di gara.",
      "Roi e Bianchedi, Sports Medicine, 2008",
      "10.2165/00007256-200838060-00003"
    ]
  },
  inf: [
    ["Caviglia", "È l'infortunio più frequente, durante affondi e cambi di direzione.", "Piede davanti dritto verso l'avversario, equilibrio, scarpe adatte."],
    ["Ischiocrurali e adduttori", "Affondi lunghi a freddo.", "Slanci e mezzi affondi prima di spingere al massimo."],
    ["Un lato più forte dell'altro", "Si lavora sempre dalla stessa parte.", "Allena anche la guardia opposta e la forza su una gamba sola."]
  ],
  ris: [
    ["2 min", "Corsa, passi laterali, saltelli."],
    ["2 min", "Mobilità di anche e caviglie, mezzi affondi."],
    ["3 min", "Passi in guardia con cambi di ritmo al segnale."],
    ["3 min", "Affondi al bersaglio, prima lenti e poi veloci."]
  ],
  prog: [
    {
      t: "Muoviti in guardia",
      ob: "Passi e distanza",
      es: ["Specchio: a coppie, mantieni la stessa distanza", "Passo avanti, passo indietro, arresto al segnale"],
      ok: "Tieni la distanza per un minuto."
    },
    {
      t: "Tocca il guanto",
      ob: "Scelta di tempo",
      es: ["Uno lascia cadere un guanto, l'altro lo prende in affondo", "Tocca la spalla del compagno senza farti toccare"],
      ok: "Prendi il guanto 6 volte su 10."
    },
    {
      t: "Arma in mano",
      ob: "Precisione della punta",
      es: ["Con fioretto di plastica, tocca un bersaglio al muro", "Prima il braccio, poi le gambe"],
      ok: "5 tocchi di fila sul bersaglio."
    },
    {
      t: "Parata e risposta",
      ob: "Difendersi e ripartire",
      es: ["Attacco semplice, parata, risposta: ruoli fissi", "Chi attacca può fare una finta"],
      ok: "Rispondi subito dopo la parata."
    },
    {
      t: "Assalto",
      ob: "Applicare regole e arbitraggio",
      es: ["Assalti a 5 stoccate con arbitro e segnapunti", "Girone da 4"],
      ok: "Sai dire chi ha attaccato e chi ha risposto."
    }
  ],
  ese: [
    {
      n: "Distanza con il bastone",
      org: "a coppie",
      q: "4 volte 1 minuto",
      c: "Un bastone tenuto tra i palmi dei due: ci si muove senza farlo cadere.",
      f: "Passi lenti.",
      d: "Cambi di direzione improvvisi."
    },
    {
      n: "Affondo misurato",
      org: "individuale",
      q: "10 ripetizioni",
      c: "Segna la distanza del tuo affondo con il gesso e prova ad allungarla senza perdere equilibrio.",
      f: "Mezzo affondo.",
      d: "Passo avanti e affondo."
    },
    {
      n: "Semaforo",
      org: "a coppie",
      q: "3 minuti",
      c: "Il compagno apre e chiude il bersaglio: attacchi solo quando è libero.",
      f: "Segnale vocale.",
      d: "Con una finta falsa apertura."
    },
    {
      n: "Doppia squadra",
      org: "squadre da 3",
      q: "staffetta a 15",
      c: "Assalti a staffetta: il punteggio continua da un compagno all'altro.",
      f: "A 9 stoccate.",
      d: "Con cambio di avversario."
    },
    {
      n: "Tocca il ginocchio",
      org: "a coppie, senza arma",
      q: "6 volte 30 secondi",
      c: "In guardia, prova a toccare il ginocchio dell'altro senza farti toccare. È la distanza della scherma, giocando.",
      f: "Spalla al posto del ginocchio.",
      d: "Solo dopo una finta."
    },
    {
      n: "Dai e rispondi",
      org: "a coppie",
      q: "3 serie da 10",
      c: "Uno attacca, l'altro para e risponde, il primo para la risposta. Ritmo costante.",
      f: "Due sole azioni.",
      d: "Il ritmo accelera a ogni ripetizione."
    },
    {
      n: "Ultimi due metri",
      org: "a coppie",
      q: "8 azioni",
      c: "Uno parte con i piedi quasi sul fondo pedana: deve uscirne con una sola azione vincente.",
      f: "Quattro metri.",
      d: "Chi attacca può fare una finta."
    },
    {
      n: "Chi ha ragione?",
      org: "gruppi di 3",
      q: "10 azioni",
      c: "Due tirano al rallentatore, il terzo ricostruisce ad alta voce: attacco, parata, risposta. Poi assegna il punto.",
      f: "Azioni annunciate prima.",
      d: "Velocità reale."
    }
  ],
  per: {
    t: "Percorso dello schermidore",
    mat: "fioretti di plastica, maschere, bersagli, coni",
    tempo: "2 minuti per stazione",
    st: [
      ["Passi", "Avanti e indietro lungo una linea."],
      ["Guanto", "Reazione e affondo."],
      ["Bersaglio", "Tre altezze diverse."],
      ["Affondi", "Dieci per gamba."],
      ["Parate", "In coppia, a ritmo."],
      ["Assalto", "Primo a 3 stoccate."]
    ]
  },
  mod: [
    ["Distanza", "Specchio, bastone tra i palmi, tocca la spalla.", "Mantieni la misura mentre l'altro si muove."],
    ["Guardia e passi", "Passo avanti, indietro, arresto, affondo.", "Affondi senza perdere equilibrio."],
    ["La punta", "Bersagli a muro, braccio prima delle gambe.", "Cinque tocchi su sette."],
    ["Parare e rispondere", "Parate semplici, risposta immediata.", "La risposta parte senza pausa."],
    ["Fintare", "Finta e cavazione, seconda intenzione.", "L'altro abbocca almeno una volta su tre."],
    ["Torneo a squadre", "Assalti a cinque, giudice, segnapunti, saluto.", "Sai ricostruire l'ultima azione."]
  ],
  casi: [
    ["Spada: i due si toccano nello stesso istante. Che cosa segni?", "Una stoccata a testa."],
    ["Fioretto: Anna attacca, Bruno para e risponde, si accendono tutte e due le lampade. Di chi è il punto?", "Di Bruno: dopo la parata la ragione passa a lui."],
    ["Sciabola: il colpo arriva sulla coscia. Vale?", "No, il bersaglio valido va dalla cintura in su."]
  ],
  qz: [
    ["Fioretto: tu attacchi, l'altro para e risponde, vi toccate insieme. Di chi è il punto?", ["Tuo, perché hai attaccato per primo", "Di tutti e due: è un colpo doppio", "Di nessuno: si torna in guardia", "Dell'altro, perché ha parato"], 3, "Con la parata la priorità passa a chi ha difeso."],
    ["Nella spada il bersaglio valido è", ["tutto il corpo", "solo il tronco", "dalla cintura in su", "solo il braccio armato"], 0, "Per questo gli spadisti si tengono più lontani e colpiscono spesso mano e piede."],
    ["Nell'affondo che cosa si muove per primo?", ["Il piede davanti", "Il piede dietro", "Il braccio armato", "Il busto"], 2, "Il braccio disteso dà la priorità e accorcia il tempo in cui sei scoperto."],
    ["Perché la finta funziona?", ["Perché l'arbitro dà la priorità a chi si muove per primo", "Perché l'altro reagisce a un'azione che non arriva", "Perché la lama avversaria si piega e perde velocità", "Perché per regolamento una finta non si può parare"], 1, "Il tempo di reazione non si può accorciare molto: se lo spendi per la finta, sei in ritardo sul colpo vero."],
    ["Esci dal fondo della pedana con entrambi i piedi. Che cosa succede?", ["Si torna al centro senza conseguenze", "Perdi l'assalto", "Una stoccata all'avversario", "Ricevi un cartellino nero"], 2, "Uscire di lato invece fa perdere un metro."],
    ["In una giornata di gara quanto si tira davvero?", ["Meno di un quinto del tempo", "Circa la metà del tempo", "Quasi tutto il tempo di gara", "Un minuto per ogni assalto"], 0, "Il 18%: per questo contano recupero, concentrazione e riscaldamenti ripetuti."]
  ],
  oss: [
    "Mantiene la guardia con ginocchia piegate.",
    "Distende il braccio prima di muovere le gambe.",
    "Controlla la distanza e non si butta.",
    "Risponde subito dopo la parata.",
    "Saluta, riconosce la stoccata ricevuta, porta l'arma in sicurezza."
  ],
  sto: [
    ["1536", "Il bolognese Achille Marozzo pubblica un trattato di scherma letto in tutta Europa."],
    ["XVII secolo", "Il duello è vietato quasi ovunque ma resta una pratica della nobiltà."],
    ["1896", "La scherma è presente già alla prima Olimpiade moderna e non è mai mancata."],
    ["1936-1960", "Edoardo Mangiarotti vince 13 medaglie olimpiche."],
    ["2016 e 2021", "Bebe Vio vince l'oro paralimpico nel fioretto in carrozzina."]
  ],
  gen: [
    ["Valentina Vezzali", "Di Jesi: sei ori olimpici, tre dei quali di fila nel fioretto individuale, dal 2000 al 2008."],
    ["Nedo Nadi", "Livornese. Ad Anversa, nel 1920, vince cinque ori in una sola Olimpiade e in tutte e tre le armi."],
    ["La spada femminile a Parigi", "Nel 2024 Rossella Fiamingo, Mara Navarria, Giulia Rizzi e Alberta Santuccio battono la Francia in casa: è il primo oro olimpico della squadra."]
  ],
  ada: "Nella scherma in carrozzina le sedie sono fissate al suolo a una distanza misurata: non si può arretrare, quindi tutto si gioca su busto, braccio e velocità di mano. È alle Paralimpiadi fin dalla prima edizione, a Roma nel 1960.",
  lega: [
    ["Italiano", "Il duello di Lodovico nei Promessi sposi, capitolo IV: onore, violenza e pentimento."],
    ["Francese", "I comandi internazionali: en garde, prêts, allez, halte."],
    ["Scienze", "Tempo di reazione semplice e di scelta: perché la finta funziona."]
  ],
  temi: ["il-sistema-nervoso", "le-capacita-coordinative", "disabilita-e-sport-le-paralimpiadi"],
  fonti: [
    "Fédération Internationale d'Escrime, Technical Rules",
    "Federazione Italiana Scherma",
    "Roi e Bianchedi, Sports Medicine (2008)",
    "Harmer, British Journal of Sports Medicine (2019)"
  ]
};
