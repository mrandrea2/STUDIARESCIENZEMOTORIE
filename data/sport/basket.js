/* Pallacanestro — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).basket = {
  id: "basket",
  tipo: "s",
  n: "Pallacanestro",
  col: "#93430F",
  campo: "basket",
  fr: "Cinque giocatori, poco tempo e un canestro a 3,05 metri.",
  tg: ["chiuso", "aperto", "palla", "velocita", "gruppo", "resistenza"],
  idea: "Il vantaggio nasce quando l'attacco sposta la difesa: un passaggio, un taglio, un blocco. Il giocatore con la palla deve scegliere in un attimo tra tiro, passaggio e palleggio. Gli altri quattro gli creano spazio.",
  num: [
    ["5 contro 5", "in quattro tempi da 10 minuti"],
    ["24 secondi", "per tirare"],
    ["1, 2, 3", "tiro libero, da dentro l'arco, da oltre 6,75 m"],
    ["5 falli", "e il giocatore esce"]
  ],
  mis: [
    ["Campo", "28 × 15 m"],
    ["Canestro", "ferro a 3,05 m, largo 45 cm"],
    ["Tabellone", "1,80 × 1,05 m"],
    ["Linea dei tre punti", "a 6,75 m dal canestro, 6,60 m negli angoli"],
    ["Tiro libero", "linea a 5,80 m dal fondo, 4,60 m dal tabellone"],
    ["Pallone", "misura 7 per gli uomini, 6 per le donne"],
    ["Supplementare", "5 minuti"]
  ],
  nov: "Dal 1° ottobre 2026 il regolamento FIBA non parla più di fallo antisportivo. Al suo posto ci sono il «disruptive foul», il contatto inutile che ferma un'azione promettente, e il «flagrant foul», il contatto violento o pericoloso. Solo il secondo conta per l'espulsione.",
  reg: [
    ["Palleggio", "Con una mano. Se fermi la palla non puoi ricominciare: è doppio palleggio."],
    ["Passi", "Dopo la presa puoi fare due appoggi. Da fermo puoi girare su un piede perno."],
    ["Tempi", "24 secondi per tirare, 8 per superare la metà campo, 5 per la rimessa. In attacco non puoi restare più di 3 secondi nell'area avversaria."],
    ["Falli", "Contatto che crea svantaggio. Al quinto fallo personale si esce."],
    ["Bonus", "Dal quinto fallo di squadra in un quarto, ogni fallo di chi difende dà due tiri liberi."],
    ["3 contro 3", "Un solo canestro, 10 minuti o primi a 21 punti, 12 secondi per tirare. Canestri da 1 e da 2 punti."]
  ],
  arb: [
    { n: "Violazione", d: "Mano aperta in alto: il cronometro si ferma.", b: { g: [-84, -88], h: "p" } },
    { n: "Fallo", d: "Pugno chiuso in alto: il cronometro si ferma.", b: { g: [-84, -88], h: "u" } },
    { n: "Tre punti segnati", d: "Tre dita per mano, braccia alzate.", a: { g: [-100, -94], h: "3" }, b: { g: [-80, -86], h: "3" } },
    {
      n: "Passi",
      d: "I pugni ruotano uno intorno all'altro.",
      a: { m: [55, 62], h: "u" },
      b: { m: [65, 76], v: -1, h: "u" },
      fr: [[82, 60, 92, 70, 80, 82], [38, 80, 28, 68, 40, 58]]
    },
    {
      n: "Doppio palleggio",
      d: "Le mani battono su e giù, come se palleggiassero.",
      a: { g: [112, 20], h: "d", r: 10 },
      b: { g: [68, 160], h: "d", r: 170 },
      fr: [[34, 62, 34, 70, 34, 82, 1], [86, 62, 86, 70, 86, 82, 1]]
    },
    {
      n: "Palla contesa",
      d: "Due pollici in su. Poi il braccio indica a chi tocca, secondo la freccia.",
      a: { g: [140, -80], h: "t" },
      b: { g: [40, -100], h: "t" }
    },
    {
      n: "24 secondi",
      d: "Le dita toccano la spalla: il tempo per tirare è finito.",
      b: { m: [80, 38], v: 1, h: "d", r: 160 },
      fr: [[108, 28, 98, 18, 90, 28]]
    },
    {
      n: "Sfondamento",
      d: "Il pugno batte sul palmo aperto: fallo dell'attaccante con la palla.",
      a: { m: [52, 66], h: "u" },
      b: { m: [68, 66], v: -1, h: "p", r: -100 },
      fr: [[30, 56, 38, 52, 45, 60]]
    },
    { n: "Bloccaggio irregolare", d: "Tutte e due le mani sui fianchi.", a: { m: [43, 82], v: 1, h: "u" }, b: { m: [77, 82], v: -1, h: "u" } }
  ],
  scu: "Due canestri bastano per venti persone se si gioca tre contro tre a metà campo. Per chi inizia vanno bene palloni più leggeri e canestri bassi: il tiro si impara con la forma giusta, non con la forza.",
  sic: "Dita e caviglie sono le più esposte. Niente anelli né orologi, scarpe allacciate, borracce lontane dal campo. Non appendersi al canestro.",
  glo: [
    ["Assist", "Passaggio che porta subito a un canestro."],
    ["Pick and roll", "Blocco sulla palla seguito da un taglio a canestro."],
    ["Terzo tempo", "Due appoggi in corsa prima del tiro da sotto."],
    ["Rimbalzo", "Prendere la palla dopo un tiro sbagliato."],
    ["Tagliafuori", "Mettersi tra l'avversario e il canestro prima del rimbalzo."],
    ["Sfondamento", "Fallo dell'attaccante che travolge un difensore già in posizione."],
    ["Tripla minaccia", "Posizione da cui puoi tirare, passare o palleggiare."],
    ["Bonus", "Dal quinto fallo di squadra nel quarto, i falli danno tiri liberi."],
    ["Quintetto", "I cinque giocatori in campo."]
  ],
  gst: [
    {
      n: "Tiro in sospensione",
      w: 340,
      top: -92,
      br: 10,
      sf: "<path d=\"M292 -53h30\" stroke-width=\"4\"/><path d=\"M326 -86V-46\" stroke-width=\"4\"/><path d=\"M296 -53l5 20h12l5 -20\" stroke-width=\"1.6\"/>",
      k: [
        {
          n: "Pronto",
          t: -70,
          L: [59, 108, 0],
          R: [66, 114, 0],
          A: [84, -14],
          B: [70, -6],
          x: 78,
          b: "mm",
          bo: [4, -5],
          tx: "Piedi larghi come le spalle, ginocchia piegate, palla davanti al petto. Da qui puoi anche passare o partire.",
          m: "quadricipiti"
        },
        {
          n: "Sali",
          s: 0.35,
          t: -84,
          L: [82, 98, 28],
          R: [86, 100, 28],
          A: [-6, -98],
          B: [8, -84],
          x: 84,
          b: "mm",
          bo: [3, -11],
          tx: "La palla sale lungo il corpo. Gomito sotto la palla, l'altra mano appoggiata di lato.",
          m: "gambe, deltoidi"
        },
        {
          n: "Rilascia",
          s: 0.2,
          t: -88,
          L: [94, 100, 72],
          R: [92, 100, 72],
          A: [-58, -64],
          B: [-34, -70],
          x: 88,
          hy: 72,
          b: "m",
          bo: [4, -11],
          tx: "Distendi il braccio nel punto più alto del salto. L'altra mano si stacca prima.",
          m: "tricipite"
        },
        {
          n: "Spezza il polso",
          s: 0.16,
          t: -88,
          L: [92, 98, 70],
          R: [90, 98, 70],
          A: [-54, -40],
          B: [-20, -60],
          x: 90,
          hy: 70,
          b: [156, 214],
          tx: "Le dita indicano il canestro: la rotazione all'indietro rende il tiro più morbido.",
          m: "flessori del polso e delle dita"
        },
        {
          n: "Resta in posizione",
          s: 0.75,
          t: -84,
          L: [76, 102, 0],
          R: [80, 104, 0],
          A: [-46, -20],
          B: [30, 0],
          x: 90,
          b: [307, 208],
          ba: 62,
          tx: "Atterri dove sei saltato, con il braccio ancora alto. Più l'arco è alto, più il canestro è largo.",
          m: ""
        }
      ]
    },
    {
      n: "Terzo tempo",
      w: 360,
      top: -92,
      br: 10,
      sf: "<g transform=\"translate(24 0)\"><path d=\"M292 -53h30\" stroke-width=\"4\"/><path d=\"M326 -86V-46\" stroke-width=\"4\"/><path d=\"M296 -53l5 20h12l5 -20\" stroke-width=\"1.6\"/></g>",
      k: [
        {
          n: "Raccogli la palla",
          t: -72,
          L: [112, 176, 95],
          R: [62, 98, 0],
          A: [70, 10],
          B: [80, 14],
          x: 78,
          b: "mm",
          bo: [7, 0],
          tx: "Prendi la palla con due mani mentre appoggi il primo piede: il destro, se tiri da destra.",
          m: ""
        },
        {
          n: "Secondo appoggio",
          s: 0.3,
          t: -84,
          L: [62, 90, -8],
          R: [116, 158, 85],
          A: [44, -30],
          B: [50, -26],
          x: 158,
          b: "mm",
          bo: [7, -4],
          tx: "Il secondo passo è più corto: serve a trasformare la corsa in salto.",
          m: "quadricipite e gluteo"
        },
        {
          n: "Ginocchio su",
          s: 0.22,
          t: -90,
          L: [98, 104, 70],
          R: [2, 98, 14],
          A: [-30, -80],
          B: [-10, -60],
          x: 208,
          hy: 76,
          b: "m",
          bo: [4, -10],
          tx: "Stacchi con il sinistro, il ginocchio destro sale insieme al braccio che tira.",
          m: "polpaccio, quadricipite, flessori dell'anca"
        },
        {
          n: "Appoggia al tabellone",
          s: 0.2,
          t: -88,
          L: [98, 112, 80],
          R: [16, 104, 20],
          A: [-72, -76],
          B: [10, -30],
          x: 246,
          hy: 104,
          b: [292, 212],
          tx: "Lascia la palla con delicatezza sull'angolo alto del riquadro.",
          m: "deltoide, polso, dita"
        },
        {
          n: "Atterra",
          s: 0.42,
          t: -76,
          L: [58, 108, 0],
          R: [66, 112, 0],
          A: [-20, -50],
          B: [50, 20],
          x: 282,
          b: [330, 186],
          ba: 14,
          tx: "Due piedi a terra, pronto per il rimbalzo.",
          m: "quadricipiti"
        }
      ]
    }
  ],
  fond: [
    ["Palleggio", "Polpastrelli, altezza del fianco, sguardo alto, corpo tra palla e difensore.", "Guardare la palla."],
    ["Passaggio", "Dal petto, schiacciato a terra o sopra la testa: un passo verso il bersaglio.", "Passare a un compagno fermo e marcato."],
    ["Tiro", "Piedi larghi come le spalle, gomito sotto la palla, spinta delle gambe, polso che si spezza.", "Spingere con tutte e due le mani."],
    ["Terzo tempo", "Destro-sinistro e tiro di destro dalla parte destra. Al contrario dall'altra.", "Allargare il primo passo lontano dal canestro."],
    ["Difesa", "Gambe piegate, scivolamento laterale, sempre tra uomo e canestro.", "Incrociare i piedi."]
  ],
  ruo: {
    t: "I ruoli",
    v: [
      ["Playmaker", "Porta la palla e sceglie lo schema: vede il gioco prima degli altri."],
      ["Guardia", "Tira da fuori e marca l'esterno più pericoloso."],
      ["Ala piccola", "Corre in contropiede, attacca il canestro, aiuta a rimbalzo."],
      ["Ala grande", "Blocca, prende rimbalzi, tira da media distanza."],
      ["Centro", "Presidia l'area: rimbalzi, stoppate, tiri da sotto."],
      ["Oggi", "I ruoli si mescolano: chi sa fare più cose gioca di più."]
    ]
  },
  tat: {
    t: "Tattica",
    v: [
      ["Spazio prima di tutto", "Tre o quattro metri tra un compagno e l'altro: un difensore solo non può marcarne due."],
      ["Dai e vai", "Passi e tagli subito a canestro: il tuo difensore spesso guarda la palla."],
      ["Blocco sulla palla", "Un compagno si ferma accanto al tuo difensore: tu giri attorno, lui rotola a canestro. La difesa deve scegliere."],
      ["Contropiede", "Dopo un rimbalzo due corrono sui lati, uno porta la palla al centro. Quattro secondi e si tira."],
      ["Difesa a uomo e a zona", "A uomo ognuno segue un avversario, a zona ognuno protegge uno spazio. A scuola si parte dalla prima: insegna responsabilità."],
      ["Tagliafuori", "Prima di saltare a rimbalzo mettiti tra l'avversario e il canestro."]
    ]
  },
  sch: [
    {
      n: "Dai e vai",
      c: "basket",
      z: [13.4, -0.4, 15.2, 15.8],
      g: { 1: [18.4, 7.5], 2: [21, 2.4], x1: [20, 7.4], x2: [22.3, 3.4] },
      b: "1",
      st: [
        { tx: "Passaggio all'ala. Per molti l'azione finisce qui, invece comincia adesso.", b: "2", s: 1 },
        { tx: "Un passo dalla parte sbagliata: il difensore ti segue e guarda la palla.", m: { 1: [19, 9], x1: [20.4, 8.5] }, s: 1 },
        { tx: "Cambia ritmo e taglia davanti a lui, con le mani pronte.", m: { 1: [[21.6, 6.8], [24.4, 6.6]], x1: [[20.8, 8], [22.8, 7.6]] }, s: 1.2 },
        { tx: "Ricevi in corsa e concludi in terzo tempo.", m: { 1: [25.9, 7] }, b: "1", s: 0.9 }
      ]
    },
    {
      n: "Blocco sulla palla",
      c: "basket",
      z: [13.4, -0.4, 15.2, 15.8],
      g: { 1: [18.6, 5.4], 2: [27, 0.9], 3: [27, 14.1], 5: [23.4, 10], x1: [20, 5.7], x5: [24.3, 9] },
      b: "1",
      st: [
        {
          tx: "Il lungo sale e si ferma accanto al difensore, a piedi larghi. Se si muove è fallo in attacco.",
          m: { 5: [20.2, 7.1], x5: [21.7, 8.1] },
          s: 1.2
        },
        {
          tx: "Chi ha la palla passa spalla contro spalla con il compagno: il suo difensore sbatte sul blocco.",
          m: { 1: [[19.8, 9.2], [21.9, 10.3]], x1: [20.4, 8.8], x5: [23.5, 9] },
          s: 1.4
        },
        { tx: "Chi ha bloccato si gira verso canestro, a mani alte. Per un attimo sono due contro uno.", m: { 5: [[22, 5.8], [24.7, 6.3]] }, s: 1 },
        { tx: "Se il difensore del lungo resta sulla palla, passa. Se torna indietro, tira tu.", b: "5", s: 0.8 }
      ]
    },
    {
      n: "Contropiede tre contro due",
      c: "basket",
      g: { 1: [14.6, 7.5], 2: [14.6, 1.8], 3: [14.6, 13.2], x1: [21, 7.5], x2: [25, 7.5] },
      b: "1",
      st: [
        {
          tx: "Tre corsie: palla al centro, ali larghe vicino alle linee. I due difensori si mettono in colonna.",
          m: { 1: [19.2, 7.5], 2: [21.8, 2.4], 3: [21.8, 12.6] },
          s: 1.3
        },
        {
          tx: "Primo passaggio: esce il difensore basso e quello alto scende a proteggere il canestro.",
          m: { 2: [23, 3.4], x2: [24.2, 4.4], x1: [24.4, 7.6] },
          b: "2",
          s: 1
        },
        { tx: "Per un istante il lato opposto è libero: secondo passaggio e tiro da vicino.", m: { 3: [25.6, 9.6] }, b: "3", s: 1 }
      ]
    },
    {
      n: "Attaccare una zona 2-3",
      c: "basket",
      z: [13.4, -0.4, 15.2, 15.8],
      g: {
        1: [18.2, 7.5],
        2: [20.4, 1.8],
        3: [20.4, 13.2],
        4: [22.4, 7.5],
        x1: [20.7, 5.9],
        x2: [20.7, 9.1],
        x3: [24.4, 3.2],
        x4: [25, 7.5],
        x5: [24.4, 11.8]
      },
      b: "1",
      st: [
        {
          tx: "La zona si sposta tutta insieme verso la palla: ognuno protegge uno spazio, non un avversario.",
          m: { x2: [21.3, 11.9], x1: [20.9, 8.9], x5: [25, 12.4], x4: [25, 9], x3: [24.4, 5.4] },
          b: "3",
          s: 1.2
        },
        {
          tx: "Palla in mezzo alla zona: è il punto che la difesa non vorrebbe mai concedere. Tutti si girano verso di lui.",
          m: { x1: [20.6, 8], x4: [24.3, 7.8], x2: [21.4, 10.6] },
          b: "4",
          s: 1
        },
        { tx: "Da lì al lato debole: i difensori sono dall'altra parte e il tiro è libero.", m: { 2: [21.2, 2.2], x3: [23.6, 4.4] }, b: "2", s: 1 }
      ]
    }
  ],
  cor: {
    p: [4, 5, 4, 3, 5, 5],
    e: "Cambi di direzione, salti e scatti ogni pochi secondi. Il sistema aerobico serve a recuperare in fretta, i fosfati a ripartire al massimo.",
    m: [
      ["Scivolamenti", "adduttori, abduttori, quadricipiti"],
      ["Salto e rimbalzo", "glutei, quadricipiti, polpacci"],
      ["Tiro", "gambe, tricipite, flessori del polso"],
      ["Contatto", "addominali e schiena"]
    ],
    d: [
      "In 40 minuti di gioco effettivo si percorrono 5-6 chilometri, con il cuore in media oltre l'85% del massimo.",
      "Stojanović e altri, Sports Medicine, 2018",
      "10.1007/s40279-017-0794-z"
    ]
  },
  inf: [
    ["Caviglia", "Atterraggio sul piede di un avversario.", "Equilibrio, saltelli su un piede, scarpe allacciate. Lascia spazio a chi tira."],
    ["Ginocchio", "Arresti e cambi di direzione con il ginocchio che cade in dentro. Contando tutti gli sport, in una stagione le atlete si rompono il crociato 1,7 volte più degli atleti.", "Impara a fermarti piegando anche e ginocchia. Rinforza glutei e ischiocrurali."],
    ["Dita", "Passaggi presi male.", "Mani pronte con le dita larghe, sguardo sulla palla."]
  ],
  ris: [
    ["3 min", "Corsa e palleggio con tutte e due le mani."],
    ["2 min", "Mobilità di caviglie e anche, scivolamenti."],
    ["3 min", "Passaggi in movimento a coppie."],
    ["3 min", "Terzo tempo da destra e da sinistra, poi cinque tiri da vicino."]
  ],
  prog: [
    {
      t: "Palla e corpo",
      ob: "Palleggio con entrambe le mani",
      es: ["Palleggio da fermo, camminando, in corsa", "Ruba-palla: tutti palleggiano e difendono la propria palla"],
      ok: "Palleggi 30 secondi senza guardare."
    },
    {
      t: "Tira da vicino",
      ob: "Meccanica del tiro",
      es: ["Tiro a una mano a un metro dal canestro", "Terzo tempo camminando, poi in corsa"],
      ok: "6 canestri su 10 da vicino."
    },
    {
      t: "Uno contro uno",
      ob: "Leggere il difensore",
      es: ["Partenza dal lato, tre palleggi al massimo", "Il difensore parte con un passo di ritardo"],
      ok: "Sai scegliere tra tiro ed entrata."
    },
    {
      t: "Tre contro tre",
      ob: "Spazio e passaggi",
      es: ["Dai e vai: passa e taglia a canestro", "Punto solo dopo tre passaggi"],
      ok: "Dopo il passaggio ti muovi sempre."
    },
    {
      t: "Cinque contro cinque",
      ob: "Attacco organizzato",
      es: ["Quattro fuori e uno dentro", "Contropiede dopo il rimbalzo"],
      ok: "Tirate entro 24 secondi senza affanno."
    }
  ],
  ese: [
    {
      n: "Orologio",
      org: "a coppie",
      q: "5 posizioni, 5 tiri",
      c: "Uno tira da cinque posizioni ad arco, l'altro prende il rimbalzo e passa.",
      f: "A 2 metri dal canestro.",
      d: "Tempo massimo: un minuto."
    },
    {
      n: "Undici",
      org: "a gruppi",
      q: "8 minuti",
      c: "Contropiede continuo tre contro due: chi prende il rimbalzo riparte con due nuovi compagni.",
      f: "Due contro uno.",
      d: "Solo due palleggi a testa."
    },
    {
      n: "Specchio difensivo",
      org: "a coppie",
      q: "4 volte 20 secondi",
      c: "Scivolamenti seguendo i movimenti del compagno senza palla.",
      f: "Spazio stretto.",
      d: "Il compagno palleggia."
    },
    {
      n: "Tre passaggi",
      org: "3 contro 3",
      q: "partite a 11",
      c: "Canestro valido solo dopo che tutti e tre hanno toccato la palla.",
      f: "Un attaccante in più.",
      d: "Niente palleggio."
    },
    {
      n: "Passa e taglia",
      org: "gruppi di 3",
      q: "8 minuti",
      c: "Triangolo largo: passi, tagli a canestro, esci dall'altra parte. Nessuno palleggia.",
      f: "Senza difesa.",
      d: "Con un difensore a metà velocità."
    },
    {
      n: "Rimbalzo vale due",
      org: "3 contro 3",
      q: "partite a 12",
      c: "Il rimbalzo in attacco vale due punti, il canestro uno: tutti imparano a fare tagliafuori.",
      f: "Tiro libero dell'insegnante.",
      d: "Il tagliafuori mancato toglie un punto."
    },
    {
      n: "Quattro secondi",
      org: "3 contro 2",
      q: "10 azioni",
      c: "Partenza da metà campo: bisogna tirare entro quattro secondi, scegliendo l'uomo libero.",
      f: "Sei secondi.",
      d: "Arriva un terzo difensore da dietro."
    },
    {
      n: "Percentuale onesta",
      org: "a coppie",
      q: "20 tiri",
      c: "Cinque tiri da quattro posizioni. Segna canestri e tiri, calcola la percentuale e il valore atteso di ogni posizione.",
      f: "Due posizioni.",
      d: "Dopo uno scatto."
    }
  ],
  per: {
    t: "Circuito dei fondamentali",
    mat: "palloni, coni, sedie, cerchi",
    tempo: "2 minuti per stazione, 2 giri",
    st: [
      ["Slalom", "Palleggio cambiando mano davanti a ogni cono."],
      ["Passaggi al muro", "Dal petto e a terra."],
      ["Terzo tempo", "Da destra, poi da sinistra."],
      ["Tiri liberi", "Cinque tiri con la tua routine."],
      ["Scivolamenti", "A zig zag tra i coni."],
      ["Due palloni", "Insieme e alternati."]
    ]
  },
  mod: [
    ["Palla e corpo", "Palleggio, cambi di mano, arresti.", "Palleggi senza guardare."],
    ["Vicino a canestro", "Tiro a una mano, terzo tempo.", "Sei canestri su dieci da sotto."],
    ["Uno contro uno", "Finte, partenze, difesa in scivolamento.", "Scegli tra tiro ed entrata."],
    ["Muoversi senza palla", "Dai e vai, spazi, tagli.", "Dopo il passaggio ti muovi sempre."],
    ["Blocco e contropiede", "Due contro due con blocco, tre contro due in velocità.", "Riconosci l'uomo libero."],
    ["Torneo tre contro tre", "Partite da otto minuti con le regole FIBA 3×3, arbitro e tavolo.", "La squadra si gestisce da sola."]
  ],
  casi: [
    ["Una giocatrice palleggia, prende la palla con due mani e poi riparte in palleggio. Che cosa fischi?", "Doppio palleggio: palla agli avversari."],
    ["Un attaccante travolge un difensore fermo e in posizione da un secondo. Di chi è il fallo?", "Dell'attaccante: è sfondamento."],
    ["Contropiede: un difensore trattiene da dietro chi sta correndo a canestro, senza violenza. Dopo ottobre 2026 come si chiama?", "Disruptive foul: tiri liberi e palla alla squadra che lo ha subito."]
  ],
  qz: [
    ["Un tiro da 2 con il 50% e uno da 3 con il 35%: quale rende di più?", ["Quello da 2: 1,05 punti in media", "Quello da 3: 1,05 punti in media", "Sono uguali: 1 punto in media", "Quello da 2, perché entra di più"], 1, "2 × 0,50 = 1; 3 × 0,35 = 1,05. La differenza è piccola, ma su cento tiri sono cinque punti."],
    ["Prendi la palla in corsa. Quanti appoggi puoi fare prima di tirare?", ["Uno", "Tre", "Due", "Quanti ne servono"], 2, "È il principio del terzo tempo: due appoggi e il terzo tempo è il volo."],
    ["Il tuo compagno porta un blocco. Che cosa fai con la palla?", ["Passi rasente alla sua spalla", "Ti allontani di tre metri", "Fermi il palleggio e aspetti", "Tiri subito da dove sei"], 0, "Se lasci spazio, il difensore passa in mezzo e il blocco non serve."],
    ["Tu difendi, il tuo uomo non ha la palla. Dove ti metti?", ["Attaccato a lui, di spalle alla palla", "Sotto il tuo canestro, sempre", "A metà campo, per il contropiede", "Un po' staccato, vedendo palla e uomo"], 3, "Così puoi aiutare e rientrare."],
    ["Quanti falli personali fanno uscire un giocatore con le regole FIBA?", ["Tre", "Quattro", "Cinque", "Sei"], 2, "Nell'NBA sono sei, perché la partita dura di più."],
    ["Nel 3 contro 3 un canestro da oltre l'arco vale", ["due punti", "tre punti", "un punto", "quattro punti"], 0, "Dentro l'arco vale uno, fuori due."]
  ],
  oss: [
    "Palleggia con la testa alta.",
    "Si muove dopo aver passato.",
    "Tiene gli spazi e non si ammucchia sulla palla.",
    "Difende con le gambe, senza mettere le mani addosso.",
    "Passa al compagno libero e accetta le decisioni."
  ],
  sto: [
    ["1891", "A Springfield, nel Massachusetts, James Naismith appende due cesti di pesche per tenere occupati gli studenti d'inverno. Scrive 13 regole."],
    ["1892", "Senda Berenson adatta il gioco alle studentesse dello Smith College."],
    ["1936", "Debutto olimpico a Berlino: la finale si gioca all'aperto, su un campo di terra bagnata dalla pioggia."],
    ["1992", "Il Dream Team americano gioca a Barcellona e rende il basket uno sport globale."]
  ],
  gen: [
    ["Bill Russell", "Centro dei Boston Celtics, undici titoli in tredici stagioni. In un Paese segregato rifiuta di giocare dove i compagni neri non possono mangiare: diventa il primo allenatore afroamericano della NBA."],
    ["Dino Meneghin", "Veneto di Alano di Piave, gioca fino a quarantaquattro anni. È nella Hall of Fame americana, tra i pochissimi italiani."],
    ["Lisa Leslie", "Quattro ori olimpici con gli Stati Uniti. Nel 2002 è la prima donna a schiacciare in una partita WNBA."]
  ],
  ada: "Nel basket in carrozzina campo, canestri e punti sono gli stessi. A ogni atleta si assegna un valore da 1 a 4,5 secondo il movimento, e i cinque in campo non possono superare 14. Dopo due spinte delle ruote bisogna palleggiare.",
  lega: [
    ["Fisica", "Angolo di ingresso a canestro: perché un tiro più arcuato ha più possibilità di entrare."],
    ["Matematica", "Probabilità: conviene un tiro da 2 con il 50% o da 3 con il 35%?"],
    ["Storia", "Sport e diritti civili: dalla segregazione alla NBA di Bill Russell."]
  ],
  temi: ["le-capacita-condizionali", "i-metabolismi-energetici", "le-capacita-coordinative"],
  fonti: [
    "FIBA, Official Basketball Rules 2026",
    "FIP, Regolamento tecnico ufficiale della pallacanestro",
    "Montalvo e altri, British Journal of Sports Medicine (2019)"
  ]
};
