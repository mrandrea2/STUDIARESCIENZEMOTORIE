/* Rugby e tag rugby — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).rugby = {
  id: "rugby",
  tipo: "s",
  n: "Rugby e tag rugby",
  col: "#1C6335",
  campo: "rugby",
  fr: "Si avanza passando la palla all'indietro.",
  tg: ["aperto", "palla", "contatto", "resistenza", "gruppo", "forza"],
  idea: "Per portare avanti la palla devi correre con lei: con le mani si passa solo all'indietro. Chi non ha la palla deve quindi stare dietro al portatore e sostenerlo. A scuola si gioca al tag o al tocco: niente placcaggi, stesse idee.",
  num: [
    ["15 o 7", "giocatori, due tempi da 40 o da 7 minuti"],
    ["5 punti", "la meta, più 2 con la trasformazione"],
    ["3 punti", "calcio di punizione e drop"],
    ["6 tocchi", "nel touch, poi la palla passa agli altri"]
  ],
  mis: [
    ["Campo", "fino a 100 × 70 m, più le aree di meta"],
    ["Porte ad H", "pali a 5,60 m, traversa a 3 m"],
    ["Pallone", "ovale, lungo 28-30 cm, 410-460 g"],
    ["Rugby a 7", "stesso campo, metà giocatori, due tempi da 7 minuti"],
    ["Touch", "campo 70 × 50 m, sei contro sei"],
    ["Tag a scuola", "campo 40 × 25 m, cintura con due nastri"],
    ["Protezioni", "paradenti sempre nel rugby con contatto"]
  ],
  reg: [
    ["Passaggio", "Con le mani la palla può andare solo di lato o indietro. Se va avanti si riparte con una mischia per gli altri."],
    ["Meta", "Schiacci la palla a terra oltre la linea di meta, con controllo."],
    ["In avanti", "Se la palla ti scappa in avanti dalle mani, perdi il possesso."],
    ["Fuorigioco", "Chi è davanti al compagno con la palla non può partecipare al gioco."],
    ["Tag rugby", "Ogni giocatore ha due nastri alla cintura. Strappare un nastro vale come placcaggio: chi ha la palla si ferma e passa."],
    ["Touch", "Sei contro sei. Al tocco chi ha la palla la fa rotolare tra i piedi, i difensori arretrano di 7 metri. Dopo sei tocchi si cambia."]
  ],
  arb: [
    { n: "Vantaggio", d: "Braccio teso all'altezza della vita, verso chi non ha commesso il fallo.", b: { g: [42, 18], h: "d" } },
    { n: "Calcio di punizione", d: "Braccio teso e inclinato in alto, verso la squadra che calcia.", b: { g: [-34, -34], h: "d" } },
    { n: "Calcio libero", d: "Gomito piegato ad angolo retto: infrazione meno grave.", b: { g: [0, -90], h: "p" } },
    { n: "Meta", d: "Braccio dritto in alto e fischio.", b: { g: [-86, -90], h: "p" } },
    {
      n: "In avanti",
      d: "La mano aperta va avanti e indietro sopra la testa: palla caduta in avanti.",
      b: { g: [-78, -92], h: "p" },
      fr: [[62, -8, 80, -26, 100, -8, 1]]
    },
    {
      n: "Mischia",
      d: "Mani sopra la testa, dita che si toccano: le due squadre si legano.",
      a: { m: [53, -2], v: -1, h: "d", r: -40 },
      b: { m: [67, -2], v: 1, h: "d", r: -140 }
    }
  ],
  scu: "Tag o touch, su erba o in palestra, in cinque contro cinque. Se mancano le cinture vanno bene due strisce di stoffa infilate ai fianchi. Il primo giorno si parte dai giochi di rincorsa: la palla arriva dopo.",
  sic: "A scuola solo tag o touch. Se si insegna il placcaggio serve un tecnico e un terreno morbido, con progressione da in ginocchio. Dopo un colpo alla testa ci si ferma: niente ritorno in campo quel giorno.",
  glo: [
    ["Meta", "Schiacciare la palla a terra oltre la linea: 5 punti."],
    ["In avanti", "Palla persa o passata in avanti con le mani."],
    ["Mischia", "Otto contro otto legati, per contendere la palla dopo un errore leggero."],
    ["Touche", "Rimessa laterale tra due file di giocatori."],
    ["Placcaggio", "Portare a terra chi ha la palla, tenendolo con le braccia."],
    ["Sostegno", "I compagni pronti a ricevere vicino a chi porta la palla."],
    ["Vantaggio", "L'arbitro lascia giocare se la squadra che ha subito il fallo ne trae beneficio."],
    ["Terzo tempo", "L'incontro tra le due squadre dopo la partita."]
  ],
  gst: [
    {
      n: "Raccogli e riparti",
      w: 380,
      br: 0,
      tl: [{ d: "ovale", j: "mm" }],
      k: [
        {
          n: "Arriva",
          t: -66,
          L: [66, 104, 0],
          R: [114, 172, 90],
          A: [60, 20],
          B: [120, 70],
          x: 70,
          ap: [176, 8],
          tx: "Corri verso la palla e rallenta con passi piccoli negli ultimi metri.",
          m: ""
        },
        {
          n: "Abbassati",
          s: 0.4,
          t: -16,
          c: -4,
          L: [57, 98, 0],
          R: [98, 146, 60],
          A: [78, 84],
          B: [82, 88],
          x: 144,
          ap: [176, 8],
          tx: "Piede accanto alla palla, bacino basso, schiena piatta. Le due mani arrivano da dietro.",
          m: "quadricipiti, glutei, schiena in tenuta"
        },
        {
          n: "Raccogli",
          s: 0.25,
          t: -24,
          c: -20,
          L: [60, 105, 5],
          R: [96, 142, 55],
          A: [66, 28],
          B: [70, 30],
          x: 160,
          tx: "Porti la palla al petto prima di alzarti. Lo sguardo è già avanti.",
          m: "bicipiti e dorsali"
        },
        {
          n: "Spingi",
          s: 0.28,
          t: -48,
          L: [116, 128, 64],
          R: [22, 104, 10],
          A: [66, -6],
          B: [70, -4],
          x: 214,
          tx: "Riparti bassi e in spinta, con la palla ben stretta.",
          m: "glutei, quadricipiti, polpacci"
        },
        {
          n: "Due mani sulla palla",
          s: 0.34,
          t: -70,
          L: [66, 102, 0],
          R: [114, 174, 95],
          A: [66, -4],
          B: [70, -2],
          x: 296,
          tx: "In campo aperto torni ad avere due mani sulla palla: così puoi passare da entrambe le parti.",
          m: ""
        }
      ]
    },
    {
      n: "Passaggio laterale",
      w: 330,
      br: 0,
      tl: [{ d: "ovale", j: "mm" }],
      k: [
        {
          n: "Ricevi",
          t: -80,
          L: [78, 102, 0],
          R: [102, 116, 30],
          A: [150, 160],
          B: [140, 156],
          x: 110,
          tx: "Mani già rivolte verso chi ti passa la palla. Qui il compagno è a sinistra.",
          m: ""
        },
        {
          n: "Porta davanti",
          s: 0.35,
          t: -84,
          L: [88, 100, 0],
          R: [92, 104, 0],
          A: [104, 84],
          B: [96, 76],
          x: 122,
          tx: "La palla attraversa il corpo all'altezza dei fianchi. Continua a correre avanti.",
          m: "obliqui"
        },
        {
          n: "Accompagna",
          s: 0.22,
          t: -80,
          L: [100, 112, 25],
          R: [76, 98, 0],
          A: [34, 12],
          B: [28, 8],
          x: 134,
          tx: "Le braccia si allungano verso il compagno. Le spalle ruotano poco.",
          m: "deltoidi e dorsali"
        },
        {
          n: "Indica il bersaglio",
          s: 0.4,
          t: -78,
          L: [106, 122, 40],
          R: [68, 96, 0],
          A: [10, -4],
          B: [6, -8],
          x: 142,
          ap: [326, 78],
          tx: "Le dita finiscono puntate su chi riceve, che arriva da dietro: in partita la palla va sempre un po' indietro.",
          m: "avambracci"
        }
      ]
    }
  ],
  fond: [
    ["Presa", "Mani verso la palla, dita aperte, pollici vicini.", "Stringere la palla contro il petto prima di averla vista."],
    ["Passaggio laterale", "Mani ai lati, braccia che oscillano verso il compagno, finale con le dita che lo indicano.", "Lanciare dal petto come nel basket."],
    ["Corsa con la palla", "Due mani sulla palla, sguardo sullo spazio e non sull'uomo.", "Correre in diagonale verso la linea laterale."],
    ["Sostegno", "Dietro e di lato a chi porta, a distanza di passaggio.", "Stare sulla stessa linea del portatore."],
    ["Placcaggio (solo con un tecnico)", "Testa di lato, spalla contro le cosce, braccia che stringono.", "Testa davanti al corpo dell'altro."]
  ],
  ruo: {
    t: "I ruoli nel rugby a 15",
    v: [
      ["Prima linea", "Due piloni e un tallonatore: spinta in mischia."],
      ["Seconda e terza linea", "Saltano in touche, placcano, lottano sul pallone a terra."],
      ["Mediani", "Il mediano di mischia fa uscire la palla, l'apertura decide: passo, calcio, corsa."],
      ["Centri e ali", "Sfondano al centro o vincono in velocità all'esterno."],
      ["Estremo", "Ultimo difensore e primo contrattaccante."],
      ["Nel tag e nel touch", "Nessun ruolo fisso: tutti corrono, passano e segnano."]
    ]
  },
  tat: {
    t: "Tattica",
    v: [
      ["Avanzare, sostenere, continuare", "Sono i tre principi di ogni azione: chi ha la palla corre avanti, gli altri sono vicini, il gioco non si ferma."],
      ["Fissa il difensore", "Correndo verso di lui lo costringi a scegliere te. Il passaggio parte un attimo prima."],
      ["Profondità", "Chi riceve parte da dietro e arriva in velocità. Una linea piatta riceve da fermo."],
      ["Difesa in linea", "Si sale tutti insieme, guardando il proprio avversario. Uno solo davanti agli altri apre un buco."],
      ["Usa tutta la larghezza", "Se la difesa si stringe, lo spazio è fuori. Se si allarga, è in mezzo."]
    ]
  },
  sch: [
    {
      n: "Due contro uno",
      c: "rugby",
      z: [36, 6, 46, 34],
      g: { 1: [46, 18], 2: [43.5, 26], x: [60, 21] },
      b: "1",
      st: [
        { tx: "Corri dritto verso il difensore: deve pensare che terrai tu la palla.", m: { 1: [55, 20], 2: [52.5, 27.4], x: [58.6, 21] }, s: 1.4 },
        {
          tx: "Passa un attimo prima del contatto. Il compagno è un po' più indietro: in avanti non si può passare con le mani.",
          m: { 2: [54.2, 28] },
          b: "2",
          s: 0.8
        },
        { tx: "Riceve in velocità e lo spazio è aperto. Chi ha passato lo segue subito: è il primo sostegno.", m: { 1: [66, 22.6], 2: [72, 27] }, s: 1.4 }
      ]
    },
    {
      n: "La linea in profondità",
      c: "rugby",
      z: [30, 4, 54, 42],
      g: { 1: [44, 10], 2: [41, 17], 3: [38, 24], 4: [35, 31], xa: [58, 11], xb: [58, 18], xc: [58, 25] },
      b: "1",
      st: [
        {
          tx: "Ognuno parte più indietro di chi gli passerà la palla: così la riceve già in corsa.",
          m: { 1: [50, 10], 2: [47.6, 17], 3: [44.4, 24], 4: [41, 31], xa: [55, 11], xb: [55, 18], xc: [55, 25] },
          b: "2",
          s: 1.3
        },
        {
          tx: "Due mani, passaggio, e chi ha passato continua a correre per sostenere.",
          m: { 1: [51.6, 12], 2: [51, 17], 3: [49.4, 24], 4: [46.4, 31.4] },
          b: "3",
          s: 1.1
        },
        { tx: "La difesa ha un uomo in meno: l'ultimo della linea resta libero.", m: { 2: [52.6, 19], 3: [52.4, 24], 4: [51.4, 32] }, b: "4", s: 1.1 },
        { tx: "Se la linea fosse piatta riceverebbero tutti da fermi, davanti ai difensori.", m: { 3: [62, 28], 4: [70, 33] }, s: 1.2 }
      ]
    },
    {
      n: "La difesa sale insieme",
      c: "rugby",
      z: [36, 4, 46, 34],
      g: { a: [66, 9], b: [66, 16], c: [66, 23], d: [66, 30], x1: [48, 9], x2: [46, 16], x3: [44, 23], x4: [42, 30] },
      b: "x1",
      st: [
        {
          tx: "Questa volta difendiamo noi. Tutti in linea, stessa velocità, ognuno davanti al suo avversario.",
          m: { a: [58, 9], b: [58, 16], c: [58, 23], d: [58, 30] },
          s: 1.4
        },
        { tx: "Se uno solo corre più avanti, accanto a lui si aprono due corridoi.", m: { b: [50.4, 16], x2: [47.4, 16] }, b: "x2", s: 1.1 },
        { tx: "Basta un passaggio e l'attacco è passato. Meglio salire più piano, ma tutti.", m: { x3: [[50, 22], [62, 18.6]] }, b: "x3", s: 1.3 }
      ]
    }
  ],
  cor: {
    p: [5, 5, 4, 3, 4, 5],
    e: "Corse, scatti, spinte e lotte si alternano a pause brevi. Nel tag restano corsa e cambi di direzione, senza l'impatto.",
    m: [
      ["Scatto e cambio di direzione", "glutei, ischiocrurali, adduttori"],
      ["Spinta", "quadricipiti, polpacci, schiena"],
      ["Passaggio", "obliqui, dorsali, avambracci"],
      ["Collo", "muscoli profondi, da allenare per proteggere la testa"]
    ],
    d: [
      "In 40 scuole inglesi un programma di equilibrio, forza e atterraggi fatto almeno tre volte a settimana ha ridotto gli infortuni in partita di circa il 70% e le commozioni cerebrali di circa il 60%.",
      "Hislop e altri, British Journal of Sports Medicine, 2017",
      "10.1136/bjsports-2016-097434"
    ]
  },
  inf: [
    ["Commozione cerebrale", "Un colpo alla testa, o un colpo al corpo che la scuote.", "Mal di testa, confusione, nausea, vista strana: ci si ferma e si va dal medico. Mai rientrare lo stesso giorno."],
    ["Spalla", "Placcaggi e cadute, solo nel rugby con contatto.", "Tecnica con un allenatore, trapezio e rotatori forti."],
    ["Caviglia e ginocchio", "Terreno irregolare, cambi di direzione.", "Tacchetti adatti, passi piccoli prima del cambio, equilibrio su un piede."]
  ],
  ris: [
    ["3 min", "Ruba nastri in spazio ampio."],
    ["3 min", "Equilibrio su un piede, affondi, plank laterale."],
    ["2 min", "Salti con arrivo fermo, cambi di direzione."],
    ["3 min", "Passaggi laterali in corsa, in quattro."]
  ],
  prog: [
    {
      t: "Corri e schiva",
      ob: "Contatto evitato, cambio di direzione",
      es: ["Ruba nastri: tutti contro tutti", "Uno contro uno in un corridoio di 5 metri"],
      ok: "Superi il difensore senza farti prendere il nastro una volta su due."
    },
    {
      t: "Passa indietro",
      ob: "Passaggio laterale in corsa",
      es: ["In linea di quattro, passaggi da un lato all'altro", "Passaggio a due mani camminando, poi correndo"],
      ok: "La linea attraversa il campo senza palla in avanti."
    },
    { t: "Due contro uno", ob: "Fissare il difensore", es: ["Attira il difensore, poi passa", "Il difensore sceglie chi prendere"], ok: "4 mete su 6." },
    {
      t: "Sostegno",
      ob: "Continuare dopo il tag",
      es: ["Tag: ti fermi e passi entro 3 secondi", "Chi ha passato torna dietro"],
      ok: "Tre tag di fila senza perdere palla."
    },
    {
      t: "Partita di tag o touch",
      ob: "Attacco e difesa in linea",
      es: ["Cinque contro cinque su campo 40 × 25 metri", "La difesa sale insieme"],
      ok: "La difesa resta in linea."
    }
  ],
  ese: [
    {
      n: "Castello dei nastri",
      org: "tutti contro tutti",
      q: "3 volte 2 minuti",
      c: "Conquista più nastri possibile. Chi non ne ha più ne chiede uno in prestito e rientra.",
      f: "Spazio ampio.",
      d: "A squadre."
    },
    {
      n: "Meta a sorpresa",
      org: "5 contro 5",
      q: "8 minuti",
      c: "Due zone di meta ai lati opposti: puoi segnare in entrambe.",
      f: "Un attaccante in più.",
      d: "La palla cambia zona dopo ogni meta."
    },
    {
      n: "Linea che avanza",
      org: "4 contro 2",
      q: "6 azioni",
      c: "Attacco in linea contro due difensori che salgono insieme.",
      f: "4 contro 1.",
      d: "4 contro 3."
    },
    {
      n: "Raccogli e vai",
      org: "a coppie",
      q: "8 prove",
      c: "Palla a terra: arrivi, ti abbassi con il piede vicino alla palla, la raccogli e riparti.",
      f: "Camminando.",
      d: "Con un difensore che arriva di lato."
    },
    {
      n: "Tre porte",
      org: "3 contro 2",
      q: "8 azioni",
      c: "Tre porte larghe tre metri in fondo al campo: l'attacco sceglie quella libera con passaggi all'indietro.",
      f: "Quattro contro due.",
      d: "Una porta si chiude durante l'azione."
    },
    {
      n: "Onda dopo onda",
      org: "gruppi di 5",
      q: "6 volte 40 metri",
      c: "Avanzate in linea passando la palla: chi arriva alla fine corre dietro al gruppo e torna dall'altra parte.",
      f: "Camminando.",
      d: "Due palloni."
    },
    {
      n: "Chi difende chiama",
      org: "5 contro 4",
      q: "10 azioni",
      c: "La difesa sale solo quando il capitano urla «su» e scivola quando urla «fuori».",
      f: "Attacco lento.",
      d: "Attacco in superiorità di due."
    },
    {
      n: "Meta di squadra",
      org: "5 contro 5",
      q: "3 volte 5 minuti",
      c: "La meta vale tanti punti quanti sono i giocatori che hanno toccato la palla in quell'azione.",
      f: "Conta anche chi ha toccato due volte.",
      d: "Massimo quattro tag."
    }
  ],
  per: {
    t: "Circuito ovale",
    mat: "palloni ovali, coni, nastri, tappetini",
    tempo: "2 minuti per stazione, 2 giri",
    st: [
      ["Slalom", "Con palla a due mani."],
      ["Passaggi", "A coppie in corsa."],
      ["Nastro", "Uno contro uno in corridoio."],
      ["Raccolta", "Palla a terra e scatto."],
      ["Rotolata", "Sul tappetino con la palla."],
      ["Meta", "Schiaccia oltre la linea con controllo."]
    ]
  },
  mod: [
    ["Schivare", "Ruba nastri, uno contro uno in corridoio.", "Superi il difensore una volta su due."],
    ["La palla va indietro", "Passaggio laterale da fermi, camminando, in corsa.", "La linea avanza senza errori."],
    ["Due contro uno", "Fissare e passare.", "Tre mete su cinque."],
    ["Dopo il tag", "Fermarsi, passare entro tre secondi, sostegno.", "Il gioco continua."],
    ["Difendere in linea", "Salire insieme, comunicare, scivolare.", "Nessun buco al centro."],
    ["Festival di tag", "Partite brevi, arbitri, terzo tempo con acqua e frutta insieme agli avversari.", "Ringrazi chi hai affrontato."]
  ],
  casi: [
    ["La palla cade in avanti dalle mani di un'attaccante e un avversario la raccoglie subito. Fischi?", "No, lascia il vantaggio: l'altra squadra ha già la palla."],
    ["Un compagno davanti al portatore blocca un difensore. È permesso?", "No, è ostruzione: calcio di punizione."],
    ["Tag rugby: perdi il nastro e fai altri cinque passi prima di passare. Che cosa succede?", "Torni nel punto del tag. Se continui, la palla passa agli altri."]
  ],
  qz: [
    ["Perché chi non ha la palla sta dietro al portatore?", ["Perché così può riposare qualche secondo in più", "Perché da dietro è più facile difendere la propria meta", "Perché può ricevere solo un passaggio all'indietro", "Perché davanti al pallone può stare solo il capitano"], 2, "Davanti sarebbe in fuorigioco e non potrebbe giocare."],
    ["Nel due contro uno quando passi?", ["Appena parti, per sorprenderlo", "Quando il difensore si impegna su di te", "Dopo che lo hai superato in velocità", "Mai: chi ha la palla cerca di passare"], 1, "Se passi prima, il difensore fa in tempo a spostarsi sul compagno."],
    ["Un compagno prende un colpo alla testa e dice di sentirsi bene. Che cosa fai?", ["Rientra dopo un po' d'acqua e di riposo", "Gioca, ma senza correre e senza contatti", "Decide lui: è il suo corpo e lo conosce", "Lo fermo e avviso subito l'insegnante"], 3, "I sintomi possono comparire dopo. Per quel giorno non si gioca più."],
    ["Quanto vale una meta trasformata?", ["Sette punti", "Cinque punti", "Tre punti", "Sei punti"], 0, "Cinque per la meta, due per il calcio di trasformazione."],
    ["Nel tag rugby strappare un nastro equivale a", ["un fallo", "un placcaggio", "una meta", "un cambio di possesso immediato"], 1, "Chi ha la palla si ferma e passa. Dopo un certo numero di tag il possesso cambia."],
    ["Perché una linea d'attacco parte in profondità?", ["Per restare lontana dall'arbitro", "Per far correre di più la difesa", "Per ricevere la palla già in corsa", "Per poter passare anche in avanti"], 2, "Chi riceve lanciato è molto più difficile da fermare."]
  ],
  oss: [
    "Corre avanti con la palla in due mani.",
    "Passa all'indietro guardando il compagno.",
    "Si mette in sostegno, dietro e vicino.",
    "In difesa resta in linea con gli altri.",
    "Rispetta avversari e arbitro, anche dopo un errore."
  ],
  sto: [
    ["1823", "Secondo la leggenda, alla scuola di Rugby lo studente William Webb Ellis prende la palla in mano e corre."],
    ["1895", "In Inghilterra i club del Nord, pieni di operai, chiedono un rimborso per le ore di lavoro perse. Nasce il rugby a 13, separato."],
    ["1995", "Nelson Mandela consegna la Coppa del mondo al capitano sudafricano François Pienaar indossando la maglia degli Springboks, simbolo dei bianchi durante l'apartheid."],
    ["2000", "L'Italia entra nel Sei Nazioni e batte la Scozia all'esordio."]
  ],
  gen: [
    ["Chester Williams", "Ala sudafricana, unico giocatore non bianco degli Springboks campioni del mondo nel 1995, la finale di Mandela. Il suo volto era sui manifesti di tutto il Paese."],
    ["Sergio Parisse", "Terza linea nato in Argentina da genitori abruzzesi: 142 partite con la nazionale italiana, più di chiunque altro."],
    ["Jonah Lomu", "Neozelandese, ala di quasi 120 chili. Nel 1995, a vent'anni, segna quattro mete in una semifinale mondiale. Una malattia ai reni lo ferma presto."]
  ],
  ada: "Il rugby in carrozzina si gioca al coperto, su un campo da basket, quattro contro quattro, uomini e donne insieme. Gli scontri tra carrozzine sono permessi. Ogni atleta vale da 0,5 a 3,5 punti e la squadra non può superare 8.",
  lega: [
    ["Storia", "Mandela e il Sudafrica del 1995: lo sport nella riconciliazione."],
    ["Inglese", "Le lingue del rugby: try, scrum, ruck, lineout."],
    ["Fisica", "Quantità di moto: massa e velocità in uno scontro."]
  ],
  temi: ["le-capacita-condizionali", "il-primo-soccorso", "sistema-muscolare"],
  fonti: [
    "World Rugby, Laws of the Game",
    "Federation of International Touch, Playing Rules 5ª edizione",
    "Federazione Italiana Rugby",
    "Hislop e altri, British Journal of Sports Medicine (2017)"
  ]
};
