/* I metabolismi energetici. Fonti: materiali del prof. Bertelli e studi citati nell'ultima slide. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["i-metabolismi-energetici"] = {
  v: 2,
  titolo: "L'energia del movimento",
  sottotitolo: "Tre modi di ricaricare la stessa batteria: uno fortissimo, uno che brucia, uno che non finisce mai.",
  slides: [
    { t: "cover", fig: "me-cover", alt: "Tre serbatoi con rubinetti di larghezza diversa" },

    { t: "apri", h: "Perché non puoi correre una maratona alla velocità dei 100 metri?", p: ["Il primatista dei 100 metri ha corso a quasi 38 km/h di media, quello della maratona a 21.", "Al ritmo dello sprinter la maratona finirebbe in poco più di un'ora. Che cosa lo impedisce? Scrivi la tua ipotesi."],
      sp: "«Perché ci si stanca» è vero, ma non spiega niente: che cosa si stanca? Non è il fiato: uno sprinter arriva al traguardo dopo pochissimi respiri. Non è il cuore. Il motivo sta in come le cellule del muscolo si procurano l'energia. Ne hanno tre modi, e ognuno ha un limite diverso." },

    { t: "prova", min: 3, h: "Trenta secondi a tutta", l: ["A coppie. Uno corre sul posto a ginocchia alte, **alla massima velocità**, per 30 secondi.", "Il compagno conta gli appoggi del piede destro nei primi 10 secondi e poi negli ultimi 10.", "Confrontate i due numeri, poi scambiatevi i ruoli."],
      os: ["Il secondo numero è quasi sempre più basso, anche se hai dato tutto. Il primo motore si è svuotato.", "Verso la fine le cosce bruciano: è entrato in funzione il secondo.", "Da fermo ansimi ancora per qualche minuto: è il terzo che ricarica tutto."],
      sp: "In mezzo minuto hai usato tutti e tre i sistemi energetici. Se rifacessi la prova dopo soli venti secondi di pausa partiresti già più lento; dopo tre minuti saresti quasi come nuovo. Tieni i due numeri: più avanti capirai da dove viene la differenza." },

    { t: "graf", h: "Più è lunga la gara, più si va piano", fig: "me-velocita", g: 1, cap: "Velocità media dei primati mondiali maschili", src: "Primati aggiornati a dicembre 2026",
      l: [["Fino a 200 metri", "la velocità è quasi la stessa."], ["Tra 200 e 800", "crolla: è il tratto più ripido."], ["Dopo", "scende piano, per ore."]],
      sp: "La curva racconta i tre sistemi. Nei 100 metri la media è abbassata dalla partenza da fermi, per questo i 200 sono altrettanto veloci. Poi il primo serbatoio è vuoto, e il ritmo cala. In fondo la curva si appiattisce: tra 1500 metri e maratona la distanza è 28 volte più lunga, ma la velocità scende solo di un quinto. Vuol dire che lì lavora un motore quasi inesauribile." },

    { t: "conf", h: "Metabolismo: smontare e costruire", c: [{ h: "Catabolismo: smonta", l: ["Rompe le molecole dei nutrienti", "Libera energia", "Esempio: usare il glicogeno durante una corsa"] }, { h: "Anabolismo: costruisce", l: ["Mette insieme molecole nuove", "Consuma energia", "Esempio: riparare e ingrossare il muscolo nel recupero"] }],
      sp: "Il **metabolismo** è l'insieme di tutte le reazioni chimiche del corpo. Le due parti lavorano sempre insieme: quella che smonta fornisce l'energia a quella che costruisce. Durante l'allenamento prevale il catabolismo, nelle ore di riposo l'anabolismo: è allora che si diventa più forti. In questa lezione seguiamo una sola strada, quella che dà energia al movimento." },

    { h: "L'unica moneta che il muscolo accetta", fig: "me-atp", g: 1, cap: "La molla si scarica e si ricarica di continuo",
      l: [["ATP:", "adenosina con tre fosfati. Staccandone uno si libera energia."], ["Scorta:", "basta per 2-3 secondi di sforzo massimo."], ["Quindi", "va ricaricata senza sosta."]],
      sp: "Pasta, zucchero e grassi non entrano direttamente nella contrazione: devono prima ricaricare l'ATP. In tutto il corpo ce ne sono circa 100 grammi, eppure in un giorno, anche a riposo, ne consumi circa 40 chili. Non c'è contraddizione: è sempre la stessa piccola quantità, ricaricata centinaia di volte. Il sangue e l'ossigeno servono soprattutto a questo." },

    { h: "Il getto e il serbatoio", fig: "me-serbatoi", g: 1,
      l: [["Potenza:", "quanta energia al secondo. È la larghezza del getto."], ["Capacità:", "quanta energia in tutto. È la grandezza del serbatoio."], ["Regola:", "chi ha il getto più largo si svuota prima."]],
      sp: "Tieni a mente questa immagine e il resto viene da sé. La fosfocreatina è un barattolo con un tubo enorme. Il sistema aerobico è una cisterna con una cannuccia. La glicolisi sta in mezzo. La risposta alla domanda iniziale è già qui: per correre a 38 all'ora serve un getto larghissimo, e quel serbatoio dura pochi secondi." },

    { h: "Fosfocreatina: il motore dello scatto", fig: "me-fosfo", g: 1,
      l: [["Nome completo:", "sistema anaerobico alattacido."], ["Dura", "6-8 secondi al massimo."], ["Si ricarica:", "metà in circa 30 secondi, quasi tutta in 3-5 minuti."]],
      sp: "«Anaerobico» vuol dire senza ossigeno, «alattacido» senza produrre lattato. Un solo passaggio chimico, per questo è immediato: salti, lanci, schiacciate, sprint. Attenzione però alla ricarica. In uno studio del 1976, se si bloccava il sangue al muscolo la fosfocreatina non si ricostituiva affatto: per **ricaricarla l'ossigeno serve**. Chi ha una buona base aerobica recupera prima tra uno scatto e l'altro." },

    { t: "graf", h: "La pausa decide che cosa alleni", fig: "me-recupero", g: 1, cap: "Quindici scatti da 40 metri: dopo quanti si comincia a rallentare", src: "P. Balsom e altri, 1992: 7 uomini",
      l: [["Due minuti di pausa:", "restano veloci fino all'undicesimo scatto."], ["Trenta secondi:", "già dopo il terzo rallentano."], ["Lo stesso esercizio,", "due allenamenti diversi."]],
      sp: "Con pause brevi la fosfocreatina non fa in tempo a tornare piena e a ogni scatto parti con un serbatoio più vuoto. Non è sbagliato: stai allenando la **resistenza** agli scatti, utile in calcio o basket. Ma se vuoi diventare più **veloce** devi fermarti due o tre minuti, anche se ti sembra di perdere tempo." },

    { t: "quiz", h: "Per diventare più veloce, Leo fa dieci scatti da 30 metri con 15 secondi di pausa. Che cosa allena davvero?",
      o: ["La velocità massima, perché corre sempre a tutta", "La resistenza, perché non ricarica la fosfocreatina", "La forza, perché le partenze sono dieci", "Nulla, perché 30 metri sono troppo pochi"], ok: 1,
      pq: "Dal terzo o quarto scatto Leo corre **già più piano** del suo massimo. Per migliorare la velocità bisogna correre davvero alla massima velocità, e quindi recuperare.",
      sp: "«A tutta» e «alla massima velocità» non sono la stessa cosa: a fine serie Leo si impegna al massimo, ma il cronometro dice altro. Trenta metri invece vanno benissimo: durano 4-5 secondi, esattamente il tempo della fosfocreatina. Gli basterebbe fare meno scatti e pause più lunghe." },

    { h: "Lo stesso zucchero, due strade", fig: "me-strade", g: 1, cap: "Quanta ATP si ricava da una molecola di glucosio",
      l: [["Glicolisi senza ossigeno:", "sistema anaerobico lattacido. Pochi ATP, ma subito."], ["Dà il meglio", "tra 30 secondi e un minuto e mezzo."], ["Il prezzo:", "aumenta l'acidità, le gambe bruciano."]],
      sp: "Due ATP contro trenta sembra un pessimo affare. Ma quando hai fretta conta la velocità, non la resa: è come pagare di più per una consegna immediata. Nel frattempo nella cellula si accumulano **ioni idrogeno**: il muscolo diventa acido e la contrazione fatica. I 400 metri sono la gara in cui questo si sente di più. Se si parte dal glicogeno gli ATP sono 3 invece di 2; nei libri meno recenti la resa aerobica è 36 o 38." },

    { h: "Il lattato non è un rifiuto", fig: "me-lattato", g: 1, cap: "Il viaggio del lattato",
      l: [["Cuore e fibre lente", "lo usano come carburante."], ["Il fegato", "lo ritrasforma in glucosio (ciclo di Cori)."], ["Muoversi piano", "dopo lo sforzo lo fa smaltire prima che stare fermi."]],
      sp: "Per decenni è stato il colpevole di tutto. Oggi sappiamo che si forma anche quando l'ossigeno c'è e che viaggia da una cellula all'altra come una valuta di scambio. Dopo uno sforzo intenso torna ai livelli di riposo in un'ora circa; con una corsa lenta ci mette molto meno. È il motivo del **defaticamento** dopo una gara, soprattutto se ne hai un'altra poco dopo." },

    { t: "graf", h: "L'esperimento che lo ha assolto", fig: "me-doms", g: 1, src: "J. Schwane e altri, 1983",
      l: [["Ipotesi:", "i dolori del giorno dopo vengono dal lattato."], ["Prova:", "stessi corridori, in piano e in discesa."], ["Risultato:", "il dolore arriva dove il lattato era normale."]],
      sp: "È un modo elegante di fare scienza: se l'ipotesi fosse vera, più lattato vorrebbe dire più dolore. È successo il contrario, quindi l'ipotesi è sbagliata. In discesa i muscoli frenano mentre si allungano (contrazione **eccentrica**) e subiscono piccoli danni: il dolore compare dopo un giorno o due, insieme all'infiammazione che li ripara. Passa in pochi giorni e protegge la volta dopo." },

    { h: "Aerobico: il motore che non finisce", fig: "me-mito", g: 1, cap: "Nel mitocondrio",
      l: [["Brucia", "glucidi e grassi fino in fondo, con l'ossigeno."], ["Parte lento:", "2-3 minuti per andare a regime."], ["Scarti:", "solo anidride carbonica e acqua. E calore."]],
      sp: "Perché ci mette tanto? Deve aspettare che respiro e cuore portino più ossigeno. Per questo i primi minuti di corsa sembrano i peggiori, poi «si rompe il fiato». Le riserve di grasso di una persona magra basterebbero per centinaia di chilometri: il limite non è il carburante, è la velocità con cui riesci a bruciarlo. L'allenamento aumenta proprio questo, con più mitocondri e più capillari." },

    { t: "tab", h: "I tre sistemi a confronto", th: ["", "Alattacido", "Lattacido", "Aerobico"], r: [["Carburante", "fosfocreatina", "glucosio, glicogeno", "glucidi e grassi"], ["Ossigeno", "no", "no", "sì"], ["Parte", "subito", "in pochi secondi", "in 2-3 minuti"], ["Potenza", "massima", "alta", "moderata"], ["Dura", "6-8 secondi", "1-2 minuti", "ore"], ["Recupero", "3-5 minuti", "circa un'ora", "uno o due giorni"], ["Esempio", "salto in alto", "400 metri", "maratona"]],
      sp: "Leggi la tabella in orizzontale: da sinistra a destra la **potenza scende** e la **durata sale**. Non troverai mai un sistema che abbia tutte e due al massimo. Il recupero dell'ultima colonna è lungo perché bisogna ricostruire le scorte di glicogeno: senza carboidrati a tavola ci vogliono anche più di due giorni." },

    { t: "graf", h: "Non un interruttore, ma un mixer", fig: "me-mixer", g: 1, cap: "Da dove viene l'energia in uno sforzo massimo di durata diversa", src: "Dati raccolti da P. Gastin, 2001",
      l: [["Sempre accesi", "tutti e tre: cambia chi alza il volume."], ["In 10 secondi", "l'ossigeno conta pochissimo."], ["Verso i 75 secondi", "le due parti si pareggiano."]],
      sp: "L'errore più comune nelle verifiche è scrivere che i sistemi si accendono uno dopo l'altro. Prova a leggere il grafico in verticale: a ogni durata trovi sia rosso sia azzurro. Per molto tempo si pensava che il pareggio arrivasse dopo due minuti o più; misure migliori lo hanno spostato molto prima. Il sistema aerobico si sveglia in fretta." },

    { t: "graf", h: "Un po' di ossigeno anche nei 100 metri", fig: "me-gare", g: 1, cap: "Energia aerobica e anaerobica in gara, atleti uomini", src: "R. Duffield e altri, 2004 e 2005: misure durante gare in pista",
      l: [["400 metri:", "quasi metà e metà."], ["800 metri:", "più aerobico di quanto si pensi."], ["Conseguenza:", "anche un ottocentista si allena molto sulla resistenza."]],
      sp: "Gli atleti correvano con un piccolo apparecchio che misurava il respiro. Nei 100 metri, con un secondo metodo di calcolo, la quota aerobica scendeva dal 21 al 9 per cento: misurare è difficile, e i ricercatori lo dicono. Ma non era zero in nessun caso. Nelle donne, a parità di distanza, la gara dura un po' di più e la parte aerobica è un po' più grande." },

    { t: "graf", h: "Grassi o zuccheri? Decide il ritmo", fig: "me-grassi", g: 1, cap: "Andamento medio in ciclisti allenati (schema)", src: "Dai dati di J. Achten e altri, 2002 e 2003",
      l: [["Ritmo tranquillo:", "tanti grassi."], ["Ritmo gara:", "quasi solo glucidi, che danno più energia per ogni litro di ossigeno."], ["Il massimo", "è vicino al 74% della frequenza cardiaca massima."]],
      sp: "Attenzione alla famosa «zona brucia-grassi» dei tapis roulant. È vero che a quel ritmo la **quota** di grassi è alta, ma non è una magia per dimagrire: conta quanta energia spendi in tutto, in una giornata e in una settimana. Imparare a usare bene i grassi serve soprattutto a chi fa gare lunghe, perché risparmia il glicogeno." },

    { t: "graf", h: "Con il serbatoio pieno si resiste tre volte tanto", fig: "me-diete", g: 1, cap: "Stesse persone, stessa bici, stesso ritmo: cambia solo ciò che avevano mangiato nei tre giorni prima", src: "J. Bergström e altri, 1967: 9 uomini",
      l: [["Glicogeno:", "zucchero messo da parte in muscoli e fegato."], ["Le scorte cambiano", "di cinque volte, in base ai carboidrati."], ["Vale", "per sforzi sopra l'ora e mezza, non per un allenamento breve."]],
      sp: "È uno degli studi più famosi della fisiologia dello sport: i ricercatori prelevavano un pezzetto di muscolo con un ago per misurarne il glicogeno. Da lì nasce l'abitudine dei maratoneti di mangiare più pasta, riso e pane nei giorni prima della gara. In quegli sforzi calava anche lo zucchero nel sangue, e secondo alcuni studiosi conta quanto il glicogeno del muscolo." },

    { t: "conto", h: "Il «muro» della maratona", f: "Energia spesa ≈ 1 kcal × peso (kg) × distanza (km)", p: "Un corridore di 70 kg, che a ritmo gara prende dai glucidi circa il 90% dell'energia.", r: [["Glicogeno in muscoli e fegato: 500 g × 4 kcal", "2000 kcal"], ["Glucidi usati ogni chilometro: 70 × 0,9", "63 kcal"], ["Le scorte finiscono dopo: 2000 / 63", "circa 32 km"]], e: "Mancano dieci chilometri. Restano i grassi, che però danno energia più lentamente: il ritmo crolla.",
      sp: "Tre rimedi, e si vedono dal calcolo. Partire con le scorte piene (più kcal in partenza). Non esagerare all'inizio (meno glucidi ogni chilometro). Prendere 60 grammi di carboidrati all'ora durante la gara: sono 240 kcal, e a 11 km/h spostano il muro oltre il traguardo. Ora capisci a che cosa servono i ristori lungo il percorso." },

    { t: "graf", h: "Perché ansimi anche da fermo", fig: "me-epoc", g: 1, cap: "Il consumo di ossigeno prima, durante e dopo una corsa (schema)",
      l: [["All'inizio:", "l'aerobico è in ritardo, pagano gli altri due."], ["Alla fine:", "l'ossigeno in più ricarica le scorte."], ["Si chiama", "debito di ossigeno, o EPOC."]],
      sp: "Quell'ossigeno serve a ricostruire la fosfocreatina, a riutilizzare il lattato e a riportare a posto temperatura, battito e respiro. Più lo sforzo è stato intenso, più è grande. Certe pubblicità promettono che «continui a bruciare per ore»: è vero, ma poco. Una revisione degli studi stima dal 6 al 15 per cento dell'ossigeno usato nell'allenamento." },

    { t: "tab", h: "Ogni sistema si allena a modo suo", th: ["Sistema", "Quanto dura la prova", "Pausa", "Esempio"], r: [["Alattacido", "4-8 secondi, a tutta", "2-3 minuti", "6 scatti da 30 metri"], ["Lattacido", "30 secondi - 2 minuti, molto intensa", "3-8 minuti", "4 volte 300 metri"], ["Aerobico, continuo", "20-60 minuti, riesci a parlare", "nessuna", "corsa lenta, bici"], ["Aerobico, a intervalli", "3-4 minuti, parli a fatica", "2-3 minuti", "4 volte 4 minuti"]],
      sp: "La regola è semplice: scegli prima il sistema, poi la pausa. Il lavoro lattacido è il più faticoso e quello da cui ci si riprende più lentamente: alla vostra età se ne fa poco, e si costruiscono prima velocità, tecnica e base aerobica. Negli sport di squadra servono tutti, ma in proporzioni diverse: per questo un pallavolista e un calciatore non si allenano allo stesso modo." },

    { t: "caso", h: "Due gare in un'ora", p: "Campionati studenteschi. Giulia corre i 400 metri alle 10. Alle 11 tocca alla staffetta. Taglia il traguardo con le gambe che bruciano e vuole solo sdraiarsi sull'erba.",
      l: ["Che cosa sta succedendo nei suoi muscoli?", "Che cosa le consigli di fare in quell'ora?", "Sarà pronta per le 11?"],
      a: "Ha usato quasi tutta la fosfocreatina e molto glicogeno, e i muscoli sono acidi. Meglio **10-15 minuti di corsetta lenta e cammino**: il lattato si smaltisce più in fretta che da ferma. Poi acqua, un piccolo spuntino di carboidrati, una felpa per restare calda e un breve riscaldamento prima della staffetta. Alle 11 fosfocreatina e lattato saranno tornati quasi normali: può correre bene.",
      sp: "Uno studio ha misurato proprio questo: dopo corse intense il lattato scendeva più in fretta con un recupero attivo, e l'effetto migliore si aveva a un ritmo discreto, non a passo di lumaca. Se invece la gara successiva fosse il giorno dopo, la differenza sarebbe quasi nulla: lì contano sonno, acqua e carboidrati." },

    { t: "miti", h: "Vero o falso", v: [["I tre sistemi si accendono uno dopo l'altro", false, "Lavorano sempre insieme. Cambia la percentuale, in base a durata e intensità."], ["L'acido lattico resta nei muscoli per due o tre giorni", false, "In un'ora circa è tornato ai valori di riposo. I dolori dei giorni dopo vengono da piccoli danni alle fibre."], ["Anche chi fa solo scatti ha bisogno di resistenza", true, "È il sistema aerobico a ricaricare la fosfocreatina nelle pause."], ["Per dimagrire bisogna correre piano, nella zona brucia-grassi", false, "A ritmo lento è più alta la percentuale di grassi, non per forza la quantità. Conta l'energia totale."], ["In una maratona si usano anche i grassi", true, "Sempre, e tanto più quanto il ritmo è tranquillo. Ma da soli non bastano a tenere il ritmo gara."]],
      sp: "Prima di toccare la risposta prova a dire **perché**. In questo argomento le frasi false suonano tutte familiari: le hai sentite in palestra, in TV, forse da un allenatore. È normale: molte erano scritte nei manuali di trent'anni fa e sono state corrette da esperimenti come quelli che hai visto." },

    { t: "chiudi", h: "Allora, perché non si può correre una maratona da sprinter?", fig: "me-serbatoi", cap: "Più è largo il getto, prima si svuota",
      p: ["Correre a 38 km/h richiede tantissima energia **al secondo**. Solo la fosfocreatina riesce a darla, e finisce in 6-8 secondi.", "Per durare ore devi usare il sistema aerobico, che ha una riserva enorme ma la consegna piano.", "Potenza e durata sono in conflitto. Rileggi la tua ipotesi: che cosa aggiungeresti?"],
      sp: "L'allenamento non cancella questo conflitto, ma sposta i confini. Un maratoneta allarga la cannuccia del sistema aerobico fino a tenere 21 km/h per due ore; uno sprinter ingrandisce il suo barattolo e impara a svuotarlo più in fretta. Nessuno dei due riesce a fare il lavoro dell'altro." },

    { t: "fine", h: "Sei cose da ricordare", l: ["Il muscolo usa solo ATP, ma ne ha per 2-3 secondi: va ricaricato di continuo.", "Alattacido: fosfocreatina, potenza massima, 6-8 secondi, si ricarica in 3-5 minuti.", "Lattacido: glucosio senza ossigeno, 1-2 minuti, il muscolo diventa acido.", "Aerobico: glucidi e grassi con l'ossigeno, potenza minore, dura ore.", "Lavorano sempre insieme. In uno sforzo massimo si pareggiano verso i 75 secondi.", "Il lattato è un carburante, non la causa dei dolori del giorno dopo."],
      sp: "Per ripassare prendi tre sport che conosci e, per ognuno, scrivi quale sistema prevale, perché e quanto dovrebbe durare la pausa in allenamento. Se sai rispondere per pallavolo, 400 metri e maratona, sai tutto quello che serve. Poi spiega a voce l'immagine dei tre serbatoi." },

    { t: "fonti", h: "Fonti", l: ["W. McArdle, F. Katch, V. Katch, Fisiologia applicata allo sport, Casa Editrice Ambrosiana.", "J. Berg, J. Tymoczko, L. Stryer, Biochimica, Zanichelli: quantità di ATP usata in un giorno.", "R. C. Harris e altri, 1976, ricarica della fosfocreatina. doi 10.1007/BF00585149", "P. Balsom e altri, 1992, scatti ripetuti e pause. doi 10.1055/s-2007-1021311", "G. Brooks, 2018, il lattato come carburante. doi 10.1016/j.cmet.2018.03.008", "J. Schwane e altri, 1983, lattato e dolori muscolari. doi 10.1080/00913847.1983.11708485", "P. Menzies e altri, 2010, recupero attivo e lattato. doi 10.1080/02640414.2010.481721", "P. Gastin, 2001, contributo dei tre sistemi. doi 10.2165/00007256-200131100-00003", "R. Duffield e altri, 2004, 100 e 200 metri. doi 10.1016/s1440-2440(04)80025-2", "R. Duffield e altri, 2005, 400 e 800 metri. doi 10.1080/02640410410001730043", "R. Duffield e altri, 2005, 1500 e 3000 metri. doi 10.1080/02640410400021963", "J. Achten e altri, 2002, uso dei grassi e intensità. doi 10.1097/00005768-200201000-00015", "J. Bergström e altri, 1967, dieta, glicogeno e prestazione. doi 10.1111/j.1748-1716.1967.tb03720.x", "J. LaForgia e altri, 2006, consumo di ossigeno dopo lo sforzo. doi 10.1080/02640410600552064"] }
  ]
};
