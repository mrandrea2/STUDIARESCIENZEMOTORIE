/* Badminton — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).badminton = {
  id: "badminton",
  tipo: "i",
  n: "Badminton",
  col: "#0A7358",
  campo: "badminton",
  fr: "Il volano non deve mai toccare terra.",
  tg: ["chiuso", "velocita", "resistenza", "precisione", "pocospazio"],
  idea: "Il volano parte velocissimo e frena di colpo: può viaggiare piano appena sopra la rete o arrivare a fondo campo. Il gioco è tutto lì: far correre l'altro avanti e indietro, e tornare al centro dopo ogni colpo.",
  num: [
    ["15 punti", "per game, dal 4 gennaio 2027 (prima erano 21)"],
    ["1,55 m", "l'altezza della rete ai pali"],
    ["16", "le penne di un volano da gara"],
    ["oltre 500 km/h", "la velocità dello smash più forte misurato"]
  ],
  mis: [
    ["Campo", "13,40 × 5,18 m nel singolare, 6,10 m di larghezza nel doppio"],
    ["Rete", "1,55 m ai pali, 1,524 m al centro"],
    ["Linea del servizio corto", "a 1,98 m dalla rete"],
    ["Volano", "16 penne, da 4,74 a 5,50 g"],
    ["Racchetta", "lunga al massimo 68 cm, pesa circa 85 g"],
    ["Volano di plastica", "più lento e resistente: ideale a scuola"],
    ["Pausa", "un minuto a metà game, due minuti tra un game e l'altro"]
  ],
  nov: "Dal 4 gennaio 2027 cambia il punteggio: due game su tre a 15 punti invece che a 21. Sul 14 pari servono due punti di vantaggio, con un massimo di 21. La pausa di un minuto arriva a 8 punti.",
  reg: [
    ["Punto a ogni scambio", "Segna chi vince lo scambio, anche se non ha servito."],
    ["Servizio", "Dal basso, in diagonale. Il volano deve essere sotto 1,15 metri da terra quando lo colpisci."],
    ["Lato del servizio", "Con punteggio pari servi da destra, con punteggio dispari da sinistra."],
    ["Campo", "Nel singolo il campo è lungo e stretto, nel doppio si usano anche i corridoi laterali."],
    ["Falli", "Toccare la rete, colpire due volte, prendere il volano prima che superi la rete."],
    ["Riga", "Il volano che cade sulla riga è buono."]
  ],
  arb: [
    { n: "Fuori", d: "Il giudice di linea apre tutte e due le braccia.", a: { g: [180, 180], h: "d" }, b: { g: [0, 0], h: "d" } },
    { n: "Dentro", d: "Una mano indica la linea.", a: { g: [112, 112], h: "d" } },
    {
      n: "Non ho visto",
      d: "Mani davanti agli occhi: decide l'arbitro.",
      a: { m: [53, 20], h: "d", r: -30 },
      b: { m: [67, 20], v: -1, h: "d", r: -150 }
    }
  ],
  scu: "Si gioca in poco spazio: in una palestra normale entrano quattro o cinque campi. Senza rete basta una corda a un metro e mezzo. I volani di plastica resistono e danno più tempo a chi inizia.",
  sic: "Le racchette sono leggere e lunghe: in doppio chiama il colpo per non colpire il compagno. Scarpe da palestra con suola pulita, per gli affondi e gli arresti.",
  glo: [
    ["Clear", "Colpo alto da fondo campo a fondo campo."],
    ["Drop", "Colpo da fondo che cade appena oltre la rete."],
    ["Smash", "Schiacciata dall'alto verso il basso."],
    ["Net shot", "Tocco leggero vicino alla rete."],
    ["Drive", "Colpo teso, parallelo al suolo."],
    ["Lob", "Colpo dal basso vicino alla rete che manda l'altro a fondo campo."],
    ["Passo di base", "Piccolo saltello per partire più in fretta: in inglese split step."],
    ["Volano", "Il proiettile con le piume: vola sempre con la testa in avanti."]
  ],
  gst: [
    {
      n: "Clear",
      w: 330,
      top: -46,
      tl: "volano",
      br: 4,
      sf: "<path d=\"M318 52V160\" stroke-width=\"3\"/>",
      k: [
        {
          n: "Pronti",
          t: -78,
          L: [66, 110, 0],
          R: [74, 112, 0],
          A: [40, -50],
          B: [55, -20],
          ra: -48,
          x: 120,
          b: [330, 200],
          tx: "Racchetta alta davanti al corpo, piccolo saltello quando l'altro colpisce.",
          m: "polpacci"
        },
        {
          n: "Girati",
          s: 0.45,
          t: -100,
          L: [92, 114, 0],
          R: [64, 90, 0],
          A: [190, 262],
          B: [-52, -60],
          ra: 236,
          x: 104,
          b: [196, 212],
          tx: "Di fianco alla rete, gomito alto dietro, l'altra mano segue il volano.",
          m: "obliqui e dorsali"
        },
        { s: 0.14, t: -92, L: [125, 95, 35], R: [80, 89, 0], A: [258, 206], B: [0, 20], ra: 150, x: 112, b: [152, 190] },
        {
          n: "Impatto",
          s: 0.1,
          t: -82,
          L: [112, 124, 50],
          R: [74, 86, 0],
          A: [282, 280],
          B: [90, 90],
          ra: 280,
          x: 120,
          b: [146, 184],
          tx: "Il gomito guida, l'avambraccio ruota, la racchetta arriva per ultima. Colpisci sopra la testa.",
          m: "rotatori della spalla e pronatori dell'avambraccio"
        },
        {
          n: "Finale",
          s: 0.26,
          t: -66,
          L: [58, 104, 0],
          R: [112, 150, 60],
          A: [402, 440],
          B: [140, 130],
          ra: 470,
          x: 140,
          b: [340, 214],
          ba: 20,
          tx: "La gamba dietro passa avanti: sei già in movimento verso il centro.",
          m: "quadricipiti"
        }
      ]
    },
    {
      n: "Affondo a rete",
      w: 320,
      tl: "volano",
      br: 4,
      sf: "<path d=\"M271 52V160\" stroke-width=\"3\"/>",
      k: [
        {
          n: "Partenza",
          t: -76,
          L: [64, 112, 0],
          R: [74, 112, 0],
          A: [42, -40],
          B: [60, -10],
          ra: -40,
          x: 78,
          b: [306, 126],
          tx: "Parti dal centro con il piede più vicino alla direzione.",
          m: "polpacci e glutei"
        },
        { s: 0.3, t: -72, L: [28, 74, -15], R: [118, 134, 60], A: [22, -20], B: [140, 130], ra: -20, x: 118, b: [272, 118] },
        {
          n: "Affondo",
          s: 0.26,
          t: -62,
          c: -50,
          L: [18, 92, 0],
          R: [146, 150, 40],
          A: [-6, -10],
          B: [172, 178],
          ra: -6,
          pin: ["f", 194],
          b: [246, 98],
          tx: "Tallone, poi tutta la pianta. Ginocchio sopra il piede, braccio dietro per equilibrio.",
          m: "quadricipite e gluteo, che frenano"
        },
        {
          n: "Tocco",
          s: 0.16,
          t: -62,
          c: -50,
          L: [18, 92, 0],
          R: [146, 150, 40],
          A: [-14, -16],
          B: [172, 178],
          ra: -14,
          pin: ["f", 194],
          b: [262, 112],
          ba: 3,
          tx: "Quasi non colpisci: accompagni. Il volano deve passare appena sopra il nastro.",
          m: "dita e avambraccio"
        },
        {
          n: "Rientro",
          s: 0.4,
          t: -80,
          L: [70, 112, 0],
          R: [80, 112, 0],
          A: [42, -40],
          B: [60, -10],
          ra: -40,
          x: 112,
          b: [290, 40],
          tx: "Spingi con il piede davanti e torna al centro, con la racchetta alta.",
          m: "quadricipite, che respinge"
        }
      ]
    }
  ],
  fond: [
    ["Impugnatura", "Come se stringessi la mano alla racchetta, dita morbide.", "Tenerla come una padella."],
    ["Clear", "Da fondo campo a fondo campo, alto. Il gomito sale e l'avambraccio ruota.", "Colpire con il braccio piegato."],
    ["Drop", "Stesso gesto del clear, ma rallenti alla fine: il volano cade appena oltre la rete.", "Far capire prima che sarà corto."],
    ["Net shot", "Affondo verso la rete, tocco leggero.", "Arrivare tardi, con il volano già basso."],
    ["Passo di base", "Piccolo saltello quando l'altro colpisce, poi parti.", "Restare a guardare il proprio colpo."]
  ],
  ruo: {
    t: "Le cinque gare",
    v: [
      ["Singolare maschile e femminile", "Campo lungo e stretto: corsa, pazienza, precisione."],
      ["Doppio maschile e femminile", "Campo largo, servizio corto, scambi velocissimi."],
      ["Doppio misto", "Una ragazza e un ragazzo: di solito uno copre la rete e l'altro il fondo, ma i ruoli cambiano durante lo scambio."]
    ]
  },
  tat: {
    t: "Tattica",
    v: [
      ["Allontana l'altro dal centro", "Alterna fondo e rete: chi corre avanti e indietro arriva tardi al terzo cambio."],
      ["Nascondi il colpo", "Clear, drop e smash partono dallo stesso gesto: la differenza si vede solo all'ultimo."],
      ["In doppio, due disposizioni", "In attacco uno davanti e uno dietro. In difesa affiancati, ognuno copre metà campo."],
      ["Alza solo se devi", "Un volano alto regala lo smash. Cerca colpi che superino la rete di poco e scendano."],
      ["Servizio corto in doppio", "Con il campo largo e corto per il servizio, il tocco basso vicino alla linea è il più usato."]
    ]
  },
  sch: [
    {
      n: "Lungo e corto",
      c: "badminton",
      g: { A: [3.4, 3.05], x: [10, 3.05] },
      b: "A",
      st: [
        { tx: "Clear in fondo, nell'angolo: l'avversario deve arretrare fino all'ultima riga.", m: { x: [12.6, 1.3] }, b: [12.8, 1], s: 1.2 },
        { tx: "Risponde e torna verso il centro. Ma ha appena finito una corsa.", m: { x: [11, 2.4] }, b: "A", s: 1.2 },
        { tx: "Drop corto nell'angolo opposto: è il percorso più lungo del campo.", m: { x: [8.6, 4.8] }, b: [7.5, 5.2], s: 1.1 }
      ]
    },
    {
      n: "Doppio: due disposizioni",
      c: "badminton",
      g: { A: [1.8, 4], B: [5.2, 3], x1: [10.4, 1.6], x2: [10.4, 4.5] },
      b: "A",
      st: [
        { tx: "In attacco uno dietro e uno davanti: chi è dietro schiaccia, chi è davanti intercetta le risposte deboli.", b: "x2", s: 0.7 },
        { tx: "Gli avversari alzano un volano difficile e voi siete costretti a rimandarlo alto: da adesso si difende.", b: "A", s: 1.2 },
        {
          tx: "Subito affiancati: ognuno copre metà campo. Loro si mettono in colonna per attaccare.",
          m: { A: [2.8, 4.6], B: [2.8, 1.5], x1: [8.8, 3], x2: [11.8, 3.4] },
          b: "x2",
          s: 1.4
        },
        { tx: "Se riuscite a rispondere basso e corto, si torna uno avanti e uno dietro.", m: { B: [5.2, 2.6], A: [2, 3.4] }, b: [7.6, 2], s: 1.2 }
      ]
    }
  ],
  cor: {
    p: [3, 5, 4, 4, 5, 4],
    e: "Lo scambio medio dura sette secondi, la pausa quindici. Eppure il cuore resta sopra il 90% del massimo: circa due terzi dell'energia arrivano dal sistema aerobico, che ricarica tra uno scatto e l'altro.",
    m: [
      ["Affondo", "quadricipite e glutei, che frenano e respingono"],
      ["Salto", "polpaccio e tendine d'Achille"],
      ["Colpo sopra la testa", "rotatori della spalla e pronatori dell'avambraccio"],
      ["Cambio di direzione", "adduttori e abduttori dell'anca"]
    ],
    d: [
      "Nel badminton agonistico si gioca davvero solo il 31% del tempo, ma la frequenza cardiaca media supera il 90% del massimo.",
      "Phomsoupha e Laffaye, Sports Medicine, 2015",
      "10.1007/s40279-014-0287-2"
    ]
  },
  inf: [
    ["Caviglia", "Affondi laterali e arresti improvvisi.", "Scarpe da palestra basse e stabili, equilibrio su un piede, passi piccoli prima dell'affondo."],
    ["Tendine d'Achille", "Partenze e balzi continui.", "Sollevamenti sul polpaccio lenti, su un gradino, due volte a settimana."],
    ["Occhi", "In doppio il volano può arrivare in faccia da due metri.", "Tieni la racchetta alta davanti al viso quando sei a rete. Non girarti a guardare il compagno."]
  ],
  ris: [
    ["2 min", "Corda o saltelli."],
    ["2 min", "Affondi in sei direzioni, senza racchetta."],
    ["3 min", "Mobilità di spalle e polsi, poi movimenti a vuoto del clear."],
    ["3 min", "Scambio a rete e scambio lungo, aumentando il ritmo."]
  ],
  prog: [
    {
      t: "Conosci il volano",
      ob: "Controllare il contatto",
      es: ["Palleggi verso l'alto, alternando i due lati", "Raccogli il volano da terra solo con la racchetta"],
      ok: "Fai 30 palleggi di fila."
    },
    {
      t: "Scambia",
      ob: "Cooperare a coppie",
      es: ["Scambio alto a 5 metri di distanza", "Un colpo forte e uno piano, a turno"],
      ok: "Scambio di 20 colpi."
    },
    {
      t: "Servi",
      ob: "Servizio corto e lungo",
      es: ["Servizio dentro un cerchio", "Il compagno dice «corto» o «lungo» mentre servi"],
      ok: "7 servizi buoni su 10."
    },
    {
      t: "Avanti e indietro",
      ob: "Usare la lunghezza del campo",
      es: ["Clear, drop, clear in sequenza", "Spostamenti a sei punti, senza volano"],
      ok: "Dopo ogni colpo torni al centro."
    },
    {
      t: "Gioca e pensa",
      ob: "Costruire il punto",
      es: ["Punto valido solo se il volano cade in una zona scelta prima", "Doppio: uno avanti e uno dietro in attacco, affiancati in difesa"],
      ok: "Sai spiegare perché hai vinto l'ultimo punto."
    }
  ],
  ese: [
    {
      n: "Sei angoli",
      org: "a coppie",
      q: "4 volte 30 secondi",
      c: "Il compagno indica uno dei sei punti del campo: lo tocchi e torni al centro.",
      f: "Quattro angoli.",
      d: "Con cambio di direzione improvviso."
    },
    {
      n: "Solo metà campo",
      org: "a coppie",
      q: "partite a 11",
      c: "Si gioca il singolo su metà campo in larghezza: serve precisione in lunghezza.",
      f: "Rete più bassa.",
      d: "Vietato lo smash."
    },
    {
      n: "Due contro uno",
      org: "gruppi di 3",
      q: "2 minuti a testa",
      c: "Il singolo difende contro due avversari: conta quanti scambi tiene.",
      f: "I due non possono schiacciare.",
      d: "Il singolo può solo tirare lungo."
    },
    {
      n: "Volano a tempo",
      org: "gruppi di 4",
      q: "5 minuti",
      c: "Doppio cooperativo: chi colpisce esce ed entra il compagno.",
      f: "Un colpo libero in più.",
      d: "Alternare dritto e rovescio."
    },
    {
      n: "Solo rete",
      org: "a coppie",
      q: "partite a 7",
      c: "Si gioca tra la rete e la linea del servizio corto. Il volano deve scendere appena passato.",
      f: "Senza punti, contando gli scambi.",
      d: "Solo di rovescio."
    },
    {
      n: "Il numero segreto",
      org: "gruppi di 3",
      q: "10 scambi a testa",
      c: "Uno indica con le dita un numero dietro chi colpisce: chi è di fronte lo legge ad alta voce mentre gioca. Allena lo sguardo largo.",
      f: "Colpi lenti.",
      d: "Numero diverso a ogni colpo."
    },
    {
      n: "Attacco e difesa a rotazione",
      org: "gruppi di 4",
      q: "4 volte 90 secondi",
      c: "Una coppia solo alza, l'altra solo schiaccia o fa drop. Poi si cambia.",
      f: "Niente smash.",
      d: "Chi difende può contrattaccare."
    },
    {
      n: "Torre di volani",
      org: "a squadre",
      q: "5 minuti",
      c: "Servizi verso tre cerchi: ogni volano dentro si impila in fondo al campo. Vince la torre più alta.",
      f: "Cerchi grandi.",
      d: "Solo servizio corto di rovescio."
    }
  ],
  per: {
    t: "Percorso del volano",
    mat: "racchette, volani, cerchi, corda",
    tempo: "3 minuti per stazione",
    st: [
      ["Palleggi", "Alternando i lati e camminando."],
      ["Muro", "Colpi rapidi da 2 metri."],
      ["Servizio nei cerchi", "Tre cerchi a distanze diverse."],
      ["Affondi", "Sei affondi verso la rete, con ritorno."],
      ["Corda", "Salti per i piedi rapidi."],
      ["Scambio", "A coppie sopra una corda tesa."]
    ]
  },
  mod: [
    ["Il volano frena", "Palleggi, scambi alti, confronto con una pallina.", "Trenta palleggi di fila."],
    ["Impugnatura e clear", "Presa corretta, gomito alto, colpo da fondo a fondo.", "Il volano supera metà campo."],
    ["Muoversi", "Passo di base, affondi, sei angoli senza volano.", "Torni al centro dopo ogni colpo."],
    ["Corto e lungo", "Drop e net shot, servizio corto e lungo.", "Usi due lunghezze diverse nello stesso scambio."],
    ["Doppio", "Attacco avanti e dietro, difesa affiancata, chiamata.", "Cambiate disposizione senza fermarvi."],
    ["Torneo a 15", "Partite con il nuovo punteggio, arbitri e segnapunti a rotazione.", "Sai dire da che lato si serve."]
  ],
  casi: [
    ["Il volano tocca la rete durante lo scambio e cade dall'altra parte. È buono?", "Sì, il gioco continua."],
    ["Sul 14 pari vinco un punto. Con il nuovo punteggio ho vinto il game?", "No: servono due punti di vantaggio, con un massimo di 21."],
    ["Chi serve ha 7 punti. Da quale lato parte?", "Da sinistra, perché 7 è dispari."]
  ],
  qz: [
    ["Perché il volano rallenta così in fretta?", ["Perché pesa più di una pallina da tennis e cade prima", "Perché le corde della racchetta lo frenano nell'impatto", "Perché la gonna di piume crea molta resistenza", "Perché gira su se stesso all'indietro come un backspin"], 2, "Pesa pochi grammi e offre molta superficie all'aria: passa da oltre 300 km/h a pochi in un attimo."],
    ["In doppio, la vostra coppia sta attaccando. Come vi disponete?", ["Affiancati, ognuno con la sua metà", "Uno vicino alla rete e uno a fondo", "Tutti e due a fondo, per lo smash", "Tutti e due a rete, per chiudere"], 1, "Chi sta dietro schiaccia, chi sta davanti chiude i volani deboli."],
    ["Il servizio è valido se il volano", ["viene colpito sopra la testa, in diagonale", "tocca prima il nastro e poi torna indietro", "cade davanti alla linea del servizio corto", "viene colpito sotto 1,15 metri da terra"], 3, "Il servizio si fa dal basso, in diagonale, oltre la linea del servizio corto."],
    ["Perché clear, drop e smash devono sembrare uguali?", ["Perché con un gesto solo si risparmia molta energia", "Perché l'avversario decide tardi dove correre", "Perché il regolamento vieta di cambiare impugnatura", "Perché così il volano vola più dritto e più lontano"], 1, "Se il gesto è identico, l'altro non può partire in anticipo."],
    ["Negli studi, quanto tempo si gioca davvero in una partita?", ["Circa un terzo", "Circa la metà", "Circa due terzi", "Quasi tutto"], 0, "Il 31%: scambi brevi, pause un po' più lunghe, ritmo altissimo."],
    ["Con il punteggio dal 2027 un game si vince a", ["21 punti, con due di vantaggio fino a 30", "11 punti, senza bisogno di vantaggio", "15 punti secchi, primo che arriva vince", "15 punti, con due di vantaggio fino a 21"], 3, "Dal 4 gennaio 2027 si gioca al meglio di tre game a 15."]
  ],
  oss: [
    "Tiene la racchetta alta, pronta davanti al corpo.",
    "Colpisce il volano nel punto più alto possibile.",
    "Fa il piccolo saltello quando l'altro colpisce.",
    "Usa tutta la lunghezza del campo.",
    "In doppio comunica con il compagno."
  ],
  sto: [
    ["Antichità", "Giochi con un volano da tenere in aria esistono in Asia e in Grecia da più di duemila anni."],
    ["Anni Sessanta dell'Ottocento", "A Poona, in India, gli ufficiali inglesi giocano a un gioco locale con rete e volano."],
    ["1873", "Il gioco viene presentato nella residenza inglese di Badminton House, da cui prende il nome."],
    ["1992", "Diventa sport olimpico a Barcellona. Oggi dominano Cina, Indonesia, Corea, Danimarca e India."]
  ],
  gen: [
    ["Carolina Marín", "Spagnola, nel 2016 è la prima non asiatica a vincere l'oro olimpico nel singolare femminile. A Parigi, nel 2024, sta dominando la semifinale quando il ginocchio cede."],
    ["Lin Dan", "Cinese, due ori olimpici di fila nel singolare, nel 2008 e nel 2012: è il primo uomo a riuscirci."],
    ["Viktor Axelsen", "Danese, oro a Tokyo e a Parigi. Ha imparato il cinese per parlare con tifosi e avversari del Paese che domina lo sport."]
  ],
  ada: "Il parabadminton è alle Paralimpiadi dal 2021. Ci sono categorie in carrozzina, in piedi con disabilità agli arti e per atleti di bassa statura. In carrozzina il singolare si gioca in metà campo e la fascia vicino alla rete non vale.",
  lega: [
    ["Storia", "Impero britannico e India: come viaggiano i giochi insieme alle persone."],
    ["Fisica", "Resistenza dell'aria: confronta la caduta di un volano e di una pallina."],
    ["Geografia", "Perché il badminton è sport nazionale in Indonesia?"]
  ],
  temi: ["le-capacita-coordinative", "le-capacita-condizionali", "il-sistema-nervoso"],
  fonti: [
    "BWF, Laws of Badminton e cambi per il sistema 3×15 (aprile 2026)",
    "Federazione Italiana Badminton",
    "Phomsoupha e Laffaye, Sports Medicine (2015)"
  ]
};
