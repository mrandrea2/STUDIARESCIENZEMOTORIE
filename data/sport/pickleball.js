/* Pickleball — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).pickleball = {
  id: "pickleball",
  tipo: "i",
  n: "Pickleball",
  col: "#1F5FD0",
  campo: "pickleball",
  fr: "Tennis, badminton e ping pong in un campo solo.",
  tg: ["aperto", "chiuso", "palla", "precisione", "pocospazio", "semplice"],
  idea: "Il campo è piccolo e la palla di plastica forata rallenta presto. La potenza serve poco: vince chi arriva per primo vicino alla zona della rete e gioca palle basse, costringendo l'altro ad alzarle.",
  num: [
    ["11 punti", "con due di vantaggio"],
    ["2,13 m", "la zona davanti alla rete dove la volée è vietata"],
    ["86 cm", "l'altezza della rete al centro"],
    ["1", "solo tentativo di servizio"]
  ],
  mis: [
    ["Campo", "13,41 × 6,10 m, uguale per singolo e doppio"],
    ["Rete", "91,4 cm ai pali, 86,4 cm al centro"],
    ["Cucina", "2,13 m per parte: qui niente colpi al volo"],
    ["Palla", "di plastica, da 26 a 40 fori, 22-26,5 g"],
    ["Racchetta", "piatta, senza corde; lunghezza più larghezza al massimo 61 cm"],
    ["Partita", "a 11 punti con due di vantaggio, due set su tre"]
  ],
  reg: [
    ["Servizio", "Dal basso, sotto la vita, in diagonale. Un solo tentativo."],
    ["Doppio rimbalzo", "La palla deve rimbalzare una volta per parte dopo il servizio. Solo dal terzo colpo in poi si può giocare al volo."],
    ["Zona di non volée", "Nei 2,13 metri vicino alla rete, chiamati «cucina», non puoi colpire al volo. Puoi entrarci se la palla è rimbalzata."],
    ["Slancio", "È fallo anche se entri in cucina per lo slancio dopo una volée."],
    ["Punteggio tradizionale", "Fa punto solo chi serve. In doppio servono entrambi i compagni prima di passare la battuta."],
    ["Punto a ogni scambio", "Alcuni tornei usano il punteggio in cui ogni scambio vale un punto: a scuola è comodo per partite brevi."]
  ],
  scu: "Il campo ha le stesse misure di quello da badminton: abbassa la rete a 90 centimetri e segna la cucina con il nastro, appena oltre la linea del servizio corto. Vanno bene anche racchettoni e palline forate da pochi euro.",
  sic: "Non correre all'indietro per prendere un pallonetto: girati e corri di lato. Occhiali protettivi consigliati a chi gioca vicino alla rete.",
  glo: [
    ["Cucina", "La zona davanti alla rete dove non si può colpire al volo. In inglese kitchen."],
    ["Dink", "Tocco morbido che cade nella cucina avversaria."],
    ["Terzo colpo", "Il primo colpo di chi serve dopo la risposta: di solito morbido, per avanzare."],
    ["Regola dei due rimbalzi", "Servizio e risposta devono rimbalzare prima di essere colpiti."],
    ["Side out", "Cambio di servizio."],
    ["Paletta", "La racchetta senza corde del pickleball."],
    ["Erne", "Volée giocata di lato, saltando oltre l'angolo della cucina senza toccarla."],
    ["Lob", "Pallonetto che scavalca chi è a rete."]
  ],
  gst: [
    {
      n: "Il tocco morbido (dink)",
      w: 330,
      tl: "pickle",
      br: 5,
      sf: "<path d=\"M214 99V160\" stroke-width=\"3\"/><path d=\"M64 160h150\" stroke-width=\"5\" opacity=\".55\"/>",
      k: [
        {
          n: "Posizione",
          t: -62,
          L: [51, 111, 0],
          R: [56, 116, 0],
          A: [44, 4],
          B: [50, 0],
          ra: -30,
          x: 54,
          b: [236, 70],
          tx: "Piedi fuori dalla cucina, ginocchia piegate, racchetta davanti al petto.",
          m: "quadricipiti e glutei"
        },
        {
          n: "Aspetta il rimbalzo",
          s: 0.35,
          t: -54,
          c: -40,
          L: [53, 99, 0],
          R: [66, 124, 10],
          A: [62, 30],
          B: [60, 10],
          ra: 20,
          x: 62,
          b: [128, 5],
          tx: "La palla deve rimbalzare: fai un passo piccolo e abbassati, senza aprire indietro.",
          m: "quadricipiti"
        },
        {
          n: "Tocca",
          s: 0.28,
          t: -56,
          c: -40,
          L: [53, 99, 0],
          R: [66, 124, 10],
          A: [42, 14],
          B: [70, 20],
          ra: -10,
          x: 64,
          b: [148, 36],
          tx: "Il movimento parte dalla spalla ed è lungo pochi centimetri. Polso fermo.",
          m: "deltoide e avambraccio"
        },
        {
          n: "Oltre la rete",
          s: 0.5,
          t: -60,
          L: [50, 108, 0],
          R: [58, 118, 0],
          A: [28, -8],
          B: [55, 5],
          ra: -34,
          x: 58,
          b: [272, 5],
          ba: 74,
          tx: "La palla scende nella cucina avversaria: chi la riceve deve alzarla.",
          m: ""
        }
      ]
    }
  ],
  fond: [
    ["Dink", "Tocco morbido che cade nella cucina avversaria, polso fermo.", "Alzare la palla sopra la rete."],
    ["Terzo colpo", "Dopo il rimbalzo giochi corto e morbido, per avere il tempo di avanzare.", "Tirare forte e restare a fondo campo."],
    ["Volée", "Racchetta davanti al petto, gesto minimo.", "Aprire troppo."],
    ["Servizio profondo", "Movimento a pendolo, palla vicino alla linea di fondo.", "Servire corto: l'altro avanza subito."]
  ],
  ruo: {
    t: "Le posizioni in doppio",
    v: [
      ["Chi serve", "Resta a fondo campo: la risposta deve rimbalzare."],
      ["Il compagno di chi serve", "Anche lui a fondo: se avanza subito rischia la volée vietata."],
      ["Chi risponde", "Colpisce profondo e corre alla linea della cucina."],
      ["Il compagno di chi risponde", "Parte già vicino alla cucina, pronto a chiudere."]
    ]
  },
  tat: {
    t: "Tattica",
    v: [
      ["Chi arriva prima alla cucina comanda", "Da lì gli angoli sono più larghi e l'altro ha meno tempo. Tutta la partita ruota attorno a questa linea."],
      ["Il terzo colpo", "Chi serve parte svantaggiato: dopo il rimbalzo gioca un tocco morbido nella cucina e ne approfitta per avanzare."],
      ["Gioca ai piedi", "Una palla bassa costringe a colpire verso l'alto. Una palla alta è un regalo."],
      ["In mezzo ai due", "Se due avversari sono affiancati, la palla al centro crea il dubbio: «mia o tua?»."],
      ["Pazienza nel dink", "Aspetta la palla che si alza di dieci centimetri. Accelera solo quella."]
    ]
  },
  sch: [
    {
      n: "Il terzo colpo",
      c: "pickleball",
      g: { A: [-0.2, 4.7], B: [-0.2, 1.5], x1: [13.6, 1.5], x2: [9.3, 4.7] },
      b: "A",
      st: [
        { tx: "Primo colpo: il servizio, dal basso e in diagonale. Chi serve resta a fondo campo.", b: "x1", s: 1.1 },
        {
          tx: "Secondo colpo: risposta profonda. Chi risponde corre subito alla linea della cucina, accanto al compagno.",
          m: { x1: [9.3, 1.6] },
          b: "A",
          s: 1.3
        },
        { tx: "Terzo colpo: un tocco morbido che cade nella cucina. Gli avversari devono colpire dal basso verso l'alto.", b: [7.6, 2.6], s: 1.2 },
        { tx: "In quel tempo la coppia avanza unita. Ora siete tutti alla rete: la partita è pari.", m: { A: [4.2, 4.6], B: [4.2, 1.6] }, s: 1.2 }
      ]
    },
    {
      n: "Muoversi in coppia",
      c: "pickleball",
      g: { A: [4.2, 4.6], B: [4.2, 1.6], x1: [9.3, 1.6], x2: [9.3, 4.6] },
      b: "x1",
      st: [
        {
          tx: "La palla arriva sull'esterno: chi è da quel lato si sposta e il compagno si sposta con lui, come se fossero legati da una corda di due metri.",
          m: { B: [4.2, 0.5], A: [4.2, 3.4] },
          b: "B",
          s: 1.1
        },
        {
          tx: "Ora la palla è dall'altra parte: si scivola insieme. Se si muove uno solo, in mezzo si apre un corridoio.",
          m: { B: [4.2, 2.6], A: [4.2, 5.6] },
          b: "x2",
          s: 1.1
        },
        {
          tx: "Palla al centro: la prende chi ha il dritto in mezzo. Decidetelo prima di cominciare.",
          m: { A: [4.2, 4.2], B: [4.2, 1.6] },
          b: [4.6, 3.1],
          s: 1
        }
      ]
    }
  ],
  cor: {
    p: [2, 3, 3, 2, 4, 4],
    e: "Gli scambi sono brevi e gli spostamenti di pochi metri: l'intensità è moderata, con qualche picco. Per questo ci giocano insieme nipoti e nonni.",
    m: [
      ["Posizione bassa", "quadricipiti e glutei, sempre in leggera flessione"],
      ["Tocchi morbidi", "muscoli dell'avambraccio e della spalla, che controllano"],
      ["Partenze laterali", "adduttori e abduttori dell'anca"]
    ],
    d: [
      "In giocatori amatoriali di circa 62 anni la frequenza media era di 111 battiti, il 70% del massimo previsto: attività da moderata a intensa.",
      "Webber e altri, Journal of Aging and Physical Activity, 2023",
      "10.1123/japa.2022-0194"
    ]
  },
  inf: [
    ["Cadute all'indietro", "Si corre indietro per prendere un pallonetto e si inciampa.", "Girati, corri di lato, lascia andare la palla se sei in ritardo."],
    ["Polpaccio", "Scatti brevi da fermo, senza riscaldamento.", "Cinque minuti di mobilità, saltelli e passi laterali prima di iniziare."],
    ["Gomito", "Presa troppo stretta per molte partite di fila.", "Impugna con forza 4 su 10, stringi solo all'impatto."]
  ],
  ris: [
    ["2 min", "Passi laterali e incrociati lungo le righe."],
    ["2 min", "Mobilità di caviglie, anche e spalle."],
    ["3 min", "Dink in diagonale, cooperativo."],
    ["2 min", "Volée morbide, poi cinque servizi a testa."]
  ],
  prog: [
    {
      t: "Palla e racchetta",
      ob: "Controllare il rimbalzo diverso",
      es: ["Palleggi verso il basso e verso l'alto", "Scambio a coppie senza rete"],
      ok: "20 scambi senza rete."
    },
    { t: "Vicino alla rete", ob: "Imparare il dink", es: ["Scambio solo dentro le due cucine", "Dink in diagonale"], ok: "10 dink di fila." },
    {
      t: "Doppio rimbalzo",
      ob: "Automatizzare la regola",
      es: ["Si gioca dicendo ad alta voce «uno», «due», poi «libero»", "Punti da tre colpi"],
      ok: "Nessuna volée prima del terzo colpo."
    },
    {
      t: "Avanza insieme",
      ob: "Muoversi in coppia",
      es: ["Doppio con una corda di 3 metri tenuta dai compagni: vi muovete insieme", "Terzo colpo morbido e corsa alla linea della cucina"],
      ok: "Arrivate in coppia alla linea."
    },
    {
      t: "Torneo",
      ob: "Applicare regole e punteggio",
      es: ["Partite a 7 con arbitro", "Girone all'italiana con classifica"],
      ok: "Sai chiamare il punteggio prima di servire."
    }
  ],
  ese: [
    {
      n: "Guerra dei dink",
      org: "a coppie",
      q: "partite a 7",
      c: "Si gioca solo dentro le cucine. Chi manda la palla fuori perde il punto.",
      f: "Scambio cooperativo.",
      d: "Solo in diagonale."
    },
    {
      n: "Sette-undici",
      org: "a coppie",
      q: "3 partite",
      c: "Uno parte da fondo campo e deve arrivare a 7, l'altro difende dalla cucina e deve arrivare a 11.",
      f: "Partenza da metà campo.",
      d: "Chi è a fondo ha solo tre colpi per avanzare."
    },
    {
      n: "Servizio a zone",
      org: "gruppi di 4",
      q: "10 servizi a testa",
      c: "Tre zone di profondità: 1, 2 o 3 punti.",
      f: "Zone grandi.",
      d: "Dichiara la zona prima di servire."
    },
    {
      n: "Mani veloci",
      org: "a coppie",
      q: "4 volte 30 secondi",
      c: "Volée contro volée dalla linea della cucina.",
      f: "Ritmo lento.",
      d: "Un compagno decide il lato all'ultimo momento."
    },
    {
      n: "Scala della cucina",
      org: "a coppie",
      q: "5 minuti",
      c: "Si comincia a fondo campo. A ogni scambio di quattro colpi fate un passo avanti, fino alla cucina.",
      f: "Due colpi per passo.",
      d: "Se sbagliate tornate indietro."
    },
    {
      n: "Il bersaglio ai piedi",
      org: "gruppi di 4",
      q: "partite a 9",
      c: "Un cerchio a terra per ogni giocatore: vale doppio il punto con la palla che rimbalza lì.",
      f: "Cerchi grandi.",
      d: "Cerchi solo dietro gli avversari."
    },
    {
      n: "Tre colpi obbligati",
      org: "gruppi di 4",
      q: "10 azioni",
      c: "Servizio profondo, risposta profonda, terzo colpo morbido: poi il punto è libero.",
      f: "Servizio con la mano.",
      d: "Se il terzo colpo è alto perdi il punto."
    },
    {
      n: "Re e regina del campo",
      org: "doppi a rotazione",
      q: "12 minuti",
      c: "Partite a 5 punti. Chi vince sale di un campo e cambia compagno.",
      f: "Punteggio a tempo.",
      d: "Si gioca con la mano debole nell'ultimo turno."
    }
  ],
  per: {
    t: "Percorso pickleball",
    mat: "racchette, palle forate, coni, nastro",
    tempo: "3 minuti per stazione",
    st: [
      ["Palleggio in movimento", "Slalom tra i coni."],
      ["Dink", "Dentro la cucina."],
      ["Servizio", "Verso la zona profonda."],
      ["Volée", "Contro il muro da 2 metri."],
      ["Spostamento", "Dalla linea di fondo alla cucina e ritorno."],
      ["Partita breve", "Primo a 3 punti."]
    ]
  },
  mod: [
    ["Che cosa cambia?", "Confronto tra tennis, badminton e pickleball: palla, campo, rimbalzo.", "Sai dire tre differenze."],
    ["Controllo", "Palleggi e scambi senza rete, poi con la rete.", "Scambi di dieci colpi."],
    ["La cucina", "Dink e regola della volée.", "Nessun fallo di cucina in tre minuti."],
    ["Doppio rimbalzo", "Servizio, risposta, terzo colpo.", "Dici ad alta voce quando si può colpire al volo."],
    ["In coppia", "Avanzare insieme, coprire il centro, chiamare.", "Arrivate insieme alla linea."],
    ["Torneo misto", "Doppi che cambiano compagno a ogni turno, arbitro a rotazione.", "Chiami il punteggio prima di servire."]
  ],
  casi: [
    ["Colpisci al volo dietro la linea, poi lo slancio ti porta con un piede in cucina. Punto tuo?", "No, è fallo: conta anche lo slancio."],
    ["Il servizio tocca la linea della cucina. È buono?", "No: sul servizio quella linea fa parte della zona vietata."],
    ["Chi riceve risponde al servizio con una volée. Che cosa fischi?", "Fallo: il servizio deve rimbalzare."]
  ],
  qz: [
    ["Perché chi serve parte svantaggiato?", ["Perché ha un solo tentativo e non può sbagliare", "Perché deve servire dal basso e senza rimbalzo", "Perché deve aspettare un rimbalzo prima di avanzare", "Perché il compagno non può entrare in campo subito"], 2, "La risposta deve rimbalzare, mentre chi risponde può già correre alla cucina."],
    ["Puoi stare dentro la cucina?", ["No, mai: è sempre fallo", "Sì, se colpisci dopo un rimbalzo", "Sì, ma solo durante il servizio", "Solo se il compagno resta fuori"], 1, "È vietata la volée, non la presenza."],
    ["Qual è il colpo migliore contro due avversari fermi alla cucina?", ["Un tocco morbido e basso nella loro cucina", "Un pallonetto lento che cade a metà campo", "Il colpo più forte possibile, in mezzo ai due", "Una palla tesa all'altezza delle loro spalle"], 0, "Una palla bassa li costringe ad alzarla."],
    ["Nel doppio tradizionale chi può fare punto?", ["Tutte e due le coppie, sempre", "Solo la coppia che risponde", "Solo chi ha vinto il sorteggio", "Solo la coppia che serve"], 3, "Chi risponde e vince lo scambio conquista il servizio, non il punto."],
    ["Il campo da pickleball ha quasi le stesse misure di quello di", ["tennis, singolare", "pallavolo", "badminton, doppio", "tennistavolo"], 2, "13,41 × 6,10 metri: per questo si può giocare in palestra sulle righe del badminton."],
    ["Per lo slancio di una volée entri in cucina. Che cosa succede?", ["Niente, se la palla è già in campo", "Fallo: conta anche lo slancio", "Si ripete il punto", "Fallo solo se tocchi la rete"], 1, "Devi fermarti fuori dalla zona, altrimenti il punto è dell'altra coppia."]
  ],
  oss: [
    "Aspetta il rimbalzo quando la regola lo chiede.",
    "Tiene la palla bassa sulla rete.",
    "Avanza verso la cucina insieme al compagno.",
    "Colpisce con gesto breve, senza aprire troppo.",
    "Riconosce i propri falli e li dichiara."
  ],
  sto: [
    ["1965", "Sull'isola di Bainbridge, vicino a Seattle, tre padri inventano un gioco per i figli annoiati con quello che trovano in casa: racchette da ping pong, una palla di plastica forata e un vecchio campo da badminton."],
    ["Anni Dieci del Duemila", "Diventa uno degli sport in più rapida crescita negli Stati Uniti."],
    ["Oggi", "Si diffonde in Europa: in Italia si gioca nei circoli, nelle palestre e nelle scuole."]
  ],
  gen: [
    ["Joel Pritchard, Bill Bell e Barney McCallum", "I tre padri che nell'estate del 1965 inventano il gioco sull'isola di Bainbridge. Pritchard diventerà vicegovernatore dello Stato di Washington."],
    ["Joan Pritchard", "Sceglie il nome: le ricorda la «pickle boat», la barca con l'equipaggio messo insieme all'ultimo momento, come il gioco fatto di pezzi di altri sport."]
  ],
  ada: "Chi gioca in carrozzina può aspettare due rimbalzi e può avere le ruote davanti in cucina anche quando colpisce al volo. Si gioca spesso in doppio misto, una persona in piedi e una in carrozzina.",
  lega: [
    ["Inglese", "Impara i comandi di gioco: kitchen, side out, let, dink."],
    ["Italiano", "Uno sport nato per caso: scrivi il regolamento di un gioco inventato con oggetti di casa."],
    ["Economia", "Come nasce una moda sportiva: costi bassi, regole semplici, spazi piccoli."]
  ],
  temi: ["dal-gioco-allo-sport", "le-capacita-coordinative"],
  fonti: ["USA Pickleball, Official Rulebook 2026", "Webber e altri, Journal of Aging and Physical Activity (2023)"]
};
