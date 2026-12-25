/* Nordic walking — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).nordicwalking = {
  id: "nordicwalking",
  tipo: "i",
  n: "Nordic walking",
  col: "#1F7043",
  campo: "nordicwalking",
  fr: "Camminare con tutto il corpo, spingendo sui bastoncini.",
  tg: ["aperto", "resistenza", "semplice"],
  idea: "È la camminata naturale con una spinta in più. I bastoncini non servono per appoggiarsi, ma per spingere indietro: così lavorano anche braccia, spalle e dorso. Alla stessa velocità si consuma circa il 20% in più rispetto al cammino normale, e spesso la fatica sembra uguale.",
  num: [
    ["altezza × 0,68", "la lunghezza dei bastoncini"],
    ["5 e 10 km", "le gare individuali FIDAL"],
    ["1", "piede sempre a contatto con il suolo"],
    ["4", "ammonizioni e sei squalificato"]
  ],
  mis: [
    ["Bastoncini", "altezza × 0,68: con 170 cm servono 115 cm"],
    ["Laccio", "a mezzo guanto: collega la mano senza stringere"],
    ["Punta", "in metallo su terra, con gommino su asfalto"],
    ["Scarpe", "flessibili, con tallone un po' arrotondato"],
    ["Percorso", "sterrato in piano per imparare, 3-5 km"],
    ["Ritmo", "devi riuscire a parlare con frasi intere"]
  ],
  reg: [
    ["Niente corsa", "Un piede deve essere sempre a terra. Correre in modo evidente porta alla squalifica."],
    ["Passo alternato", "Braccio e gamba opposti avanzano insieme. Il piede appoggia di tallone, rulla e spinge con l'avampiede."],
    ["Bastoncino", "Si pianta tra i due piedi, nello stesso momento del tallone davanti, e la spinta finisce dietro l'anca."],
    ["Attrezzatura", "Bastoncini specifici con laccio, della stessa lunghezza. Quelli da trekking non sono ammessi e la lunghezza non si cambia in gara."],
    ["Richiami", "Paletta gialla: avviso senza penalità. Poi ammonizioni, al massimo una per giudice."],
    ["Penalità", "Chi accumula ammonizioni si ferma nella zona di penalizzazione: 30 secondi nei 10 km, 15 nei 5 km. Alla quarta è squalificato."]
  ],
  scu: "Un set di bastoncini di quattro o cinque lunghezze serve una classe intera a turni. Si parte nel cortile o in un parco vicino. Chi aspetta fa da osservatore con una sola cosa da guardare.",
  sic: "Tieni almeno due metri da chi ti precede: la punta passa dietro. In gruppo stai sul bordo della strada e usa i gommini sull'asfalto. Togli le mani dai lacci sui terreni ripidi, così se cadi puoi usarle.",
  glo: [
    ["Passo alternato", "Braccio e gamba opposti avanzano insieme."],
    ["Rullata", "Il piede appoggia di tallone, poi pianta, poi punta."],
    ["Puntata", "Il momento in cui il bastoncino tocca terra."],
    ["Laccio", "Il mezzo guanto che collega mano e bastoncino."],
    ["Gommino", "Copertura della punta per l'asfalto."],
    ["Zona di penalizzazione", "In gara, il punto in cui ci si ferma dopo le ammonizioni."],
    ["Ritmo da conversazione", "Intensità in cui riesci a parlare con frasi intere."],
    ["Attività aerobica", "Sforzo che si può sostenere a lungo usando ossigeno."]
  ],
  gst: [
    {
      n: "Il passo alternato",
      w: 230,
      ciclo: true,
      tl: [{ d: "bastoncino", j: "m2", v: "rb" }, { d: "bastoncino", j: "m" }],
      k: [
        {
          n: "Pianta",
          t: -84,
          L: [127, 107, 48],
          R: [82, 84, -18],
          A: [52, 26],
          B: [132, 138],
          ra: 118,
          rb: 152,
          x: 112,
          tx: "Il tallone davanti e la punta del bastoncino opposto toccano terra insieme.",
          m: "tibiale anteriore, deltoide"
        },
        {
          n: "Spingi",
          s: 0.3,
          t: -84,
          L: [92, 136, 34],
          R: [88, 92, 0],
          A: [84, 78],
          B: [96, 78],
          ra: 134,
          rb: 146,
          x: 112,
          tx: "Il bastoncino resta inclinato indietro. Spingi verso il basso e dietro.",
          m: "gran dorsale e tricipite"
        },
        {
          n: "Apri la mano",
          s: 0.3,
          t: -84,
          L: [82, 84, -18],
          R: [127, 107, 48],
          A: [132, 138],
          B: [52, 26],
          ra: 152,
          rb: 118,
          x: 112,
          tx: "La mano passa dietro l'anca e si apre: il laccio riporta avanti il bastoncino.",
          m: "tricipite, gluteo, polpaccio"
        },
        { s: 0.3, t: -84, L: [88, 92, 0], R: [92, 136, 34], A: [96, 78], B: [84, 78], ra: 146, rb: 134, x: 112 },
        { s: 0.3, t: -84, L: [127, 107, 48], R: [82, 84, -18], A: [52, 26], B: [132, 138], ra: 118, rb: 152, x: 112 }
      ]
    }
  ],
  fond: [
    ["Postura", "Corpo allungato, leggera inclinazione in avanti dalle caviglie, sguardo a 15-20 metri.", "Piegarsi in avanti dal bacino."],
    ["Oscillazione del braccio", "Parte dalla spalla, gomito quasi disteso, come se stringessi la mano a qualcuno.", "Muovere solo l'avambraccio."],
    ["Spinta", "Il bastoncino resta inclinato indietro e la spinta continua oltre l'anca.", "Piantarlo in verticale davanti al piede."],
    ["Apertura della mano", "Stringi quando pianti, apri quando la mano passa dietro: il laccio riporta il bastoncino.", "Tenere la mano sempre chiusa."]
  ],
  ruo: {
    t: "Tre modi di praticarlo",
    v: [
      ["Salute", "Ritmo da conversazione, terreno facile, da 30 a 60 minuti."],
      ["Forma fisica", "Salite, variazioni di ritmo, esercizi con i bastoncini."],
      ["Sport", "Gare di 5 e 10 km, con giudici che controllano il passo."]
    ]
  },
  tat: {
    t: "Usarlo per allenarsi",
    v: [
      ["Cerca la salita", "In salita la spinta delle braccia aiuta di più e il cuore sale senza bisogno di correre."],
      ["Variazioni", "Due minuti facili e uno veloce, per mezz'ora: è un allenamento a intervalli senza impatti."],
      ["Allunga dietro, non davanti", "Il passo si allunga spingendo con il piede dietro, non lanciando avanti la gamba."],
      ["Conta i passi", "Se con i bastoncini fai meno passi alla stessa velocità, la spinta funziona."],
      ["Con il gruppo", "Il più lento sta davanti: il gruppo resta unito e nessuno arriva in fondo da solo."]
    ]
  },
  cor: {
    p: [2, 2, 5, 2, 3, 1],
    e: "È un'attività aerobica: a ritmo da conversazione buona parte dell'energia arriva dai grassi. Camminando con i bastoncini lavorano anche i muscoli della parte alta e l'impatto sulle ginocchia resta quello del cammino.",
    m: [
      ["Spinta dei bastoncini", "tricipiti, gran dorsale, addominali"],
      ["Passo", "polpacci, glutei, ischiocrurali"],
      ["Postura", "muscoli profondi della schiena"],
      ["Spalle", "deltoide posteriore, che apre il petto"]
    ],
    d: [
      "A parità di velocità si consuma circa il 20% di energia in più che nel cammino normale, spesso senza sentire più fatica.",
      "Church e altri, Research Quarterly for Exercise and Sport, 2002"
    ]
  },
  inf: [
    ["Spalle e collo", "Bastoncini troppo lunghi o spalle alzate.", "Controlla la lunghezza, braccio che oscilla dalla spalla, mani che si aprono."],
    ["Vesciche", "Scarpe nuove o calze sbagliate.", "Calze tecniche, scarpe già usate, cerotto al primo fastidio."],
    ["Cadute", "Bastoncini tra i piedi, discese umide.", "Passi corti in discesa, mani fuori dai lacci se è ripido."]
  ],
  ris: [
    ["2 min", "Cammino normale con giri delle spalle."],
    ["3 min", "Con i bastoncini come appoggio: slanci, mezzi squat, torsioni."],
    ["3 min", "Trascina i bastoncini senza piantarli."],
    ["2 min", "Tre accelerazioni da 20 secondi."]
  ],
  prog: [
    {
      t: "Cammina e basta",
      ob: "Ritrovare il passo naturale",
      es: ["Cammina a tre velocità sentendo tallone, pianta, punta", "Rotazione delle spalle opposta al bacino"],
      ok: "Braccia e gambe si alternano senza pensarci."
    },
    {
      t: "Trascina",
      ob: "Abituarsi ai bastoncini",
      es: ["Mani aperte, bastoncini che strisciano a terra dietro", "Dopo 50 metri senti che a volte la punta fa presa"],
      ok: "Il ritmo resta quello della camminata."
    },
    {
      t: "Pianta e spingi",
      ob: "Trovare la spinta",
      es: ["Stringi leggermente quando la punta fa presa", "Spinte solo a destra, poi solo a sinistra, poi alternate"],
      ok: "La mano arriva dietro l'anca."
    },
    {
      t: "Apri la mano",
      ob: "Completare il gesto",
      es: ["Stringi-spingi-apri a voce", "Un compagno cammina dietro e controlla se vede il palmo"],
      ok: "Dieci passi di fila con mano che si apre."
    },
    {
      t: "Salite, discese e ritmo",
      ob: "Adattare la tecnica",
      es: ["Salita con passi più corti e più spinta", "Variazioni: 2 minuti facili e 1 veloce, per 6 volte"],
      ok: "Mantieni la tecnica anche quando acceleri."
    }
  ],
  ese: [
    {
      n: "Meno passi",
      org: "a coppie",
      q: "4 volte 100 metri",
      c: "Conta i passi con e senza bastoncini alla stessa velocità: con una buona spinta diminuiscono.",
      f: "50 metri.",
      d: "Mantieni il numero in leggera salita."
    },
    {
      n: "Ombra",
      org: "a coppie",
      q: "4 volte 2 minuti",
      c: "Cammini dietro al compagno copiando ritmo e ampiezza. Poi gli dai un solo consiglio.",
      f: "In pianura.",
      d: "Con cambi di ritmo."
    },
    {
      n: "Battito a confronto",
      org: "a coppie",
      q: "2 prove da 6 minuti",
      c: "Stesso percorso e stessa velocità, con e senza bastoncini. Confronta battito e fatica percepita.",
      f: "3 minuti.",
      d: "Ripeti in salita."
    },
    {
      n: "Staffetta 4 × 200",
      org: "squadre da 4",
      q: "2 volte",
      c: "Si cammina veloce senza correre: due compagni fanno i giudici.",
      f: "100 metri.",
      d: "Un'ammonizione costa 5 secondi."
    },
    {
      n: "Doppia spinta",
      org: "in fila",
      q: "4 volte 50 metri",
      c: "I due bastoncini spingono insieme ogni tre passi. Senti addominali e tricipiti.",
      f: "Ogni quattro passi.",
      d: "In leggera salita."
    },
    {
      n: "Trenino",
      org: "a coppie",
      q: "4 volte 100 metri",
      c: "Uno davanti e uno dietro, tenete le estremità degli stessi bastoncini: le braccia oscillano insieme e il ritmo diventa uno solo.",
      f: "Cammino lento.",
      d: "Chi è dietro chiude gli occhi."
    },
    {
      n: "Quanto vado?",
      org: "a gruppi",
      q: "1 km",
      c: "Tieni sempre lo stesso ritmo e misura il tempo ogni 250 metri. Calcola velocità media e scarto.",
      f: "500 metri.",
      d: "Ultimi 250 metri più veloci di 10 secondi."
    },
    {
      n: "Cartolina del territorio",
      org: "gruppi di 4",
      q: "un'ora",
      c: "Durante l'uscita raccogliete cinque informazioni su natura, storia e architettura del percorso. Poi disegnate la mappa.",
      f: "Tre informazioni.",
      d: "Preparate una guida per un'altra classe."
    }
  ],
  per: {
    t: "Uscita di un'ora",
    mat: "bastoncini regolati, scarpe comode, acqua",
    tempo: "60 minuti in tutto",
    st: [
      ["Regola", "Misura i bastoncini: gomito a circa 90 gradi."],
      ["Mobilità", "Cinque minuti con i bastoncini come appoggio."],
      ["Tecnica", "Dieci minuti: trascina, pianta, apri."],
      ["Percorso", "Trenta minuti a ritmo da conversazione."],
      ["Variazioni", "Sei accelerazioni da 30 secondi."],
      ["Defaticamento", "Cammino lento e allungamenti."]
    ]
  },
  mod: [
    ["Il passo", "Camminata a tre velocità, rulla del piede, spalle e bacino.", "Braccia e gambe si alternano."],
    ["Trascinare", "Bastoncini che strisciano, mani aperte.", "Il ritmo resta naturale."],
    ["Spingere", "Presa e spinta, un lato alla volta.", "La mano arriva dietro l'anca."],
    ["Aprire la mano", "Stringi, spingi, apri; osservazione a coppie.", "Si vede il palmo."],
    ["Salite e variazioni", "Terreno mosso, intervalli, battito.", "Sai regolare lo sforzo."],
    ["Uscita sul territorio", "Percorso progettato dai gruppi, 5 km.", "Il gruppo arriva unito."]
  ],
  casi: [
    ["Negli ultimi 50 metri un concorrente fa una volata di corsa. Che cosa fai?", "Squalifica: in gara è vietato correre, e nel finale i giudici sono ancora più attenti."],
    ["Un'atleta spinge ma la mano si ferma sempre davanti all'anca. È corretto?", "No, la spinta deve finire dietro l'anca. Prima un richiamo, poi l'ammonizione."],
    ["Un ragazzo si presenta con i bastoncini da trekking del padre. Può gareggiare?", "No: servono bastoncini specifici, con il laccio e la punta adatti."]
  ],
  qz: [
    ["Con un'altezza di 170 cm i bastoncini giusti misurano circa", ["95 cm", "105 cm", "115 cm", "130 cm"], 2, "170 × 0,68 = 115,6 centimetri."],
    ["Dove finisce la spinta del braccio?", ["Dietro l'anca, con la mano che si apre", "Davanti al petto, con il pugno chiuso", "All'altezza della spalla", "Accanto al ginocchio davanti"], 0, "Se la mano si ferma davanti, il bastoncino serve solo da appoggio."],
    ["Come si allunga il passo?", ["Lanciando la gamba più avanti", "Alzando di più le ginocchia", "Piegando il busto verso il basso", "Spingendo di più con il piede dietro"], 3, "Allungare avanti fa frenare a ogni appoggio."],
    ["Qual è la differenza dal trekking con i bastoni?", ["Nel trekking i bastoni servono a spingere all'indietro", "Qui i bastoncini spingono indietro, non sostengono", "Nessuna: cambiano solo il nome e la marca dei bastoni", "Nel nordic walking si corre a piccoli balzi"], 1, "Cambiano gesto, impugnatura e lunghezza."],
    ["Perché si consuma di più che camminando?", ["Perché i bastoncini sono pesanti", "Perché si fanno passi molto più corti", "Perché lavorano anche braccia e busto", "Perché si cammina sempre in salita"], 2, "Più muscoli al lavoro richiedono più ossigeno."],
    ["In gara un'atleta stacca tutti e due i piedi da terra. Che cosa succede?", ["Viene sanzionata: è una corsa", "Niente, se usa bene i bastoncini", "Riceve un bonus per la velocità", "Deve cambiare bastoncini"], 0, "Un piede deve restare sempre a contatto con il suolo."]
  ],
  oss: [
    "Cammina con busto allungato e sguardo avanti.",
    "Alterna braccio e gamba opposti.",
    "Spinge oltre l'anca.",
    "Apre la mano a fine spinta.",
    "Mantiene il ritmo del gruppo e rispetta l'ambiente."
  ],
  sto: [
    ["Anni Trenta", "I fondisti finlandesi si allenano d'estate camminando e correndo con i bastoni da sci."],
    ["1997", "In Finlandia arrivano i primi bastoncini pensati apposta, e la disciplina prende il nome che conosciamo. Tra i pionieri c'è Marko Kantaneva."],
    ["2000", "Nasce l'associazione internazionale di nordic walking."],
    ["Dagli anni Duemila", "In Italia si diffonde a partire dall'Alto Adige. Oggi la FIDAL organizza campionati italiani."]
  ],
  ada: "Con un accompagnatore che tiene le estremità dei bastoncini cammina bene anche chi non vede. In Italia ci sono gruppi per persone con Parkinson e per chi è in cura o ha avuto un tumore: i bastoncini danno ritmo e sicurezza.",
  lega: [
    ["Fisica", "Scomponi la forza sul bastoncino: solo la parte orizzontale ti fa avanzare."],
    ["Geografia", "Paesaggio e turismo lento: progetta un itinerario di 5 km nel tuo territorio."],
    ["Scienze", "Più muscoli al lavoro significa più ossigeno: verifica con il battito."]
  ],
  temi: ["la-salute-dinamica", "apparato-cardio-circolatorio", "teoria-dellallenamento"],
  fonti: [
    "FIDAL, Regolamento delle competizioni di nordic walking (2023)",
    "Church e altri, Research Quarterly for Exercise and Sport (2002)",
    "Church e altri, Research Quarterly for Exercise and Sport (2002)"
  ]
};
