/* Nuoto — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).nuoto = {
  id: "nuoto",
  tipo: "i",
  n: "Nuoto",
  col: "#0B66A8",
  campo: "nuoto",
  fr: "Quattro stili e un avversario comune: la resistenza dell'acqua.",
  tg: ["chiuso", "resistenza", "tecnica", "acqua"],
  idea: "In acqua chi avanza meglio è chi frena meno. La posizione orizzontale e distesa vale più della forza delle bracciate. Per questo i nuotatori esperti fanno meno bracciate dei principianti e vanno più veloci.",
  num: [
    ["4", "stili: farfalla, dorso, rana, stile libero"],
    ["25 e 50 m", "vasca corta e vasca lunga"],
    ["15 m", "il massimo sott'acqua dopo tuffo e virata"],
    ["800 volte", "quanto l'acqua è più densa dell'aria"]
  ],
  mis: [
    ["Vasca lunga", "50 × 25 m, di solito 8 o 10 corsie larghe 2,50 m"],
    ["Vasca corta", "25 m: più virate, quindi tempi più bassi"],
    ["Acqua", "tra 25 e 28 °C nelle gare"],
    ["Blocco di partenza", "alto da 50 a 75 cm sull'acqua"],
    ["Bandierine", "a 5 m dalla parete: avvisano chi nuota a dorso"],
    ["Segno dei 15 m", "entro quel punto la testa deve uscire"],
    ["Attrezzi per allenarsi", "tavoletta, pull buoy, pinne, palette"]
  ],
  reg: [
    ["Stile libero", "Puoi nuotare come vuoi. In virata e all'arrivo una parte del corpo deve toccare la parete."],
    ["Dorso", "Si parte in acqua e si resta supini. In virata è permesso girarsi solo per completare l'azione."],
    ["Rana", "Braccia e gambe si muovono in modo simmetrico. In virata e all'arrivo si tocca con due mani insieme."],
    ["Farfalla", "Le braccia passano insieme sopra l'acqua e le gambe battono unite. Tocco con due mani."],
    ["Subacquea", "Dopo il tuffo e dopo ogni virata la testa deve uscire entro 15 metri. Nella rana vale una regola diversa: una bracciata e una gambata complete."],
    ["Misti", "Nei misti individuali l'ordine è farfalla, dorso, rana, stile libero. Nella staffetta mista si comincia dal dorso."]
  ],
  scu: "Se la scuola non ha una piscina si lavora a secco: mobilità delle spalle, bracciate con elastico, respirazione, posizione distesa contro il muro. In vasca prima viene l'acquaticità, poi lo stile.",
  sic: "Mai soli in acqua e mai tuffi dove l'acqua è bassa. Non fare iperventilazione prima dell'apnea: può far perdere i sensi sott'acqua. Se hai freddo o crampi, vai al bordo e avvisa.",
  glo: [
    ["Assetto", "La posizione del corpo in acqua: più è orizzontale, meno freno crei."],
    ["Presa", "Il momento in cui mano e avambraccio «agganciano» l'acqua."],
    ["Gambata a delfino", "Le due gambe insieme, con un'onda che parte dal busto."],
    ["Virata", "Il cambio di direzione alla parete."],
    ["Pull buoy", "Galleggiante tra le cosce: tiene su le gambe e fa lavorare solo le braccia."],
    ["SWOLF", "Somma di secondi e bracciate in una vasca: misura quanto nuoti in modo economico."],
    ["Resistenza d'onda", "Il freno creato dalle onde che il corpo solleva in superficie."],
    ["Spinta di Archimede", "La forza verso l'alto pari al peso dell'acqua spostata: è quella che ti fa galleggiare."]
  ],
  gst: [
    {
      n: "Bracciata a stile libero",
      w: 300,
      top: 40,
      acqua: true,
      ciclo: true,
      sf: "<path d=\"M0 96q12 -5 25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\" opacity=\".6\"/>",
      k: [
        {
          n: "Entrata",
          t: 2,
          c: 8,
          L: [174, 184, 178],
          R: [188, 180, 184],
          A: [-6, 4],
          B: [158, 172],
          hy: 56,
          x: 140,
          tx: "La mano entra davanti alla spalla, con le dita per prime, e il braccio si allunga.",
          m: "deltoide e gran dorsale in allungamento"
        },
        {
          n: "Presa",
          s: 0.3,
          t: 2,
          c: 8,
          L: [186, 178, 182],
          R: [174, 184, 178],
          A: [18, 84],
          B: [212, 282],
          hy: 56,
          x: 140,
          tx: "Il gomito resta alto e l'avambraccio si mette in verticale, come per appoggiarsi a un muro.",
          m: "gran dorsale e pettorale"
        },
        {
          n: "Trazione",
          s: 0.28,
          t: 2,
          c: 8,
          L: [174, 184, 178],
          R: [188, 180, 184],
          A: [72, 116],
          B: [282, 338],
          hy: 56,
          x: 140,
          tx: "Sposti il corpo oltre la mano. La mano passa sotto la pancia.",
          m: "gran dorsale, pettorale, bicipite"
        },
        {
          n: "Spinta",
          s: 0.24,
          t: 2,
          c: 8,
          L: [186, 178, 182],
          R: [174, 184, 178],
          A: [150, 166],
          B: [346, 360],
          hy: 56,
          x: 140,
          tx: "Finisci accanto alla coscia, con il braccio quasi disteso. È la parte che dà più velocità.",
          m: "tricipite"
        },
        {
          n: "Recupero",
          s: 0.3,
          t: 2,
          c: 8,
          L: [174, 184, 178],
          R: [188, 180, 184],
          A: [218, 288],
          B: [374, 440],
          hy: 56,
          x: 140,
          tx: "Il gomito esce per primo e resta più alto della mano. Il braccio è rilassato: riposa.",
          m: "deltoide, senza sforzo"
        },
        { s: 0.3, t: 2, c: 8, L: [188, 180, 184], R: [174, 184, 178], A: [354, 364], B: [518, 532], hy: 56, x: 140 }
      ]
    }
  ],
  fond: [
    ["Assetto", "Corpo disteso, sguardo verso il fondo, bacino vicino alla superficie.", "Alzare la testa: i piedi affondano."],
    ["Respirazione", "Espira in acqua, poi ruota la testa di lato con il corpo.", "Trattenere il fiato e cercare aria tutta in una volta."],
    ["Gambata a stile", "Parte dall'anca, ginocchio morbido, piede disteso.", "Pedalare."],
    ["Presa e trazione", "La mano entra davanti alla spalla, l'avambraccio si mette in verticale e spinge indietro.", "Spingere l'acqua verso il basso."]
  ],
  ruo: {
    t: "Le specialità",
    v: [
      ["Velocità", "50 e 100 metri: partenza, virata e pochissimi respiri."],
      ["Mezzofondo", "200 e 400 metri: ritmo alto e tecnica che resiste alla fatica."],
      ["Fondo", "800 e 1500 metri: passo costante per otto o quindici minuti."],
      ["Misti", "Quattro stili nella stessa gara: vince chi non ha punti deboli."],
      ["Acque libere", "Da 3 a 10 chilometri in mare o lago: orientarsi conta quanto nuotare."],
      ["Salvamento", "Lo stile serve a portare a riva una persona: è la parte utile a tutti."]
    ]
  },
  tat: {
    t: "Strategia di gara",
    v: [
      ["La parte più veloce è sott'acqua", "Dopo tuffo e virata sei più veloce che in superficie: allungati e batti le gambe a delfino prima di risalire."],
      ["Meno bracciate, stessa velocità", "Conta le bracciate per vasca. Se aumentano mentre il tempo peggiora, stai scivolando meno."],
      ["Passo costante", "Nei 400 e oltre le vasche centrali si nuotano tutte quasi nello stesso tempo."],
      ["La virata è un'occasione", "Accelera verso la parete, spingi forte e resta in linea: in vasca corta spinte e tratti subacquei occupano anche quasi metà della gara."],
      ["In mare guarda avanti", "Ogni 8-10 bracciate alza gli occhi, non la testa, per controllare la direzione."]
    ]
  },
  sch: [
    {
      n: "In tanti nella stessa corsia",
      vz: [25, 5],
      sf: "<path d=\"M0 0H25M0 5H25\" class=\"cp-n\"/><path d=\"M2 2.5H23\" class=\"cp-l cp-h\"/>",
      g: { 1: [2, 3.8], 2: [-0.2, 3.8], 3: [23, 1.2], 4: [16, 1.2] },
      st: [
        {
          tx: "Si tiene la destra, come in strada: si va da un lato e si torna dall'altro.",
          m: { 1: [13, 3.8], 2: [8, 3.8], 3: [12, 1.2], 4: [5, 1.2] },
          s: 1.8
        },
        {
          tx: "Si parte a cinque secondi l'uno dall'altro: chi è dietro non tocca i piedi di chi è davanti.",
          m: { 1: [23, 3.8], 2: [18, 3.8], 3: [2, 1.2], 4: [1.4, 3.8] },
          s: 1.8
        },
        {
          tx: "Si supera solo alla parete: chi è più lento si ferma nell'angolo e lascia passare.",
          m: { 1: [24.4, 4.4], 2: [18, 1.2], 3: [10, 3.8], 4: [15, 3.8] },
          s: 1.8
        }
      ]
    }
  ],
  cor: {
    p: [3, 3, 5, 4, 5, 1],
    e: "I 50 metri sono uno sforzo quasi tutto anaerobico. Dai 200 in su prevale il sistema aerobico. In acqua il calore si perde molto più in fretta che in aria: anche per questo si consuma tanto.",
    m: [
      ["Trazione", "gran dorsale e gran pettorale"],
      ["Spinta finale", "tricipite"],
      ["Gambata", "ileopsoas, quadricipite, glutei"],
      ["Assetto", "addominali e muscoli della schiena, che tengono il corpo disteso"]
    ],
    d: [
      "Su 80 giovani nuotatori di alto livello, nove su dieci avevano avuto male alla spalla. Il problema cresceva con le ore di nuoto alla settimana.",
      "Sein e altri, British Journal of Sports Medicine, 2010",
      "10.1136/bjsm.2008.047282"
    ]
  },
  inf: [
    ["Spalla del nuotatore", "Migliaia di bracciate con la spalla stanca o ruotata male.", "Elastici per i rotatori, volume che cresce piano, gomito alto nella presa."],
    ["Ginocchio del ranista", "La gambata a rana sforza l'interno del ginocchio.", "Riscalda le anche, limita i metri di gambe a rana, ginocchia non troppo larghe."],
    ["Crampi", "Stanchezza, freddo, piede teso a lungo.", "Fermati, galleggia sul dorso e allunga il muscolo. Poi raggiungi il bordo."]
  ],
  ris: [
    ["3 min", "A secco: cerchi delle braccia, scapole avanti e indietro, slanci delle gambe."],
    ["2 min", "Elastico: dieci rotazioni esterne e dieci trazioni per lato."],
    ["4 min", "In acqua: 100 metri facili alternando stile e dorso."],
    ["3 min", "Quattro tratti da 25 metri in progressione, con 20 secondi di pausa."]
  ],
  prog: [
    {
      t: "Ambientati",
      ob: "Galleggiare e respirare",
      es: ["Galleggiamento a stella, prono e supino", "Bolle: espira a lungo in acqua per 10 volte"],
      ok: "Stai fermo a galla 10 secondi, rilassato."
    },
    {
      t: "Scivola",
      ob: "Trovare l'assetto",
      es: ["Spinta dalla parete con braccia distese", "Scivolamento con gambata, 12 metri con tavoletta"],
      ok: "Scivoli per 5 metri senza muoverti."
    },
    {
      t: "Respira nuotando",
      ob: "Unire gambe e respirazione",
      es: ["Gambe con un braccio avanti, respiro laterale", "Tre bracciate e un respiro"],
      ok: "Nuoti 25 metri senza fermarti a respirare."
    },
    {
      t: "Coordina",
      ob: "Stile completo",
      es: ["Bracciata a rincorsa: una mano aspetta l'altra", "Conta le bracciate in una vasca e prova a toglierne due"],
      ok: "Mantieni lo stesso numero di bracciate per 4 vasche."
    },
    {
      t: "Altri stili e virata",
      ob: "Ampliare il repertorio",
      es: ["Dorso con braccia alternate", "Rana: prima gambe con tavoletta, poi braccia", "Virata semplice, poi capriola"],
      ok: "Nuoti 50 metri a stile e 25 a dorso."
    }
  ],
  ese: [
    {
      n: "SWOLF",
      org: "a coppie",
      q: "4 × 25 m",
      c: "Somma secondi e bracciate di una vasca. Più il numero è basso, più sei efficiente.",
      f: "Conta solo le bracciate.",
      d: "Mantieni il punteggio aumentando la velocità."
    },
    {
      n: "Gambe con tavoletta",
      org: "in corsia",
      q: "4 × 25 m, recupero 30 secondi",
      c: "Ritmo regolare e piedi distesi.",
      f: "Con le pinne.",
      d: "Senza tavoletta, braccia avanti."
    },
    {
      n: "Piramide",
      org: "in corsia",
      q: "25-50-75-50-25 m",
      c: "Stesso ritmo in ogni tratto, recupero 20-30 secondi.",
      f: "25-50-25.",
      d: "Ultimo 25 veloce."
    },
    {
      n: "Trasporto simulato",
      org: "a coppie",
      q: "4 × 12 m",
      c: "Porta un compagno che galleggia supino tenendolo sotto le ascelle, solo gambe a rana.",
      f: "Con un galleggiante.",
      d: "Dopo una nuotata di 25 metri."
    },
    {
      n: "Un braccio alla volta",
      org: "in corsia",
      q: "4 × 25 m",
      c: "Nuota con un braccio solo, l'altro disteso avanti. Respira verso il braccio che lavora.",
      f: "Con le pinne.",
      d: "Braccio fermo lungo il fianco."
    },
    {
      n: "Pugni chiusi",
      org: "in corsia",
      q: "4 × 25 m",
      c: "Stile libero a pugni chiusi: impari a spingere con l'avambraccio. Poi riapri le mani e senti la differenza.",
      f: "Solo 12 metri.",
      d: "Alterna 6 bracciate chiuse e 6 aperte."
    },
    {
      n: "Staffetta dei travestimenti",
      org: "squadre da 4",
      q: "2 volte",
      c: "Ogni frazione ha uno stile o un vincolo diverso: gambe con tavoletta, dorso, maglietta addosso, stile libero.",
      f: "Frazioni da 12 metri.",
      d: "Il cambio si dà solo toccando la mano fuori dall'acqua."
    },
    {
      n: "Occhio al passo",
      org: "a coppie",
      q: "6 × 50 m",
      c: "Nuota ogni 50 nello stesso tempo del primo. Il compagno cronometra e parla solo alla fine.",
      f: "4 × 25 metri.",
      d: "Ultimo 50 due secondi più veloce."
    }
  ],
  per: {
    t: "Stazioni in vasca",
    mat: "tavolette, pull buoy, pinne",
    tempo: "4 minuti per corsia, poi si cambia",
    st: [
      ["Corsia 1", "Solo gambe con tavoletta."],
      ["Corsia 2", "Solo braccia con pull buoy."],
      ["Corsia 3", "Tecnica: bracciata a rincorsa."],
      ["Corsia 4", "Dorso."],
      ["Corsia 5", "Stile completo contando le bracciate."],
      ["Bordo", "Recupero: osserva un compagno e dagli un consiglio."]
    ]
  },
  mod: [
    ["Che cosa so fare in acqua?", "Galleggiamento, scivolamento, 25 metri liberi. Ognuno scrive il proprio livello.", "Conosci il tuo punto di partenza."],
    ["Respirare", "Bolle, respirazione laterale con tavoletta, un braccio alla volta.", "Espiri sempre in acqua."],
    ["Scivolare", "Spinte dalla parete, posizioni della testa, conto delle bracciate.", "Fai due bracciate in meno alla stessa velocità."],
    ["Dorso e rana", "Rotazione delle spalle, gambata a rana con tavoletta.", "Nuoti 25 metri in ogni stile."],
    ["Virare", "Virata semplice, capriola lontano dal muro, poi alla parete.", "Esci dalla virata in linea."],
    ["Aiutare in sicurezza", "Prese di trasporto, lancio di un salvagente, chiamata dei soccorsi. Staffetta finale.", "Sai che cosa fare senza metterti in pericolo."]
  ],
  casi: [
    ["Un ranista all'arrivo tocca prima con la destra e poi con la sinistra. Che cosa decidi?", "Squalifica: nella rana e nella farfalla le mani toccano insieme."],
    ["Nello stile libero un'atleta nuota a dorso per metà gara. È regolare?", "Sì, a stile libero si può nuotare qualsiasi stile. Nei misti però lo stile libero deve essere diverso dagli altri tre."],
    ["Un dorsista emerge a 17 metri dopo il tuffo. È valido?", "No, la testa deve uscire entro 15 metri."]
  ],
  qz: [
    ["Che cosa rallenta di più un nuotatore principiante?", ["La mancanza di forza nelle braccia", "Le gambe che affondano e frenano", "La cuffia che non aderisce bene", "Il numero troppo basso di bracciate"], 1, "Alzare la testa fa scendere il bacino: il corpo mostra più superficie all'acqua e frena."],
    ["In vasca corta i tempi sono più bassi. Perché?", ["Perché l'acqua più bassa frena di meno", "Perché le corsie sono molto più larghe", "Perché ci sono più spinte dalla parete", "Perché si respira più spesso che in lunga"], 2, "Ogni virata dà una spinta e un tratto subacqueo veloce."],
    ["Nella staffetta mista chi parte per primo?", ["Il dorsista", "Il delfinista", "Il ranista", "Lo stileliberista"], 0, "Il dorso parte dall'acqua: se fosse dopo, il cambio sarebbe impossibile."],
    ["Perché l'iperventilazione prima dell'apnea è pericolosa?", ["Riempie troppo i polmoni e può danneggiarli in profondità", "Aumenta il battito e consuma in fretta l'ossigeno", "Fa entrare acqua nelle vie respiratorie durante il tuffo", "Abbassa l'anidride carbonica e ritarda l'allarme"], 3, "Il bisogno di respirare dipende dall'anidride carbonica: se manca il segnale, si può svenire sott'acqua."],
    ["Vedi una persona in difficoltà al largo. Qual è la prima cosa da fare?", ["Tuffarti subito, vestito, e raggiungerla a nuoto", "Chiamare aiuto e lanciare qualcosa che galleggia", "Aspettare qualche minuto per capire se fa sul serio", "Gridarle da riva di nuotare più forte verso di te"], 1, "Chi annega si aggrappa e può trascinarti sotto. Prima l'allarme, poi un oggetto che galleggia."],
    ["Che cosa misura lo SWOLF?", ["La profondità della subacquea", "La potenza della gambata", "L'efficienza della nuotata", "La frequenza cardiaca in vasca"], 2, "Somma secondi e bracciate: a parità di velocità, meno bracciate vogliono dire meno spreco."]
  ],
  oss: [
    "Tiene il corpo disteso, con il bacino vicino alla superficie.",
    "Espira in acqua e ruota la testa senza alzarla.",
    "Fa entrare la mano davanti alla spalla, non davanti alla testa.",
    "Batte le gambe partendo dall'anca.",
    "Rispetta il senso di marcia e gli altri in corsia."
  ],
  sto: [
    ["1896", "Ad Atene si gareggia in mare, con l'acqua a circa 13 gradi."],
    ["1912", "A Stoccolma le donne nuotano per la prima volta alle Olimpiadi."],
    ["1973", "Novella Calligaris diventa campionessa del mondo negli 800 stile libero, con il primato mondiale."],
    ["2008", "Federica Pellegrini vince l'oro olimpico nei 200 stile libero. Si allena a Verona con Alberto Castagnetti, a cui oggi è intitolato il centro federale della città."],
    ["2026", "Sara Curtis, piemontese, batte il primato del mondo dei 50 dorso agli Europei di Parigi."]
  ],
  gen: [
    ["Alfréd Hajós", "Ungherese. A tredici anni perse il padre, annegato nel Danubio, e decise di imparare a nuotare bene. Nel 1896, ad Atene, vinse due ori nel mare gelido."],
    ["Thomas Ceccon", "Vicentino, è cresciuto al Centro federale di Verona. Nel 2022 porta il primato dei 100 dorso a 51\"60, nel 2024 vince l'oro olimpico."],
    ["Simone Barlaam", "Milanese, nato con una gamba più corta dell'altra. È tra i nuotatori paralimpici più vincenti: ori ai Giochi di Tokyo e di Parigi."]
  ],
  ada: "Le categorie vanno da S1 a S14: disabilità motorie, visive e intellettive. Chi non vede riceve un tocco sulla testa o sulla spalla, con un'asta morbida, quando arriva alla parete. Protesi e tutori restano fuori: in acqua conta solo il corpo.",
  rec: {
    t: "Primati del mondo in vasca lunga",
    a: "aggiornati ad agosto 2026",
    r: [
      ["50 stile libero", "20\"88 McEvoy", "23\"19 Douglass"],
      ["100 stile libero", "46\"40 Pan Zhanle", "51\"68 Steenbergen"],
      ["1500 stile libero", "14'26\"79 Liebmann", "15'20\"48 Ledecky"],
      ["100 dorso", "51\"60 Ceccon", "57\"13 Smith"],
      ["100 rana", "56\"88 Peaty", "1'04\"13 King"],
      ["100 farfalla", "49\"45 Dressel", "54\"33 Walsh"]
    ],
    n: "Il più veloce nuotatore del mondo va a 8,6 km/h: meno di un ragazzo che corre piano. È l'effetto dell'acqua, 800 volte più densa dell'aria."
  },
  lega: [
    ["Fisica", "Principio di Archimede e resistenza idrodinamica: perché i polmoni pieni aiutano a galleggiare."],
    ["Scienze", "Effetti dell'immersione: il cuore rallenta e il sangue torna verso il torace."],
    ["Inglese", "Leggi una scheda gara: heats, lane, split time, personal best."]
  ],
  temi: ["apparato-respiratorio", "adattamenti-in-quota-e-in-profondita", "i-metabolismi-energetici"],
  fonti: [
    "World Aquatics, Swimming Rules",
    "Federazione Italiana Nuoto, Regolamento tecnico nuoto",
    "Comitato olimpico internazionale, elenco dei primati di nuoto (agosto 2026)",
    "Sein e altri, British Journal of Sports Medicine (2010)"
  ]
};
