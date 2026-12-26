/* Adattamenti fisiologici all'allenamento. Fonti: materiali del prof. Bertelli e opere citate nell'ultima slide. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["adattamenti-fisiologici-allallenamento"] = {
  v: 2,
  titolo: "Come ti cambia l'allenamento",
  sottotitolo: "Dal segnale dentro la cellula a un cuore più grande, muscoli più forti e una vita più lunga",
  slides: [
    { t: "cover", fig: "af-cover", alt: "Due figure identiche: una corre, l'altra solleva un bilanciere" },

    { t: "apri", h: "Due gemelle identiche: una corre, l'altra solleva pesi. Dopo un anno, che cosa hanno di diverso?", p: ["Stesso DNA, stessa casa, stessa cucina.", "Una prepara la maratona, l'altra la panca e lo squat."],
      sp: "Prova a fare una lista prima di andare avanti: che cosa cambia nel cuore, nel sangue, nei muscoli, nelle ossa? Alla fine la confronteremo. È una domanda da esame perfetta, perché tocca cuore, respiro, muscoli, energia, ormoni e genetica: chi la sa svolgere bene può collegare quasi tutto il programma di cinque anni." },

    { t: "prova", min: 8, h: "Il tuo cuore si è già adattato?", l: ["Da seduto, conta i battiti a riposo per un minuto.", "Trenta piegamenti sulle gambe in 45 secondi, a ritmo.", "Conta di nuovo subito dopo, e poi dopo un minuto di recupero."],
      os: ["Chi si allena da anni parte più basso e recupera più in fretta.", "Il battito subito dopo dice poco: dipende da quanto hai spinto.", "Le differenze in classe sono grandi, e non dipendono solo dallo sport."],
      sp: "È il principio del test di Ruffier. Un battito a riposo basso è l'adattamento più facile da vedere: se il cuore a ogni colpo manda più sangue, gli bastano meno colpi. Ma attenzione a non farne una classifica: contano anche genetica, emozione, caffè, ora del giorno. Il confronto utile è con **te stesso** tra tre mesi, alla stessa ora." },

    { t: "conf", h: "Aggiustarsi non è adattarsi", c: [{ h: "Risposta acuta", l: ["Durante la seduta e per poche ore", "Battito, respiro, temperatura salgono", "Finisce quando recuperi"] }, { h: "Adattamento cronico", l: ["Dopo settimane e mesi", "Cambiano strutture e funzioni", "Resta finché lo mantieni"] }],
      sp: "Il battito a 180 in salita è una risposta; il battito a riposo che scende da 70 a 58 in sei mesi è un adattamento. Il ponte tra i due è la **ripetizione**: ogni seduta lascia una traccia piccolissima, che da sola svanirebbe. L'avete chiamata supercompensazione parlando di teoria dell'allenamento. Oggi guardiamo che cosa succede dentro, a livello delle cellule." },

    { h: "Come un muscolo riceve il messaggio", fig: "af-segnale", g: 1,
      l: [["Lo sforzo", "crea segnali: tensione, calcio, poca energia."], ["Gli interruttori", "accendono certi **geni**."], ["La cellula", "costruisce proteine nuove."]],
      sp: "I geni non cambiano: cambia quali vengono **letti**. È come avere un libro di ricette uguale per tutte e due le gemelle: una apre spesso la pagina dei mitocondri, l'altra quella delle miofibrille. La biologia che studia questi segnalibri si chiama **epigenetica**, ed è uno dei collegamenti più attuali tra scienze motorie e scienze naturali." },

    { t: "graf", h: "Una goccia alla volta", fig: "af-somma", g: 1,
      l: [["Dopo ogni seduta", "la produzione di proteine sale, poi torna giù."], ["Una seduta sola", "non lascia segni visibili."], ["Tante sedute", "si sommano."]],
      sp: "Il picco dura uno o due giorni, e questo spiega la **frequenza**: allenare un gruppo muscolare due volte a settimana tiene accesa la costruzione più a lungo di una volta sola. Spiega anche perché la costanza batte l'eroismo: tre sedute normali valgono più di una tremenda seguita da dieci giorni fermi. E il recupero, con sonno e proteine, è il momento in cui il muro sale davvero." },

    { h: "A ogni segnale il suo adattamento", fig: "af-vie", g: 1,
      l: [["Lungo e facile:", "la cellula resta a corto di energia e costruisce **centrali**."], ["Breve e pesante:", "la tensione fa costruire **cavi**."], ["È la specificità,", "vista dal di dentro."]],
      sp: "AMPK e mTOR sono due interruttori opposti: il primo si accende quando manca energia, il secondo quando ce n'è e ci sono proteine. Non impararli come sigle, ma come due domande che la cellula si fa: «ho abbastanza energia?» e «ho materiale per costruire?». Lo schema è semplificato: nella realtà le vie si parlano, e un principiante migliora un po' in tutto qualunque cosa faccia." },

    { h: "La catena dell'ossigeno: il principio di Fick", fig: "af-fick", g: 1,
      l: [["VO₂:", "quanto ossigeno usi in un minuto."], ["Centro:", "cuore e sangue lo portano."], ["Periferia:", "i muscoli lo estraggono."]],
      sp: "È una formula che vale la pena di capire, perché organizza tutto il resto: ogni adattamento alla resistenza agisce su un fattore o sull'altro. La **differenza artero-venosa** si legge così: ogni litro di sangue arriva ai muscoli con circa 200 millilitri di ossigeno e riparte con meno. Più ne lascia lì, più la differenza è grande. Adolf Fick la scrisse nel 1870, prima che si potesse misurare." },

    { t: "conto", h: "Fick con i numeri", p: "Battito 160 al minuto, 110 millilitri a ogni battito, differenza artero-venosa di 150 mL per litro. La persona pesa 60 kg.", f: "VO₂ = frequenza × gittata × differenza", r: [["Portata cardiaca", "160 × 0,110 L = 17,6 L/min"], ["Ossigeno usato", "17,6 × 150 = 2640 mL/min"], ["Per ogni chilo", "2640 ÷ 60 = 44 mL/kg/min"]], e: "È il consumo di **quel momento**. Non sappiamo ancora se sia il massimo.",
      sp: "Prova tu: portata 15 litri, differenza 140 millilitri, persona di 70 chili. Risultato: 2100 millilitri al minuto, 30 per chilo. L'ultima frase è importante: per chiamarlo VO₂**max** servono un protocollo che porti davvero al limite e dei criteri per dirlo. Attento alle unità, è lì che si sbaglia: gittata in litri se la portata è in litri." },

    { h: "Dalla parte del cuore", l: [["Il ventricolo sinistro", "si allarga e si riempie di più."], ["Il sangue:", "più plasma in pochi giorni, più globuli rossi in settimane."], ["La gittata sistolica", "sale. La **frequenza massima no**."], ["A riposo", "bastano 40-50 battiti, in alcuni campioni meno."]],
      sp: "È l'errore più comune all'esame: dire che allenandosi aumenta la frequenza massima. Resta uguale o cala di un paio di battiti, perché dipende soprattutto dall'età. Se la portata massima cresce, è tutto merito del volume di ogni battito. Lo sforzo di forza invece ispessisce un po' le pareti. Entrambi gli adattamenti sono sani e reversibili, diversi da quelli di un cuore malato." },

    { h: "Dalla parte del muscolo", fig: "af-fibra", g: 1, cap: "Una fibra muscolare vista in sezione",
      l: [["Capillari:", "il sangue passa più vicino e più lento."], ["Mitocondri:", "più numerosi e più grandi."], ["Risultato:", "più ossigeno estratto, più **grassi** usati, glicogeno risparmiato."]],
      sp: "Ecco perché un maratoneta allenato incontra il «muro» più tardi: alla stessa velocità brucia più grassi e consuma lentamente la sua scorta di zuccheri. La fibra della corritrice non diventa più grossa, anzi: restare sottile aiuta l'ossigeno ad arrivare al centro. È il contrario di ciò che serve alla gemella pesista. Struttura e funzione, ancora una volta." },

    { t: "graf", h: "Stesso allenamento, risultati diversi", fig: "af-risposta", g: 1, cap: "C. Bouchard e altri, 1999",
      l: [["481 persone", "di 98 famiglie, venti settimane uguali per tutti."], ["In media", "400 millilitri al minuto in più."], ["Ma qualcuno zero,", "qualcuno più di mille."]],
      sp: "Dentro la stessa famiglia le risposte si somigliavano: gli autori stimano che la genetica possa spiegare fino al **47 per cento** delle differenze. Non è una condanna. Chi migliora poco con un tipo di allenamento spesso migliora con un altro, o aumentando la dose, e quasi tutti ottengono benefici per la salute anche quando il numero si muove poco. Un motivo in più per confrontarsi con sé stessi." },

    { t: "graf", h: "Diventare forti: prima i nervi", fig: "af-forza", g: 1, cap: "O. R. Seynnes e altri, 2007",
      l: [["Sette volontari,", "trentacinque giorni, tre volte a settimana."], ["La forza", "è salita molto più del muscolo."], ["Il resto", "l'ha messo il **sistema nervoso**."]],
      sp: "Il cervello impara a chiamare più unità motorie, più in fretta, e a non frenare con i muscoli opposti. Il lavoro smentisce però anche una vecchia idea, che il muscolo non cresca per due mesi: qui, con carichi alti, l'aumento si vedeva già dopo **tre settimane**. Le due cose procedono insieme, ma all'inizio i nervi corrono di più. Il numero di fibre invece resta praticamente lo stesso." },

    { h: "Ogni tessuto ha il suo orologio", fig: "af-tempi", g: 1, cap: "Tempi indicativi",
      l: [["Muscolo e nervi", "migliorano in settimane."], ["Tendine e osso", "in mesi."], ["Il rischio:", "un motore potente su una trasmissione non pronta."]],
      sp: "Questa figura spiega metà degli infortuni da sovraccarico. Dopo due mesi ti senti forte, e lo sei, quindi aumenti. Il tendine d'Achille però è ancora quello di prima. La regola pratica: quando senti che potresti aumentare molto, aumenta **poco**. Vale il doppio durante la crescita, quando le ossa si allungano più in fretta dei tendini." },

    { t: "graf", h: "Pochi minuti, ma duri", fig: "af-hiit", g: 1, cap: "J. Helgerud e altri, 2007. Stesso lavoro totale, tre volte a settimana",
      l: [["Quaranta persone allenate,", "quattro metodi, otto settimane."], ["Gli intervalli", "hanno alzato il VO₂max, la corsa facile quasi no."], ["Anche la gittata", "è salita, del 10 per cento."]],
      sp: "Il formato 4 volte 4 minuti al 90-95 per cento della frequenza massima, con tre minuti facili in mezzo, viene da qui. Perché funziona? Costringe il cuore a riempirsi al massimo per minuti interi. Allora perché non fare solo questo? Perché chi era nello studio era già allenato, perché due sedute a settimana sono il limite per quasi tutti, e perché il volume facile costruisce la base che ti permette di sopportarle." },

    { t: "graf", h: "Forza e resistenza litigano?", fig: "af-concorrenza", g: 1, cap: "M. Schumann e altri, 2022: 43 studi",
      l: [["Forza massima e massa:", "nessuna perdita."], ["Forza esplosiva:", "un piccolo prezzo."], ["Il rimedio:", "separarle di almeno **tre ore**."]],
      sp: "Per decenni si è detto che la corsa «mangia» i muscoli. Quarantatré studi dicono che per quasi tutti non è un problema. Se però prepari il salto in alto, metti i gesti esplosivi da fresco e la resistenza in un altro momento. Nell'altra direzione il vantaggio è netto: il fondista che fa forza corre in modo più economico. La gemella maratoneta farebbe bene ad andare in palestra." },

    { t: "quiz", h: "Dopo sei mesi di corsa la portata cardiaca massima è salita. Quale fattore è cambiato?",
      o: ["La frequenza cardiaca massima", "La gittata sistolica, cioè il sangue a ogni battito", "La differenza artero-venosa", "La percentuale di ossigeno nell'aria inspirata"], ok: 1,
      pq: "Portata = frequenza × **gittata**. La frequenza massima resta quasi uguale, quindi il merito è della gittata. La differenza artero-venosa aumenta, ma non fa parte della portata.",
      sp: "È un ottimo modo per controllare se hai capito Fick: a ogni adattamento devi saper dire in quale casella finisce. Plasma? Riempie di più il cuore, quindi gittata. Capillari? Estrazione. Globuli rossi? Aumentano l'ossigeno in ogni litro, quindi toccano la differenza. Prova a chiederlo a un compagno con altri tre esempi." },

    { t: "graf", h: "E se smetti?", fig: "af-detraining", g: 1, cap: "E. F. Coyle e altri, 1984",
      l: [["Prime tre settimane:", "−7 per cento. Calano plasma e gittata."], ["Due mesi:", "−16 per cento. Calano i mitocondri."], ["Poi si ferma,", "sopra il livello di chi non si è mai allenato."]],
      sp: "Il dato più interessante è l'ultimo. Dopo tre mesi fermi, i sette atleti avevano ancora un VO₂max di 51 contro 43 dei sedentari: i **capillari** erano rimasti quasi tutti. Quello che costruisci in anni non sparisce in un'estate. La forza resiste ancora meglio, per un mese o due. Se ti fermi per un infortunio, quindi, niente panico: la strada del ritorno è più corta di quella dell'andata." },

    { t: "graf", h: "Il muscolo ha memoria", fig: "af-memoria", g: 1,
      l: [["Riprendere", "è più veloce che cominciare."], ["Nel DNA delle cellule", "restano dei segnalibri dell'allenamento."], ["Nei topi", "restano anche i **nuclei** in più."]],
      sp: "Uno studio del 2018 ha seguito un piccolo gruppo di uomini durante allenamento, pausa e ripresa: alcuni geni conservavano il segno del primo periodo anche quando il muscolo era tornato piccolo, e alla ripresa la risposta era più forte. Nell'essere umano il meccanismo esatto è ancora discusso. C'è un risvolto scomodo: se anche il doping lasciasse una memoria, una squalifica di due anni cancellerebbe davvero il vantaggio?" },

    { t: "tab", h: "Quanto basta per non perdere", th: ["Capacità", "Dose minima", "Per quanto"], r: [["Resistenza", "2 sedute a settimana, o un terzo del volume in meno", "fino a 15 settimane"], ["Forza", "**1 seduta** a settimana, 1 serie per esercizio", "fino a 32 settimane"], ["Condizione", "l'**intensità** deve restare quella di prima", "sempre"]],
      sp: "Queste indicazioni vengono da una revisione del 2021. Sono preziose nei mesi di studio intenso, per esempio prima dell'esame: due sedute brevi a settimana conservano quasi tutto. L'errore tipico è fare il contrario, cioè mantenere tante uscite ma tutte blande. Si può tagliare molto il **quanto**, poco il **come**." },

    { h: "Una settimana per una persona, non per un atleta", fig: "af-settimana", g: 1, cap: "Un esempio, da adattare",
      l: [["Due di forza,", "due facili, una intensa."], ["Vicino", "alle raccomandazioni dell'OMS."], ["Mobilità:", "pochi minuti, quasi ogni giorno."]],
      sp: "In totale fanno poco più di tre ore. Guarda l'ordine: la seduta intensa non sta il giorno dopo la forza per le gambe, e c'è sempre un giorno facile dopo uno duro. Se hai già due allenamenti di squadra, sostituiscili alle righe che somigliano di più, non aggiungerli. Dopo quattro settimane di solito serve una settimana più leggera: è lì che i miglioramenti si vedono." },

    { t: "caso", h: "Quale gemella ha ragione?", p: "Marta corre 60 chilometri a settimana, Lucia solleva pesi. Marta: «I pesi rallentano». Lucia: «La corsa brucia i muscoli». Hanno 35 anni e vogliono stare bene fino a novanta.", l: ["Che cosa manca al programma di ciascuna?", "Su quali prove appoggi la risposta?", "Una modifica sola per ognuna: quale?"],
      a: "A Marta manca la **forza**: due sedute brevi migliorano l'economia di corsa e proteggono ossa e tendini. A Lucia manca il **fiato**: due uscite facili e, più avanti, una di intervalli. Le prove: 43 studi non trovano perdite di forza massima né di massa quando si combinano. E per vivere a lungo contano sia la capacità aerobica sia la forza.",
      sp: "Hanno torto tutte e due per lo stesso motivo: prendono per regola generale qualcosa che vale solo ai massimi livelli. Quando senti un consiglio di allenamento chiedi sempre **per chi** e **per quale scopo**. È anche un buon esempio di come rispondere all'esame: prendere una posizione, portare una prova, dire i limiti." },

    { t: "graf", h: "Dalla pista alla vita", fig: "af-vita", g: 1, cap: "K. Mandsager e altri, 2018",
      l: [["122 mila persone", "hanno fatto un test su tapis roulant e sono state seguite negli anni."], ["Essere sotto la media", "pesa quanto **fumare** o avere il diabete."], ["Tra gli ultimi e i primi", "il rischio cambia di cinque volte."]],
      sp: "La capacità cardiorespiratoria è uno degli indicatori più legati alla durata della vita. Attenzione però a leggere bene: è uno studio osservativo su pazienti di un ospedale, e chi è già malato ha per forza poco fiato. Una parte del legame va quindi in direzione opposta. Resta il messaggio, confermato da molte altre ricerche: il guadagno più grande lo ottiene chi passa **da niente a poco**." },

    { t: "miti", h: "Vero o falso?", v: [["Con l'allenamento aumenta la frequenza cardiaca massima.", false, "Resta quasi uguale. Aumenta la gittata sistolica."], ["Se mi fermo due settimane perdo tutto.", false, "Cala un po' la resistenza, quasi niente la forza. E si recupera in fretta."], ["Il muscolo che non si allena diventa grasso.", false, "Sono due tessuti diversi: uno si riduce, l'altro può aumentare, ma non si trasformano."], ["Chi si è allenato in passato riprende più in fretta.", true, "La memoria muscolare esiste, e se ne stanno studiando i meccanismi."]],
      sp: "La terza frase è una delle più resistenti, forse perché in chi smette le due cose capitano insieme e da fuori sembrano una trasformazione. È un esempio di come due fatti che avvengono nello stesso periodo vengano scambiati per causa ed effetto. Ti capiterà spesso anche leggendo i giornali." },

    { t: "chiudi", h: "Le due gemelle, un anno dopo", fig: "af-vie", p: ["**La maratoneta:** cuore più capiente, più sangue, capillari e mitocondri. Battito a riposo più basso.", "**La pesista:** un sistema nervoso che comanda meglio, fibre più grosse, tendini e ossa più robusti.", "Stessi geni, pagine diverse dello stesso libro."],
      sp: "Confronta con la lista che avevi scritto all'inizio. La storia delle gemelle non è solo inventata: esistono coppie di gemelli identici con vite sportive opposte, e i ricercatori le studiano proprio per separare ciò che è scritto da ciò che si scrive. Se all'esame ti chiedono «natura o ambiente?», hai un esempio che funziona: entrambi, e l'ambiente sceglie che cosa leggere." },

    { t: "fine", h: "Sei cose da ricordare", l: ["Gli adattamenti sono **specifici** e nascono dalla ripetizione: segnale, geni, proteine.", "**Fick**: VO₂ = portata × differenza artero-venosa. Centro e periferia.", "Resistenza: più **gittata**, plasma, capillari, mitocondri. La frequenza massima non cambia.", "Forza: prima il **sistema nervoso**, poi l'ipertrofia. Tendini e ossa più lenti.", "Chi smette perde prima la resistenza. **Bastano poche sedute intense** per mantenere.", "Essere in forma è uno dei fattori più legati alla **durata della vita**."],
      sp: "Per l'esame prepara due percorsi di tre minuti: uno parte dalla cellula e arriva alla salute pubblica, l'altro parte dalla domanda sulle gemelle e arriva a genetica e ambiente. Con questi due coperti, puoi collegarti a biologia, chimica, storia della medicina ed educazione civica. Allenali a voce, con il cronometro." },

    { t: "fonti", h: "Fonti e approfondimenti", l: ["A. Bertelli, Metodologia dell'allenamento, Liceo Galilei, Verona, 2026.", "B. Egan, J. R. Zierath, 2013, segnali nel muscolo. doi 10.1016/j.cmet.2012.12.012", "C. Bouchard e altri, 1999, risposte diverse. doi 10.1152/jappl.1999.87.3.1003", "O. R. Seynnes e altri, 2007, forza e ipertrofia. doi 10.1152/japplphysiol.00789.2006", "J. Helgerud e altri, 2007, intervalli. doi 10.1249/mss.0b013e3180304570", "M. Schumann e altri, 2022, forza e resistenza insieme. doi 10.1007/s40279-021-01587-7", "E. F. Coyle e altri, 1984, detraining. doi 10.1152/jappl.1984.57.6.1857", "B. A. Spiering e altri, 2021, dose minima. doi 10.1519/JSC.0000000000003964", "R. A. Seaborne e altri, 2018, memoria muscolare. doi 10.1038/s41598-018-20287-3", "K. Mandsager e altri, 2018, fitness e longevità. doi 10.1001/jamanetworkopen.2018.3605"] }
  ]
};
