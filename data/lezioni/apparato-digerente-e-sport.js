/* LEZIONE UNICA — L'apparato digerente e lo sport (classe quinta)
   Dal manuale e dalle otto lezioni del prof. Andrea Bertelli «L'apparato digerente e lo sport.
   Anatomia, fisiologia della digestione e metabolismo dell'esercizio» (Liceo Galilei, 2026).
   Approfondisce l'argomento di terza «L'apparato digerente». I dati simulati sono indicati come tali. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["apparato-digerente-e-sport"] = {
  titolo: "Dal primo boccone al lavoro muscolare",
  sottotitolo: "L'apparato digerente e lo sport",
  slides: [
    { t: "cover", kicker: "Scienze motorie · Classe quinta", title: "L'apparato digerente e lo sport", sub: "Dal primo boccone al lavoro muscolare" },

    { t: "cards", kicker: "Una domanda da portare in campo", title: "La bevanda è già arrivata ai muscoli?", cards: [
      { n: "1", h: "Ingerire", p: "Due giocatori bevono la stessa bevanda all'intervallo. La borraccia dice solo quanto hanno bevuto." },
      { n: "2", h: "Assorbire", p: "Dopo due scatti uno sente il liquido nello stomaco: una parte non è ancora passata nel sangue." },
      { n: "3", h: "Utilizzare", p: "Del glucosio assorbito, solo una parte entra nei muscoli e produce ATP.", dark: true }
    ], note: "Ingerire, assorbire e utilizzare un nutriente sono tre eventi diversi: tra l'uno e l'altro ci sono organi, membrane, segnali e reazioni." },

    { t: "points", kicker: "Anatomia", title: "Un tubo, molte ghiandole, due circolazioni", fig: { svg: "digerente", cap: "Il canale alimentare e gli organi annessi" }, items: [
      ["Il canale:", "bocca, faringe, esofago, stomaco, tenue, colon. Fegato e pancreas inviano secrezioni: il boccone non entra mai in questi organi."],
      ["Peritoneo e mesentere:", "due foglietti scorrono su un velo di liquido; il mesentere sostiene le anse e porta vasi e nervi."],
      ["Vena porta:", "il sangue dell'intestino, ricco di nutrienti, passa prima dal fegato e poi torna al cuore."],
      ["Linfa:", "i grassi assorbiti seguono i vasi chiliferi e il dotto toracico, saltando il primo passaggio nel fegato."]
    ] },

    { t: "split", kicker: "Motilità", title: "Spingere e rimescolare sono due compiti diversi", left: { h: "Peristalsi", items: ["La parete si contrae dietro il bolo e si rilassa davanti", "Fa avanzare il contenuto", "Esempio: l'esofago"] }, right: { h: "Segmentazione", items: ["Tratti vicini si contraggono a turno", "Rimescola il contenuto con i succhi", "Il contenuto avanza poco"] }, note: "Il ritmo nasce dalle cellule di Cajal, che generano onde lente. A digiuno il complesso motorio migrante «fa pulizia»: il pasto lo interrompe." },

    { t: "points", kicker: "Bocca ed esofago", title: "Perché il pane diventa dolce mentre lo mastichi?", items: [
      ["Amilasi salivare:", "taglia alcuni legami dell'amido e forma maltosio e catene più corte."],
      ["Deglutizione:", "la lingua spinge il bolo, il palato molle si solleva, la laringe protegge le vie aeree, l'esofago lo fa avanzare."],
      ["Lo sfintere esofageo inferiore:", "si rilassa per lasciar entrare il bolo nello stomaco e poi si richiude."],
      ["Denti e bevande:", "sorseggiare per tutta la partita bevande acide può erodere lo smalto; quelle zuccherate espongono alla carie."]
    ] },

    { t: "points", kicker: "Stomaco", title: "Lo stomaco accoglie, tritura e dosa il pasto", bg: "blue", items: [
      ["Accoglie:", "fondo e corpo si rilassano all'arrivo del cibo (riflesso del nervo vago)."],
      ["Tritura:", "l'antro spinge verso il piloro; una parte torna indietro e si frammenta. Nasce il chimo."],
      ["Le cellule:", "le parietali producono acido cloridrico (con la pompa H⁺/K⁺ che usa ATP) e fattore intrinseco per la vitamina B12; le principali il pepsinogeno."],
      ["pH 5 → pH 2:", "tre unità di pH significano mille volte più ioni H⁺."],
      ["Protezione:", "muco e bicarbonato. Gli antinfiammatori (FANS) possono indebolire questa barriera."]
    ] },

    { t: "points", kicker: "Fegato e pancreas", title: "Il duodeno riceve bile e succo pancreatico", items: [
      ["La bile non è un enzima:", "i sali biliari disperdono i grassi. Otto gocce di raggio dimezzato hanno lo stesso volume ma il doppio della superficie."],
      ["Lipasi:", "lavora proprio su quella superficie, tra acqua e grasso."],
      ["Pancreas esocrino:", "bicarbonato ed enzimi nel duodeno. Gli enzimi nascono inattivi (zimogeni): il tripsinogeno diventa tripsina nel duodeno."],
      ["Pancreas endocrino:", "insulina e glucagone vanno invece nel sangue."]
    ] },

    { t: "list", kicker: "Regolazione", title: "Gli ormoni che guidano la digestione", items: [
      ["Gastrina", "Dall'antro gastrico: stimola la secrezione acida."],
      ["Secretina", "Dal duodeno quando arriva chimo acido: bicarbonato dal pancreas."],
      ["Colecistochinina (CCK)", "Con grassi e proteine: enzimi pancreatici, contrazione della colecisti, svuotamento gastrico più lento."],
      ["Incretine (GIP e GLP-1)", "Il glucosio bevuto stimola più insulina dello stesso glucosio in vena: è l'effetto incretinico."]
    ], note: "Segnali a distanze diverse: nervoso (sistema nervoso enterico), paracrino (istamina tra cellule vicine), endocrino (ormoni nel sangue)." },

    { t: "points", kicker: "Intestino tenue", title: "Una superficie enorme in poco spazio", fig: { svg: "villo", cap: "Villi con capillari e vaso linfatico centrale" }, items: [
      ["Tre tratti:", "il duodeno riceve le secrezioni, il digiuno assorbe molti nutrienti, l'ileo terminale recupera sali biliari e vitamina B12."],
      ["Villo:", "espansione della mucosa con capillari e un vaso linfatico."],
      ["Microvillo:", "estroflessione della membrana di una sola cellula, l'enterocita. Gli enzimi dell'orletto finiscono la digestione."]
    ] },

    { t: "cards", kicker: "Digestione molecolare", title: "Tre nutrienti, tre strade", cards: [
      { n: "1", h: "Carboidrati", p: "L'amido diventa maltosio; gli enzimi dell'orletto liberano glucosio, galattosio, fruttosio." },
      { n: "2", h: "Proteine", p: "Pepsina, tripsina e chimotripsina tagliano dentro la catena; altre liberano amminoacidi. PEPT1 assorbe piccoli peptidi." },
      { n: "3", h: "Grassi", p: "Micelle → enterocita → chilomicroni → vasi chiliferi e linfa.", dark: true }
    ] },

    { t: "steps", kicker: "Assorbimento", title: "Il glucosio attraversa l'enterocita", steps: [
      { h: "La pompa", p: "Sul lato del sangue la Na⁺/K⁺-ATPasi usa ATP: escono 3 Na⁺, entrano 2 K⁺." },
      { h: "SGLT1", p: "Dal lume entrano 2 Na⁺ insieme a una molecola di glucosio o galattosio." },
      { h: "GLUT5", p: "Il fruttosio entra per un'altra via, per diffusione facilitata." },
      { h: "GLUT2", p: "Gli zuccheri escono verso il sangue e raggiungono la vena porta." }
    ], lastDark: true, note: "Due vie d'ingresso diverse spiegano perché nelle prove lunghe si studiano miscele di glucosio e fruttosio." },

    { t: "points", kicker: "Acqua, ferro, colon", title: "Che cosa resta da recuperare", bg: "blue", items: [
      ["Acqua:", "entrano circa 9 L tra bevande e secrezioni. Se se ne riassorbono 8,85 L restano 150 mL; con 8,55 L ne restano 450."],
      ["Ferro:", "DMT1 lo fa entrare nel duodeno, la ferroportina lo esporta, l'epcidina del fegato la frena, la transferrina lo trasporta."],
      ["Colon:", "recupera acqua e prepara le feci; dopo colazione la risposta gastrocolica può dare lo stimolo."],
      ["Microbiota:", "fermenta le fibre in acidi grassi a catena corta: il butirrato nutre le cellule del colon."]
    ] },

    { t: "split", kicker: "Metabolismo muscolare", title: "Due riserve diverse di glicogeno", left: { h: "Glicogeno epatico", items: ["Mantiene la glicemia tra i pasti e nello sforzo", "Il fegato libera glucosio nel sangue", "Produce glucosio anche dal lattato (ciclo di Cori)"] }, right: { h: "Glicogeno muscolare", items: ["Serve alla fibra che lo ha accumulato", "Non può essere ceduto al sangue", "Durante la contrazione GLUT4 sale in membrana e fa entrare più glucosio"] }, note: "Il lattato può diventare combustibile: cuore e altre fibre lo riconvertono in piruvato e lo ossidano." },

    { t: "points", kicker: "Grassi e intensità", title: "Percentuale o quantità?", items: [
      ["Prova A:", "6 kcal/min, il 60% dai grassi: 3,6 kcal/min di grassi."],
      ["Prova B:", "10 kcal/min, il 45% dai grassi: 4,5 kcal/min di grassi."],
      ["La conclusione:", "una percentuale più alta non significa sempre più grassi bruciati al minuto."],
      ["L'intensità:", "cambia la miscela di combustibili; in uno studio su donne allenate l'ossidazione dei grassi era massima al 65% del VO₂max."]
    ] },

    { t: "points", kicker: "Circolo splancnico", title: "Perché il flusso intestinale può calare?", items: [
      ["La formula:", "flusso = differenza di pressione ÷ resistenza. Se la pressione sale del 20% e la resistenza raddoppia, il flusso scende al 60%."],
      ["Durante lo sforzo:", "i muscoli chiedono ossigeno e la cute sangue per disperdere calore: il caldo aumenta il lavoro della circolazione."],
      ["Lo svuotamento:", "in 7 uomini che giocavano a calcetto, nei primi 15 minuti dallo stomaco sono usciti 84 mL di bevanda, contro 247 mL camminando."],
      ["Con cautela:", "quella differenza non dice quanto glucosio è arrivato ai muscoli, e sette persone sono poche."]
    ] },

    { t: "points", kicker: "Sintomi e barriera", title: "Quando la pancia si fa sentire", items: [
      ["Un marcatore non è un sintomo:", "dopo un'ora di pedalata intensa la I-FABP, segno di stress degli enterociti, passa da 309 a 615 pg/mL, anche senza nausea."],
      ["Prima della gara:", "ansia e sintomi intestinali si influenzano a vicenda attraverso l'asse intestino-cervello."],
      ["La fitta al fianco:", "può coinvolgere il peritoneo; la causa non è ancora certa."],
      ["Escludere alimenti?", "meno FODMAP ha ridotto i sintomi in 16 corridori. Ma una dieta restrittiva va decisa con un professionista."],
      ["Quando fermarsi:", "dolore intenso, sangue nelle feci, confusione: si interrompe e si chiede aiuto sanitario."]
    ] },

    { t: "steps", kicker: "Rifornimento", title: "Dalla borraccia al muscolo", steps: [
      { h: "Ingestione", p: "500 mL al 6% contengono 30 g di carboidrati." },
      { h: "Svuotamento", p: "La bevanda deve lasciare lo stomaco." },
      { h: "Assorbimento", p: "Gli zuccheri attraversano l'epitelio del tenue." },
      { h: "Ossidazione", p: "Il muscolo li usa: si stima con il carbonio marcato nella CO₂ espirata." }
    ], lastDark: true, note: "Negli adulti, per prove di 1–2,5 ore si indicano 30–60 g/h; oltre 2,5–3 ore circa 90 g/h. Non sono obiettivi da trasferire agli adolescenti." },

    { t: "points", kicker: "Idratazione", title: "Il sudore si stima con un bilancio", fig: { svg: "borraccia", cap: "Sudore = massa persa + liquidi bevuti − urina" }, items: [
      ["Dati simulati:", "da 68,4 a 67,8 kg in 90 minuti, bevuti 0,55 L, urina 0,10 L."],
      ["Il calcolo:", "0,60 + 0,55 − 0,10 = 1,05 L di sudore, cioè 0,70 L/h."],
      ["Grammi e particelle:", "36 g di glucosio e 36 g di saccarosio in un litro: stessi grammi, ma 0,200 e 0,105 mol/L."],
      ["Troppa acqua:", "se si beve più di quanto si perde, il sodio si diluisce (iponatriemia). Confusione o collasso sono un'emergenza."]
    ] },

    { t: "cards", kicker: "Crescita e recupero", title: "Mangiare per crescere e per allenarsi", grid: 2, cards: [
      { h: "Il recupero ha tempi diversi", p: "Secondi per la fosfocreatina, ore per il glicogeno, la giornata per il ricambio delle proteine." },
      { h: "Gli orari", p: "Scuola, trasporti e allenamento cambiano il modo di organizzare pasti e spuntini." },
      { h: "Disponibilità energetica", p: "È l'energia che resta dopo il costo dell'esercizio. Se è troppo bassa a lungo compare la REDs." },
      { h: "Se la nausea fa saltare i pasti", p: "Non si eliminano alimenti da soli: se ne parla in modo riservato con la famiglia, il medico, un professionista.", dark: true }
    ] },

    { t: "end", kicker: "In sintesi", title: "Le cinque cose da ricordare", items: [
      "Ingerire, assorbire e utilizzare un nutriente sono tre eventi diversi.",
      "La bile non è un enzima: disperde i grassi. Gli enzimi pancreatici nascono inattivi.",
      "SGLT1, GLUT5 e GLUT2 portano gli zuccheri dal lume al sangue; GLUT4 li fa entrare nel muscolo.",
      "Durante lo sforzo il flusso intestinale può calare e lo svuotamento gastrico rallentare.",
      "Un marcatore non è un sintomo, e i numeri degli studi sugli adulti non sono regole per i ragazzi."
    ] },

    { t: "fonti", kicker: "Fonti", title: "Per approfondire", items: [
      "A. Bertelli, L'apparato digerente e lo sport. Anatomia, fisiologia della digestione e metabolismo dell'esercizio, manuale per la classe quinta, Liceo Galilei, 2026 (scaricabile da questa pagina, con bibliografia completa).",
      "In terza: l'argomento «L'apparato digerente» per le basi di anatomia.",
      "I dati indicati come simulati servono a esercitarsi con i calcoli."
    ] }
  ]
};
