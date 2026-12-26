/* Le articolazioni. Fonti: materiali del prof. Bertelli e studi citati nell'ultima slide. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["le-articolazioni"] = {
  v: 2,
  titolo: "Le articolazioni: muoversi senza rompersi",
  sottotitolo: "Come si uniscono le ossa, che movimenti permettono e che cosa fare per non farsi male.",
  slides: [
    { t: "cover", fig: "ar-cover" },

    { t: "apri", h: "Perché la spalla si lussa molto più spesso dell'anca?", p: ["Hanno la stessa forma: una sfera dentro una cavità. Eppure la spalla esce dalla sua sede per una caduta, l'anca quasi mai.", "Scrivi la tua ipotesi. Ci torniamo alla fine."],
      sp: "Per rispondere bisogna guardare le due articolazioni da vicino: quanto è profonda la cavità, che cosa la tiene insieme e quale lavoro deve fare ogni giorno. Tieni a mente una parola: compromesso." },

    { t: "prova", min: 2, h: "In quante direzioni ti muovi", l: ["Alza una mano e muovi il **polso** in tutti i modi possibili.", "Da seduto distendi un ginocchio e prova a ruotare la gamba senza muovere la coscia.", "Muovi il **pollice**, poi prova a fare gli stessi movimenti con il mignolo.", "Disegna un cerchio grande con tutto il braccio."],
      os: ["Il polso si piega in quattro direzioni. Il ginocchio disteso non ruota. Il pollice può toccare tutte le altre dita. La spalla fa quasi tutto.", "Non è questione di allenamento: ogni articolazione ha una forma che permette alcuni movimenti e ne blocca altri."],
      sp: "Se provi a ruotare il ginocchio e la gamba gira, guarda bene: sta ruotando l'anca. Imparare a distinguere quale articolazione si muove davvero è la base per analizzare qualsiasi gesto sportivo." },

    { t: "graf", h: "Ogni articolazione è un compromesso", fig: "ar-gradi", g: 1, cap: "Ampiezza media dei movimenti in un adulto sano",
      l: [["Mobilità:", "quanto lascia muovere le ossa."], ["Stabilità:", "quanto le tiene al loro posto."], ["La regola:", "dove cresce l'una, di solito cala l'altra."]],
      sp: "La spalla è la più mobile, le ossa del cranio sono bloccate. Non esiste un'articolazione migliore delle altre: ognuna è adatta al suo compito. Il cranio deve proteggere, la spalla deve portare la mano ovunque. Una singola coppia di vertebre si muove poco, ma sommando 24 vertebre la schiena si piega fino a terra." },

    { h: "Tre gruppi, dal più fermo al più mobile", fig: "ar-tipi", g: 1, alt: "Suture del cranio, disco tra le vertebre, articolazione con liquido",
      l: [["Sinartrosi:", "ossa saldate da tessuto fibroso. Zero movimento."], ["Anfiartrosi:", "in mezzo c'è cartilagine. Movimenti piccoli."], ["Diartrosi:", "in mezzo c'è uno spazio con del liquido. Movimenti ampi."]],
      sp: "Conta che cosa c'è tra le ossa. Nel neonato le suture del cranio sono ancora morbide: permettono alla testa di passare nel parto e al cervello di crescere. Si saldano negli anni. Un altro esempio di anfiartrosi è la sinfisi pubica, davanti al bacino, che durante la gravidanza diventa più elastica." },

    { h: "Dentro un'articolazione mobile", fig: "ar-diartrosi", g: 1, cap: "Le parti di una diartrosi",
      l: [["Cartilagine:", "liscia, riduce l'attrito."], ["Liquido sinoviale:", "lubrifica e nutre."], ["Capsula:", "il manicotto che chiude tutto."], ["Legamenti:", "corde che tengono unite le ossa."]],
      sp: "La cartilagine non ha vasi sanguigni: si nutre del liquido sinoviale, che entra ed esce come in una spugna quando carichi e scarichi. Per questo muoversi le fa bene e per questo, se si danneggia, guarisce con molta difficoltà. Dopo ore da fermo il liquido è più denso e ti senti rigido: bastano pochi minuti di movimento per renderlo fluido." },

    { t: "quiz", h: "Ti rompi il tendine d'Achille. Quali strutture non sono più collegate?", 
      o: ["Il polpaccio e il tallone, cioè un muscolo e un osso", "La tibia e il tallone, cioè due ossa della gamba", "Il polpaccio e la tibia, cioè un muscolo e un osso", "Il tallone e le dita, cioè due parti del piede"], ok: 0,
      pq: "Il **tendine** unisce muscolo e osso: senza, il polpaccio si contrae ma il tallone non si solleva. Il **legamento** invece unisce osso e osso.",
      sp: "È l'errore più frequente nelle verifiche. Un trucco: il **lega**mento lega le ossa tra loro; il **tend**ine è teso dal muscolo." },

    { h: "La forma decide il movimento", fig: "ar-forme", g: 1, cap: "Sei forme, come pezzi di una macchina",
      l: [["Enartrosi:", "tutte le direzioni."], ["Ginglimo:", "un cardine, si piega e basta."], ["A sella:", "due piani: così il pollice afferra."], ["Condiloartrosi:", "due piani, senza rotazione."], ["Trocoide:", "ruota intorno a un perno."], ["Artrodia:", "piccoli scivolamenti."]],
      sp: "Guarda le due superfici che si toccano e puoi prevedere come si muoveranno, prima ancora di provare. Il gomito è interessante perché ne contiene due: un ginglimo tra omero e ulna, che piega il braccio, e una trocoide tra radio e ulna, che gira il palmo della mano." },

    { h: "Le parole del movimento", fig: "ar-movimenti", g: 1, alt: "Sei movimenti articolari con i loro nomi",
      l: [["Flessione, estensione:", "chiudi o apri l'angolo."], ["Abduzione, adduzione:", "allontani o avvicini all'asse del corpo."], ["Rotazione:", "giri intorno all'asse."], ["Circonduzione:", "disegni un cono."], ["Pronazione, supinazione:", "palmo in giù o in su."]],
      sp: "Per non confondere abduzione e adduzione pensa a **ab**bandonare e **ad**erire: nella prima l'arto si allontana dal corpo, nella seconda ci torna vicino. Queste parole servono a tutti quelli che lavorano con il corpo, dal fisioterapista all'arbitro di ginnastica, perché descrivono un gesto senza possibilità di equivoco." },

    { t: "prova", min: 4, h: "Telecomando umano", p: "In coppia, uno dà gli ordini e l'altro esegue. Si possono usare solo i termini tecnici.", l: ["«Abduzione delle spalle a 90 gradi.»", "«Flessione dei gomiti, avambracci in supinazione.»", "«Flessione dell'anca destra, estensione del ginocchio destro.»", "Inventa tu una posizione che il compagno deve raggiungere in tre comandi."],
      os: ["Dopo i primi due comandi sei con le braccia aperte e i palmi in su, come se portassi due vassoi. Con il terzo hai una gamba tesa in avanti.", "Se il compagno sbaglia, controlla prima l'ordine: era davvero preciso?"],
      sp: "Provate poi a descrivere allo stesso modo un gesto della vostra disciplina, per esempio il caricamento di un salto: flessione di anche, ginocchia e caviglie, estensione delle spalle." },

    { h: "Spalla e anca: due sfere, due storie", fig: "ar-spallanca", g: 1, alt: "Confronto tra l'articolazione della spalla e quella dell'anca",
      l: [["Spalla:", "come una palla da golf sul suo supporto. La trattengono soprattutto i quattro muscoli della **cuffia dei rotatori**."], ["Anca:", "come una palla in una tazza, con i legamenti più robusti del corpo."]],
      sp: "La superficie della scapola copre circa un terzo della testa dell'omero, quella del bacino copre più di metà della testa del femore. La spalla deve portare la mano in ogni direzione; l'anca deve reggere il peso, che nella corsa diventa più volte quello del corpo. Se i muscoli della cuffia sono deboli o stanchi, la spalla perde la sua difesa principale." },

    { t: "tab", h: "Sei articolazioni nello sport", th: ["Articolazione", "Che tipo è", "Infortunio tipico", "Come si protegge"], r: [["Spalla", "enartrosi", "lussazione, tendinite", "rinforzo della cuffia"], ["Gomito", "ginglimo e trocoide", "epicondilite, il «gomito del tennista»", "carichi graduali, forza dell'avambraccio"], ["Polso", "condiloartrosi", "distorsione da caduta", "imparare a cadere"], ["Anca", "enartrosi", "dolore all'inguine", "forza degli adduttori"], ["Ginocchio", "ginglimo", "crociato, menisco", "tecnica di atterraggio"], ["Caviglia", "ginglimo", "distorsione", "equilibrio e propriocezione"]],
      sp: "La classificazione è un po' semplificata: il ginocchio, per esempio, da piegato ruota anche di qualche grado. Nota l'ultima colonna: quasi nessuna protezione è una fascia o un tutore. Sono quasi tutte cose che si allenano." },

    { h: "Il ginocchio: una cerniera tra due leve lunghe", fig: "ar-ginocchio", g: 1, cap: "Ginocchio destro visto davanti",
      l: [["Crociati:", "impediscono alla tibia di scivolare avanti o indietro."], ["Collaterali:", "bloccano gli spostamenti di lato."], ["Menischi:", "distribuiscono il peso."], ["Muscoli:", "quadricipite e femorali lo tengono fermo in movimento."]],
      sp: "Femore e tibia sono le due leve più lunghe del corpo e le loro superfici si incastrano poco. La stabilità è quasi tutta nei legamenti e nei muscoli. Il crociato **anteriore** è quello che si rompe più spesso nello sport: impedisce alla tibia di scivolare in avanti e di ruotare troppo." },

    { h: "Il crociato si rompe soprattutto senza contatto", fig: "ar-atterra", g: 1, alt: "Atterraggio corretto e atterraggio con ginocchia che cedono verso l'interno",
      l: [["Quando:", "in un atterraggio, una frenata o un cambio di direzione."], ["Come:", "ginocchio poco piegato che cede verso l'interno."], ["A chi:", "nel calcio e nel basket alle ragazze circa tre volte di più che ai ragazzi."]],
      sp: "La differenza tra ragazze e ragazzi (Prodromos e altri, 2007) dipende da più cose insieme: anatomia, ormoni, forza e soprattutto il modo di atterrare. L'ultima si può allenare. Programmi con salti ben controllati, forza ed equilibrio dimezzano le rotture del crociato (Webster e Hewett, 2018)." },

    { t: "prova", min: 5, h: "Guarda come atterra il tuo compagno", l: ["Sali su un gradino o una cassetta bassa, 20-30 cm.", "Lasciati cadere con i due piedi e, appena tocchi terra, salta in alto.", "Il compagno sta davanti e filma o osserva le ginocchia.", "Rifallo tre volte. Poi scambiatevi i ruoli."],
      os: ["Va bene se le ginocchia restano sopra i piedi, l'atterraggio è silenzioso e il busto è leggermente avanti.", "Se le ginocchia si avvicinano tra loro, riprova pensando a «spingere le ginocchia verso l'esterno» e ad atterrare in silenzio."],
      sp: "Il rumore è un ottimo indicatore: chi atterra pesante sta usando ossa e legamenti, chi atterra in silenzio sta usando i muscoli. Chi ha dolore o un infortunio recente fa l'osservatore." },

    { h: "La caviglia si storce quasi sempre allo stesso modo", fig: "ar-caviglia", cap: "Caviglia destra vista da davanti",
      l: [["In inversione:", "la pianta del piede gira verso l'interno."], ["Chi soffre:", "i legamenti esterni, i più sottili."], ["Dove:", "soprattutto negli sport in palestra, dove si salta e si cade sui piedi degli altri."]],
      sp: "È l'infortunio più comune nello sport giovanile. Dopo una distorsione non si danneggiano solo i legamenti: anche i recettori che dicono al cervello come è messo il piede funzionano peggio. Se non si riallenano, il rischio di farsi male di nuovo raddoppia." },

    { t: "graf", h: "Bastano 15-20 minuti", fig: "ar-olsen", cap: "1837 giocatori di pallamano di 15-17 anni, una stagione", src: "Olsen e altri, British Medical Journal, 2005",
      l: [["Che cosa hanno fatto:", "un riscaldamento con corsa, tecnica di atterraggio, equilibrio e forza."], ["Risultato:", "quasi metà degli infortunati a ginocchio e caviglia."], ["Lo stesso", "è stato visto nel calcio, con il 39% di infortuni in meno."]],
      sp: "Il gruppo di controllo faceva il riscaldamento di sempre. L'altro faceva gli stessi minuti, ma usati meglio. Per il calcio il programma si chiama FIFA 11+ (Thorborg e altri, 2017). In uno studio su studenti delle superiori, i soli esercizi di equilibrio hanno ridotto le distorsioni di caviglia dal 9,9% al 6,1% (McGuine e Keene, 2006)." },

    { t: "passi", h: "Un riscaldamento che protegge", p: "Quattro blocchi, 15-20 minuti, due volte a settimana.", v: [["Corri", "in avanti, di lato, con cambi di direzione controllati."], ["Atterra", "salti a due piedi, poi su un piede, in silenzio."], ["Equilibrio", "su una gamba, occhi chiusi, poi passandosi una palla."], ["Forza", "squat, affondi, plank, Nordic hamstring."]],
      sp: "La **propriocezione** è la capacità di sentire la posizione del corpo senza guardarlo. Se il segnale arriva in fretta, i muscoli correggono la caviglia prima che si storca. Si allena mettendo il corpo in situazioni un po' instabili ma sicure, e aumentando la difficoltà un passo alla volta." },

    { t: "graf", h: "Correre consuma le ginocchia?", fig: "ar-corsa", cap: "Studi su circa 115 mila persone", src: "Alentorn-Geli e altri, Journal of Orthopaedic and Sports Physical Therapy, 2017",
      l: [["Chi corre per passione", "ha meno artrosi di chi non corre."], ["Chi corre ad alto livello per anni", "ne ha un po' di più."], ["Attenzione:", "è un'associazione, non una prova di causa."]],
      sp: "Il ginocchio non è una gomma che si consuma: è un tessuto vivo che si adatta se il carico cresce lentamente. Chi corre pesa anche meno e ha muscoli più forti, e questo spiega parte del vantaggio. Per gli atleti di alto livello contano gli infortuni passati e i volumi molto elevati." },

    { t: "caso", h: "Sofia vuole giocare la finale", p: "Sofia, 16 anni, pallavolista. Tre settimane fa si è storta la caviglia. Ora non è gonfia e non fa male quando cammina. Sabato c'è la finale e vuole giocare senza aver fatto nessun esercizio.",
      l: ["Che cosa le manca, anche se non sente dolore?", "Quali prove le faresti fare prima di dire di sì?"],
      a: ["Le mancano forza e **propriocezione**: senza dolore non vuol dire guarita.", "Alcune prove: stare in equilibrio 30 secondi per gamba a occhi chiusi, saltare su un piede in avanti con la stessa distanza dei due lati, fare cambi di direzione e atterraggi a tutta velocità senza paura. Se un lato è chiaramente peggiore, non è pronta. La decisione spetta al medico o al fisioterapista."],
      sp: "Il ragionamento vale per ogni rientro: non si guarda il calendario, si guarda che cosa sa fare la gamba infortunata rispetto a quella sana." },

    { t: "miti", h: "Vero o falso sulle articolazioni", v: [["Scrocchiare le dita fa venire l'artrosi.", false, "Il rumore viene dal gas che forma una cavità nel liquido sinoviale. In uno studio con le radiografie, chi scrocchia le dita non aveva più artrosi degli altri."], ["La cartilagine guarisce lentamente perché non ha vasi sanguigni.", true, "Si nutre solo del liquido sinoviale."], ["Più un'articolazione è mobile, meglio è.", false, "Se manca la forza per controllarla, molta mobilità vuol dire instabilità."], ["I legamenti si possono contrarre per proteggere l'articolazione.", false, "Sono corde passive. A reagire sono i muscoli, guidati dal sistema nervoso."]],
      sp: "L'ultimo punto è quello che spiega tutto il capitolo sulla prevenzione: non possiamo allenare i legamenti a reagire, ma possiamo allenare i muscoli a farlo al posto loro, in tempo." },

    { t: "chiudi", h: "Perché la spalla si lussa e l'anca no", fig: "ar-spallanca", cap: "Stessa forma, cavità molto diverse",
      p: ["La cavità della scapola è piccola e piatta, quella del bacino è una **coppa profonda**.", "La spalla rinuncia alla stabilità per essere mobile. L'anca fa il contrario, perché regge il peso del corpo.", "La spalla si affida ai muscoli della cuffia: se sono deboli o stanchi il rischio sale."],
      sp: "Rileggi la tua ipotesi. Prova a riscriverla usando le parole *mobilità*, *stabilità*, *cavità*, *cuffia dei rotatori*. Poi rispondi: quale delle due si allena di più con esercizi di forza per essere protetta? Perché?" },

    { t: "fine", h: "Sei cose da ricordare", l: ["Ogni articolazione è un compromesso tra stabilità e mobilità.", "Sinartrosi immobili, anfiartrosi poco mobili, diartrosi mobili.", "Una diartrosi ha cartilagine, liquido sinoviale, capsula e legamenti.", "La forma delle superfici decide i movimenti possibili.", "Il tendine unisce muscolo e osso, il legamento osso e osso.", "Equilibrio, forza e buona tecnica di atterraggio riducono gli infortuni."],
      sp: "Per ripassare bene, prendi un gesto del tuo sport e descrivilo: quali articolazioni si muovono, di che tipo sono, con quali movimenti. Se ci riesci, hai capito l'argomento." },

    { t: "fonti", h: "Fonti", l: ["O. E. Olsen e altri, «Exercises to prevent lower limb injuries in youth sports», BMJ, 2005. doi 10.1136/bmj.38330.632801.8F", "K. Thorborg e altri, meta-analisi sui programmi FIFA 11 e 11+, British Journal of Sports Medicine, 2017. doi 10.1136/bjsports-2016-097066", "T. McGuine, J. Keene, «The effect of a balance training program on the risk of ankle sprains», American Journal of Sports Medicine, 2006. doi 10.1177/0363546505284191", "K. Webster, T. Hewett, meta-analisi sulla prevenzione delle lesioni del crociato, Journal of Orthopaedic Research, 2018. doi 10.1002/jor.24043", "C. Prodromos e altri, incidenza delle lesioni del crociato, Arthroscopy, 2007. doi 10.1016/j.arthro.2007.07.003", "E. Alentorn-Geli e altri, corsa e artrosi, JOSPT, 2017. doi 10.2519/jospt.2017.7137", "K. deWeber e altri, «Knuckle cracking and hand osteoarthritis», 2011. doi 10.3122/jabfm.2011.02.100156"] }
  ]
};
