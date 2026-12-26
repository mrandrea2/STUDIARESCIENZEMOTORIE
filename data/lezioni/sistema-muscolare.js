/* Il sistema muscolare. Fonti: materiali del prof. Bertelli e studi citati nell'ultima slide. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["sistema-muscolare"] = {
  v: 2,
  titolo: "I muscoli: il motore del movimento",
  sottotitolo: "Come sono fatti, come tirano, come dosano la forza e come cambiano quando ti alleni.",
  slides: [
    { t: "cover", fig: "mu-cover" },

    { t: "apri", h: "Perché le cosce fanno più male dopo una discesa che dopo una salita?", p: ["In salita hai il fiatone, in discesa quasi no. Eppure, il giorno dopo, è la discesa che si fa sentire.", "Scrivi la tua ipotesi. Ci torniamo alla fine."],
      sp: "Quasi tutti rispondono «per l'acido lattico». Tieni da parte la tua idea: per capire che cosa succede davvero servono tre informazioni, cioè com'è fatto un muscolo, come si contrae e che cosa cambia quando frena invece di spingere." },

    { h: "Un terzo del tuo corpo è muscolo", fig: "mu-massa", cap: "Media di 468 adulti misurati con la risonanza magnetica", src: "Janssen e altri, Journal of Applied Physiology, 2000",
      p: "Hai più di 600 muscoli scheletrici. Fanno quattro lavori:",
      l: [["Muovono", "le ossa, tirandole attraverso i tendini."], ["Sostengono:", "stai seduto dritto perché lavorano anche ora."], ["Scaldano:", "quando tremi dal freddo stanno producendo calore."], ["Proteggono", "le articolazioni e gli organi dell'addome."]],
      sp: "La differenza tra uomini e donne dipende soprattutto dal testosterone ed è più forte nelle braccia che nelle gambe. Con l'età il muscolo cala, ma molto meno in chi resta attivo. Il muscolo è anche il tessuto che consuma più zuccheri: tenerlo in funzione serve alla salute, non solo allo sport." },

    { h: "Tre tipi di muscolo, tre compiti", fig: "mu-tipi", cap: "Come appaiono al microscopio",
      l: [["Scheletrico:", "lo comandi tu. Si contrae in fretta e con forza, ma si stanca."], ["Cardiaco:", "lavora da solo per tutta la vita. Le cellule sono collegate e battono insieme."], ["Liscio:", "lento e instancabile. Spinge il cibo, stringe e allarga i vasi, regola la pupilla."]],
      sp: "Le strie che vedi al microscopio sono i filamenti di actina e miosina disposti in modo ordinato: ci sono nel muscolo scheletrico e in quello cardiaco, non nel liscio. Il cuore è un caso a metà: striato come i muscoli delle gambe, involontario come quelli dello stomaco. Da qui in poi parliamo del muscolo scheletrico." },

    { h: "I muscoli da conoscere, davanti", fig: "mu-davanti", g: 1, alt: "Corpo visto davanti con i muscoli principali",
      l: [["Deltoide:", "alza il braccio di lato."], ["Pettorale:", "porta il braccio in avanti, come nel lancio."], ["Bicipite:", "piega il gomito."], ["Addominali e obliqui:", "flettono, ruotano e stabilizzano il tronco."], ["Quadricipite:", "estende il ginocchio."], ["Tibiale anteriore:", "solleva la punta del piede."]],
      sp: "Non serve impararli tutti in una volta. Parti dal movimento: chiediti quale articolazione si muove e in che direzione, poi cerca il muscolo che la attraversa da quel lato. Il quadricipite passa davanti al ginocchio e lo estende; i femorali passano dietro e lo piegano." },

    { h: "I muscoli da conoscere, dietro", fig: "mu-dietro", g: 1, alt: "Corpo visto da dietro con i muscoli principali",
      l: [["Trapezio:", "muove e stabilizza la scapola."], ["Gran dorsale:", "tira il braccio in basso e indietro, come nelle trazioni."], ["Tricipite:", "estende il gomito."], ["Glutei:", "estendono l'anca: corsa, salto, scale."], ["Femorali:", "piegano il ginocchio e frenano la gamba nello sprint."], ["Polpaccio:", "ti solleva sulle punte e spinge nel salto."]],
      sp: "I muscoli dietro si vedono meno allo specchio e per questo si allenano meno. Eppure nello sprint e nel salto la spinta arriva soprattutto da glutei, femorali e polpacci. Un programma equilibrato allena sia chi spinge sia chi tira." },

    { t: "prova", min: 3, h: "Trova il muscolo che lavora", l: ["In coppia. Il compagno A si siede e appoggia una mano sulla propria coscia, davanti.", "Estende il ginocchio mentre B oppone resistenza alla caviglia. Quale muscolo diventa duro?", "Ora A piega il ginocchio e B tira in avanti. Dove si sposta la tensione?", "Ripetete con il gomito: spingere contro il banco, poi sollevarlo dal basso."],
      os: ["Quando estendi il ginocchio si indurisce il quadricipite; quando lo pieghi, i femorali.", "Spingendo il banco lavora il tricipite, tirandolo su lavora il bicipite. Il muscolo che senti duro è l'agonista di quel movimento."],
      sp: "Toccare un muscolo mentre lavora è il modo più veloce per ricordarne la funzione. È anche quello che fanno fisioterapisti e preparatori per capire se una persona sta usando i muscoli giusti in un esercizio." },

    { h: "Un muscolo è una matrioska", fig: "mu-livelli", g: 1, cap: "Ogni livello contiene quello successivo",
      l: [["Muscolo:", "avvolto dal connettivo che alle estremità diventa tendine."], ["Fascio:", "il filo che vedi nella carne cotta."], ["Fibra:", "una cellula sola, con molti nuclei, lunga anche decine di centimetri."], ["Miofibrilla:", "una fila di sarcomeri, le unità che si accorciano."]],
      sp: "La fibra muscolare è una cellula insolita: è lunghissima, ha centinaia di nuclei ed è piena di miofibrille. Ogni livello è avvolto da una guaina di tessuto connettivo (epimisio, perimisio, endomisio). Le guaine si uniscono alle estremità e formano il tendine: per questo la forza di ogni singola fibra arriva fino all'osso." },

    { h: "Il sarcomero si accorcia, i filamenti no", fig: "mu-sarco", g: 1, cap: "I filamenti scorrono uno dentro l'altro",
      l: [["Actina:", "filamento sottile, attaccato al disco Z."], ["Miosina:", "filamento spesso, con tante piccole teste."], ["Contrazione:", "le teste tirano l'actina verso il centro e i dischi Z si avvicinano."]],
      sp: "Pensa alle dita delle due mani che si infilano le une tra le altre: le dita restano lunghe uguali, ma le mani si avvicinano. Ogni sarcomero si accorcia di meno di un millesimo di millimetro. In una fibra però ce ne sono migliaia in fila, e la somma sposta un osso di parecchi centimetri." },

    { t: "passi", h: "Dal nervo al movimento", fig: "mu-ponti", g: 1, cap: "Il ciclo si ripete più volte al secondo in ogni testa di miosina",
      v: [["Arriva l'impulso", "il nervo eccita la fibra."], ["Si libera calcio", "che scopre i punti di aggancio sull'actina."], ["La miosina tira", "si aggancia, si piega, si stacca con l'ATP."], ["Fine dell'impulso", "il calcio torna nei depositi e il muscolo si rilassa."]],
      sp: "L'energia per tirare viene dall'ATP. Serve in due momenti: per staccare la testa della miosina dall'actina e per riportare il calcio nei depositi. Quindi anche rilassarsi costa energia. È una delle ragioni per cui un muscolo molto affaticato fa fatica non solo a contrarsi ma anche a lasciarsi andare." },

    { t: "quiz", h: "Dopo la morte i muscoli diventano rigidi. Perché?", p: "Si chiama *rigor mortis* e comincia dopo alcune ore.",
      o: ["Il cervello manda gli ultimi impulsi e i muscoli restano contratti", "Manca l'ATP e la miosina non riesce più a staccarsi dall'actina", "Il freddo solidifica i filamenti di actina e di miosina", "I sarcomeri si accorciano finché i filamenti si rompono"], ok: 1,
      pq: "Senza ATP le teste restano agganciate. La rigidità passa dopo uno o due giorni, quando le proteine cominciano a degradarsi.",
      sp: "È la prova che l'ATP serve soprattutto a staccarsi. Finché c'è, i ponti si formano e si sciolgono di continuo; quando finisce, restano tutti agganciati." },

    { h: "Un muscolo sa solo tirare", fig: "mu-coppia", g: 1, cap: "I muscoli lavorano a coppie: i ruoli cambiano con il movimento",
      l: [["Agonista:", "fa il movimento."], ["Antagonista:", "fa quello opposto; intanto si allunga e controlla."], ["Sinergici:", "aiutano o tengono ferme le articolazioni vicine."]],
      p: "Nessun muscolo spinge. Per tornare indietro serve sempre un altro muscolo.",
      sp: "Quando spingi una porta, il tricipite tira sull'avambraccio e lo raddrizza: è la mano che spinge, non il muscolo. L'antagonista non è un nemico: nei gesti precisi resta un po' attivo e frena, così il movimento non va oltre. Chi impara un gesto nuovo contrae troppo gli antagonisti e per questo sembra rigido." },

    { h: "Tre modi di contrarsi nello stesso squat", fig: "mu-regimi", g: 1, cap: "In rosso il quadricipite",
      l: [["Eccentrica:", "sviluppa forza mentre si allunga. Serve a frenare."], ["Isometrica:", "sviluppa forza senza muoversi. Serve a tenere."], ["Concentrica:", "sviluppa forza mentre si accorcia. Serve a spingere."]],
      sp: "Contrarsi non vuol dire per forza accorciarsi: vuol dire sviluppare forza. In quasi tutti i gesti sportivi prima si frena e poi si spinge. Se il passaggio è rapidissimo, come nei balzi, il muscolo e il tendine funzionano da molla e restituiscono parte dell'energia. È il ciclo stiramento-accorciamento, alla base degli esercizi pliometrici." },

    { t: "graf", h: "Quando freni il muscolo è più forte", fig: "mu-forzavel", g: 1, cap: "Forza massima a diverse velocità, andamento tipico",
      l: [["Al centro:", "forza isometrica, presa come 100."], ["A destra:", "più ti muovi veloce, meno forza riesci a fare."], ["A sinistra:", "frenando arrivi oltre il 100."]],
      sp: "È il motivo per cui riesci a far scendere piano un peso che non riusciresti a sollevare. In frenata poche fibre reggono molta forza: costa poca energia, e infatti in discesa non hai il fiatone, ma ogni fibra è molto sotto sforzo. Ecco la prima metà della risposta alla domanda di partenza." },

    { t: "graf", h: "Il dolore arriva in ritardo", fig: "mu-doms", cap: "Andamento tipico dopo uno sforzo eccentrico insolito", src: "Rassegna: Cheung e altri, Sports Medicine, 2003",
      l: [["Quando:", "comincia il giorno dopo, è massimo tra uno e tre giorni, passa in meno di una settimana."], ["Perché:", "piccoli danni alle fibre e infiammazione."], ["Che cosa aiuta:", "muoversi in modo leggero. Lo stretching non lo previene."]],
      sp: "Se fosse colpa dell'acido lattico, il dolore sarebbe massimo subito e passerebbe in un'ora, il tempo in cui il lattato viene smaltito. C'è anche una buona notizia: dopo la prima volta il muscolo si adatta e la stessa discesa, ripetuta dopo qualche settimana, fa molto meno male. Per questo i lavori eccentrici si introducono poco alla volta." },

    { t: "graf", h: "Fibre lente e fibre veloci", fig: "mu-potenza", cap: "Potenza delle singole fibre di un campione del mondo degli ostacoli", src: "Trappe e altri, Journal of Applied Physiology, 2015",
      l: [["Tipo I, lente:", "rosse, piene di mitocondri e capillari. Poca potenza, grande resistenza."], ["Tipo IIa, veloci:", "potenti e abbastanza resistenti."], ["Tipo IIx, velocissime:", "potentissime, durano pochi secondi."]],
      sp: "Nel quadricipite di quel campione le fibre veloci erano il 71%; in una persona qualsiasi sono circa la metà. Le fibre IIx erano 14 volte più potenti delle lente. Nei maratoneti il rapporto si rovescia. Conta anche il muscolo: quelli che ti tengono in piedi, come il soleo nel polpaccio, sono quasi tutti di fibre lente." },

    { h: "Due gemelli, trent'anni dopo", fig: "mu-gemelli", cap: "Stesso DNA, vite diverse", src: "Bathgate e altri, European Journal of Applied Physiology, 2018", p: "Due gemelli identici, 52 anni. Uno corre e pedala da oltre trent'anni, l'altro non ha mai fatto sport con regolarità. I ricercatori hanno confrontato i loro muscoli.",
      l: [["Fibre lente:", "molte di più nel gemello allenato, 55% in più."], ["Resistenza:", "molto più alta in lui, con meno grasso e pressione più bassa."], ["Forza e massa delle gambe:", "più alte nel gemello non allenato."]],
      sp: "Il DNA è lo stesso, quindi la differenza viene dalla vita che hanno fatto. È un caso solo e non una prova definitiva, ma dice due cose: in tanti anni le fibre possono cambiare più di quanto si pensasse, e l'allenamento è specifico. Chi allena solo la resistenza non diventa più forte." },

    { h: "Come fai a dosare la forza", fig: "mu-recluta", g: 1, cap: "Le unità motorie si accendono in ordine, dalle piccole alle grandi",
      p: "**Unità motoria:** un nervo motore e tutte le fibre che comanda. O si contraggono tutte o nessuna.",
      l: [["Più unità:", "prima le lente, poi le veloci."], ["Più impulsi al secondo:", "le contrazioni si sommano."]],
      sp: "Con la stessa mano prendi un uovo e apri un barattolo perché il cervello sceglie quante unità accendere e con quale ritmo. Nei muscoli dell'occhio un nervo comanda una decina di fibre, e i movimenti sono finissimi. Nella coscia ne comanda anche più di mille. Le fibre più veloci entrano in gioco solo se il carico è alto, il gesto è esplosivo oppure sei quasi al limite." },

    { t: "graf", h: "Prima impara il sistema nervoso, poi cresce il muscolo", fig: "mu-35giorni", cap: "Sette giovani adulti, tre allenamenti di forza a settimana", src: "Seynnes e altri, Journal of Applied Physiology, 2007",
      l: [["Dopo cinque settimane:", "la forza sale di quasi il 40%, il muscolo solo del 7%."], ["La differenza:", "il cervello ha imparato ad attivare più fibre."], ["Ipertrofia:", "le fibre diventano più grosse, con più actina e miosina."]],
      sp: "Per questo chi comincia migliora in fretta ma allo specchio non vede niente e magari smette proprio quando il muscolo sta per crescere. L'ipertrofia si misura già dopo tre settimane, si vede dopo due o tre mesi. Servono stimolo, cibo a sufficienza e sonno: il muscolo si costruisce tra un allenamento e l'altro." },

    { t: "caso", h: "La squadra che si fa male sempre lì", p: "In una squadra di calcio, ogni stagione tre o quattro giocatori si stirano i femorali. Succede quasi sempre nello sprint, quando la gamba va in avanti e i femorali devono frenarla.",
      l: ["Che tipo di contrazione stanno facendo i femorali in quel momento?", "Che esercizio aggiungeresti al riscaldamento?"],
      a: ["È una contrazione **eccentrica**: frenano mentre si allungano. Vanno allenati proprio così.", "L'esercizio più studiato è il *Nordic hamstring*: in ginocchio, con le caviglie bloccate da un compagno, ci si lascia scendere in avanti più piano possibile. In 15 studi con 8459 atleti ha dimezzato questi infortuni (van Dyk e altri, 2019)."],
      sp: "Il ragionamento vale per ogni infortunio: guarda in quale momento succede, chiediti che lavoro sta facendo il muscolo e allena quel lavoro, poco alla volta. Le prime sedute di Nordic danno molto dolore il giorno dopo: si comincia con poche ripetizioni." },

    { t: "miti", h: "Quattro frasi che senti in palestra", v: [["Se smetti di allenarti il muscolo diventa grasso.", false, "Sono due tessuti diversi. Il muscolo si riduce, il grasso può aumentare, ma uno non si trasforma nell'altro."], ["Un muscolo più grosso è di solito anche più forte.", true, "A parità di allenamento sì, perché ha più filamenti che tirano. Ma conta molto anche il comando nervoso."], ["Se non hai dolore il giorno dopo, l'allenamento non è servito.", false, "Il dolore dice che lo stimolo era nuovo, non che era efficace. Gli atleti allenati migliorano quasi senza dolore."], ["Il quadricipite lavora anche quando scendi le scale.", true, "Frena il corpo con una contrazione eccentrica."]],
      sp: "Per ogni frase prova a dire anche *perché*, usando le parole sarcomero, fibra, eccentrica, unità motoria. Se riesci a spiegare il perché, la sai davvero." },

    { t: "chiudi", h: "Perché la discesa fa più male della salita", fig: "mu-doms", cap: "Il picco arriva tra il primo e il terzo giorno",
      p: ["In discesa il quadricipite **frena**: lavora in modo eccentrico, a ogni passo.", "Poche fibre reggono molta forza e subiscono piccoli danni. Segue un'infiammazione, che si sente dopo uno o due giorni.", "L'acido lattico non c'entra: dopo un'ora non c'è più."],
      sp: "Rileggi la tua ipotesi iniziale. Che cosa avevi già intuito? Che cosa cambieresti? Prova a riscrivere la risposta in tre righe usando le parole *eccentrica*, *fibre*, *infiammazione*." },

    { t: "fine", h: "Sei cose da ricordare", l: ["Il muscolo può essere scheletrico, cardiaco o liscio. Solo il primo obbedisce alla volontà.", "Muscolo, fascio, fibra, miofibrilla, sarcomero: ogni livello contiene il successivo.", "Nella contrazione actina e miosina scorrono, grazie a calcio e ATP.", "Un muscolo sa solo tirare: servono agonista e antagonista.", "Eccentrica frena, isometrica tiene, concentrica spinge.", "La forza si dosa con il numero di unità motorie e con il ritmo degli impulsi."],
      sp: "Copri lo schermo e prova a dirle a voce alta. Quelle che non ti vengono sono le slide da rivedere domani, non subito: ricordare dopo una notte vale di più che rileggere." },

    { t: "fonti", h: "Fonti", l: ["I. Janssen e altri, «Skeletal muscle mass and distribution in 468 men and women aged 18-88 yr», Journal of Applied Physiology, 2000. doi 10.1152/jappl.2000.89.1.81", "K. Cheung, P. Hume, L. Maxwell, «Delayed onset muscle soreness», Sports Medicine, 2003. doi 10.2165/00007256-200333020-00005", "S. Trappe e altri, «Skeletal muscle signature of a champion sprint runner», Journal of Applied Physiology, 2015. doi 10.1152/japplphysiol.00037.2015", "K. Bathgate e altri, «Muscle health and performance in monozygotic twins with 30 years of discordant exercise habits», European Journal of Applied Physiology, 2018. doi 10.1007/s00421-018-3943-7", "O. Seynnes e altri, «Early skeletal muscle hypertrophy and architectural changes», Journal of Applied Physiology, 2007. doi 10.1152/japplphysiol.00789.2006", "N. van Dyk e altri, «Including the Nordic hamstring exercise in injury prevention programmes halves the rate of hamstring injuries», British Journal of Sports Medicine, 2019. doi 10.1136/bjsports-2018-100045", "E. N. Marieb, S. M. Keller, Il corpo umano, Zanichelli."] }
  ]
};
