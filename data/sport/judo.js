/* Judo — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).judo = {
  id: "judo",
  tipo: "i",
  n: "Judo",
  col: "#AC1C3A",
  campo: "judo",
  fr: "Usare l'equilibrio dell'altro, imparando prima a cadere.",
  tg: ["chiuso", "contatto", "forza", "tecnica", "coppia"],
  idea: "Judo significa «via della cedevolezza»: se l'altro spinge, invece di opporti lo accompagni e lo sbilanci. Ogni tecnica ha tre momenti: squilibrio, posizione, proiezione. Tutto comincia però dalle cadute, che proteggono per tutta la vita.",
  num: [
    ["4 minuti", "la durata di un incontro"],
    ["20 secondi", "l'immobilizzazione che vale ippon"],
    ["3", "sanzioni e sei squalificato"],
    ["1964", "l'anno del debutto olimpico, a Tokyo"]
  ],
  mis: [
    ["Area di gara", "da 8 × 8 a 10 × 10 m, con zona di sicurezza intorno"],
    ["Tatami", "materassine rigide da 4-5 cm che assorbono le cadute"],
    ["Judogi", "giacca, pantaloni e cintura; in gara uno bianco e uno blu"],
    ["Cinture", "bianca, gialla, arancione, verde, blu, marrone, nera"],
    ["Categorie", "sette per genere, in base al peso; esiste anche la gara a squadre miste"],
    ["Durata", "4 minuti, poi golden score senza limite"]
  ],
  nov: "Dal 2025 è tornato lo yuko, il punteggio più piccolo: vale anche un'immobilizzazione da 5 a 9 secondi. Dal 2026 lo ottiene anche chi fa cadere l'altro su un gluteo o sulla parte alta del dorso.",
  reg: [
    ["Ippon", "Vince subito chi proietta l'avversario sulla schiena con forza, velocità e controllo, oppure lo immobilizza per 20 secondi."],
    ["Waza-ari", "Proiezione a cui manca qualcosa, o immobilizzazione da 10 a 19 secondi. Due waza-ari valgono un ippon."],
    ["Yuko", "Caduta sul fianco, o immobilizzazione da 5 a 9 secondi. Gli yuko si contano, ma non diventano mai waza-ari."],
    ["Golden score", "In parità si continua senza limite: il primo punteggio decide."],
    ["Shido", "Sanzione per passività, uscita volontaria, prese negative. Al terzo si perde."],
    ["Saluto", "Si saluta entrando sul tatami, prima e dopo l'incontro. Non è una formalità: è il patto di non farsi male."]
  ],
  arb: [
    { n: "Ippon", d: "Braccio dritto in alto: il combattimento finisce.", b: { g: [-88, -90], h: "p" } },
    { n: "Waza-ari", d: "Braccio di lato all'altezza della spalla. Due valgono un ippon.", b: { g: [0, 0], h: "d" } },
    { n: "Yuko", d: "Braccio di lato, a 45 gradi verso il basso.", b: { g: [45, 45], h: "d" } },
    { n: "Matte", d: "Mano aperta verso il tavolo, braccio teso: ci si ferma.", b: { g: [0, 0], h: "p", r: -90 } },
    { n: "Shido", d: "L'indice indica chi riceve la sanzione. Alla terza si perde.", b: { g: [12, 12], h: "1" } }
  ],
  scu: "Bastano tatami o materassini bloccati, che non si aprano. Senza judogi si usa una felpa robusta. Si lavora molto in ginocchio: il contatto è lo stesso, l'altezza di caduta quasi nulla.",
  sic: "A scuola niente leve articolari e niente strangolamenti. Unghie corte, niente oggetti metallici. Si proietta solo dopo aver imparato le cadute e si accompagna sempre il compagno.",
  glo: [
    ["Ukemi", "L'arte di cadere senza farsi male."],
    ["Kuzushi", "Lo squilibrio che precede ogni proiezione."],
    ["Randori", "Esercizio libero con un compagno, senza punteggio."],
    ["Uchi-komi", "Ripetere l'ingresso di una tecnica senza proiettare."],
    ["Tatami", "Il pavimento di materassine su cui si pratica."],
    ["Hajime e matte", "«Cominciate» e «fermatevi»: i comandi dell'arbitro."],
    ["Osaekomi", "Immobilizzazione: da qui parte il conteggio dei secondi."],
    ["Shido", "Sanzione per passività o comportamenti scorretti. Al terzo si perde."]
  ],
  gst: [
    {
      n: "Caduta all'indietro",
      w: 320,
      sf: "<path d=\"M20 162h280\" stroke-width=\"5\" opacity=\".55\"/>",
      k: [
        {
          n: "In piedi",
          t: -90,
          L: [88, 92, 0],
          A: [4, 0],
          pin: ["f", 214],
          tx: "Braccia distese davanti, mento verso il petto. Si comincia sempre da fermi.",
          m: ""
        },
        {
          n: "Accosciati",
          s: 0.5,
          t: -68,
          c: -62,
          L: [6, 120, 0],
          A: [6, 0],
          pin: ["f", 214],
          tx: "Scendi vicino ai talloni: più parti dal basso, meno cadi.",
          m: "quadricipiti"
        },
        {
          n: "Siediti e rotola",
          s: 0.3,
          t: -118,
          c: -84,
          L: [-34, 62, -10],
          A: [-6, -4],
          x: 172,
          tx: "Il bacino tocca vicino ai piedi e la schiena si arrotonda.",
          m: "addominali"
        },
        { s: 0.16, t: -152, c: -100, L: [-60, 8, -70], A: [-18, -14], x: 158 },
        {
          n: "Batti",
          s: 0.14,
          t: -178,
          c: -128,
          L: [-66, -18, -80],
          A: [16, 6],
          x: 146,
          tx: "Le braccia battono a terra insieme alla schiena, a 45 gradi dal corpo. La testa non tocca mai.",
          m: "dorsali, addominali e muscoli del collo"
        }
      ]
    },
    {
      n: "Proiezione d'anca (o-goshi)",
      w: 300,
      sf: "<path d=\"M20 162h260\" stroke-width=\"5\" opacity=\".55\"/>",
      k: [
        {
          n: "Presa",
          t: -86,
          L: [80, 96, 0],
          R: [98, 94, 0],
          A: [22, -4],
          B: [34, 8],
          x: 122,
          tx: "Una mano alla manica, l'altra pronta a passare dietro la schiena del compagno. Braccia sciolte.",
          m: "avambracci"
        },
        {
          n: "Sbilancia",
          s: 0.5,
          t: -98,
          L: [90, 98, 0],
          R: [102, 98, 0],
          A: [4, -14],
          B: [14, 0],
          x: 114,
          tx: "Tiri verso di te e in alto: il suo peso va sulle punte dei piedi.",
          m: "dorsali e bicipiti"
        },
        {
          n: "Entra",
          s: 0.45,
          t: -96,
          L: [132, 87, 180],
          R: [128, 78, 180],
          A: [150, 196],
          B: [10, 40],
          x: 140,
          tx: "Ti giri, ginocchia piegate. Il tuo bacino scende sotto il suo: la tua schiena tocca il suo petto.",
          m: "quadricipiti e glutei"
        },
        {
          n: "Carica",
          s: 0.4,
          t: -146,
          c: -150,
          L: [107, 90, 180],
          R: [100, 84, 180],
          A: [150, 176],
          B: [120, 150],
          x: 146,
          tx: "Distendi le gambe e piegati in avanti: è il bacino che solleva, non le braccia.",
          m: "glutei, quadricipiti, schiena ferma"
        },
        { s: 0.22, t: -160, c: -168, L: [108, 88, 180], R: [96, 84, 180], A: [128, 128], B: [116, 120], x: 150 },
        {
          n: "Accompagna",
          s: 0.24,
          t: -150,
          c: -158,
          L: [103, 89, 180],
          R: [92, 84, 180],
          A: [104, 96],
          B: [96, 92],
          x: 160,
          tx: "Il compagno ruota davanti a te. Tieni la manica fino a terra: la sua caduta è una tua responsabilità.",
          m: "avambracci e schiena"
        }
      ],
      due: [
        { t: -92, L: [100, 86, 180], R: [84, 88, 180], A: [160, 178], B: [150, 172], x: 188 },
        { t: -106, L: [84, 92, 140], R: [90, 94, 140], A: [168, 184], B: [160, 178], x: 176 },
        { t: -106, L: [82, 92, 140], R: [92, 96, 140], A: [170, 196], B: [160, 190], x: 170 },
        { t: -166, c: -178, L: [34, 62, 80], R: [48, 72, 80], A: [170, 150], B: [150, 130], x: 158, hy: 96 },
        { t: -278, c: -262, L: [-86, -52, -60], R: [-70, -36, -50], A: [80, 50], B: [66, 40], x: 116, hy: 98 },
        { t: -358, c: -372, L: [-152, -214, -190], R: [-140, -206, -190], A: [-60, -20], B: [-40, -10], x: 84, hy: 7 }
      ]
    }
  ],
  fond: [
    ["Cadute (ukemi)", "All'indietro, di lato, in avanti: mento al petto, braccio che batte a terra a 45 gradi.", "Mettere la mano a terra per fermarsi."],
    ["Prese (kumi-kata)", "Una mano alla manica, una al bavero, braccia sciolte.", "Irrigidire le braccia."],
    ["Squilibrio (kuzushi)", "Porta il peso dell'altro oltre i suoi piedi prima di entrare nella tecnica.", "Provare a sollevarlo di forza."],
    ["O-goshi", "Entri di schiena, bacino sotto il suo, lo carichi e ruoti.", "Tenere il bacino alto."],
    ["Kesa-gatame", "Immobilizzazione laterale: controlli testa e braccio, gambe larghe.", "Appoggiare tutto il peso in un punto solo."]
  ],
  ruo: {
    t: "Le famiglie di tecniche",
    v: [
      ["Tori e uke", "Tori esegue la tecnica, uke la riceve. Un buon uke fa imparare tori: i ruoli si scambiano sempre."],
      ["Proiezioni (nage-waza)", "Di braccia, di anca, di gamba, di sacrificio. Si impara prima a cadere, poi a proiettare."],
      ["Immobilizzazioni (osaekomi)", "Si controlla l'altro sulla schiena. A scuola sono la parte più adatta."],
      ["Leve e strangolamenti", "Esistono nel judo degli adulti. A scuola non si fanno."]
    ]
  },
  tat: {
    t: "Tattica",
    v: [
      ["La presa decide", "Chi ottiene per primo la presa che preferisce guida l'incontro. Se non ti piace la presa dell'altro, scioglila subito."],
      ["Azione e reazione", "Spingi per farti spingere: quando l'altro reagisce, usa la sua forza nella direzione in cui sta andando."],
      ["Combina", "Il primo attacco serve ad aprire la strada al secondo, nella direzione opposta."],
      ["Usa lo spazio", "Resta al centro: chi è sul bordo ha meno vie d'uscita."],
      ["Dopo la caduta continua", "Se la proiezione non vale ippon, passa subito all'immobilizzazione."]
    ]
  },
  cor: {
    p: [5, 4, 4, 4, 5, 4],
    e: "Sforzi di venti o trenta secondi, pause brevi: il lattato sale molto e il sistema aerobico serve a recuperare tra un attacco e l'altro.",
    m: [
      ["Presa", "flessori delle dita e dell'avambraccio, i primi a stancarsi"],
      ["Tirare", "gran dorsale, bicipiti, trapezio"],
      ["Proiettare", "quadricipiti, glutei, muscoli del tronco in rotazione"],
      ["Cadere", "addominali e collo, che proteggono la testa"]
    ],
    d: [
      "Le tecniche di caduta riducono la forza d'impatto sull'anca di circa il 30%. A dei principianti è bastata mezz'ora di pratica per ridurla del 17%.",
      "Groen e altri, Journal of Biomechanics, 2007; Weerdesteyn e altri, 2008",
      "10.1016/j.jbiomech.2005.12.014"
    ]
  },
  inf: [
    ["Polso e gomito", "Si cade mettendo la mano a terra per fermarsi.", "Cadute in ogni riscaldamento: braccio disteso che batte insieme al corpo."],
    ["Spalla", "Rotolate storte, cadute sul moncone della spalla.", "Rotola in diagonale, mai sul fianco secco. Progressione dal basso verso l'alto."],
    ["Dita", "Prese strette e strappate.", "Unghie corte, presa con mignolo e anulare, nastro solo se serve."]
  ],
  ris: [
    ["2 min", "Corsa, passi accostati, quadrupedia sul tatami."],
    ["3 min", "Cadute: indietro, di lato, rotolate in avanti."],
    ["2 min", "Mobilità di anche, spalle e collo."],
    ["3 min", "Lotta in ginocchio per la presa, a intensità bassa."]
  ],
  prog: [
    {
      t: "Impara a cadere",
      ob: "Proteggere testa e polsi",
      es: ["Caduta all'indietro da seduto, da accosciato, in piedi", "Caduta laterale e rotolata in avanti"],
      ok: "Cadi in tre direzioni senza battere la testa."
    },
    {
      t: "Lotta a terra",
      ob: "Contatto e controllo senza rischio",
      es: ["In ginocchio: chi porta l'altro sulla schiena?", "Immobilizza per 5 secondi, l'altro prova a uscire"],
      ok: "Conosci due immobilizzazioni e due uscite."
    },
    {
      t: "Squilibri",
      ob: "Sentire il peso dell'altro",
      es: ["Sumo in un cerchio, senza spinte al viso", "Tira e lascia: a coppie, con le prese"],
      ok: "Fai muovere l'altro di un passo quando vuoi tu."
    },
    {
      t: "Prime proiezioni",
      ob: "O-goshi e grande falciata esterna",
      es: ["Entrate senza proiettare, 10 per lato", "Proiezione su materasso alto"],
      ok: "Accompagni la caduta tenendo la manica."
    },
    {
      t: "Randori",
      ob: "Esercizio libero e controllato",
      es: ["Un minuto a turno: uno attacca, l'altro si lascia proiettare", "Randori leggero con arbitro"],
      ok: "Ti fermi subito al segnale o alla resa."
    }
  ],
  ese: [
    {
      n: "Ruba la cintura",
      org: "a coppie",
      q: "5 volte 40 secondi",
      c: "Cintura infilata dietro: prendi quella dell'altro senza perdere la tua.",
      f: "Spazio ampio.",
      d: "In ginocchio."
    },
    {
      n: "Isola",
      org: "gruppi di 6",
      q: "5 minuti",
      c: "Tutti in ginocchio sul tatami: chi esce o finisce sulla schiena fa cinque addominali e rientra.",
      f: "Tatami più grande.",
      d: "A squadre."
    },
    {
      n: "Uchi-komi",
      org: "a coppie",
      q: "5 serie da 10",
      c: "Entra nella tecnica dieci volte con ritmo, senza proiettare. L'ultima concludi.",
      f: "Senza compagno, con un elastico.",
      d: "In movimento."
    },
    {
      n: "Venti secondi",
      org: "a coppie",
      q: "6 prove",
      c: "Un'immobilizzazione da tenere: il compagno conta ad alta voce 5, 10, 20 e dice quale punto vale.",
      f: "Chi sta sotto usa metà forza.",
      d: "Partenza da posizione neutra."
    },
    {
      n: "Tartaruga",
      org: "a coppie",
      q: "6 volte 20 secondi",
      c: "Uno sta in quadrupedia chiuso, l'altro prova a girarlo sulla schiena senza strappi.",
      f: "Chi è sotto non resiste.",
      d: "Chi viene girato può liberarsi in 5 secondi."
    },
    {
      n: "Spalle a terra",
      org: "a coppie",
      q: "5 volte 40 secondi",
      c: "Seduti schiena contro schiena: al via girarsi e portare l'altro supino, con controllo.",
      f: "Senza prese alle maniche.",
      d: "Partenza dalla posizione meno favorevole."
    },
    {
      n: "Squilibri a otto direzioni",
      org: "a coppie",
      q: "2 giri",
      c: "Con le prese, sposta il peso del compagno in otto direzioni senza farlo cadere. Lui dice quando perde l'equilibrio.",
      f: "Quattro direzioni.",
      d: "Mentre camminate."
    },
    {
      n: "Arbitro in tre gesti",
      org: "gruppi di 4",
      q: "4 incontri da 1 minuto",
      c: "Due lottano in ginocchio, uno arbitra con i gesti, uno cronometra le immobilizzazioni.",
      f: "Solo ippon.",
      d: "Anche shido e golden score."
    }
  ],
  per: {
    t: "Percorso sul tatami",
    mat: "tatami o materassini, cinture, elastici",
    tempo: "2 minuti per stazione",
    st: [
      ["Cadute", "Cinque per lato."],
      ["Rotolate", "In avanti sopra un ostacolo basso."],
      ["Entrate", "Con l'elastico alla spalliera."],
      ["Ponte e rotazione", "Uscite dall'immobilizzazione, da solo."],
      ["Traino", "Sposta il compagno seduto tirando la cintura."],
      ["Lotta in ginocchio", "Trenta secondi, poi cambio."]
    ]
  },
  mod: [
    ["Cadere", "Cadute da seduti, accosciati, in piedi; giochi di equilibrio.", "La testa non tocca mai."],
    ["Il contatto", "Lotte in ginocchio, isola, ruba la cintura.", "Usi la forza senza far male."],
    ["Controllare a terra", "Due immobilizzazioni e due uscite.", "Tieni dieci secondi."],
    ["Sbilanciare", "Prese, squilibri in otto direzioni, spostamenti.", "Senti dove va il peso dell'altro."],
    ["Proiettare", "O-goshi per gradi, su materasso alto.", "Accompagni sempre la caduta."],
    ["Randori e arbitraggio", "Incontri brevi, arbitro, cronometro, saluto.", "Ti fermi al primo segnale."]
  ],
  casi: [
    ["Bianco immobilizza Blu per 12 secondi, poi Blu si libera. Che punteggio assegni?", "Waza-ari: da 10 a 19 secondi."],
    ["Un ragazzo batte due volte la mano sul tatami. Che cosa vuol dire?", "Si arrende. Il compagno lascia subito la presa."],
    ["Un'atleta cade sul fianco dopo una proiezione. Ippon?", "No, yuko."]
  ],
  qz: [
    ["Quando si cade all'indietro il braccio", ["si tiene stretto al petto, con il gomito chiuso", "si appoggia per primo, con la mano aperta dietro", "batte a terra disteso, insieme al corpo", "va dietro la testa, per proteggere la nuca"], 2, "Battere allarga la superficie e distribuisce l'urto. La mano appoggiata per prima rischia la frattura del polso."],
    ["Una proiezione fa cadere l'avversario sul fianco. Che punteggio dai?", ["Yuko", "Ippon", "Nessuno", "Shido"], 0, "Ippon chiede la caduta sulla schiena con forza, velocità e controllo."],
    ["Judo significa", ["arte della spada", "forza del corpo", "via della mano vuota", "via della cedevolezza"], 3, "Cedere per vincere: si usa la spinta dell'altro invece di opporsi."],
    ["Prima di proiettare bisogna", ["sollevare l'altro di forza", "portare il suo peso oltre i piedi", "chiudere gli occhi e concentrarsi", "allontanarsi di due passi"], 1, "È il kuzushi: senza squilibrio serve molta più forza."],
    ["Quanto deve durare un'immobilizzazione per vincere subito?", ["5 secondi", "10 secondi", "15 secondi", "20 secondi"], 3, "Cinque secondi valgono yuko, dieci waza-ari, venti ippon."],
    ["Il tuo compagno batte due volte la mano. Tu", ["lasci la presa all'istante", "stringi ancora per sicurezza", "aspetti il segnale dell'arbitro", "conti fino a cinque"], 0, "La resa vale sempre e subito, in gara e in allenamento."]
  ],
  oss: [
    "Saluta e rispetta il compagno prima, durante e dopo.",
    "Cade in tre direzioni proteggendo la testa.",
    "Tiene le braccia sciolte e si muove con le gambe.",
    "Sbilancia prima di entrare nella tecnica.",
    "Lascia subito la presa al segnale o alla resa."
  ],
  sto: [
    ["1882", "Jigoro Kano, professore, fonda a Tokyo il Kodokan. Dalle antiche tecniche di combattimento ricava un metodo educativo."],
    ["1964", "Il judo debutta alle Olimpiadi di Tokyo. L'olandese Anton Geesink vince l'oro nella categoria più attesa dai giapponesi."],
    ["1980", "Ezio Gamba conquista a Mosca il primo oro italiano."],
    ["2024", "Alice Bellandi vince l'oro a Parigi."]
  ],
  gen: [
    ["Rusty Kanokogi", "Nel 1959 si traveste da uomo per partecipare a una gara nello Stato di New York, vince e deve restituire la medaglia. Nel 1980 organizza il primo Mondiale femminile. Nel 1992 il judo delle donne entra ai Giochi."],
    ["Fabio Basile", "Piemontese, oro a sorpresa a Rio nel 2016: è la duecentesima medaglia d'oro italiana ai Giochi estivi."],
    ["Giulia Quintavalle", "Livornese, a Pechino nel 2008 vince il primo oro olimpico del judo femminile italiano."]
  ],
  ada: "Il judo paralimpico è per atleti ciechi e ipovedenti. Cambia una sola cosa importante: l'incontro comincia con le prese già fatte. Sentire l'altro attraverso il judogi conta più che vederlo.",
  lega: [
    ["Filosofia", "I due principi di Kano: miglior uso dell'energia, amicizia e prosperità per tutti."],
    ["Fisica", "Leve e momento di una forza: perché abbassare il bacino rende facile la proiezione."],
    ["Storia", "Il Giappone Meiji: aprirsi all'Occidente senza perdere le proprie tradizioni."]
  ],
  temi: ["le-capacita-coordinative", "psicologia-dello-sport", "le-articolazioni"],
  fonti: [
    "International Judo Federation, Sport and Organisation Rules 2025-2028",
    "FIJLKAM, Regolamento arbitrale IJF 2025-2028",
    "FIJLKAM, Aggiornamento 2026 del regolamento arbitrale",
    "Groen e altri, Journal of Biomechanics (2007)",
    "Weerdesteyn e altri, Journal of Electromyography and Kinesiology (2008)"
  ]
};
