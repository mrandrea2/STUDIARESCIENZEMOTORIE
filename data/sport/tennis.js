/* Tennis — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).tennis = {
  id: "tennis",
  tipo: "i",
  n: "Tennis",
  col: "#B04312",
  campo: "tennis",
  fr: "Spazio, tempo e una pallina da mettere dove l'altro non c'è.",
  tg: ["aperto", "chiuso", "palla", "precisione", "velocita"],
  idea: "Nel tennis si gioca con lo spazio: cerchi di spostare l'avversario e di tornare al centro prima di lui. Prima viene il controllo, poi la direzione, poi la profondità, la rotazione e infine la potenza.",
  num: [
    ["15, 30, 40", "i punti di un game"],
    ["6 game", "per vincere un set, con due di vantaggio"],
    ["7 punti", "nel tie-break, con due di vantaggio"],
    ["0,914 m", "l'altezza della rete al centro"]
  ],
  mis: [
    ["Campo", "23,77 × 8,23 m nel singolare, 10,97 m di larghezza nel doppio"],
    ["Rete", "0,914 m al centro, 1,07 m ai pali"],
    ["Rettangolo di battuta", "arriva a 6,40 m dalla rete"],
    ["Palla", "da 56 a 59,4 g, diametro circa 6,7 cm"],
    ["Racchetta", "lunga al massimo 73,7 cm"],
    ["Tempi", "25 secondi tra un punto e l'altro, 90 al cambio di campo"],
    ["Superfici", "terra rossa, erba, cemento, sintetico"]
  ],
  nov: "Dal 2025, se il torneo lo prevede, l'allenatore può dare consigli brevi dalla tribuna tra un punto e l'altro. Prima era vietato.",
  reg: [
    ["Punteggio", "15, 30, 40, game. Sul 40 pari servono due punti di fila: vantaggio e game."],
    ["Set e tie-break", "Si vince a 6 con due game di vantaggio. Sul 6 pari si gioca il tie-break a 7 punti."],
    ["Servizio", "Due tentativi, in diagonale, dentro il rettangolo opposto. Se la palla tocca il nastro ed entra, si ripete."],
    ["Rimbalzo", "La palla può rimbalzare una volta sola nel tuo campo."],
    ["Righe", "La palla che tocca la riga è buona."],
    ["Invasione", "Non puoi toccare la rete né colpire la palla prima che la superi."]
  ],
  scu: "In palestra bastano metà campo da badminton, una corda a 80 centimetri e palle morbide rosse o arancioni, più lente e con rimbalzo basso. Con racchette corte imparano tutti in una lezione.",
  sic: "Mantieni la distanza da chi muove la racchetta. Togli subito le palline da terra: sono la prima causa di distorsioni. Spalla e gomito vanno preparati con esercizi lenti prima del servizio.",
  glo: [
    ["Ace", "Servizio valido che l'avversario non riesce a toccare."],
    ["Break", "Vincere un game quando a servire è l'altro."],
    ["Top spin", "Rotazione in avanti: la palla scende prima e rimbalza alta."],
    ["Slice", "Taglio sotto la palla: resta bassa e rallenta."],
    ["Volée", "Colpo al volo, prima del rimbalzo."],
    ["Passante", "Colpo che supera chi è venuto a rete."],
    ["Vantaggio", "Il punto dopo il 40 pari: con un altro si vince il game."],
    ["Smorzata", "Palla corta che cade appena oltre la rete."]
  ],
  gst: [
    {
      n: "Servizio",
      w: 340,
      top: -62,
      tl: "tennis",
      br: 5,
      sf: "<path d=\"M330 96V160\" stroke-width=\"3\"/>",
      k: [
        {
          n: "Posizione",
          t: -90,
          L: [104, 98, 0],
          R: [68, 88, 0],
          A: [62, 8],
          B: [58, 6],
          ra: 8,
          x: 110,
          b: "m2",
          bo: [4, -5],
          tx: "Di fianco alla rete, piedi larghi, palla e racchetta insieme davanti.",
          m: ""
        },
        {
          n: "Lancio di palla",
          s: 0.5,
          t: -94,
          L: [98, 108, 0],
          R: [58, 98, 0],
          A: [128, 112],
          B: [-62, -72],
          ra: 118,
          x: 114,
          b: [152, 178],
          tx: "Il braccio sale disteso e la palla lascia la mano all'altezza degli occhi. L'altra mano scende con la racchetta.",
          m: "deltoide"
        },
        {
          n: "Caricamento",
          s: 0.35,
          t: -106,
          L: [76, 126, 0],
          R: [48, 112, 0],
          A: [196, 268],
          B: [-72, -80],
          ra: 236,
          x: 112,
          b: [158, 204],
          tx: "Ginocchia piegate, gomito in alto, racchetta dietro la testa. La mano libera indica la palla.",
          m: "quadricipiti e obliqui"
        },
        { s: 0.2, t: -92, L: [98, 106, 45], R: [80, 96, 20], A: [262, 200], B: [-20, 20], ra: 130, x: 124, hy: 66, b: [162, 196] },
        {
          n: "Impatto",
          s: 0.1,
          t: -78,
          L: [106, 114, 65],
          R: [92, 100, 50],
          A: [284, 284],
          B: [70, 80],
          ra: 286,
          x: 134,
          hy: 70,
          b: [174, 186],
          tx: "Colpisci nel punto più alto che riesci a raggiungere, un po' davanti a te.",
          m: "pettorale, dorsale, rotatori della spalla"
        },
        {
          n: "Finale",
          s: 0.28,
          t: -48,
          L: [118, 172, 85],
          R: [52, 92, 0],
          A: [420, 470],
          B: [130, 120],
          ra: 480,
          x: 176,
          b: [338, 98],
          tx: "Atterri sul piede davanti, dentro il campo. La racchetta finisce sul fianco opposto.",
          m: "quadricipite, che frena"
        }
      ]
    },
    {
      n: "Dritto",
      w: 330,
      tl: "tennis",
      br: 5,
      sf: "<path d=\"M322 96V160\" stroke-width=\"3\"/>",
      k: [
        {
          n: "Attesa",
          t: -72,
          L: [64, 112, 0],
          R: [70, 114, 0],
          A: [58, 2],
          B: [52, -4],
          ra: -18,
          x: 110,
          b: [318, 82],
          tx: "Ginocchia piegate, peso sugli avampiedi, racchetta al centro.",
          m: "quadricipiti e polpacci"
        },
        {
          n: "Apertura",
          s: 0.4,
          t: -92,
          L: [96, 112, 0],
          R: [64, 91, 0],
          A: [172, 156],
          B: [18, 8],
          ra: 196,
          x: 108,
          b: [226, 62],
          tx: "Girano prima le spalle, poi va indietro la racchetta. La mano libera indica la palla.",
          m: "obliqui"
        },
        { s: 0.16, t: -90, L: [123, 97, 30], R: [79, 89, 0], A: [104, 72], B: [70, 40], ra: 92, x: 118, b: [196, 58] },
        {
          n: "Impatto",
          s: 0.1,
          t: -86,
          L: [127, 103, 45],
          R: [82, 89, 0],
          A: [38, 12],
          B: [120, 100],
          ra: 4,
          x: 124,
          b: [186, 74],
          tx: "La palla è davanti al corpo, all'altezza del bacino. Il polso resta fermo.",
          m: "pettorale, deltoide, avambraccio"
        },
        {
          n: "Finale",
          s: 0.3,
          t: -84,
          L: [116, 132, 60],
          R: [78, 90, 0],
          A: [-46, -142],
          B: [150, 130],
          ra: -150,
          x: 130,
          b: [330, 96],
          ba: 16,
          tx: "La racchetta sale e finisce sopra la spalla opposta: è così che nasce la rotazione.",
          m: "tutto il busto accompagna"
        }
      ]
    }
  ],
  fond: [
    ["Impugnatura e posizione", "Racchetta davanti al corpo, ginocchia piegate, peso sugli avampiedi.", "Aspettare con i talloni a terra."],
    ["Dritto", "Ruota le spalle, impatto davanti al corpo, finale alto sopra la spalla opposta.", "Colpire in ritardo, con la palla accanto al fianco."],
    ["Rovescio", "A una o a due mani: spalle girate presto, braccio che si distende verso il bersaglio.", "Usare solo il polso."],
    ["Volée", "Gesto corto davanti al viso, come fermare la palla.", "Fare un'apertura ampia."],
    ["Servizio", "Lancio di palla alto e davanti, colpisci nel punto più alto possibile.", "Lancio di palla dietro la testa."]
  ],
  ruo: {
    t: "Gli stili di gioco",
    v: [
      ["Attaccante da fondo", "Colpi potenti e profondi: cerca il vincente dopo pochi scambi."],
      ["Contrattaccante", "Corre molto, sbaglia poco e fa sbagliare l'altro."],
      ["Giocatore di rete", "Serve o attacca e chiude al volo: accorcia i punti."],
      ["A tutto campo", "Cambia stile secondo l'avversario e la superficie."],
      ["In doppio", "Un compagno serve, l'altro presidia la rete: si vince al centro del campo."]
    ]
  },
  tat: {
    t: "Tattica",
    v: [
      ["In diagonale hai più margine", "La rete è più bassa al centro e il campo è più lungo: la diagonale è il colpo più sicuro. Il lungolinea serve quando hai tempo."],
      ["Servizio più uno", "Il servizio non deve per forza essere un punto: serve ad avere una palla facile subito dopo."],
      ["Il centro non è sempre il centro", "Dopo ogni colpo torna a metà tra i due angoli che l'altro può raggiungere, non sulla riga centrale."],
      ["Tre cose da cambiare", "Se perdi gli scambi cambia altezza, rotazione o ritmo, prima di provare a tirare più forte."],
      ["Gioca il punteggio", "Sul 40-0 puoi rischiare, sul 30 pari no: scegli il colpo in base a quello che costa un errore."]
    ]
  },
  sch: [
    {
      n: "Apri il campo e chiudi dall'altra parte",
      c: "tennis",
      g: { A: [-0.4, 5.6], x: [24.2, 5.6] },
      b: "A",
      st: [
        { tx: "Diagonale profonda e larga: l'avversario deve uscire dal campo per arrivarci.", m: { x: [24.4, 1.6] }, b: [23, 1.9], s: 1.2 },
        {
          tx: "Risponde come può, spesso più corto e al centro. Tu sei tornato vicino al centro e avanzi.",
          m: { A: [2.6, 5.2], x: [24.2, 3] },
          b: "A",
          s: 1.3
        },
        { tx: "Secondo colpo dalla parte rimasta vuota, anche senza tirare forte.", m: { x: [23.8, 6.4] }, b: [21.4, 8.9], s: 1 }
      ]
    },
    {
      n: "Servizio più uno",
      c: "tennis",
      g: { A: [-0.4, 6.2], x: [24.4, 3.4] },
      b: "A",
      st: [
        { tx: "Servizio esterno: la palla rimbalza vicino alla riga e scappa verso fuori.", m: { x: [23.8, 1.2] }, b: [17.4, 1.8], s: 1 },
        { tx: "La risposta è in allungo. Chi serve ha già fatto due passi avanti.", m: { A: [3, 6] }, b: "A", s: 1.1 },
        { tx: "Il colpo dopo il servizio va nello spazio vuoto: era deciso prima ancora di servire.", m: { x: [23.6, 5] }, b: [21.6, 9], s: 0.9 }
      ]
    },
    {
      n: "Dove torni dopo il colpo",
      c: "tennis",
      g: { A: [0.2, 9.2], x: [24.2, 5.6] },
      b: "A",
      st: [
        {
          tx: "Hai giocato in diagonale: ti basta tornare poco sotto il centro. Da lì copri tutti e due gli angoli che lui può raggiungere.",
          m: { A: [-0.4, 6.3], x: [23.9, 1.9] },
          b: [22.8, 1.9],
          s: 1.4
        },
        { tx: "Rivediamo il colpo dall'inizio: stessa posizione, ma questa volta giochi lungolinea.", m: { A: [0.2, 9.2], x: [24.2, 5.6] }, b: "A", s: 1.1 },
        {
          tx: "Ora il punto giusto è oltre il centro: devi correre quasi il doppio. Ecco perché il lungolinea si gioca quando hai tempo.",
          m: { A: [-0.4, 4.7], x: [23.9, 9] },
          b: [22.8, 9],
          s: 1.4
        }
      ]
    }
  ],
  cor: {
    p: [3, 4, 3, 3, 5, 4],
    e: "Un punto dura in media meno di dieci secondi e la pausa è da tre a cinque volte più lunga. Lo scatto usa i fosfati, il recupero usa il sistema aerobico: servono tutti e due, per ore.",
    m: [
      ["Spinta e frenata", "quadricipiti, glutei, polpacci"],
      ["Rotazione", "obliqui, che caricano ogni dritto e rovescio"],
      ["Servizio", "gran pettorale, gran dorsale, rotatori della spalla"],
      ["Presa", "flessori ed estensori dell'avambraccio"]
    ],
    d: [
      "Nel tennis agonistico il rapporto tra lavoro e pausa va da 1:3 a 1:5. La fatica riduce molto la precisione dei colpi.",
      "Kovacs, Sports Medicine, 2007",
      "10.2165/00007256-200737030-00001"
    ]
  },
  inf: [
    ["Gomito del tennista", "I tendini esterni del gomito reggono più colpi di quanti ne sanno sopportare: impugnatura troppo stretta, rovescio in ritardo.", "Esercizi lenti per l'avambraccio, impatto davanti al corpo, corde non troppo tese."],
    ["Spalla", "Il servizio ripete centinaia di volte lo stesso gesto violento.", "Elastici per i rotatori prima di giocare, pochi servizi al massimo all'inizio."],
    ["Caviglia", "Arresti laterali e palline a terra.", "Scarpe con tenuta laterale, palline sempre raccolte, equilibrio su un piede."]
  ],
  ris: [
    ["2 min", "Corsa intorno al campo, passi laterali, passi incrociati."],
    ["2 min", "Mobilità di spalle, polsi, anche."],
    ["3 min", "Palleggio breve nel rettangolo di battuta, controllando la palla."],
    ["3 min", "Scambio da fondo in diagonale, poi dieci servizi a metà forza."]
  ],
  prog: [
    {
      t: "Racchetta e palla",
      ob: "Controllare il contatto",
      es: ["Palleggi verso l'alto e verso il basso, alternando i lati", "Palla in equilibrio camminando e in slalom"],
      ok: "Fai 20 palleggi alternando dritto e rovescio."
    },
    {
      t: "Mini tennis",
      ob: "Scambiare nel rettangolo di battuta",
      es: ["Palle morbide, scambio cooperativo a coppie", "Conta gli scambi senza errore"],
      ok: "Scambio di 15 colpi."
    },
    {
      t: "Muoviti e colpisci",
      ob: "Arrivare bene sulla palla",
      es: ["Un compagno lancia a destra e a sinistra, tu torni sempre al centro", "Passi piccoli prima dell'impatto"],
      ok: "Colpisci 8 palle su 10 con i piedi fermi."
    },
    {
      t: "Direzione e profondità",
      ob: "Scegliere dove mandare la palla",
      es: ["Bersagli nei quattro angoli", "Scambio solo in diagonale, poi solo lungolinea"],
      ok: "Metti in zona 6 palle su 10."
    },
    {
      t: "Servi e gioca il punto",
      ob: "Usare le regole e la tattica",
      es: ["Servizio dal basso, poi dall'alto da metà campo", "Tie-break con arbitro"],
      ok: "Metti in campo una seconda di servizio su due."
    }
  ],
  ese: [
    {
      n: "Scambio record",
      org: "a coppie",
      q: "3 volte 2 minuti",
      c: "Quanti colpi di fila riuscite a fare? Se la palla cade si riparte da zero.",
      f: "Due rimbalzi permessi.",
      d: "Solo oltre la linea del servizio."
    },
    {
      n: "Re del campo",
      org: "gruppi di 4",
      q: "10 minuti",
      c: "Chi vince due punti di fila resta nel lato del re. Gli altri ruotano.",
      f: "Campo ridotto.",
      d: "Il re gioca solo in diagonale."
    },
    {
      n: "Apri il campo",
      org: "a coppie",
      q: "10 punti",
      c: "Un punto normale vale 1. Se lo fai dopo aver spostato l'avversario fuori dalla riga laterale vale 3.",
      f: "Bersagli a terra per aiutarti.",
      d: "Limite di 6 colpi."
    },
    {
      n: "Lancio e corsa",
      org: "gruppi di 3",
      q: "8 palle a testa",
      c: "Uno lancia corto e lungo, l'altro raggiunge, colpisce e recupera la posizione. Il terzo raccoglie.",
      f: "Palle con ritmo più lento.",
      d: "Chiudi con una volée."
    },
    {
      n: "La zona proibita",
      org: "a coppie",
      q: "partite a 10",
      c: "Una fascia di due metri a centro campo non vale: la palla deve rimbalzare oltre. Impari a giocare profondo.",
      f: "Fascia di un metro.",
      d: "Vale solo l'ultimo metro."
    },
    {
      n: "Tre colpi e chiudi",
      org: "a coppie",
      q: "8 azioni a testa",
      c: "Dritto profondo, avvicinamento, volée. Chi difende rimanda e basta.",
      f: "Palla lanciata con la mano.",
      d: "Chi difende può passare."
    },
    {
      n: "Doppio in movimento",
      org: "gruppi di 4",
      q: "10 minuti",
      c: "In coppia legati da un elastico lungo tre metri tenuto in mano: vi spostate insieme.",
      f: "Solo spostamenti senza palla.",
      d: "Partita a 7 punti."
    },
    {
      n: "Servizio in tre zone",
      org: "a gruppi",
      q: "12 servizi",
      c: "Esterno, al corpo, al centro: dichiara la zona prima di servire. Tre punti se la prendi.",
      f: "Dal basso.",
      d: "Seconda palla che vale doppio."
    }
  ],
  per: {
    t: "Percorso della racchetta",
    mat: "racchette, palle morbide, coni, cerchi",
    tempo: "3 minuti per stazione",
    st: [
      ["Slalom", "Palla in equilibrio tra i coni."],
      ["Muro", "Dritto e rovescio contro il muro."],
      ["Bersagli", "Mira a quattro cerchi a terra."],
      ["Volée", "A coppie, senza far rimbalzare."],
      ["Servizio", "Lancio di palla e impatto da metà campo."],
      ["Rapidità", "Spostamenti laterali tra due coni e ritorno al centro."]
    ]
  },
  mod: [
    ["Racchetta e palla", "Palleggi, equilibrio, primi scambi senza rete.", "Venti palleggi alternando i lati."],
    ["Mini tennis", "Scambio cooperativo nel rettangolo di battuta.", "Scambi di dieci colpi."],
    ["Dritto e rovescio", "Spalle girate, impatto davanti, finale alto.", "Sette palle su dieci oltre la rete e dentro."],
    ["Muoversi", "Lancio a destra e sinistra, ritorno al centro, piccoli passi.", "Arrivi fermo sulla palla."],
    ["Servire e rispondere", "Servizio dal basso, poi dall'alto da metà campo.", "Un servizio valido su due."],
    ["Torneo a tempo", "Partite di sei minuti, un giocatore arbitra e segna. Chi vince sale di un campo.", "Sai tenere il punteggio ad alta voce."]
  ],
  casi: [
    ["La palla di servizio tocca il nastro ed entra nel rettangolo giusto. Che cosa dici?", "Let: si ripete quel servizio, senza contarlo come errore."],
    ["Una giocatrice colpisce al volo una palla che stava andando fuori e la manda in rete. Di chi è il punto?", "Dell'avversario: se la tocchi, la palla è in gioco."],
    ["Sul 40 pari vinci un punto. Hai vinto il game?", "No, sei in vantaggio. Ti serve il punto dopo."]
  ],
  qz: [
    ["Perché la diagonale è il colpo più sicuro?", ["La rete è più bassa e il campo è più lungo", "La palla viaggia più lenta", "L'avversario non può correre in diagonale", "Il regolamento dà un margine in più"], 0, "Al centro la rete è 16 centimetri più bassa che ai pali e la diagonale è più lunga del lungolinea."],
    ["Che cosa fa una palla in top spin?", ["Resta sospesa più a lungo e poi rallenta", "Curva di lato verso il corridoio", "Scende più in fretta e rimbalza alta", "Rimbalza bassa e scivola via"], 2, "La rotazione in avanti crea una forza verso il basso: è l'effetto Magnus."],
    ["Sei a sinistra del campo dopo aver colpito in diagonale. Dove ti metti?", ["Esattamente sulla riga centrale", "Subito sotto la rete, al centro", "Fermo dove hai colpito, per risparmiare", "Un po' a sinistra del centro"], 3, "Conta la metà degli angoli possibili dell'avversario, che dipende da dove colpisce lui."],
    ["Quanto dura in media un punto nel tennis agonistico?", ["Meno di dieci secondi", "Circa trenta secondi", "Un minuto intero", "Due o tre minuti"], 0, "Gli studi indicano punti brevi e pause da tre a cinque volte più lunghe."],
    ["Sul 6 pari in un set si gioca", ["un ultimo game, che decide il set", "il tie-break a 7 punti con due di vantaggio", "un tie-break a 5 punti, senza bisogno di vantaggio", "finché uno dei due non arriva a 10 game"], 1, "Si arriva a 7 punti, ma servono sempre due punti di differenza."],
    ["La palla tocca il soffitto in palestra e poi cade in campo. Che cosa decidi?", ["Il punto continua normalmente", "Si ripete sempre lo scambio", "Punto perso per chi l'ha colpita", "Punto vinto per chi l'ha colpita"], 2, "Se la palla in gioco tocca una struttura fissa prima di rimbalzare in campo, chi l'ha colpita perde il punto."]
  ],
  oss: [
    "Gira le spalle prima che la palla rimbalzi.",
    "Colpisce davanti al corpo.",
    "Torna in posizione dopo ogni colpo.",
    "Sceglie dove mandare la palla e non solo di rimandarla.",
    "Chiama le palle con onestà e tiene il punteggio."
  ],
  sto: [
    ["XII-XIII secolo", "In Francia si gioca alla jeu de paume, con il palmo della mano. In Italia si chiama pallacorda."],
    ["1789", "I deputati del Terzo Stato giurano di dare una Costituzione alla Francia: si riuniscono in una sala da pallacorda di Versailles."],
    ["1877", "Primo torneo di Wimbledon."],
    ["1973", "Billie Jean King batte Bobby Riggs nella «battaglia dei sessi». Nello stesso anno gli US Open danno premi uguali a donne e uomini."],
    ["1976", "L'Italia vince la Coppa Davis nel Cile di Pinochet, dopo un acceso dibattito politico sulla partecipazione."],
    ["2023-2026", "L'Italia vince quattro Coppe Davis di fila: dal 1972 non ci era riuscita nessuna nazionale."]
  ],
  gen: [
    ["Jannik Sinner", "Altoatesino. Nel giugno 2024 è il primo italiano numero uno del mondo; nel 2025 è anche il primo a vincere il singolare di Wimbledon."],
    ["Sara Errani e Jasmine Paolini", "Romagnola e toscana: a Parigi, nel 2024, vincono in doppio il primo oro olimpico del tennis italiano."],
    ["Arthur Ashe", "Nel 1975 è il primo nero a vincere il singolare maschile di Wimbledon. Usa la sua fama per combattere la segregazione razziale in Sudafrica."]
  ],
  ada: "Nel tennis in carrozzina la palla può fare due rimbalzi, e il secondo può essere anche fuori dal campo. Tutto il resto è uguale. Esiste anche il tennis per ciechi, con una palla che suona.",
  lega: [
    ["Storia", "Il Giuramento della Pallacorda, 20 giugno 1789, e il dipinto di David."],
    ["Fisica", "Effetto Magnus: perché una palla in top spin scende più in fretta."],
    ["Educazione civica", "Cile 1976: lo sport può restare fuori dalla politica?"]
  ],
  temi: ["le-capacita-coordinative", "psicologia-dello-sport", "i-metabolismi-energetici"],
  fonti: ["ITF, Rules of Tennis", "Federazione Italiana Tennis e Padel, Regolamento tecnico", "Kovacs, Sports Medicine (2007)"]
};
