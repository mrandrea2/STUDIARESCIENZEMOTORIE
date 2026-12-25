/* Parkour — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).parkour = {
  id: "parkour",
  tipo: "i",
  n: "Parkour",
  col: "#A3420F",
  campo: "parkour",
  fr: "Da un punto all'altro, con quello che trovi in mezzo.",
  tg: ["chiuso", "aperto", "forza", "tecnica", "decisione"],
  idea: "L'ostacolo diventa un'occasione: lo superi, ci sali, ci passi sotto. Chi è esperto non cerca il salto più grande ma il movimento più pulito e silenzioso. La regola che viene prima di tutte: si aumenta la difficoltà solo quando il livello più facile riesce sempre.",
  num: [
    ["2", "le specialità: velocità e freestyle"],
    ["20-45 secondi", "la durata di una prova di freestyle"],
    ["2", "false partenze e sei fuori"],
    ["0", "rumore: un buon atterraggio non si sente"]
  ],
  mis: [
    ["Ostacoli in palestra", "panca (30 cm), plinto a due o tre elementi (60-90 cm), spalliera"],
    ["Atterraggi", "tappetoni e materassini senza fessure"],
    ["Distanza dei salti", "si misura in piedi: il tuo piede è il metro"],
    ["Scarpe", "suola flessibile e aderente, ben allacciate"],
    ["Gara di velocità", "percorso con ostacoli fissi e punti da toccare"],
    ["Gara di freestyle", "da 20 a 45 secondi di movimenti liberi"]
  ],
  reg: [
    ["Velocità", "Dalla partenza all'arrivo nel minor tempo, superando gli ostacoli come vuoi."],
    ["Punti di controllo", "Vanno toccati tutti. Se ne salti uno e non torni indietro, sei squalificato."],
    ["Falsa partenza", "Alla prima cartellino giallo e si riparte. Alla seconda squalifica."],
    ["Freestyle", "Tre giudici valutano l'esecuzione (sicurezza e fluidità) e tre la difficoltà."],
    ["Sicurezza nel punteggio", "Si perdono punti per atterraggi rumorosi, appoggi instabili, esitazioni e soste."],
    ["Area di gara", "Chi esce dal campo viene squalificato."]
  ],
  scu: "La palestra è già un campo di parkour: panche, plinti, spalliere, righe a terra. Si parte sempre dal pavimento: precisione tra due righe, quadrupedia, rotolata. L'altezza si aggiunge per ultima.",
  sic: "Solo in palestra o in aree adatte, su ostacoli controllati e fissi. Mai su tetti, muri alti o strade. A scuola niente salti mortali. Uno alla volta sull'ostacolo e tappetoni dove si atterra.",
  glo: [
    ["Traceur e traceuse", "Chi pratica parkour, uomo e donna: «chi traccia» un percorso."],
    ["Linea", "La sequenza di movimenti con cui attraversi uno spazio."],
    ["Precisione", "Salto a piedi pari con arrivo fermo su un punto stretto."],
    ["Passaggio", "Superare un ostacolo appoggiando le mani."],
    ["Salto del gatto", "Salto verso un muro con arrivo di piedi e mani insieme."],
    ["Metodo naturale", "L'allenamento di Georges Hébert: correre, saltare, arrampicarsi, trasportare."],
    ["Rotolata", "Capriola in diagonale, da una spalla al fianco opposto."],
    ["Forza relativa", "La forza che hai rispetto al tuo peso."]
  ],
  gst: [
    {
      n: "Atterraggio e rotolata",
      w: 400,
      top: -20,
      sf: "<path d=\"M8 160V116H84V160\" stroke-width=\"3\" fill=\"rgba(255,194,61,.25)\"/><path d=\"M130 162h230\" stroke-width=\"5\" opacity=\".55\"/>",
      k: [
        {
          n: "Parti",
          t: -74,
          L: [66, 104, 0],
          R: [84, 112, 0],
          A: [130, 100],
          fl: 116,
          x: 62,
          tx: "Guarda il punto in cui atterrerai, non i piedi.",
          m: "quadricipiti"
        },
        { s: 0.3, t: -82, L: [60, 92, 20], R: [66, 98, 20], A: [-10, -40], x: 112, hy: 112 },
        {
          n: "Avampiede",
          s: 0.24,
          t: -72,
          L: [60, 104, 24],
          R: [62, 106, 24],
          A: [30, 10],
          pin: ["f", 156],
          tx: "Tocca con l'avampiede, a piedi paralleli. Non si deve sentire quasi niente.",
          m: "polpacci e muscoli del piede"
        },
        {
          n: "Ammortizza",
          s: 0.14,
          t: -38,
          c: -24,
          L: [14, 124, 8],
          R: [16, 126, 8],
          A: [46, 58],
          pin: ["f", 156],
          tx: "Caviglie, ginocchia e anche si piegano insieme. Le mani vanno a terra davanti.",
          m: "quadricipiti e glutei, che frenano"
        },
        {
          n: "Spalla",
          s: 0.2,
          t: 62,
          c: 134,
          L: [118, 158, 70],
          R: [110, 150, 70],
          A: [92, 28],
          B: [70, 90],
          x: 208,
          tx: "Infila un braccio e appoggia la spalla, mai la testa. Il corpo gira in diagonale.",
          m: "spalle e addominali"
        },
        {
          n: "Rotola",
          s: 0.2,
          t: 172,
          c: 238,
          L: [222, 326, 320],
          R: [232, 338, 320],
          A: [250, 330],
          x: 262,
          tx: "Dalla spalla al fianco opposto: la colonna resta fuori. L'urto diventa movimento.",
          m: "addominali"
        },
        { s: 0.18, t: 236, c: 266, L: [288, 410, 360], R: [320, 440, 360], A: [320, 345], x: 296 },
        {
          n: "Riparti",
          s: 0.24,
          t: 296,
          c: 300,
          L: [398, 470, 360],
          R: [440, 500, 420],
          A: [400, 340],
          B: [480, 420],
          x: 334,
          tx: "Esci già in piedi e continua a correre.",
          m: "quadricipiti e glutei"
        }
      ]
    },
    {
      n: "Passaggio con la mano",
      w: 360,
      top: 4,
      sf: "<path d=\"M150 160V118H204V160\" stroke-width=\"3\" fill=\"rgba(255,194,61,.25)\"/>",
      k: [
        {
          n: "Arrivo",
          t: -78,
          L: [112, 178, 95],
          R: [66, 100, 0],
          A: [40, -20],
          B: [140, 70],
          x: 84,
          tx: "Arriva di corsa, senza accorciare i passi. Scegli già dove metti la mano.",
          m: ""
        },
        {
          n: "Mano e piede",
          s: 0.3,
          t: -12,
          c: -34,
          L: [128, 142, 70],
          R: [10, 66, 0],
          A: [96, 92],
          B: [20, -10],
          x: 140,
          hy: 72,
          tx: "Appoggi una mano e il piede opposto. Lascia spazio in mezzo.",
          m: "spalla, tricipite, gluteo"
        },
        {
          n: "La gamba passa",
          s: 0.22,
          t: -8,
          c: -30,
          L: [30, 84, 0],
          R: [148, 74, 10],
          A: [112, 104],
          B: [10, -20],
          x: 172,
          hy: 80,
          tx: "L'altra gamba passa tra mano e piede, senza toccare. Il bacino resta alto.",
          m: "addominali e flessori dell'anca"
        },
        {
          n: "Scendi",
          s: 0.22,
          t: -76,
          L: [68, 82, -8],
          R: [130, 172, 90],
          A: [160, 130],
          B: [30, -20],
          x: 226,
          tx: "Il primo piede arriva a terra già in direzione della corsa.",
          m: "quadricipite"
        },
        {
          n: "Riparti",
          s: 0.24,
          t: -76,
          L: [114, 134, 62],
          R: [18, 104, 10],
          A: [40, -45],
          B: [148, 72],
          x: 278,
          tx: "Nessuna pausa: l'ostacolo è stato solo un passo più lungo.",
          m: "glutei e polpacci"
        }
      ]
    }
  ],
  fond: [
    ["Atterraggio", "Avampiede, poi ginocchia e anche che si piegano. Ginocchia in linea con i piedi.", "Atterrare sui talloni o a gambe rigide."],
    ["Rotolata", "In diagonale, da una spalla al fianco opposto. Serve a scaricare l'energia.", "Rotolare sulla colonna o sulla testa."],
    ["Salto di precisione", "Da fermo, a piedi pari, su un bersaglio stretto. Arrivi e ti fermi.", "Guardare i piedi e non il bersaglio."],
    ["Passaggio dell'ostacolo", "Appoggia una mano e il piede opposto, fai passare in mezzo l'altra gamba e scendi continuando a camminare.", "Mettere mano e piede troppo vicini: la gamba non passa."],
    ["Quadrupedia", "Mano e piede opposti si muovono insieme, bacino basso.", "Appoggiare le ginocchia."]
  ],
  ruo: {
    t: "I movimenti",
    v: [
      ["Precisione", "Salto a piedi pari su un punto stretto."],
      ["Passaggi", "Superare un ostacolo usando le mani: di lato, in mezzo alle braccia, in corsa."],
      ["Salto del gatto", "Arrivi con i piedi contro il muro e le mani sul bordo."],
      ["Corsa sul muro", "Un passo sulla parete trasforma la corsa in altezza."],
      ["Rotolata", "Continua il movimento e distribuisce l'urto."],
      ["Equilibrio", "Camminare, girarsi e fermarsi su un appoggio stretto."]
    ]
  },
  tat: {
    t: "Leggere lo spazio",
    v: [
      ["Guarda, tocca, prova", "Prima controlla che l'ostacolo sia stabile e asciutto. Poi prova il gesto da fermo. Poi in movimento."],
      ["Spezza la paura", "Se un salto spaventa, rendilo più corto o più basso finché diventa facile. Poi riportalo su, un piede alla volta."],
      ["Prepara l'uscita", "Prima di provare decidi dove metti le mani e i piedi se non riesce."],
      ["Cerca la linea", "Il percorso migliore non è il più spettacolare: è quello in cui non devi mai fermarti."],
      ["Allena i due lati", "Passa gli ostacoli da destra e da sinistra: raddoppi le possibilità."]
    ]
  },
  cor: {
    p: [4, 4, 3, 4, 5, 4],
    e: "Brevi sequenze esplosive con pause per pensare. La forza che conta è quella relativa: quanta ne hai rispetto al tuo peso.",
    m: [
      ["Salti", "quadricipiti, glutei, polpacci"],
      ["Atterraggi", "quadricipiti in frenata, muscoli del piede"],
      ["Spinte sulle mani", "tricipiti, pettorali, spalle"],
      ["Salite", "gran dorsale, bicipiti, avambracci"]
    ],
    d: [
      "Atterrare di avampiede in silenzio riduce la forza massima del 38% rispetto alla tecnica tradizionale. Con la rotolata si arriva al 43%.",
      "Puddle e Maulder, Journal of Sports Science and Medicine, 2013"
    ]
  },
  inf: [
    ["Talloni e caviglie", "Atterraggi rumorosi o su un bordo.", "Regola del silenzio: se senti il colpo, il salto è troppo alto per te adesso."],
    ["Polsi", "Quadrupedie e passaggi con tutto il peso sulle mani.", "Mobilità dei polsi, appoggi progressivi, dita aperte."],
    ["Stinchi e ginocchia", "Si urta il bordo dell'ostacolo quando manca spinta.", "Prova prima con l'elastico. Copri lo spigolo con un materassino."]
  ],
  ris: [
    ["3 min", "Quadrupedia avanti, indietro, di lato."],
    ["2 min", "Mobilità di polsi, spalle, anche, caviglie."],
    ["3 min", "Saltelli e atterraggi silenziosi da 20-30 centimetri."],
    ["2 min", "Rotolate sulla spalla, dai due lati."]
  ],
  prog: [
    {
      t: "Impara a scendere",
      ob: "Atterraggio e rotolata",
      es: ["Salti da un rialzo di 30 centimetri senza far rumore", "Rotolata sulla spalla sul tappeto, dai due lati"],
      ok: "Atterri in silenzio 10 volte di fila."
    },
    {
      t: "Trova l'equilibrio",
      ob: "Muoverti su appoggi stretti",
      es: ["Quadrupedia e camminata su una linea, poi sulla trave bassa", "Salti di precisione da una riga all'altra"],
      ok: "Ti fermi sulla riga 8 volte su 10."
    },
    {
      t: "Supera",
      ob: "Passare un ostacolo basso",
      es: ["Passaggio con mano su panca o plinto a due elementi", "Dai due lati, prima camminando poi correndo"],
      ok: "Passi senza rallentare da destra e da sinistra."
    },
    {
      t: "Sali",
      ob: "Usare il muro e le mani",
      es: ["Un passo sulla parete e tocco più alto", "Salita sul plinto con assistenza"],
      ok: "Sali e scendi controllando."
    },
    {
      t: "Crea la tua linea",
      ob: "Collegare i movimenti",
      es: ["Percorso libero di 6 ostacoli: prova tre strade diverse", "Scegline una e rendila fluida"],
      ok: "Completi la linea senza fermarti."
    }
  ],
  ese: [
    {
      n: "Ninja",
      org: "gruppi di 5",
      q: "8 minuti",
      c: "Uno sta di spalle. Gli altri superano gli ostacoli: chi fa rumore torna alla partenza.",
      f: "Solo un ostacolo.",
      d: "Si aggiunge una rotolata."
    },
    {
      n: "Riga dopo riga",
      org: "individuale",
      q: "10 salti per distanza",
      c: "Salto di precisione tra due righe. Allunghi di un piede solo dopo 8 riusciti.",
      f: "Righe vicine.",
      d: "Atterraggio su una trave bassa."
    },
    {
      n: "Il pavimento scotta",
      org: "gruppi di 6",
      q: "10 minuti",
      c: "Attraversate la palestra senza toccare terra, spostando due materassini.",
      f: "Tre materassini.",
      d: "Con un tempo massimo."
    },
    {
      n: "Copia la linea",
      org: "a coppie",
      q: "4 linee",
      c: "Uno fa tre movimenti collegati, l'altro li ripete identici.",
      f: "Due movimenti.",
      d: "In direzione opposta."
    },
    {
      n: "Ladri di metri",
      org: "individuale",
      q: "6 salti per lato",
      c: "Salto di precisione da fermo: dopo tre arrivi fermi allunghi di mezzo piede. Scrivi la distanza.",
      f: "Arrivo su una riga larga.",
      d: "Arrivo su una panca."
    },
    {
      n: "Tre modi per passare",
      org: "gruppi di 4",
      q: "10 minuti",
      c: "Stesso plinto, tre passaggi diversi. Il gruppo sceglie il più fluido e lo insegna agli altri.",
      f: "Plinto a un elemento.",
      d: "Senza rallentare tra i tre."
    },
    {
      n: "Specchio in movimento",
      org: "a coppie",
      q: "4 volte 45 secondi",
      c: "Uno attraversa lo spazio, l'altro lo segue a due metri copiando ogni appoggio.",
      f: "Solo a terra.",
      d: "Chi segue parte dopo cinque secondi e va a memoria."
    },
    {
      n: "Silenzio assoluto",
      org: "a squadre",
      q: "2 giri",
      c: "Percorso a staffetta: un giudice bendato alza la mano a ogni rumore, che costa tre secondi.",
      f: "Due ostacoli.",
      d: "Con una palla in mano."
    }
  ],
  per: {
    t: "Percorso naturale",
    mat: "panche, plinto, tappetoni, trave bassa, spalliera, cerchi",
    tempo: "40 secondi di lavoro, 50 di recupero, 3 giri",
    st: [
      ["Precisione", "Salti da cerchio a cerchio, con arresto."],
      ["Quadrupedia", "Sulla panca, bacino basso."],
      ["Passaggio", "Con la mano sul plinto basso."],
      ["Spalliera", "Spostamento laterale, piedi e mani."],
      ["Atterraggio", "Dal rialzo al tappetone."],
      ["Rotolata", "Sulla spalla, destra e sinistra."]
    ]
  },
  mod: [
    ["Terra", "Quadrupedie, equilibrio, atterraggi silenziosi.", "Atterri da 30 centimetri senza rumore."],
    ["Rotolare", "Rotolata sulla spalla da accosciato, poi camminando.", "Non senti la colonna."],
    ["Precisione", "Salti tra righe, poi su appoggi bassi.", "Ti fermi otto volte su dieci."],
    ["Passare", "Passaggio con la mano da destra e da sinistra.", "Non rallenti."],
    ["Salire", "Passo sul muro, salita sul plinto, discesa controllata.", "Sai anche come scendere."],
    ["La tua linea", "Progetto a coppie, disegno, prova, esibizione con giuria.", "La linea è fluida e sicura."]
  ],
  casi: [
    ["Nella prova di velocità un atleta salta un punto di controllo e arriva primo. Vince?", "No: senza tornare indietro a toccarlo è squalificato."],
    ["Nel freestyle un'atleta fa un salto difficilissimo e cade in avanti all'arrivo. Che cosa succede al punteggio?", "Perde punti nell'esecuzione: l'atterraggio non è controllato."],
    ["Un compagno vuole provare un salto che non gli è mai riuscito da terra, partendo dal plinto alto. Che cosa dici?", "No: prima deve riuscirci sempre al livello più basso."]
  ],
  qz: [
    ["Un atterraggio fatto bene", ["si sente da lontano", "non fa quasi rumore", "tocca prima di tallone", "si fa a gambe tese"], 1, "Il rumore è energia che finisce sulle articolazioni."],
    ["La rotolata va fatta", ["dritta, lungo tutta la colonna vertebrale", "sulla testa, con il collo ben rigido", "di lato, partendo dal gomito e dal fianco", "in diagonale, da spalla a fianco opposto"], 3, "Così si evitano le vertebre e l'urto si distribuisce."],
    ["Quando puoi aumentare la difficoltà di un salto?", ["Quando quello più facile ti riesce sempre", "Quando ci è riuscito un compagno", "Quando ti senti particolarmente carico", "Quando qualcuno ti sta filmando"], 0, "È la regola che viene prima di tutte."],
    ["Che cosa si guarda durante un salto di precisione?", ["I propri piedi in volo", "Il compagno che aspetta", "Il punto di arrivo", "Un punto oltre l'arrivo"], 2, "Il corpo va dove guardano gli occhi."],
    ["Se raddoppi il tempo in cui freni la caduta, la forza media sulle ginocchia", ["raddoppia", "si dimezza", "non cambia", "si azzera"], 1, "L'impulso è lo stesso: più tempo, meno forza."],
    ["Chi ha ispirato il parkour con il «metodo naturale»?", ["Pierre de Coubertin", "Friedrich Jahn", "Jigoro Kano", "Georges Hébert"], 3, "Un ufficiale di marina che osservava come si muovevano gli abitanti della Martinica e di altri luoghi."]
  ],
  oss: [
    "Controlla l'ostacolo prima di usarlo.",
    "Atterra in silenzio con ginocchia piegate.",
    "Usa entrambi i lati del corpo.",
    "Collega i movimenti senza soste.",
    "Sceglie difficoltà adatte e sa rinunciare."
  ],
  sto: [
    ["1902", "In Martinica l'ufficiale di marina francese Georges Hébert aiuta i soccorsi dopo l'eruzione del monte Pelée. Da lì sviluppa il «metodo naturale»: correre, saltare, arrampicarsi, trasportare."],
    ["Anni Ottanta e Novanta", "A Lisses, vicino a Parigi, David Belle e gli Yamakasi trasformano muri e scale del quartiere in un campo di allenamento."],
    ["2001", "Il film «Yamakasi» fa conoscere il parkour al grande pubblico."],
    ["2018", "La federazione internazionale di ginnastica lo riconosce come propria disciplina, tra le proteste di una parte dei praticanti."],
    ["2022", "A Tokyo si tengono i primi campionati del mondo."]
  ],
  gen: [
    ["Raymond Belle", "Orfano della guerra d'Indocina, si allena da solo di notte su percorsi di ostacoli. Diventa pompiere acrobata a Parigi. I suoi racconti ispirano il figlio David."],
    ["Sébastien Foucan", "Uno dei fondatori. Nel 2006 è lui l'uomo che James Bond insegue tra le gru all'inizio di un film: milioni di persone scoprono il parkour."]
  ],
  ada: "Superare ostacoli è già la vita quotidiana di chi si muove in carrozzina o con le stampelle: esistono gruppi che allenano marciapiedi, scale e rampe con le stesse idee, trovare la propria linea e progredire per gradi.",
  lega: [
    ["Fisica", "Impulso: se raddoppi il tempo di frenata dimezzi la forza sulle ginocchia."],
    ["Francese", "Le parole del parkour: traceur, passe-muraille, saut de précision."],
    ["Arte e geografia", "Vivere la città: come cambia un quartiere quando qualcuno lo usa in modo diverso?"]
  ],
  temi: ["le-capacita-coordinative", "l-apprendimento-motorio", "le-articolazioni"],
  fonti: [
    "Fédération Internationale de Gymnastique, Parkour Code of Points 2025-2028",
    "Federazione Ginnastica d'Italia",
    "Puddle e Maulder, Journal of Sports Science and Medicine (2013)"
  ]
};
