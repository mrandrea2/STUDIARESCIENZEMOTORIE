/* Kung fu e wushu — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).kungfu = {
  id: "kungfu",
  tipo: "i",
  n: "Kung fu e wushu",
  col: "#7E5A0A",
  campo: "kungfu",
  fr: "Precisione, ritmo e pazienza: ogni gesto ha una forma esatta.",
  tg: ["chiuso", "mobilita", "tecnica", "pocospazio", "coppia"],
  idea: "In cinese «gongfu» indica un'abilità conquistata con tempo e lavoro, in qualsiasi campo. Lo sport si chiama wushu e ha due strade: il taolu, sequenze da eseguire da soli davanti a una giuria, e il sanda, il combattimento. A scuola si lavora sul taolu: posizioni, equilibrio, memoria del movimento.",
  num: [
    ["2", "le specialità: taolu (forme) e sanda (combattimento)"],
    ["14 × 8 m", "il tappeto delle forme individuali"],
    ["1 minuto e 10", "la durata minima di una forma di changquan"],
    ["3-4 minuti", "la durata di una forma di taijiquan"]
  ],
  mis: [
    ["Tappeto", "14 × 8 m, con fascia di sicurezza intorno"],
    ["Attrezzi corti", "sciabola e spada"],
    ["Attrezzi lunghi", "bastone e lancia"],
    ["Sanda", "piattaforma di 8 × 8 m, alta circa 80 cm, senza corde"],
    ["Divisa", "casacca di seta o cotone, cintura, scarpe con suola sottile"],
    ["Spazio a scuola", "due metri per due a testa per le forme"]
  ],
  nov: "A novembre 2026, ai Giochi olimpici giovanili di Dakar, il wushu ha assegnato medaglie olimpiche per la prima volta. Il punteggio era senza difficoltà: 7 punti per la qualità dei movimenti e 3 per l'esecuzione d'insieme.",
  reg: [
    ["Taolu", "Una sequenza di posizioni, pugni, calci, salti ed equilibri. La giuria valuta qualità dei movimenti ed esecuzione d'insieme. Nelle gare degli adulti si aggiunge la difficoltà."],
    ["Detrazioni", "Si perdono punti per passi di aggiustamento, perdite di equilibrio, posizioni troppo alte, uscite dal tappeto."],
    ["Stili", "Changquan: ampio, veloce, con salti. Nanquan: posizioni basse e braccia potenti. Taijiquan: lento e continuo."],
    ["Attrezzi", "Ci sono forme con bastone, spada, sciabola, lancia e ventaglio."],
    ["Sanda", "Due avversari con protezioni usano pugni, calci e proiezioni. Vince chi si aggiudica due riprese su tre."],
    ["Saluto", "Pugno destro contro il palmo sinistro, davanti al petto. Apre e chiude ogni esercizio."]
  ],
  scu: "Non serve nulla: scarpe da palestra e spazio. Le posizioni si tengono contando il respiro. Si lavora a specchio con l'insegnante, poi in file, poi in cerchio.",
  sic: "A scuola niente combattimento a contatto e niente armi vere: solo bastoni leggeri, con almeno 3 metri di distanza. Scalda bene anche e parte posteriore delle cosce prima dei calci.",
  glo: [
    ["Wushu", "«Arte marziale» in cinese: è il nome dello sport."],
    ["Gongfu", "Abilità ottenuta con tempo e lavoro."],
    ["Taolu", "Forma: sequenza codificata di gesti."],
    ["Sanda", "Combattimento con pugni, calci e proiezioni."],
    ["Taijiquan", "Stile lento e continuo, praticato anche per la salute."],
    ["Mabu", "Posizione del cavaliere."],
    ["Shifu", "Maestro."],
    ["Qi", "Nella cultura cinese, energia vitale legata al respiro."]
  ],
  gst: [
    {
      n: "Dal cavaliere all'arco, con pugno",
      w: 260,
      k: [
        {
          n: "Cavaliere (mabu)",
          t: -90,
          L: [26, 90, 0],
          R: [154, 90, 180],
          A: [120, -14],
          B: [60, 194],
          x: 116,
          tx: "Cosce quasi orizzontali, schiena dritta, pugni ai fianchi con il palmo in su.",
          m: "quadricipiti, glutei, adduttori"
        },
        {
          n: "Ruota",
          s: 0.5,
          t: -88,
          L: [39, 90, 0],
          R: [144, 118, 30],
          A: [128, -8],
          B: [70, 30],
          x: 122,
          tx: "Gira il bacino verso la gamba davanti. La testa resta alla stessa altezza.",
          m: "obliqui e glutei"
        },
        {
          n: "Arco (gongbu) e pugno",
          s: 0.28,
          t: -88,
          L: [22, 90, 0],
          R: [140, 140, 12],
          A: [140, 6],
          B: [2, 0],
          x: 126,
          tx: "Gamba dietro distesa con il piede a terra. Il pugno parte dal fianco e ruota arrivando; l'altro torna indietro.",
          m: "gamba dietro, obliqui, tricipite"
        },
        {
          n: "Secondo pugno",
          s: 0.45,
          t: -88,
          L: [22, 90, 0],
          R: [140, 140, 12],
          A: [2, 0],
          B: [140, 6],
          x: 126,
          tx: "Mano e fianco lavorano insieme. Le spalle restano basse.",
          m: "obliqui e tricipite"
        }
      ]
    },
    {
      n: "Calcio frontale disteso",
      w: 230,
      top: -4,
      k: [
        {
          n: "Partenza",
          t: -90,
          L: [122, 124, 55],
          R: [84, 92, 0],
          A: [180, 180],
          B: [0, 0],
          x: 100,
          tx: "Braccia aperte all'altezza delle spalle, peso sulla gamba davanti.",
          m: ""
        },
        { s: 0.22, t: -90, L: [70, 74, -20], R: [90, 90, 0], A: [180, 180], B: [0, 0], x: 104 },
        {
          n: "Slancio",
          s: 0.16,
          t: -91,
          L: [2, 2, -88],
          R: [90, 90, 0],
          A: [180, 180],
          B: [0, 0],
          x: 104,
          tx: "La gamba sale tesa con la punta verso di te. Il busto non si piega.",
          m: "flessori dell'anca e addominali"
        },
        {
          n: "Punto più alto",
          s: 0.14,
          t: -94,
          L: [-48, -48, -140],
          R: [90, 90, 0],
          A: [180, 180],
          B: [0, 0],
          x: 104,
          tx: "Il piede arriva verso la fronte: conta l'altezza che raggiungi con la schiena dritta.",
          m: "flessori dell'anca; ischiocrurali in allungamento"
        },
        {
          n: "Controlla la discesa",
          s: 0.4,
          t: -90,
          L: [58, 60, -20],
          R: [90, 90, 0],
          A: [180, 180],
          B: [0, 0],
          x: 104,
          tx: "La gamba scende piano, non cade.",
          m: "ischiocrurali e glutei"
        },
        { s: 0.25, t: -90, L: [76, 92, 0], R: [112, 112, 40], A: [180, 180], B: [0, 0], x: 118 }
      ]
    }
  ],
  fond: [
    ["Posizione del cavaliere (mabu)", "Piedi larghi e paralleli, cosce quasi orizzontali, schiena dritta.", "Spingere le ginocchia verso l'interno."],
    ["Posizione dell'arco (gongbu)", "Gamba davanti piegata, gamba dietro distesa, tutti e due i piedi a terra.", "Alzare il tallone dietro."],
    ["Pugno diretto", "Parte dal fianco con il palmo in su e ruota arrivando. L'altro braccio torna indietro.", "Alzare la spalla."],
    ["Calcio frontale disteso", "Gamba tesa che sale davanti, busto dritto, piede d'appoggio fermo.", "Piegarsi in avanti per arrivare più in alto."],
    ["Equilibrio", "Sguardo fermo su un punto, addome attivo, respiro continuo.", "Trattenere il fiato."]
  ],
  ruo: {
    t: "Le cinque posizioni di base",
    v: [
      ["Mabu, il cavaliere", "Piedi larghi, cosce quasi orizzontali: stabilità."],
      ["Gongbu, l'arco", "Gamba davanti piegata, dietro distesa: spinta in avanti."],
      ["Pubu, la posizione bassa", "Una gamba tutta piegata, l'altra distesa a terra di lato."],
      ["Xubu, il passo vuoto", "Il peso è dietro, la punta davanti sfiora terra: pronti a muoversi."],
      ["Xiebu, il riposo", "Gambe incrociate e piegate: si usa per girare e cambiare direzione."]
    ]
  },
  tat: {
    t: "Costruire una forma",
    v: [
      ["Ritmo", "Una forma respira: lento, veloce, pausa. Gli accenti cadono sulle posizioni ferme."],
      ["Lo sguardo guida", "Gli occhi arrivano prima della mano: danno intenzione al gesto."],
      ["Linee pulite", "Meglio una posizione più alta ma stabile che una bassissima e traballante."],
      ["Alterna le direzioni", "Un buon percorso usa tutto il tappeto e torna vicino al punto di partenza."],
      ["Memorizza a blocchi", "Impara tre o quattro gesti alla volta, poi unisci i blocchi: è il modo più rapido anche per lo studio."]
    ]
  },
  cor: {
    p: [4, 4, 3, 5, 5, 2],
    e: "Una forma di changquan dura poco più di un minuto e si esegue a intensità molto alta, tra posizioni basse e salti. Il taijiquan è l'opposto: lento, continuo, con il respiro che guida.",
    m: [
      ["Posizioni basse", "quadricipiti, glutei e adduttori in isometria"],
      ["Calci alti", "flessori dell'anca, con ischiocrurali che devono allungarsi"],
      ["Pugni", "rotazione del bacino, addominali, spalla"],
      ["Equilibri", "muscoli del piede e della caviglia"]
    ],
    d: [
      "Il taijiquan può ridurre di circa il 19% le cadute negli anziani; le prove però sono ancora poco solide.",
      "Sherrington e altri, British Journal of Sports Medicine, 2020",
      "10.1136/bjsports-2019-101512"
    ]
  },
  inf: [
    ["Parte posteriore della coscia", "Calci alti a freddo.", "Slanci progressivi: prima bassi, poi alla vita, poi più in alto. Mai di scatto all'inizio."],
    ["Ginocchio", "Nel cavaliere le ginocchia cadono in dentro.", "Ginocchia sopra i piedi. Alzati di dieci centimetri se perdi l'allineamento."],
    ["Caviglia", "Atterraggi dai salti e giri sull'avampiede.", "Equilibrio su un piede e saltelli prima dei salti."]
  ],
  ris: [
    ["2 min", "Corsa leggera, passo dell'anatra, saltelli."],
    ["3 min", "Anche: cerchi, affondi laterali, posizione bassa alternata."],
    ["3 min", "Slanci distesi, piegati, laterali: dieci per gamba."],
    ["2 min", "Le cinque posizioni, dieci secondi ciascuna."]
  ],
  prog: [
    {
      t: "Trova le posizioni",
      ob: "Costruire basi stabili",
      es: ["Cavaliere e arco tenuti 15 secondi", "Il compagno controlla con una spinta leggera se sei stabile"],
      ok: "Tieni quattro posizioni senza muovere i piedi."
    },
    {
      t: "Muoviti tra le posizioni",
      ob: "Passare da una all'altra senza alzarti",
      es: ["Arco destro, cavaliere, arco sinistro lungo una linea", "Sotto una corda tesa: la testa resta sempre alla stessa altezza"],
      ok: "La testa non sale e non scende."
    },
    {
      t: "Aggiungi le braccia",
      ob: "Coordinare mani e piedi",
      es: ["Un pugno per ogni passo", "Pugno, parata, pugno con cambio di posizione"],
      ok: "Mano e piede arrivano insieme."
    },
    {
      t: "Impara una forma breve",
      ob: "Memorizzare 8-10 movimenti",
      es: ["Dividi la forma in tre parti e impara una parte alla volta", "Eseguila in tre velocità: lenta, media, con accenti"],
      ok: "La esegui senza guardare gli altri."
    },
    {
      t: "Mostrala",
      ob: "Curare precisione e presenza",
      es: ["Forma di gruppo in sincronia", "Giuria di compagni con due voti: qualità e insieme"],
      ok: "Due esecuzioni di fila senza errori di sequenza."
    }
  ],
  ese: [
    {
      n: "La statua",
      org: "a coppie",
      q: "6 posizioni da 20 secondi",
      c: "Uno chiama la posizione, l'altro la prende e la tiene. Chi osserva dà un solo consiglio.",
      f: "10 secondi.",
      d: "Con gli occhi chiusi."
    },
    {
      n: "Specchio lento",
      org: "a coppie",
      q: "4 volte 1 minuto",
      c: "Uno si muove lentissimo, l'altro lo segue come uno specchio. Nessuno deve capire chi guida.",
      f: "Solo braccia.",
      d: "Con cambio di guida senza parlare."
    },
    {
      n: "Forma a catena",
      org: "gruppi di 5",
      q: "10 minuti",
      c: "Il primo fa un movimento, il secondo lo ripete e ne aggiunge uno, e così via.",
      f: "Con i nomi detti ad alta voce.",
      d: "Alla fine eseguitela in sincronia."
    },
    {
      n: "Bastone",
      org: "individuale, con spazio di 3 metri",
      q: "5 volte 40 secondi",
      c: "Rotazioni con un bastone leggero ai lati del corpo, polso morbido.",
      f: "Bastone corto.",
      d: "Camminando in posizione d'arco."
    },
    {
      n: "Cinque posizioni a comando",
      org: "in cerchio",
      q: "4 minuti",
      c: "Uno chiama il nome, tutti la prendono. Chi sbaglia chiama la successiva.",
      f: "Tre posizioni.",
      d: "Nomi in cinese."
    },
    {
      n: "Il filo dal soffitto",
      org: "a coppie",
      q: "4 volte 30 secondi",
      c: "Cammini in arco con un quaderno in testa: impari a tenere la stessa altezza.",
      f: "Camminata normale.",
      d: "Con pugno a ogni passo."
    },
    {
      n: "Forma al rallentatore",
      org: "individuale",
      q: "2 volte",
      c: "Esegui la tua forma in quattro volte il tempo normale. Le parti che traballano sono quelle da allenare.",
      f: "Solo metà forma.",
      d: "A occhi chiusi."
    },
    {
      n: "Botta e risposta",
      org: "a coppie, senza contatto",
      q: "8 minuti",
      c: "Componete dieci gesti in cui un attacco dell'uno diventa la difesa dell'altro, a un metro di distanza.",
      f: "Sei gesti.",
      d: "Eseguitela tre volte, sempre più veloce."
    }
  ],
  per: {
    t: "Percorso delle posizioni",
    mat: "tappetini, corda, bastoni leggeri, nastro adesivo",
    tempo: "40 secondi di lavoro, 30 di recupero, 2 giri",
    st: [
      ["Cavaliere", "Posizione tenuta, schiena dritta."],
      ["Linea", "Passaggi arco-cavaliere-arco."],
      ["Pugni", "Diretti alternati, senza alzare le spalle."],
      ["Calci", "Frontali distesi, uno per gamba."],
      ["Equilibrio", "Ginocchio alto, braccia aperte."],
      ["Bastone", "Rotazioni lente."]
    ]
  },
  mod: [
    ["Radici", "Saluto, cinque posizioni, equilibrio.", "Tieni tre posizioni per quindici secondi."],
    ["Passaggi", "Dal cavaliere all'arco, spostamenti in linea.", "La testa non sale e non scende."],
    ["Mani", "Pugno, palmo, parata; coordinazione con i passi.", "Mano e piede arrivano insieme."],
    ["Gambe", "Calci frontali e laterali distesi, slanci.", "Il busto resta dritto."],
    ["La forma", "Otto-dieci gesti imparati a blocchi.", "La esegui da solo senza fermarti."],
    ["Esibizione", "Forma di gruppo in sincronia, giuria di compagni.", "Dai due voti motivati."]
  ],
  casi: [
    ["Durante una forma l'atleta perde l'equilibrio e fa un passo per recuperare. Che cosa fai?", "Togli punti: è una perdita di equilibrio. La forma continua."],
    ["Un'atleta esegue salti altissimi, ma le posizioni sono imprecise. Basta per vincere?", "No: la voce che pesa di più è la qualità dei movimenti."],
    ["Nel sanda un atleta vince le prime due riprese. Si fa la terza?", "No, l'incontro finisce: bastano due riprese su tre."]
  ],
  qz: [
    ["In cinese «gongfu» indica", ["un'abilità conquistata con lavoro e tempo", "una tecnica segreta di combattimento cinese", "il monastero in cui nacque la disciplina", "un colpo portato con la mano aperta"], 0, "Si può avere gongfu anche nel cucinare o nel suonare."],
    ["Nel cavaliere le ginocchia", ["si toccano al centro", "vanno verso l'interno per stabilità", "restano sopra i piedi", "sono completamente distese"], 2, "Se cadono in dentro il ginocchio lavora in torsione."],
    ["Il taolu è", ["un incontro a tre riprese su pedana", "una forma eseguita davanti a una giuria", "un bastone lungo di legno flessibile", "il saluto che apre e chiude la lezione"], 1, "Il combattimento si chiama sanda."],
    ["Qual è l'errore più grave in un calcio frontale disteso?", ["Alzare la gamba solo fino alla vita", "Tenere le braccia larghe", "Guardare avanti", "Piegarsi in avanti per salire di più"], 3, "Il busto si piega, l'equilibrio si perde e la gamba non lavora davvero."],
    ["Come si impara meglio una sequenza lunga?", ["Ripetendola tutta intera dal primo giorno", "A blocchi brevi, da unire poco alla volta", "Guardandola molte volte senza provarla", "Partendo sempre dalla fine"], 1, "La memoria di lavoro tiene pochi elementi: i blocchi diventano unità più grandi."],
    ["Che cosa distingue il taijiquan dal changquan?", ["Il taijiquan si pratica con la spada, il changquan sempre a mani nude", "Il changquan è una danza senza posizioni, il taijiquan un combattimento", "Il taijiquan è lento e continuo, il changquan ampio e veloce", "Il taijiquan nasce a Shaolin, il changquan sui monti Wudang"], 2, "Due stili dello stesso sport con ritmi opposti."]
  ],
  oss: [
    "Tiene le posizioni stabili, con ginocchia sopra i piedi.",
    "Coordina mani, piedi e sguardo.",
    "Rispetta pause e accenti.",
    "Ricorda la sequenza senza guardare gli altri.",
    "Saluta e mantiene la concentrazione dall'inizio alla fine."
  ],
  sto: [
    ["V secolo", "Sul monte Song, in Cina, nasce il monastero di Shaolin. Nei secoli successivi diventa famoso per le arti marziali dei monaci."],
    ["1936", "Una squadra cinese dà una dimostrazione di wushu durante i Giochi di Berlino."],
    ["1973", "Con i film di Bruce Lee il kung fu diventa un fenomeno mondiale."],
    ["1990", "Nasce la federazione internazionale di wushu."],
    ["2026", "Il 3 novembre, a Dakar, le prime medaglie d'oro ai Giochi olimpici giovanili."]
  ],
  gen: [
    ["Jet Li", "Entra in una scuola di sport a otto anni, a Pechino. Diventa più volte campione nazionale di wushu da ragazzo, prima di fare l'attore."],
    ["Huo Yuanjia", "Maestro di Tianjin. Nel 1910 a Shanghai nasce, attorno a lui, l'associazione Jingwu: apre le arti marziali a tutti, presto anche alle donne, e le propone come educazione fisica moderna."]
  ],
  ada: "Il taijiquan si può praticare da seduti, in carrozzina o con un appoggio. Lentezza e ripetizione lo rendono adatto a chi ha difficoltà di equilibrio, e a chi non vede e segue la voce.",
  lega: [
    ["Filosofia", "Confucianesimo e taoismo: disciplina e naturalezza nello stesso gesto."],
    ["Storia", "La Cina del Novecento: arti marziali, identità nazionale e politica."],
    ["Musica", "Ritmo, accenti e pause: una forma si può leggere come una partitura."]
  ],
  temi: ["l-apprendimento-motorio", "le-capacita-coordinative", "il-sistema-nervoso"],
  fonti: [
    "International Wushu Federation, Wushu Taolu Competition Rules 2024",
    "Federazione Italiana Wushu Kung Fu",
    "Sherrington e altri, British Journal of Sports Medicine (2020)"
  ]
};
