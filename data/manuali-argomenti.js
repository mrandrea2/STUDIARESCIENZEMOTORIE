(function () {
/* =========================================================
   INTEGRAZIONI dai manuali del prof. Andrea Bertelli (dicembre 2026):
   «Metodologia dell'allenamento» (seconda e terza) e
   «L'apparato digerente e lo sport» (terza). Giochi, schemi e laboratorio che si AGGIUNGONO
   a «Teoria dell'allenamento» e «L'apparato digerente».
   ========================================================= */

/* ---------------- METODOLOGIA DELL'ALLENAMENTO ---------------- */
const NEW_G_MET = {
  quiz: [
    ["Nel linguaggio della metodologia, che cos'è la «dose»?", ["Il cambiamento che si vuole ottenere con il programma", "La quantità di lavoro: durata, ripetizioni, intensità, recuperi", "L'esercizio scelto: corsa, salti, squat, una situazione di gioco", "Il modo di organizzare il lavoro: continuo, a circuito, a intervalli"], 1, "Obiettivo = cambiamento, mezzo = esercizio, metodo = organizzazione, dose = quantità."],
    ["Dopo tre rampe di scale salgono frequenza cardiaca e ventilazione. È…", ["Un adattamento", "Una risposta acuta", "Una supercompensazione", "Un sovrallenamento"], 1, "L'adattamento è il cambiamento stabile che si osserva dopo settimane."],
    ["Nel modello fitness-fatica la prestazione è…", ["Base + effetto favorevole − fatica", "Base + fatica − effetto favorevole", "Effetto favorevole × fatica", "Base − effetto favorevole"], 0, "La fatica sale e scende più in fretta dell'effetto favorevole."],
    ["60 minuti di allenamento con RPE 5 valgono…", ["65 UA", "120 UA", "300 UA", "600 UA"], 2, "Session-RPE: RPE × minuti = 5 × 60 = 300 unità arbitrarie."],
    ["Settimana da 1240 UA, media delle quattro precedenti 1000 UA. Il rapporto acuto:cronico è…", ["0,81", "1,24", "2,24", "240"], 1, "1240 ÷ 1000 = 1,24. Ma il rapporto non prevede chi si farà male."],
    ["Con una 1RM di 80 kg, 60 kg corrispondono al…", ["60%", "70%", "75%", "80%"], 2, "60 ÷ 80 = 0,75."],
    ["Che cosa indica la RIR?", ["Il recupero in minuti tra una serie e la successiva", "La percentuale del massimale usata nella serie", "Le ripetizioni totali svolte in una seduta", "Le ripetizioni ancora possibili a fine serie, stimate"], 3, "È una stima, non una garanzia."],
    ["Secondo il principio di Fick, il consumo di ossigeno è…", ["Frequenza cardiaca × pressione arteriosa media", "Ventilazione × quantità di O₂ nell'aria", "Gittata cardiaca × differenza artero-venosa di O₂", "Gittata sistolica × volume corrente"], 2, "V̇O₂ = Q × (CaO₂ − CvO₂), con Q = FC × gittata sistolica."],
    ["Due atleti con lo stesso VO₂max corrono a 12 km/h consumando 40 e 45 mL/kg/min. Chi è più economico?", ["Quello che consuma 45", "Quello che consuma 40", "Sono uguali", "Non si può dire nulla"], 1, "Usa una frazione minore del suo massimo: con un VO₂max di 60 sono il 67% contro il 75%."],
    ["Che cosa misura l'impulso?", ["Il punto più alto della curva di forza", "L'area sotto la curva forza-tempo", "La pendenza iniziale della curva", "La durata della fase di volo"], 1, "A parità di picco, una spinta più lunga dà più impulso."],
    ["Nel tapering di solito…", ["Si riduce il volume e si mantiene l'intensità", "Si riduce l'intensità e si aumenta il volume", "Si aumentano insieme volume e intensità", "Si interrompe l'allenamento per due settimane"], 0, "Circa due settimane, volume ridotto del 41–60%, intensità e frequenza invariate."],
    ["Con un tempo di volo di 0,50 s l'altezza del salto è circa…", ["12,3 cm", "50,0 cm", "61,3 cm", "30,7 cm"], 3, "h = g × t² / 8 = 9,81 × 0,25 / 8 ≈ 0,307 m."],
    ["Una misura è «affidabile» quando…", ["Misura proprio ciò che dichiara", "Coglie anche le piccole variazioni", "A parità di condizioni si ripete", "Non dipende da chi la esegue"], 2, "Validità = pertinenza; sensibilità = cogliere cambiamenti importanti."],
    ["Nel modello STEP la «T» sta per…", ["Tempo (time)", "Compito (task)", "Terreno (turf)", "Tecnica (technique)"], 1, "Spazio, compito (task), attrezzatura (equipment), persone."]
  ],
  vf: [
    ["Lo stesso mezzo, la corsa, può servire a obiettivi diversi.", true, "Con pause brevi si accumula lavoro, con pause ampie si protegge la qualità."],
    ["Il lattato è solo un rifiuto da smaltire.", false, "Rigenera NAD⁺ e può essere ossidato come combustibile."],
    ["Il rapporto acuto:cronico indica con certezza chi si farà male.", false, "Non esiste una fascia di sicurezza universale."],
    ["Arrivare sempre al cedimento dà più ipertrofia.", false, "Non ha mostrato un vantaggio coerente: conta il volume settimanale."],
    ["Il test della conversazione misura il lattato.", false, "È un orientamento utile, non una misura."],
    ["Una prestazione con aiuti dimostra che il gesto è stato appreso.", false, "Serve un test di ritenzione senza aiuti, giorni dopo."],
    ["Un buon programma di forza per giovani blocca la crescita.", false, "Se adeguato e supervisionato, non la blocca."],
    ["Dopo un urto alla testa con sintomi non si rientra nella stessa giornata.", true, "Si esce subito e si chiede una valutazione sanitaria."]
  ],
  flash: [
    ["Modello di prestazione", "Descrizione selettiva di ciò che serve per riuscire: azioni decisive, frequenza, condizioni, esito."],
    ["Carico esterno", "Il lavoro svolto: chilometri, ripetizioni, kg, salti."],
    ["Carico interno", "La risposta dell'organismo: frequenza cardiaca, lattato, sforzo percepito."],
    ["Session-RPE", "RPE della seduta (0–10) × minuti = unità arbitrarie (UA)."],
    ["1RM", "Carico massimo sollevabile una volta con tecnica corretta."],
    ["Potenza critica", "P(t) = CP + W′/t: confine tra due domini di intensità."],
    ["Tapering", "Riduzione del volume prima della gara, mantenendo l'intensità."],
    ["MDC₉₅", "Minimo cambiamento rilevabile: 1,96 × √2 × errore standard di misura."],
    ["Mesociclo", "Più settimane con una priorità comune."],
    ["Obiettivo di processo", "Un obiettivo che dipende solo da te, per esempio scegliere il bersaglio prima della battuta."]
  ],
  abbina: [
    ["Obiettivo", "Cambiamento desiderato"], ["Mezzo", "Esercizio scelto"], ["Metodo", "Organizzazione dell'esercizio"], ["Dose", "Quantità di lavoro"],
    ["Fick", "Consumo di ossigeno"], ["Session-RPE", "Sforzo × minuti"], ["Tempo di volo", "Altezza del salto"], ["STEP", "Adattare un'attività"]
  ],
  completa: [
    "Obiettivo, mezzo, metodo e {dose} sono quattro cose diverse.",
    "60 minuti a RPE 5 danno 300 {UA}.",
    "Il carico {interno} è la risposta dell'organismo al lavoro.",
    "Nel tapering si riduce il {volume} e si mantiene l'intensità.",
    "Una misura che si ripete a parità di condizioni è {affidabile}.",
    "L'impulso è l'area sotto la curva forza-{tempo}."
  ],
  ordina: [
    ["Dalla stagione al blocco", ["Macrociclo", "Mesociclo", "Microciclo", "Unità di allenamento", "Blocco di seduta"]],
    ["Protocollo di una misura", ["Definire l'esito", "Provare la procedura", "Fissare le condizioni", "Dichiarare le regole di sintesi", "Conservare i dati originali"]]
  ],
  gruppi: ["Carico esterno o carico interno?", [
    ["Carico esterno", ["Chilometri percorsi", "Numero di salti", "Kg sollevati"]],
    ["Carico interno", ["Frequenza cardiaca", "Lattato", "Sforzo percepito"]]
  ]]
};

const NEW_S_MET = [
  { tipo: "flow", titolo: "Dal problema alla decisione", voci: [
    ["Osservare", "Che cosa limita la prestazione nell'azione decisiva?"],
    ["Ipotizzare", "Legge tardi? Frena tardi? Manca forza? Ogni ipotesi porta a un allenamento diverso."],
    ["Scegliere", "Obiettivo, mezzo, metodo e dose."],
    ["Misurare", "Con condizioni stabili e tenendo conto dell'errore."],
    ["Decidere", "Con criteri fissati prima: confermare, modificare o abbandonare."]
  ] },
  { tipo: "compare", titolo: "Carico, forza e resistenza", colonne: [
    { nome: "Quantificare", sotto: "carico", voci: ["Esterno: lavoro svolto", "Interno: risposta", "Session-RPE = RPE × minuti", "Rapporto acuto:cronico non predice gli infortuni"] },
    { nome: "Forza", sotto: "obiettivi diversi", voci: ["Forza massima: carichi ≥ 80% 1RM", "Potenza: carichi moderati e rapidi", "Ipertrofia: volume settimanale", "RIR: ripetizioni in riserva"] },
    { nome: "Resistenza", sotto: "tre fattori", voci: ["VO₂max", "Frazione sostenibile", "Economia", "Potenza critica: CP + W′/t"] }
  ] },
  { tipo: "hub", titolo: "Una buona misura", centro: "Misurare", voci: [
    ["Validità", "Serve davvero a quello scopo?"],
    ["Affidabilità", "Si ripete a parità di condizioni?"],
    ["Sensibilità", "Coglie i cambiamenti che contano?"],
    ["Errore di misura", "MDC₉₅ = 1,96 × √2 × SEM"],
    ["Familiarizzazione", "Prima della misura iniziale"]
  ] },
  { tipo: "cycle", titolo: "Programmare la stagione", voci: [
    ["Macrociclo", "La stagione e i suoi obiettivi."],
    ["Mesociclo", "Settimane con una priorità comune."],
    ["Microciclo", "La settimana con la gara."],
    ["Seduta e verifica", "Si controlla e si regola il programma, senza tradire il piano."]
  ] }
];

const NEW_L_MET = [
  { t: "tool", tool: "srpe" },
  { t: "tool", tool: "volo" },
  { t: "tool", tool: "cooper" },
  { t: "esperienza", titolo: "Il mio diario del carico", dove: "a casa e in palestra", tempo: "2 settimane", obiettivo: "Quantificare il carico interno con la session-RPE e confrontarlo con il carico esterno.", materiale: ["Quaderno o foglio di calcolo"], passi: ["Dopo ogni allenamento (scuola e società) aspetta circa mezz'ora e dai un voto da 0 a 10 a tutta la seduta.", "Moltiplica il voto per i minuti: sono le UA della seduta.", "Annota accanto il carico esterno: chilometri, salti, ripetizioni.", "A fine settimana somma le UA e confronta le due settimane."], osserva: ["In quale giorno il carico interno era massimo? Coincide con il carico esterno più alto?", "Che cosa è cambiato nel sonno o nella scuola nelle giornate più dure?"] },
  { t: "esperienza", titolo: "Quattro centimetri sono tanti?", dove: "in palestra", tempo: "2 lezioni", obiettivo: "Stimare l'errore di misura di un test di salto.", materiale: ["App per il tempo di volo o tappeto a contatto", "Foglio dati"], passi: ["Prima lezione: familiarizzazione con il salto con contromovimento, mani sui fianchi.", "Seconda lezione: tre salti per ciascuno, stesse scarpe e stesso riscaldamento.", "Annota tutti i tentativi, anche i nulli, e decidi prima se usare il migliore o la media.", "Calcola quanto variano i salti della stessa persona."], osserva: ["Quanto oscillano i salti di una persona senza allenamento in mezzo?", "Una differenza di 4 cm tra due test sarebbe sopra o sotto questa oscillazione?"], sicurezza: "Atterra a piedi pari, ginocchia in linea con le punte. Niente salti da rialzi." },
  { t: "esperienza", titolo: "Adattiamo un gioco con il modello STEP", dove: "in palestra", tempo: "1 lezione", obiettivo: "Modificare spazio, compito, attrezzatura e persone perché tutti abbiano occasioni reali di decidere.", materiale: ["Rete bassa o elastico", "Palloni di peso diverso", "Coni"], passi: ["Giocate 5 minuti a un gioco di rinvio con le regole normali e contate quante volte ciascuno tocca la palla.", "Cambiate una sola variabile STEP alla volta.", "Rigiocate e ricontate.", "Chiedete ai compagni che hanno toccato meno palla quale modifica li ha aiutati."], osserva: ["Quale variabile ha distribuito meglio le occasioni?", "La modifica ha cambiato anche la difficoltà per i più bravi?"] }
];

/* ---------------- L'APPARATO DIGERENTE E LO SPORT ---------------- */
const NEW_G_DIG = {
  quiz: [
    ["Quale struttura ha al suo interno un capillare linfatico?", ["Microvillo", "Villo", "Mucina", "Giunzione stretta"], 1, "Il villo contiene capillari e un vaso linfatico centrale; il microvillo è parte di una sola cellula."],
    ["Dopo l'arrivo di chimo acido, quale segnale stimola il bicarbonato pancreatico?", ["Gastrina", "Insulina", "Secretina", "Glucagone"], 2, "La secretina viene liberata dal duodeno quando arriva chimo acido."],
    ["Quale processo consuma ATP direttamente?", ["Diffusione tramite GLUT5", "Diffusione tramite GLUT2", "Osmosi", "Pompa Na⁺/K⁺"], 3, "La pompa espelle 3 Na⁺ e introduce 2 K⁺ usando ATP."],
    ["Che cosa distingue un chilomicrone da una micella?", ["Il chilomicrone si forma nel lume intestinale", "La micella entra nella linfa e il chilomicrone no", "Il chilomicrone si forma nell'enterocita", "Il chilomicrone trasporta solo zuccheri"], 2, "Le micelle portano i lipidi ai microvilli; nell'enterocita si assemblano i chilomicroni."],
    ["Quale evento aumenta la captazione di glucosio nel muscolo durante lo sforzo?", ["Aumento della secrezione di bile", "Traslocazione di GLUT4", "Apertura di SGLT1", "Rilascio di secretina"], 1, "La contrazione sposta GLUT4 verso la membrana della fibra."],
    ["La bile è…", ["Una secrezione che disperde i grassi in goccioline", "Un enzima che spezza i legami dei grassi", "Un ormone che stimola il pancreas", "Un succo acido che uccide i batteri"], 0, "I sali biliari aumentano la superficie su cui lavora la lipasi."],
    ["Se il pH scende da 5 a 2, gli ioni H⁺…", ["Aumentano di 3 volte", "Aumentano di 30 volte", "Diminuiscono di 1000 volte", "Aumentano di 1000 volte"], 3, "Tre unità di pH = 10³."],
    ["Il fruttosio entra nell'enterocita soprattutto tramite…", ["SGLT1", "GLUT5", "GLUT4", "PEPT1"], 1, "Glucosio e galattosio usano SGLT1 con il sodio."],
    ["Il glicogeno muscolare…", ["Viene ceduto al sangue per sostenere la glicemia", "Passa da un muscolo all'altro secondo il bisogno", "Serve soprattutto alla fibra che lo ha accumulato", "Torna al fegato alla fine dello sforzo"], 2, "Il muscolo non può liberare direttamente glucosio nel sangue."],
    ["500 mL di bevanda al 6% contengono…", ["6 g", "30 g", "60 g", "300 g"], 1, "6 g ogni 100 mL × 5 = 30 g di carboidrati."],
    ["Un'atleta perde 0,6 kg, beve 0,55 L e produce 0,10 L di urina in 90 minuti. Il sudore è circa…", ["0,45 L", "0,70 L/h", "1,25 L/h", "0,25 L"], 1, "0,60 + 0,55 − 0,10 = 1,05 L in 1,5 h = 0,70 L/h."],
    ["L'aumento di I-FABP dopo una gara indica…", ["La presenza certa di nausea e vomito", "Stress degli enterociti, anche senza sintomi", "Un'infezione batterica dell'intestino", "Un assorbimento più rapido dei nutrienti"], 1, "Un marcatore non misura un sintomo."],
    ["Bere troppa acqua rispetto alle perdite può causare…", ["Iperglicemia", "Iponatriemia", "Acidosi", "Ipertensione"], 1, "Il sodio del sangue si diluisce."],
    ["I sali biliari vengono recuperati soprattutto…", ["Nell'ileo terminale", "Nel duodeno", "Nello stomaco", "Nel colon sinistro"], 0, "Nell'ileo terminale si recuperano sali biliari e vitamina B12."]
  ],
  vf: [
    ["Il boccone passa dentro il fegato.", false, "Il fegato invia bile; i nutrienti assorbiti lo raggiungono con il sangue portale."],
    ["I grassi assorbiti passano soprattutto per la linfa.", true, "Chilomicroni → vasi chiliferi → dotto toracico."],
    ["Il tripsinogeno è già attivo nel pancreas.", false, "È uno zimogeno: diventa tripsina nel duodeno."],
    ["Il glucosio bevuto stimola più insulina dello stesso glucosio in vena.", true, "È l'effetto incretinico (GIP e GLP-1)."],
    ["Una percentuale più alta di grassi significa sempre più grassi bruciati al minuto.", false, "6 kcal × 60% = 3,6; 10 kcal × 45% = 4,5."],
    ["Durante lo sforzo intenso il flusso intestinale può diminuire.", true, "Aumenta la resistenza del distretto splancnico."],
    ["Le quantità di carboidrati studiate negli adulti valgono anche per i ragazzi.", false, "Non vanno trasferite automaticamente agli adolescenti."],
    ["Il butirrato prodotto dal microbiota nutre le cellule del colon.", true, "È uno degli acidi grassi a catena corta."]
  ],
  flash: [
    ["Chimo", "Miscela semiliquida di cibo e succo gastrico."],
    ["Peristalsi", "Contrazione dietro il bolo e rilassamento davanti: il contenuto avanza."],
    ["Segmentazione", "Contrazioni alternate di tratti vicini: il contenuto si rimescola."],
    ["Zimogeno", "Precursore inattivo di un enzima, come il tripsinogeno."],
    ["Secretina", "Ormone del duodeno: stimola il bicarbonato pancreatico."],
    ["Colecistochinina", "Ormone del tenue: enzimi pancreatici e contrazione della colecisti."],
    ["Chilomicrone", "Particella di lipidi assemblata nell'enterocita e inviata alla linfa."],
    ["SGLT1", "Trasportatore che porta glucosio nell'enterocita insieme al sodio."],
    ["Circolo splancnico", "La circolazione degli organi addominali."],
    ["Disponibilità energetica", "Energia alimentare che resta dopo il costo dell'esercizio."]
  ],
  abbina: [
    ["Cellule parietali", "Acido cloridrico"], ["Cellule principali", "Pepsinogeno"], ["Fegato", "Bile"], ["Pancreas esocrino", "Enzimi e bicarbonato"],
    ["SGLT1", "Glucosio con sodio"], ["GLUT5", "Fruttosio"], ["GLUT4", "Entrata nel muscolo"], ["Epcidina", "Freno al ferro"]
  ],
  completa: [
    "La miscela di cibo e succo gastrico si chiama {chimo}.",
    "Il tripsinogeno diventa {tripsina} nel duodeno.",
    "I grassi assorbiti viaggiano nei {chilomicroni}.",
    "SGLT1 porta il glucosio insieme al {sodio}.",
    "Troppa acqua può causare {iponatriemia}.",
    "Durante la contrazione {GLUT4} sale sulla membrana della fibra."
  ],
  ordina: [
    ["Dalla borraccia al muscolo", ["Ingestione", "Svuotamento gastrico", "Assorbimento nel tenue", "Trasporto nel sangue", "Ossidazione nel muscolo"]],
    ["Il percorso di un grasso", ["Goccia lipidica", "Micella mista", "Enterocita", "Chilomicrone", "Vaso chilifero"]]
  ],
  gruppi: ["Va nel sangue portale o nella linfa?", [
    ["Sangue portale", ["Glucosio", "Amminoacidi", "Fruttosio"]],
    ["Linfa", ["Chilomicroni", "Trigliceridi a catena lunga", "Vitamine liposolubili"]]
  ]]
};

const NEW_S_DIG = [
  { tipo: "flow", titolo: "Il viaggio del pasto", voci: [
    ["Bocca ed esofago", "Masticazione, amilasi salivare, deglutizione, peristalsi."],
    ["Stomaco", "Accoglie, tritura e dosa; acido cloridrico e pepsina. Nasce il chimo."],
    ["Duodeno", "Bile (disperde i grassi) e succo pancreatico (enzimi e bicarbonato)."],
    ["Tenue", "Villi e microvilli: fine della digestione e assorbimento."],
    ["Colon", "Recupero di acqua, microbiota, formazione delle feci."]
  ] },
  { tipo: "compare", titolo: "Tre nutrienti, tre strade", colonne: [
    { nome: "Carboidrati", sotto: "monosaccaridi", voci: ["Amilasi salivare e pancreatica", "Enzimi dell'orletto", "SGLT1, GLUT5 → GLUT2", "Sangue portale → fegato"] },
    { nome: "Proteine", sotto: "amminoacidi", voci: ["Pepsina nello stomaco", "Tripsina e chimotripsina", "Esopeptidasi e PEPT1", "Sangue portale → fegato"] },
    { nome: "Grassi", sotto: "acidi grassi", voci: ["Sali biliari disperdono", "Lipasi pancreatica", "Micelle → chilomicroni", "Linfa → dotto toracico"] }
  ] },
  { tipo: "hub", titolo: "Digestione e sforzo", centro: "In gara", voci: [
    ["Flusso splancnico", "Può calare: flusso = ΔP ÷ resistenza"],
    ["Svuotamento gastrico", "Può rallentare nei primi minuti di gioco"],
    ["Barriera", "I-FABP sale anche senza sintomi"],
    ["Rifornimento", "Ingerire ≠ assorbire ≠ ossidare"],
    ["Idratazione", "Sudore = massa persa + bevuto − urina"]
  ] },
  { tipo: "cycle", titolo: "Il glucosio dal lume al muscolo", voci: [
    ["Lume", "SGLT1 (con 2 Na⁺) e GLUT5 lo fanno entrare."],
    ["Enterocita", "GLUT2 lo fa uscire; la pompa Na⁺/K⁺ mantiene il gradiente."],
    ["Fegato", "Ne trattiene una parte come glicogeno."],
    ["Muscolo", "GLUT4 sale in membrana con la contrazione: glicolisi e ATP."]
  ] }
];

const NEW_L_DIG = [
  { t: "tool", tool: "borraccia" },
  { t: "tool", tool: "sudore" },
  { t: "esperienza", titolo: "Quattro casi da risolvere", dove: "in classe, a gruppi", tempo: "1 lezione", obiettivo: "Applicare anatomia e fisiologia a situazioni sportive reali.", materiale: ["Il manuale", "Foglio per le risposte"], passi: ["Caso A: una pallavolista pranza in fretta alle 14 e alle 14:45 inizia il riscaldamento: pienezza e rigurgito. La domenica, con partita alle 17, nessun disturbo.", "Caso B: un tennista beve 500 mL d'acqua e 500 mL di bevanda al 6% in due ore e dice di aver preso 60 g di carboidrati.", "Caso C: una mezzofondista salta la merenda per paura dei crampi ed è stanca da settimane.", "Caso D: dopo una gara lunga un corridore nota sangue nelle feci e chiede se può ripartire."], osserva: ["Per ogni caso: quale meccanismo è coinvolto?", "Quali informazioni mancano prima di decidere? A chi rivolgersi?", "Nel caso D quale segnale cambia la priorità?"] },
  { t: "esperienza", titolo: "Correggi il titolo", dove: "in classe", tempo: "30 minuti", obiettivo: "Imparare a leggere i numeri degli studi.", passi: ["Leggi il titolo: «Lo sport blocca la digestione e gli zuccheri aumentano del 21% la velocità dei ragazzi».", "Per ogni affermazione cerca nella lezione il campione, la variabile misurata e il risultato.", "Riscrivi il titolo in modo che dica solo ciò che i dati sostengono."], osserva: ["Il 21% riguardava la velocità o la durata della fase finale?", "Quante persone c'erano nello studio sul calcetto?"] }
];

  const merge = (id, g, sc, lab) => {
    const G0 = GAMES[id] = GAMES[id] || {};
    ["quiz", "vf", "flash", "abbina", "completa", "ordina"].forEach(k => { if (g[k]) G0[k] = (G0[k] || []).concat(g[k]); });
    if (!G0.gruppi && g.gruppi) G0.gruppi = g.gruppi;
    SCHEMI[id] = (SCHEMI[id] || []).concat(sc);
    LAB[id] = (LAB[id] || []).concat(lab);
  };
  merge("teoria-dellallenamento", NEW_G_MET, NEW_S_MET, NEW_L_MET.filter(x => x.tool !== "cooper"));
  merge("apparato-digerente", NEW_G_DIG, NEW_S_DIG, NEW_L_DIG);
})();
