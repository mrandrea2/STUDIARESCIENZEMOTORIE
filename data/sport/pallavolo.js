/* Pallavolo — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).pallavolo = {
  id: "pallavolo",
  tipo: "s",
  n: "Pallavolo",
  col: "#B04E08",
  campo: "pallavolo",
  fr: "La palla non si ferma mai e non si può trattenere.",
  tg: ["chiuso", "palla", "velocita", "gruppo", "tecnica"],
  idea: "È l'unico grande sport di squadra in cui la palla non si può tenere. Ogni tocco prepara quello dopo: una buona ricezione permette un buon palleggio, un buon palleggio permette un buon attacco. Per questo si gioca soprattutto senza palla, mettendosi nel posto giusto prima.",
  num: [
    ["6", "giocatori in campo, più il libero"],
    ["25 punti", "per set, con due di vantaggio; il quinto set a 15"],
    ["3 tocchi", "per rimandare la palla, muro escluso"],
    ["2,43 e 2,24 m", "la rete maschile e femminile"]
  ],
  mis: [
    ["Campo", "18 × 9 m, con linea d'attacco a 3 m dalla rete"],
    ["Rete", "2,43 m uomini, 2,24 m donne; lunga 9,50-10 m"],
    ["Antenne", "alte 1,80 m, sporgono 80 cm sopra la rete"],
    ["Pallone", "65-67 cm di circonferenza, 260-280 g"],
    ["Zona libera", "almeno 3 m intorno al campo"],
    ["Cambi e pause", "6 sostituzioni e 2 tempi da 30 secondi per set"],
    ["Partita", "al meglio dei cinque set"]
  ],
  nov: "Con le regole 2025-2028 la squadra che serve non deve più rispettare le posizioni al momento della battuta. Chi riceve sì.",
  reg: [
    ["Punto a ogni azione", "Segna chi vince lo scambio. Se la squadra che riceve fa punto, conquista il servizio e ruota di un posto in senso orario."],
    ["Tre tocchi", "Il muro non conta come tocco. Lo stesso giocatore non può toccare due volte di fila, tranne dopo il muro."],
    ["Rete e linea centrale", "È fallo toccare la rete tra le antenne mentre giochi la palla. Il piede può toccare la linea centrale, ma non superarla del tutto."],
    ["Seconda linea", "Chi è in seconda linea non può attaccare sopra il bordo della rete dentro i 3 metri né fare muro."],
    ["Libero", "Difensore specializzato, con maglia diversa: non attacca sopra la rete, non serve e non mura."],
    ["Battuta", "Dietro la linea di fondo, entro 8 secondi dal fischio. La palla può toccare la rete."]
  ],
  arb: [
    { n: "Squadra al servizio", d: "Braccio teso di lato, verso chi batte.", b: { g: [0, 0], h: "d" } },
    { n: "Palla dentro", d: "Braccio e dita indicano il pavimento.", b: { g: [48, 48], h: "d" } },
    { n: "Palla fuori", d: "Avambracci verticali, mani aperte con il palmo verso di sé.", a: { g: [130, -92], h: "p" }, b: { g: [50, -88], h: "p" } },
    {
      n: "Palla toccata",
      d: "Una mano sfiora le dita dell'altra: il difensore o il muro l'ha toccata.",
      b: { g: [70, -90], h: "p" },
      a: { m: [72, 32], h: "d", r: 0 },
      fr: [[64, 24, 78, 16, 94, 24]]
    },
    { n: "Palla trattenuta", d: "L'avambraccio sale piano, con il palmo in su.", b: { g: [72, 0], h: "d" }, fr: [[104, 74, 112, 58, 104, 42]] },
    { n: "Doppio tocco", d: "Due dita alzate.", b: { g: [55, -90], h: "2" } },
    { n: "Quattro tocchi", d: "Quattro dita alzate.", b: { g: [55, -90], h: "4" } },
    {
      n: "Fallo di posizione",
      d: "L'indice disegna un cerchio: la squadra era fuori rotazione.",
      b: { g: [60, -60], h: "1" },
      fr: [[84, 16, 104, 2, 114, 22]]
    },
    { n: "Si rigioca", d: "Doppio fallo: due pollici in su, il punto si ripete.", a: { g: [124, -10], h: "t" }, b: { g: [56, -170], h: "t" } },
    {
      n: "Fine del set",
      d: "Avambracci incrociati davanti al petto, mani aperte.",
      a: { m: [70, 50], h: "p", r: -50 },
      b: { m: [50, 50], v: -1, h: "p", r: -130 }
    }
  ],
  scu: "Rete più bassa, campo 6 × 6 e pallone leggero cambiano tutto: gli scambi durano e tutti toccano la palla. Quattro contro quattro su due campi vale più di un sei contro sei con metà classe seduta.",
  sic: "Raccogli i palloni prima di saltare: atterrarci sopra è una causa classica di distorsione. Togli gli anelli. Rinforza la caviglia con esercizi su un piede.",
  glo: [
    ["Alzata", "Il palleggio che prepara l'attacco."],
    ["Bagher", "Tocco di avambracci per ricevere e difendere."],
    ["Posto 4", "La zona avanti a sinistra, da cui attacca la banda."],
    ["Cambio palla", "Punto fatto dalla squadra che riceve."],
    ["Ace", "Battuta che fa subito punto."],
    ["Primo tempo", "Attacco velocissimo del centrale, quasi insieme all'alzata."],
    ["Pipe", "Attacco da seconda linea, al centro."],
    ["Copertura", "Sistemarsi intorno a chi attacca per recuperare i palloni murati."],
    ["Seconda linea", "I tre giocatori nelle zone 1, 6 e 5."]
  ],
  gst: [
    {
      n: "Schiacciata",
      w: 340,
      top: -84,
      br: 9,
      sf: "<path d=\"M262 160V-10\" stroke-width=\"3\"/><path d=\"M262 -10v70\" stroke-width=\"6\" stroke-dasharray=\"2 3\"/>",
      k: [
        {
          n: "Rincorsa",
          t: -76,
          L: [112, 160, 80],
          R: [64, 98, 0],
          A: [70, 20],
          B: [112, 60],
          x: 74,
          b: [206, 176],
          tx: "Tre passi: il primo piccolo, l'ultimo lungo. Parti quando l'alzata lascia le mani.",
          m: "glutei e quadricipiti"
        },
        {
          n: "Caricamento",
          s: 0.42,
          t: -56,
          c: -62,
          L: [37, 113, 0],
          R: [44, 122, 0],
          A: [172, 176],
          B: [166, 170],
          pin: ["f", 186],
          b: [216, 228],
          tx: "Due piedi a terra quasi insieme, braccia dietro, ginocchia piegate.",
          m: "quadricipiti e glutei in allungamento"
        },
        {
          n: "Stacco",
          s: 0.2,
          t: -88,
          L: [94, 98, 66],
          R: [90, 96, 62],
          A: [-20, -60],
          B: [-30, -70],
          pin: ["f", 186],
          b: [220, 232],
          tx: "Le braccia salgono con forza e il corpo si distende: sali in alto, non in avanti.",
          m: "quadricipiti, glutei, polpacci, spalle"
        },
        {
          n: "Arma il braccio",
          s: 0.2,
          t: -104,
          L: [118, 158, 90],
          R: [108, 146, 90],
          A: [-156, -92],
          B: [-52, -60],
          x: 190,
          hy: 102,
          b: [222, 218],
          tx: "Gomito alto dietro, l'altro braccio indica la palla. Il petto si apre.",
          m: "dorsali, addominali in allungamento"
        },
        {
          n: "Colpisci",
          s: 0.13,
          t: -78,
          L: [96, 118, 70],
          R: [84, 108, 70],
          A: [-72, -66],
          B: [70, 100],
          x: 194,
          hy: 106,
          b: [226, 202],
          tx: "Mano aperta, palla davanti alla spalla, nel punto più alto. Il polso la chiude verso il basso.",
          m: "addominali, dorsale, rotatori della spalla"
        },
        {
          n: "Atterra",
          s: 0.34,
          t: -64,
          L: [46, 112, 0],
          R: [54, 116, 0],
          A: [64, 80],
          B: [60, 70],
          pin: ["f", 214],
          b: [338, 128],
          tx: "Due piedi insieme, ginocchia piegate, senza toccare la rete.",
          m: "quadricipiti e glutei, che frenano"
        }
      ]
    },
    {
      n: "Bagher",
      w: 300,
      br: 9,
      k: [
        {
          n: "Pronto",
          t: -52,
          c: -46,
          L: [55, 105, 0],
          R: [66, 124, 10],
          A: [72, 40],
          x: 108,
          b: [286, 142],
          tx: "Piedi larghi, peso avanti, mani separate. Guarda la palla, non le braccia.",
          m: "quadricipiti"
        },
        {
          n: "Piano",
          s: 0.45,
          t: -56,
          c: -48,
          L: [56, 102, 0],
          R: [64, 120, 10],
          A: [42, 40],
          x: 112,
          b: [206, 104],
          tx: "Unisci le mani e distendi le braccia: gli avambracci diventano un tavolo inclinato.",
          m: "spalle e tricipiti in tenuta"
        },
        {
          n: "Accompagna",
          s: 0.22,
          t: -66,
          c: -52,
          L: [65, 99, 0],
          R: [74, 116, 10],
          A: [32, 30],
          x: 116,
          b: [170, 78],
          tx: "Sono le gambe a spingere. Le braccia restano ferme e guidano la direzione.",
          m: "quadricipiti e glutei"
        },
        {
          n: "Palla alta",
          s: 0.5,
          t: -72,
          L: [66, 101, 0],
          R: [80, 112, 0],
          A: [38, 34],
          x: 116,
          b: [252, 176],
          ba: 10,
          tx: "La palla sale morbida verso l'alzatore. Tu sei già pronto a coprire.",
          m: ""
        }
      ]
    },
    {
      n: "Palleggio",
      w: 280,
      top: -26,
      br: 9,
      k: [
        {
          n: "Sotto la palla",
          t: -80,
          c: -92,
          L: [66, 108, 0],
          R: [80, 114, 0],
          A: [-34, -112],
          x: 112,
          b: [206, 190],
          tx: "Arriva prima e fermati. Mani a coppa sopra la fronte, gomiti larghi.",
          m: ""
        },
        {
          n: "Ammortizza",
          s: 0.4,
          t: -78,
          c: -94,
          L: [59, 109, 0],
          R: [70, 118, 0],
          A: [-18, -122],
          x: 114,
          b: "m",
          bo: [3, -11],
          tx: "Tutte le dita toccano la palla. Polsi e ginocchia cedono un istante.",
          m: "flessori delle dita, avambracci"
        },
        {
          n: "Spingi",
          s: 0.2,
          t: -86,
          L: [84, 94, 40],
          R: [90, 96, 40],
          A: [-66, -72],
          x: 116,
          b: "m",
          bo: [3, -11],
          tx: "Gambe, braccia e dita si distendono insieme: la palla parte senza rumore.",
          m: "quadricipiti, tricipiti, dita"
        },
        {
          n: "Verso l'attaccante",
          s: 0.45,
          t: -88,
          L: [88, 92, 0],
          R: [92, 94, 0],
          A: [-62, -66],
          x: 116,
          b: [262, 172],
          ba: 14,
          tx: "Le mani restano un attimo nella direzione dell'alzata.",
          m: ""
        }
      ]
    }
  ],
  fond: [
    ["Palleggio", "Mani a coppa sopra la fronte, dita aperte, spinta delle gambe.", "Colpire con i palmi."],
    ["Bagher", "Braccia distese e unite, impatto sugli avambracci, gambe piegate.", "Piegare i gomiti e oscillare le braccia."],
    ["Battuta dal basso e dall'alto", "Lancio basso e preciso, passo avanti, mano rigida.", "Lancio di palla storto."],
    ["Attacco", "Rincorsa di tre passi, stacco a due piedi, gomito alto, colpo davanti al corpo.", "Saltare in avanti sotto la palla."],
    ["Muro", "Mani oltre la rete, braccia tese, scendi dove sei salito.", "Buttarsi contro la rete."]
  ],
  ruo: {
    t: "I ruoli",
    v: [
      ["Palleggiatore", "Tocca quasi tutti i secondi palloni e decide chi attacca. È il regista."],
      ["Schiacciatore-ricevitore", "Riceve, difende e attacca da posto 4: il ruolo più completo."],
      ["Centrale", "Mura al centro e attacca palle veloci. Salta più di tutti."],
      ["Opposto", "Gioca in diagonale al palleggiatore e attacca anche da seconda linea."],
      ["Libero", "Riceve e difende: entra al posto di chi è in seconda linea senza contare come cambio."]
    ]
  },
  tat: {
    t: "Tattica",
    v: [
      ["Ricezione: chi copre che cosa", "Con cinque ricevitori si forma una W, facile per iniziare. Le squadre esperte ricevono in tre: meno dubbi su chi prende la palla."],
      ["Cambio palla", "La squadra che riceve è favorita, perché attacca per prima. Per vincere bisogna fare punto anche con la propria battuta."],
      ["Muro e difesa lavorano insieme", "Il muro chiude una zona, la difesa si mette nelle altre. Mai dietro il muro."],
      ["Copertura", "Chi non attacca si avvicina all'attaccante: se la palla torna dal muro, qualcuno è già sotto."],
      ["Un regista o due", "Nel 5-1 un solo palleggiatore gioca ovunque. Nel 4-2 ce ne sono due e alza sempre quello in prima linea: è il sistema giusto per cominciare."]
    ]
  },
  sch: [
    {
      n: "Ricezione a W e attacco da posto 4",
      c: "pallavolo",
      g: { 1: [1.9, 6.1], 2: [5, 7.6], 4: [5, 1.4], 5: [1.9, 2.9], 6: [4.3, 4.5], P: [8.2, 4.9], x: [17.9, 7] },
      b: "x",
      st: [
        { tx: "Batte l'altra squadra. In cinque formano una W: tre davanti, due dietro negli spazi. Il palleggiatore è già a rete.", b: "6", s: 1.3 },
        {
          tx: "Posto 6 riceve in bagher verso il palleggiatore. Intanto gli attaccanti si aprono per prendere la rincorsa.",
          m: { 2: [5.6, 8.5], 4: [5.6, 0.5] },
          b: "P",
          s: 1.6
        },
        {
          tx: "Alzata alta e staccata dalla rete. Posto 4 parte quando la palla lascia le mani del palleggiatore.",
          m: { 4: [8.1, 1.1] },
          b: [8.6, 1.3],
          s: 1.5
        },
        {
          tx: "Mentre posto 4 schiaccia, gli altri si avvicinano: è la copertura. Se la palla torna dal muro, qualcuno è già sotto.",
          m: { 1: [3, 5.4], 2: [6, 6], 5: [5.8, 1.9], 6: [5.2, 3.5], P: [7.4, 3] },
          b: [14.8, 6.4],
          s: 1.3
        }
      ]
    },
    {
      n: "Muro e difesa",
      c: "pallavolo",
      g: { 1: [3.4, 7.3], 2: [8.2, 7.2], 3: [8.2, 4.5], 4: [8.2, 1.8], 5: [3.4, 1.7], 6: [2.2, 4.5], xP: [9.9, 4.9], x4: [13.2, 8] },
      b: "xP",
      st: [
        {
          tx: "L'altra squadra alza verso l'esterno. Chi è al centro corre di lato, posto 2 aspetta: insieme fanno un muro a due.",
          m: { 1: [5, 8.4], 2: [8.5, 8], 3: [8.5, 6.7], 4: [6.1, 3], 5: [4.4, 1.7], 6: [1.6, 4.4], x4: [10.3, 7.7] },
          b: [9.8, 7.6],
          s: 1.7
        },
        { tx: "Il muro chiude una zona. Gli altri difendono quelle rimaste libere: lungolinea, diagonale stretta, diagonale lunga e fondo.", b: "5", s: 0.9 },
        {
          tx: "La difesa manda la palla alta verso il centro. Chi ha murato si gira subito: ora attacchiamo noi.",
          m: { 2: [6.4, 8.3], 3: [7.6, 5.4], 4: [5.6, 1] },
          b: [7.4, 4.8],
          s: 1.5
        }
      ]
    },
    {
      n: "La rotazione",
      c: "pallavolo",
      g: { 1: [3, 7.5], 2: [7.3, 7.5], 3: [7.3, 4.5], 4: [7.3, 1.5], 5: [3, 1.5], 6: [3, 4.5] },
      st: [
        {
          tx: "Hai appena vinto il punto sulla battuta avversaria: la battuta passa a voi e tutti avanzano di un posto, in senso orario.",
          m: { 1: [3, 4.5], 2: [3, 7.5], 3: [7.3, 7.5], 4: [7.3, 4.5], 5: [7.3, 1.5], 6: [3, 1.5] },
          s: 1.8
        },
        {
          tx: "Batte chi era in posto 2 ed è arrivato in posto 1. Se fate ancora punto, non si ruota: continua a battere la stessa persona.",
          m: { 2: [-0.3, 7.2] },
          s: 1.2
        }
      ]
    }
  ],
  cor: {
    p: [4, 5, 2, 3, 5, 4],
    e: "Scambi di pochi secondi, pause più lunghe: salti e scatti usano la fosfocreatina, che si ricarica tra un punto e l'altro. In una partita si salta decine di volte.",
    m: [
      ["Stacco", "quadricipiti, glutei, polpacci"],
      ["Schiacciata", "addominali, gran dorsale, rotatori della spalla"],
      ["Bagher", "quadricipiti in tenuta, spalle ferme"],
      ["Atterraggio", "quadricipiti e glutei che frenano"]
    ],
    d: [
      "In una squadra seguita per 32 settimane i centrali hanno saltato più di tutti e i palleggiatori meno di tutti, tra i ruoli che vanno a rete.",
      "García-de-Alcaraz e altri, Journal of Science and Medicine in Sport, 2020",
      "10.1016/j.jsams.2020.03.002"
    ]
  },
  inf: [
    ["Distorsione della caviglia", "Si atterra sul piede di un compagno o di un avversario sotto rete.", "Equilibrio su un piede e tavoletta: chi ha già avuto una distorsione riduce le ricadute (Verhagen, 2004). Salta in alto, non in avanti."],
    ["Ginocchio del saltatore", "Il tendine rotuleo soffre per i troppi salti.", "Conta i salti, squat lenti, atterraggi morbidi su due piedi."],
    ["Dita", "Palleggio o muro con mani molli.", "Dita aperte e attive, niente anelli, palloni giusti per l'età."],
    ["Spalla", "Centinaia di schiacciate e battute.", "Elastici per i rotatori, rematore, prime battute a metà forza."]
  ],
  ris: [
    ["3 min", "Corsa lungo le linee, passi accostati, incrociati, arresti."],
    ["2 min", "Mobilità di spalle, polsi, caviglie."],
    ["2 min", "Salti leggeri: muro, rincorsa, atterraggio su due piedi."],
    ["4 min", "A coppie: lancio, palleggio, bagher, poi attacco e difesa piano."]
  ],
  prog: [
    {
      t: "Uno contro uno",
      ob: "Lancio, presa e primo palleggio",
      es: ["Lancia e prendi sopra la fronte, in campo 3 × 6 metri", "Un palleggio sopra di te, poi mandala di là"],
      ok: "5 palleggi di fila sopra di te."
    },
    {
      t: "Due contro due",
      ob: "Collaborare con due tocchi",
      es: ["Il primo tocco va al compagno", "Punto doppio se fate tre tocchi"],
      ok: "Metà delle azioni ha almeno due tocchi."
    },
    {
      t: "Tre contro tre",
      ob: "Ricezione, alzata, attacco",
      es: ["Campo 6 × 6, chi alza sta vicino alla rete", "Palla lanciata al posto della battuta"],
      ok: "Il primo tocco arriva all'alzatore 6 volte su 10."
    },
    {
      t: "Quattro contro quattro",
      ob: "Occupare lo spazio",
      es: ["Sistema a rombo", "Chi non riceve si prepara all'attacco"],
      ok: "Nessuno resta fermo dopo il primo tocco."
    },
    {
      t: "Sei contro sei",
      ob: "Ruoli e rotazione",
      es: ["Alzatore sempre in zona 3, poi in zona 2", "Copertura dell'attacco"],
      ok: "La squadra ruota senza aiuto."
    }
  ],
  ese: [
    {
      n: "Bagher su bersaglio",
      org: "gruppi di 3",
      q: "3 serie da 10",
      c: "Uno lancia, uno riceve verso l'alzatore, che prende la palla sopra la testa.",
      f: "Lanci lenti.",
      d: "Battuta vera da metà campo."
    },
    {
      n: "Palla che non cade",
      org: "gruppi di 6",
      q: "5 minuti",
      c: "In cerchio, si contano i tocchi. Dopo il tocco cambi posto.",
      f: "Un rimbalzo permesso.",
      d: "Alternare palleggio e bagher."
    },
    {
      n: "Rincorsa d'attacco",
      org: "a file",
      q: "10 salti",
      c: "Tre passi e presa della palla nel punto più alto.",
      f: "Senza palla.",
      d: "Colpo su palla alzata dall'insegnante."
    },
    {
      n: "Battuta a zone",
      org: "a squadre",
      q: "10 battute a testa",
      c: "Il campo è diviso in sei zone: la squadra deve colpirle tutte.",
      f: "Tre zone grandi.",
      d: "Zona chiamata prima di battere."
    },
    {
      n: "Tre zone in ricezione",
      org: "gruppi di 6",
      q: "10 battute a testa",
      c: "Tre ricevono, uno alza, due battono. Prima di ogni battuta i ricevitori si dicono chi prende la palla al centro.",
      f: "Palla lanciata.",
      d: "Battuta in salto."
    },
    {
      n: "Alza e copri",
      org: "gruppi di 4",
      q: "12 azioni",
      c: "Uno alza, uno attacca, due coprono a tre metri. La palla torna lanciata dall'altra parte: non deve cadere.",
      f: "Attacco senza salto.",
      d: "Con un muro vero."
    },
    {
      n: "Palla corta, palla lunga",
      org: "2 contro 2",
      q: "partite a 11",
      c: "Campo stretto e lungo, 3 × 9: si vince spostando gli altri avanti e indietro.",
      f: "Un rimbalzo permesso.",
      d: "Obbligo di tre tocchi."
    },
    {
      n: "Rotazione a voce",
      org: "6 contro 6",
      q: "2 giri completi",
      c: "A ogni punto la squadra ruota e ognuno dice ad alta voce posizione e compito.",
      f: "Senza avversari.",
      d: "L'insegnante cambia il punteggio e la squadra deve sapere chi batte."
    }
  ],
  per: {
    t: "Circuito della pallavolo",
    mat: "palloni, cerchi, elastico, ostacolini",
    tempo: "3 minuti per stazione",
    st: [
      ["Palleggio al muro", "Sopra una linea a 3 metri."],
      ["Bagher a coppie", "Con spostamento laterale."],
      ["Battuta", "Dentro un cerchio."],
      ["Muro", "Salti laterali lungo la rete."],
      ["Rincorsa", "Tre passi e tocco dell'elastico."],
      ["Ricezione e alzata", "In tre."]
    ]
  },
  mod: [
    ["La palla scappa", "Palleggio e lancio, uno contro uno, primo due contro due.", "Cinque palleggi di fila."],
    ["Ricevere", "Bagher, spostamento, chiamata.", "Metà delle ricezioni arriva sopra il bersaglio."],
    ["Costruire", "Tre contro tre con tre tocchi obbligati.", "Il secondo tocco è un'alzata."],
    ["Attaccare e murare", "Rincorsa, attacco su palla facile, muro a uno.", "Stacchi a due piedi sotto la palla."],
    ["Sistema di gioco", "Quattro contro quattro a rombo, poi ricezione a W.", "Ognuno sa dove andare dopo il servizio."],
    ["Torneo con arbitri", "Partite a tempo, primo e secondo arbitro, segnapunti.", "I segnali sono corretti."]
  ],
  casi: [
    ["La palla di servizio tocca il nastro e cade nel campo avversario. Che cosa fischi?", "Punto per chi ha battuto: il servizio che tocca la rete è valido."],
    ["Dopo un muro la palla resta nella nostra metà campo. Quanti tocchi abbiamo ancora?", "Tre: il muro non si conta."],
    ["Il libero, dentro i 3 metri, alza in palleggio e il compagno attacca sopra la rete. Regolare?", "No. Se il libero palleggia dentro i 3 metri, l'attacco non può avvenire sopra il bordo della rete."]
  ],
  qz: [
    ["In quale zona alza di solito il palleggiatore?", ["In zona 6, al centro della seconda linea", "Tra la zona 2 e la zona 3, vicino alla rete", "In zona 1, dietro la linea dei tre metri", "In zona 5, accanto al libero che riceve"], 1, "Vicino alla rete, un po' spostato a destra: così può servire tutti gli attaccanti."],
    ["Perché chi riceve è favorito nello scambio?", ["Perché ha un tocco in più", "Perché l'arbitro concede più tempo", "Perché può attaccare per primo", "Perché la rete è più bassa dal suo lato"], 2, "Chi batte deve invece difendere subito. Per questo i punti in battuta decidono i set."],
    ["Il libero può", ["battere, ma solo dal basso e una volta per set", "murare, se la rotazione lo porta in prima linea", "attaccare sopra la rete, ma da dietro i 3 metri", "ricevere e difendere senza limiti di cambi"], 3, "È uno specialista della difesa: non batte, non mura e non attacca sopra il bordo della rete."],
    ["Un attaccante di seconda linea vuole schiacciare. Da dove stacca?", ["Da dietro la linea dei 3 metri", "Da qualsiasi punto del campo", "Da sotto la rete, a un metro", "Solo da fuori campo"], 0, "Può atterrare davanti, ma il piede deve staccare prima della linea."],
    ["Quale abitudine riduce le ricadute dopo una distorsione?", ["Fasciare la caviglia per sempre", "Allenare l'equilibrio su un piede", "Smettere di saltare per un anno", "Fare solo stretching"], 1, "La caviglia impara a reagire prima di piegarsi."],
    ["La palla colpisce il soffitto e ricade nel vostro campo dopo il secondo tocco. Che cosa succede?", ["È fallo: il soffitto conta come palla fuori", "Si ripete l'azione, perché è un ostacolo esterno", "Si può ancora giocare con il terzo tocco", "Punto per voi, se la palla ricade nel vostro campo"], 0, "La palla che tocca il soffitto è fuori, anche se ricade dalla vostra parte (regola 8.4.2). In una palestra bassa potete accordarvi prima su una regola diversa."]
  ],
  oss: [
    "Si sposta prima che arrivi la palla, invece di allungare solo le braccia.",
    "Tocca la palla con la tecnica giusta: dita in palleggio, avambracci in bagher.",
    "Gioca per il compagno e non butta di là la prima palla.",
    "Chiama «mia» e copre chi attacca.",
    "Rispetta rotazione, arbitro e avversari."
  ],
  sto: [
    ["1895", "A Holyoke, nel Massachusetts, William G. Morgan inventa la mintonette: vuole un gioco senza contatto per adulti che lavorano."],
    ["1964", "Debutto olimpico a Tokyo. Le giapponesi, operaie di una fabbrica tessile, vincono l'oro."],
    ["2024", "A Parigi la nazionale italiana femminile vince il primo oro olimpico della nostra pallavolo."],
    ["2025", "Le nazionali italiane maschile e femminile sono entrambe campioni del mondo."],
    ["2026", "Agli Europei le azzurre perdono la finale al quinto set contro la Turchia, a Istanbul, davanti a 17.000 persone."]
  ],
  gen: [
    ["Julio Velasco", "Allenatore nato in Argentina. Con la nazionale maschile degli anni Novanta vince due Mondiali; nel 2024 guida la femminile all'oro olimpico di Parigi e l'anno dopo al titolo mondiale."],
    ["Paola Egonu", "Nata a Cittadella da genitori nigeriani, opposta. A Parigi è la miglior giocatrice del torneo olimpico."],
    ["Karch Kiraly", "Statunitense: è l'unico ad aver vinto l'oro olimpico sia nella pallavolo, due volte, sia nel beach volley."]
  ],
  ada: "Il sitting volley è la versione paralimpica: si gioca seduti, su un campo più piccolo e con la rete bassa. Lo trovi nella scheda Baskin e sitting volley. In palestra è perfetto anche per far provare a tutti la stessa altezza.",
  lega: [
    ["Fisica", "Traiettoria parabolica della battuta e forza di gravità."],
    ["Storia", "Le «streghe d'Oriente» del 1964: lavoro in fabbrica e ricostruzione del Giappone."],
    ["Matematica", "Raccogli i dati di una partita: percentuale di ricezioni perfette e di attacchi vincenti."]
  ],
  temi: ["le-capacita-coordinative", "sistema-muscolare", "le-articolazioni"],
  fonti: ["FIVB, Official Volleyball Rules 2025-2028", "FIPAV, Regole di gioco", "Verhagen e altri, American Journal of Sports Medicine (2004)"]
};
