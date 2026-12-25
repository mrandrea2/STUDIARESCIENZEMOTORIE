/* Ginnastica e acrosport — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).ginnastica = {
  id: "ginnastica",
  tipo: "i",
  n: "Ginnastica e acrosport",
  col: "#7426C6",
  campo: "ginnastica",
  fr: "Controllare il corpo, da soli e insieme agli altri.",
  tg: ["chiuso", "forza", "mobilita", "gruppo", "tecnica"],
  idea: "La ginnastica insegna a muoversi in tutte le direzioni: rotolare, stare capovolti, volare, reggere un compagno. Nell'acrosport il risultato dipende dalla fiducia: chi sta sotto sostiene, chi sta sopra controlla, chi sta vicino protegge.",
  num: [
    ["4-6", "le persone di un gruppo di acrosport in classe"],
    ["3", "i ruoli: base, agile, assistente"],
    ["3 secondi", "il tempo per considerare tenuta una figura"],
    ["12 × 12 m", "la pedana del corpo libero"]
  ],
  mis: [
    ["Corpo libero", "pedana elastica di 12 × 12 m"],
    ["Trave", "lunga 5 m, larga 10 cm, alta 1,25 m"],
    ["Parallele asimmetriche", "staggi a circa 1,70 e 2,50 m"],
    ["Sbarra e anelli", "a circa 2,80 m dal suolo"],
    ["Volteggio", "tavola alta 1,25 m per le donne, 1,35 m per gli uomini"],
    ["Durata", "al corpo libero non più di 90 secondi"],
    ["In classe", "materassini, tappeto lungo, plinto, panca, trave bassa"]
  ],
  reg: [
    ["Ruoli chiari", "Prima di salire tutti sanno chi è base, chi è agile, chi assiste."],
    ["Appoggi sicuri", "Si appoggia il peso su spalle, bacino e cosce. Mai al centro della schiena, sul collo o sulle ginocchia."],
    ["Salita e discesa", "Si sale e si scende con calma, dalla parte concordata, un appoggio alla volta. La figura finisce quando tutti sono a terra."],
    ["Comando", "Un solo compagno dà i tempi: «pronti, sale, tiene, scende»."],
    ["Valutazione", "Contano la tenuta, la forma, i collegamenti tra le figure e la sicurezza."],
    ["Giuria", "Nella ginnastica artistica una giuria valuta la difficoltà e un'altra l'esecuzione: il punteggio è la somma."]
  ],
  scu: "Materassini accostati, piedi nudi e gruppi da quattro o sei. Prima di provare una figura si disegna: chi è base, dove appoggia l'agile, da dove scende. Due livelli al massimo.",
  sic: "Sempre a piedi nudi o con calzini antiscivolo, senza anelli, orologi e collane. Materassini accostati e sempre un assistente vicino all'agile. Se uno ha dolore a schiena o polsi, cambia ruolo.",
  glo: [
    ["Base", "Chi sostiene il peso nella figura."],
    ["Agile", "Chi sale e completa la figura in alto."],
    ["Contrappeso", "Due corpi che si tengono in equilibrio tirando in direzioni opposte."],
    ["Presa a polso", "Ognuno stringe il polso dell'altro: la presa più sicura."],
    ["Isometria", "Contrazione in cui il muscolo spinge ma non si muove."],
    ["Retroversione del bacino", "Portare il pube verso l'ombelico: appiattisce la zona lombare."],
    ["Ricezione", "L'arrivo a terra dopo un salto."],
    ["Ginnastica ritmica", "Esercizi a corpo libero e con fune, cerchio, palla, clavette, nastro."]
  ],
  gst: [
    {
      n: "Capovolta avanti",
      w: 340,
      sf: "<path d=\"M40 162h290\" stroke-width=\"5\" opacity=\".55\"/>",
      k: [
        {
          n: "Accosciati",
          t: -52,
          c: -40,
          L: [18, 128, 0],
          A: [52, 66],
          pin: ["f", 72],
          tx: "Mani avanti, larghe come le spalle. Sguardo verso l'ombelico.",
          m: "quadricipiti e addominali"
        },
        {
          n: "Bacino in alto",
          s: 0.5,
          t: 28,
          c: 96,
          L: [98, 112, 45],
          A: [74, 92],
          pin: ["m", 128],
          tx: "Appoggia le mani, spingi con le gambe e porta il bacino sopra la testa. Il mento va al petto.",
          m: "quadricipiti, spalle e tricipiti"
        },
        {
          n: "Rotola",
          s: 0.32,
          t: 104,
          c: 176,
          L: [152, 236, 230],
          A: [62, 24],
          x: 152,
          tx: "Non è la testa ad appoggiare: è la parte alta della schiena. Le braccia reggono il peso.",
          m: "tricipiti e addominali"
        },
        {
          n: "Resta chiuso",
          s: 0.26,
          t: 178,
          c: 236,
          L: [226, 338, 330],
          A: [262, 330],
          x: 206,
          tx: "Ginocchia vicine al petto, schiena tonda: rotoli una vertebra alla volta.",
          m: "addominali"
        },
        { s: 0.24, t: 238, c: 268, L: [286, 414, 360], A: [320, 345], x: 238 },
        {
          n: "Alzati",
          s: 0.3,
          t: 300,
          c: 316,
          L: [380, 484, 360],
          A: [360, 372],
          pin: ["f", 272],
          tx: "Talloni vicini al bacino e braccia avanti: ti alzi senza mettere le mani a terra.",
          m: "quadricipiti e glutei"
        },
        { s: 0.4, t: 270, c: 270, L: [450, 450, 360], A: [300, 285], pin: ["f", 272] }
      ]
    },
    {
      n: "Verticale contro il muro",
      w: 260,
      top: -14,
      sf: "<path d=\"M206 160V-10\" stroke-width=\"5\"/>",
      k: [
        {
          n: "Braccia in alto",
          t: -90,
          L: [70, 86, 0],
          R: [100, 96, 0],
          A: [-90, -90],
          x: 58,
          tx: "Braccia distese vicino alle orecchie. Un compagno è di lato, pronto ad accompagnare.",
          m: "spalle"
        },
        {
          n: "Affondo",
          s: 0.5,
          t: -34,
          L: [38, 98, 0],
          R: [136, 142, 55],
          A: [-24, -20],
          pin: ["f", 92],
          tx: "Passo lungo in avanti. Busto e braccia restano sulla stessa linea.",
          m: "quadricipite e gluteo"
        },
        {
          n: "Mani a terra",
          s: 0.35,
          t: 44,
          c: 58,
          L: [100, 126, 45],
          R: [198, 204, 190],
          A: [70, 84],
          pin: ["m", 172],
          tx: "Mani a un palmo dal muro, dita larghe. La gamba dietro sale distesa.",
          m: "spalle, glutei"
        },
        {
          n: "Slancio",
          s: 0.35,
          t: 82,
          c: 84,
          L: [186, 226, 215],
          R: [256, 262, 250],
          A: [90, 91],
          pin: ["m", 172],
          tx: "Spingi con l'altra gamba. Le spalle stanno sopra le mani e non cedono.",
          m: "deltoidi e trapezio"
        },
        {
          n: "In linea",
          s: 0.4,
          t: 92,
          c: 86,
          L: [272, 272, 268],
          A: [90, 90],
          pin: ["m", 172],
          tx: "Glutei e addome stretti, spingi il pavimento lontano. I talloni toccano appena il muro.",
          m: "deltoidi, trapezio, addominali, glutei"
        }
      ]
    }
  ],
  fond: [
    ["Capovolta avanti", "Mani a terra, mento al petto, bacino alto: rotoli sulla parte alta della schiena.", "Appoggiare la testa."],
    ["Verticale", "Braccia distese, spalle spinte in alto, corpo in linea. Prima al muro.", "Inarcare la schiena."],
    ["Ruota", "Una mano dopo l'altra sulla stessa linea, gambe che passano in alto divaricate.", "Appoggiare le mani insieme."],
    ["Presa a polso", "Ognuno stringe il polso dell'altro: tiene anche se le mani sudano.", "Tenersi solo per le dita."],
    ["Posizione della base", "In quadrupedia: braccia e cosce verticali, schiena piatta e attiva.", "Lasciar cedere la schiena."]
  ],
  ruo: {
    t: "I ruoli nell'acrosport",
    v: [
      ["Base", "Sta sotto e sostiene: schiena piatta, braccia e gambe verticali, sguardo avanti."],
      ["Agile", "Sale e tiene la forma: corpo rigido, appoggi solo sulle zone sicure."],
      ["Assistente", "Accompagna salita e discesa, con le mani pronte e senza spingere."],
      ["Regista", "Dà i tempi ad alta voce e guarda la figura da fuori."],
      ["Coreografo", "Collega le figure con passi, capovolte e musica. Il ruolo gira a ogni prova."]
    ]
  },
  tat: {
    t: "Comporre una sequenza",
    v: [
      ["Inizio e fine chiari", "La giuria ricorda la prima e l'ultima immagine: scegli due figure sicure."],
      ["Cambia livello", "Alterna figure a terra, a mezza altezza e in alto. Tre figure uguali di fila annoiano."],
      ["Collega, non sommare", "Una capovolta, una ruota o una corsa portano da una figura all'altra senza pause."],
      ["Simmetria e sorpresa", "Una figura simmetrica dà ordine, una asimmetrica attira lo sguardo: usale tutte e due."],
      ["Conta con la musica", "Otto tempi per salire, quattro per tenere, otto per scendere: così il gruppo respira insieme."]
    ]
  },
  cor: {
    p: [5, 3, 2, 5, 5, 2],
    e: "Un esercizio al corpo libero dura circa un minuto e mezzo ed è quasi tutto anaerobico. Le figure tenute sono contrazioni isometriche: il muscolo lavora forte senza muoversi.",
    m: [
      ["Verticale", "deltoidi, trapezio, addominali"],
      ["Reggere un compagno", "quadricipiti, glutei, erettori della schiena"],
      ["Tenuta del corpo rigido", "addominali profondi e glutei"],
      ["Ricezione dei salti", "quadricipiti e polpacci, che frenano"]
    ],
    d: [
      "Nella ginnastica l'infortunio più comune è la distorsione della caviglia. Chi la pratica per piacere si fa male meno di chi gareggia.",
      "Hart e altri, Current Sports Medicine Reports, 2018",
      "10.1249/JSR.0000000000000536"
    ]
  },
  inf: [
    ["Polso", "In verticale e nella ruota regge tutto il peso piegato all'indietro.", "Mobilità dei polsi prima di iniziare, appoggi brevi, dita larghe e attive."],
    ["Caviglia", "Ricezioni corte o sul bordo del tappeto.", "Impara a fermarti con ginocchia piegate. Tappeti accostati, senza fessure."],
    ["Schiena", "Basi che cedono, archi ripetuti.", "Appoggi solo su spalle e bacino, plank e ponte in ogni riscaldamento."]
  ],
  ris: [
    ["2 min", "Corsa con arresti in equilibrio al segnale."],
    ["3 min", "Mobilità di polsi, spalle, schiena e anche."],
    ["3 min", "Tenuta: plank, plank laterale, barchetta, ponte, 20 secondi ciascuno."],
    ["3 min", "Capovolte e verticale contro il muro, con assistenza."]
  ],
  prog: [
    {
      t: "Fidati",
      ob: "Contatto e tenuta del corpo",
      es: ["Corpo rigido: due compagni ti sollevano e resti una tavola", "Caduta in avanti e indietro tra due compagni vicini"],
      ok: "Tieni il corpo rigido per 5 secondi."
    },
    {
      t: "Figure a due",
      ob: "Contrappeso ed equilibrio",
      es: ["Seduti schiena contro schiena, alzatevi insieme", "Di fronte, presa a polso, lasciatevi andare indietro"],
      ok: "Tre figure tenute 3 secondi."
    },
    {
      t: "Figure a tre",
      ob: "Salire sulla base",
      es: ["Due basi in quadrupedia vicine, l'agile in ginocchio sui bacini", "Poi in piedi, con assistenza"],
      ok: "Salita e discesa senza salti."
    },
    {
      t: "Figure a quattro, cinque e sei",
      ob: "Organizzare il gruppo",
      es: ["Disegna la figura prima di provarla", "Due livelli al massimo, un assistente davanti e uno dietro"],
      ok: "Ogni figura è tenuta 3 secondi."
    },
    {
      t: "Coreografia",
      ob: "Collegare le figure",
      es: ["Scegli almeno 8-10 figure", "Collega con capovolte, ruote, passi e salti", "Aggiungi una musica e un inizio e una fine chiari"],
      ok: "La sequenza riesce due volte di fila."
    }
  ],
  ese: [
    {
      n: "Statua specchio",
      org: "a coppie",
      q: "6 figure",
      c: "Uno crea un equilibrio, l'altro lo riproduce allo specchio.",
      f: "Due appoggi a terra.",
      d: "Un appoggio solo."
    },
    {
      n: "Quanti appoggi?",
      org: "gruppi di 5",
      q: "8 minuti",
      c: "L'insegnante dice un numero: il gruppo tocca terra solo con quel numero di appoggi.",
      f: "Numeri alti.",
      d: "Numeri bassi e figura simmetrica."
    },
    {
      n: "Verticale al muro",
      org: "a coppie",
      q: "4 volte 15 secondi",
      c: "Salita camminando con i piedi sul muro, pancia verso il muro.",
      f: "Verticale raccolta sulla panca.",
      d: "Stacca un piede alla volta."
    },
    {
      n: "Cartolina",
      org: "gruppi di 4-6",
      q: "10 minuti",
      c: "Costruite una figura che racconti un luogo o un'opera. Gli altri indovinano.",
      f: "Scegliete da un elenco.",
      d: "Tre cartoline collegate."
    },
    {
      n: "Tavola umana",
      org: "gruppi di 3",
      q: "4 volte 10 secondi",
      c: "Uno è rigido come una tavola: gli altri lo sollevano per spalle e caviglie e lo riappoggiano piano.",
      f: "Solo dalle caviglie.",
      d: "Durante il trasporto cammina il gruppo."
    },
    {
      n: "Ombre",
      org: "gruppi di 5",
      q: "6 figure",
      c: "Con una luce proiettate la figura sul muro: chi guarda deve capire la forma. Aiuta a cercare linee pulite.",
      f: "Figure a due.",
      d: "Una figura che cambia in tre tempi."
    },
    {
      n: "Ponte di passaggi",
      org: "a squadre",
      q: "3 giri",
      c: "Metà squadra costruisce ponti e tunnel, l'altra li attraversa rotolando, strisciando o saltando.",
      f: "Tunnel alti.",
      d: "I ponti si spostano a ogni passaggio."
    },
    {
      n: "Otto tempi",
      org: "gruppi di 4-6",
      q: "8 minuti",
      c: "Una salita, una tenuta e una discesa contate ad alta voce su otto, quattro, otto.",
      f: "Figura a terra.",
      d: "Due gruppi in canone, uno dopo l'altro."
    }
  ],
  per: {
    t: "Percorso ginnastico",
    mat: "materassini, panca, trave bassa, spalliera",
    tempo: "2 minuti per stazione, 2 giri",
    st: [
      ["Capovolte", "Avanti e indietro sul materassino."],
      ["Trave bassa", "Cammina, girati, scendi in equilibrio."],
      ["Ruota", "Sulla linea."],
      ["Verticale", "Al muro con assistenza."],
      ["Barchetta", "Tenuta 20 secondi."],
      ["Coppia", "Una figura a due tenuta 3 secondi."]
    ]
  },
  mod: [
    ["Fidarsi", "Corpo rigido, cadute accompagnate, contrappesi a due.", "Accetti l'aiuto e sai darlo."],
    ["Prese e appoggi", "Presa a polso, zone sicure del corpo, figure a due e a tre.", "Sai indicare dove si può appoggiare un piede."],
    ["Rotolare e capovolgersi", "Capovolte, verticale al muro, ruota.", "Esegui due collegamenti puliti."],
    ["Figure di gruppo", "Disegno, prova, foto, correzione.", "Ogni figura è tenuta tre secondi."],
    ["Mettere insieme", "Almeno otto figure collegate, scelta della musica.", "La sequenza scorre senza pause."],
    ["Esibizione", "Ogni gruppo si esibisce e valuta un altro gruppo con la scheda.", "Dai un giudizio motivato."]
  ],
  casi: [
    ["L'agile vuole scendere saltando dalla figura a due livelli. Va bene?", "No: si scende con un appoggio alla volta, accompagnati dall'assistente."],
    ["La base dice «basta» mentre la figura è montata. Che cosa si fa?", "Si scende subito, con calma. Lo stop di uno vale per tutti."],
    ["L'agile appoggia il piede in mezzo alla schiena della base. È corretto?", "No. L'appoggio giusto è sul bacino o vicino alle spalle."]
  ],
  qz: [
    ["Dove può appoggiare il piede l'agile su una base in quadrupedia?", ["Al centro della schiena", "Sul bacino o vicino alle spalle", "Sulla nuca, per stare più in alto", "Dove si sente più comodo"], 1, "Lì sotto ci sono cosce e braccia verticali. Al centro la colonna non ha sostegno."],
    ["Quando finisce una figura?", ["Quando la giuria applaude", "Appena raggiunta la posizione", "Dopo tre secondi esatti di tenuta", "Quando tutti sono di nuovo a terra"], 3, "La maggior parte degli incidenti avviene in discesa: fa parte dell'esercizio."],
    ["Perché la presa a polso è migliore di quella a mano?", ["Perché le dita restano libere di muoversi", "Perché accorcia la distanza tra i due corpi", "Perché tiene anche se le mani sudano", "Perché fa lavorare soprattutto le gambe"], 2, "Se una mano scivola resta comunque la presa dell'altro."],
    ["Una figura è più stabile se", ["il baricentro è basso e la base è larga", "l'agile è il più alto del gruppo", "le basi si tengono sulla punta dei piedi", "le persone sono in fila, una dietro l'altra"], 0, "La verticale che passa per il baricentro deve cadere dentro la base d'appoggio."],
    ["Quale muscolatura tiene il corpo rigido in verticale?", ["Bicipiti, petto e avambracci", "Polpacci, piedi e muscoli del collo", "Addominali, glutei e spalle", "Solo le spalle, il resto riposa"], 2, "Se cede il tronco, la schiena si inarca e l'equilibrio si perde."],
    ["Nella capovolta avanti la testa", ["regge il peso solo nella prima parte del giro", "resta con il mento al petto e non spinge", "guarda avanti per controllare il materassino", "tocca per prima, con la fronte, poi la nuca"], 1, "Il peso passa dalle mani alla parte alta della schiena."]
  ],
  oss: [
    "Controlla la posizione prima di far salire l'agile.",
    "Sale e scende con calma, un appoggio alla volta.",
    "Tiene la figura almeno tre secondi, con linee pulite.",
    "Collega le figure senza tempi morti.",
    "Protegge i compagni e rispetta ogni «stop»."
  ],
  sto: [
    ["II millennio a.C.", "Negli affreschi di Cnosso, a Creta, giovani acrobati volteggiano sopra un toro."],
    ["1811", "Friedrich Ludwig Jahn apre a Berlino la prima palestra all'aperto: la ginnastica serve a formare i cittadini tedeschi contro Napoleone."],
    ["1844", "Nasce la Reale Società Ginnastica di Torino, la più antica d'Italia."],
    ["1878", "La legge De Sanctis rende obbligatoria la ginnastica nelle scuole italiane."],
    ["1976", "A Montréal Nadia Comăneci, 14 anni, ottiene il primo 10 olimpico. Il tabellone, che non lo prevede, mostra 1.00."]
  ],
  gen: [
    ["Jury Chechi", "Toscano, oro agli anelli ad Atlanta nel 1996. Dopo due infortuni gravi torna ad Atene, a trentaquattro anni, ed è bronzo."],
    ["Alice D'Amato", "Genovese, a Parigi nel 2024 vince la trave: è il primo oro olimpico individuale della ginnastica femminile italiana."],
    ["Simone Biles", "Statunitense. Nel 2021 si ferma durante i Giochi per proteggere la propria salute mentale, tre anni dopo torna e vince ancora."]
  ],
  ada: "Nell'acrosport ognuno trova un ruolo: chi è in carrozzina può essere una base molto stabile, chi non vede può fare da agile guidato dalla voce. Special Olympics organizza gare di ginnastica artistica e ritmica per persone con disabilità intellettiva.",
  lega: [
    ["Fisica", "Baricentro e base d'appoggio: disegna le forze di una piramide a tre."],
    ["Storia", "Ginnastica e nazione nell'Ottocento, da Jahn alla legge De Sanctis."],
    ["Arte", "Costruisci con il gruppo una figura ispirata a una scultura o a un'architettura."]
  ],
  temi: ["sistema-scheletrico", "le-articolazioni", "le-capacita-coordinative"],
  fonti: [
    "Federazione Ginnastica d'Italia",
    "Fédération Internationale de Gymnastique, Code of Points della ginnastica acrobatica",
    "Hart e altri, Current Sports Medicine Reports (2018)"
  ]
};
