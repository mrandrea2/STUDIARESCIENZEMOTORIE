/* Atletica: lanci — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).lanci = {
  id: "lanci",
  tipo: "i",
  n: "Atletica: lanci",
  col: "#2F6B2A",
  campo: "lanci",
  fr: "La forza parte dai piedi e arriva alla mano.",
  tg: ["aperto", "forza", "velocita", "precisione"],
  idea: "Lanciare lontano vuol dire dare all'attrezzo la massima velocità nel momento del rilascio. La spinta comincia dalle gambe, passa per bacino e busto e finisce nel braccio: si chiama catena cinetica. Se un anello parte in anticipo, l'energia si perde.",
  num: [
    ["4", "gli attrezzi: peso, disco, giavellotto, martello"],
    ["7,26 kg e 4 kg", "il peso per uomini e donne adulti"],
    ["2,135 m", "il diametro della pedana del peso"],
    ["34,92°", "l'ampiezza del settore (28,96° per il giavellotto)"]
  ],
  mis: [
    ["Peso", "7,26 kg uomini, 4 kg donne; under 18: 5 e 3 kg"],
    ["Disco", "2 kg e 1 kg; under 18 uomini 1,5 kg"],
    ["Giavellotto", "800 e 600 g; under 18: 700 e 500 g"],
    ["Martello", "7,26 e 4 kg, con cavo e maniglia"],
    ["Pedane", "2,135 m di diametro per peso e martello, 2,50 m per il disco"],
    ["Rincorsa del giavellotto", "da 30 a 36,5 m"],
    ["Fermapiede", "arco di legno alto circa 10 cm davanti alla pedana del peso"],
    ["Gabbia", "protegge chi sta intorno nel disco e nel martello"]
  ],
  reg: [
    ["Settore", "L'attrezzo deve cadere tutto dentro le linee del settore."],
    ["Uscita", "Si esce dalla pedana solo dopo che l'attrezzo è caduto, e dalla metà posteriore."],
    ["Fermapiede", "Nel peso puoi toccare il lato interno del fermapiede, mai la parte superiore."],
    ["Peso", "Si spinge con una mano sola, dalla spalla. La mano non scende e non va dietro la linea delle spalle."],
    ["Giavellotto", "Si impugna sulla corda, si lancia sopra la spalla e deve toccare terra prima con la punta."],
    ["Prove", "Tre lanci per tutti, poi di solito altri tre per i primi otto."]
  ],
  arb: [
    { n: "Lancio valido", d: "Bandiera bianca: si misura.", b: { g: [-84, -90], h: "f", k: "#fff" } },
    { n: "Nullo", d: "Bandiera rossa: attrezzo fuori settore o piede fuori pedana.", b: { g: [-84, -90], h: "f", k: "#D7263D" } }
  ],
  scu: "Palle mediche da 1 a 3 chili, vortex, palline da tennis e un cerchio disegnato con il gesso bastano per imparare tutto. Il disco si prova con un cerchio di gomma, il martello con una palla dentro una rete.",
  sic: "Si lancia e si raccoglie solo al comando dell'insegnante, tutti insieme. Nessuno nel settore. Gli attrezzi si riportano a mano camminando, il giavellotto in verticale.",
  glo: [
    ["Catena cinetica", "Il passaggio di energia da un segmento del corpo al successivo, dai piedi alla mano."],
    ["Posizione di forza", "La posizione da cui parte la spinta finale: peso dietro, busto ruotato."],
    ["Traslocazione", "Lo spostamento in pedana che dà velocità prima del finale."],
    ["Finale", "L'ultima parte del lancio, in cui l'attrezzo riceve quasi tutta la velocità."],
    ["Settore", "La zona dentro cui l'attrezzo deve cadere."],
    ["Gittata", "La distanza orizzontale percorsa da un oggetto lanciato."],
    ["Portanza", "La spinta verso l'alto che l'aria dà a disco e giavellotto."],
    ["Recupero", "Il cambio di piedi dopo il lancio per non uscire dalla pedana."]
  ],
  gst: [
    {
      n: "Getto del peso, da fermo",
      w: 330,
      br: 6,
      sf: "<path d=\"M196 160v-9\" stroke-width=\"7\"/>",
      k: [
        {
          n: "Posizione di forza",
          t: -122,
          c: -110,
          L: [72, 118, 0],
          R: [63, 67, 0],
          A: [62, -118],
          B: [168, 150],
          pin: ["f2", 182],
          b: "m",
          bo: [3, -6],
          tx: "Peso sulla gamba dietro piegata, busto ruotato indietro. L'attrezzo sta contro il collo.",
          m: "quadricipite e gluteo della gamba dietro"
        },
        {
          n: "Gira il piede",
          s: 0.35,
          t: -106,
          L: [124, 80, 25],
          R: [75, 77, 0],
          A: [48, -120],
          B: [20, -10],
          pin: ["f2", 182],
          b: "m",
          bo: [3, -6],
          tx: "Prima ruotano piede e ginocchio, poi il bacino. Le spalle aspettano.",
          m: "glutei e obliqui"
        },
        {
          n: "Spingi",
          s: 0.2,
          t: -88,
          L: [131, 99, 50],
          R: [82, 83, 0],
          A: [8, -96],
          B: [70, 140],
          pin: ["f2", 182],
          b: "m",
          bo: [3, -6],
          tx: "La gamba davanti si blocca, il petto arriva in avanti. Il gomito resta dietro la palla.",
          m: "quadricipiti, addominali, pettorale"
        },
        {
          n: "Distendi",
          s: 0.16,
          t: -76,
          c: -60,
          L: [122, 128, 62],
          R: [80, 84, 0],
          A: [-42, -42],
          B: [120, 170],
          pin: ["f2", 182],
          b: "m",
          bo: [6, -6],
          tx: "Il braccio si allunga in alto e avanti. Le dita danno l'ultima spinta.",
          m: "tricipite, deltoide, flessori delle dita"
        },
        {
          n: "Recupera",
          s: 0.45,
          t: -58,
          L: [58, 104, 0],
          R: [128, 160, 70],
          A: [20, 40],
          B: [150, 170],
          x: 160,
          b: [326, 128],
          ba: 12,
          tx: "Cambia piede e abbassa il corpo: così non esci dalla pedana.",
          m: "quadricipite, che frena"
        }
      ]
    },
    {
      n: "Lancio del giavellotto",
      w: 390,
      top: -6,
      tl: "giavellotto",
      k: [
        {
          n: "Rincorsa",
          t: -92,
          L: [108, 172, 95],
          R: [66, 98, 0],
          A: [182, 178],
          B: [30, 10],
          ra: -8,
          x: 74,
          tx: "Il braccio che lancia è già disteso indietro, la mano all'altezza della spalla. La punta è vicino al viso.",
          m: "deltoide posteriore e dorsali"
        },
        {
          n: "Passo incrociato",
          s: 0.3,
          t: -108,
          L: [48, 92, -5],
          R: [112, 132, 55],
          A: [176, 172],
          B: [10, 0],
          ra: -20,
          x: 134,
          tx: "La gamba dello stesso lato del braccio passa davanti. Il corpo si inclina all'indietro: le gambe superano il busto.",
          m: "glutei e addominali"
        },
        {
          n: "Puntello",
          s: 0.24,
          t: -102,
          L: [104, 142, 45],
          R: [64, 65, -12],
          A: [168, 166],
          B: [40, 80],
          ra: -30,
          pin: ["f2", 232],
          tx: "La gamba davanti arriva dritta e non cede. È il freno che trasforma la corsa in lancio.",
          m: "quadricipite della gamba davanti"
        },
        {
          n: "Frustata",
          s: 0.13,
          t: -82,
          L: [114, 142, 68],
          R: [66, 68, 0],
          A: [-68, 196],
          B: [100, 150],
          ra: -34,
          pin: ["f2", 232],
          tx: "Il petto va avanti, il gomito passa alto accanto alla testa. La mano resta per ultima.",
          m: "pettorale, addominali, rotatori della spalla"
        },
        {
          n: "Rilascio",
          s: 0.09,
          t: -64,
          L: [130, 172, 85],
          R: [82, 86, 5],
          A: [-38, -30],
          B: [130, 180],
          ra: -35,
          pin: ["f2", 232],
          tx: "La mano segue la linea dell'attrezzo e lo lascia con un angolo di circa 35 gradi.",
          m: "tricipite e flessori del polso"
        },
        { s: 0.35, t: -52, L: [52, 96, 0], R: [126, 166, 80], A: [40, 60], B: [150, 170], ra: -30, ap: [430, 172], x: 252 }
      ]
    }
  ],
  fond: [
    ["Impugnatura del peso", "Appoggia l'attrezzo sulla base delle dita, contro il collo, con il gomito alto.", "Tenerlo nel palmo."],
    ["Posizione di forza", "Peso sulla gamba dietro piegata, busto ruotato, sguardo indietro.", "Stare già frontali: non resta strada per spingere."],
    ["Finale", "Prima gira il piede dietro, poi il bacino, il petto, il braccio.", "Tirare solo di braccio."],
    ["Giavellotto: ritmo dei passi", "Rincorsa, braccio disteso indietro, passo incrociato, lancio dopo il puntello della gamba davanti.", "Piegare la gamba che fa da puntello."]
  ],
  ruo: {
    t: "Le specialità",
    v: [
      ["Peso", "Si spinge, non si lancia. Due tecniche: scivolata all'indietro o rotazione."],
      ["Disco", "Un giro e mezzo in pedana, con il braccio che resta indietro il più possibile."],
      ["Giavellotto", "L'unico con una vera rincorsa: conta la velocità del braccio."],
      ["Martello", "Tre o quattro giri: la palla descrive un cerchio sempre più veloce attorno all'atleta."],
      ["Vortex", "Attrezzo didattico con la coda: insegna il lancio sopra la spalla senza rischi."]
    ]
  },
  tat: {
    t: "Strategia e fisica del lancio",
    v: [
      ["La velocità conta più dell'angolo", "La gittata dipende dal quadrato della velocità di uscita: se aumenti la velocità del 10%, la distanza cresce di circa il 20%."],
      ["Più strada per spingere", "Scivolata, rotazione e rincorsa servono a questo: allungare il percorso su cui applichi forza all'attrezzo."],
      ["Blocca la gamba davanti", "Quando il piede davanti si ferma e resta rigido, il corpo smette di avanzare e l'energia passa al braccio."],
      ["Il vento contro può aiutare", "Un disco è come un'ala: con un leggero vento contrario riceve più portanza e va più lontano."],
      ["Prima una misura, poi il rischio", "Il primo lancio serve a entrare in classifica. Il tentativo migliore arriva spesso dopo."]
    ]
  },
  cor: {
    p: [5, 5, 1, 3, 4, 1],
    e: "Un lancio dura uno o due secondi: è pura potenza. L'allenamento alterna forza massima, lanci con attrezzi più leggeri e più pesanti e tanta tecnica.",
    m: [
      ["Spinta delle gambe", "quadricipite, grande gluteo, polpaccio"],
      ["Rotazione", "obliqui dell'addome e muscoli profondi della schiena"],
      ["Braccio che spinge", "gran pettorale, deltoide, tricipite"],
      ["Braccio che frusta", "gran dorsale e rotatori interni della spalla nel giavellotto"]
    ],
    d: [
      "I migliori lanciatori di giavellotto lasciano l'attrezzo a circa 30 metri al secondo: oltre 100 km/h.",
      "Analisi biomeccaniche dei campionati mondiali di atletica"
    ]
  },
  inf: [
    ["Gomito e spalla", "Il lancio sopra la testa mette in tensione l'interno del gomito e la cuffia dei rotatori.", "Elastici per i rotatori, gomito alto, numero di lanci massimi limitato."],
    ["Schiena", "Torsioni veloci con il busto che lavora da solo.", "Prima il bacino, poi le spalle. Plank laterale e rotazioni controllate."],
    ["Dita e polso", "Nel peso l'attrezzo può scivolare sul palmo.", "Peso sulla base delle dita, mani asciutte, attrezzi leggeri all'inizio."]
  ],
  ris: [
    ["3 min", "Corsa leggera, passi laterali e incrociati."],
    ["3 min", "Cerchi delle braccia, torsioni del busto con bastone sulle spalle."],
    ["3 min", "Lanci facili con palla medica: dal petto, dal basso, laterale."],
    ["3 min", "Elastico: dieci rotazioni esterne per spalla, poi tre lanci sotto sforzo."]
  ],
  prog: [
    {
      t: "Lancia in tanti modi",
      ob: "Usare tutto il corpo",
      es: ["Palla medica in avanti dal basso, all'indietro sopra la testa, dal petto", "Conta quali muscoli senti in ogni lancio"],
      ok: "La palla parte dopo che le gambe si sono distese."
    },
    {
      t: "Senti la rotazione",
      ob: "Coordinare bacino e busto",
      es: ["Lancio laterale della palla medica contro il muro", "In coppia: uno tiene un elastico alla vita, l'altro ruota"],
      ok: "Il bacino gira prima delle spalle."
    },
    {
      t: "Peso da fermo",
      ob: "Spingere senza lanciare",
      es: ["Spinta frontale con palla da 2-3 kg", "Spinta dalla posizione di forza"],
      ok: "Il gomito resta dietro l'attrezzo."
    },
    {
      t: "Vortex e giavellotto",
      ob: "Lancio sopra la spalla",
      es: ["Lancio di palline o vortex contro un bersaglio alto", "Tre passi e lancio"],
      ok: "L'attrezzo vola senza oscillare."
    },
    {
      t: "Aggiungi la traslocazione",
      ob: "Arrivare veloci alla posizione di forza",
      es: ["Peso: passo accostato laterale, poi spinta", "Giavellotto: cinque passi con incrocio"],
      ok: "Tra l'arrivo del piede davanti e il lancio non c'è pausa."
    }
  ],
  ese: [
    {
      n: "Bersaglio alto",
      org: "a coppie",
      q: "10 lanci",
      c: "Lancia la palla medica sopra una corda tesa a 3 metri: ti obbliga a dare l'angolo giusto.",
      f: "Corda a 2,5 metri.",
      d: "Allontanati di un metro a ogni successo."
    },
    {
      n: "Dorsale",
      org: "a gruppi",
      q: "5 lanci misurati",
      c: "Di spalle, squat e lancio della palla medica all'indietro sopra la testa.",
      f: "Palla da 2 kg.",
      d: "Confronta il risultato con il salto in lungo da fermo."
    },
    {
      n: "Da fermo o con rincorsa",
      org: "a coppie",
      q: "3 + 3 lanci",
      c: "Misura la differenza: dice quanto sai usare la rincorsa.",
      f: "Tre passi.",
      d: "Cinque passi."
    },
    {
      n: "Lancio cieco",
      org: "a coppie",
      q: "6 lanci",
      c: "Prima di voltarti stima la misura, poi controlla.",
      f: "Stima in fasce: vicino, medio, lontano.",
      d: "Scarto massimo di mezzo metro."
    },
    {
      n: "Quattro angoli",
      org: "a coppie",
      q: "12 lanci",
      c: "Vortex o pallina con angoli diversi: basso, medio, alto, altissimo. Misurate e disegnate il grafico.",
      f: "Due angoli.",
      d: "Trova l'angolo migliore con vento a favore e contrario."
    },
    {
      n: "Cannone da seduto",
      org: "a gruppi di 4",
      q: "3 posizioni, 3 lanci",
      c: "Lancia la palla medica dal petto da seduto, in ginocchio e in piedi. La differenza ti dice quanto spingono le gambe.",
      f: "Palla da 1 kg.",
      d: "Aggiungi un passo."
    },
    {
      n: "Bersagli da golf",
      org: "a squadre",
      q: "9 buche",
      c: "Nove cerchi a distanze diverse: arriva dentro con meno lanci possibile.",
      f: "Cerchi grandi.",
      d: "Alterna braccio destro e sinistro."
    },
    {
      n: "Giudice di pedana",
      org: "a gruppi di 5",
      q: "a rotazione",
      c: "Due giudici con le bandierine controllano pedana e settore, uno misura, uno scrive, uno spinge il peso.",
      f: "Solo il settore.",
      d: "Ogni decisione si motiva citando la regola."
    }
  ],
  per: {
    t: "Circuito del lanciatore",
    mat: "palle mediche, elastici, vortex, panca",
    tempo: "30 secondi di lavoro, 45 di recupero, 3 giri",
    st: [
      ["Lancio dal petto", "Contro il muro."],
      ["Rotazioni", "Lancio laterale, destra e sinistra."],
      ["Squat jump", "Salti con atterraggio morbido."],
      ["Piegamenti", "Mani a terra o sulla panca."],
      ["Vortex", "Lancio di precisione in un cerchio."],
      ["Plank laterale", "15 secondi per lato."]
    ]
  },
  mod: [
    ["Da dove parte la forza?", "Lanci da seduti, in ginocchio, in piedi, con passo. Confronto delle misure.", "Sai spiegare che cosa aggiungono le gambe."],
    ["Spingere", "Peso da fermo con palla medica, posizione di forza.", "Il gomito resta dietro l'attrezzo."],
    ["Ruotare", "Lanci laterali, prime rotazioni con un cerchio di gomma.", "Il bacino arriva prima delle spalle."],
    ["Lanciare sopra la spalla", "Vortex: da fermo, tre passi, cinque passi.", "L'attrezzo vola senza oscillare."],
    ["Aggiungere velocità", "Traslocazione nel peso, passo incrociato nel giavellotto.", "Non ti fermi prima del finale."],
    ["Triathlon dei lanci", "Tre attrezzi, tre prove ciascuno, giuria a rotazione, classifica a punti.", "La sicurezza è rispettata senza richiami."]
  ],
  casi: [
    ["Il peso cade sulla linea del settore. È valido?", "No: la linea non fa parte del settore."],
    ["Dopo un bel lancio l'atleta esce esultando dalla parte davanti della pedana. Che cosa fai?", "Bandierina rossa: lancio nullo."],
    ["Il giavellotto cade di piatto. Vale?", "No. Vale solo se la punta metallica tocca terra per prima."]
  ],
  qz: [
    ["Se raddoppi la velocità di uscita di una palla, la sua gittata diventa circa", ["il doppio", "quattro volte tanto", "uguale, conta solo l'angolo", "la metà, per l'attrito"], 1, "Senza contare l'aria, la gittata cresce con il quadrato della velocità."],
    ["In quale ordine lavorano le parti del corpo in un buon lancio?", ["Mano, braccio, busto, gambe", "Busto, braccio, gambe, mano", "Tutte insieme nello stesso istante", "Gambe, bacino, busto, braccio"], 3, "È la catena cinetica: ogni anello parte quando il precedente è al massimo."],
    ["Perché l'angolo migliore nel peso è sotto i 45 gradi?", ["Perché si lancia da un'altezza sopra il suolo", "Perché l'attrezzo è troppo pesante per salire", "Perché il regolamento vieta angoli maggiori", "Perché l'aria frena solo i lanci alti"], 0, "I 45 gradi valgono se partenza e arrivo sono alla stessa altezza. Dalla spalla conviene un angolo più basso."],
    ["A che cosa serve bloccare la gamba davanti?", ["A riposare prima del lancio successivo", "A evitare il nullo per invasione laterale", "A trasferire l'energia al busto e al braccio", "A far ruotare l'attrezzo su se stesso"], 2, "Il corpo si ferma di colpo e la velocità passa ai segmenti più alti."],
    ["Il peso si tiene", ["al centro del palmo, con il braccio disteso", "sulla base delle dita, contro il collo", "con la punta delle dita, lontano dal corpo", "con due mani, davanti al petto"], 1, "Così il polso resta fermo e le dita danno l'ultima spinta."],
    ["Nel 1986 il baricentro del giavellotto fu spostato in avanti. Perché?", ["Per renderlo più facile ai principianti", "Per renderlo più economico da costruire", "Per aumentare i primati del mondo", "Per farlo cadere prima e di punta"], 3, "I lanci superavano i cento metri e rischiavano di uscire dal campo."]
  ],
  oss: [
    "Lancia o raccoglie solo dopo il comando.",
    "Fa partire il movimento dalle gambe.",
    "Tiene il gomito alto e dietro l'attrezzo.",
    "Blocca la gamba davanti nel finale.",
    "Resta in equilibrio dentro la pedana dopo il lancio."
  ],
  sto: [
    ["V secolo a.C.", "Mirone scolpisce il Discobolo: l'attimo prima del lancio, perfetto e impossibile da tenere."],
    ["1896", "Il disco entra alle Olimpiadi di Atene in omaggio ai Giochi antichi."],
    ["1984", "Uwe Hohn lancia il giavellotto a 104,80 metri. Due anni dopo il baricentro dell'attrezzo viene spostato in avanti: volava troppo per gli stadi."]
  ],
  gen: [
    ["Al Oerter", "Discobolo statunitense: quattro ori olimpici di fila, dal 1956 al 1968, ogni volta partendo da non favorito."],
    ["Assunta Legnante", "Pesista napoletana, campionessa europea al coperto. Perde la vista, ricomincia e vince l'oro alle Paralimpiadi di Londra e di Rio."],
    ["Leonardo Fabbri", "Fiorentino, argento mondiale nel peso nel 2023. L'anno dopo porta il primato italiano a 22,98 metri."]
  ],
  ada: "Molti atleti lanciano da seduti, su una sedia ancorata al suolo: tutta la forza viene da busto e braccia. Chi non riesce a stringere bene la mano gareggia con la clava, un attrezzo di legno che esiste solo nello sport paralimpico.",
  rec: {
    t: "Primati del mondo di lancio",
    a: "aggiornati a dicembre 2026",
    r: [
      ["Peso", "23,56 m Crouser", "22,63 m Lisovskaja"],
      ["Disco", "75,56 m Alekna", "76,80 m Reinsch"],
      ["Martello", "86,74 m Sedych", "82,98 m Włodarczyk"],
      ["Giavellotto", "98,48 m Železný", "72,28 m Špotáková"]
    ],
    n: "Attenzione al confronto: gli attrezzi hanno pesi diversi. I primati femminili di peso e disco sono degli anni Ottanta: in quel periodo nella Germania Est il doping era organizzato dallo Stato."
  },
  lega: [
    ["Arte", "Il Discobolo e il canone greco: movimento e equilibrio in una statua."],
    ["Fisica", "Angolo di lancio: 45 gradi valgono solo se parti da terra. Dalla spalla conviene meno, circa 35-40."],
    ["Tecnologia", "Il caso del giavellotto: quando il regolamento cambia l'attrezzo per proteggere le persone."]
  ],
  temi: ["le-capacita-condizionali", "le-articolazioni", "teoria-dellallenamento"],
  fonti: [
    "World Athletics, Technical Rules",
    "FIDAL, Regolamento tecnico internazionale",
    "Comitato olimpico internazionale, elenco dei primati di atletica (dicembre 2026)"
  ]
};
