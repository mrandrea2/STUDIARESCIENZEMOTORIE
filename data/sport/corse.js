/* Atletica: corse e staffetta — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).corse = {
  id: "corse",
  tipo: "i",
  n: "Atletica: corse e staffetta",
  col: "#B3341A",
  campo: "corse",
  fr: "Dalla partenza dai blocchi al cambio del testimone.",
  tg: ["aperto", "resistenza", "velocita", "semplice"],
  idea: "Vince chi copre la distanza nel minor tempo. La velocità è il prodotto di due cose: quanto è lungo il passo e quanti passi fai al secondo. Nelle gare brevi conta accelerare bene, in quelle lunghe distribuire lo sforzo.",
  num: [
    ["100, 200, 400 m", "velocità, tutta in corsia"],
    ["800, 1500, 5000, 10.000 m", "mezzofondo e fondo"],
    ["30 m", "la zona di cambio nella 4×100"],
    ["1", "falsa partenza e sei fuori"]
  ],
  mis: [
    ["Pista", "400 m in prima corsia, di solito 8 corsie larghe 1,22 m"],
    ["Zona di cambio", "30 m nella 4×100, 20 m nella 4×400"],
    ["Testimone", "tubo rigido di 28-30 cm, almeno 50 g"],
    ["Ostacoli", "sempre dieci: alti 1,067 m nei 110, 0,838 m nei 100, 0,914 e 0,762 m nei 400"],
    ["Siepi", "3000 m con 28 barriere e 7 fossati d'acqua"],
    ["Maratona", "42,195 km"],
    ["Vento", "un primato di velocità vale solo con vento a favore fino a 2 m/s"]
  ],
  reg: [
    ["Partenza", "Fino ai 400 metri si parte dai blocchi, con i comandi «ai vostri posti», «pronti» e lo sparo. Nelle gare più lunghe si parte in piedi e c'è un solo comando."],
    ["Falsa partenza", "Chi si muove prima dello sparo viene squalificato subito. Nelle gare scolastiche il regolamento può concedere un richiamo."],
    ["Corsia", "Nelle gare in corsia non puoi invadere quella vicina né correre sulla riga interna in curva."],
    ["Arrivo", "Conta il momento in cui il busto raggiunge il traguardo: non la testa, le braccia o i piedi."],
    ["Staffetta", "Il testimone passa di mano dentro la zona di cambio di 30 metri. Se cade, lo raccoglie chi l'ha perso."],
    ["Ostacoli", "110 m per gli uomini e 100 m per le donne, con dieci ostacoli. Abbatterne uno senza volerlo non porta alla squalifica."]
  ],
  scu: "Bastano un rettilineo di 40-60 metri, coni e un testimone, anche fatto con un tubo di cartone. Gli ostacoli per imparare sono bassi, 40-50 centimetri, e cadono al primo tocco.",
  sic: "Riscaldamento lungo prima degli sprint: gli ischiocrurali si stirano a freddo. In pista guarda prima di attraversare e lascia libera la prima corsia a chi sta correndo.",
  glo: [
    ["Ampiezza", "Lunghezza di un passo di corsa."],
    ["Frequenza", "Numero di passi al secondo."],
    ["Tempo di reazione", "Tempo tra lo sparo e la prima spinta sui blocchi. Sotto 0,100 secondi è falsa partenza."],
    ["Skip", "Andatura con ginocchia che salgono e appoggio di avampiede."],
    ["Allungo", "Tratto corso in progressione, sciolto, senza arrivare al massimo."],
    ["Fartlek", "In svedese «gioco di velocità»: cambi di ritmo liberi dentro una corsa continua."],
    ["Lepre", "Atleta che tiene il ritmo nella prima parte di una gara e poi si ritira."],
    ["Seconda metà più veloce", "In inglese negative split: distribuire lo sforzo per finire più forte di come si è partiti."]
  ],
  gst: [
    {
      n: "Partenza dai blocchi",
      w: 330,
      sf: "<path d=\"M66 160l12 -14M88 160l12 -14\" stroke-width=\"5\"/><path d=\"M151 160v5\" stroke-width=\"3\"/>",
      k: [
        {
          n: "Ai vostri posti",
          t: -8,
          c: 30,
          L: [34, 128, 60],
          R: [98, 172, 110],
          A: [88, 90],
          B: [92, 90],
          pin: ["m", 150],
          tx: "Mani dietro la linea, ginocchio dietro a terra, sguardo in basso. Piedi ben appoggiati ai blocchi.",
          m: "spalle e braccia, che sostengono"
        },
        {
          n: "Pronti",
          s: 0.8,
          t: 12,
          c: 35,
          L: [66, 126, 55],
          R: [98, 146, 70],
          A: [90, 90],
          B: [93, 90],
          pin: ["m", 150],
          tx: "Il bacino sale poco sopra le spalle. Il peso va verso le mani. Ora resti immobile e ascolti.",
          m: "quadricipiti e glutei in tensione"
        },
        {
          n: "Spinta",
          s: 0.5,
          t: -42,
          c: -30,
          L: [128, 134, 70],
          R: [22, 112, 10],
          A: [18, -50],
          B: [165, 95],
          pin: ["f", 96],
          tx: "Spingi con tutte e due le gambe. La gamba davanti si distende del tutto e il corpo diventa una linea inclinata.",
          m: "glutei, quadricipiti, polpacci"
        },
        { s: 0.22, t: -48, c: -40, L: [112, 178, 95], R: [48, 92, 0], A: [95, 20], B: [80, 10], x: 165 },
        {
          n: "Primo passo",
          s: 0.16,
          t: -50,
          c: -42,
          L: [70, 160, 70],
          R: [82, 118, 25],
          A: [150, 80],
          B: [25, -45],
          x: 188,
          tx: "Il piede atterra dietro il baricentro, non davanti: così ogni appoggio spinge.",
          m: "glutei e ischiocrurali"
        },
        { s: 0.16, t: -56, c: -50, L: [28, 108, 10], R: [122, 132, 65], A: [160, 90], B: [20, -45], x: 222 },
        {
          n: "Accelerazione",
          s: 0.26,
          t: -62,
          c: -58,
          L: [80, 108, 15],
          R: [85, 172, 85],
          A: [40, -40],
          B: [140, 70],
          x: 262,
          tx: "Alza il busto poco alla volta. Dopo dieci metri sei ancora inclinato.",
          m: "tutta la catena posteriore"
        }
      ]
    },
    {
      n: "Il passo di corsa",
      w: 190,
      ciclo: true,
      k: [
        {
          n: "Appoggio",
          t: -80,
          c: -84,
          L: [70, 100, 4],
          R: [100, 192, 105],
          A: [142, 48],
          B: [48, -44],
          tx: "L'avampiede tocca terra quasi sotto il bacino. Il ginocchio cede pochissimo.",
          m: "quadricipite e polpaccio, che frenano"
        },
        {
          n: "Spinta",
          s: 0.17,
          t: -78,
          c: -84,
          L: [114, 126, 62],
          R: [18, 112, 14],
          A: [44, -48],
          B: [152, 72],
          tx: "Il piede lascia il suolo dietro di te mentre l'altro ginocchio sale.",
          m: "grande gluteo e polpaccio"
        },
        {
          n: "Volo",
          s: 0.12,
          t: -80,
          c: -84,
          L: [116, 176, 100],
          R: [38, 78, 0],
          A: [60, -30],
          B: [135, 55],
          hy: 66,
          tx: "Per un attimo nessun piede è a terra. La gamba davanti scende già all'indietro.",
          m: "ischiocrurali, che frenano la gamba"
        },
        { s: 0.1, t: -80, c: -84, L: [100, 192, 105], R: [70, 100, 4], A: [48, -44], B: [142, 48] },
        { s: 0.17, t: -78, c: -84, L: [18, 112, 14], R: [114, 126, 62], A: [152, 72], B: [44, -48] },
        { s: 0.12, t: -80, c: -84, L: [38, 78, 0], R: [116, 176, 100], A: [135, 55], B: [60, -30], hy: 66 },
        { s: 0.1, t: -80, c: -84, L: [70, 100, 4], R: [100, 192, 105], A: [142, 48], B: [48, -44] }
      ]
    }
  ],
  fond: [
    ["Appoggio", "L'avampiede tocca terra quasi sotto il bacino, la caviglia è rigida e reattiva.", "Allungare il piede davanti al corpo: è un freno a ogni passo."],
    ["Braccia", "Gomiti a circa 90 gradi, la mano va dal fianco all'altezza del mento.", "Incrociare le braccia davanti al busto."],
    ["Partenza dai blocchi", "Al «pronti» il bacino sale poco sopra le spalle. Allo sparo spingi con tutte e due le gambe e resta inclinato per i primi passi.", "Alzare subito il busto."],
    ["Cambio del testimone", "Chi riceve parte quando il compagno tocca il segno a terra, poi tende il braccio indietro senza voltarsi.", "Rallentare per aspettare il testimone."]
  ],
  ruo: {
    t: "Le specialità",
    v: [
      ["Velocità", "100, 200 e 400 metri. Conta accelerare a lungo e perdere poca velocità nel finale."],
      ["Ostacoli", "Velocità più ritmo: nei 100 e nei 110 si fanno sempre tre passi tra un ostacolo e l'altro."],
      ["Mezzofondo", "800, 1500 e 3000 siepi: velocità di crociera, scelta della posizione, cambio di ritmo."],
      ["Fondo", "5000, 10.000 e strada: economia del gesto e distribuzione delle energie."],
      ["Staffette", "4×100 e 4×400, anche miste: il gesto più importante è il cambio."],
      ["Marcia", "Un piede visibilmente a terra e ginocchio disteso dal contatto fino a quando la gamba è verticale."]
    ]
  },
  tat: {
    t: "Strategia di gara",
    v: [
      ["Nei 100 vince chi rallenta di meno", "Si accelera per 50-60 metri, poi si raggiunge la velocità massima e dopo gli 80 metri tutti calano. Restare rilassati nel finale vale più di uno sforzo in extremis."],
      ["Nei 400 non bruciarti subito", "La prima metà di gara è quasi sempre più veloce della seconda, di uno o due secondi. Se la differenza è maggiore, sei partito troppo forte."],
      ["In curva la strada è più lunga", "Correre un giro intero in seconda corsia costa circa 7 metri e mezzo in più. Nel mezzofondo si sta all'interno e ci si sposta solo per superare."],
      ["Nel fondo il ritmo costante paga", "Molti primati nascono da due metà quasi uguali, con la seconda un po' più veloce."],
      ["Mani alternate nella 4×100", "Prima e terza frazione, che corrono in curva, tengono il testimone nella destra. Seconda e quarta nella sinistra. Così nessuno cambia mano."]
    ]
  },
  sch: [
    {
      n: "Il cambio nella 4×100",
      vz: [36, 7],
      sf: "<path d=\"M0 3.5H36\" class=\"cp-l cp-h\"/><rect x=\"3\" y=\"0\" width=\"30\" height=\"7\" class=\"cp-f\"/><path d=\"M3 0V7M33 0V7\" class=\"cp-l\"/>",
      g: { 1: [-0.2, 2.4], 2: [4, 2.9], ".": [-1.2, 0.6] },
      b: "1",
      st: [
        {
          tx: "Il riquadro è la zona di cambio: 30 metri. Il triangolo è il segno messo a terra. Quando il compagno lo raggiunge, parti al massimo e non ti giri.",
          m: { 1: [3.4, 2.4], 2: [6, 2.9] },
          s: 1
        },
        { tx: "Accelerate insieme: il momento giusto è quando correte alla stessa velocità.", m: { 1: [21, 2.4], 2: [22.6, 2.9] }, s: 1.9 },
        {
          tx: "Voce, mano dietro ferma, testimone nella mano. Conta dove si trova il testimone: deve passare dentro la zona.",
          m: { 1: [24.6, 2.4], 2: [26.4, 2.9] },
          b: "2",
          s: 0.8
        },
        { tx: "Chi ha consegnato resta nella sua corsia finché la pista non è libera.", m: { 1: [28, 2.4], 2: [35.4, 2.9] }, s: 1.1 }
      ]
    }
  ],
  cor: {
    p: [4, 5, 4, 3, 3, 1],
    e: "Nei 100 metri quasi tutta l'energia arriva senza ossigeno, da fosfocreatina e glicolisi. Già negli 800 il sistema aerobico copre circa due terzi della spesa.",
    m: [
      ["Spinta a terra", "grande gluteo, quadricipite, polpaccio"],
      ["Ginocchio che sale", "ileopsoas e retto del femore"],
      ["Frenata della gamba in volo", "ischiocrurali, che si allungano mentre lavorano"],
      ["Equilibrio del busto", "addominali, dorsali e spalle"]
    ],
    d: [
      "Quota di energia aerobica misurata in atleti allenati: 29% nei 200 metri, 43% nei 400, 66% negli 800, 84% nei 1500.",
      "Spencer e Gastin, Medicine and Science in Sports and Exercise, 2001",
      "10.1097/00005768-200101000-00024"
    ]
  },
  inf: [
    ["Stiramento degli ischiocrurali", "Arriva alla fine del volo, quando il muscolo frena la gamba mentre si allunga.", "In ginocchio con le caviglie bloccate, scendi in avanti più lentamente che puoi. I programmi con questo esercizio dimezzano circa queste lesioni (van Dyk, 2019)."],
    ["Dolore alla tibia", "Troppi chilometri o troppi balzi aumentati in fretta, spesso su terreni duri.", "Aumenta poco alla volta e alterna le superfici. Se fa male anche camminando, fermati e fatti vedere."],
    ["Distorsione della caviglia", "Buche, cordolo della pista, testimone caduto.", "Equilibrio su un piede tutti i giorni, un minuto per lato. Pista sempre libera."]
  ],
  ris: [
    ["3 min", "Corsa lenta con cambi di direzione e giri sul posto."],
    ["3 min", "Mobilità in movimento: slanci delle gambe, affondi con torsione del busto."],
    ["3 min", "Andature su 20 metri: skip basso, skip alto, corsa calciata, passo saltellato."],
    ["3 min", "Tre allunghi da 60 metri, ognuno un po' più veloce. Si torna camminando."]
  ],
  prog: [
    {
      t: "Senti il piede",
      ob: "Appoggio di avampiede e piede reattivo",
      es: ["Andature: skip basso, skip alto, corsa calciata su 15 metri", "Saltelli a piedi pari sul posto, il più rapidi possibile"],
      ok: "Fai 15 metri di skip con busto alto e rumore leggero."
    },
    {
      t: "Metti ordine",
      ob: "Coordinare braccia e gambe",
      es: ["Corsa tra cinesini a distanza costante", "Corsa con le mani ai fianchi, poi con le braccia: senti la differenza"],
      ok: "Mantieni lo stesso ritmo tra gli ostacolini bassi."
    },
    {
      t: "Accelera",
      ob: "Spingere nei primi 20 metri",
      es: ["Partenze da posizioni diverse: seduto, prono, in ginocchio", "Partenze in caduta: ti lasci andare in avanti e parti"],
      ok: "Nei primi 5 passi il busto resta inclinato."
    },
    {
      t: "Parti dai blocchi",
      ob: "Regolare i blocchi e reagire al segnale",
      es: ["Blocco davanti a due piedi dalla linea, blocco dietro a tre", "Partenze con segnali diversi: voce, fischio, battito di mani"],
      ok: "Esci in spinta senza perdere l'equilibrio."
    },
    {
      t: "Corri in staffetta",
      ob: "Passare il testimone alla massima velocità",
      es: ["Cambio camminando, poi di corsa lenta, poi veloce", "Prova il segno di partenza finché il cambio avviene negli ultimi 10 metri della zona"],
      ok: "Cinque cambi di fila senza rallentare."
    }
  ],
  ese: [
    {
      n: "Trenta metri lanciati",
      org: "a coppie, uno cronometra",
      q: "4 volte, recupero 3 minuti",
      c: "Venti metri per prendere velocità, poi trenta cronometrati.",
      f: "20 metri cronometrati.",
      d: "Conta anche i passi e calcola ampiezza e frequenza."
    },
    {
      n: "Inseguimento",
      org: "a coppie",
      q: "6 volte",
      c: "Uno parte un metro dietro l'altro e deve toccarlo entro 20 metri.",
      f: "Distanza di mezzo metro.",
      d: "Partenza da prono."
    },
    {
      n: "Ritmo costante",
      org: "a gruppi di livello",
      q: "4 × 400 m, recupero 2 minuti",
      c: "Corri i quattro giri nello stesso tempo, con uno scarto massimo di 3 secondi.",
      f: "4 × 200 m.",
      d: "Senza guardare l'orologio: il compagno ti dice il tempo solo alla fine."
    },
    {
      n: "Staffetta continua",
      org: "squadre da 5",
      q: "6 minuti",
      c: "Un corridore in più dei posti di cambio: si corre finché tutti hanno occupato tutte le posizioni.",
      f: "Tratti di 30 metri.",
      d: "Cambio senza guardare e senza chiamare."
    },
    {
      n: "Scala dei passi",
      org: "a gruppi, su tre corsie",
      q: "8 prove",
      c: "Righe a terra a distanza crescente: un appoggio per ogni spazio. Chi allunga il passo senza saltellare arriva in fondo pulito.",
      f: "Spazi tutti uguali.",
      d: "Due corsie parallele con distanze diverse: scegli la tua."
    },
    {
      n: "Tre passi e via",
      org: "a gruppi di 5",
      q: "8 prove",
      c: "Quattro ostacoli bassi. Trova la distanza che ti permette di fare sempre tre passi tra uno e l'altro.",
      f: "Coni al posto degli ostacoli.",
      d: "Attacca con la gamba meno abile."
    },
    {
      n: "Fartlek dei coni",
      org: "individuale",
      q: "12 minuti",
      c: "Giro segnato da coni di due colori: dopo il rosso acceleri, dopo il blu recuperi correndo piano. Il ritmo lo decidi tu.",
      f: "Recupero camminando.",
      d: "Tratti veloci in leggera salita."
    },
    {
      n: "Previsione esatta",
      org: "a coppie",
      q: "3 prove da 600 m",
      c: "Prima di partire scrivi il tempo che farai. Vince chi si avvicina di più, non chi arriva primo.",
      f: "300 metri.",
      d: "Senza orologio e senza che il compagno parli."
    }
  ],
  per: {
    t: "Circuito della velocità",
    mat: "coni, ostacolini, scaletta, testimone",
    tempo: "30 secondi di lavoro, 60 di recupero, 3 giri",
    st: [
      ["Scaletta", "Un appoggio per quadrato, poi due."],
      ["Ostacolini", "Sei ostacolini bassi con ritmo costante."],
      ["Partenze", "Da prono, 10 metri."],
      ["Corsa calciata", "15 metri, talloni ai glutei."],
      ["Cambio", "In coppia, passaggio del testimone camminando."],
      ["Allungo", "40 metri in progressione."]
    ]
  },
  mod: [
    ["Come corro?", "Trenta metri lanciati, video di lato, conto dei passi. Calcolo di ampiezza e frequenza.", "Sai dire se vai veloce per i passi lunghi o per i passi rapidi."],
    ["Appoggi e braccia", "Andature, corsa con mani ai fianchi e poi libere, scala dei passi.", "Il piede tocca terra quasi sotto il bacino."],
    ["Accelerare", "Partenze da posizioni diverse e inseguimento a coppie.", "Il busto si alza poco alla volta nei primi 10 metri."],
    ["Blocchi e reazione", "Regolazione dei blocchi, uscite di 10-20 metri con segnali diversi.", "Esci in spinta senza sbilanciarti."],
    ["Il cambio", "Cambio camminando, in corsa lenta, a tutta. Prova del segno di partenza.", "Tre cambi di fila dentro la zona."],
    ["Meeting di classe", "Sessanta metri e staffetta. A turno si fanno anche starter, giudici e cronometristi.", "Il gruppo gestisce la gara da solo."]
  ],
  casi: [
    ["Nella 4×100 il testimone passa di mano 2 metri dopo la fine della zona. Che cosa succede?", "Squadra squalificata: conta dove si trova il testimone, non dove sono i piedi."],
    ["Due atleti tagliano il traguardo insieme: uno ha la testa avanti, l'altro il busto. Chi vince?", "Chi ha il busto avanti."],
    ["Un ostacolista abbatte tre ostacoli con il ginocchio. È squalificato?", "No, se non l'ha fatto apposta e non ha disturbato gli altri. Però ha perso tempo."]
  ],
  qz: [
    ["Nei 100 metri, quando si raggiunge di solito la velocità massima?", ["Nei primi 10 metri, appena usciti dai blocchi", "Più o meno tra i 50 e i 70 metri", "Negli ultimi 5 metri, durante il tuffo", "Mai: la velocità resta sempre uguale"], 1, "Si accelera per 50-60 metri. Poi la velocità si mantiene per poco e cala."],
    ["Un velocista preme sui blocchi 0,080 secondi dopo lo sparo. Che cosa succede?", ["Partenza valida: ha solo avuto riflessi migliori", "Si riparte tutti, senza penalità per nessuno di loro", "Falsa partenza: è partito prima di poter reagire", "Il tempo si corregge aggiungendo un decimo"], 2, "Sotto 0,100 secondi si considera che l'atleta abbia anticipato il segnale."],
    ["Quale sistema fornisce più energia in una gara di 1500 metri?", ["Quello aerobico, con ossigeno", "La fosfocreatina già pronta nei muscoli", "La glicolisi, che produce lattato", "Tutti e tre nella stessa misura"], 0, "Negli studi il sistema aerobico copre oltre l'80% della spesa dei 1500 metri."],
    ["Perché nel mezzofondo si cerca di stare vicino alla corda?", ["Perché la pista è più morbida all'interno", "Perché il regolamento vieta la seconda corsia", "Perché lì il vento è sempre a favore", "Perché in curva la strada è più corta"], 3, "Ogni giro corso in seconda corsia costa circa 7 metri e mezzo in più."],
    ["Nella 4×100 chi corre in curva porta il testimone di solito", ["nella mano destra, per stare all'interno", "nella mano sinistra, per equilibrare la curva", "in tutte e due, cambiandola a metà frazione", "nella mano più forte, perché non può cadere"], 0, "Con il testimone a destra chi corre in curva sta vicino alla riga interna e lo passa nella sinistra del compagno."],
    ["Quale esercizio protegge di più gli ischiocrurali?", ["Lo stretching fermo per dieci minuti", "La discesa lenta in ginocchio, frenando", "La corsa lenta per almeno un'ora", "I salti ripetuti su una superficie dura"], 1, "Il muscolo impara a frenare mentre si allunga, cioè nel momento in cui di solito si lesiona."]
  ],
  oss: [
    "Appoggia l'avampiede quasi sotto il bacino.",
    "Tiene i gomiti piegati e non incrocia le braccia davanti al busto.",
    "In partenza alza il busto poco alla volta.",
    "Nel cambio parte sul segno e non si volta.",
    "Mantiene viso e spalle rilassati anche alla massima velocità."
  ],
  sto: [
    ["776 a.C.", "Ai primi Giochi olimpici documentati c'è una sola gara: lo stadion, circa 192 metri di corsa."],
    ["1936", "A Berlino Jesse Owens, afroamericano, vince quattro ori davanti al regime nazista."],
    ["1960", "Abebe Bikila vince la maratona di Roma correndo scalzo: è il primo oro olimpico dell'Etiopia."],
    ["1967", "Kathrine Switzer corre la maratona di Boston, che si riteneva riservata agli uomini. Un organizzatore prova a strapparle il pettorale."],
    ["2021", "A Tokyo Marcell Jacobs vince i 100 metri e l'Italia vince la 4×100."],
    ["2026", "A Londra Sabastian Sawe corre la maratona in 1h59'30\": è la prima volta sotto le due ore in una gara ufficiale."]
  ],
  gen: [
    ["Wilma Rudolph", "Da bambina si ammalò di poliomielite e portò un tutore alla gamba. A Roma, nel 1960, vinse tre ori: 100, 200 e 4×100. Al ritorno pretese che la festa nella sua città fosse aperta a bianchi e neri."],
    ["Pietro Mennea", "Velocista di Barletta. Nel 1979 corse i 200 metri in 19\"72: il primato del mondo resistette quasi diciassette anni. L'anno dopo vinse l'oro a Mosca."],
    ["Nadia Battocletti", "Trentina, seconda nei 10.000 metri a Parigi nel 2024: nessuna italiana era mai salita sul podio olimpico su quella distanza."]
  ],
  ada: "Le categorie paralimpiche in pista hanno la lettera T, da track. Chi non vede (T11, spesso anche T12) corre accanto a una guida, legato da un cordino. Chi ha un'amputazione usa lamine in carbonio. In carrozzina una maratona si chiude in meno di un'ora e venti: più veloce che a piedi.",
  rec: {
    t: "Primati del mondo di corsa",
    a: "aggiornati a dicembre 2026",
    r: [
      ["100 m", "9\"58 Bolt", "10\"49 Griffith Joyner"],
      ["200 m", "19\"19 Bolt", "21\"34 Griffith Joyner"],
      ["400 m", "43\"03 van Niekerk", "47\"60 Koch"],
      ["800 m", "1'40\"91 Rudisha", "1'53\"28 Kratochvílová"],
      ["1500 m", "3'26\"00 El Guerrouj", "3'48\"68 Kipyegon"],
      ["110 / 100 m ostacoli", "12\"75 Tharp", "12\"09 Russell"],
      ["4×100 m", "36\"84 Giamaica", "40\"82 Stati Uniti"],
      ["Maratona", "1h59'30\" Sawe", "2h09'56\" Chepngetich"]
    ],
    n: "Calcola la velocità media: 100 metri in 9\"58 sono 37,6 km/h. Una maratona in 1h59'30\" è corsa a 21,2 km/h, per due ore."
  },
  lega: [
    ["Fisica", "Velocità media e istantanea: disegna il grafico spazio-tempo di uno sprint."],
    ["Storia", "Owens a Berlino: che cosa voleva dimostrare la propaganda nazista con i Giochi?"],
    ["Scienze", "Fosfocreatina e glicolisi: perché nessuno tiene la velocità dei 100 per 400 metri."]
  ],
  temi: ["i-metabolismi-energetici", "le-capacita-condizionali", "sistema-muscolare"],
  fonti: [
    "World Athletics, Competition and Technical Rules",
    "FIDAL, Regolamento tecnico internazionale",
    "World Athletics, comunicati sui primati ratificati (2026)",
    "Comitato olimpico internazionale, elenco dei primati di atletica (dicembre 2026)",
    "Spencer e Gastin, Medicine and Science in Sports and Exercise (2001)",
    "van Dyk e altri, British Journal of Sports Medicine (2019)"
  ]
};
