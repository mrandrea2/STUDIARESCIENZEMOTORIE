/* Calisthenics — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).calisthenics = {
  id: "calisthenics",
  tipo: "i",
  n: "Calisthenics",
  col: "#0B6878",
  campo: "calisthenics",
  fr: "Forza con il peso del proprio corpo, dalla sbarra alla verticale.",
  tg: ["aperto", "forza", "mobilita", "semplice", "pocospazio"],
  idea: "Non aggiungi chili: cambi la leva. Un piegamento diventa più difficile se allontani le mani dal baricentro o usi un braccio solo. Così ogni esercizio ha decine di livelli e il progresso si misura in forma e secondi, non in peso.",
  num: [
    ["4", "i gesti di base: trazione, piegamento, dip, squat"],
    ["2", "i tipi di gara: freestyle e forza"],
    ["3-5 secondi", "la tenuta da cui partire per una posizione statica"],
    ["2", "volte a settimana per ogni gruppo muscolare, all'inizio"]
  ],
  mis: [
    ["Sbarra alta", "a circa 2,40 m, diametro di 28-35 mm"],
    ["Parallele", "alte 1,20-1,30 m, distanti 50-60 cm"],
    ["Sbarra bassa", "a circa 90 cm, per le trazioni orizzontali"],
    ["Elastici", "tolgono una parte del peso: più sono spessi, più aiutano"],
    ["Magnesite", "asciuga le mani e migliora la presa"],
    ["Dove allenarsi", "parchi con strutture all'aperto, spalliera e quadro svedese in palestra"]
  ],
  reg: [
    ["Freestyle", "A turno, su sbarre e a terra. I giudici guardano posizioni statiche, movimenti dinamici, combinazioni ed esecuzione."],
    ["Forza", "Vince chi fa più ripetizioni valide, oppure chi solleva più zavorra."],
    ["Trazione valida", "Si parte a braccia distese e si arriva con il mento sopra la sbarra, senza slancio delle gambe."],
    ["Dip valido", "Si scende finché la spalla è alla stessa altezza del gomito o sotto, poi si torna a braccia distese."],
    ["Streetlifting", "Trazione e dip con zavorra: si sommano i carichi migliori."],
    ["Ripetizione nulla", "Slancio, mezzo movimento o appoggio dei piedi: non si conta."]
  ],
  scu: "Spalliera, panche e parallele basse bastano per tutti i livelli. Ognuno lavora sulla propria variante: nella stessa stazione uno fa piegamenti con le mani su un rialzo e un altro a terra.",
  sic: "Controlla che la sbarra sia fissa e il pavimento libero. Tendini e gomiti si adattano più lentamente dei muscoli: aumenta poco alla volta e lascia almeno un giorno tra due allenamenti di trazioni. Un dolore al gomito che dura più giorni non va ignorato.",
  glo: [
    ["Barchetta", "Posizione supina con spalle e gambe sollevate e schiena bassa a terra: in inglese hollow."],
    ["Discesa lenta", "La fase in cui il muscolo frena: fa guadagnare molta forza."],
    ["Isometria", "Tenere una posizione senza muoversi."],
    ["Dip", "Piegamento delle braccia tra due appoggi paralleli."],
    ["Leva", "Quanto è lontano il peso dal punto di appoggio: più è lunga, più è difficile."],
    ["Zavorra", "Peso aggiunto al corpo."],
    ["Depressione delle scapole", "Portare le spalle verso il basso, lontano dalle orecchie."],
    ["Salita in forza", "Dalla posizione appesa a sopra la sbarra."]
  ],
  gst: [
    {
      n: "Trazione alla sbarra",
      w: 180,
      top: -22,
      sf: "<path d=\"M40 14H150\" stroke-width=\"5\"/>",
      k: [
        {
          n: "Appeso",
          t: -88,
          L: [92, 100, 30],
          A: [-90, -90],
          hang: [98, 14],
          tx: "Braccia distese, addome attivo, piedi uniti. Presa poco più larga delle spalle.",
          m: "flessori delle dita"
        },
        {
          n: "Prima le scapole",
          s: 0.5,
          t: -96,
          L: [84, 98, 30],
          A: [-84, -92],
          hang: [98, 14],
          tx: "Allontana le spalle dalle orecchie senza piegare i gomiti.",
          m: "trapezio inferiore e gran dorsale"
        },
        {
          n: "Tira",
          s: 0.45,
          t: -100,
          L: [82, 102, 30],
          A: [-22, -118],
          hang: [98, 14],
          tx: "I gomiti scendono verso i fianchi. Il petto va verso la sbarra.",
          m: "gran dorsale, bicipiti, romboidi"
        },
        {
          n: "Mento sopra",
          s: 0.4,
          t: -100,
          c: -86,
          L: [82, 104, 30],
          A: [58, -106],
          hang: [98, 14],
          tx: "Il mento supera la sbarra senza allungare il collo. Un attimo di pausa.",
          m: "gran dorsale e bicipiti"
        },
        {
          n: "Scendi piano",
          s: 1.1,
          t: -96,
          L: [84, 100, 30],
          A: [-34, -112],
          hang: [98, 14],
          tx: "Due o tre secondi per tornare giù: è la parte che costruisce più forza.",
          m: "gli stessi muscoli, che frenano"
        },
        { s: 0.7, t: -88, L: [92, 100, 30], A: [-90, -90], hang: [98, 14] }
      ]
    },
    {
      n: "Equilibrio raccolto",
      w: 220,
      k: [
        {
          n: "Mani a terra",
          t: -24,
          c: -6,
          L: [16, 134, 25],
          A: [62, 88],
          pin: ["m", 122],
          tx: "Accosciato, mani larghe come le spalle, dita aperte che stringono il pavimento.",
          m: "avambracci"
        },
        {
          n: "Ginocchia sui gomiti",
          s: 0.7,
          t: -6,
          c: 0,
          L: [28, 158, 60],
          A: [112, 82],
          pin: ["m", 122],
          tx: "Piega i gomiti e appoggia le ginocchia appena sopra. Sguardo avanti, non tra i piedi.",
          m: "tricipiti e pettorali"
        },
        {
          n: "Sposta il peso",
          s: 0.6,
          t: 4,
          c: -8,
          L: [32, 176, 120],
          A: [120, 78],
          pin: ["m", 122],
          tx: "Le spalle superano le mani. A un certo punto i piedi diventano leggeri.",
          m: "deltoidi e addominali"
        },
        {
          n: "Stacca i piedi",
          s: 0.5,
          t: 8,
          c: -10,
          L: [32, 196, 180],
          A: [122, 78],
          pin: ["m", 122],
          tx: "Un piede, poi l'altro. Stringi l'addome e respira. Cinque secondi bastano.",
          m: "deltoidi, addominali, avambracci"
        }
      ]
    }
  ],
  fond: [
    ["Presa e scapole", "Prima di tirare abbassa le spalle: le scapole partono, poi le braccia.", "Tirare con le spalle vicino alle orecchie."],
    ["Corpo teso (hollow)", "Costole basse, bacino in retroversione, glutei stretti: è la base di quasi tutto.", "Inarcare la schiena."],
    ["Trazione", "Porta il petto verso la sbarra, scendi in 2-3 secondi.", "Darsi lo slancio con le gambe."],
    ["Dip alle parallele", "Busto leggermente inclinato, gomiti indietro.", "Scendere oltre il controllo della spalla."],
    ["Verticale", "Mani larghe come le spalle, spinta attiva, corpo allineato.", "Guardare in avanti e inarcarsi."]
  ],
  ruo: {
    t: "Le figure",
    v: [
      ["Equilibrio raccolto", "Mani a terra, ginocchia sui gomiti: la prima figura da imparare."],
      ["Squadra", "Sulle mani, gambe distese avanti: addominali e flessori dell'anca."],
      ["Verticale", "Corpo in linea sopra le mani, prima al muro e poi libera."],
      ["Salita in forza", "Da appesi a sopra la sbarra in un solo gesto: in inglese muscle-up."],
      ["Leva davanti", "Corpo orizzontale sotto la sbarra, a braccia distese: servono anni."]
    ]
  },
  tat: {
    t: "Programmare i progressi",
    v: [
      ["Cambia la leva, non il numero", "Quando fai tre serie da dieci pulite passa a una variante più difficile da cinque o sei."],
      ["Tirare e spingere in pari", "Per ogni esercizio di spinta mettine uno di trazione: le spalle ringraziano."],
      ["Secondi, non solo ripetizioni", "Le figure si contano in secondi totali: cinque tenute da sei secondi valgono più di una da quindici sbagliata."],
      ["Due o tre volte a settimana", "Lo stesso gruppo muscolare ha bisogno di almeno un giorno di pausa."],
      ["Filma e confronta", "Un video al mese dalla stessa posizione mostra progressi che non senti."]
    ]
  },
  cor: {
    p: [5, 3, 2, 4, 4, 1],
    e: "Serie brevi e intense: lavorano fosfocreatina e glicolisi. Contano molto la forza rispetto al proprio peso e la capacità del sistema nervoso di tenere tutto il corpo in tensione.",
    m: [
      ["Tirare", "gran dorsale, bicipiti, romboidi, trapezio"],
      ["Spingere", "gran pettorale, tricipiti, deltoidi"],
      ["Tenere", "addominali, glutei, muscoli delle scapole"],
      ["Presa", "flessori delle dita e dell'avambraccio"]
    ],
    d: [
      "In un piegamento a terra le braccia reggono circa due terzi del peso del corpo. Con le mani su un rialzo la quota scende, con i piedi rialzati sale.",
      "Ebben e altri, Journal of Strength and Conditioning Research, 2011",
      "10.1519/JSC.0b013e31820c8587"
    ]
  },
  inf: [
    ["Interno del gomito", "Troppe trazioni aumentate in fretta.", "Poche serie in più ogni settimana, discese lente, un giorno di pausa in mezzo."],
    ["Spalla", "Dip troppo profondi o scapole ferme.", "Scendi finché controlli. Attiva le scapole prima di ogni serie."],
    ["Polso", "Verticale e squadra lo piegano al massimo.", "Cinque minuti di mobilità, appoggi su impugnature o pugni."]
  ],
  ris: [
    ["2 min", "Corda o corsa leggera."],
    ["3 min", "Polsi, spalle, scapole: cerchi, spinte a terra senza piegare i gomiti."],
    ["2 min", "Barchetta e plank, 20 secondi per volta."],
    ["3 min", "Una serie facile di trazioni orizzontali, piegamenti e squat."]
  ],
  prog: [
    {
      t: "Tieni il corpo",
      ob: "Controllo di addome e scapole",
      es: ["Barchetta e plank, 20 secondi", "Appeso alla sbarra: abbassa e rilassa le spalle"],
      ok: "30 secondi di barchetta con la zona lombare a terra."
    },
    {
      t: "Tira e spingi in orizzontale",
      ob: "Costruire la base",
      es: ["Trazioni orizzontali alla sbarra bassa", "Piegamenti con mani su un rialzo, poi a terra"],
      ok: "3 serie da 10 pulite di ognuno."
    },
    {
      t: "Passa in verticale",
      ob: "Prime trazioni e dip",
      es: ["Trazione con elastico o solo discesa lenta in 5 secondi", "Dip con elastico"],
      ok: "3 trazioni complete, oppure 5 discese da 5 secondi."
    },
    {
      t: "Cambia la leva",
      ob: "Varianti più difficili",
      es: ["Piegamenti con piedi rialzati o a V", "Squat su una gamba tenendosi a un sostegno"],
      ok: "8 ripetizioni della variante senza perdere la forma."
    },
    {
      t: "Prime figure",
      ob: "Posizioni statiche e combinazioni",
      es: ["Equilibrio sulle mani a gambe raccolte, verticale al muro", "Una combinazione di tre elementi collegati"],
      ok: "Tieni la figura 5 secondi, tre volte."
    }
  ],
  ese: [
    {
      n: "Solo in discesa",
      org: "a coppie",
      q: "4 serie da 4",
      c: "Sali con un gradino, scendi dalla sbarra in 5 secondi. Il compagno conta.",
      f: "Con elastico.",
      d: "Fermata di 2 secondi a metà."
    },
    {
      n: "Scala",
      org: "a coppie",
      q: "da 1 a 5 e ritorno",
      c: "Una ripetizione a testa, poi due, poi tre: il recupero è il turno del compagno.",
      f: "Trazioni orizzontali.",
      d: "Trazioni complete."
    },
    {
      n: "Corvo",
      org: "a coppie",
      q: "6 prove da 5-10 secondi",
      c: "Mani a terra, ginocchia appoggiate sopra i gomiti, sposta il peso in avanti e stacca i piedi.",
      f: "Un piede alla volta, tappetino davanti.",
      d: "Distendi piano le braccia."
    },
    {
      n: "Combinazione di squadra",
      org: "gruppi di 4",
      q: "10 minuti",
      c: "Ognuno propone un elemento: il gruppo li collega in una sequenza che tutti sappiano fare.",
      f: "Tre elementi a terra.",
      d: "Uno alla sbarra e uno statico."
    },
    {
      n: "Solo scapole",
      org: "individuale",
      q: "3 × 8",
      c: "Appeso alla sbarra, braccia distese: avvicina e allontana le spalle dalle orecchie senza piegare i gomiti.",
      f: "Piedi a terra.",
      d: "Fermati tre secondi in basso."
    },
    {
      n: "Una lettera al giorno",
      org: "a coppie",
      q: "8 minuti",
      c: "Con il corpo teso formate le lettere di una parola: ogni lettera va tenuta cinque secondi.",
      f: "Lettere a terra.",
      d: "Una lettera alla sbarra."
    },
    {
      n: "Cento insieme",
      org: "squadre da 4",
      q: "a tempo",
      c: "Cento ripetizioni di squadra di un esercizio: ognuno sceglie variante e quantità, uno conta.",
      f: "Cinquanta.",
      d: "Mai la stessa persona due volte di fila."
    },
    {
      n: "Tenuta a specchio",
      org: "a coppie",
      q: "5 volte",
      c: "Uno di fronte all'altro in plank: vince chi mantiene la forma migliore, non chi resiste di più. Giudica un terzo.",
      f: "Plank sulle ginocchia.",
      d: "Un braccio alla volta tocca la mano del compagno."
    }
  ],
  per: {
    t: "Circuito alla sbarra",
    mat: "sbarra alta e bassa, parallele o panche, elastici, tappetini",
    tempo: "30 secondi di lavoro, 45 di recupero, 3 giri",
    st: [
      ["Trazione", "Con elastico o in discesa."],
      ["Piegamenti", "La variante che riesci a fare pulita."],
      ["Squat", "Con pausa in basso."],
      ["Dip", "Alla panca o alle parallele."],
      ["Appeso", "Ginocchia al petto, senza dondolare."],
      ["Barchetta", "Zona lombare a terra."]
    ]
  },
  mod: [
    ["Da dove parto?", "Test: trazioni orizzontali, piegamenti, plank, squat. Scelta delle varianti.", "Conosci il tuo livello in ogni gesto."],
    ["Tensione", "Barchetta, plank, scapole attive.", "La schiena resta ferma."],
    ["Tirare", "Trazioni orizzontali, con elastico, discese lente.", "Scendi in cinque secondi."],
    ["Spingere", "Piegamenti, dip alla panca, verticale al muro.", "Le spalle restano lontane dalle orecchie."],
    ["Figure", "Equilibrio raccolto, squadra con appoggi.", "Tieni una figura cinque secondi."],
    ["Combinazione di gruppo", "Sequenza di quattro elementi, giuria con scheda.", "Tutti sanno eseguirla."]
  ],
  casi: [
    ["Un atleta fa 12 trazioni ma in 4 il mento non supera la sbarra. Quante ne conti?", "Otto."],
    ["Nella trazione un'atleta dà un colpo di gambe per superare il punto difficile. È valida?", "No, nella prova di forza lo slancio annulla la ripetizione."],
    ["Nel freestyle un ragazzo prova una figura difficile ma la tiene mezzo secondo. Conviene?", "No: una posizione non tenuta vale poco e costa punti in esecuzione. Meglio una più facile e ferma."]
  ],
  qz: [
    ["Come rendi più difficile un piegamento senza pesi?", ["Facendolo più veloce possibile", "Mettendo i piedi su un rialzo", "Mettendo le mani su un rialzo", "Allargando molto le gambe"], 1, "Con i piedi in alto una parte maggiore del peso va sulle braccia."],
    ["In una trazione che cosa si muove per primo?", ["Il mento", "Le gambe, per darsi slancio", "Le scapole, che si abbassano", "I polsi, che si piegano"], 2, "Le spalle vanno lontane dalle orecchie, poi si piegano le braccia."],
    ["Non riesci ancora a fare una trazione. Che cosa ti allena di più?", ["Scendere lentamente dalla sbarra", "Appenderti e dondolare", "Fare solo addominali", "Riprovare ogni giorno al massimo"], 0, "In discesa sei più forte: controllarla costruisce la forza che serve per salire."],
    ["Perché si lascia un giorno tra due allenamenti uguali?", ["Perché allenarsi ogni giorno fa perdere la tecnica", "Perché i muscoli in un giorno perdono la forza presa", "Perché la pelle delle mani deve tornare morbida", "Perché tendini e muscoli si adattano nel riposo"], 3, "L'adattamento avviene nel recupero, non durante la serie."],
    ["Che cosa vuol dire forza relativa?", ["La forza di un solo braccio", "La forza rispetto al proprio peso", "La forza di chi si allena in coppia", "La forza che si ha da stanchi"], 1, "Nel corpo libero sposti te stesso: conta il rapporto tra forza e peso."],
    ["Nella barchetta la zona lombare", ["resta appoggiata a terra", "si inarca il più possibile", "è sollevata di dieci centimetri", "non ha importanza"], 0, "Se si stacca, gli addominali hanno perso il controllo: accorcia la leva piegando le ginocchia."]
  ],
  oss: [
    "Fa ripetizioni complete, senza slancio.",
    "Tiene addome e glutei attivi.",
    "Scende con controllo.",
    "Sceglie la variante giusta per sé.",
    "Incita e aiuta chi è più indietro."
  ],
  sto: [
    ["480 a.C.", "Erodoto racconta che, prima delle Termopili, un esploratore persiano vide gli Spartani fare esercizi e pettinarsi."],
    ["Dal greco", "Il nome unisce kállos, bellezza, e sthénos, forza."],
    ["Prima metà dell'Ottocento", "In Europa e negli Stati Uniti la «calistenia» viene proposta soprattutto per l'educazione fisica delle ragazze."],
    ["Anni Duemila", "Nei parchi di New York e nell'Europa dell'Est, video e gruppi di strada fanno rinascere gli allenamenti alla sbarra."],
    ["2011", "A Riga, in Lettonia, si tiene il primo campionato del mondo di street workout."]
  ],
  gen: [
    ["Friedrich Ludwig Jahn", "Dal 1811, a Berlino, costruisce sbarre e parallele per la sua palestra all'aperto: gli attrezzi dei parchi di oggi discendono da quelli."],
    ["Catharine Beecher", "Educatrice americana. Nel 1856 pubblica un manuale di «calistenia» per scuole e famiglie: vuole che anche le ragazze si muovano ogni giorno."],
    ["Hannibal for King", "Newyorkese del Queens. I suoi video alla sbarra, intorno al 2008, fanno il giro del mondo e trasformano i parchi in palestre."]
  ],
  ada: "Trazioni, spinte alle parallele e tenute si fanno anche in carrozzina: molte strutture nei parchi hanno sbarre ad altezza accessibile. Per chi ha una sola mano forte si usano elastici e appoggi.",
  lega: [
    ["Fisica", "Bracci di leva: perché con le mani lontane dal corpo lo stesso peso è più difficile da reggere."],
    ["Greco e italiano", "Parole nate da kállos e sthénos: calligrafia, astenia, miastenia."],
    ["Storia", "Donne ed educazione fisica nell'Ottocento: quali esercizi erano permessi e perché?"]
  ],
  temi: ["sistema-muscolare", "teoria-dellallenamento", "le-capacita-condizionali"],
  fonti: ["World Street Workout and Calisthenics Federation, regolamenti di gara", "International Streetlifting Federation, regolamento", "Ebben e altri, Journal of Strength and Conditioning Research (2011)"]
};
