/* Atletica: salti — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).salti = {
  id: "salti",
  tipo: "i",
  n: "Atletica: salti",
  col: "#8A5A00",
  campo: "salti",
  fr: "Trasformare la corsa in un volo, in lungo o in alto.",
  tg: ["aperto", "velocita", "precisione", "forza"],
  idea: "In ogni salto ci sono quattro fasi: rincorsa, stacco, volo, atterraggio. Una volta in aria la traiettoria del baricentro non si può più cambiare. Per questo il risultato si decide prima, nella velocità della rincorsa e nella precisione dello stacco.",
  num: [
    ["20 cm", "la larghezza dell'asse di battuta"],
    ["3", "errori di fila e nell'alto sei eliminato"],
    ["3 + 3", "salti nel lungo: gli ultimi tre, di solito, solo per i migliori otto"],
    ["4", "le specialità: lungo, triplo, alto, asta"]
  ],
  mis: [
    ["Pedana del lungo", "rincorsa di almeno 40 m, larga 1,22 m"],
    ["Asse di battuta", "largo 20 cm; nel triplo è a 13 m dalla sabbia per gli uomini e a 11 m per le donne"],
    ["Buca", "sabbia, larga almeno 2,75 m"],
    ["Asticella", "lunga 4 m nell'alto, pesa al massimo 2 kg"],
    ["Zona di caduta dell'alto", "almeno 6 × 4 m nelle gare importanti"],
    ["Tempo", "di solito un minuto per iniziare la prova"],
    ["Vento", "nel lungo e nel triplo un primato vale con vento a favore fino a 2 m/s"]
  ],
  reg: [
    ["Nullo nel lungo", "Il salto è nullo se il piede supera, anche di poco, la fine dell'asse di battuta verso la sabbia."],
    ["Misura", "Si misura dall'asse al segno più vicino lasciato nella sabbia da qualsiasi parte del corpo, ad angolo retto con la linea."],
    ["Salto in alto", "Si stacca con un piede solo. Il salto è valido se l'asticella resta al suo posto."],
    ["Tre errori", "Nell'alto tre errori consecutivi, anche ad altezze diverse, fanno finire la gara."],
    ["Parità", "Nell'alto vince chi ha fatto meno errori all'ultima misura superata, poi chi ne ha fatti meno in tutta la gara."],
    ["Triplo", "La sequenza è fissa: balzo con lo stesso piede, passo con l'altro, salto finale."]
  ],
  arb: [
    { n: "Prova valida", d: "Bandiera bianca: si misura.", b: { g: [-84, -90], h: "f", k: "#fff" } },
    { n: "Nullo", d: "Bandiera rossa: la prova non conta.", b: { g: [-84, -90], h: "f", k: "#D7263D" } }
  ],
  scu: "In palestra il lungo si prova atterrando in piedi su materassi bassi, il triplo con i cerchi. Per l'alto si usa un elastico al posto dell'asticella: non fa male e non cade.",
  sic: "La sabbia va smossa e livellata prima di ogni salto. Nell'alto si salta alla Fosbury solo su materassi regolamentari, mai sui materassini. Uno alla volta sulla pedana.",
  glo: [
    ["Piede di stacco", "Il piede con cui lasci il suolo. Non sempre è quello con cui calci."],
    ["Gamba libera", "La gamba che non stacca: il suo slancio aiuta a salire."],
    ["Nullo", "Salto non valido, per esempio perché il piede ha superato l'asse."],
    ["Valicamento", "Il passaggio del corpo sopra l'asticella."],
    ["Ritti", "I due sostegni che reggono l'asticella."],
    ["Volo a passi", "Nel lungo, muovere le gambe in aria come se si corresse: serve a non ruotare in avanti."],
    ["Baricentro", "Il punto in cui si può immaginare concentrato tutto il peso del corpo."],
    ["Forza elastica", "La capacità di muscoli e tendini di allungarsi e restituire subito energia."]
  ],
  gst: [
    {
      n: "Salto in lungo",
      w: 430,
      top: -22,
      sf: "<path d=\"M150 161h22\" stroke-width=\"5\"/><rect x=\"196\" y=\"158\" width=\"228\" height=\"8\" rx=\"2\" fill=\"#E9C77B\" stroke=\"none\"/>",
      k: [
        {
          n: "Ultimi passi",
          t: -84,
          L: [112, 182, 100],
          R: [78, 104, 5],
          A: [45, -45],
          B: [145, 70],
          x: 78,
          tx: "Sono i più veloci di tutta la rincorsa. Lo sguardo va avanti, oltre la sabbia.",
          m: "glutei e ischiocrurali"
        },
        { s: 0.16, t: -92, L: [52, 62, -20], R: [116, 130, 60], A: [150, 80], B: [40, -45], x: 122 },
        {
          n: "Stacco",
          s: 0.14,
          t: -93,
          L: [100, 102, 30],
          R: [8, 98, 8],
          A: [-30, -70],
          B: [150, 100],
          pin: ["f", 158],
          tx: "Piede piatto e veloce sull'asse. Il ginocchio libero sale fino all'orizzontale e trascina il corpo in alto.",
          m: "quadricipite, gluteo, polpaccio"
        },
        {
          n: "Volo",
          s: 0.3,
          t: -98,
          L: [118, 158, 80],
          R: [68, 88, 10],
          A: [-75, -90],
          B: [-110, -95],
          x: 225,
          hy: 100,
          tx: "Petto alto e braccia su: serve a non ruotare in avanti.",
          m: "addominali e dorsali"
        },
        {
          n: "Chiusura",
          s: 0.26,
          t: -62,
          c: -50,
          L: [6, 12, -65],
          R: [10, 16, -65],
          A: [15, 25],
          B: [20, 30],
          x: 300,
          hy: 74,
          tx: "Gambe e braccia vanno avanti insieme. Tieni i piedi in alto il più possibile.",
          m: "addominali e flessori dell'anca"
        },
        {
          n: "Atterraggio",
          s: 0.2,
          t: -42,
          c: -30,
          L: [4, 64, -15],
          R: [6, 66, -15],
          A: [10, 20],
          B: [12, 25],
          pin: ["f", 392],
          tx: "I talloni toccano, le ginocchia cedono e il bacino passa oltre i piedi. Non sederti indietro.",
          m: "quadricipiti, che frenano"
        },
        { s: 0.35, t: -58, L: [18, 118, 0], R: [22, 120, 0], A: [40, 30], B: [45, 35], pin: ["f", 392] }
      ]
    },
    {
      n: "Salto in alto, stile Fosbury",
      w: 340,
      top: -30,
      sf: "<path d=\"M206 160V38\" stroke-width=\"3\"/><path d=\"M200 50h12\" stroke-width=\"4\"/><rect x=\"222\" y=\"118\" width=\"114\" height=\"42\" rx=\"4\" fill=\"rgba(255,194,61,.3)\" stroke-width=\"2\"/>",
      k: [
        {
          n: "Rincorsa in curva",
          t: -98,
          L: [105, 178, 95],
          R: [72, 100, 4],
          A: [50, -40],
          B: [145, 60],
          x: 70,
          tx: "Gli ultimi passi sono in curva: il corpo si inclina verso l'interno, lontano dall'asticella.",
          m: "polpacci e adduttori"
        },
        { s: 0.2, t: -108, L: [55, 66, -12], R: [122, 140, 60], A: [150, 90], B: [150, 90], x: 120 },
        {
          n: "Stacco",
          s: 0.2,
          t: -92,
          L: [92, 92, 8],
          R: [190, 105, 100],
          A: [-80, -88],
          B: [-100, -92],
          pin: ["f", 160],
          tx: "Stacchi con il piede più lontano dall'asticella. Ginocchio libero e braccia salgono, la schiena comincia a girarsi.",
          m: "quadricipite, gluteo, polpaccio"
        },
        {
          n: "Salita",
          s: 0.22,
          t: -68,
          L: [108, 112, 85],
          R: [172, 112, 95],
          A: [-60, -50],
          B: [-75, -60],
          x: 176,
          hy: 110,
          tx: "Sali dritto verso l'alto. La testa passa per prima e guarda di lato.",
          m: "la spinta è già finita: qui si guida il corpo"
        },
        {
          n: "Valicamento",
          s: 0.24,
          t: 14,
          c: 38,
          L: [150, 78, 110],
          R: [156, 84, 110],
          A: [172, 165],
          B: [176, 170],
          x: 208,
          hy: 126,
          tx: "La schiena si inarca, il bacino spinge in alto. È la forma che fa passare il corpo un pezzo alla volta.",
          m: "glutei e muscoli della schiena"
        },
        {
          n: "Caduta",
          s: 0.28,
          t: 48,
          c: 0,
          L: [-118, -84, -60],
          R: [-112, -80, -60],
          A: [20, 10],
          B: [10, 0],
          x: 246,
          hy: 88,
          tx: "Le gambe si distendono verso l'alto e liberano l'asticella. Si arriva sulla parte alta della schiena, solo su materassi regolamentari.",
          m: "addominali"
        },
        { s: 0.16, t: 34, c: -20, L: [-104, -80, -60], R: [-98, -76, -60], A: [15, 5], B: [8, 0], x: 258, hy: 70 }
      ]
    }
  ],
  fond: [
    ["Rincorsa", "Progressiva e sempre uguale: gli ultimi passi sono i più veloci.", "Accorciare o allungare gli ultimi passi per trovare l'asse."],
    ["Stacco", "Piede piatto e rapido, ginocchio libero che sale, busto dritto.", "Guardare l'asse: il corpo si piega in avanti."],
    ["Volo nel lungo", "Petto alto, poi braccia e gambe in avanti insieme per chiudere.", "Lasciar cadere i piedi troppo presto."],
    ["Stile Fosbury", "Rincorsa curva, stacco con il piede esterno, passaggio di schiena inarcata.", "Buttarsi verso l'asticella invece di salire."]
  ],
  ruo: {
    t: "Le specialità",
    v: [
      ["Salto in lungo", "Velocità di uno sprint e precisione di pochi centimetri."],
      ["Salto triplo", "Tre balzi di fila: contano la forza elastica e la capacità di non perdere velocità."],
      ["Salto in alto", "Rincorsa curva che trasforma la velocità in salita."],
      ["Salto con l'asta", "La corsa piega l'asta, che restituisce l'energia mentre l'atleta si capovolge."],
      ["Prove multiple", "Decathlon, dieci gare in due giorni, ed eptathlon, sette: i salti ci sono sempre."]
    ]
  },
  tat: {
    t: "Strategia di gara",
    v: [
      ["Il primo salto è di sicurezza", "Serve una misura valida per entrare tra i migliori otto. Si rischia dopo."],
      ["La rincorsa si misura, non si indovina", "Metti un segno a terra e contane sempre lo stesso numero di passi. Vento e stanchezza la cambiano: si aggiusta di mezzo piede alla volta."],
      ["Nell'alto puoi passare", "Rinunciare a una misura fa risparmiare energie. Gli errori fatti prima però restano e in caso di parità pesano."],
      ["Velocità e precisione litigano", "Chi arriva più veloce ha meno tempo per staccare. Aggiungi velocità solo quando il piede cade sempre nello stesso punto."]
    ]
  },
  sch: [
    {
      n: "La rincorsa curva del salto in alto",
      vz: [24, 15],
      sf: "<rect x=\"13\" y=\"10.2\" width=\"6\" height=\"4\" class=\"cp-f\"/><path d=\"M13.4 9.9H18.6\" class=\"cp-n\"/><path d=\"M4 1.4L4 3.2\" class=\"cp-l cp-s\"/>",
      g: { 1: [2, 2] },
      st: [
        { tx: "Quattro o cinque passi dritti, sempre uguali: prendi velocità.", m: { 1: [10.6, 2.2] }, s: 1.2 },
        { tx: "Altri quattro o cinque in curva: il corpo si inclina verso l'interno, lontano dall'asticella.", m: { 1: [[13.8, 3.8], [14.2, 8.8]] }, s: 1.4 },
        {
          tx: "Stacchi vicino al primo ritto, con il piede più lontano dall'asticella. La curva ti fa girare la schiena quasi da sola.",
          m: { 1: [15, 10.4] },
          s: 0.6
        },
        { tx: "Atterri sulla parte alta della schiena, al centro dei materassi.", m: { 1: [16.4, 12.2] }, s: 0.7 }
      ]
    }
  ],
  cor: {
    p: [4, 5, 1, 4, 5, 2],
    e: "Un salto dura pochi secondi e usa soprattutto la fosfocreatina. Per questo tra una prova e l'altra servono almeno tre minuti: non è pigrizia, è ricarica.",
    m: [
      ["Stacco", "quadricipite, grande gluteo, polpaccio; il tendine d'Achille lavora come una molla"],
      ["Gamba libera", "ileopsoas, che porta su il ginocchio"],
      ["Volo", "addominali e flessori dell'anca per chiudere le gambe in avanti"],
      ["Atterraggio", "quadricipite e glutei, che frenano"]
    ],
    d: [
      "Nel triplo, al secondo appoggio, la forza che arriva sul piede supera 15 volte il peso del corpo.",
      "Perttunen e altri, Journal of Sports Sciences, 2000",
      "10.1080/026404100402421"
    ]
  },
  inf: [
    ["Ginocchio del saltatore", "Il tendine rotuleo si irrita per i troppi salti, soprattutto sul duro.", "Conta i salti di ogni seduta e aumentali piano. Squat lento e mantenuto due volte a settimana."],
    ["Distorsione della caviglia", "Stacco storto o atterraggio sul bordo della buca.", "Piede di stacco dritto nella direzione della corsa. Sabbia smossa e bordi coperti."],
    ["Mal di schiena", "Nell'alto l'arco sull'asticella chiede molto alla zona lombare.", "Rinforza addome e glutei e scalda sempre le anche."]
  ],
  ris: [
    ["3 min", "Corsa con cambi di ritmo e saltelli."],
    ["3 min", "Mobilità di caviglie, anche e schiena: affondi, ponte, slanci."],
    ["3 min", "Balzi leggeri: rimbalzi a piedi pari, passo saltellato, corsa balzata su 15 metri."],
    ["3 min", "Tre rincorse complete senza salto, per controllare il segno."]
  ],
  prog: [
    {
      t: "Salta e atterra",
      ob: "Atterrare sicuri su sabbia e materasso",
      es: ["Salto da fermo a piedi pari", "Salto da un rialzo basso con atterraggio morbido"],
      ok: "Atterri senza cadere all'indietro."
    },
    {
      t: "Trova il piede",
      ob: "Scoprire il piede di stacco",
      es: ["Tre passi e stacco: prova con destro e sinistro", "Saltelli alternati con ginocchio alto"],
      ok: "Sai dire con quale piede stacchi meglio."
    },
    {
      t: "Rincorsa breve",
      ob: "Collegare corsa e stacco",
      es: ["Cinque passi e salto dentro un cerchio", "Per l'alto: cinque passi in curva e salto a forbice"],
      ok: "Stacchi senza rallentare."
    },
    {
      t: "Forma del volo",
      ob: "Controllare il corpo in aria",
      es: ["Lungo: supera un elastico teso all'altezza delle ginocchia", "Alto: da fermo, di schiena, cadi sul materasso inarcando"],
      ok: "Nell'alto le spalle passano per prime."
    },
    {
      t: "Rincorsa completa",
      ob: "Costruire la tua rincorsa",
      es: ["Corri all'indietro dall'asse e segna dove stacchi", "Sei rincorse senza salto, solo per controllare il segno"],
      ok: "Cinque rincorse su sei arrivano sull'asse."
    }
  ],
  ese: [
    {
      n: "Quintuplo da fermo",
      org: "a coppie",
      q: "4 prove",
      c: "Cinque balzi alternati di fila, misura la distanza totale.",
      f: "Triplo.",
      d: "Solo sul piede di stacco."
    },
    {
      n: "Zona, non linea",
      org: "a gruppi",
      q: "8 salti",
      c: "Si stacca in una zona di 80 centimetri disegnata con il gesso: si misura da dove hai staccato davvero.",
      f: "Zona più larga.",
      d: "Asse regolamentare da 20 centimetri."
    },
    {
      n: "Forbice alla corda",
      org: "a gruppi di 5",
      q: "10 salti",
      c: "Salto a forbice sopra un elastico che sale di 5 centimetri alla volta.",
      f: "Elastico più basso ai lati.",
      d: "Rincorsa curva da sinistra e da destra."
    },
    {
      n: "Occhio alla misura",
      org: "a rotazione",
      q: "tutta la lezione",
      c: "Uno salta, uno giudica il nullo, uno misura, uno scrive.",
      f: "Solo misura.",
      d: "Calcola media e salto migliore del gruppo."
    },
    {
      n: "Triplo a cerchi",
      org: "a gruppi di 5",
      q: "8 prove",
      c: "Tre cerchi nella sequenza giusta: stesso piede, altro piede, arrivo a due piedi. Il ritmo è uguale: ta, ta, ta.",
      f: "Da fermo.",
      d: "Cinque passi di rincorsa e cerchi più lontani."
    },
    {
      n: "Salta il fosso",
      org: "a squadre",
      q: "10 minuti",
      c: "Due corde a terra disegnano un fosso che si allarga da un lato. Ognuno sceglie dove saltarlo e la squadra somma i punti.",
      f: "Fosso stretto.",
      d: "Stacco solo con il piede meno abile."
    },
    {
      n: "Gara dei miglioramenti",
      org: "a gruppi",
      q: "4 prove",
      c: "Salto in lungo da fermo, poi con rincorsa. Vince chi guadagna di più, non chi salta di più.",
      f: "Tre passi di rincorsa.",
      d: "Prevedi la misura prima di saltare."
    },
    {
      n: "Schiena sul plinto",
      org: "a coppie, con assistenza",
      q: "8 prove",
      c: "Di spalle al materasso alto, salto verso l'alto e caduta sulla schiena con le gambe che seguono. È la sensazione del Fosbury.",
      f: "Materasso basso.",
      d: "Sopra un elastico a 60 centimetri."
    }
  ],
  per: {
    t: "Circuito del saltatore",
    mat: "panche, cerchi, ostacolini, elastico, materassi",
    tempo: "40 secondi di lavoro, 40 di recupero, 3 giri",
    st: [
      ["Balzi nei cerchi", "Un piede per cerchio, ritmo costante."],
      ["Ostacolini", "Salti a piedi pari, contatto breve."],
      ["Polpacci", "Sollevamenti su un gradino."],
      ["Stacco e ginocchio", "Tre passi, stacco, tocca un nastro alto."],
      ["Schiena sul materasso", "Caduta all'indietro inarcando, da fermo."],
      ["Core", "Barchetta."]
    ]
  },
  mod: [
    ["Con quale piede stacco?", "Saltelli, corsa balzata, stacchi con destro e sinistro.", "Sai qual è il tuo piede di stacco."],
    ["Atterrare", "Salti da un rialzo, salto da fermo nella sabbia o sul materasso.", "Atterri senza cadere indietro."],
    ["Rincorsa breve nel lungo", "Cinque passi e salto oltre un elastico.", "Stacchi senza guardare l'asse."],
    ["Costruire la rincorsa", "Rincorsa misurata all'indietro, segno personale, sei prove.", "Quattro rincorse su sei arrivano sull'asse."],
    ["Dall'altra parte dell'asticella", "Forbice, corsa in curva, caduta sulla schiena.", "Le spalle passano per prime."],
    ["Gara a rotazione", "Un gruppo salta, uno giudica, uno misura, uno calcola medie e classifica.", "Ogni gruppo ha svolto tutti i ruoli."]
  ],
  casi: [
    ["Nel lungo un'atleta stacca 10 centimetri prima dell'asse. È nullo?", "No, il salto vale. Ma si misura dall'asse, quindi ha regalato 10 centimetri."],
    ["Dopo l'atterraggio un ragazzo torna indietro camminando nella sabbia verso l'asse. Come giudichi?", "Nullo: si esce dalla buca in avanti o di lato, non oltre il segno verso l'asse."],
    ["Nell'alto l'asticella trema e resta su. Poi cade quando l'atleta è già sul materasso. È valido?", "No se è caduta per effetto del salto. È valido se l'ha fatta cadere il vento."]
  ],
  qz: [
    ["Una volta staccato da terra, che cosa può ancora cambiare chi salta?", ["La traiettoria del proprio baricentro", "La velocità con cui sale", "La posizione di gambe e braccia", "La durata del volo del baricentro"], 2, "In aria la traiettoria del baricentro è decisa. Si può solo disporre meglio il corpo attorno ad esso."],
    ["Nel lungo un piede stacca 8 centimetri prima dell'asse. Quanto perde l'atleta?", ["Niente: si misura da dove ha staccato", "Tutto: il salto è nullo", "Mezza misura, come penalità", "Otto centimetri: si misura dall'asse"], 3, "La misura parte sempre dall'asse, anche se hai staccato prima."],
    ["Perché tra un salto e l'altro si aspettano alcuni minuti?", ["Per ricostruire la fosfocreatina nei muscoli", "Per smaltire tutto il lattato prodotto", "Per far scendere i battiti sotto i sessanta", "Per dare ai giudici il tempo di misurare"], 0, "Gli sforzi massimi di pochi secondi usano la fosfocreatina, che si ricarica in alcuni minuti."],
    ["Nell'alto due atlete superano 1,60 e falliscono 1,65. Come si decide?", ["Vince chi ha saltato per ultima 1,60", "Vince la più bassa, perché è salita di più", "Vince chi ha fatto meno errori a 1,60", "Si sorteggia davanti ai giudici di gara"], 2, "Prima si guardano gli errori all'ultima misura superata, poi quelli di tutta la gara."],
    ["Che cosa rende possibile lo stile di Fosbury?", ["Una rincorsa più lunga di 40 metri", "Zone di caduta alte e morbide", "Scarpe con la suola elastica", "Un'asticella più leggera"], 1, "Atterrare di schiena nella sabbia sarebbe pericoloso: i materassi alti hanno cambiato la tecnica."],
    ["Qual è la sequenza corretta del triplo?", ["Destro, sinistro, destro", "Destro, destro, sinistro", "Destro, sinistro, sinistro", "Tre appoggi a piedi pari"], 1, "Balzo sullo stesso piede, passo sull'altro, salto finale."]
  ],
  oss: [
    "Accelera fino allo stacco, senza rallentare o saltellare.",
    "Stacca con il busto dritto e lo sguardo avanti.",
    "Porta su con decisione il ginocchio libero.",
    "Nel lungo chiude le gambe in avanti prima di toccare la sabbia.",
    "Aspetta il suo turno e rimette in ordine la pedana."
  ],
  sto: [
    ["VII secolo a.C.", "I Greci saltano in lungo con gli halteres, due pesi di pietra nelle mani."],
    ["1968", "A Città del Messico Dick Fosbury vince l'oro passando di schiena. Pochi anni dopo saltano tutti così."],
    ["1968", "Nella stessa Olimpiade Bob Beamon salta 8,90 metri: supera il record del mondo di 55 centimetri."],
    ["2021", "Gianmarco Tamberi e Mutaz Barshim, alla pari a 2,37 metri, scelgono di dividere l'oro olimpico."],
    ["2025", "World Athletics mette da parte la zona di stacco di 40 centimetri provata per ridurre i salti nulli: gli atleti difendono l'asse, perché la precisione fa parte della gara."]
  ],
  gen: [
    ["Sara Simeoni", "Di Rivoli Veronese, in provincia di Verona. Nel 1978, a Brescia, salta 2,01 metri: primato del mondo. Due anni dopo è oro olimpico a Mosca."],
    ["Mattia Furlani", "Bronzo olimpico nel lungo a Parigi, a diciannove anni. Nel 2025, a Tokyo, è campione del mondo con 8,39 metri. Lo allena la madre."],
    ["Armand Duplantis", "Svedese nato in Louisiana, da bambino saltava con l'asta nel giardino di casa. Nel marzo 2026 porta il primato a 6,31 metri."]
  ],
  ada: "Chi ha un'amputazione alla gamba può staccare con la lamina in carbonio: il tedesco Markus Rehm ha superato gli 8,70 metri. Gli atleti ciechi saltano guidati dalla voce di un assistente, che batte le mani per indicare direzione e ritmo.",
  rec: {
    t: "Primati del mondo di salto",
    a: "aggiornati a dicembre 2026",
    r: [
      ["Lungo", "8,95 m Powell", "7,52 m Čistjakova"],
      ["Triplo", "18,29 m Edwards", "15,74 m Rojas"],
      ["Alto", "2,45 m Sotomayor", "2,10 m Mahučich"],
      ["Asta", "6,31 m Duplantis", "5,06 m Isinbaeva"]
    ],
    n: "Per saltare 8,95 metri Powell è arrivato all'asse a circa 11 metri al secondo, cioè 40 km/h."
  },
  lega: [
    ["Fisica", "Moto parabolico e baricentro: nel Fosbury il baricentro può passare sotto l'asticella."],
    ["Filosofia", "Fosbury e il cambio di paradigma: che cosa serve perché un'idea strana diventi la norma?"],
    ["Educazione civica", "L'oro condiviso di Tokyo: vincere e rispettare l'avversario."]
  ],
  temi: ["le-capacita-condizionali", "sistema-muscolare", "l-apprendimento-motorio"],
  fonti: [
    "World Athletics, Technical Rules",
    "FIDAL, Regolamento tecnico internazionale",
    "Comitato olimpico internazionale, elenco dei primati di atletica (dicembre 2026)",
    "Perttunen e altri, Journal of Sports Sciences (2000)"
  ]
};
