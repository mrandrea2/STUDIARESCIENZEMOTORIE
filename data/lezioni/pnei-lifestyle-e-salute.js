/* PNEI, stile di vita e salute. Fonti: materiali del prof. Bertelli e opere citate nell'ultima slide. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["pnei-lifestyle-e-salute"] = {
  v: 2,
  titolo: "Mente e corpo: un'unica rete",
  sottotitolo: "Come pensieri, nervi, ormoni e difese si parlano, e che cosa puoi fare tu",
  slides: [
    { t: "cover", fig: "pn-cover", alt: "Tre cerchi che si sovrappongono: un cervello, una goccia di sangue, un anticorpo" },

    { t: "apri", h: "Perché ci si ammala proprio dopo un periodo difficile?", p: ["Finiscono le verifiche, arrivano le vacanze, e ti viene il raffreddore.", "Il virus c'era anche prima. Che cosa è cambiato?"],
      sp: "Per molto tempo la medicina ha studiato cervello, ormoni e difese in reparti separati, e questa domanda sembrava una curiosità da nonne. Negli ultimi cinquant'anni si è scoperto che i tre sistemi si scambiano messaggi in continuazione. In questa lezione li mettiamo insieme: ti servirà tutto quello che hai studiato su sistema nervoso, endocrino e immunitario." },

    { t: "prova", min: 6, h: "Due minuti di calcoli, due di respiro", l: ["Seduto, conta i battiti per 30 secondi e raddoppia.", "Un compagno ti fa sottrarre 7 a voce alta partendo da 200, il più in fretta possibile, per un minuto. Riconta subito.", "Ora respira piano: 5 secondi dentro, 5 fuori, per due minuti. Riconta."],
      os: ["Con i calcoli il cuore accelera, anche se sei rimasto seduto.", "Con il respiro lento rallenta, spesso sotto il valore di partenza.", "In nessuno dei due casi i muscoli avevano bisogno di più ossigeno."],
      sp: "Un pensiero ha accelerato il cuore, un respiro lo ha rallentato: hai visto la rete lavorare in entrambe le direzioni. La sottrazione a voce alta non è scelta a caso: è uno dei compiti usati nei laboratori di tutto il mondo per provocare uno stress breve e innocuo. Se a qualcuno gira la testa durante il respiro lento, sta respirando troppo a fondo: meno aria, stesso ritmo." },

    { h: "Una rete, non tre reparti", fig: "pn-rete", g: 1,
      l: [["PNEI:", "psico-neuro-endocrino-immunologia."], ["Tre famiglie di messaggeri:", "neurotrasmettitori, ormoni, **citochine**."], ["Ogni sistema", "ha recettori per i messaggi degli altri."]],
      sp: "Il nome è lungo ma basta smontarlo: psiche, nervi, ormoni, difese. Le frecce vanno in entrambi i sensi, ed è questa la vera novità. Un linfocita ha recettori per l'adrenalina e per il cortisolo; un neurone ha recettori per le citochine. Significa che un'emozione può cambiare il comportamento di un globulo bianco, e che un'infezione può cambiare il tuo umore." },

    { t: "conf", h: "Un esperimento nato per caso", c: [{ h: "1975, Ader e Cohen", l: ["Danno a dei topi da laboratorio acqua dolce insieme a un farmaco che abbassa le difese", "Poi danno solo acqua dolce, senza farmaco"] }, { h: "Il risultato", l: ["Le difese si abbassano lo stesso", "Il sistema immunitario ha **imparato** un'associazione", "Quindi il cervello gli parla"] }],
      sp: "Lo psicologo Robert Ader studiava il gusto, non le difese. Si accorse che gli animali che bevevano più acqua dolce si ammalavano di più, e non capiva perché. Con l'immunologo Nicholas Cohen dimostrò che si trattava di un apprendimento, come il cane di Pavlov che sbava al suono della campanella. Molti colleghi non ci credettero: secondo i manuali dell'epoca il sistema immunitario lavorava da solo." },

    { h: "Quando sono le difese a parlare alla mente", l: [["Hai l'influenza:", "sonno, niente fame, nessuna voglia di vedere gente."], ["Non è solo debolezza:", "le **citochine** hanno raggiunto il cervello."], ["A che cosa serve:", "risparmi energia e contagi meno persone."]],
      sp: "Gli studiosi lo chiamano comportamento di malattia, e si osserva anche negli animali. Ti è già capitato, in piccolo, il giorno dopo un vaccino. È utile saperlo per due motivi: quando stai male non devi sentirti pigro, e quando un compagno torna dopo una lunga influenza la voglia può arrivare dopo la guarigione. In alcune persone un'infiammazione che dura mesi può contribuire a un umore basso." },

    { h: "Due strade per dare l'allarme", fig: "pn-strade", g: 1,
      l: [["Veloce:", "i nervi del simpatico, l'adrenalina."], ["Lenta:", "ipotalamo, ipofisi, surrene. Il cortisolo."], ["La seconda", "sostiene la prima e poi la spegne."]],
      sp: "La strada lenta si chiama **asse HPA**, dalle iniziali inglesi di ipotalamo, ipofisi, surrene. L'ipotalamo libera CRH, l'ipofisi ACTH, le surrenali cortisolo: è lo stesso schema a tre piani visto con la tiroide, con lo stesso freno finale. Entrambe partono da una **valutazione**: il cervello decide se quello che hai davanti è un pericolo. Se non lo vede, niente allarme." },

    { t: "graf", h: "Uno spavento, minuto per minuto", fig: "pn-tempo", g: 1,
      l: [["Adrenalina:", "sale e scende in pochi minuti."], ["Cortisolo:", "il picco arriva quando lo spavento è già finito."], ["Dopo un'ora", "tutto è tornato come prima."]],
      sp: "Ecco perché dopo un quasi incidente in motorino ti tremano le gambe quando il pericolo è passato, e perché dopo una lite serale fatichi a dormire. La curva serve anche in campo: se una decisione arbitrale ti fa infuriare, il corpo impiega minuti a rientrare, non secondi. Meglio saperlo e prendersi il tempo, invece di pretendere di essere calmi subito." },

    { t: "graf", h: "Il problema non è lo stress, è non spegnerlo", fig: "pn-cronico", g: 1,
      l: [["Acuto:", "attenzione, forza, memoria. Poi si recupera."], ["Cronico:", "l'allarme resta acceso per settimane."], ["Il conto da pagare", "si chiama **carico allostatico**."]],
      sp: "Fu il medico Hans Selye, nel 1936, a prendere la parola «stress» dall'ingegneria e a usarla per il corpo. Un allenamento è stress: ti rovina un po', recuperi, diventi più forte. La curva blu è identica a quella della **supercompensazione**. Se togli il recupero la curva blu diventa rossa, e non importa se la causa è un carico troppo alto, un litigio che non finisce o sei verifiche in dieci giorni: il corpo somma tutto." },

    { t: "tab", h: "Che cosa cambia se dura settimane", th: ["Sistema", "Breve", "Lungo"], r: [["Sonno", "ti svegli pronto", "leggero, con risvegli"], ["Difese", "si mobilitano", "rispondono peggio"], ["Memoria", "ricordi meglio il fatto", "fatichi a concentrarti"], ["Cuore", "pompa di più", "pressione più alta"], ["Infiammazione", "si accende e si spegne", "resta accesa, bassa"]],
      sp: "Leggi la tabella per righe: la stessa reazione, utile in minuti, diventa un problema in mesi. L'**infiammazione di basso grado** è la più subdola perché non si sente, e accompagna molte malattie dell'età adulta. Non serve spaventarsi per una settimana pesante: contano mesi e anni. Ma le abitudini con cui affronti lo stress si imparano adesso." },

    { t: "graf", h: "Il raffreddore in albergo", fig: "pn-raffreddore", g: 1, cap: "S. Cohen e altri, 1991",
      l: [["Circa 400 volontari", "hanno ricevuto nel naso un virus del raffreddore."], ["Prima,", "un questionario aveva misurato il loro stress."], ["Più stress,", "più raffreddori: dal 27 al 47 per cento."]],
      sp: "I ricercatori hanno controllato età, fumo, alcol, sonno, alimentazione, perfino gli anticorpi già presenti: la differenza restava. Nota però l'altra metà del dato. Anche tra i più stressati, più della metà **non** si è raffreddata, e tra i più tranquilli uno su quattro sì. Lo stress sposta le probabilità, non decide il destino. È il modo giusto di leggere quasi tutti gli studi sulla salute." },

    { t: "graf", h: "Una ferita che aspetta gli esami", fig: "pn-ferite", g: 1, cap: "P. T. Marucha e altri, 1998",
      l: [["Studenti di odontoiatria:", "una feritina identica sul palato, due volte."], ["In vacanza e sotto esame:", "stessa persona, stessa ferita."], ["Sotto esame", "tre giorni in più per guarire."]],
      sp: "Il punto forte dello studio è che ognuno è confrontato con sé stesso: non si può dire che i più ansiosi erano diversi in partenza. Nessuno, proprio nessuno, è guarito più in fretta sotto esame. Gli studenti erano pochi, ma il risultato si è ripetuto in altre ricerche. Per chi fa sport la conseguenza è pratica: dopo un infortunio, tranquillità e sonno fanno parte della riabilitazione." },

    { t: "quiz", h: "«Ti sei ammalato perché pensi negativo.» Che cosa c'è di sbagliato?",
      o: ["Niente: i pensieri sono la causa principale delle malattie", "Lo stress non ha nessun rapporto con la salute", "Lo stress è uno di molti fattori, e nessuno ha colpa se si ammala", "I pensieri contano solo per le malattie mentali"], ok: 2,
      pq: "Genetica, microbi, ambiente, età e caso pesano quasi sempre di più. Dare a chi sta male la **colpa** della malattia è falso e fa soffrire due volte.",
      sp: "La PNEI è una scienza seria che viene spesso usata per vendere cose poco serie. Diffida di chi promette di guarire una malattia con l'atteggiamento giusto, o di chi sconsiglia le cure mediche. L'espressione corretta è «sposta le probabilità»: piccole differenze, utili per la prevenzione, mai una spiegazione per il singolo malato." },

    { h: "Il muscolo che manda messaggi", fig: "pn-muscolo", g: 1,
      l: [["Miochine:", "le sostanze liberate dal muscolo che lavora."], ["Exerchine:", "tutte quelle liberate con l'esercizio, da ogni organo."], ["Una di loro, l'IL-6,", "se viene dal muscolo **frena** l'infiammazione."]],
      sp: "Il termine «exerchine» è del 2016: è una scienza giovanissima e molti dettagli sono ancora da chiarire. Il caso dell'**IL-6** è istruttivo. Durante un'infezione è un segnale infiammatorio, dopo una corsa avvia una risposta che spegne. La stessa molecola cambia significato secondo chi la manda, per quanto tempo e insieme a che cosa. Come una parola in frasi diverse." },

    { t: "graf", h: "Muoversi e umore", fig: "pn-umore", g: 1, cap: "B. Singh e altri, 2023",
      l: [["97 revisioni,", "oltre mille esperimenti, 128 mila adulti."], ["L'effetto è medio:", "in una classe si noterebbe."], ["Vale", "per chi sta bene e per chi ha un disturbo."]],
      sp: "Un effetto di 0,4 o 0,5 significa, all'incirca, che una persona media del gruppo che si muove sta meglio di due terzi di chi non si muove. È un risultato importante, e insieme un limite: il movimento **affianca** le cure per ansia e depressione, non le sostituisce, e a chi sta male dire «vai a correre» non basta. Molte delle revisioni erano di qualità modesta, quindi il numero esatto può cambiare." },

    { t: "conto", h: "Il conto dello stress di una settimana", p: "Un modo semplice: sforzo percepito (da 0 a 10) per minuti di allenamento, più un voto da 0 a 10 per ogni giornata fuori dal campo.", f: "carico = sforzo × minuti", r: [["Quattro allenamenti da 90 minuti a 6", "4 × 540 = 2160"], ["Settimana normale, giornate a 3", "stress esterno 21"], ["Settimana di verifiche, giornate a 7", "stress esterno 49"], ["Stesso allenamento,", "più del doppio del resto"]], e: "Il corpo non legge l'agenda: somma. In quella settimana conviene **togliere**, non aggiungere.",
      sp: "I due numeri non si possono sommare tra loro perché hanno unità diverse, ma si possono guardare insieme. È ciò che fanno gli allenatori quando chiedono ogni mattina come hai dormito e come ti senti. Ridurre non vuol dire smettere: tre sedute da 30 minuti a intensità moderata aiutano sonno e memoria più di un altro pomeriggio sui libri." },

    { h: "Il telecomando: il respiro lento", fig: "pn-respiro", g: 1,
      l: [["Inspiri:", "il cuore accelera un po'."], ["Espiri:", "rallenta, grazie al **nervo vago**."], ["A sei respiri al minuto", "l'effetto è massimo per molte persone."]],
      sp: "È l'unica funzione automatica di cui puoi prendere il comando. Dirsi «stai calmo» raramente funziona, perché il messaggio parte dalla corteccia e l'allarme sta più in basso; il respiro invece passa dalla stessa porta dell'allarme. Una revisione di quindici studi trova più rilassamento, più prontezza, meno ansia. Allenalo quando sei tranquillo, cinque minuti al giorno: nel momento difficile userai quello che sai già fare." },

    { t: "passi", h: "Tre modi di respirare", v: [["Coerenza 5-5", "Cinque secondi dentro, cinque fuori, per cinque minuti. Per calmarsi e addormentarsi."], ["Quadrato 4-4-4-4", "Dentro, pausa, fuori, pausa. Aiuta a concentrarsi prima di una gara."], ["Espirazione lunga", "Quattro dentro, sei o otto fuori, tre volte. Tra un punto e l'altro."]],
      sp: "Una mano sulla pancia: deve muoversi quella, non le spalle. Aria dal naso, senza riempirsi fino in fondo. Se vengono formicolii o la testa gira stai respirando troppo: torna normale per un minuto. Chi soffre d'asma o di attacchi di panico può provare con calma, e fermarsi se le pause danno fastidio. Nessuna tecnica è magica: conta averne **una** ben allenata." },

    { h: "Di notte la rete fa manutenzione", l: [["Le difese", "consolidano i ricordi delle infezioni e dei vaccini."], ["Gli ormoni", "si rimettono in ritmo: cortisolo giù, GH e melatonina su."], ["Il cervello", "sistema quello che hai imparato."], ["Per te:", "**8-10 ore**, orari simili anche nel fine settimana."]],
      sp: "Il sonno è il punto della rete dove ogni intervento rende di più, perché agisce su tutti e tre i sistemi insieme. Tre mosse concrete: la sveglia alla stessa ora tutti i giorni, il telefono fuori dalla camera, la luce del mattino negli occhi. Se una notte va male non è un dramma: il corpo recupera. Il problema è quando diventa un'abitudine." },

    { h: "A tavola, senza ossessioni", l: [["Schema mediterraneo:", "verdura, legumi, frutta, cereali integrali, pesce, olio extravergine."], ["Fibre:", "nutrono il **microbiota**, che manda segnali al cervello."], ["Alcol e fumo:", "disturbano sonno, difese e umore insieme."]],
      sp: "Si parla molto di «dieta antinfiammatoria». In realtà è la cara dieta mediterranea, vista l'anno scorso: nessun alimento singolo spegne o accende l'infiammazione, conta l'insieme nel tempo. L'asse intestino-cervello esiste davvero, ma è studiato soprattutto negli animali: chi ti vende un probiotico per l'umore corre molto più avanti delle prove. Mangiare in compagnia, invece, fa bene due volte." },

    { t: "graf", h: "Le persone sono una medicina", fig: "pn-legami", g: 1, cap: "J. Holt-Lunstad e altri, 2010",
      l: [["148 studi,", "oltre 300 mila persone seguite in media sette anni e mezzo."], ["Chi ha legami forti", "ha il 50 per cento di possibilità in più di essere vivo alla fine."], ["Paragonabile", "ad altri grandi fattori di rischio."]],
      sp: "L'effetto è simile per età, sesso e stato di salute iniziale. Non conta quanti contatti hai sul telefono: conta sentire di avere qualcuno su cui contare, e che qualcuno conta su di te. Una squadra può esserlo. Se vedi un compagno che si isola da settimane, un messaggio o un invito non sono un'invadenza. A volte sono la cosa più utile che si possa fare." },

    { t: "caso", h: "Due mesi storti", p: "Giulia, 17 anni, cinque allenamenti a settimana. Da due mesi ha verifiche fitte, dorme sei ore, litiga in casa. Ha avuto tre raffreddori, rende meno e l'allenatore propone un allenamento in più «per sbloccarsi».", l: ["Quali nodi della rete sono sotto pressione?", "L'allenamento in più aiuta?", "Da dove cominceresti?"],
      a: "Sono coinvolti tutti: mente (scuola, casa), nervi e ormoni (sonno, cortisolo), difese (raffreddori). Un allenamento in più aggiunge carico a un sistema che non recupera. Si comincia dal **sonno** e si toglie una seduta per due settimane, spiegandolo all'allenatore. E si parla del resto: con un adulto di fiducia, con lo sportello di ascolto. Se dopo due o tre settimane non migliora, dal medico.",
      sp: "Il punto non è trovare un colpevole ma il nodo più facile da allentare. In una rete, se ne allenti uno si allentano anche gli altri: dormendo di più Giulia si ammala meno, rende meglio, litiga meno. Provate a immaginare anche il punto di vista dell'allenatore: vede solo il rendimento, il resto non glielo ha detto nessuno. Comunicare è parte dell'allenamento." },

    { h: "Quando non basta il respiro", l: [["Normale:", "essere tesi prima di una prova, avere una settimana no."], ["Da non ignorare:", "da più di **due settimane** dormi male, sei triste o in ansia, non ti piace più ciò che ti piaceva."], ["Con chi parlarne:", "un adulto di cui ti fidi, il medico, lo **sportello di ascolto** della scuola."]],
      sp: "Chiedere aiuto è una competenza, come chiamare il cambio quando sei stanco: chi lo fa per tempo torna in campo prima. Non serve avere un motivo «abbastanza grave» e non serve sapere già che cosa dire: «ultimamente non sto bene» è un ottimo inizio. Se è un amico a dirtelo, ascolta, non minimizzare, e non restare l'unico a saperlo: accompagnalo da un adulto." },

    { t: "miti", h: "Vero o falso?", v: [["Lo stress fa sempre male.", false, "Quello breve migliora attenzione e memoria. Fa male quando non finisce."], ["Il sistema nervoso e le difese comunicano davvero.", true, "I linfociti hanno recettori per adrenalina e cortisolo, i neuroni per le citochine."], ["Basta pensare positivo per non ammalarsi.", false, "Lo stress sposta un po' le probabilità. Contano molto di più altri fattori."], ["Durante le verifiche conviene smettere di fare sport.", false, "Conviene ridurre. Il movimento moderato aiuta sonno, umore e memoria."]],
      sp: "La terza frase merita attenzione perché sembra gentile e invece può far male: chi si ammala finisce per sentirsi in colpa. Una versione onesta potrebbe essere: «dormire, muoversi e avere buone relazioni riducono un po' il rischio di alcune malattie». Meno poetica, ma vera. Esercitati a riscrivere così gli slogan che trovi in rete." },

    { t: "chiudi", h: "Dopo le verifiche, il raffreddore", fig: "pn-rete", p: ["Per settimane la **mente** ha tenuto acceso l'allarme, gli **ormoni** hanno perso il ritmo, hai dormito poco.", "Le **difese** hanno risposto in modo meno preciso e il virus, che incontri comunque ogni inverno, ha trovato la porta socchiusa.", "Non è suggestione: sono messaggeri chimici che si possono misurare."],
      sp: "E perché proprio all'inizio delle vacanze? Su questo le prove sono poche: può darsi che i sintomi vengano coperti finché l'allarme è acceso, o che ci si accorga di stare male quando ci si ferma. Una buona risposta scientifica dice anche dove finisce quello che sappiamo. Quello che invece è chiaro è dove intervenire: prima, durante quelle settimane, non dopo." },

    { t: "fine", h: "Sei cose da ricordare", l: ["**PNEI**: mente, nervi, ormoni e difese sono un'unica rete, con messaggeri in comune.", "Due strade: **adrenalina** in secondi, **cortisolo** in decine di minuti.", "Lo stress **breve** aiuta. Quello **cronico** disturba sonno, difese, memoria.", "Il muscolo che lavora libera **miochine** ed exerchine: meno infiammazione, umore migliore.", "Sonno, movimento, relazioni, respiro lento: quattro leve concrete.", "Lo stress **sposta le probabilità**. Nessuno ha colpa se si ammala, e chiedere aiuto è una forza."],
      sp: "Per ripassare prendi il triangolo della rete e, per ogni freccia, trova un esempio dalla tua vita: verifica e battito, influenza e umore, corsa e sonno. Se hai sei esempi per sei frecce, hai fatto tuo l'argomento. In quinta ritroverai la stessa rete in gara, quando si parlerà di attivazione, pressione e concentrazione." },

    { t: "fonti", h: "Fonti e approfondimenti", l: ["A. Bertelli, materiali di lezione, Liceo Galilei, Verona.", "S. Cohen e altri, 1991, stress e raffreddore. doi 10.1056/NEJM199108293250903", "P. T. Marucha e altri, 1998, esami e ferite. doi 10.1097/00006842-199805000-00025", "J. Holt-Lunstad e altri, 2010, relazioni e salute. doi 10.1371/journal.pmed.1000316", "B. Singh e altri, 2023, attività fisica e umore. doi 10.1136/bjsports-2022-106195", "L. S. Chow e altri, 2022, exerchine. doi 10.1038/s41574-022-00641-2", "A. Zaccaro e altri, 2018, respiro lento. doi 10.3389/fnhum.2018.00353", "R. Ader, N. Cohen, 1975, Psychosomatic Medicine: difese e apprendimento.", "B. S. McEwen, 1998, New England Journal of Medicine: carico allostatico."] }
  ]
};
