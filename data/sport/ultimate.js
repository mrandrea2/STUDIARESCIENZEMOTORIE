/* Ultimate frisbee — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).ultimate = {
  id: "ultimate",
  tipo: "s",
  n: "Ultimate frisbee",
  col: "#0A756A",
  campo: "ultimate",
  fr: "Senza arbitro: le regole le fanno rispettare i giocatori.",
  tg: ["aperto", "chiuso", "resistenza", "velocita", "gruppo", "semplice"],
  idea: "Si segna prendendo il disco nella zona di meta. Con il disco in mano non puoi correre, quindi si avanza solo con i passaggi e con i compagni che si smarcano. E non c'è un arbitro: chi commette un fallo lo dice.",
  num: [
    ["7 contro 7", "all'aperto, 5 contro 5 al coperto"],
    ["15 mete", "per vincere una partita"],
    ["10 secondi", "per passare, contati dal difensore"],
    ["0", "arbitri"]
  ],
  mis: [
    ["Campo", "100 × 37 m, con due mete profonde 18 m"],
    ["Al coperto", "circa 40 × 20 m, cinque contro cinque"],
    ["Disco", "175 g, 27 cm di diametro"],
    ["Partita", "a 15 mete o a tempo"],
    ["Squadre", "maschili, femminili e miste"],
    ["Attrezzatura", "un disco, otto coni: basta questo"]
  ],
  reg: [
    ["Disco in mano", "Ti fermi e usi un piede perno. Puoi lanciare in qualsiasi direzione."],
    ["Conteggio", "Chi difende conta ad alta voce fino a 10. Se non hai lanciato, il disco passa a lui. Al coperto alcuni tornei contano fino a 8."],
    ["Cambio di possesso", "Se il disco cade, esce o viene intercettato, attacca l'altra squadra."],
    ["Niente contatto", "Il contatto è fallo. Chi lo subisce chiama «fallo», l'altro accetta o contesta."],
    ["Meta", "Vale un punto se prendi il disco nella zona di meta. Dopo il punto si cambia campo."],
    ["Spirito del gioco", "Prima il rispetto, poi la competizione. A fine partita ogni squadra dà un voto allo spirito dell'altra."]
  ],
  arb: [
    { n: "Meta", d: "Braccia dritte in alto, palmi uno verso l'altro.", a: { g: [-94, -90], h: "d" }, b: { g: [-86, -90], h: "d" } },
    { n: "Infrazione", d: "Braccia a V sopra la testa.", a: { g: [-124, -124], h: "d" }, b: { g: [-56, -56], h: "d" } },
    {
      n: "Passi",
      d: "I pugni ruotano: il piede perno si è mosso.",
      a: { m: [55, 62], h: "u" },
      b: { m: [65, 76], v: -1, h: "u" },
      fr: [[82, 60, 92, 70, 80, 82], [38, 80, 28, 68, 40, 58]]
    },
    { n: "Time-out", d: "Mani a T, oppure una mano sul disco.", a: { m: [70, 57], v: 1, h: "d", r: 0 }, b: { m: [70, 74], v: -1, h: "d", r: -90 } }
  ],
  scu: "È lo sport più economico che esista: un disco per squadra e otto coni. Squadre miste, partite da dieci minuti, cerchio finale. I dischi morbidi permettono di giocare anche in palestra.",
  sic: "Occhi sul disco e sullo spazio: chiama «su» quando il disco è in aria. In palestra usa dischi morbidi. Niente anelli.",
  glo: [
    ["Handler", "Chi gestisce il disco."],
    ["Cutter", "Chi taglia per ricevere."],
    ["Fila", "Disposizione in colonna: in inglese stack."],
    ["Marcatore", "Il difensore di chi ha il disco."],
    ["Conteggio", "I secondi detti ad alta voce dal marcatore."],
    ["Cambio", "Il possesso passa all'altra squadra: in inglese turnover."],
    ["Spirito del gioco", "La responsabilità di ognuno per una partita corretta."],
    ["Pull", "Il lancio che apre ogni punto."]
  ],
  gst: [
    {
      n: "Rovescio",
      w: 360,
      tl: "disco",
      k: [
        {
          n: "Presa e perno",
          t: -84,
          L: [74, 106, 0],
          R: [104, 104, 0],
          A: [70, 30],
          B: [80, 60],
          ra: 6,
          x: 104,
          tx: "Pollice sopra, quattro dita sotto il bordo. Il piede perno non si muove più.",
          m: ""
        },
        {
          n: "Carica",
          s: 0.4,
          t: -102,
          L: [68, 100, 0],
          R: [112, 108, 10],
          A: [168, 194],
          B: [110, 100],
          ra: 186,
          x: 102,
          tx: "Passo di lato, spalle girate: il disco va verso il fianco opposto, parallelo a terra.",
          m: "obliqui e deltoide posteriore in allungamento"
        },
        {
          n: "Frusta",
          s: 0.2,
          t: -84,
          L: [58, 97, 0],
          R: [124, 118, 25],
          A: [70, 34],
          B: [140, 130],
          ra: 14,
          x: 114,
          tx: "Bacino, spalla, gomito, polso: uno dopo l'altro. È il polso a dare la rotazione.",
          m: "obliqui, dorsali, estensori del polso"
        },
        {
          n: "Lascia e indica",
          s: 0.12,
          t: -78,
          L: [51, 96, 0],
          R: [128, 126, 35],
          A: [8, 0],
          B: [150, 140],
          ra: 0,
          x: 120,
          tx: "La mano si ferma indicando il compagno. Il disco parte piatto.",
          m: ""
        },
        { s: 0.5, t: -78, L: [51, 96, 0], R: [128, 126, 35], A: [2, -4], B: [150, 140], ra: -4, x: 120, ap: [356, 92] }
      ]
    }
  ],
  fond: [
    ["Rovescio", "Pollice sopra, dita sotto, il braccio parte dal fianco opposto, frustata di polso.", "Lanciare con tutto il braccio."],
    ["Diritto", "Due dita dentro il bordo, gomito vicino al corpo, polso rapido.", "Inclinare il disco verso l'alto."],
    ["Presa a sandwich", "Una mano sopra e una sotto, al petto.", "Prendere con una mano quando puoi usarne due."],
    ["Smarcamento", "Corsa decisa in una direzione, cambio secco, scatto verso lo spazio.", "Correre in tondo."],
    ["Marcatura", "A un braccio di distanza, ginocchia piegate, chiudi un lato.", "Stare addosso."]
  ],
  ruo: {
    t: "I ruoli",
    v: [
      ["Handler", "I lanciatori: tengono il possesso e scelgono quando affondare."],
      ["Cutter", "Tagliano il campo per ricevere: scatti brevi e decisi."],
      ["Marcatore", "Il difensore davanti a chi ha il disco: chiude un lato e conta."],
      ["Capitano dello spirito", "Parla con l'altra squadra se nasce un problema e guida il cerchio finale."]
    ]
  },
  tat: {
    t: "Tattica",
    v: [
      ["La fila", "I compagni si mettono in colonna al centro: gli spazi ai lati restano liberi e si taglia uno alla volta."],
      ["Chiudere un lato", "Il marcatore impedisce i lanci da una parte. I compagni dietro difendono solo l'altra: metà campo in meno."],
      ["Vai e torna", "Il taglio migliore comincia nella direzione sbagliata. Il difensore ti segue, tu cambi."],
      ["Un passaggio facile", "Al conteggio di sei cerca il compagno più vicino, anche all'indietro: perdere tre metri è meglio che perdere il disco."],
      ["Nel vento", "Tieni il disco basso e con più rotazione. Controvento si gioca corto."]
    ]
  },
  sch: [
    {
      n: "La fila e il primo taglio",
      c: "ultimate",
      r: 8.6,
      g: { 1: [44, 18.5], 2: [49.6, 18.5], 3: [55.2, 18.5], 4: [60.8, 18.5], L: [30, 18.5], H: [26, 28], xL: [32.6, 14.2], x4: [63.4, 22.8] },
      b: "L",
      st: [
        {
          tx: "Il marcatore chiude il lato alto. I compagni sono in fila al centro: i due corridoi laterali sono liberi. L'ultimo parte in profondità.",
          m: { 4: [70, 20.4], x4: [70.6, 22.6] },
          s: 1.2
        },
        {
          tx: "Cambio di direzione e rientro verso il disco, sul lato lasciato aperto. Il difensore è rimasto dietro.",
          m: { 4: [[60, 28], [47, 29]], x4: [[62, 27], [51.4, 28.4]] },
          s: 1.4
        },
        { tx: "Lancio davanti a lui: riceve mentre viene incontro.", m: { 4: [45, 29.4] }, b: "4", s: 1 },
        {
          tx: "Parte subito il successivo, questa volta in meta. Chi non riceve torna in fila e libera lo spazio.",
          m: { 3: [[70, 26], [87, 27]] },
          b: "3",
          s: 1.7
        }
      ]
    },
    {
      n: "Il passaggio facile che azzera il conteggio",
      c: "ultimate",
      z: [12, -1, 60, 39],
      g: { 1: [50, 18.5], 2: [55, 18.5], 3: [60, 18.5], L: [36, 9], H: [31, 19], xL: [38.6, 9.6], xH: [34, 18.4] },
      b: "L",
      st: [
        {
          tx: "Il conteggio è arrivato a sei e nessuno è libero. L'altro lanciatore si stacca all'indietro.",
          m: { H: [26.6, 14.6], xH: [30.6, 16.6] },
          s: 1
        },
        { tx: "Passaggio corto e sicuro. Si perde qualche metro, ma il conteggio riparte da uno.", b: "H", s: 0.8 },
        { tx: "Chi ha lanciato taglia subito in avanti: il suo marcatore sta ancora guardando il disco.", m: { L: [51, 8], xL: [45, 9.2] }, b: "L", s: 1.5 }
      ]
    }
  ],
  cor: {
    p: [3, 5, 5, 3, 5, 4],
    e: "Scatti ripetuti con recuperi incompleti, su un campo grande. Verso la fine di ogni tempo tutti corrono meno: si vince anche con i cambi.",
    m: [
      ["Scatto e frenata", "glutei, quadricipiti, ischiocrurali"],
      ["Rovescio", "obliqui, dorsale, avambraccio"],
      ["Diritto", "flessori del polso e rotatori della spalla"],
      ["Salto per prendere", "polpacci e glutei"]
    ],
    d: [
      "In una partita si percorrono 4,7 chilometri, con 17 scatti e il cuore in media all'82% del massimo.",
      "Krustrup e Mohr, Journal of Strength and Conditioning Research, 2015",
      "10.1519/JSC.0000000000000989"
    ]
  },
  inf: [
    ["Flessori della coscia", "Scatti continui dopo una pausa in panchina.", "Tieniti in movimento quando sei fuori, allunghi progressivi prima di rientrare."],
    ["Caviglia", "Cambi di direzione su erba irregolare.", "Tacchetti, passi corti, equilibrio."],
    ["Scontri in volo", "Due persone guardano il disco e non si vedono.", "Chi è dietro chiama. Se c'è rischio, si lascia andare il disco."]
  ],
  ris: [
    ["3 min", "Lanci corti a coppie camminando."],
    ["3 min", "Corsa con cambi di direzione, passi laterali."],
    ["2 min", "Mobilità di anche, spalle, polsi."],
    ["3 min", "Tagli e prese in corsa, distanza che cresce."]
  ],
  prog: [
    {
      t: "Lancia e prendi",
      ob: "Rovescio stabile",
      es: ["A coppie a 5 metri, poi a 10", "Quanti passaggi senza cadute in un minuto?"],
      ok: "8 prese su 10 a 10 metri."
    },
    {
      t: "Lancia in movimento",
      ob: "Passare a chi corre",
      es: ["Il compagno corre in diagonale, tu lanci davanti a lui", "Fila contro fila"],
      ok: "Il compagno non deve rallentare."
    },
    {
      t: "Piede perno e marcatore",
      ob: "Lanciare sotto pressione",
      es: ["Tre contro uno, con conteggio ad alta voce", "Finta e lancio dall'altra parte"],
      ok: "Lanci prima del 7."
    },
    {
      t: "Tre contro tre",
      ob: "Smarcarsi a turno",
      es: ["Zona di meta stretta", "Un solo compagno alla volta si muove verso il disco"],
      ok: "Lo spazio davanti al lanciatore resta libero."
    },
    {
      t: "Partita senza arbitro",
      ob: "Autogestirsi",
      es: ["Cinque contro cinque in palestra", "Cerchio finale: che cosa ha funzionato?"],
      ok: "I falli si risolvono in meno di 20 secondi."
    }
  ],
  ese: [
    {
      n: "Cinquecento",
      org: "gruppi di 5",
      q: "6 minuti",
      c: "Uno lancia in alto e chiama un punteggio, chi prende lo guadagna.",
      f: "Chi prende tocca terra e vale lo stesso.",
      d: "Solo prese con una mano."
    },
    {
      n: "Porte colorate",
      org: "4 contro 4",
      q: "8 minuti",
      c: "Otto porticine sparse: segni se passi il disco a un compagno attraverso una porta.",
      f: "Dieci porticine.",
      d: "Mai due volte di fila nella stessa."
    },
    {
      n: "Fila",
      org: "7 in fila",
      q: "10 azioni",
      c: "I compagni in colonna davanti al lanciatore: l'ultimo scatta di lato, poi il successivo.",
      f: "Senza difesa.",
      d: "Con difensori."
    },
    {
      n: "Conteggio",
      org: "gruppi di 3",
      q: "2 minuti a testa",
      c: "Lanciatore, marcatore, ricevitore: 10 lanci sotto pressione.",
      f: "Marcatore con le mani dietro.",
      d: "Il marcatore può muovere le braccia."
    },
    {
      n: "Quaranta passaggi",
      org: "gruppi di 5",
      q: "6 minuti",
      c: "In uno spazio di 15 metri contate i passaggi senza cadute, muovendovi sempre. Chi lancia non può stare fermo dopo.",
      f: "Spazio di 8 metri.",
      d: "Un difensore in mezzo."
    },
    {
      n: "Solo indietro",
      org: "5 contro 5",
      q: "partita da 6 minuti",
      c: "Prima di ogni lancio in avanti serve un passaggio all'indietro: impari a non avere fretta.",
      f: "Passaggio laterale.",
      d: "Conteggio fino a sei."
    },
    {
      n: "Disco golf",
      org: "a coppie",
      q: "6 buche",
      c: "Sei bersagli nel cortile: arrivaci con meno lanci possibile, alternandoti con il compagno.",
      f: "Bersagli grandi.",
      d: "Solo diritto."
    },
    {
      n: "Processo lampo",
      org: "gruppi di 6",
      q: "8 casi",
      c: "L'insegnante legge un'azione dubbia. Le due parti hanno 30 secondi per trovare un accordo, senza arbitro.",
      f: "Casi con la regola scritta.",
      d: "Uno dei due deve sostenere la tesi sbagliata."
    }
  ],
  per: {
    t: "Percorso del disco",
    mat: "dischi, cerchi, coni",
    tempo: "2 minuti per stazione, 2 giri",
    st: [
      ["Bersagli", "Tre cerchi appesi a distanze diverse."],
      ["Rovescio", "A coppie a 8 metri."],
      ["Diritto", "A coppie a 5 metri."],
      ["Smarcamento", "Corsa, cambio, presa."],
      ["Piede perno", "Finte e lancio."],
      ["Golf", "Raggiungi un bersaglio con meno lanci possibile."]
    ]
  },
  mod: [
    ["Lanciare e prendere", "Rovescio, presa a sandwich, distanza che cresce.", "Otto prese su dieci."],
    ["In movimento", "Lanci davanti a chi corre, tagli.", "Il compagno non rallenta."],
    ["Diritto e finte", "Secondo lancio, piede perno, marcatore.", "Lanci da tutte e due le parti."],
    ["Attacco ordinato", "Tre contro tre, fila, uno alla volta.", "Lo spazio resta libero."],
    ["Senza arbitro", "Chiamare, contestare, accordarsi.", "Le discussioni durano meno di venti secondi."],
    ["Torneo dello spirito", "Partite brevi e voto finale allo spirito: vale quanto le mete.", "Motivi il voto che dai."]
  ],
  casi: [
    ["Chiami fallo ma l'avversario non è d'accordo. Che cosa si fa?", "Si spiega con calma. Se non si trova un accordo il disco torna a chi l'aveva lanciato e si ripete."],
    ["Prendi il disco in corsa a un metro dalla meta e ci entri fermandoti. È punto?", "No: conta dove hai fatto il primo appoggio dopo la presa. Vai sulla linea di meta e giochi da lì."],
    ["Il disco ti cade ma lo riprendi prima che tocchi terra. Vale?", "Sì, il gioco continua."]
  ],
  qz: [
    ["Con il disco in mano puoi", ["correre fino alla meta", "fare tre passi", "girare su un piede perno", "passarlo solo all'indietro"], 2, "Si avanza solo con i passaggi."],
    ["Chi decide se c'è un fallo?", ["L'arbitro centrale", "L'allenatore", "Il capitano più anziano", "I giocatori coinvolti"], 3, "È una delle poche discipline autoarbitrate anche ai Mondiali."],
    ["Perché i compagni si mettono in fila?", ["Per riposare prima di uno scatto", "Per lasciare liberi gli spazi laterali", "Per nascondere il disco agli altri", "Per entrare in meta tutti insieme"], 1, "Se tutti si muovono insieme gli spazi si chiudono."],
    ["Il disco vola dritto soprattutto perché", ["ruota velocemente su se stesso", "pesa più di una palla da tennis", "ha un bordo tagliente che fende l'aria", "si lancia sempre verso l'alto"], 0, "La rotazione lo rende stabile, come una trottola."],
    ["Il marcatore arriva a dieci e hai ancora il disco. Che cosa succede?", ["Si ricomincia a contare da uno", "Hai ancora un ultimo passaggio libero", "Gli avversari segnano una meta", "Il disco passa agli avversari"], 3, "Per questo dal sesto secondo si cerca il passaggio facile."],
    ["Su una presa contestata non trovate un accordo. Che cosa si fa?", ["Si sorteggia con il disco, come all'inizio", "Il disco torna a chi l'aveva lanciato", "Decide il capitano della squadra in difesa", "Si gioca una meta in più per decidere"], 1, "Si rigioca l'azione: è la soluzione prevista quando nessuno cede."]
  ],
  oss: [
    "Lancia nello spazio davanti al compagno.",
    "Si ferma e usa il piede perno.",
    "Taglia deciso e poi libera lo spazio.",
    "Difende senza contatto e conta ad alta voce.",
    "Riconosce i propri falli e accetta il confronto."
  ],
  sto: [
    ["Anni Quaranta", "Nel Connecticut gli studenti di Yale si lanciano le teglie vuote della Frisbie Pie Company."],
    ["1957", "La ditta Wham-O produce il disco di plastica che poi chiamerà Frisbee."],
    ["1968", "Nella Columbia High School di Maplewood, nel New Jersey, nasce l'ultimate. Sono gli anni della contestazione: niente arbitro."],
    ["2015", "Il Comitato olimpico riconosce la federazione internazionale."]
  ],
  gen: [
    ["Joel Silver", "Da studente, nel 1968, propone per scherzo una squadra di frisbee al consiglio della sua scuola. Diventerà produttore di film come Matrix."],
    ["Ed Headrick", "Aggiunge al disco le scanalature che lo rendono stabile e inventa il disc golf. Alla sua morte le ceneri, come aveva chiesto, vengono mescolate alla plastica di alcuni dischi."]
  ],
  ada: "Si gioca anche in carrozzina, su un campo ridotto. L'autoarbitraggio aiuta l'inclusione: prima della partita le squadre si accordano su come adattare spazi e contatti.",
  lega: [
    ["Educazione civica", "Regole senza sanzione: funzionano perché tutti le condividono?"],
    ["Fisica", "Portanza ed effetto giroscopico: perché il disco vola dritto solo se gira."],
    ["Storia", "Il Sessantotto nelle scuole americane."]
  ],
  temi: ["le-capacita-coordinative", "dal-gioco-allo-sport", "psicologia-dello-sport"],
  fonti: ["WFDF, Rules of Ultimate 2025-2028", "Federazione Italiana Flying Disc"]
};
