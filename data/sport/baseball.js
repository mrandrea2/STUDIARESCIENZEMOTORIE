/* Baseball, softball e Baseball5 — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).baseball = {
  id: "baseball",
  tipo: "s",
  n: "Baseball, softball e Baseball5",
  col: "#824413",
  campo: "baseball",
  fr: "Una squadra attacca le basi, l'altra difende la palla.",
  tg: ["aperto", "chiuso", "palla", "precisione", "decisione", "gruppo"],
  idea: "Chi attacca colpisce la palla e corre da una base all'altra. Chi difende prova a eliminarlo arrivando prima con la palla. Non c'è un tempo di gioco: si contano le eliminazioni. Il Baseball5 porta tutto in palestra: si colpisce con la mano, senza mazza né guantone.",
  num: [
    ["9 contro 9", "nel baseball e softball, 5 contro 5 nel Baseball5"],
    ["3 eliminati", "e le squadre si scambiano i ruoli"],
    ["9, 7, 5 inning", "baseball, softball, Baseball5"],
    ["13 m", "tra le basi nel Baseball5 (27,4 nel baseball)"]
  ],
  mis: [
    ["Diamante", "basi a 27,43 m nel baseball, 18,29 m nel softball, 13 m nel Baseball5"],
    ["Pedana di lancio", "a 18,44 m da casa base; 13,11 m nel softball"],
    ["Palla da baseball", "142-149 g, circa 23 cm di circonferenza"],
    ["Palla da softball", "più grande, circa 30 cm di circonferenza"],
    ["Mazza", "in legno o alluminio, fino a 106,7 cm"],
    ["Baseball5", "solo una palla di gomma: niente mazza, niente guanti"]
  ],
  reg: [
    ["Punto", "Fa punto chi tocca le quattro basi in ordine e torna a casa base."],
    ["Strike e ball", "Nel baseball tre strike eliminano il battitore. Quattro ball lo mandano in prima base."],
    ["Eliminazione al volo", "Se un difensore prende la battuta prima che tocchi terra, il battitore è fuori."],
    ["Eliminazione in base", "Se la palla arriva alla base prima del corridore obbligato a correre, è eliminato. Oppure lo si tocca con la palla in mano."],
    ["Baseball5: battuta", "Si colpisce con pugno o palmo. La palla deve rimbalzare in campo, oltre la linea a 4,5 metri."],
    ["Baseball5: squadre miste", "In campo ci sono sempre almeno due ragazze e due ragazzi."]
  ],
  arb: [
    { n: "Salvo", d: "Braccia aperte, palmi verso il basso: il corridore è arrivato in tempo.", a: { g: [180, 180], h: "d" }, b: { g: [0, 0], h: "d" } },
    { n: "Eliminato", d: "Pugno chiuso alzato.", a: { g: [-160, -84], h: "u" } },
    { n: "Palla buona", d: "Il braccio indica il campo valido, senza dire nulla.", b: { g: [22, 22], h: "d" } },
    { n: "Tempo o palla non valida", d: "Tutte e due le braccia alzate, mani aperte.", a: { g: [-118, -92], h: "p" }, b: { g: [-62, -88], h: "p" } }
  ],
  scu: "Il Baseball5 si gioca in palestra con una palla di gomma e quattro cerchi come basi. Per avvicinarsi alla battuta con la mazza si usano mazze di plastica e palle morbide su un supporto fermo.",
  sic: "Se usi la mazza: zona libera di almeno 5 metri, mazza appoggiata a terra dopo la battuta e mai lanciata, casco per chi batte. In palestra solo palline morbide.",
  glo: [
    ["Eliminazione forzata", "Toccare la base verso cui il corridore è obbligato a correre."],
    ["Al volo", "Presa prima che la palla tocchi terra: il battitore è eliminato."],
    ["Inning", "Una fase in cui le due squadre attaccano e difendono una volta."],
    ["Interbase", "Il difensore tra seconda e terza base."],
    ["Fuoricampo", "Battuta oltre la recinzione: in inglese home run."],
    ["Valida", "Battuta che permette di arrivare salvi in base."],
    ["Doppio gioco", "Due eliminazioni nella stessa azione."],
    ["Salvo", "Il corridore arriva prima della palla."],
    ["Casa base", "Il punto da cui si batte e in cui si segna."]
  ],
  gst: [
    {
      n: "Lancio",
      w: 350,
      top: -4,
      br: 4.5,
      k: [
        {
          n: "Di fianco",
          t: -90,
          L: [96, 92, 0],
          R: [80, 90, 0],
          A: [70, -20],
          B: [60, -30],
          x: 96,
          b: "mm",
          tx: "La spalla opposta al braccio che lancia guarda il bersaglio.",
          m: ""
        },
        {
          n: "Passo",
          s: 0.4,
          t: -98,
          L: [94, 112, 0],
          R: [40, 70, -14],
          A: [150, 170],
          B: [-4, -4],
          x: 104,
          b: "m",
          bo: [-4, 0],
          tx: "Il piede davanti va verso il bersaglio, le braccia si aprono.",
          m: "glutei della gamba dietro"
        },
        {
          n: "Gomito alto",
          s: 0.22,
          t: -94,
          L: [108, 126, 40],
          R: [73, 84, 0],
          A: [196, 262],
          B: [20, 60],
          pin: ["f2", 158],
          b: "m",
          bo: [0, -5],
          tx: "Gomito all'altezza della spalla, palla dietro la testa. Il bacino è già girato.",
          m: "obliqui e rotatori della spalla"
        },
        {
          n: "Rilascia",
          s: 0.14,
          t: -72,
          L: [115, 136, 60],
          R: [66, 82, 0],
          A: [312, 322],
          B: [110, 150],
          pin: ["f2", 158],
          b: "m",
          bo: [5, -2],
          tx: "Lasci la palla davanti al viso. Il polso scatta in avanti.",
          m: "pettorale, tricipite, flessori del polso"
        },
        {
          n: "Continua",
          s: 0.3,
          t: -48,
          L: [118, 178, 90],
          R: [64, 98, 0],
          A: [420, 452],
          B: [150, 170],
          pin: ["f2", 158],
          b: [346, 74],
          tx: "Il braccio scende fino al ginocchio opposto: frenarlo di colpo fa male alla spalla.",
          m: "dorsali e rotatori, che frenano"
        }
      ]
    },
    {
      n: "Palla a terra",
      w: 330,
      br: 5,
      k: [
        {
          n: "Aspetta basso",
          t: -44,
          c: -34,
          L: [46, 102, 0],
          R: [58, 124, 5],
          A: [66, 46],
          x: 126,
          b: [322, 5],
          tx: "Gambe larghe, bacino basso, mani avanti e aperte. Devi vedere la palla entrare nelle mani.",
          m: "quadricipiti e adduttori"
        },
        {
          n: "Prendi",
          s: 0.5,
          t: -26,
          c: -8,
          L: [34, 104, 0],
          R: [48, 130, 5],
          A: [70, 72],
          x: 136,
          b: "m",
          bo: [5, 1],
          tx: "La palla arriva davanti al corpo, non tra i piedi. L'altra mano la chiude come una bocca.",
          m: "quadricipiti, schiena in tenuta"
        },
        {
          n: "Porta su",
          s: 0.3,
          t: -66,
          L: [63, 100, 0],
          R: [84, 116, 0],
          A: [96, -30],
          B: [80, -20],
          x: 144,
          b: "mm",
          tx: "Porti le mani al petto mentre fai un passo verso il bersaglio.",
          m: "bicipiti e glutei"
        },
        {
          n: "Pronto a lanciare",
          s: 0.3,
          t: -96,
          L: [96, 110, 0],
          R: [67, 82, -5],
          A: [186, 262],
          B: [0, 10],
          x: 148,
          b: "m",
          bo: [0, -5],
          tx: "Gomito alto, spalla verso la base: hai già scelto dove lanciare.",
          m: ""
        }
      ]
    }
  ],
  fond: [
    ["Presa", "Mani aperte davanti al corpo, una sopra l'altra come una bocca.", "Allontanarsi dalla palla."],
    ["Lancio", "Punta la spalla verso il bersaglio, passo in avanti, gomito alto.", "Lanciare frontali."],
    ["Battuta con la mano", "Piedi fermi nel box, lancio basso della palla, colpo a mano piatta.", "Colpire verso l'alto: è facile prenderla al volo."],
    ["Corsa sulle basi", "In prima si passa oltre di corsa. Sulle altre si deve arrivare e fermarsi.", "Guardare la palla invece della base."],
    ["Palla a terra", "Gambe larghe, bacino basso, mani avanti.", "Piegare solo la schiena."]
  ],
  ruo: {
    t: "I ruoli in difesa",
    v: [
      ["Lanciatore", "Nel baseball e softball: decide velocità, effetto, posizione."],
      ["Ricevitore", "Dietro casa base, vede tutto il campo e guida la difesa."],
      ["Interni", "Prima, seconda, terza base e interbase: raccolgono le palle a terra."],
      ["Esterni", "Coprono il fondo del campo e prendono le palle alte."],
      ["Nel Baseball5", "Prima, seconda, terza, interbase e un quinto difensore al centro."]
    ]
  },
  tat: {
    t: "Tattica",
    v: [
      ["Gioca sul corridore più avanti", "Con meno di due eliminati si prova a fermare chi è più vicino a casa. Con due eliminati basta l'eliminazione più facile."],
      ["Doppio gioco", "Palla in seconda, poi subito in prima: due eliminati con una battuta."],
      ["Sai già dove lanciare", "Prima di ogni battuta il difensore decide: «se arriva a me, la lancio in…». Dopo è tardi."],
      ["Batti dove non ci sono", "Non serve forza: un colpo rasoterra nello spazio tra due difensori vale più di uno lungo e alto."],
      ["Copri la base", "Quando un compagno esce a prendere la palla, un altro va sulla sua base."]
    ]
  },
  sch: [
    {
      n: "Palla a terra: eliminato in prima",
      c: "baseball",
      g: { B: [9, 17], x1: [14.2, 10], x2: [11.4, 7], x4: [6.4, 7.4], x3: [3.8, 9.8], x5: [9, 9.6] },
      b: "B",
      st: [
        {
          tx: "Il battitore colpisce rasoterra e corre subito verso la prima. L'interbase si mette sulla traiettoria.",
          m: { B: [11.6, 14.8], x4: [6.4, 8.6], x1: [15, 11.2] },
          b: "x4",
          s: 1.2
        },
        { tx: "Prende, si gira e lancia in prima: il compagno è già con un piede sulla base.", m: { B: [14, 12.4] }, b: "x1", s: 1 },
        { tx: "La palla è arrivata prima del corridore: eliminato, senza bisogno di toccarlo.", m: { B: [14.8, 11.6] }, s: 0.7 }
      ]
    },
    {
      n: "Il doppio gioco",
      c: "baseball",
      g: { B: [9, 17], R: [15, 11.2], x1: [14.2, 9.8], x2: [11.2, 6.6], x4: [6.6, 7.4], x3: [3.8, 9.8], x5: [9, 9.8] },
      b: "B",
      st: [
        {
          tx: "C'è un corridore in prima: quando il battitore corre, lui è obbligato ad andare in seconda.",
          m: { B: [11.2, 15.2], R: [12.6, 8.8], x4: [6.8, 8.4], x2: [9.4, 5.6], x1: [15, 11] },
          b: "x4",
          s: 1.1
        },
        {
          tx: "Palla in seconda: primo eliminato. Era una corsa obbligata, quindi basta toccare la base.",
          m: { R: [10.4, 6.6], B: [12.8, 13.8] },
          b: "x2",
          s: 0.9
        },
        { tx: "Subito in prima: secondo eliminato, con una battuta sola.", m: { B: [14.2, 12.2] }, b: "x1", s: 1 }
      ]
    }
  ],
  cor: {
    p: [3, 5, 1, 3, 5, 4],
    e: "Lunghi momenti di attesa e azioni di tre o quattro secondi al massimo: contano reazione, scatto e precisione. Restare concentrati da fermi è parte della difficoltà.",
    m: [
      ["Lancio", "rotatori della spalla, obliqui, gambe"],
      ["Battuta", "glutei, addominali, avambracci"],
      ["Scatto alla base", "glutei, ischiocrurali, polpacci"],
      ["Palla a terra", "quadricipiti e adduttori in posizione bassa"]
    ],
    d: [
      "Nei lanciatori adolescenti i fattori più legati agli infortuni di spalla e gomito sono i troppi lanci e lanciare quando si è stanchi.",
      "Olsen e altri, American Journal of Sports Medicine, 2006",
      "10.1177/0363546505284188"
    ]
  },
  inf: [
    ["Gomito e spalla", "Troppi lanci al massimo, soprattutto da stanchi.", "Conta i lanci, giorni di pausa, elastici per i rotatori."],
    ["Dita e mano", "Prese a mano nuda con la palla dura.", "Palle morbide, mani che accompagnano, guantone nel baseball."],
    ["Flessori della coscia", "Scatti improvvisi dopo minuti da fermi.", "Muoviti tra un'azione e l'altra, tre scatti progressivi prima di giocare."]
  ],
  ris: [
    ["2 min", "Corsa sulle basi, a metà velocità."],
    ["2 min", "Mobilità di spalle, polsi, anche."],
    ["3 min", "Lanci a coppie, un passo indietro ogni cinque prese."],
    ["3 min", "Palle a terra lente, poi scatti da base a base."]
  ],
  prog: [
    {
      t: "Lancia e prendi",
      ob: "Presa sicura",
      es: ["A coppie con palline morbide, aumentando la distanza", "Palle a terra lente"],
      ok: "15 prese su 20."
    },
    {
      t: "Colpisci",
      ob: "Mandare la palla in campo",
      es: ["Battuta con la mano contro il muro", "Battuta in tre zone chiamate"],
      ok: "7 battute valide su 10."
    },
    {
      t: "Corri",
      ob: "Decidere se avanzare",
      es: ["Giro di basi a tempo", "Uno corre, due difendono con la palla"],
      ok: "Sai fermarti sulla base in equilibrio."
    },
    {
      t: "Difendi",
      ob: "Scegliere dove lanciare",
      es: ["Situazioni: corridore in prima, dove va la palla?", "Quattro angoli: la palla gira tra le basi"],
      ok: "La difesa elimina il corridore obbligato."
    },
    {
      t: "Partita di Baseball5",
      ob: "Regole e strategia",
      es: ["Tre inning con arbitro e segnapunti", "Ruoli che cambiano a ogni inning"],
      ok: "Tutti hanno battuto, difeso e arbitrato."
    }
  ],
  ese: [
    {
      n: "Palla o corridore",
      org: "a squadre",
      q: "8 minuti",
      c: "Uno batte e corre attorno alle basi, l'altra squadra deve far girare la palla in tutti gli angoli prima di lui.",
      f: "Due basi.",
      d: "Passaggi in ordine inverso."
    },
    {
      n: "Quattro angoli",
      org: "gruppi di 4",
      q: "3 volte 1 minuto",
      c: "Uno per base: la palla gira in senso orario, poi antiorario. Conta i giri.",
      f: "Lanci dal basso.",
      d: "Con una corsa sulla base accanto dopo il lancio."
    },
    {
      n: "Battuta strategica",
      org: "a turno",
      q: "6 battute",
      c: "L'insegnante dice dove sono i corridori: scegli la zona in cui battere.",
      f: "Due zone.",
      d: "Con difesa schierata."
    },
    {
      n: "Presa al volo",
      org: "gruppi di 3",
      q: "10 lanci",
      c: "Palla alta: chi la prende chiama «mia».",
      f: "Palla morbida e lenta.",
      d: "Spostandosi all'indietro."
    },
    {
      n: "Dove la lancio?",
      org: "difesa a 5",
      q: "12 situazioni",
      c: "L'insegnante dice eliminati e corridori, poi batte. Prima della battuta ognuno dichiara dove lancerà.",
      f: "Corridori fermi.",
      d: "Corridori veri."
    },
    {
      n: "Doppio gioco",
      org: "gruppi di 4",
      q: "10 volte",
      c: "Raccolta, lancio in seconda, lancio in prima: cronometrate e provate a scendere sotto i cinque secondi.",
      f: "Palla rotolata piano.",
      d: "Con un corridore che parte dalla battuta."
    },
    {
      n: "Battitore furbo",
      org: "a squadre",
      q: "8 battute a testa",
      c: "La difesa lascia una zona scoperta diversa ogni volta: trovala e colpiscila.",
      f: "Zona annunciata.",
      d: "La zona si apre mentre batti."
    },
    {
      n: "Ladro di secondi",
      org: "a coppie",
      q: "6 giri di basi",
      c: "Uno corre il giro completo, l'altro cronometra i quattro tratti. Trovate dove si perde tempo: di solito nelle curve.",
      f: "Due basi.",
      d: "Curva larga e curva stretta a confronto."
    }
  ],
  per: {
    t: "Percorso delle basi",
    mat: "palline di gomma, basi, coni, cerchi",
    tempo: "2 minuti per stazione",
    st: [
      ["Battuta", "Verso tre zone."],
      ["Palle a terra", "Raccolta e lancio."],
      ["Lancio di precisione", "Cerchio al muro."],
      ["Sprint", "Casa base e prima, oltre la linea."],
      ["Presa al volo", "In coppia."],
      ["Giro completo", "Quattro basi a tempo."]
    ]
  },
  mod: [
    ["Lanciare e prendere", "Coppie, distanza che cresce, palle a terra.", "Quindici prese su venti."],
    ["Battere con la mano", "Muro, zone, colpo teso.", "Sette battute valide su dieci."],
    ["Correre le basi", "Fermarsi, passare oltre in prima, decidere.", "Sai quando ripartire."],
    ["Eliminare", "Gioco forzato, al volo, doppio gioco.", "La difesa sceglie la base giusta."],
    ["Partita a cinque", "Tre inning, ruoli che ruotano.", "Conosci tutti i ruoli."],
    ["Dalla mano alla mazza", "Prova con mazza di plastica e palla su supporto; confronto tra i tre giochi.", "Sai spiegare le differenze."]
  ],
  casi: [
    ["La battuta viene presa al volo mentre il corridore di prima è già partito. Che cosa deve fare?", "Tornare subito in prima: se la palla arriva lì prima di lui, è eliminato anche lui."],
    ["Baseball5: il primo rimbalzo cade prima della linea a 4,5 metri. Valida?", "No, il battitore è eliminato."],
    ["Corridori in prima e in seconda, battuta a terra. La palla arriva in terza prima del corridore. È fuori?", "Sì: era obbligato a correre, basta toccare la base."]
  ],
  qz: [
    ["Corridore in prima, battuta a terra. Qual è il corridore obbligato a correre?", ["Nessuno", "Solo il battitore", "Il battitore e quello in prima", "Quello che sceglie la difesa"], 2, "Il battitore deve andare in prima, quindi chi è lì deve liberarla."],
    ["Con due eliminati conviene", ["cercare sempre il doppio gioco", "fare l'eliminazione più facile", "lanciare a casa base", "aspettare la battuta dopo"], 1, "Ne basta una per chiudere l'inning."],
    ["Nel Baseball5 si colpisce la palla con", ["pugno o palmo della mano", "una mazza corta di plastica", "un guantone rigido", "il piede"], 0, "Per questo si può giocare quasi ovunque."],
    ["La palla viene presa al volo. Il corridore già partito", ["è salvo se ha già toccato la base dopo", "può continuare, ma solo fino alla seconda", "segna un punto se arriva a casa base", "deve tornare alla sua base"], 3, "Se la palla arriva lì prima di lui è eliminato: doppio gioco."],
    ["Che cosa vuol dire una media battuta di .300?", ["Trecento battute in una stagione", "Tre valide ogni dieci turni", "Tre fuoricampo a partita", "Trenta eliminazioni su cento"], 1, "Fallire sette volte su dieci è già un ottimo risultato: aiuta a capire quanto è difficile."],
    ["Quale fattore fa male di più al braccio dei giovani lanciatori?", ["Lanciare molto e da stanchi", "Lanciare con la mano destra", "Usare una palla nuova", "Fare riscaldamento"], 0, "Lo indicano gli studi: contare i lanci è la prima prevenzione."]
  ],
  oss: [
    "Si mette davanti alla palla con le gambe basse.",
    "Lancia con precisione alla base giusta.",
    "Batte cercando lo spazio.",
    "Corre decidendo, senza guardare solo la palla.",
    "Comunica e copre il compagno."
  ],
  sto: [
    ["1845", "A New York Alexander Cartwright e il club dei Knickerbockers scrivono regole che somigliano a quelle di oggi."],
    ["1887", "A Chicago nasce il softball, all'inizio come baseball al coperto."],
    ["1944", "I soldati americani sbarcati ad Anzio e Nettuno giocano a baseball: da lì lo sport si diffonde nel Lazio."],
    ["1947", "Jackie Robinson è il primo giocatore nero nella lega maggiore del Novecento: rompe la segregazione prima delle leggi."],
    ["2017", "Nasce il Baseball5, ispirato ai giochi di strada di Cuba."]
  ],
  gen: [
    ["Joe DiMaggio", "Figlio di un pescatore siciliano emigrato in California. Nel 1941 batte almeno una valida in 56 partite di fila: nessuno ci è più riuscito."],
    ["Le ragazze della All-American League", "Tra il 1943 e il 1954, con molti uomini in guerra, negli Stati Uniti nasce un campionato professionistico femminile. Oltre seicento donne ci giocano."],
    ["Alex Liddi", "Sanremese: nel 2011 è il primo giocatore nato e cresciuto in Italia a scendere in campo nella Major League."]
  ],
  ada: "Il baseball per ciechi è un'invenzione italiana, nata a Bologna negli anni Novanta: palla con sonagli, segnali sonori alle basi, un assistente vedente in difesa. Oggi si gioca anche all'estero.",
  lega: [
    ["Storia", "Lo sbarco di Anzio e l'arrivo della cultura americana in Italia."],
    ["Inglese", "Modi di dire nati dal baseball: home run, strike out, out of left field."],
    ["Matematica", "La media battuta: rapporto tra valide e turni. Che cosa vuol dire .300?"]
  ],
  temi: ["le-capacita-coordinative", "il-sistema-nervoso", "dal-gioco-allo-sport"],
  fonti: ["WBSC, Official Baseball5 Rulebook 2026", "Federazione Italiana Baseball Softball", "Olsen e altri, American Journal of Sports Medicine (2006)"]
};
