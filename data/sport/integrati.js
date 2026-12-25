/* Baskin e sitting volley — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).integrati = {
  id: "integrati",
  tipo: "s",
  n: "Baskin e sitting volley",
  col: "#A01C5C",
  campo: "baskin",
  fr: "Le regole si adattano alle persone, non il contrario.",
  tg: ["chiuso", "palla", "gruppo", "semplice"],
  idea: "Nel baskin giocano insieme persone con e senza disabilità, ragazze e ragazzi. Ognuno ha un ruolo da 1 a 5 secondo ciò che sa fare, e il punteggio dipende dal contributo di tutti. Nel sitting volley si sta seduti a terra: tutti partono dalla stessa altezza.",
  num: [
    ["6", "giocatori in campo per squadra"],
    ["4 canestri", "due normali e due laterali più bassi"],
    ["23", "la somma massima dei ruoli in campo nel baskin"],
    ["1,15 e 1,05 m", "la rete del sitting volley, uomini e donne"]
  ],
  mis: [
    ["Campo da baskin", "quello da basket, con due aree a metà campo di 3 m di raggio"],
    ["Canestri", "due normali e due laterali, a 2,20 e 1,10 m da terra"],
    ["Tempi del baskin a scuola", "quattro da 6 minuti"],
    ["Campo da sitting volley", "10 × 6 m, linea d'attacco a 2 m"],
    ["Rete", "1,15 m uomini, 1,05 m donne"],
    ["Palloni", "di pesi e misure diverse, secondo chi li usa"]
  ],
  reg: [
    ["Ruoli del baskin", "Da 1 (tira da fermo) a 5 (gioca con le regole del basket). Il ruolo dipende dal movimento, non dalla diagnosi."],
    ["Pivot", "I ruoli 1 e 2 tirano ai canestri laterali, dentro un'area protetta. Nessuno può marcarli e hanno 10 secondi."],
    ["Marcature", "Puoi difendere solo su un giocatore del tuo stesso ruolo o più alto. Fermare uno di ruolo più basso è fallo."],
    ["Tiri limitati", "Un ruolo 5 può tirare al massimo tre volte per tempo: per vincere deve far giocare gli altri."],
    ["Tutor", "Un compagno può accompagnare chi ha un ruolo 1, 2 o 3."],
    ["Sitting volley", "Sei contro sei su un campo di 10 × 6 metri. Quando tocchi la palla il bacino deve stare a terra. Si può murare la battuta."]
  ],
  scu: "Bastano due cerchi appesi alla spalliera per fare i canestri laterali, e un elastico teso a un metro per il sitting volley. I ruoli si scelgono insieme, guardando che cosa sa fare ognuno.",
  sic: "Spazio libero attorno ai canestri laterali. Nel sitting volley pavimento pulito, pantaloni lunghi e niente braccialetti. Chiedi sempre prima di toccare o spostare una carrozzina.",
  glo: [
    ["Pivot", "Nel baskin, chi tira ai canestri laterali: ruoli 1 e 2."],
    ["Tutor", "Il compagno che accompagna un giocatore senza sostituirsi a lui."],
    ["Ruolo", "Nel baskin, il numero da 1 a 5 che dice come giochi."],
    ["Equità", "Dare a ognuno ciò che gli serve per partecipare davvero."],
    ["Accessibilità", "Spazi, regole e parole che tutti possono usare."],
    ["Goalball", "Sport per ciechi: palla sonora da far rotolare in porta."],
    ["Classificazione", "Nello sport paralimpico, il sistema che rende il confronto equo."],
    ["Adattamento", "Cambiare una regola, un attrezzo o uno spazio perché tutti giochino."]
  ],
  gst: [
    {
      n: "Spostarsi e palleggiare da seduti",
      w: 320,
      br: 9,
      k: [
        {
          n: "Pronto",
          t: -86,
          L: [-30, 30, -60],
          R: [-14, 14, -60],
          A: [84, 40],
          B: [70, 20],
          x: 96,
          b: [252, 150],
          tx: "Seduto, busto dritto, mani libere e pronte. Le gambe stanno dove ti danno equilibrio.",
          m: "addominali e schiena"
        },
        {
          n: "Mani dietro il bacino",
          s: 0.4,
          t: -98,
          c: -88,
          L: [-34, 34, -50],
          R: [-18, 18, -50],
          A: [122, 98],
          B: [116, 96],
          x: 98,
          b: [226, 172],
          tx: "Appoggia le mani vicino ai fianchi, dita larghe.",
          m: "tricipiti"
        },
        {
          n: "Spingi",
          s: 0.3,
          t: -84,
          L: [-24, 24, -60],
          R: [-10, 10, -60],
          A: [142, 112],
          B: [136, 110],
          x: 132,
          b: [196, 168],
          tx: "Sposta il bacino con una spinta corta. È il momento in cui puoi sollevarlo un poco: la palla è ancora lontana.",
          m: "tricipiti, dorsali, addominali"
        },
        {
          n: "Palleggia",
          s: 0.3,
          t: -88,
          c: -96,
          L: [-28, 28, -60],
          R: [-12, 12, -60],
          A: [-34, -108],
          B: [-26, -100],
          x: 136,
          b: "m",
          bo: [4, -10],
          tx: "Bacino a terra, mani sopra la fronte, spinta di braccia e dita.",
          m: "tricipiti, deltoidi, addominali"
        },
        {
          n: "Accompagna",
          s: 0.5,
          t: -88,
          L: [-28, 28, -60],
          R: [-12, 12, -60],
          A: [-60, -66],
          B: [-56, -62],
          x: 136,
          b: [286, 128],
          ba: 16,
          tx: "Le braccia restano nella direzione del passaggio.",
          m: ""
        }
      ]
    }
  ],
  fond: [
    ["Passaggio al pivot", "Fermati, guarda il compagno negli occhi, passa piano nelle mani.", "Passare in corsa e troppo forte."],
    ["Aiuto giusto", "Chiedi «come preferisci?» e lascia fare ciò che l'altro sa fare da solo.", "Fare al suo posto."],
    ["Spostamento da seduti", "Mani dietro il bacino, spingi con le braccia, poi mani pronte alla palla.", "Alzare il bacino mentre giochi la palla."],
    ["Tiro laterale", "Ritmo tranquillo, stessa posizione ogni volta.", "Mettere fretta a chi tira."]
  ],
  ruo: {
    t: "I ruoli del baskin",
    v: [
      ["Ruolo 1", "Non si sposta da solo o usa la carrozzina elettrica. Tira dall'area laterale: la palla gliela porta un compagno."],
      ["Ruolo 2", "Cammina ma non corre: tira al canestro laterale alto."],
      ["Ruolo 3", "Usa le mani, cammina e corre piano, con poca coordinazione."],
      ["Ruolo 4", "Corre in modo fluido e palleggia con regolarità."],
      ["Ruolo 5", "Ha tutti i fondamentali: gioca quasi come nel basket."]
    ]
  },
  tat: {
    t: "Tattica",
    v: [
      ["Il pivot è un'arma", "I ruoli 1 e 2 non possono essere marcati: se il passaggio arriva bene, il tiro è quasi sempre aperto."],
      ["Conta i tiri", "Un ruolo 5 ne ha pochi: usarli tutti nei primi due minuti è un errore di squadra."],
      ["Crea l'accoppiamento giusto", "Se un ruolo 5 trascina via il difensore, un ruolo 4 trova spazio."],
      ["Nel sitting volley muoviti prima", "Da seduti ci si sposta piano: chi legge in anticipo arriva, chi aspetta allunga solo le braccia."],
      ["Mura la battuta", "È permesso, ed è la differenza più grande con la pallavolo in piedi."]
    ]
  },
  sch: [
    {
      n: "Baskin: l'assist al pivot",
      c: "baskin",
      g: { 2: [14, 1.7], 4: [9, 3.6], 5: [6, 9], x5: [8.4, 8.6], x4: [11, 4.6] },
      b: "5",
      st: [
        { tx: "Il pivot è nella sua area laterale: nessuno può entrare a marcarlo.", m: { 5: [10.4, 7.6], x5: [11.6, 8.4] }, s: 1.2 },
        {
          tx: "Il ruolo 4 si allarga e porta via il suo difensore: si apre la linea di passaggio.",
          m: { 4: [7.4, 1.6], 5: [12.6, 5.6], x4: [9, 2.4], x5: [13.4, 7.2] },
          s: 1.1
        },
        { tx: "Passaggio dal bordo dell'area, lento e all'altezza giusta: un buon assist qui vale quanto un tiro.", b: "2", s: 0.9 },
        { tx: "Il pivot ha dieci secondi e nessuno davanti. Gli altri si preparano già a difendere.", m: { 4: [8.4, 5], 5: [10, 8] }, b: [14, 0.5], s: 1 }
      ]
    }
  ],
  cor: {
    p: [2, 3, 3, 3, 4, 4],
    e: "Nel baskin l'impegno cambia con il ruolo. Nel sitting volley lavorano soprattutto spalle, braccia e addome: spostarsi da seduti è molto più faticoso di quanto sembri.",
    m: [
      ["Spostarsi da seduti", "tricipiti, gran dorsale, addominali"],
      ["Schiacciare da seduti", "deltoidi, pettorali, rotazione del busto"],
      ["Tirare al canestro laterale", "tricipite, polso, controllo del tronco"]
    ],
    d: [
      "Cento giocatori di sitting volley seguiti per 36 partite di un campionato europeo: chi da seduto arriva più in alto con le mani è anche più efficace in campo.",
      "Molik e altri, Adapted Physical Activity Quarterly, 2017",
      "10.1123/apaq.2015-0028"
    ]
  },
  inf: [
    ["Mani e polsi", "Nel sitting volley reggono il corpo a ogni spostamento.", "Mobilità dei polsi, pause brevi, pavimento pulito."],
    ["Spalla", "Schiacciate e spostamenti ripetuti.", "Elastici, alternanza dei ruoli."],
    ["Urti con le carrozzine", "Piedi e mani vicino alle ruote.", "Regola di classe: nessuno corre entro un metro dai canestri laterali."]
  ],
  ris: [
    ["2 min", "Passaggi in cerchio dicendo il nome di chi riceve."],
    ["3 min", "Spostamenti da seduti: avanti, indietro, di lato."],
    ["2 min", "Mobilità di spalle e polsi."],
    ["3 min", "Tiri ai canestri laterali, tutti provano da seduti."]
  ],
  prog: [
    {
      t: "Cambia punto di vista",
      ob: "Capire i ruoli",
      es: ["Gioco di passaggi con un vincolo: una mano, seduti, bendati con guida", "Cerchio: che cosa mi ha aiutato?"],
      ok: "Sai proporre un adattamento."
    },
    {
      t: "Sitting volley a coppie",
      ob: "Spostarsi e palleggiare da seduti",
      es: ["Spostamenti senza palla, poi con palloncino", "Scambio cooperativo sopra un elastico a un metro"],
      ok: "Scambio di 8 tocchi."
    },
    { t: "Tre contro tre seduti", ob: "Ricezione, alzata, attacco", es: ["Campo 6 × 4 metri", "Palla leggera"], ok: "Tre tocchi in metà delle azioni." },
    {
      t: "Baskin: impara il tuo ruolo",
      ob: "Regole di marcatura",
      es: ["Tiri ai canestri laterali", "Due contro due tra pari ruolo"],
      ok: "Marchi solo chi puoi marcare."
    },
    {
      t: "Partita di baskin",
      ob: "Far segnare tutti",
      es: ["Quattro tempi brevi con formazioni diverse", "Obiettivo: ogni ruolo ha tirato almeno una volta"],
      ok: "Tutti hanno partecipato all'attacco."
    }
  ],
  ese: [
    {
      n: "Staffetta seduta",
      org: "squadre da 5",
      q: "4 giri",
      c: "Dieci metri da seduti spingendo con le mani, con la palla tra le gambe.",
      f: "Cinque metri.",
      d: "Con passaggio di palla a metà."
    },
    {
      n: "Palloncino",
      org: "gruppi di 6",
      q: "5 minuti",
      c: "Seduti in cerchio, il palloncino non deve toccare terra: non puoi toccarlo due volte di fila.",
      f: "Due palloncini lenti.",
      d: "Un palloncino e una palla morbida."
    },
    {
      n: "Tiro di tutti",
      org: "a squadre",
      q: "3 minuti",
      c: "Ogni ruolo ha il suo canestro e il suo punteggio: la squadra decide chi tira e quando.",
      f: "Senza difesa.",
      d: "Con difensori pari ruolo."
    },
    {
      n: "Torball di classe",
      org: "squadre da 3",
      q: "partite a 5",
      c: "Bendati, palla sonora che rotola sul pavimento: si difende ascoltando.",
      f: "Campo stretto.",
      d: "Silenzio totale."
    },
    {
      n: "La regola che manca",
      org: "gruppi di 5",
      q: "12 minuti",
      c: "Si gioca a palla rilanciata finché qualcuno resta escluso: il gruppo si ferma, cambia una regola e riprova.",
      f: "Regole da scegliere in un elenco.",
      d: "Al massimo una regola nuova."
    },
    {
      n: "Muro seduto",
      org: "a coppie",
      q: "3 serie da 8",
      c: "Uno batte da due metri sopra l'elastico, l'altro mura con il bacino a terra.",
      f: "Palla lanciata.",
      d: "Battuta tesa."
    },
    {
      n: "Passaggio perfetto",
      org: "gruppi di 4",
      q: "10 azioni",
      c: "Porta la palla al pivot in quattro secondi e consegnala come preferisce: in mano, rimbalzata, sulle gambe.",
      f: "Senza tempo.",
      d: "Con due difensori dei ruoli 4 e 5."
    },
    {
      n: "Goalball di classe",
      org: "3 contro 3",
      q: "partite da 5 minuti",
      c: "Tutti bendati, palla che suona, porta larga come il campo: si difende sdraiandosi di lato.",
      f: "Porta stretta.",
      d: "Pubblico in silenzio totale."
    }
  ],
  per: {
    t: "Percorso senza barriere",
    mat: "palloni, elastico, cerchi, bende, canestro basso",
    tempo: "3 minuti per stazione",
    st: [
      ["Seduti", "Palleggio sopra l'elastico."],
      ["Tiro laterale", "Canestro basso da 3 metri."],
      ["Guida", "Slalom bendati, guidati dalla voce."],
      ["Una mano", "Palleggio e passaggio con la mano debole."],
      ["Palla sonora", "Difendi una porta ascoltando."],
      ["Progetto", "Inventa una regola che faccia giocare tutti."]
    ]
  },
  mod: [
    ["Prova tu", "Giochi con un vincolo: una mano, seduti, bendati con guida.", "Racconti che cosa ti ha aiutato."],
    ["Seduti", "Spostamenti, palloncino, palleggio sopra l'elastico.", "Il bacino resta a terra."],
    ["Partita seduta", "Tre contro tre, tre tocchi, muro sulla battuta.", "Scambi di almeno quattro passaggi di campo."],
    ["I ruoli", "Presentazione dei cinque ruoli, tiri laterali, scelta condivisa.", "Conosci chi puoi marcare."],
    ["Baskin", "Quattro tempi brevi, formazioni che ruotano.", "Ogni ruolo ha tirato."],
    ["Festa dello sport", "Torneo aperto a un'altra classe o a un'associazione del territorio.", "Il gruppo accoglie e spiega le regole."]
  ],
  casi: [
    ["Baskin: un ruolo 5 si mette davanti a un ruolo 3 per bloccargli il tiro. Che cosa fischi?", "Fallo: non può difendere su un ruolo più basso."],
    ["Sitting volley: un'atleta schiaccia staccando il bacino da terra. Punto?", "No, è fallo."],
    ["Il ruolo 5 più forte ha già tirato tre volte in questo tempo. Può tirare ancora?", "No. Deve passare."]
  ],
  qz: [
    ["Nel baskin il ruolo dipende", ["dalla diagnosi medica", "da come ti muovi e usi le mani", "dall'età", "dalla simpatia dell'allenatore"], 1, "Conta ciò che sai fare, non il nome di una condizione."],
    ["Chi può marcare un ruolo 3?", ["Chiunque, purché stia a un metro", "Solo un ruolo 5, che è più veloce", "Nessuno: può tirare indisturbato", "Un pari ruolo o un ruolo più basso"], 3, "Non si può difendere su un giocatore di ruolo più basso del proprio."],
    ["Nel sitting volley, mentre tocchi la palla, il bacino", ["deve stare a contatto con il suolo", "può staccarsi, ma solo in attacco a rete", "può staccarsi se la palla è molto alta", "può staccarsi un secondo per ogni set"], 0, "È l'errore più fischiato, soprattutto in difesa e in schiacciata."],
    ["Qual è la differenza tra uguaglianza ed equità?", ["Sono la stessa cosa, detta in due modi", "Equità è far vincere una volta per uno", "Equità è dare a ognuno ciò che gli serve", "Uguaglianza è dare di più a chi ha meno"], 2, "Dare a tutti lo stesso canestro non vuol dire dare a tutti la stessa possibilità."],
    ["Vuoi aiutare un compagno in carrozzina a spostarsi. Che cosa fai?", ["Prendo le maniglie e lo spingo dove serve", "Gli chiedo se e come vuole essere aiutato", "Aspetto in silenzio che arrivi l'insegnante", "Gli porto io la palla, così non si sposta"], 1, "La carrozzina fa parte dello spazio personale: si tocca solo con il permesso."],
    ["Che cosa è permesso nel sitting volley e vietato nella pallavolo?", ["Trattenere la palla", "Fare quattro tocchi", "Attaccare da fuori campo", "Murare la battuta"], 3, "Chi è in prima linea può fermare subito il servizio."]
  ],
  oss: [
    "Guarda il compagno prima di passare.",
    "Chiede come aiutare invece di decidere per l'altro.",
    "Rispetta le marcature permesse.",
    "Coinvolge chi ha toccato meno la palla.",
    "Gioca con impegno, senza regalare e senza umiliare."
  ],
  sto: [
    ["1948", "A Stoke Mandeville, in Inghilterra, il neurologo Ludwig Guttmann organizza gare per reduci con lesioni al midollo: è l'inizio del movimento paralimpico."],
    ["1956", "Nei Paesi Bassi nasce il sitting volley."],
    ["1960", "A Roma si tengono i primi Giochi paralimpici."],
    ["2003", "In una scuola di Cremona, insegnanti e genitori inventano il baskin. Oggi si gioca in tutta Italia e in altri Paesi europei."],
    ["2026", "I Nuovi Giochi della Gioventù mettono il baskin nel programma delle scuole: quattro tempi da sei minuti e tutti in campo."]
  ],
  gen: [
    ["Antonio Bodini e Fausto Cappellini", "Un ingegnere, padre di una ragazza con disabilità, e un insegnante di educazione fisica: a Cremona, nel 2003, scrivono insieme le regole del baskin."],
    ["Morteza Mehrzad", "Iraniano, alto 2,46 metri. Da ragazzo si nasconde in casa; scoperto da un allenatore, vince tre ori paralimpici nel sitting volley."]
  ],
  ada: "Qui l'adattamento è il punto di partenza: prima si guarda chi c'è, poi si scrivono le regole. Puoi farlo con qualsiasi gioco: cambia spazio, attrezzo, tempo o punteggio finché tutti hanno un compito vero. Se in classe nessuno ha una disabilità provate comunque i ruoli: si capisce più così che con una spiegazione.",
  lega: [
    ["Educazione civica", "Articolo 3 della Costituzione e articolo 33, che dal 2023 riconosce il valore educativo e sociale dello sport."],
    ["Storia", "Dalla seconda guerra mondiale alle Paralimpiadi: la storia di Guttmann."],
    ["Diritto", "Uguaglianza e equità: trattare tutti allo stesso modo o dare a ognuno ciò che serve?"]
  ],
  temi: ["disabilita-e-sport-le-paralimpiadi", "dal-gioco-allo-sport", "psicologia-dello-sport"],
  fonti: [
    "EISI, Regolamento di gioco baskin",
    "World ParaVolley, Sitting Volleyball Rules 2025-2028",
    "Comitato Italiano Paralimpico",
    "Nuovi Giochi della Gioventù 2026/27, scheda tecnica del baskin"
  ]
};
