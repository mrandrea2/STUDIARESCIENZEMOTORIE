/* Pallamano — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).pallamano = {
  id: "pallamano",
  tipo: "s",
  n: "Pallamano",
  col: "#1C58CC",
  campo: "pallamano",
  fr: "Corsa, salto e lancio: lo sport più completo che pochi conoscono.",
  tg: ["chiuso", "palla", "contatto", "resistenza", "velocita", "gruppo"],
  idea: "Unisce la corsa del calcio, i passaggi del basket e il lancio dell'atletica. L'attacco gira attorno alla linea dei 6 metri cercando un buco nella difesa. La difesa si muove insieme, come una fisarmonica.",
  num: [
    ["7 contro 7", "portiere compreso, due tempi da 30 minuti"],
    ["3 passi e 3 secondi", "con la palla in mano"],
    ["6 metri", "l'area in cui sta solo il portiere"],
    ["4 passaggi", "quando l'arbitro segnala gioco passivo"]
  ],
  mis: [
    ["Campo", "40 × 20 m"],
    ["Porta", "3 × 2 m"],
    ["Linee", "area a 6 m, tratteggiata a 9 m, rigore a 7 m"],
    ["Pallone uomini", "58-60 cm di circonferenza, 425-475 g"],
    ["Pallone donne", "54-56 cm, 325-375 g"],
    ["Squadra", "7 in campo, cambi liberi e senza avvisare"],
    ["Tempi di squadra", "tre per partita, da un minuto"]
  ],
  nov: "Dal luglio 2025, se ricevi la palla in volo, l'appoggio di uno o due piedi a terra non conta come passo. Il tiro che colpisce in testa il portiere, senza ostacoli davanti, vale 2 minuti di esclusione.",
  reg: [
    ["Passi", "Tre passi, un palleggio (anche lungo), altri tre passi. Dopo aver ripreso la palla non puoi palleggiare di nuovo."],
    ["Tenuta", "Puoi tenere la palla ferma al massimo 3 secondi."],
    ["Area di 6 metri", "Ci sta solo il portiere. Puoi tirare saltando dentro, se lasci la palla prima di toccare terra."],
    ["Rigore", "Dai 7 metri, quando un fallo toglie una chiara occasione da gol."],
    ["Esclusione", "Due minuti fuori per i falli più duri: la squadra gioca con uno in meno. Alla terza esclusione sei espulso."],
    ["Gioco passivo", "Se la squadra non attacca, l'arbitro alza il braccio: restano al massimo 4 passaggi per tirare."]
  ],
  arb: [
    {
      n: "Passi o tre secondi",
      d: "I pugni ruotano: più di tre passi o palla tenuta troppo.",
      a: { m: [55, 62], h: "u" },
      b: { m: [65, 76], v: -1, h: "u" },
      fr: [[82, 60, 92, 70, 80, 82], [38, 80, 28, 68, 40, 58]]
    },
    {
      n: "Doppio palleggio",
      d: "Le mani battono su e giù.",
      a: { g: [112, 20], h: "d", r: 10 },
      b: { g: [68, 160], h: "d", r: 170 },
      fr: [[34, 62, 34, 70, 34, 82, 1], [86, 62, 86, 70, 86, 82, 1]]
    },
    {
      n: "Fallo in attacco",
      d: "Il pugno batte sul palmo aperto.",
      a: { m: [52, 66], h: "u" },
      b: { m: [68, 66], v: -1, h: "p", r: -100 },
      fr: [[30, 56, 38, 52, 45, 60]]
    },
    { n: "Tiro libero", d: "Braccio teso verso la porta da attaccare.", b: { g: [0, 0], h: "d" } },
    { n: "Preavviso di gioco passivo", d: "Braccio alzato: la squadra deve arrivare al tiro in pochi passaggi.", b: { g: [-86, -90], h: "p" } },
    { n: "Esclusione di 2 minuti", d: "Due dita alzate, rivolte al giocatore.", b: { g: [-80, -90], h: "2" } },
    { n: "Time-out", d: "Le mani formano una T.", a: { m: [70, 57], v: 1, h: "d", r: 0 }, b: { m: [70, 74], v: -1, h: "d", r: -90 } }
  ],
  scu: "È lo sport di squadra più facile da far giocare subito: tutti sanno correre, prendere e lanciare. Palla morbida piccola, porta segnata al muro con il nastro, area di 5 metri e nessun contatto da dietro.",
  sic: "Il contatto è permesso di fronte e con le braccia piegate, mai da dietro o sul braccio che tira. Riscalda bene la spalla. A scuola usa palloni morbidi.",
  glo: [
    ["Tiro in salto", "Tiro in sospensione, sopra o dentro la difesa."],
    ["Pivot", "L'attaccante che gioca tra i difensori sulla linea dei 6 metri."],
    ["Incrocio", "Due attaccanti si scambiano la corsia passandosi la palla."],
    ["Gioco passivo", "Attaccare senza cercare il tiro: l'arbitro alza il braccio."],
    ["Esclusione", "Due minuti fuori dal campo per un fallo duro."],
    ["Prima ondata", "Le ali che scattano subito in contropiede."],
    ["Sette metri", "Il rigore."],
    ["Superiorità", "Attaccare con un giocatore in più."]
  ],
  gst: [
    {
      n: "Tiro in salto",
      w: 370,
      top: -50,
      br: 7,
      sf: "<path d=\"M350 160V20h18\" stroke-width=\"4\"/><path d=\"M190 162h170\" stroke-width=\"5\" opacity=\".55\"/>",
      k: [
        {
          n: "Tre passi",
          t: -78,
          L: [114, 176, 95],
          R: [66, 100, 0],
          A: [90, 20],
          B: [100, 40],
          x: 66,
          b: "mm",
          bo: [6, 0],
          tx: "Sinistro, destro, sinistro per chi tira di destro: il ritmo accelera.",
          m: "glutei e quadricipiti"
        },
        {
          n: "Stacco",
          s: 0.36,
          t: -86,
          L: [18, 104, 14],
          R: [94, 98, 45],
          A: [150, 100],
          B: [0, -20],
          x: 142,
          b: "m",
          bo: [-3, 6],
          tx: "Stacchi con il piede opposto al braccio. Il ginocchio dello stesso lato del tiro sale.",
          m: "quadricipite, gluteo, polpaccio"
        },
        {
          n: "Carica in volo",
          s: 0.24,
          t: -104,
          L: [30, 118, 40],
          R: [106, 132, 80],
          A: [204, 264],
          B: [-14, -20],
          x: 178,
          hy: 106,
          b: "m",
          bo: [-2, -7],
          tx: "Gomito all'altezza della spalla, palla dietro la testa. Aspetta un attimo: il portiere si muove per primo.",
          m: "obliqui e pettorale in allungamento"
        },
        {
          n: "Tira",
          s: 0.15,
          t: -76,
          L: [70, 118, 50],
          R: [92, 116, 70],
          A: [310, 324],
          B: [90, 130],
          x: 196,
          hy: 106,
          b: "m",
          bo: [6, -4],
          tx: "Ruota il busto, il gomito passa davanti, il polso dà la direzione.",
          m: "obliqui, rotatori della spalla, tricipite"
        },
        {
          n: "Atterra",
          s: 0.34,
          t: -66,
          L: [84, 150, 70],
          R: [52, 108, 0],
          A: [420, 400],
          B: [140, 150],
          x: 236,
          b: [356, 26],
          tx: "Arrivi sul piede di stacco e poi sull'altro, senza cadere addosso a nessuno.",
          m: "quadricipiti, che frenano"
        }
      ]
    }
  ],
  fond: [
    ["Presa", "Mani a W, dita aperte, braccia che ammortizzano.", "Aspettare la palla con le mani basse."],
    ["Passaggio sopra la spalla", "Gomito all'altezza della spalla, gamba opposta avanti, rotazione del busto.", "Lanciare con il gomito basso."],
    ["Tiro in salto", "Tre passi, stacco sul piede opposto al braccio che tira, aspetta un attimo in volo.", "Tirare in salita, addosso alla difesa."],
    ["Finta", "Passo deciso da una parte, cambio dall'altra.", "Farla troppo lontano dal difensore."],
    ["Difesa", "Braccia alte, un passo avanti su chi ha la palla, poi di nuovo in linea.", "Tirare la maglia o il braccio."]
  ],
  ruo: {
    t: "I ruoli",
    v: [
      ["Portiere", "Esce, chiude gli angoli e fa partire il contropiede."],
      ["Ali", "Stanno negli angoli: velocissime, tirano saltando dentro l'area."],
      ["Terzini", "Tirano dalla distanza, sopra la difesa."],
      ["Centrale", "Il regista: organizza e serve gli altri."],
      ["Pivot", "Gioca dentro la difesa, sulla linea dei 6 metri: blocca e si gira."]
    ]
  },
  tat: {
    t: "Tattica",
    v: [
      ["Difesa 6-0", "Sei in linea davanti all'area: si muovono insieme verso la palla. Lascia pochi buchi, concede tiri da lontano."],
      ["Difesa 5-1 e 3-2-1", "Uno o più avanzati disturbano il gioco: servono gambe e intesa."],
      ["Incrocio", "Il terzino corre verso il centro e passa dietro di sé al centrale: i difensori si scontrano o si perdono."],
      ["Allarga e affonda", "Palla veloce da un'ala all'altra: la difesa scivola, prima o poi si apre un varco."],
      ["Contropiede in tre ondate", "Prima le ali, poi i terzini, poi tutti: se la prima ondata non segna, la seconda trova la difesa storta."],
      ["In dieci secondi", "Dopo un gol subito si riparte subito dal centro: l'altra squadra deve ancora rientrare."]
    ]
  },
  sch: [
    {
      n: "La difesa 6-0 scivola",
      c: "pallamano",
      z: [22, -0.6, 19.4, 21.2],
      g: {
        AS: [37.2, 1],
        TS: [28.8, 4.6],
        CE: [27.6, 10],
        TD: [28.8, 15.4],
        AD: [37.2, 19],
        x1: [36.3, 3],
        x2: [34.1, 4.9],
        x3: [32.9, 8.2],
        x4: [32.9, 11.8],
        x5: [34.1, 15.1],
        x6: [36.3, 17]
      },
      b: "CE",
      st: [
        {
          tx: "Palla al terzino: il suo difensore esce ad affrontarlo, i compagni si stringono verso la palla.",
          m: { x2: [31, 5], x3: [33, 6.4], x4: [32.9, 10], x5: [33.4, 13.6], x6: [35.2, 16.2] },
          b: "TS",
          s: 1.1
        },
        {
          tx: "La palla torna al centro: chi era uscito rientra subito, ne esce un altro.",
          m: { x2: [34, 4.8], x3: [30.4, 8.6], x4: [32.9, 11.4], x5: [34, 14.8], x6: [36.4, 16.8] },
          b: "CE",
          s: 1.1
        },
        {
          tx: "Dall'altra parte succede lo stesso. Fuori, dentro, fuori: conta non lasciare mai due buchi vicini.",
          m: { x3: [33, 8.6], x4: [32.8, 12], x5: [31, 15], x2: [33.6, 5.8], x1: [35.6, 3.6] },
          b: "TD",
          s: 1.1
        }
      ]
    },
    {
      n: "L'incrocio",
      c: "pallamano",
      z: [22, -0.6, 19.4, 21.2],
      g: { TS: [28.4, 5], CE: [27.2, 10.4], AS: [37.2, 1], PI: [33.6, 14], x2: [34.2, 4.6], x3: [33, 8.2], x4: [33, 11.4] },
      b: "TS",
      st: [
        {
          tx: "Il terzino attacca verso il centro con la palla: due difensori si preoccupano di lui.",
          m: { TS: [30.1, 8.8], x3: [32.5, 8], x4: [32.5, 10.4] },
          s: 1.1
        },
        {
          tx: "Il centrale gli passa dietro e riceve in corsa. I difensori devono scambiarsi l'uomo: spesso si ostacolano.",
          m: { CE: [[27.6, 7.4], [30.2, 4.8]] },
          b: "CE",
          s: 1.2
        },
        { tx: "Ora ha spazio: tira in salto oppure, se il difensore dell'ala stringe, passa all'ala.", m: { CE: [32.4, 5.8], x2: [34.4, 4] }, s: 0.8 },
        { tx: "Tiro dai sei metri, prima di toccare terra dentro l'area.", b: [40.2, 8.8], s: 0.6 }
      ]
    }
  ],
  cor: {
    p: [5, 5, 4, 3, 5, 4],
    e: "Corsa, salti, lanci e contatti senza pause lunghe: si lavora con il cuore attorno all'80% del massimo e continui picchi anaerobici.",
    m: [
      ["Lancio", "rotatori della spalla, gran pettorale, obliqui"],
      ["Stacco", "quadricipiti, glutei, polpacci"],
      ["Difesa", "adduttori, quadricipiti, spalle in tenuta"],
      ["Contatto", "tronco e collo"]
    ],
    d: [
      "Un riscaldamento di corsa, equilibrio, forza e atterraggi ha quasi dimezzato gli infortuni a ginocchio e caviglia in 1837 giocatori tra i 15 e i 17 anni.",
      "Olsen e altri, British Medical Journal, 2005",
      "10.1136/bmj.38330.632801.8F"
    ]
  },
  inf: [
    ["Ginocchio", "Finta con il piede bloccato e il ginocchio che cade in dentro.", "Atterra e cambia direzione con anche basse e ginocchia sopra i piedi."],
    ["Spalla", "Lanci a freddo, tanti e forti.", "Elastici per i rotatori, lanci progressivi, gomito alto."],
    ["Dita", "Palla presa di punta o colpita in difesa.", "Mani a W, dita morbide, palla adatta all'età."],
    ["Caviglia", "Atterraggio dopo il tiro in salto.", "Salti con arrivo fermo su due piedi, poi su uno."]
  ],
  ris: [
    ["3 min", "Corsa con passaggi a coppie."],
    ["2 min", "Equilibrio su un piede mentre prendi e lanci."],
    ["3 min", "Salti e atterraggi, cambi di direzione, discesa in ginocchio."],
    ["3 min", "Lanci al muro, prima piano e poi più forti."]
  ],
  prog: [
    {
      t: "Passa e corri",
      ob: "Presa e passaggio in movimento",
      es: ["Passaggi a coppie in corsa per tutto il campo", "Palla prigioniera con palla morbida"],
      ok: "10 passaggi in corsa senza errori."
    },
    {
      t: "Tre passi",
      ob: "Ritmo dei passi e tiro",
      es: ["Tre passi e lancio contro un bersaglio al muro", "Cerchi a terra per il ritmo"],
      ok: "Tiri senza fare il quarto passo."
    },
    {
      t: "Tiro in salto",
      ob: "Tirare sopra la difesa",
      es: ["Salta sopra un ostacolino e tira", "Tiro in salto dai 9 metri con portiere"],
      ok: "Colpisci gli angoli 4 volte su 10."
    },
    {
      t: "Tre contro tre",
      ob: "Superare e aiutare",
      es: ["Metà campo, l'attacco deve incrociare almeno una volta", "Difesa: chi viene superato è aiutato dal vicino"],
      ok: "La difesa si muove insieme."
    },
    {
      t: "Partita",
      ob: "Ruoli e contropiede",
      es: ["Ali, terzini, centrale, pivot", "Dopo una parata, contropiede immediato"],
      ok: "Sai spiegare il compito del tuo ruolo."
    }
  ],
  ese: [
    {
      n: "Dieci passaggi",
      org: "5 contro 5",
      q: "6 minuti",
      c: "Un punto ogni dieci passaggi di fila. Niente palleggio.",
      f: "Un jolly che gioca sempre con chi ha la palla.",
      d: "Non si può ripassare a chi ti ha dato la palla."
    },
    {
      n: "Porta a quattro angoli",
      org: "a coppie",
      q: "12 tiri",
      c: "Quattro cerchi appesi alla porta: 1 punto in basso, 2 in alto.",
      f: "Da 6 metri fermo.",
      d: "In salto dai 9 metri."
    },
    {
      n: "Onda",
      org: "3 contro 2",
      q: "8 minuti",
      c: "Attacco in superiorità, poi i due difensori ripartono con un compagno.",
      f: "3 contro 1.",
      d: "Massimo 8 secondi."
    },
    {
      n: "Muro vivente",
      org: "6 difensori e 6 attaccanti",
      q: "4 volte 1 minuto",
      c: "La difesa si sposta con la palla: chi attacca passa soltanto.",
      f: "4 contro 4.",
      d: "L'attacco può entrare se vede un buco."
    },
    {
      n: "Caccia al varco",
      org: "4 contro 3",
      q: "8 azioni",
      c: "L'attacco fa girare la palla da un'ala all'altra: si entra solo quando un compagno urla «varco».",
      f: "Difesa a braccia conserte.",
      d: "Massimo sei passaggi."
    },
    {
      n: "Incrocio a tre",
      org: "gruppi di 3",
      q: "10 volte",
      c: "Terzino, centrale, terzino: corsa incrociata con passaggio dietro la schiena del compagno, poi tiro.",
      f: "Senza difesa e camminando.",
      d: "Con due difensori."
    },
    {
      n: "Portieri si diventa",
      org: "gruppi di 4",
      q: "10 tiri a testa",
      c: "Tutti provano la porta con palle morbide: braccia larghe, un passo avanti, gamba che chiude.",
      f: "Tiri annunciati.",
      d: "Tiri dopo una finta."
    },
    {
      n: "Palla rubata e via",
      org: "5 contro 5",
      q: "8 minuti",
      c: "Si gioca a un canestro solo; chi recupera palla ha sette secondi per segnare nell'altra porta.",
      f: "Dieci secondi.",
      d: "Senza palleggio."
    }
  ],
  per: {
    t: "Circuito della pallamano",
    mat: "palloni, ostacolini, porticine, coni",
    tempo: "2 minuti per stazione, 2 giri",
    st: [
      ["Passaggi al muro", "Sopra la spalla."],
      ["Tre passi", "Nei cerchi e tiro."],
      ["Salto e tiro", "Sopra un ostacolino."],
      ["Scivolamenti", "Lungo i 6 metri a braccia alte."],
      ["Slalom", "In palleggio."],
      ["Palla medica", "Lancio sopra la testa."]
    ]
  },
  mod: [
    ["Correre, prendere, lanciare", "Passaggi in corsa, palla prigioniera, dieci passaggi.", "Prendi con due mani in corsa."],
    ["Tre passi", "Ritmo nei cerchi, tiro in appoggio e in salto.", "Tiri entro il terzo passo."],
    ["La difesa a fisarmonica", "Scivolamenti insieme, uscita su chi ha la palla, rientro.", "La linea resta unita."],
    ["Creare un varco", "Finta, incrocio, passaggio al pivot.", "Riconosci il due contro uno."],
    ["Contropiede", "Dalla parata al tiro in sette secondi.", "Le ali partono prima della parata."],
    ["Torneo", "Partite 5 contro 5 su campo ridotto, arbitri e segnali.", "I ruoli sono chiari a tutti."]
  ],
  casi: [
    ["Un'ala salta dentro l'area, tira in volo e atterra dentro. Gol valido?", "Sì, se la palla ha lasciato la mano prima dell'appoggio."],
    ["Il pivot ha un piede sulla linea dei 6 metri mentre riceve. Che cosa fischi?", "Invasione: palla al portiere."],
    ["L'arbitro ha il braccio alzato da quattro passaggi e la squadra ne fa un quinto. Che succede?", "Punizione per la difesa: gioco passivo."]
  ],
  qz: [
    ["Un'ala tira saltando dentro l'area. Il gol vale se", ["tocca terra nell'area prima di tirare", "lascia la palla prima di toccare terra", "stacca con tutti e due i piedi insieme", "il portiere è già uscito dalla sua area"], 1, "L'area è vietata a terra, non in volo."],
    ["In difesa 6-0 la palla va all'ala sinistra. Che cosa fa la linea?", ["Resta ferma, ognuno nel suo posto", "Corre tutta addosso all'ala sinistra", "Si divide in due linee da tre", "Scivola insieme verso la palla"], 3, "Come una fisarmonica: si stringe dove c'è la palla."],
    ["Hai fatto tre passi con la palla in mano. Puoi", ["palleggiare una volta e fare altri tre passi", "fare un quarto passo, se non tieni ferma la palla", "tenere la palla per altri dieci secondi da fermo", "passarla solo a un compagno che sta dietro di te"], 0, "Tre passi, palleggio, tre passi. Poi passaggio o tiro entro tre secondi."],
    ["L'arbitro alza un braccio durante il vostro attacco. Che cosa vuol dire?", ["Avete segnato e si riparte dal centro", "C'è un fallo a vostro favore, continuate", "Rischiate il gioco passivo: tirate presto", "Mancano dieci secondi alla fine del tempo"], 2, "Da quel momento restano al massimo quattro passaggi."],
    ["Che cosa ha quasi dimezzato gli infortuni nei giovani pallamanisti?", ["Le ginocchiere rigide portate in ogni partita", "Un riscaldamento con equilibrio, forza e atterraggi", "Giocare una partita in meno ogni due settimane", "Quindici minuti di stretching dopo la doccia"], 1, "Lo ha dimostrato uno studio norvegese su 120 società."],
    ["Perché il terzino salta prima di tirare?", ["Per prendere un punto in più", "Perché da fermo è vietato tirare", "Per non toccare la linea dei 9 metri", "Per vedere e tirare sopra la difesa"], 3, "In volo guadagna altezza e tempo per scegliere l'angolo."]
  ],
  oss: [
    "Prende con due mani e passa in corsa.",
    "Rispetta i tre passi e i tre secondi.",
    "Attacca lo spazio tra due difensori, non il difensore.",
    "In difesa si muove insieme ai compagni.",
    "Usa il contatto senza trattenere e si ferma al fischio."
  ],
  sto: [
    ["1898", "In Danimarca l'insegnante Holger Nielsen fa giocare con le mani i suoi studenti. Si racconta che nel cortile il calcio rompesse troppi vetri."],
    ["1917-1919", "In Germania il gioco viene riscritto: all'inizio è pensato per le donne, poi si aggiungono contatti e corsa."],
    ["1936", "A Berlino è sport olimpico all'aperto, undici contro undici."],
    ["1972", "A Monaco entra ai Giochi la versione al coperto, sette contro sette."],
    ["2025", "Dopo ventotto anni la nazionale maschile italiana torna ai Mondiali e supera il primo girone."]
  ],
  gen: [
    ["Nikola Karabatić", "Francese nato a Niš, tre ori olimpici e quattro mondiali. Ha chiuso la carriera ai Giochi di Parigi, davanti al suo pubblico."],
    ["Cristina Neagu", "Rumena, quattro volte miglior giocatrice del mondo: nessuna ne ha vinte di più."]
  ],
  ada: "Esiste la pallamano in carrozzina, a sei o a quattro giocatori, con porta abbassata: in Europa si giocano campionati per nazionali.",
  lega: [
    ["Storia", "Monaco 1972: Olimpiadi e terrorismo."],
    ["Fisica", "Catena cinetica del lancio: da dove arriva la velocità della palla?"],
    ["Geografia", "Perché è uno sport di massa in Danimarca, Francia e Germania e poco conosciuto in Italia?"]
  ],
  temi: ["le-capacita-condizionali", "sistema-muscolare", "i-metabolismi-energetici"],
  fonti: [
    "IHF, Rules of the Game, 1° luglio 2025",
    "FIGH, Regolamento tecnico di giuoco",
    "Póvoas e altri, Journal of Strength and Conditioning Research (2012)"
  ]
};
