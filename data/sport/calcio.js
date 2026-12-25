/* Calcio e calcio a 5 — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).calcio = {
  id: "calcio",
  tipo: "s",
  n: "Calcio e calcio a 5",
  col: "#286F1C",
  campo: "calcio",
  fr: "Lo sport più giocato al mondo, che si impara meglio in spazi piccoli.",
  tg: ["aperto", "chiuso", "palla", "resistenza", "velocita", "gruppo"],
  idea: "Con la palla devi creare spazio, senza palla devi toglierlo. A scuola conviene il calcio a 5: campo ridotto, pallone che rimbalza poco, tanti tocchi per tutti. Si pensa in fretta e nessuno resta fermo.",
  num: [
    ["5 contro 5", "portiere compreso, due tempi da 20 minuti effettivi"],
    ["4 secondi", "per rimesse, angoli e punizioni nel calcio a 5"],
    ["6° fallo", "di squadra in un tempo: tiro libero senza barriera"],
    ["11 contro 11", "nel calcio, due tempi da 45 minuti"]
  ],
  mis: [
    ["Calcio a 5", "campo 40 × 20 m, porte 3 × 2 m"],
    ["Pallone a 5", "misura 4, 400-440 g, a rimbalzo ridotto"],
    ["Punti di tiro", "rigore a 6 m, tiro libero a 10 m"],
    ["Calcio a 11", "di solito 105 × 68 m, porte 7,32 × 2,44 m"],
    ["Pallone a 11", "misura 5, 410-450 g"],
    ["Rigore a 11", "a 11 m dalla porta"],
    ["Squadra a 5", "cinque in campo, cambi illimitati"]
  ],
  nov: "Nel calcio a 11 il portiere che tiene la palla con le mani per più di 8 secondi concede un calcio d'angolo. Dal 2026/27, se una rimessa laterale o un rinvio vengono ritardati, l'arbitro conta 5 secondi: poi la rimessa passa agli avversari e il rinvio diventa calcio d'angolo.",
  reg: [
    ["Fuorigioco", "Nel calcio a 5 non esiste. Nel calcio a 11 sei in fuorigioco se, al momento del passaggio, sei nella metà campo avversaria e più vicino alla porta della palla e del penultimo avversario."],
    ["Rimessa laterale", "Nel calcio a 5 con i piedi, palla ferma sulla linea. Nel calcio a 11 con le mani."],
    ["Cambi", "Nel calcio a 5 sono liberi e volanti: esci dalla tua zona e il compagno entra."],
    ["Falli cumulativi", "Nel calcio a 5 si contano. Dal sesto in un tempo si tira da 10 metri senza barriera."],
    ["Portiere", "Nel calcio a 5 può tenere la palla al massimo 4 secondi nella propria metà campo. Non può riceverla di nuovo dal compagno se nessun avversario l'ha toccata."],
    ["Contrasti", "Nel calcio a 5 la scivolata contro un avversario è punita se c'è contatto o pericolo."]
  ],
  arb: [
    { n: "Punizione diretta", d: "Braccio orizzontale verso la porta da attaccare.", b: { g: [0, 0], h: "d" } },
    { n: "Punizione indiretta", d: "Braccio alzato finché la palla non tocca un secondo giocatore.", b: { g: [-86, -90], h: "d" } },
    { n: "Quattro secondi", d: "Braccio alzato: l'arbitro conta con le dita il tempo per riprendere il gioco.", b: { g: [-60, -90], h: "4" } },
    { n: "Cinque falli", d: "Cinque dita: dal prossimo fallo cumulativo si tira senza barriera.", b: { g: [-60, -90], h: "5" } },
    {
      n: "Time-out",
      d: "Le mani formano una T: un minuto per tempo a squadra.",
      a: { m: [70, 57], v: 1, h: "d", r: 0 },
      b: { m: [70, 74], v: -1, h: "d", r: -90 }
    },
    { n: "Cartellino", d: "Giallo: ammonizione. Rosso: espulsione.", b: { g: [-84, -88], h: "c" } }
  ],
  scu: "Due campetti con porticine da un metro fanno giocare tutti nello stesso momento. Squadre miste, gruppi piccoli e un vincolo per volta: due tocchi, gol solo dopo che tutti hanno toccato, portiere volante.",
  sic: "Parastinchi nelle partite vere, porte sempre fissate. In palestra niente scivolate. I colpi di testa si allenano poco e con palloni leggeri.",
  glo: [
    ["Pivot", "L'attaccante che riceve spalle alla porta."],
    ["Diagonale", "Passaggio che taglia il campo in obliquo."],
    ["Parallela", "Passaggio lungo la linea laterale per un compagno in corsa."],
    ["Pressing", "Attaccare insieme chi ha la palla per recuperarla."],
    ["Temporeggiare", "Rallentare l'avversario senza tentare subito il contrasto."],
    ["Falli cumulativi", "Nel calcio a 5, i falli di squadra contati in ogni tempo."],
    ["Tiro libero", "Dal sesto fallo cumulativo, tiro dai 10 metri senza barriera."],
    ["Superiorità", "Avere un giocatore in più in una zona del campo."],
    ["Portiere di movimento", "Un giocatore che fa da portiere e partecipa all'attacco."]
  ],
  gst: [
    {
      n: "Tiro di collo",
      w: 380,
      br: 9,
      sf: "<path d=\"M362 160V56h16\" stroke-width=\"4\"/>",
      k: [
        {
          n: "Rincorsa",
          t: -78,
          L: [70, 104, 5],
          R: [112, 176, 95],
          A: [140, 70],
          B: [46, -30],
          x: 74,
          b: [206, 9],
          tx: "Tre o quattro passi, un po' in diagonale rispetto alla palla.",
          m: "glutei"
        },
        {
          n: "Appoggio",
          s: 0.32,
          t: -96,
          L: [138, 212, 130],
          R: [68, 88, 0],
          A: [40, 10],
          B: [168, 150],
          pin: ["f2", 180],
          b: [206, 9],
          tx: "Il piede d'appoggio va accanto alla palla e indica dove vuoi tirare. L'altra gamba si carica dietro.",
          m: "quadricipite d'appoggio, retto del femore in allungamento"
        },
        { s: 0.1, t: -90, L: [94, 158, 100], R: [82, 98, 0], A: [70, 50], B: [150, 130], pin: ["f2", 180], b: [206, 9] },
        {
          n: "Impatto",
          s: 0.07,
          t: -80,
          c: -70,
          L: [55, 109, 46],
          R: [91, 95, 0],
          A: [128, 120],
          B: [120, 80],
          pin: ["f2", 180],
          b: [207, 9],
          tx: "Caviglia rigida, collo del piede sulla palla, busto sopra e sguardo in basso.",
          m: "quadricipite, ileopsoas, addominali"
        },
        {
          n: "Accompagna",
          s: 0.2,
          t: -84,
          L: [12, 14, -30],
          R: [98, 106, 30],
          A: [160, 150],
          B: [40, 20],
          pin: ["f2", 180],
          b: [352, 58],
          tx: "La gamba continua verso il bersaglio e il corpo la segue in avanti.",
          m: "flessori dell'anca; ischiocrurali, che frenano"
        }
      ]
    },
    {
      n: "Passaggio di interno",
      w: 340,
      br: 9,
      k: [
        {
          n: "Avvicinati",
          t: -80,
          L: [74, 104, 5],
          R: [108, 160, 85],
          A: [130, 70],
          B: [50, -20],
          x: 78,
          b: [160, 9],
          tx: "Alza la testa prima di arrivare sulla palla: scegli a chi passare.",
          m: ""
        },
        {
          n: "Appoggio",
          s: 0.3,
          t: -88,
          L: [118, 156, 90],
          R: [70, 90, 0],
          A: [50, 20],
          B: [140, 120],
          pin: ["f2", 146],
          b: [160, 9],
          tx: "Piede accanto alla palla, ginocchio morbido. L'altro piede si apre verso l'esterno.",
          m: "glutei e adduttori"
        },
        {
          n: "Spingi",
          s: 0.16,
          t: -84,
          L: [80, 92, 10],
          R: [84, 102, 0],
          A: [100, 80],
          B: [110, 90],
          pin: ["f2", 146],
          b: [162, 9],
          tx: "Colpisci al centro con l'interno, caviglia ferma: è una spinta, non un calcio secco.",
          m: "adduttori e quadricipite"
        },
        {
          n: "Segui",
          s: 0.28,
          t: -82,
          L: [50, 62, -5],
          R: [94, 108, 15],
          A: [140, 130],
          B: [70, 40],
          pin: ["f2", 146],
          b: [330, 9],
          tx: "Il piede accompagna la palla rasoterra. Poi muoviti subito.",
          m: ""
        }
      ]
    }
  ],
  fond: [
    ["Stop di suola", "Suola sopra la palla, piede morbido, corpo già rivolto dove vuoi andare.", "Fermare la palla lontano dal piede."],
    ["Passaggio di interno", "Piede d'appoggio accanto alla palla, caviglia rigida, segui il movimento.", "Colpire di punta."],
    ["Conduzione", "Tocchi piccoli, testa alta, palla sul piede lontano dal difensore.", "Correre dietro alla palla."],
    ["Smarcamento", "Finta da una parte, scatto dall'altra, corpo aperto per ricevere.", "Chiamare la palla da dietro un avversario."],
    ["Tiro", "Appoggio stabile, busto sopra la palla, collo del piede.", "Busto all'indietro: palla in alto."]
  ],
  ruo: {
    t: "I ruoli nel calcio a 5",
    v: [
      ["Portiere", "Para, ma fa anche partire l'azione con le mani: in quattro secondi deve decidere."],
      ["Ultimo", "Il difensore centrale: dà equilibrio e imposta."],
      ["Laterali", "Corrono su tutta la fascia, attaccano e rientrano."],
      ["Pivot", "Riceve spalle alla porta, protegge palla, appoggia o si gira."],
      ["Nel calcio a 11", "Difensori, centrocampisti e attaccanti: più ruoli, più spazio, meno tocchi a testa."]
    ]
  },
  tat: {
    t: "Tattica",
    v: [
      ["Rombo o quadrato", "Il rombo (1-2-1) crea linee di passaggio, il quadrato (2-2) è più facile da imparare e copre bene."],
      ["Ruotare", "Chi passa si muove e un compagno occupa il posto lasciato: la difesa deve decidere se seguire."],
      ["Due contro uno", "Si vince sempre se chi ha la palla punta il difensore e passa quando lui si avvicina."],
      ["Pressare insieme", "Chi pressa da solo viene saltato. Si parte tutti al segnale: un passaggio all'indietro, uno stop sbagliato."],
      ["Portiere di movimento", "Negli ultimi minuti chi perde può attaccare in cinque lasciando la porta vuota: rischio alto, spazio in più."],
      ["Calci piazzati", "Con quattro secondi servono schemi semplici, decisi prima."]
    ]
  },
  sch: [
    {
      n: "Due contro uno",
      c: "calcio",
      z: [15, -0.6, 26.4, 21.2],
      g: { 1: [18.5, 6.4], 2: [18.5, 13.6], x: [28, 10], xP: [39.2, 10] },
      b: "1",
      st: [
        { tx: "Punta il difensore, non la linea laterale: deve essere costretto a scegliere.", m: { 1: [24.6, 7.4], 2: [25, 14.4] }, s: 1.3 },
        { tx: "Quando esce verso di te, passa. Un attimo prima è presto, un attimo dopo te la toglie.", m: { 2: [29.4, 14], x: [27, 8.4] }, b: "2", s: 1 },
        { tx: "Controllo in avanti e tiro sul lato lontano dal portiere.", m: { 2: [33, 12.6], xP: [38.3, 10.9] }, s: 1 },
        { tx: "Rasoterra e angolato: vale più della potenza.", b: [40.2, 8.9], s: 0.6 }
      ]
    },
    {
      n: "Palla al pivot",
      c: "calcio",
      g: { U: [12.5, 10], L: [19, 3.4], R: [19, 16.6], V: [29.4, 9.4], x1: [16.4, 10], x2: [22, 5.4], x3: [22, 14.6], x4: [32.6, 10.2], xP: [39.1, 10] },
      b: "U",
      st: [
        { tx: "Il pivot viene incontro alla palla e la protegge con il corpo, spalle alla porta.", m: { V: [27, 8.8], x4: [30.1, 9.6] }, b: "V", s: 1.1 },
        {
          tx: "Nessuno resta a guardare: il laterale scatta oltre la linea della palla, l'ultimo sale a dare appoggio.",
          m: { L: [31.6, 4.2], x2: [27, 5.2], U: [21.4, 12], x1: [18.4, 9.4] },
          s: 1.2
        },
        { tx: "Appoggio in corsa. Il portiere esce verso la palla.", m: { L: [34, 5.2], xP: [37.8, 8.8] }, b: "L", s: 0.9 },
        { tx: "L'altro laterale arriva sul secondo palo: è il gol più tipico del calcio a 5.", m: { R: [38, 12], x3: [33.6, 13.4] }, b: "R", s: 1 }
      ]
    },
    {
      n: "Uscire dalla pressione: la parallela",
      c: "calcio",
      z: [2, -0.6, 26.4, 21.2],
      g: { U: [7, 10], L: [12, 2.8], R: [12, 17.2], V: [22, 10], x1: [9.6, 10], x2: [13.8, 3.8], x3: [14.4, 15.8], x4: [23.6, 10] },
      b: "L",
      st: [
        {
          tx: "Il laterale è pressato e non può entrare nel campo. Il pivot si sposta verso la linea laterale.",
          m: { V: [23, 2.6], x4: [23.8, 4.4] },
          s: 1.1
        },
        { tx: "Passaggio lungo la linea, parallelo: rasoterra e teso, alle spalle di chi pressa.", b: "V", s: 0.8 },
        {
          tx: "Chi ha passato si infila subito al centro: riceve di nuovo e la pressione è superata.",
          m: { L: [[16, 8.4], [23, 9]], x2: [18, 6] },
          b: "L",
          s: 1.3
        }
      ]
    }
  ],
  cor: {
    p: [3, 5, 5, 3, 5, 5],
    e: "Nel calcio a 5 il cuore resta vicino al 90% del massimo per gran parte del gioco: i cambi volanti servono a tenere il ritmo. Nel calcio a 11 si corre di più ma a intensità media più bassa.",
    m: [
      ["Calciare", "retto del femore, ileopsoas, addominali"],
      ["Scattare e frenare", "ischiocrurali, glutei, quadricipiti"],
      ["Cambiare direzione", "adduttori e peronieri"],
      ["Proteggere palla", "glutei e muscoli del tronco"]
    ],
    d: [
      "Nel calcio a 5 professionistico si gioca in media al 90% della frequenza cardiaca massima e al 75% del massimo consumo di ossigeno.",
      "Castagna e altri, Journal of Science and Medicine in Sport, 2009",
      "10.1016/j.jsams.2008.02.001"
    ]
  },
  inf: [
    ["Flessori della coscia", "Scatti a fine partita, da stanchi.", "Discesa lenta in ginocchio due volte a settimana, scatti veri anche in allenamento."],
    ["Ginocchio", "Cambi di direzione con il piede bloccato. Nelle ragazze il crociato si rompe più spesso.", "Il programma di riscaldamento FIFA 11+ riduce gli infortuni di circa il 40%: corsa, forza, equilibrio, salti."],
    ["Caviglia", "Contrasti e atterraggi.", "Equilibrio con la palla: su un piede, passaggi con l'altro."],
    ["Testa", "Scontri aerei e colpi ripetuti.", "Pochi colpi di testa, palloni leggeri. Dopo un trauma non si rientra."]
  ],
  ris: [
    ["3 min", "Corsa, ginocchia alte, corsa laterale, cambi di direzione."],
    ["3 min", "Forza: plank, discesa in ginocchio, squat, equilibrio su un piede."],
    ["2 min", "Atterraggi e balzi laterali."],
    ["3 min", "Torello cinque contro due, tocchi liberi e poi due."]
  ],
  prog: [
    {
      t: "Palla al piede",
      ob: "Controllo e guida",
      es: ["Tutti con la palla in uno spazio stretto, cambi di direzione al segnale", "Stop di suola e giro"],
      ok: "Guidi la palla guardando le mani alzate dell'insegnante."
    },
    {
      t: "Passa e muoviti",
      ob: "Non restare dove hai passato",
      es: ["Quadrato: passa e segui la palla", "Triangolo con passaggio di prima"],
      ok: "10 passaggi di fila in movimento."
    },
    {
      t: "Superiorità",
      ob: "Leggere due contro uno",
      es: ["Due contro uno verso una porticina", "Quattro contro due in un quadrato"],
      ok: "Sai quando passare e quando tirare dritto."
    },
    {
      t: "Tre contro tre",
      ob: "Attaccare e difendere",
      es: ["Quattro porticine, due per squadra", "Gol doppio se tutti hanno toccato la palla"],
      ok: "Quando perdi palla ripieghi subito."
    },
    {
      t: "Partita a 5",
      ob: "Ruoli e regole",
      es: ["Disposizione a rombo: difensore, due laterali, attaccante", "Rimesse in 4 secondi"],
      ok: "La squadra si gestisce da sola, cambi compresi."
    }
  ],
  ese: [
    {
      n: "Torello",
      org: "5 contro 2",
      q: "5 minuti",
      c: "Cinque in cerchio si passano la palla, due al centro cercano di prenderla.",
      f: "Tre tocchi.",
      d: "Un tocco."
    },
    {
      n: "Porta mobile",
      org: "4 contro 4",
      q: "3 partite da 4 minuti",
      c: "Due compagni reggono un bastone e si spostano: si segna passando sotto.",
      f: "Due porte mobili.",
      d: "La porta corre."
    },
    {
      n: "Il gol di tutti",
      org: "5 contro 5 misto",
      q: "partita da 8 minuti",
      c: "Ragazze e ragazzi insieme: dopo tre gol di giocatori diversi si raddoppia il punteggio.",
      f: "Campo più grande.",
      d: "Massimo due tocchi."
    },
    {
      n: "Uno contro il portiere",
      org: "a file",
      q: "6 prove",
      c: "Partenza da metà campo, 6 secondi per concludere.",
      f: "Tiro libero da 6 metri.",
      d: "Con un difensore che rincorre."
    },
    {
      n: "Passa e occupa",
      org: "gruppi di 5",
      q: "8 minuti",
      c: "Quattro coni a rombo e un giocatore in più: passi e corri al cono della palla, chi riceve gioca subito.",
      f: "Tre tocchi.",
      d: "Due palloni."
    },
    {
      n: "Corridoio",
      org: "2 contro 1",
      q: "8 azioni",
      c: "Corridoio di 6 × 15 metri con porticina: chi ha palla punta il difensore, poi sceglie.",
      f: "Difensore che cammina.",
      d: "Cinque secondi di tempo."
    },
    {
      n: "Rimessa in quattro",
      org: "5 contro 5",
      q: "10 rimesse",
      c: "Ogni squadra prepara due schemi su rimessa laterale e li prova contro una difesa vera.",
      f: "Difesa ferma.",
      d: "La difesa conosce già uno dei due."
    },
    {
      n: "Porta girevole",
      org: "4 contro 4",
      q: "3 volte 4 minuti",
      c: "Appena segni devi uscire e far entrare un compagno: chi resta gioca in inferiorità per qualche secondo.",
      f: "Esce chi vuole.",
      d: "Esce chi ha fatto l'assist."
    }
  ],
  per: {
    t: "Percorso tecnico",
    mat: "palloni a rimbalzo ridotto, coni, porticine",
    tempo: "2 minuti per stazione, 2 giri",
    st: [
      ["Slalom", "Con interno, esterno e suola."],
      ["Muro", "Passaggio e stop."],
      ["Triangolo", "Passa e vai in tre."],
      ["Porticine", "Tiro preciso da 6 metri."],
      ["Scaletta", "Piedi rapidi senza palla, poi con la palla."],
      ["Uno contro uno", "Supera il cono e tira."]
    ]
  },
  mod: [
    ["Amici con la palla", "Guida, stop di suola, cambi di direzione.", "Guidi a testa alta."],
    ["Passare", "Interno, triangoli, quadrato.", "Dieci passaggi in movimento."],
    ["Vincere due contro uno", "Superiorità, finta di passaggio, tiro.", "Scegli al momento giusto."],
    ["Difendere insieme", "Temporeggiare, coprire, pressare al segnale.", "La squadra si muove unita."],
    ["Rombo e rotazioni", "Posizioni, rimesse, schemi su angolo.", "Occupate sempre i quattro vertici."],
    ["Torneo misto", "Partite da otto minuti, arbitri, falli cumulativi, classifica del rispetto.", "I cambi avvengono senza fermare il gioco."]
  ],
  casi: [
    ["Calcio a 5: un attaccante aspetta la palla da solo davanti al portiere. Fuorigioco?", "No, nel calcio a 5 non esiste."],
    ["Il sesto fallo di squadra avviene a metà campo. Che cosa assegni?", "Tiro libero senza barriera, dal punto dei 10 metri."],
    ["Calcio a 11: il portiere tiene la palla in mano per 10 secondi. Che cosa fischi?", "Calcio d'angolo per gli avversari."]
  ],
  qz: [
    ["Due contro uno: quando conviene passare?", ["Subito, appena ricevi la palla", "Quando il difensore si avvicina a te", "Quando sei già davanti al portiere", "Mai: meglio tirare da lontano"], 1, "Prima lo attiri, poi passi: se passi troppo presto fa in tempo a spostarsi."],
    ["Nel calcio a 5 il tuo compagno è stanco. Come si fa il cambio?", ["Si aspetta che l'arbitro fermi il gioco e lo autorizzi", "Il compagno entra e, appena può, lui esce dal campo", "Esce dalla zona dei cambi e il compagno entra", "Si chiede un time-out e si cambia davanti alla panchina"], 2, "Il cambio è volante: prima esce uno, poi entra l'altro, dallo stesso punto."],
    ["Quanti falli cumulativi può fare una squadra prima del tiro libero?", ["Tre", "Quattro", "Sei", "Cinque"], 3, "Dal sesto in ogni tempo scatta il tiro libero senza barriera."],
    ["Quale programma di riscaldamento riduce davvero gli infortuni?", ["FIFA 11+: corsa, forza, equilibrio, salti", "Dieci minuti di stretching statico a coppie", "Tiri in porta dalla distanza, a ritmo libero", "Corsa lenta intorno al campo per tutto il tempo"], 0, "Nelle ricerche gli infortuni calano di circa il 40% nelle squadre che lo fanno con costanza."],
    ["Perché il pallone da calcio a 5 rimbalza poco?", ["Per farlo durare di più sul parquet", "Per rendere più lenti i tiri in porta", "Per giocare palla a terra in spazi piccoli", "Perché pesa il doppio di quello da calcio"], 2, "Così il controllo è più facile e il gioco più veloce."],
    ["Il portiere, nel calcio a 5, riceve il retropassaggio e lo aveva già toccato un attimo prima. Che cosa succede?", ["Fallo: nessun avversario l'aveva toccata", "Si gioca: il portiere può toccarla quando vuole", "Rigore: è fallo di mano dentro l'area", "Si ripete la rimessa con la palla ferma"], 0, "Non può toccarla di nuovo nella propria metà campo se prima non l'ha toccata un avversario."]
  ],
  oss: [
    "Controlla la palla e alza lo sguardo.",
    "Si smarca invece di aspettare fermo.",
    "Passa al momento giusto.",
    "Quando perde palla rientra subito.",
    "Coinvolge tutti e rispetta l'arbitro."
  ],
  sto: [
    ["Dal Rinascimento", "A Firenze si gioca al calcio in piazza, con 27 giocatori per parte: è il calcio storico."],
    ["1863", "A Londra nasce la Football Association, che separa il calcio dal rugby."],
    ["1914", "La notte di Natale, in alcuni tratti del fronte occidentale, soldati inglesi e tedeschi smettono di sparare e qualcuno gioca a pallone."],
    ["1921-1971", "In Inghilterra la federazione vieta alle donne di giocare sui campi dei club: il divieto dura cinquant'anni."],
    ["1930", "A Montevideo Juan Carlos Ceriani inventa il calcio a 5 per far giocare i ragazzi nelle palestre."],
    ["1934 e 1938", "L'Italia vince due Mondiali che il fascismo usa come propaganda."],
    ["2022", "Dal 1° luglio le calciatrici della Serie A sono professioniste: contributi, maternità e minimi di stipendio come gli uomini."],
    ["2026", "Il primo Mondiale maschile a 48 squadre si gioca in Stati Uniti, Canada e Messico."]
  ],
  gen: [
    ["Marta Vieira da Silva", "Brasiliana, sei volte miglior giocatrice del mondo. Ha segnato 17 gol ai Mondiali: nessun'altra ne ha fatti tanti."],
    ["Sara Gama", "Triestina, per anni capitana della nazionale. Si è battuta per il professionismo delle calciatrici, arrivato in Italia nel luglio 2022."],
    ["Bruno Neri", "Mediano della Fiorentina. Nel 1931, all'inaugurazione dello stadio, è l'unico della squadra a non fare il saluto fascista. Muore da partigiano nel 1944."]
  ],
  ada: "Nel calcio a 5 per ciechi il pallone suona e il portiere, che vede, guida la difesa con la voce. Chi va verso la palla deve dire «voy». Esistono anche il calcio per amputati, con le stampelle, e quello in carrozzina elettrica.",
  lega: [
    ["Storia", "La tregua di Natale del 1914, oppure i Mondiali del 1934: sport e propaganda."],
    ["Educazione civica", "Il divieto del calcio femminile e la parità nello sport oggi."],
    ["Matematica", "Analisi di una partita: possesso, tiri e conversione."]
  ],
  temi: ["le-capacita-condizionali", "dal-gioco-allo-sport", "i-metabolismi-energetici"],
  fonti: [
    "IFAB, Laws of the Game 2026/27",
    "FIFA, Futsal Laws of the Game 2025/26",
    "FIGC, Divisione Calcio a cinque",
    "Thorborg e altri, British Journal of Sports Medicine (2017)",
    "Stølen e altri, Sports Medicine (2005)"
  ]
};
