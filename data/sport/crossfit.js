/* CrossFit e allenamento funzionale — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).crossfit = {
  id: "crossfit",
  tipo: "i",
  n: "CrossFit e allenamento funzionale",
  col: "#46505E",
  campo: "crossfit",
  fr: "Movimenti vari, intensità alta, punteggio alla lavagna.",
  tg: ["chiuso", "resistenza", "forza", "gruppo"],
  idea: "Si mescolano tre famiglie di esercizi: resistenza (corsa, vogatore, corda), corpo libero (trazioni, piegamenti, burpee) e pesi. Ogni allenamento ha un formato e un risultato, così il confronto è immediato. L'intensità però è relativa: ognuno usa carichi ed esercizi adatti a sé.",
  num: [
    ["3", "le famiglie di esercizi: resistenza, corpo libero, pesi"],
    ["4", "i formati più usati: AMRAP, EMOM, a tempo, Tabata"],
    ["3", "allenamenti in tre settimane negli Open, aperti a tutti"],
    ["1-10", "la scala della fatica per regolare l'intensità"]
  ],
  mis: [
    ["Kettlebell", "4-8 kg per imparare, 16 e 24 kg nelle gare"],
    ["Scatola per i salti", "50 e 60 cm nelle gare; a scuola gradini da 20-30 cm"],
    ["Palla medica", "6 e 9 kg nelle gare; a scuola 2-3 kg"],
    ["Corda", "singoli o doppi giri per salto"],
    ["Vogatore", "misura metri e calorie"],
    ["Lavagna e cronometro", "il risultato si scrive sempre, con il livello usato"]
  ],
  reg: [
    ["AMRAP", "Più giri o ripetizioni possibili in un tempo fissato."],
    ["EMOM", "Una serie all'inizio di ogni minuto. Il tempo che resta è recupero."],
    ["A tempo", "Il lavoro è fissato e vince chi finisce prima. C'è sempre un tempo massimo."],
    ["Tabata", "20 secondi di lavoro e 10 di pausa, per 8 volte: 4 minuti in tutto."],
    ["Ripetizione non valida", "Ogni esercizio ha uno standard, per esempio anca sotto il ginocchio nello squat. Se non lo rispetti il giudice dice «no rep» e la ripetizione si rifà."],
    ["Livelli", "Negli Open ogni allenamento ha tre versioni, dalla base alla completa. Adattare non è barare: è la regola."]
  ],
  scu: "Corde, step, palle mediche e il peso del corpo coprono tutti i formati. I pesi servono poco: a scuola l'intensità si regola con tempo, varianti e pause, non con i chili.",
  sic: "Prima la tecnica, poi la costanza, infine l'intensità. Fermati se la forma peggiora. Dopo allenamenti molto intensi, dolore fortissimo, muscoli gonfi e urine scure sono segnali per andare subito dal medico. Una o due sedute intense a settimana bastano.",
  glo: [
    ["AMRAP", "Più giri possibile in un tempo dato."],
    ["EMOM", "Ogni minuto, all'inizio del minuto, una serie."],
    ["Adattare", "Cambiare carico o esercizio per lavorare con la giusta intensità."],
    ["Ripetizione non valida", "In inglese no rep: non rispetta lo standard e si rifà."],
    ["Tempo massimo", "Il limite entro cui finire: in inglese time cap."],
    ["Fatica percepita", "Da 1 a 10, quanto ti sembra dura."],
    ["Densità", "Quanto lavoro fai in un certo tempo."],
    ["Transizione", "Il passaggio da un esercizio all'altro."]
  ],
  gst: [
    {
      n: "Burpee",
      w: 260,
      top: -34,
      k: [
        { n: "In piedi", t: -90, L: [90, 90, 0], A: [80, 70], pin: ["f", 96], tx: "Piedi larghi come il bacino. Respira.", m: "" },
        {
          n: "Mani a terra",
          s: 0.4,
          t: -14,
          c: 0,
          L: [22, 128, 20],
          A: [80, 88],
          pin: ["m", 150],
          tx: "Piega anche e ginocchia e appoggia le mani davanti ai piedi.",
          m: "quadricipiti e spalle"
        },
        {
          n: "Plank",
          s: 0.3,
          t: -22,
          c: -16,
          L: [156, 158, 100],
          A: [90, 90],
          pin: ["m", 150],
          tx: "I piedi vanno indietro. Il corpo è una linea: il bacino non cade.",
          m: "addominali e spalle"
        },
        {
          n: "Petto a terra",
          s: 0.3,
          t: -2,
          c: -10,
          L: [178, 180, 120],
          A: [168, 74],
          pin: ["m", 150],
          tx: "Scendi fino a toccare il pavimento con il petto: è lo standard.",
          m: "pettorali e tricipiti"
        },
        { s: 0.3, t: -22, c: -16, L: [156, 158, 100], A: [90, 90], pin: ["m", 150] },
        {
          n: "Rientra",
          s: 0.3,
          t: -20,
          c: -6,
          L: [20, 128, 15],
          A: [76, 88],
          pin: ["m", 150],
          tx: "Riporta i piedi vicino alle mani, tutta la pianta a terra.",
          m: "addominali e flessori dell'anca"
        },
        {
          n: "Salta",
          s: 0.34,
          t: -90,
          L: [92, 94, 70],
          A: [-84, -88],
          x: 124,
          hy: 84,
          tx: "Distendi le anche e salta poco: due dita da terra bastano. Atterra morbido.",
          m: "glutei, quadricipiti, polpacci"
        },
        { s: 0.26, t: -86, L: [76, 104, 0], A: [40, 20], pin: ["f", 124] }
      ]
    },
    {
      n: "Swing con kettlebell",
      w: 230,
      tl: [{ d: "kettlebell", j: "mm" }],
      k: [
        {
          n: "Carica le anche",
          t: -22,
          c: -30,
          L: [62, 104, 0],
          A: [126, 128],
          ra: 134,
          pin: ["f", 96],
          tx: "Bacino indietro, schiena ferma, tibie quasi verticali. Il peso passa tra le gambe.",
          m: "ischiocrurali e glutei in allungamento"
        },
        {
          n: "Distendi",
          s: 0.32,
          t: -80,
          L: [84, 92, 0],
          A: [66, 64],
          ra: 60,
          pin: ["f", 96],
          tx: "Le anche scattano in avanti. È questa spinta che fa volare il peso.",
          m: "glutei"
        },
        {
          n: "In alto",
          s: 0.26,
          t: -92,
          L: [90, 90, 0],
          A: [4, 0],
          ra: -4,
          pin: ["f", 96],
          tx: "Il peso arriva all'altezza del petto da solo. Glutei e addome stretti, braccia rilassate.",
          m: "glutei e addominali"
        },
        {
          n: "Lascialo scendere",
          s: 0.32,
          t: -72,
          L: [80, 94, 0],
          A: [70, 68],
          ra: 66,
          pin: ["f", 96],
          tx: "Aspetta che le braccia tocchino il corpo, poi piegati sulle anche.",
          m: "ischiocrurali, che frenano"
        },
        { s: 0.3, t: -22, c: -30, L: [62, 104, 0], A: [126, 128], ra: 134, pin: ["f", 96] }
      ]
    }
  ],
  fond: [
    ["Squat a corpo libero", "Anca sotto il ginocchio, talloni a terra, petto alto.", "Accorciare il movimento quando sei stanco."],
    ["Spinta sopra la testa", "Piccola piegata, distensione rapida delle gambe, poi le braccia.", "Inarcare la schiena."],
    ["Swing con kettlebell", "Il movimento parte dalle anche, le braccia accompagnano.", "Farlo diventare uno squat."],
    ["Burpee", "Petto a terra, piedi sotto il bacino, salto con anche distese.", "Partire troppo veloce."],
    ["Gestione del ritmo", "Dividi le serie prima di essere sfinito: 5+5 costa meno di 8+2.", "Fare tutto di fila nel primo giro."]
  ],
  ruo: {
    t: "I movimenti più usati",
    v: [
      ["Squat e spinta", "Con un peso leggero: scendi, sali e continua sopra la testa."],
      ["Palla al muro", "Squat e lancio della palla medica verso un bersaglio alto."],
      ["Salita sulla scatola", "Un passo o un salto; si scende sempre camminando."],
      ["Corda", "Coordinazione e polpacci: poche decine di secondi bastano."],
      ["Trasporti", "Camminare con un peso per mano: presa, addome, postura."],
      ["Vogatore", "Gambe, poi busto, poi braccia. Al ritorno l'ordine è inverso."]
    ]
  },
  tat: {
    t: "Strategia",
    v: [
      ["Parti all'80%", "Il primo giro sembra sempre facile. Chi parte al massimo paga dal terzo."],
      ["Fraziona prima di cedere", "Cinque più cinque con tre respiri in mezzo costa meno di otto più due con venti secondi fermo."],
      ["Taglia i tempi morti", "Spesso si vince nelle transizioni: attrezzi vicini, magnesite pronta, ordine deciso prima."],
      ["Respira con un ritmo", "Uno sbuffo per ogni ripetizione: se perdi il ritmo, rallenta."],
      ["Scegli il livello giusto", "Un buon livello è quello con cui finisci nel tempo previsto senza rovinare la tecnica."]
    ]
  },
  cor: {
    p: [4, 4, 5, 3, 4, 3],
    e: "Negli allenamenti da 5 a 15 minuti la frequenza resta alta quasi sempre: lavorano insieme glicolisi e sistema aerobico. Per questo il recupero tra le sedute conta quanto le sedute.",
    m: [
      ["Squat, salti, vogatore", "quadricipiti, glutei, polpacci"],
      ["Trazioni e trasporti", "dorso, bicipiti, avambracci"],
      ["Spinte", "spalle, pettorali, tricipiti"],
      ["Tronco", "addominali e schiena, in ogni esercizio"]
    ],
    d: [
      "Le aree più colpite dagli infortuni sono spalla (26%), schiena (24%) e ginocchio (18%). Il rischio cresce senza un tecnico che segua.",
      "Rodríguez e altri, The Physician and Sportsmedicine, 2022",
      "10.1080/00913847.2020.1864675"
    ]
  },
  inf: [
    ["Spalla", "Movimenti sopra la testa fatti di fretta.", "Mobilità prima, carichi leggeri, stop quando il gesto cambia."],
    ["Schiena", "Swing e stacchi con la schiena curva da stanchi.", "Movimento dalle anche. Quando non riesci più a tenerla ferma, passa a un esercizio facile."],
    ["Troppo, troppo presto", "Sfide lunghissime dopo mesi di pausa possono distruggere fibre muscolari.", "Aumenta la durata piano. Urine scure e dolore fortissimo: medico, subito."]
  ],
  ris: [
    ["2 min", "Corda o corsa sul posto con cambi di ritmo."],
    ["3 min", "Mobilità di anche, caviglie, spalle."],
    ["3 min", "Gli esercizi del giorno, lenti, cinque ripetizioni ciascuno."],
    ["2 min", "Un giro di prova alla velocità prevista."]
  ],
  prog: [
    {
      t: "Impara gli standard",
      ob: "Riconoscere una ripetizione valida",
      es: ["Uno esegue 10 squat, l'altro dice «valida» o «no»", "Lo stesso con piegamenti e burpee"],
      ok: "Esecutore e giudice danno lo stesso numero."
    },
    {
      t: "Muoviti bene da fresco",
      ob: "Tecnica dei gesti nuovi",
      es: ["Swing e spinta sopra la testa con attrezzi leggeri", "Serie da 5 con pausa completa"],
      ok: "5 ripetizioni identiche."
    },
    {
      t: "Prova l'EMOM",
      ob: "Tecnica con poca fatica",
      es: ["8 minuti: 5 squat e 5 piegamenti ogni minuto", "Se ti restano meno di 20 secondi di recupero togli una ripetizione"],
      ok: "L'ultimo minuto è uguale al primo."
    },
    {
      t: "Passa all'AMRAP",
      ob: "Trovare un ritmo sostenibile",
      es: ["8 minuti con tre esercizi facili", "Scrivi il tempo di ogni giro"],
      ok: "Tra il giro più veloce e il più lento ci sono meno di 15 secondi."
    },
    {
      t: "Sfida di squadra",
      ob: "Strategia e adattamento",
      es: ["In tre, lavora uno alla volta: decidete voi i cambi", "Ogni squadra sceglie il livello di ognuno"],
      ok: "Tutti hanno lavorato con lo stesso sforzo percepito."
    }
  ],
  ese: [
    {
      n: "Cindy scolastica",
      org: "a coppie, uno conta",
      q: "8 minuti",
      c: "3 trazioni orizzontali, 6 piegamenti, 9 squat: quanti giri completi?",
      f: "Piegamenti con mani su un rialzo.",
      d: "10 minuti."
    },
    {
      n: "Carta dopo carta",
      org: "gruppi di 4",
      q: "un mazzo in 12 minuti",
      c: "Ogni seme è un esercizio, il numero sono le ripetizioni. Le figure valgono 10.",
      f: "Mezzo mazzo.",
      d: "Le figure sono 10 secondi di corsa per tutti."
    },
    {
      n: "Giudice severo",
      org: "a coppie",
      q: "3 volte 1 minuto",
      c: "Il giudice annulla ogni ripetizione fuori standard e spiega perché in due parole.",
      f: "Un esercizio solo.",
      d: "Due esercizi alternati."
    },
    {
      n: "Staffetta a tempo",
      org: "squadre da 3",
      q: "100 squat, 60 piegamenti, 600 m",
      c: "Divideteli come volete, lavora uno alla volta. Vince chi finisce prima con ripetizioni valide.",
      f: "Metà del lavoro.",
      d: "I 600 metri si corrono insieme."
    },
    {
      n: "Dadi",
      org: "gruppi di 5",
      q: "10 minuti",
      c: "Un dado sceglie l'esercizio, l'altro le ripetizioni (per due). Tutti insieme, chi finisce aiuta a contare.",
      f: "Ripetizioni non raddoppiate.",
      d: "Ogni sei si aggiungono 100 metri di corsa."
    },
    {
      n: "Scala al minuto",
      org: "individuale",
      q: "fino a 10 minuti",
      c: "Primo minuto una ripetizione, secondo due, e così via. Ti fermi quando non stai più nel minuto.",
      f: "Un esercizio facile.",
      d: "Due esercizi insieme."
    },
    {
      n: "Tu corri, io lavoro",
      org: "a coppie",
      q: "4 giri",
      c: "Uno corre 200 metri, l'altro accumula squat finché torna. Poi si cambia.",
      f: "100 metri.",
      d: "Burpee al posto degli squat."
    },
    {
      n: "Un mese dopo",
      org: "individuale",
      q: "8 minuti",
      c: "Ripeti un allenamento già fatto con lo stesso livello. Confronta giri e fatica percepita.",
      f: "Stesso numero di giri con meno fatica.",
      d: "Un livello più alto."
    }
  ],
  per: {
    t: "Circuito Tabata",
    mat: "kettlebell o manubri leggeri, corde, step, tappetini",
    tempo: "20 secondi di lavoro, 10 di recupero, 4 giri",
    st: [
      ["Squat", "Anca sotto il ginocchio."],
      ["Piegamenti", "O con mani su un rialzo."],
      ["Corda", "Ritmo costante."],
      ["Salita sul gradino", "Gamba distesa in alto."],
      ["Mountain climber", "Bacino fermo."],
      ["Plank", "Respira."]
    ]
  },
  mod: [
    ["Gli standard", "Squat, piegamenti, burpee: valida o non valida.", "Esecutore e giudice contano lo stesso numero."],
    ["Tecnica con attrezzi", "Swing, spinta, palla al muro con pesi leggeri.", "Cinque ripetizioni uguali."],
    ["Ogni minuto", "EMOM: lavoro e recupero.", "L'ultimo minuto è uguale al primo."],
    ["Quanti giri?", "AMRAP di otto minuti, tempo di ogni giro.", "I giri variano di pochi secondi."],
    ["Progetta tu", "Ogni gruppo scrive un allenamento con tre livelli.", "È adatto a tutti."],
    ["Sfida di squadra", "Tre squadre, tre formati, giudici a rotazione.", "Le ripetizioni sono tutte valide."]
  ],
  casi: [
    ["In un AMRAP un'atleta fa 5 giri e altri 8 squat. Come scrivi il punteggio?", "5 giri più 8 ripetizioni."],
    ["Nel burpee il petto non tocca terra. Conti la ripetizione?", "No rep: si rifà."],
    ["Un compagno usa un carico più leggero e finisce prima di te. Ha vinto?", "Dipende dalla categoria: si confronta solo chi ha fatto la stessa versione. Il confronto migliore è con il tuo risultato di un mese fa."]
  ],
  qz: [
    ["In un AMRAP di 8 minuti conviene", ["partire al massimo e poi vedere", "riposare solo nell'ultimo minuto", "tenere giri quasi uguali", "finire il prima possibile"], 2, "Il tempo è fisso: vince chi mantiene un ritmo costante."],
    ["Un Tabata dura in tutto", ["4 minuti", "8 minuti", "12 minuti", "20 minuti"], 0, "Otto volte 20 secondi di lavoro e 10 di pausa."],
    ["Nello swing con kettlebell la spinta viene", ["dalle spalle, che alzano il peso", "dalle braccia, che tirano", "dai polpacci, con un salto", "dalle anche, che si distendono"], 3, "Le braccia accompagnano: se le senti lavorare, stai sollevando invece di oscillare."],
    ["Un compagno usa un livello più facile e tu quello completo. Chi ha fatto meglio?", ["Chi ha finito prima, perché conta solo il tempo", "Dipende: si confrontano solo versioni uguali", "Chi ha usato più peso, anche se è arrivato dopo", "Chi ha fatto più ripetizioni, in qualsiasi versione"], 1, "Per questo sulla lavagna si scrive anche il livello."],
    ["Quale segnale dopo un allenamento richiede subito il medico?", ["Muscoli un po' indolenziti il giorno dopo", "Fame più del solito", "Urine scure e dolore fortissimo", "Sonno profondo la notte"], 2, "Può indicare un danno muscolare importante, la rabdomiolisi."],
    ["Quale fattore aumenta il rischio di infortunio?", ["Allenarsi senza un tecnico che segua", "Scegliere varianti più facili del lavoro", "Scaldarsi per più di dieci minuti", "Segnare carichi e risultati ogni volta"], 0, "Lo indicano le ricerche insieme a infortuni precedenti e gare."]
  ],
  oss: [
    "Mantiene la tecnica anche quando è stanco.",
    "Rispetta lo standard di ogni ripetizione.",
    "Sceglie un livello adatto e lo dichiara.",
    "Gestisce il ritmo, senza partire troppo forte.",
    "Conta con onestà e incoraggia gli altri."
  ],
  sto: [
    ["1996", "Il giapponese Izumi Tabata pubblica lo studio su sforzi di 20 secondi e pause di 10: migliorano sia il sistema aerobico sia quello anaerobico."],
    ["2000", "In California Greg Glassman e Lauren Jenai fondano CrossFit. Oggi è un marchio registrato con palestre affiliate in tutto il mondo."],
    ["2007", "Prima edizione dei CrossFit Games, in un ranch californiano con poche decine di atleti."],
    ["2011", "Nascono gli Open: chiunque può partecipare dalla propria palestra."]
  ],
  gen: [
    ["Kenneth Cooper", "Medico dell'aeronautica americana. Nel 1968 pubblica «Aerobics» e convince milioni di persone a misurare la propria resistenza: il suo test di 12 minuti si usa ancora."],
    ["Tia-Clair Toomey", "Australiana, vince i CrossFit Games più volte di chiunque altro. Nel 2016 partecipa anche ai Giochi di Rio nella pesistica."]
  ],
  ada: "Negli Open esistono categorie per atleti con amputazioni, disabilità visive, neuromuscolari o in carrozzina, con esercizi adattati e la stessa struttura. L'idea di fondo è quella della disciplina: cambia il movimento, resta lo stimolo.",
  lega: [
    ["Matematica", "Densità di lavoro: ripetizioni al minuto. Confronta due strategie con lo stesso totale."],
    ["Inglese", "Sigle e comandi: AMRAP, EMOM, no rep, time cap."],
    ["Economia", "Un metodo di allenamento che diventa un marchio: affiliazioni, corsi, abbigliamento."]
  ],
  temi: ["i-metabolismi-energetici", "teoria-dellallenamento", "le-capacita-condizionali"],
  fonti: [
    "CrossFit Games, Rulebook e schede degli Open 2026",
    "Tabata e altri, Medicine and Science in Sports and Exercise (1996)",
    "Rodríguez e altri, The Physician and Sportsmedicine (2022)"
  ]
};
