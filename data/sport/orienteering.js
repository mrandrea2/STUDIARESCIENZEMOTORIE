/* Orienteering — scheda completa. Le chiavi sono spiegate in CLAUDE.md, «Schede degli sport». */
(window.SPORT_DATI = window.SPORT_DATI || {}).orienteering = {
  id: "orienteering",
  tipo: "i",
  n: "Orienteering",
  col: "#5A6812",
  campo: "orienteering",
  fr: "Correre con la testa: carta, bussola e scelte.",
  tg: ["aperto", "resistenza", "decisione", "semplice"],
  idea: "Devi toccare tutti i punti nell'ordine giusto nel minor tempo, ma il percorso tra un punto e l'altro lo scegli tu. Il più veloce non è chi corre di più: è chi si ferma meno a cercare dove si trova.",
  num: [
    ["1:4.000", "la scala delle gare veloci: 1 cm sono 40 m"],
    ["1:10.000 o 1:15.000", "la scala delle gare nel bosco"],
    ["5 m", "il dislivello tipico tra due curve"],
    ["30 × 30 cm", "la lanterna bianca e arancione"]
  ],
  mis: [
    ["Lanterna", "prisma bianco e arancione, 30 × 30 cm per lato"],
    ["Carta", "da 1:4.000 a 1:15.000, sempre orientata al nord magnetico"],
    ["Bussola", "con piastra trasparente, linee guida e corona girevole"],
    ["Marrone", "forme del terreno: curve di livello, avvallamenti"],
    ["Azzurro, verde, giallo", "acqua; vegetazione fitta (più scuro, più difficile); zone aperte"],
    ["Bianco, nero", "bosco in cui si corre bene; rocce, muri, sentieri, edifici"],
    ["Viola", "il percorso di gara: triangolo, cerchi, doppio cerchio"]
  ],
  reg: [
    ["Ordine", "Nella gara classica i punti vanno toccati nell'ordine indicato. Saltarne uno vuol dire squalifica."],
    ["Percorso libero", "Tra un punto e l'altro decidi tu dove passare, tranne nelle zone vietate."],
    ["Prova del passaggio", "Ogni punto ha un codice e un sistema per registrare il passaggio: chip elettronico o punzone."],
    ["Partenza a intervalli", "Si parte uno alla volta, così ognuno deve orientarsi da solo."],
    ["Rispetto", "Non si attraversano campi coltivati, proprietà private e aree colorate in viola sulla carta."],
    ["Arrivo", "Tutti passano dall'arrivo, anche chi si ritira: serve a sapere che nessuno è ancora nel bosco."]
  ],
  scu: "Si comincia in palestra con la pianta degli attrezzi, poi il cortile, poi un parco. Una carta della scuola si disegna in classe partendo da una foto dall'alto: è un lavoro di geografia e matematica insieme.",
  sic: "Pantaloni lunghi nel bosco, fischietto, orario massimo di rientro e zona delimitata da strade ben visibili. A scuola si va almeno in due. Dopo l'uscita controlla se ci sono zecche.",
  glo: [
    ["Azimut", "Angolo tra il nord e la direzione da seguire, misurato in senso orario."],
    ["Curva di livello", "Linea che unisce i punti alla stessa quota. Vicine: pendio ripido. Lontane: terreno dolce."],
    ["Equidistanza", "Il dislivello tra due curve di livello vicine."],
    ["Lanterna", "Il segnale bianco e arancione che indica il punto di controllo."],
    ["Tratta", "Il tragitto tra un punto e il successivo."],
    ["Punto d'attacco", "Un oggetto facile da trovare, vicino alla lanterna."],
    ["Linea d'arresto", "Un elemento lungo il terreno che ti avvisa se hai superato il punto."],
    ["Nord magnetico", "La direzione indicata dalla bussola, un po' diversa dal nord geografico."]
  ],
  fond: [
    ["Orienta la carta", "Gira la carta finché il nord coincide con quello della bussola o con ciò che vedi.", "Tenere sempre le scritte dritte davanti agli occhi."],
    ["Tieni il pollice", "Il pollice sulla carta segue dove sei.", "Guardare la carta solo quando ti sei già perso."],
    ["Contrassegni sicuri", "Usa sentieri, muri, ruscelli come binari fino a un punto facile vicino alla lanterna.", "Tagliare subito in linea retta."],
    ["Conta i passi", "Impara quanti passi doppi fai in 100 metri.", "Stimare le distanze a occhio."]
  ],
  ruo: {
    t: "Le gare",
    v: [
      ["Sprint", "12-15 minuti in città o in un parco: tante scelte, velocissime."],
      ["Media distanza", "Circa mezz'ora: punti difficili, carta sempre in mano."],
      ["Lunga distanza", "Un'ora o più: contano la scelta del percorso e la resistenza."],
      ["Staffetta", "Percorsi leggermente diversi, così nessuno può solo seguire gli altri."],
      ["A punteggio", "Tempo fisso, punti con valori diversi: si decide quali prendere."],
      ["Di precisione", "Conta riconoscere il punto giusto da lontano, non la velocità."]
    ]
  },
  tat: {
    t: "Strategie di navigazione",
    v: [
      ["Punto d'attacco", "Scegli un oggetto sicuro vicino alla lanterna (un incrocio, un ponte) e raggiungilo di corsa. Da lì rallenta."],
      ["Linee guida", "Sentieri, muri e ruscelli sono binari: seguili anche se la strada è un po' più lunga."],
      ["Mira larga", "Se il punto è lungo un ruscello, mira apposta un po' a destra. Quando arrivi all'acqua sai da che parte girare."],
      ["Linea d'arresto", "Prima di partire scegli qualcosa che ti dica «sei andato troppo avanti»: una strada, un muro."],
      ["Semplifica la carta", "Leggi solo tre o quattro cose importanti per tratta. Il resto è rumore."]
    ]
  },
  sch: [
    {
      n: "Due strade per lo stesso punto",
      vz: [30, 16],
      sf: "<path d=\"M9 8C9 4.4 13 3 16 4S22 7 21 10S15 13.4 12 12S9 10 9 8Z\" class=\"cp-l cp-s\"/><path d=\"M11 8C11 5.8 13.6 5 15.6 5.8S19.6 7.6 19 9.6S15 11.6 13 10.8S11 9.4 11 8Z\" class=\"cp-l cp-s\"/><path d=\"M13 8C13 7 14.4 6.6 15.4 7S17.4 8 17 9S15 10 14 9.6S13 8.8 13 8Z\" class=\"cp-l cp-s\"/><path d=\"M3 12.5C6 15 20 15.6 26 9.5\" class=\"cp-l cp-h\"/><circle cx=\"26\" cy=\"5\" r=\"1.5\" class=\"cp-o\"/><path d=\"M3 9.4L4.6 12.2H1.4Z\" class=\"cp-o\"/>",
      g: { A: [3, 11.4], B: [3, 11.4] },
      st: [
        { tx: "A tira dritto sopra la collina: meno strada, ma salita, bosco e nessun riferimento sicuro.", m: { A: [[9, 9.4], [15, 8.2]] }, s: 1.4 },
        {
          tx: "B prende il sentiero intorno: strada più lunga, ma corre veloce e non può perdersi.",
          m: { B: [[10, 15.6], [21, 13]], A: [18.6, 7.2] },
          s: 1.5
        },
        {
          tx: "Regola pratica: ogni 10 metri di salita costano come 100 metri in piano. Qui il giro largo arriva insieme, e con meno rischi.",
          m: { A: [25, 4.6], B: [[25.6, 9.8], [26.4, 5.6]] },
          s: 1.5
        }
      ]
    },
    {
      n: "Mira larga",
      vz: [30, 16],
      sf: "<path d=\"M22 0C20.6 3 23.4 6 22 9S20.8 13 22.4 16\" stroke=\"#9FD0FF\" stroke-width=\".5\" fill=\"none\"/><circle cx=\"21.9\" cy=\"6\" r=\"1.4\" class=\"cp-o\"/><path d=\"M4 7.4L5.6 10.2H2.4Z\" class=\"cp-o\"/>",
      g: { A: [4, 9.2] },
      st: [
        {
          tx: "La lanterna è sul ruscello. Se miri dritto e sbagli di poco, arrivi all'acqua e non sai se girare a destra o a sinistra.",
          m: { A: [10, 9.4] },
          s: 1.2
        },
        { tx: "Allora sbaglia apposta: punta venti o trenta metri a destra del punto.", m: { A: [21, 11.4] }, s: 1.5 },
        { tx: "Quando trovi il ruscello la direzione è certa: segui l'acqua verso sinistra fino alla lanterna.", m: { A: [[20.2, 9], [21, 7]] }, s: 1.2 }
      ]
    }
  ],
  cor: {
    p: [2, 3, 5, 2, 3, 5],
    e: "È una gara di resistenza su terreno irregolare: il cuore lavora alto ma cambia di continuo, perché si rallenta per leggere e si accelera sui tratti facili.",
    m: [
      ["Corsa nel bosco", "glutei, polpacci e muscoli che stabilizzano la caviglia"],
      ["Salite", "quadricipiti e grande gluteo"],
      ["Attenzione", "la corteccia prefrontale: con la fatica si sbagliano più scelte"]
    ],
    d: [
      "Correre nel bosco costa circa il 26% di ossigeno in più che correre su strada alla stessa velocità.",
      "Creagh e Reilly, Sports Medicine, 1997",
      "10.2165/00007256-199724060-00005"
    ]
  },
  inf: [
    ["Caviglia", "Radici, sassi, buche coperte dalle foglie.", "Equilibrio su un piede a occhi chiusi, scarpe con suola scolpita, passi corti in discesa."],
    ["Graffi e zecche", "Rovi ed erba alta.", "Pantaloni lunghi, controllo della pelle dopo l'uscita. Una zecca si toglie intera, con la pinzetta."],
    ["Disidratazione e freddo", "Uscite lunghe, sudore, vento.", "Acqua prima della partenza, giacca nello zaino, orario massimo di rientro."]
  ],
  ris: [
    ["3 min", "Corsa lenta con carta in mano: indica il nord a ogni stop."],
    ["3 min", "Mobilità di caviglie e anche, saltelli laterali."],
    ["3 min", "Conto dei passi doppi su 100 metri, due volte."],
    ["2 min", "Tre allunghi su terreno irregolare."]
  ],
  prog: [
    {
      t: "Leggi la palestra",
      ob: "Dalla realtà alla carta",
      es: ["Disegna la pianta della palestra con gli attrezzi", "Segui un percorso disegnato da un compagno"],
      ok: "Completi il percorso senza chiedere."
    },
    {
      t: "Il cortile",
      ob: "Orientare la carta mentre ti muovi",
      es: ["Percorso a stella: un punto alla volta e ritorno", "Gira la carta a ogni cambio di direzione"],
      ok: "Trovi 6 punti su 6."
    },
    {
      t: "Simboli e scala",
      ob: "Leggere legenda, distanze, curve di livello",
      es: ["Domino dei simboli", "Stima una distanza e controllala contando i passi"],
      ok: "Sbagli la distanza di meno del 10%."
    },
    {
      t: "Scegli il percorso",
      ob: "Confrontare le alternative",
      es: ["Due compagni, due strade diverse per lo stesso punto: chi arriva prima?", "Prima di partire racconta il tragitto a voce"],
      ok: "Sai spiegare perché hai scelto quella strada."
    },
    {
      t: "Gara nel parco",
      ob: "Unire corsa e decisione",
      es: ["Percorso di 10 punti a coppie", "Percorso individuale con partenza a intervalli"],
      ok: "Finisci con tutti i punti giusti."
    }
  ],
  ese: [
    {
      n: "Memoria di mappa",
      org: "a coppie",
      q: "8 punti",
      c: "La carta resta alla base: memorizzi un punto, lo raggiungi, torni e memorizzi il successivo.",
      f: "Un punto alla volta con carta.",
      d: "Due punti alla volta."
    },
    {
      n: "Score",
      org: "squadre da 3",
      q: "20 minuti",
      c: "Venti punti sparsi con valori diversi: il gruppo decide come dividersi e quali prendere. Ogni minuto di ritardo toglie punti.",
      f: "Dieci punti.",
      d: "Punti lontani che valgono molto."
    },
    {
      n: "Azimut",
      org: "a coppie",
      q: "6 tratti",
      c: "Direzione in gradi e distanza in metri: arrivi al cono giusto?",
      f: "Direzioni di 90 gradi.",
      d: "Giro chiuso: alla fine devi tornare al punto di partenza."
    },
    {
      n: "Tracciatore",
      org: "gruppi di 4",
      q: "30 minuti",
      c: "Prepara un percorso di 6 punti per un altro gruppo e verifica che sia giusto.",
      f: "Su una carta già pronta.",
      d: "Aggiungi un punto con due scelte di percorso equivalenti."
    },
    {
      n: "Detta e disegna",
      org: "a coppie, schiena contro schiena",
      q: "6 minuti",
      c: "Uno descrive un percorso sulla carta usando solo direzioni e oggetti, l'altro lo disegna. Poi si confrontano.",
      f: "Tre tratti.",
      d: "Vietato usare destra e sinistra: solo nord, sud, est, ovest."
    },
    {
      n: "Farfalla",
      org: "individuale",
      q: "3 anelli",
      c: "Tre giri brevi che passano sempre dallo stesso punto centrale: tutti restano vicini e nessuno può seguire.",
      f: "Anelli da due punti.",
      d: "Ordine degli anelli scelto dall'insegnante all'ultimo."
    },
    {
      n: "Orientamento a corridoio",
      org: "a coppie",
      q: "4 tratte",
      c: "La carta mostra solo una striscia stretta attorno alla linea: fuori è bianco. Impari a leggere ogni dettaglio.",
      f: "Striscia larga.",
      d: "Striscia larga mezzo centimetro."
    },
    {
      n: "Fatica e calcolo",
      org: "a gruppi",
      q: "5 punti",
      c: "A ogni punto un problema di scala o di angoli. Chi sbaglia fa un giro in più.",
      f: "Con calcolatrice.",
      d: "Il tempo del problema conta."
    }
  ],
  per: {
    t: "Staffetta con la mappa",
    mat: "mappa della scuola, 8 lanterne, cartellini",
    tempo: "25 minuti",
    st: [
      ["Partenza", "La squadra riceve la mappa e decide l'ordine."],
      ["Punto 1", "Codice e 10 squat."],
      ["Punto 2", "Codice e una domanda sulla scala."],
      ["Punto 3", "Codice ed equilibrio su un piede."],
      ["Punto 4", "Codice e un simbolo da riconoscere."],
      ["Arrivo", "Conta il tempo totale e gli errori."]
    ]
  },
  mod: [
    ["La palestra è una carta", "Pianta, legenda, percorsi disegnati dai compagni.", "Sai orientare la carta mentre giri."],
    ["Il cortile", "Percorsi a stella, simboli, conto dei passi.", "Trovi sei punti senza aiuto."],
    ["Scala e bussola", "Distanze, azimut, giro chiuso.", "Torni al punto di partenza con errore minimo."],
    ["Le curve di livello", "Plastico di sabbia o cartone, profili, salite e discese.", "Riconosci collina, valle, sella."],
    ["Scegliere la strada", "Due percorsi a confronto, punto d'attacco, linea d'arresto.", "Racconti la tratta prima di partire."],
    ["Gara nel parco", "Percorso individuale, partenze ogni due minuti, analisi finale sulla carta.", "Sai dire dove hai perso tempo."]
  ],
  casi: [
    ["Un concorrente tocca il punto 5 prima del 4, poi torna al 4 e di nuovo al 5. È valido?", "Sì, se alla fine la sequenza giusta c'è tutta."],
    ["Trovi una ragazza ferita vicino a un punto. Che cosa fai?", "Ti fermi e la aiuti: è un obbligo per tutti. La gara viene dopo."],
    ["Un ragazzo si ritira e va direttamente a casa. Problemi?", "Sì: gli organizzatori lo cercheranno nel bosco. Si passa sempre dall'arrivo."]
  ],
  qz: [
    ["Su una carta 1:10.000 due punti distano 3 centimetri. Quanto sono lontani?", ["30 metri", "100 metri", "300 metri", "3 chilometri"], 2, "Un centimetro vale 10.000 centimetri, cioè 100 metri."],
    ["Curve di livello molto vicine indicano", ["una zona pianeggiante", "un pendio ripido", "un corso d'acqua", "un bosco fitto"], 1, "In poco spazio si sale o si scende di molti metri."],
    ["Il verde scuro sulla carta significa", ["prato aperto, in cui si corre veloce", "zona vietata, da aggirare per regolamento", "parco pubblico, con sentieri e panchine", "vegetazione fitta, difficile da attraversare"], 3, "Al contrario di quello che si pensa: più è verde, peggio si passa. Il bosco facile è bianco."],
    ["La lanterna è su un ruscello. Perché conviene mirare un po' a lato?", ["Perché arrivato all'acqua sai da che parte girare", "Perché vicino all'acqua l'ago della bussola gira", "Perché il regolamento vieta di andare in linea retta", "Perché sull'acqua c'è sempre un ponte ogni cento metri"], 0, "Se miri dritto e non la trovi, non sai se cercarla a destra o a sinistra."],
    ["Non riconosci più dove sei. Qual è la prima cosa da fare?", ["Correre più veloce nella stessa direzione", "Seguire il primo concorrente che passa", "Fermarti e tornare all'ultimo punto sicuro", "Tagliare dritto verso l'arrivo"], 2, "Dieci secondi fermi ne risparmiano cento di corsa sbagliata."],
    ["Chi si ritira deve", ["andare direttamente a casa", "passare comunque dall'arrivo", "aspettare fermo nel bosco", "finire il percorso camminando"], 1, "Altrimenti gli organizzatori lo cercano."]
  ],
  oss: [
    "Gira la carta a ogni cambio di direzione.",
    "Tiene il pollice sul punto in cui si trova.",
    "Sceglie il percorso prima di partire.",
    "Si ferma e ragiona quando non riconosce il terreno.",
    "Rispetta orari, natura e proprietà private."
  ],
  sto: [
    ["1897", "In Norvegia si tiene la prima gara aperta al pubblico, vicino a Bergen."],
    ["1919", "In Svezia il maggiore Ernst Killander organizza gare per far tornare i giovani all'atletica e alla natura: è considerato il padre dello sport."],
    ["1933", "Nasce la bussola moderna con piastra trasparente, più rapida da usare sulla carta."],
    ["1966", "Primi campionati mondiali in Finlandia."]
  ],
  gen: [
    ["Simone Niggli-Luder", "Svizzera, 23 titoli mondiali: nessuna ha vinto di più in questo sport."],
    ["Thierry Gueorgiou", "Francese, tra i più grandi di sempre. Nel 2009, nella staffetta mondiale, lui e altri due atleti in lotta per una medaglia si fermano a soccorrere uno svedese ferito gravemente da un ramo. Rinunciano al podio."]
  ],
  ada: "Nell'orienteering di precisione persone con e senza disabilità gareggiano insieme, nella stessa classifica. Si resta sui sentieri e bisogna capire quale lanterna, tra diverse vicine, corrisponde esattamente alla carta.",
  lega: [
    ["Geografia", "Scala, curve di livello, nord magnetico e nord geografico."],
    ["Matematica", "Proporzioni e angoli: dalla distanza sulla carta a quella reale."],
    ["Informatica", "Confronta una carta topografica e una mappa digitale: che cosa manca a ciascuna?"]
  ],
  temi: ["le-capacita-coordinative", "la-salute-dinamica"],
  fonti: ["International Orienteering Federation, Competition Rules", "Federazione Italiana Sport Orientamento", "Creagh e Reilly, Sports Medicine (1997)"]
};
