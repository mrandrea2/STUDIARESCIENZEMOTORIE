/* Krav maga e difesa personale — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).kravmaga = {
  id: "kravmaga",
  tipo: "i",
  n: "Krav maga e difesa personale",
  col: "#1C6A5A",
  campo: "kravmaga",
  fr: "La difesa migliore è accorgersi prima e andare via.",
  tg: ["chiuso", "decisione", "coppia", "semplice", "pocospazio"],
  idea: "Il krav maga non è uno sport da gara: è un metodo di difesa. Il primo obiettivo non è vincere, è tornare a casa. Per questo l'ordine è sempre lo stesso: osserva, evita, usa la voce, liberati, allontanati, chiedi aiuto. La tecnica fisica è l'ultima risorsa.",
  num: [
    ["112", "il numero unico di emergenza"],
    ["1522", "contro violenza e stalking, gratuito, 24 ore su 24"],
    ["2 braccia", "la distanza minima da chi ti mette a disagio"],
    ["0", "gare: qui l'obiettivo è allontanarsi"]
  ],
  mis: [
    ["Spazio", "tre metri per tre a coppia, pavimento libero"],
    ["Colpitori", "cuscini imbottiti: si colpiscono quelli, mai le persone"],
    ["App Where ARE U", "chiama il 112 e invia la tua posizione, anche senza parlare"],
    ["App YouPol", "della Polizia di Stato: segnala bullismo, spaccio, violenze in casa"],
    ["Telefono carico", "e un contatto di emergenza sulla schermata di blocco"],
    ["Parola d'ordine", "una frase concordata con amici o famiglia che vuol dire «vieni a prendermi»"]
  ],
  reg: [
    ["Prevenire", "Guarda dove sono le uscite, non isolarti con chi non conosci, tieni libere le mani e le orecchie."],
    ["Distanza", "Se qualcuno si avvicina troppo fai un passo indietro e di lato. Mani aperte davanti al petto: calmano e proteggono."],
    ["Voce", "Frasi corte e forti: «Fermati», «Stai lontano». Attirano l'attenzione di chi è vicino."],
    ["Beni e persone", "Se vogliono telefono o soldi, lasciali. Un oggetto si ricompra."],
    ["Legittima difesa", "L'articolo 52 del codice penale permette di difendersi da un pericolo attuale e ingiusto, se è necessario e in proporzione all'offesa. Quando il pericolo è finito, finisce anche la difesa."],
    ["Dopo", "Vai in un luogo sicuro, chiama il 112 e racconta subito a un adulto di cui ti fidi che cosa è successo."]
  ],
  scu: "La lezione è metà movimento e metà ragionamento. Si parte da voce, distanza e vie d'uscita; le liberazioni arrivano dopo. Ogni scena si può interrompere, e chi non se la sente osserva e prende appunti.",
  sic: "Chi dice «stop» o batte la mano ferma subito l'esercizio. Niente colpi ai compagni, niente prese al collo, niente simulazioni con armi. Nessuna tecnica rende invincibili: davanti a un'arma si scappa o si obbedisce. Se una scena ti fa stare male puoi fermarti senza spiegare il perché.",
  glo: [
    ["Legittima difesa", "Difendersi da un pericolo attuale e ingiusto, in proporzione all'offesa."],
    ["De-escalation", "Abbassare la tensione con voce, parole e distanza."],
    ["Consapevolezza", "Accorgersi di ciò che succede intorno, senza vivere nella paura."],
    ["Stalking", "Controllare, seguire, scrivere in modo ripetuto fino a spaventare: in Italia è reato dal 2009."],
    ["Consenso", "Un «sì» libero, chiaro, che si può ritirare in qualsiasi momento."],
    ["Linea di attacco", "La direzione da cui arriva chi ti viene incontro."],
    ["Colpitore", "Cuscino imbottito che assorbe le spinte."],
    ["Reazione di blocco", "Il corpo si immobilizza per la paura: è automatica e non è una colpa."]
  ],
  gst: [
    {
      n: "Liberarsi da una presa al polso",
      w: 320,
      k: [
        {
          n: "La presa",
          t: -90,
          L: [80, 92, 0],
          R: [100, 92, 0],
          A: [38, 12],
          B: [70, 40],
          x: 128,
          tx: "Il punto debole è il pollice: è uno solo, contro quattro dita.",
          m: ""
        },
        {
          n: "Ruota il polso",
          s: 0.5,
          t: -94,
          L: [86, 100, 0],
          R: [106, 100, 0],
          A: [44, -52],
          B: [40, -40],
          x: 122,
          tx: "Gira l'avambraccio verso il suo pollice e avvicina il gomito al corpo.",
          m: "avambraccio e bicipite"
        },
        {
          n: "Tira con il corpo",
          s: 0.25,
          t: -106,
          L: [96, 104, 0],
          R: [106, 101, 0],
          A: [98, -72],
          B: [30, -60],
          x: 106,
          tx: "Fai un passo indietro e strappa con tutto il busto, non solo con il braccio.",
          m: "dorsali, glutei, gambe"
        },
        {
          n: "Mani davanti",
          s: 0.4,
          t: -96,
          L: [80, 98, 0],
          R: [104, 100, 0],
          A: [42, -50],
          B: [36, -44],
          x: 92,
          tx: "Mani aperte tra te e l'altro. «Stai lontano», a voce alta.",
          m: "voce e distanza"
        },
        {
          n: "Allontanati",
          s: 0.5,
          t: -100,
          L: [150, 78, 180],
          R: [66, 14, 90],
          A: [124, 220],
          B: [46, 118],
          x: 40,
          tx: "Corri verso luce e persone. Poi chiama aiuto.",
          m: "gambe"
        }
      ],
      due: [
        { t: -90, L: [100, 88, 180], R: [82, 90, 180], A: [152, 160], B: [104, 120], x: 192 },
        { t: -92, L: [100, 88, 180], R: [82, 90, 180], A: [160, 172], B: [104, 120], x: 190 },
        { t: -98, L: [100, 88, 180], R: [82, 90, 180], A: [150, 168], B: [104, 120], x: 186 },
        { t: -90, L: [98, 90, 180], R: [84, 90, 180], A: [110, 120], B: [100, 112], x: 200 },
        { t: -90, L: [96, 90, 180], R: [86, 90, 180], A: [96, 100], B: [94, 100], x: 206 }
      ]
    }
  ],
  fond: [
    ["Posizione neutra", "Piedi sfalsati, ginocchia morbide, mani aperte all'altezza del petto.", "Pugni chiusi: sembrano una sfida."],
    ["Spostamento", "Esci di lato rispetto alla linea dell'altro, non dritto all'indietro.", "Incrociare i piedi."],
    ["Liberarsi da una presa al polso", "Ruota il polso verso il pollice di chi ti tiene, che è il punto debole, e tira via con tutto il corpo.", "Tirare solo di braccio."],
    ["Protezione della testa", "Gomiti davanti e mani sulle tempie, mento basso.", "Chiudere gli occhi e voltare le spalle."],
    ["Fuga", "Appena sei libero corri verso luce e persone.", "Restare a discutere."]
  ],
  ruo: {
    t: "Chi ti può aiutare",
    v: [
      ["112", "Emergenza: polizia, carabinieri, ambulanza, vigili del fuoco."],
      ["1522", "Violenza e stalking: gratuito, giorno e notte, anche in chat."],
      ["19696 e chat di Telefono Azzurro", "Per bambini e adolescenti che vogliono parlare con qualcuno."],
      ["114", "Emergenza infanzia: quando un minore è in pericolo."],
      ["Un adulto di cui ti fidi", "Un genitore, un insegnante, lo sportello di ascolto della scuola: raccontare presto cambia le cose."]
    ]
  },
  tat: {
    t: "Nella vita di ogni giorno",
    v: [
      ["Per strada", "Un auricolare solo, telefono in tasca quando attraversi zone isolate, strada illuminata anche se più lunga."],
      ["Sui mezzi", "Siediti vicino al conducente o ad altre persone. Se qualcuno ti segue, scendi dove c'è gente ed entra in un negozio."],
      ["Online", "Non pubblicare la posizione in tempo reale. Se qualcuno ti minaccia o ti chiede foto, salva le prove, blocca, parlane."],
      ["In gruppo", "Decidete prima come si torna a casa. Chi vuole andare via va accompagnato, senza discussioni."],
      ["Se vedi una scena", "Non serve fare l'eroe: chiama aiuto, resta vicino, fai domande alla vittima («Ci conosciamo?») per darle una via d'uscita."]
    ]
  },
  sch: [
    {
      n: "Esci di lato, non all'indietro",
      vz: [20, 11],
      sf: "<rect x=\"16.4\" y=\".6\" width=\"3\" height=\"2.6\" class=\"cp-f\"/><path d=\"M16.4 .6v2.6\" class=\"cp-n\"/>",
      g: { tu: [7, 5.6], x: [12.6, 5.6] },
      st: [
        { tx: "Qualcuno si avvicina troppo. Mani aperte davanti, voce ferma: «Stai lontano». Intanto cerca l'uscita.", m: { x: [10.4, 5.6] }, s: 1.2 },
        { tx: "Se arretri in linea retta lui è più veloce: chi avanza vede dove va, tu no.", m: { tu: [4.6, 5.6], x: [7.4, 5.6] }, s: 1.2 },
        {
          tx: "Un passo di lato e la sua linea di corsa non passa più da te. Deve fermarsi e girarsi.",
          m: { tu: [[5, 3.4], [7.4, 2.6]], x: [5.4, 5.8] },
          s: 1.2
        },
        { tx: "Quel secondo ti basta per correre verso la porta, la luce, le persone. Poi chiama aiuto.", m: { tu: [17.4, 1.9], x: [8.6, 4.2] }, s: 1.4 }
      ]
    }
  ],
  cor: {
    p: [3, 4, 2, 3, 4, 5],
    e: "Nel pericolo sale l'adrenalina: il cuore accelera, le mani tremano, lo sguardo si stringe. I gesti fini diventano difficili, quelli semplici e ripetuti restano. Per questo si allenano poche cose.",
    m: [
      ["Voce forte", "diaframma e addominali"],
      ["Liberazioni", "rotazione del busto e gambe, più che il braccio"],
      ["Fuga", "glutei, quadricipiti, polpacci"],
      ["Protezione", "spalle e dorsali, che tengono su i gomiti"]
    ],
    d: [
      "In Malawi un corso scolastico di autodifesa e consapevolezza ha ridotto di circa un terzo le aggressioni sessuali subite dalle studentesse.",
      "Decker e altri, BMC Public Health, 2018",
      "10.1186/s12889-018-6220-0"
    ]
  },
  inf: [
    ["Polsi e dita", "Prese strappate a tutta forza.", "Intensità concordata prima. Togli anelli, bracciali e orologi."],
    ["Cadute", "Spinte più forti del previsto.", "Imparare a sedersi e rotolare prima di provare le spinte."],
    ["Disagio", "Una scena può ricordare un'esperienza vera.", "Si può uscire dall'esercizio in ogni momento, senza spiegazioni. L'insegnante è disponibile dopo."]
  ],
  ris: [
    ["2 min", "Camminata tra i compagni cambiando sempre direzione."],
    ["2 min", "Mobilità di spalle, polsi, anche."],
    ["2 min", "Tre livelli di voce: normale, decisa, forte."],
    ["3 min", "Tocca la spalla: a coppie, tocca senza farti toccare."]
  ],
  prog: [
    {
      t: "Osserva",
      ob: "Riconoscere uscite e segnali di rischio",
      es: [
        "Hai 10 secondi per guardare la palestra: poi, a occhi chiusi, indica le uscite",
        "Cammina tra i compagni cambiando sempre direzione prima del contatto"
      ],
      ok: "Sai indicare due vie d'uscita."
    },
    {
      t: "Usa distanza e voce",
      ob: "Mettere un limite chiaro",
      es: ["A coppie: uno avanza, l'altro dice «fermati» quando la distanza non va più bene", "Prova tre volumi di voce"],
      ok: "La tua voce si sente da tutta la palestra."
    },
    {
      t: "Liberati",
      ob: "Uscire da prese semplici",
      es: ["Presa a un polso, poi a due", "Presa al braccio o allo zaino: ruota e allontanati"],
      ok: "Ti liberi 5 volte su 5 senza usare la forza massima."
    },
    {
      t: "Proteggiti e parti",
      ob: "Unire protezione e fuga",
      es: ["Il compagno ti spinge piano con un cuscino: copriti, esci di lato, corri al cono", "Colpi a mano aperta solo sul colpitore imbottito"],
      ok: "Tra la liberazione e la corsa non c'è pausa."
    },
    {
      t: "Decidi sotto pressione",
      ob: "Scegliere la risposta più semplice",
      es: ["Scenari brevi: qualcuno chiede il telefono, qualcuno segue, un amico litiga", "Dopo ogni scena il gruppo dice qual era la scelta più sicura"],
      ok: "Scegli la fuga ogni volta che è possibile."
    }
  ],
  ese: [
    {
      n: "Zona di rispetto",
      org: "a coppie",
      q: "6 prove a testa",
      c: "Il compagno si avvicina da direzioni diverse. Alza la mano quando la distanza ti mette a disagio e misuratela.",
      f: "Solo di fronte.",
      d: "Di lato e alle spalle, con occhi chiusi."
    },
    {
      n: "Polso libero",
      org: "a coppie",
      q: "3 serie da 8",
      c: "Presa normale, liberazione verso il pollice, due passi indietro.",
      f: "Presa leggera.",
      d: "Il compagno sceglie il polso senza dirlo."
    },
    {
      n: "Corri alla luce",
      org: "gruppi di 6",
      q: "8 volte",
      c: "Musica e corsa libera. Allo stop un compagno blocca un'uscita: raggiungi l'altra.",
      f: "Tre uscite.",
      d: "Le uscite cambiano mentre corri."
    },
    {
      n: "Colpitore",
      org: "a coppie",
      q: "4 volte 20 secondi",
      c: "Spinte e colpi a mano aperta sul cuscino, poi scatto di 10 metri.",
      f: "Solo spinte.",
      d: "Il segnale di partenza è a sorpresa."
    },
    {
      n: "Cinque secondi",
      org: "a gruppi",
      q: "6 volte",
      c: "Entri in palestra e hai cinque secondi: poi di spalle elenchi uscite, persone, ostacoli.",
      f: "Dieci secondi.",
      d: "Qualcuno cambia posto mentre ti giri."
    },
    {
      n: "Il muro di voce",
      org: "a coppie",
      q: "8 volte",
      c: "Uno avanza con le mani in tasca, l'altro lo ferma con postura, mani aperte e una frase corta.",
      f: "Frase scritta.",
      d: "Chi avanza prova a distrarti con una domanda."
    },
    {
      n: "Zaino libero",
      org: "a coppie",
      q: "6 volte a testa",
      c: "Il compagno afferra lo zaino: sfila le braccia, lascialo e corri al cono.",
      f: "Una sola bretella.",
      d: "Presa improvvisa mentre cammini."
    },
    {
      n: "Che cosa sceglieresti?",
      org: "gruppi di 5",
      q: "15 minuti",
      c: "Sei carte con una situazione. Il gruppo ordina quattro risposte dalla più sicura alla più rischiosa e la spiega.",
      f: "Due risposte.",
      d: "Scrivete voi una situazione."
    }
  ],
  per: {
    t: "Percorso «torno a casa»",
    mat: "coni, cuscini imbottiti, tappetini",
    tempo: "30 secondi di lavoro, 40 di recupero, 3 giri",
    st: [
      ["Osserva", "Memorizza cinque oggetti sul tappeto."],
      ["Voce", "Tre «fermati» sempre più forti."],
      ["Polso", "Liberazioni a coppie."],
      ["Protezione", "Copriti dalle spinte del cuscino."],
      ["A terra", "Rialzati senza dare le spalle."],
      ["Fuga", "Scatto verso il cono più lontano dal compagno."]
    ]
  },
  mod: [
    ["Accorgersi", "Osservazione, vie d'uscita, camminata tra i compagni.", "Indichi due vie d'uscita senza pensarci."],
    ["Mettere un limite", "Distanza, postura, voce.", "Dici «no» con voce e corpo coerenti."],
    ["Liberarsi", "Prese al polso, al braccio, allo zaino.", "Ti liberi con il corpo, non con la forza del braccio."],
    ["Proteggersi e partire", "Copertura, uscita laterale, corsa.", "Dopo la liberazione corri subito."],
    ["Legge e diritti", "Legittima difesa, denuncia, numeri utili, ruolo di chi assiste.", "Sai spiegare quando una difesa è legittima."],
    ["Scenari", "Situazioni recitate e discusse in gruppo.", "Scegli la risposta più sicura e la motivi."]
  ],
  casi: [
    ["Un ragazzo più grande ti chiede il telefono con tono minaccioso. Nessuno intorno.", "Glielo dai, ti allontani e chiami aiuto. La tua salute vale più del telefono."],
    ["Ti sei liberato e chi ti teneva resta fermo. Puoi colpirlo?", "No: il pericolo è finito e non sarebbe più legittima difesa. Vai via."],
    ["Un'amica ti racconta che qualcuno la segue e le scrive di continuo.", "Le credi, non la lasci sola e ne parlate con un adulto. Il numero 1522 risponde sempre, anche in chat."]
  ],
  qz: [
    ["Qual è la prima difesa?", ["Una tecnica provata molte volte", "Accorgersi in tempo e allontanarsi", "Mostrarsi subito più forti dell'altro", "Avere in tasca un oggetto da usare"], 1, "La maggior parte dei pericoli si evita prima che inizi il contatto."],
    ["Qualcuno ti afferra il polso. Da che parte tiri?", ["Verso l'alto, con uno strappo di spalla", "Verso le sue quattro dita, per aprirle", "Verso il basso, piegando le ginocchia", "Verso il suo pollice, che è il punto debole"], 3, "Il pollice è uno solo contro quattro dita: la presa si apre lì."],
    ["Quando una difesa è legittima?", ["Quando il pericolo è attuale e la risposta proporzionata", "Quando ci si sente offesi e si vuole rispondere", "Anche dopo, se l'altro è appena scappato via", "Quando c'è un testimone che ha visto tutto"], 0, "Lo dice l'articolo 52 del codice penale."],
    ["Perché si allenano pochi gesti semplici?", ["Perché quelli complessi sono vietati ai minorenni", "Perché così in una lezione se ne imparano di più", "Perché sotto stress i gesti fini non riescono", "Perché richiedono meno forza e meno riscaldamento"], 2, "Con l'adrenalina mani e pensiero perdono precisione."],
    ["Un amico è rimasto immobile durante un'aggressione. Che cosa gli dici?", ["Dovevi reagire: eri più grande di lui", "La prossima volta corri, è semplice", "Non è colpa tua: può succedere a chiunque", "Forse non era grave come ti è sembrato"], 2, "Il blocco è una risposta automatica del sistema nervoso."],
    ["Il numero 1522", ["è gratuito, attivo giorno e notte, anche in chat", "è attivo solo in orario di ufficio, da lunedì a venerdì", "serve per le emergenze mediche e le ambulanze", "si può chiamare solo dopo aver compiuto diciotto anni"], 0, "Aiuta anche chi vuole un consiglio per un'altra persona."]
  ],
  oss: [
    "Si accorge di chi si avvicina e tiene la distanza.",
    "Usa una voce chiara e una postura decisa.",
    "Si libera con movimenti semplici, senza far male.",
    "Si allontana appena può.",
    "Rispetta i limiti del compagno e si ferma allo «stop»."
  ],
  sto: [
    ["1910", "Imi Lichtenfeld nasce a Budapest e cresce a Bratislava, dove pratica lotta, pugilato e ginnastica."],
    ["Anni Trenta", "Durante le violenze antisemite organizza la difesa dei quartieri ebraici. Capisce che le regole dello sport in strada non bastano."],
    ["1940", "Lascia Bratislava su un battello di profughi. Più tardi insegna combattimento nell'esercito israeliano."],
    ["Dagli anni Sessanta", "Il metodo viene adattato ai civili e si diffonde nel mondo."]
  ],
  gen: [
    ["Edith Garrud", "Londra, primi anni del Novecento. Alta un metro e cinquanta, insegna il jujitsu alle suffragette e allena le donne che proteggono le attiviste per il diritto di voto."],
    ["Imi Lichtenfeld", "Lottatore e ginnasta, trasforma l'esperienza degli anni Trenta in un metodo per chi non ha tempo di diventare un atleta: gesti istintivi, pochi e utili."]
  ],
  ada: "Chi è in carrozzina lavora su voce, distanza, freno e liberazioni da seduto; chi non vede sul riconoscere direzione e distanza dai suoni. La regola resta la stessa: creare spazio e raggiungere aiuto.",
  lega: [
    ["Educazione civica", "Articolo 52 del codice penale: quando la difesa è legittima e quando non lo è."],
    ["Storia", "L'antisemitismo nell'Europa degli anni Trenta."],
    ["Scienze", "Adrenalina e reazione di attacco, fuga o blocco: perché a volte ci si paralizza, e non è una colpa."]
  ],
  temi: ["il-sistema-endocrino", "psicologia-dello-sport", "il-sistema-nervoso"],
  fonti: [
    "Codice penale, articolo 52",
    "Dipartimento per le pari opportunità, numero 1522",
    "Schaflechner, Krav Maga: History, Representation, and Globalization, Martial Arts Studies (2021)",
    "Decker e altri, BMC Public Health (2018)",
    "Telefono Azzurro, linee di ascolto; Polizia di Stato, app YouPol"
  ],
  et: { reg: "Principi essenziali", casi: "Che cosa fai?", casiS: "Scegli la risposta più sicura, poi apri e controlla." }
};
