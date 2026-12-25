/* Pesistica e powerlifting — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).pesistica = {
  id: "pesistica",
  tipo: "i",
  n: "Pesistica e powerlifting",
  col: "#4F3D73",
  campo: "pesistica",
  fr: "Tecnica prima, carico poi.",
  tg: ["chiuso", "forza", "tecnica", "pocospazio"],
  idea: "Sollevare bene significa tenere il peso vicino al corpo e la schiena ferma mentre lavorano le gambe. La pesistica olimpica è velocità più forza. Il powerlifting è forza massima. Tutte e due si imparano con un bastone di legno, prima di toccare il bilanciere.",
  num: [
    ["2", "alzate olimpiche: strappo e slancio"],
    ["3", "alzate del powerlifting: squat, panca, stacco"],
    ["3", "tentativi per ogni alzata"],
    ["20 e 15 kg", "il bilanciere maschile e femminile"]
  ],
  mis: [
    ["Pedana", "4 × 4 m, in legno e gomma"],
    ["Bilanciere maschile", "20 kg, lungo 2,20 m, impugnatura di 28 mm"],
    ["Bilanciere femminile", "15 kg, lungo 2,01 m, impugnatura di 25 mm"],
    ["Dischi", "rosso 25 kg, blu 20, giallo 15, verde 10; diametro 45 cm"],
    ["Tempo", "un minuto per iniziare l'alzata, due se tocca di nuovo a te"],
    ["Attrezzatura", "scarpe con tacco rigido, cintura, magnesite"]
  ],
  nov: "Dal 1° agosto 2026 ci sono nuove categorie di peso, otto per genere. Ai Giochi di Los Angeles 2028 saranno sei: 65, 75, 85, 95, 110 e oltre 110 kg per gli uomini; 53, 61, 69, 77, 86 e oltre 86 kg per le donne.",
  reg: [
    ["Strappo", "Il bilanciere va da terra a sopra la testa in un solo movimento."],
    ["Slancio", "Due tempi: prima alle spalle (girata), poi sopra la testa (spinta)."],
    ["Totale", "Si somma la migliore alzata delle due prove. Vince il totale più alto nella categoria di peso."],
    ["Aumento", "Il carico può salire di almeno 1 chilo e non può mai scendere."],
    ["Giudici", "Tre giudici: luce bianca se l'alzata è valida, rossa se è nulla. Conta la maggioranza."],
    ["Powerlifting", "Nello squat l'anca scende sotto il ginocchio. Nella panca il bilanciere si ferma sul petto. Nello stacco si chiude con ginocchia e anche distese."]
  ],
  scu: "Si impara con un bastone di legno da mezzo chilo. Video di lato con il telefono, un compagno che osserva una cosa sola, poi si cambia. Il bilanciere arriva quando il gesto è sempre uguale.",
  sic: "Prima di caricare: fermi ai lati del bilanciere, spazio libero attorno, assistente per squat e panca. Se perdi il controllo, lascia il bilanciere e spostati. Niente massimali senza un tecnico presente.",
  glo: [
    ["Massimale", "Il carico più alto che riesci a sollevare una volta."],
    ["Girata", "Portare il bilanciere da terra alle spalle."],
    ["Incastro", "La posizione in cui ricevi il bilanciere, sotto di esso."],
    ["Fermo", "Il morsetto che blocca i dischi sul bilanciere."],
    ["Volume", "Quanto lavoro fai: serie per ripetizioni per carico."],
    ["Ripetizioni in riserva", "Quante ne avresti potute fare ancora a fine serie."],
    ["Scarico", "Settimana più leggera per recuperare."],
    ["Catena posteriore", "Muscoli della parte dietro del corpo: polpacci, ischiocrurali, glutei, schiena."]
  ],
  gst: [
    {
      n: "Strappo",
      w: 200,
      top: -34,
      tl: [{ d: "bilanciere", j: "mm" }],
      k: [
        {
          n: "Partenza",
          t: -34,
          c: -44,
          L: [22, 116, 0],
          A: [96, 92],
          pin: ["f", 92],
          tx: "Schiena ferma, spalle poco avanti rispetto alla sbarra, braccia distese. Spingi il pavimento.",
          m: "quadricipiti, glutei, erettori della schiena"
        },
        {
          n: "Primo tiro",
          s: 0.5,
          t: -36,
          c: -48,
          L: [56, 102, 0],
          A: [98, 94],
          pin: ["f", 92],
          tx: "La sbarra passa il ginocchio restando vicina alle gambe. L'inclinazione della schiena non cambia.",
          m: "glutei, ischiocrurali, schiena"
        },
        {
          n: "Accelera",
          s: 0.24,
          t: -94,
          L: [90, 93, 68],
          A: [94, 92],
          pin: ["f", 92],
          tx: "Anche, ginocchia e caviglie si distendono insieme. È un salto senza staccarsi.",
          m: "glutei, polpacci, trapezio"
        },
        {
          n: "Sotto il bilanciere",
          s: 0.16,
          t: -84,
          L: [46, 112, 0],
          A: [-8, -84],
          pin: ["f", 92],
          tx: "Non lo tiri più su: ti infili sotto, con i gomiti alti.",
          m: "trapezio, deltoidi, velocità delle gambe"
        },
        {
          n: "Incastro",
          s: 0.18,
          t: -72,
          c: -76,
          L: [2, 124, 0],
          A: [-92, -92],
          pin: ["f", 92],
          tx: "Lo ricevi in squat profondo, a braccia distese. Il peso è sopra la metà del piede.",
          m: "spalle, scapole, quadricipiti"
        },
        {
          n: "In piedi",
          s: 0.7,
          t: -90,
          L: [90, 90, 0],
          A: [-90, -90],
          pin: ["f", 92],
          tx: "Risali e resta fermo finché i giudici danno il segnale.",
          m: "quadricipiti e glutei"
        }
      ]
    },
    {
      n: "Stacco da terra",
      w: 200,
      tl: [{ d: "bilanciere", j: "mm" }],
      k: [
        {
          n: "Partenza",
          t: -28,
          c: -38,
          L: [34, 108, 0],
          A: [96, 92],
          pin: ["f", 92],
          tx: "Sbarra sopra la metà del piede. Respira, irrigidisci il tronco, spalle lontane dalle orecchie.",
          m: "schiena e addome in tenuta"
        },
        {
          n: "Spingi",
          s: 0.7,
          t: -34,
          c: -46,
          L: [58, 102, 0],
          A: [98, 94],
          pin: ["f", 92],
          tx: "Spingi a terra con i piedi. Bacino e spalle salgono insieme.",
          m: "quadricipiti e glutei"
        },
        {
          n: "Chiudi",
          s: 0.6,
          t: -91,
          L: [90, 90, 0],
          A: [92, 90],
          pin: ["f", 92],
          tx: "Distendi anche e ginocchia. Non inclinarti all'indietro.",
          m: "glutei e ischiocrurali"
        },
        {
          n: "Scendi",
          s: 0.8,
          t: -34,
          c: -46,
          L: [58, 102, 0],
          A: [98, 94],
          pin: ["f", 92],
          tx: "Prima vanno indietro le anche, poi si piegano le ginocchia. La sbarra ripassa vicino alle gambe.",
          m: "ischiocrurali e glutei, che frenano"
        },
        { s: 0.5, t: -28, c: -38, L: [34, 108, 0], A: [96, 92], pin: ["f", 92] }
      ]
    }
  ],
  fond: [
    ["Posizione di partenza", "Piedi larghi come il bacino, bilanciere sopra il centro del piede, schiena neutra, spalle sopra la sbarra.", "Schiena curva."],
    ["Squat", "Respira, irrigidisci il tronco, scendi tra le ginocchia e risali spingendo a terra.", "Ginocchia in dentro e talloni alti."],
    ["Stacco da terra", "Spingi il pavimento con i piedi, il bilanciere striscia vicino alle gambe.", "Tirare con la schiena."],
    ["Girata", "Dopo il ginocchio accelera, distendi le anche, infilati sotto e ricevi sulle spalle con i gomiti alti.", "Alzare il peso con le braccia."],
    ["Respirazione", "Inspira prima, trattieni un attimo nel punto difficile, espira alla fine.", "Trattenere il fiato a lungo."]
  ],
  ruo: {
    t: "Le alzate",
    v: [
      ["Strappo", "Da terra a sopra la testa in un tempo. Presa larga, chiede mobilità e velocità."],
      ["Slancio", "Due tempi: girata alle spalle e spinta sopra la testa. È l'alzata con cui si solleva di più."],
      ["Squat", "Discesa con il bilanciere sulla schiena e risalita: gambe e glutei."],
      ["Panca", "Da sdraiati, dal petto alle braccia distese: petto, spalle, tricipiti."],
      ["Stacco", "Da terra fino in piedi: catena posteriore e presa."]
    ]
  },
  tat: {
    t: "Strategia e programmazione",
    v: [
      ["La prima alzata deve essere sicura", "Si entra con un carico che riesci a fare sempre, circa il 90% del tuo migliore. Senza una prova valida non c'è totale."],
      ["Tre su tre", "Molti tecnici preferiscono tre alzate valide con aumenti piccoli a un tentativo eroico."],
      ["Conta le ripetizioni in riserva", "Per imparare fermati quando ne avresti ancora due o tre: la tecnica resta pulita."],
      ["Prima il gesto, poi il volume, poi il carico", "Aumenta una cosa sola alla volta e tieni un diario."],
      ["Alterna", "Settimane più dure e una più leggera ogni quattro: i tendini si adattano più lentamente dei muscoli."]
    ]
  },
  cor: {
    p: [5, 5, 1, 5, 5, 1],
    e: "Un'alzata dura da uno a cinque secondi: lavora la fosfocreatina. Nelle prime settimane si diventa più forti soprattutto perché il sistema nervoso impara a usare meglio i muscoli che ci sono già.",
    m: [
      ["Partenza da terra", "quadricipiti, glutei, erettori della schiena"],
      ["Accelerazione", "glutei, ischiocrurali, polpacci, trapezio"],
      ["Tenuta sopra la testa", "deltoidi, tricipiti, muscoli delle scapole"],
      ["Tronco", "addominali e diaframma, che creano un cilindro rigido"]
    ],
    d: [
      "Nella pesistica si contano 2,4-3,3 infortuni ogni mille ore di allenamento: meno che negli sport di contatto.",
      "Aasa e altri, British Journal of Sports Medicine, 2017",
      "10.1136/bjsports-2016-096037"
    ]
  },
  inf: [
    ["Zona lombare", "La schiena si curva quando il carico è troppo alto o si è stanchi.", "Bastone sulla schiena con tre contatti, carico più basso, stop alla prima ripetizione storta."],
    ["Spalla", "Spinte sopra la testa senza mobilità.", "Mobilità di torace e spalle ogni volta, rematore e trazioni per equilibrare."],
    ["Ginocchio", "Ginocchia che cadono in dentro nello squat.", "Spingi le ginocchia verso le punte dei piedi, elastico sopra le ginocchia nel riscaldamento."]
  ],
  ris: [
    ["3 min", "Corda o cyclette, ritmo facile."],
    ["3 min", "Mobilità di caviglie, anche, torace e spalle."],
    ["3 min", "Con il bastone: stacco, girata, squat, spinta, cinque per tipo."],
    ["3 min", "Serie di avvicinamento: bilanciere vuoto, poi carichi che salgono piano."]
  ],
  prog: [
    {
      t: "Corpo libero",
      ob: "Schemi di base",
      es: ["Squat, piegata sulle anche, piegamenti", "Bastone lungo la schiena: tre contatti, nuca, dorso, bacino"],
      ok: "I tre contatti restano per 10 ripetizioni."
    },
    {
      t: "Bastone",
      ob: "Tecnica delle alzate senza carico",
      es: ["Squat con bastone sopra la testa", "Girata divisa in tre tratti"],
      ok: "Un compagno controlla e non trova errori."
    },
    {
      t: "Bilanciere vuoto",
      ob: "Controllo del percorso",
      es: ["Stacco, squat, panca con 8 ripetizioni", "Video di lato: il bilanciere va dritto?"],
      ok: "Tre serie identiche."
    },
    {
      t: "Carico leggero",
      ob: "Aumentare rispettando la tecnica",
      es: ["Serie da 6-8 con 3 ripetizioni di riserva", "Diario dei carichi"],
      ok: "Aggiungi peso solo se l'ultima ripetizione è uguale alla prima."
    },
    {
      t: "Programma",
      ob: "Organizzare le settimane",
      es: ["Quattro settimane con volume che sale e l'ultima di scarico", "Stima del massimale con una formula, senza provarlo"],
      ok: "Sai spiegare come hai scelto i carichi."
    }
  ],
  ese: [
    {
      n: "Coach e atleta",
      org: "gruppi di 3",
      q: "4 serie da 6",
      c: "Uno esegue, uno dà un solo consiglio, uno filma. Poi si ruota.",
      f: "Con bastone.",
      d: "Il consiglio si dà solo dopo la serie."
    },
    {
      n: "Squat con pausa",
      org: "a coppie",
      q: "4 × 5",
      c: "Fermati 2 secondi in basso, senza perdere tensione.",
      f: "Su un box.",
      d: "Discesa in 4 secondi."
    },
    {
      n: "Stacco da rialzo",
      org: "a coppie",
      q: "4 × 6",
      c: "Bilanciere su due rialzi: impari la posizione della schiena con meno ampiezza.",
      f: "Kettlebell tra i piedi.",
      d: "Da terra."
    },
    {
      n: "Quante in riserva?",
      org: "a coppie",
      q: "3 serie",
      c: "A fine serie di' quante ripetizioni avresti ancora fatto, poi verifica nell'ultima.",
      f: "Con un esercizio a corpo libero.",
      d: "Scrivi il dato nel diario."
    },
    {
      n: "Tre contatti",
      org: "a coppie",
      q: "3 × 10",
      c: "Bastone lungo la schiena: nuca, dorso e bacino devono sempre toccarlo mentre ti pieghi sulle anche.",
      f: "Seduto.",
      d: "Con un piede solo."
    },
    {
      n: "Girata a pezzi",
      org: "a gruppi di 3",
      q: "5 giri",
      c: "Tre posizioni con il bastone: ginocchio, coscia, spalle. Un compagno chiama la posizione.",
      f: "Due posizioni.",
      d: "Dal ginocchio alle spalle in un tempo."
    },
    {
      n: "Fattoria",
      org: "a coppie",
      q: "4 volte 30 metri",
      c: "Cammina con un manubrio per mano, spalle basse e busto fermo.",
      f: "Pesi leggeri.",
      d: "Un peso solo: il busto non deve inclinarsi."
    },
    {
      n: "Massimale sulla carta",
      org: "a coppie",
      q: "1 serie da 6-8",
      c: "Trova il carico con cui fai otto ripetizioni pulite, poi stima il massimale con la formula: carico × (1 + ripetizioni ÷ 30).",
      f: "Con la panca e pesi leggeri.",
      d: "Confronta due formule diverse."
    }
  ],
  per: {
    t: "Circuito di forza",
    mat: "bastoni, bilancieri leggeri, manubri, panca",
    tempo: "40 secondi di lavoro, 50 di recupero, 3 giri",
    st: [
      ["Squat", "Con manubrio al petto."],
      ["Rematore", "Con elastico o manubrio."],
      ["Panca o piegamenti", "Con assistenza."],
      ["Stacco", "Carico leggero, schiena neutra."],
      ["Spinta sopra la testa", "Con bastone o manubri."],
      ["Plank", "Respira."]
    ]
  },
  mod: [
    ["Muovere le anche", "Bastone sulla schiena, piegata sulle anche, squat a corpo libero.", "La schiena resta ferma per dieci ripetizioni."],
    ["Spingere a terra", "Stacco da rialzo con kettlebell o bilanciere vuoto.", "Il peso resta vicino alle gambe."],
    ["Sopra la testa", "Spinta con il bastone, squat con bastone in alto.", "Le braccia restano distese sopra i piedi."],
    ["La girata", "Tre posizioni, scossa, ingresso sotto.", "I gomiti arrivano alti."],
    ["Scegliere il carico", "Ripetizioni in riserva, diario, stima del massimale.", "Sai motivare il tuo carico."],
    ["Gara tecnica", "Tre giudici con cartoncini bianchi e rossi: vince chi ha più alzate valide, non più chili.", "Sai dire perché un'alzata è nulla."]
  ],
  casi: [
    ["Nello slancio l'atleta porta il bilanciere alle spalle, lo appoggia un attimo sul petto e lo spinge sopra la testa. Regolare?", "Sì, lo slancio ha due tempi."],
    ["Nello strappo l'atleta completa l'alzata piegando e ridistendendo i gomiti. Che luce accendi?", "Rossa: i gomiti devono distendersi in un'azione sola."],
    ["Nella panca il bilanciere rimbalza sul petto. Valida?", "No, deve fermarsi."]
  ],
  qz: [
    ["Nello stacco il bilanciere deve", ["restare lontano dalle gambe", "salire vicinissimo alle gambe", "oscillare in avanti prima di salire", "partire dalla punta dei piedi"], 1, "Più è lontano dal corpo, più aumenta il braccio di leva sulla schiena."],
    ["Nelle prime settimane la forza cresce soprattutto perché", ["i muscoli diventano subito più grossi", "i tendini si accorciano e tirano di più", "il sistema nervoso recluta meglio le fibre", "il corpo produce più ossigeno nelle fibre"], 2, "L'aumento visibile dei muscoli arriva dopo, in genere dopo molte settimane."],
    ["In una gara di pesistica conta", ["la migliore alzata tra strappo e slancio, una sola", "il numero di prove riuscite, su sei disponibili", "la media di tutte le prove valide della giornata", "la somma del miglior strappo e del miglior slancio"], 3, "Il totale decide la classifica nella propria categoria di peso."],
    ["Fai 8 ripetizioni con 40 kg. Con la formula, il massimale stimato è circa", ["45 kg", "51 kg", "60 kg", "80 kg"], 1, "40 × (1 + 8 ÷ 30) = 50,7 kg. È una stima, non una prova da fare."],
    ["Che cosa vuol dire due ripetizioni in riserva?", ["Che riposi due minuti tra le serie", "Che fai due serie in più", "Che ti fermi quando ne faresti ancora due", "Che il compagno ti aiuta nelle ultime due"], 2, "È un modo semplice per allenarsi duro senza perdere la tecnica."],
    ["Perdi il controllo del bilanciere sopra la testa. Che cosa fai?", ["Lo lasci cadere e ti sposti", "Lo trattieni a ogni costo", "Ti inginocchi piano", "Lo appoggi sulla nuca"], 0, "I dischi di gomma sono fatti per cadere. La tua schiena no."]
  ],
  oss: [
    "Tiene la schiena ferma dall'inizio alla fine.",
    "Tiene il peso vicino al corpo.",
    "Respira e irrigidisce il tronco prima di partire.",
    "Sceglie un carico che controlla.",
    "Assiste i compagni e rimette a posto i pesi."
  ],
  sto: [
    ["VI secolo a.C.", "Si racconta che Milone di Crotone portasse un vitello sulle spalle ogni giorno, finché diventò un toro: è la prima immagine del carico progressivo."],
    ["1896", "Il sollevamento pesi è nel programma della prima Olimpiade moderna."],
    ["Dal 1984", "Il powerlifting per atleti con disabilità è alle Paralimpiadi: oggi si gareggia solo nella panca."],
    ["2000", "A Sydney gareggiano per la prima volta le donne."]
  ],
  gen: [
    ["Naim Süleymanoğlu", "Alto un metro e quarantasette, solleva più di tre volte il suo peso. Membro della minoranza turca in Bulgaria, è costretto a cambiare nome. Fugge in Turchia nel 1986 e vince tre ori olimpici."],
    ["Hidilyn Diaz", "Nel 2020, bloccata in Malesia dal lockdown, si allena con un bambù e bottiglie d'acqua. L'anno dopo vince il primo oro olimpico della storia delle Filippine."],
    ["Antonino Pizzolato", "Siciliano di Castelvetrano, bronzo ai Giochi di Tokyo e di Parigi."]
  ],
  ada: "Alle Paralimpiadi si gareggia nella panca: gambe distese e legate su una panca più larga, discesa controllata, fermata sul petto, spinta. I migliori sollevano più di tre volte il loro peso.",
  lega: [
    ["Fisica", "Lavoro e potenza: calcola quanta potenza serve per alzare 40 kg di 2 metri in un secondo."],
    ["Matematica", "Percentuali e formule di stima del massimale."],
    ["Educazione civica", "Doping: perché la pesistica ha rischiato di uscire dalle Olimpiadi."]
  ],
  temi: ["teoria-dellallenamento", "le-capacita-condizionali", "alimentazione-e-sport-integratori-e-doping"],
  fonti: [
    "International Weightlifting Federation, Technical and Competition Rules",
    "Federazione Italiana Pesistica",
    "International Weightlifting Federation, categorie di peso dal 1° agosto 2026",
    "Aasa e altri, British Journal of Sports Medicine (2017)"
  ]
};
