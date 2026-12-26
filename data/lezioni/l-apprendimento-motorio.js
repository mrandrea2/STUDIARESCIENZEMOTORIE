/* L'apprendimento motorio. Fonti: manuale e materiali del prof. Bertelli e opere citate nell'ultima slide. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["l-apprendimento-motorio"] = {
  v: 2,
  titolo: "Come si impara un gesto",
  sottotitolo: "Perché in allenamento riesce e in partita no, e che cosa fare",
  slides: [
    { t: "cover", fig: "am-cover", alt: "Una persona tira a canestro: due tiri sbagliati e uno che entra" },

    { t: "apri", h: "Perché in allenamento il gesto riesce e in partita no?", p: ["Dieci servizi di fila nello stesso angolo, l'allenatore che corregge ogni lancio: ne entrano nove.", "Tre giorni dopo, senza suggerimenti, ne entrano quattro. Che cosa misuravano quei nove?"],
      sp: "È l'esempio che apre il capitolo sull'apprendimento nel manuale del prof. Bertelli. La risposta istintiva è «ansia», e un po' c'entra. Ma il problema vero era già lì in allenamento, solo che nessuno lo vedeva. Alla fine della lezione saprai riconoscere una pratica che illude da una che insegna, e potrai usarla per lo sport, per uno strumento e perfino per studiare." },

    { t: "prova", min: 8, h: "La mano sbagliata", l: ["Scrivi il tuo nome dieci volte con la mano che **non** usi mai.", "Segna quanto tempo impieghi alla prima e alla decima volta.", "Confronta la prima e l'ultima firma: che cosa è cambiato?", "Tieni il foglio: lo rifarai alla prossima lezione, **senza riprovare**."],
      os: ["Il tempo cala moltissimo nelle prime prove, poi sempre meno.", "La firma storta è comunque la **tua**: la forma si riconosce.", "Quanto resta tra una settimana ti dirà quanto hai **imparato** davvero."],
      sp: "Due indizi importanti. Primo: miglioriamo in fretta all'inizio e lentamente dopo, in qualsiasi abilità. Secondo: se la forma della firma è la stessa con una mano che non ha mai scritto, il gesto non è conservato nei muscoli della mano destra. È conservato da qualche parte più in alto, come un progetto che muscoli diversi possono eseguire." },

    { t: "graf", h: "Prestazione non è apprendimento", fig: "am-due", g: 1,
      l: [["Alla fine della lezione", "sembra più brava Ada."], ["Tre giorni dopo", "ha imparato di più Leo."], ["L'apprendimento", "è un cambiamento **relativamente stabile**."]],
      sp: "La prestazione è quello che vedi adesso. L'apprendimento è quello che resta, e non si vede: si deduce. Durante la seduta ci sono aiuti che poi spariscono: ripetizioni ravvicinate, correzioni continue, nessuna pressione. Per misurare davvero servono due prove. La **ritenzione**: rifare il gesto dopo giorni, senza aiuti. Il **transfer**: farlo in una situazione nuova, per esempio con un avversario." },

    { t: "quiz", h: "Quale prova dice se una classe ha imparato davvero il palleggio?",
      o: ["Contare i palleggi riusciti alla fine della stessa lezione", "Chiedere a ognuno di spiegare a voce la tecnica corretta", "Provare dopo una settimana, senza aiuti e in gioco", "Far ripetere il gesto subito dopo la dimostrazione"], ok: 2,
      pq: "La prova **dopo giorni** (ritenzione) e **in gioco** (transfer) misura ciò che è rimasto. Le altre misurano la prestazione del momento o la conoscenza a parole, che è un'altra cosa.",
      sp: "Saper spiegare e saper fare usano memorie diverse. La **dichiarativa** contiene ciò che sai dire, come la formula del VO₂max; la **procedurale** ciò che sai fare, come andare in bici. La seconda è molto resistente: dopo anni senza bici ti basta un minuto. Ma si costruisce solo facendo, e si consolida durante il sonno." },

    { h: "Due modi di guidare un gesto", fig: "am-anelli", g: 1,
      l: [["Anello aperto:", "tutto è deciso prima. Battuta, pugno, smash."], ["Anello chiuso:", "i sensi tornano indietro e correggono. Trave, scrittura lenta."]],
      sp: "Quasi tutti i gesti sportivi li combinano. Nella schiacciata la rincorsa è ad anello chiuso, si aggiusta mentre corri; il colpo è ad anello aperto, una volta partito va. Capire dove passa il confine cambia il modo di correggere: è inutile dire «allunga il braccio» mentre il braccio sta già andando. Il consiglio serve per la prova dopo." },

    { t: "graf", h: "Sotto due decimi non si corregge", fig: "am-tempo", g: 1, cap: "Durata indicativa di alcuni gesti",
      l: [["Un'informazione visiva", "impiega circa 200 millesimi per diventare correzione."], ["Un pugno", "è già finito."]],
      sp: "Il numero viene da ciò che avete visto con il sistema nervoso: vedere, decidere e mandare l'ordine richiede tempo. Per i gesti rapidi quindi la correzione può arrivare solo **dopo**, nel tentativo successivo. È il motivo per cui il servizio nel tennis si allena soprattutto prima del colpo: posizione, lancio di palla, ritmo. Se la preparazione è giusta, il resto viene da sé." },

    { t: "passi", h: "Tre modi di spiegare come si impara", v: [["Adams, 1971", "Si confronta il gesto con il ricordo di come deve sentirsi, e si riduce l'errore."], ["Schmidt, 1975", "In memoria c'è un programma generale, più le regole per adattarlo."], ["Approccio ecologico", "Il gesto emerge dall'incontro tra persona, compito e ambiente."]],
      sp: "Le teorie non sono una moda che cancella la precedente: ognuna spiega bene qualcosa. Adams funziona per i movimenti lenti, ma se ogni gesto avesse la sua traccia servirebbe una memoria infinita. Schmidt risolve il problema con pochi programmi e tanti parametri. L'approccio ecologico, nato dalle idee di Bernstein, Gibson e Newell, fa notare che non esiste un solo gesto giusto uguale per tutti." },

    { h: "La stessa firma, muscoli diversi", fig: "am-firma", g: 1, cap: "Il programma motorio generalizzato di Schmidt",
      l: [["Resta uguale:", "ordine delle fasi, ritmo interno, proporzioni di forza."], ["Può cambiare:", "durata, forza totale, parte del corpo."]],
      sp: "Puoi firmare con la penna, con il gesso, perfino con il piede sulla sabbia. Cambiano muscoli e dimensioni, non la struttura. Schmidt chiama **parametri** le cose che si regolano, come il volume di una canzone. Da qui una conseguenza pratica: se in allenamento tiri sempre dalla stessa distanza, la regola che lega forza e distanza non si forma. Bisogna **variare**." },

    { h: "Cambia il compito, cambia il gesto", fig: "am-vincoli", g: 1, cap: "I tre vincoli di Newell",
      l: [["L'insegnante", "non spiega tutto: modifica un vincolo e lascia cercare."], ["Esempio:", "palla leggera, campo piccolo e rete bassa fanno nascere il palleggio."]],
      sp: "Vincolo non significa divieto: è una condizione che rende più probabile una soluzione. L'ambiente **suggerisce** le azioni, idea che Gibson chiamava *affordance*: uno spazio libero invita a correre, un compagno smarcato a passare. Attenzione all'errore opposto: approccio ecologico non vuol dire lasciar fare. Il vincolo giusto va progettato con cura, e se non funziona si cambia." },

    { t: "tab", h: "Una lezione di palleggio, tre teorie", th: ["Teoria", "Che cosa fa l'insegnante", "Quando conviene"], r: [["Adams", "mostra il modello, fa ripetere e confrontare", "gesti lenti, prime prove"], ["Schmidt", "fa variare distanza, altezza, velocità", "quando la forma c'è già"], ["Ecologica", "cambia rete, palla, campo, regole", "quando serve leggere il gioco"]],
      sp: "Un buon insegnante le usa tutte e tre, spesso nella stessa ora. La sequenza più comune si chiama **globale, analitico, globale**: si parte dal gioco, si individua una difficoltà, la si isola per pochi minuti e si **torna al gioco** per vedere se è cambiata. Il passaggio decisivo è l'ultimo: un gesto che riesce senza avversario potrebbe riuscire proprio perché manca l'avversario." },

    { t: "graf", h: "Tre fasi, e una testa che si libera", fig: "am-fasi", g: 1, cap: "Schema delle fasi di Fitts e Posner, 1967",
      l: [["Cognitiva:", "pensi a tutto, sbagli molto."], ["Associativa:", "colleghi le parti, gli errori calano."], ["Autonoma:", "il gesto va da solo."]],
      sp: "Meinel e Schnabel descrivono lo stesso cammino guardando il movimento: coordinazione grezza, fine, disponibilità variabile. Le avete viste in terza. Nella prima fase l'attenzione è tutta occupata, quindi dieci consigli insieme non aiutano: la memoria a breve termine ne trattiene tre o quattro. Uno solo per volta. Nell'ultima fase è il contrario: pensare troppo al gesto può rovinarlo, come succede sotto pressione." },

    { h: "Prima si blocca, poi si scioglie", fig: "am-gradi", g: 1, cap: "I gradi di libertà secondo Bernstein",
      l: [["Il corpo", "ha più di 200 articolazioni: troppe da controllare insieme."], ["Il principiante", "ne congela molte."], ["L'esperto", "le libera e sfrutta slancio ed elasticità."]],
      sp: "Guarda un compagno alla prima lezione di pattini: gambe rigide, braccia larghe, busto bloccato. Non è goffaggine, è una strategia intelligente: meno cose si muovono, meno cose da controllare. Dirgli «rilassati» serve a poco. Con la pratica le articolazioni si sbloccano da sole. Nikolaj Bernstein lo scoprì negli anni Venti filmando operai che usavano il martello: la mano faceva ogni volta una strada diversa, il colpo arrivava sempre lì." },

    { t: "graf", h: "Si impara a salti, non in linea retta", fig: "am-curva", g: 1,
      l: [["All'inizio", "ogni prova aggiunge molto."], ["Il plateau", "è un periodo in cui sembra di non migliorare."], ["Spesso", "si riparte cambiando qualcosa."]],
      sp: "Chi fa sport conosce bene il plateau, ed è il momento in cui si smette. A volte sotto la superficie il gesto si sta riorganizzando; altre volte la pratica è diventata troppo comoda. Le strade per uscirne: un obiettivo nuovo, un esercizio più difficile, un po' di riposo, uno sguardo esterno. Anche il recupero conta: dopo una pausa di qualche giorno certi gesti riescono meglio, perché la stanchezza che li copriva se n'è andata." },

    { h: "Ordine o disordine?", fig: "am-blocchi", g: 1, cap: "Stesse ripetizioni, ordine diverso",
      l: [["Interferenza contestuale:", "alternare gesti diversi costringe a **ricostruire** ogni volta."], ["Durante la seduta", "si sbaglia di più."]],
      sp: "A blocchi, dalla seconda ripetizione in poi non stai più decidendo niente: rifai quello che hai appena fatto. In ordine casuale ogni volta devi chiederti quale gesto serve e con quale forza, esattamente come in partita. È una **difficoltà desiderabile**: rallenta adesso e rende dopo. Chi è alle primissime prove però parte meglio a blocchi: prima si costruisce la forma, poi si mescola." },

    { t: "graf", h: "Trenta giocatori di baseball", fig: "am-baseball", g: 1, cap: "Dodici sedute extra di battuta, tre gruppi", src: "K. G. Hall e altri, Perceptual and Motor Skills, 1994",
      l: [["Stessi lanci,", "stesso numero, stessa durata."], ["Cambiava solo l'ordine:", "chi li riceveva mescolati è migliorato più del doppio."]],
      sp: "I lanciatori usavano tre tipi di palla. Un gruppo ne riceveva quindici uguali, poi altre quindici, poi altre quindici: allenamento ordinato e soddisfacente. L'altro non sapeva mai quale sarebbe arrivata, e sbagliava di più. Alla prova finale il secondo ha stravinto. Erano giocatori universitari già bravi, non principianti: è un dettaglio importante per capire a chi si applica." },

    { t: "graf", h: "Ma funziona sempre?", fig: "am-dubbio", g: 1, cap: "Dimensione dell'effetto: 0,2 è piccolo, 0,5 medio, 0,8 grande", src: "S. H. Czyż e altri, 2024: 34 studi",
      l: [["In laboratorio", "l'effetto è chiaro."], ["Sul campo", "è più piccolo e non sicuro."], ["Nei più giovani", "è quasi nullo."]],
      sp: "Un solo studio bellissimo non basta: per questo si mettono insieme tutti quelli esistenti. Il risultato è più prudente di quanto si legga in giro. Con bambini e ragazzi alle prime armi mescolare tutto subito non porta vantaggi evidenti. La regola di buon senso: comincia semplice, e quando il gesto riesce otto volte su dieci aggiungi varietà. È anche un buon esempio di come lavora la scienza." },

    { h: "Poco e spesso", fig: "am-distribuita", g: 1,
      l: [["Pratica distribuita:", "più sedute brevi."], ["Tra una e l'altra", "il cervello **consolida**, soprattutto nel sonno."]],
      sp: "Due ore di fila stancano, e le ultime ripetizioni si fanno male. Mezz'ora per quattro giorni dà quattro notti di consolidamento invece di una. Vale per il servizio, per la chitarra e per la verifica di storia: è lo stesso principio dello studio distribuito, che trovi nel metodo di studio del sito. Dieci minuti di pratica a casa tra una lezione e l'altra valgono più di quanto sembri." },

    { t: "conf", h: "Due tipi di correzione", c: [{ h: "Conoscenza del risultato", l: ["Dice **dove** è finita", "«Lunga di mezzo metro»", "Spesso la vedi da solo"] }, { h: "Conoscenza della prestazione", l: ["Dice **come** l'hai fatto", "«Eri fermo sui talloni»", "Serve qualcuno che guarda, o un video"] }],
      sp: "Si chiama **feedback estrinseco**, perché viene da fuori. Quello **intrinseco** sono le tue sensazioni, ed è il più importante, perché in partita è l'unico che resta. «Bravo, così!» fa piacere ma non informa. Meglio una domanda: «Che cosa hai cambiato nell'ultimo passo?». Chi risponde impara a leggere le proprie sensazioni e a correggersi da solo." },

    { h: "Troppo aiuto fa male", fig: "am-feedback", g: 1,
      l: [["Correggere sempre", "migliora la prestazione di oggi."], ["Correggere meno", "migliora quella di domani."], ["Prima di parlare:", "aspetta qualche secondo e chiedi «secondo te?»."]],
      sp: "È il caso dei nove servizi: l'allenatore correggeva ogni lancio, e il giocatore si appoggiava alla sua voce invece che alle proprie sensazioni. Come le rotelle della bici: utili per partire, dannose se restano per sempre. La soluzione è toglierle un po' alla volta. Non significa non dire niente: nelle lezioni di educazione fisica un feedback è quasi sempre meglio di nessun feedback." },

    { h: "Dove metti l'attenzione", fig: "am-focus", g: 1, src: "L. K. Chua e altri, 2021: 73 studi sulla prestazione, 40 sull'apprendimento",
      l: [["Focus interno:", "«piega il polso»."], ["Focus esterno:", "«manda la palla sopra il ferro»."], ["Il secondo", "funziona meglio, a ogni età e livello."]],
      sp: "Pensare al proprio corpo disturba i meccanismi automatici, che lavorano meglio se lasciati in pace. Il vantaggio è più evidente dopo qualche giorno che subito, e gli elettromiografi mostrano muscoli che si attivano in modo più economico. Aiutano anche le **analogie**: «metti la palla su uno scaffale alto» riassume cinque istruzioni in un'immagine. Provate a riscrivere così l'ultima correzione che avete ricevuto." },

    { t: "graf", h: "Allenarsi con la testa", fig: "am-mente", g: 1, cap: "Quindici minuti al giorno per dodici settimane", src: "V. K. Ranganathan e altri, 2004",
      l: [["Immaginare", "ha aumentato la forza **senza muovere il dito**."], ["Non sostituisce", "la pratica vera: la affianca."]],
      sp: "Il muscolo non era cresciuto: era il cervello che aveva imparato a comandarlo meglio. Lo studio riguardava pochi volontari e un dito, quindi niente promesse esagerate. Funziona anche **osservare**: guardare un gesto attiva in parte le stesse aree che servono a farlo, come scoprì a Parma il gruppo di Giacomo Rizzolatti con i neuroni specchio. E un compagno che sbaglia e si corregge insegna quanto un campione." },

    { t: "tab", h: "Quando un gesto ne aiuta un altro", th: ["Transfer", "Che cosa succede", "Esempio"], r: [["Positivo", "il gesto noto aiuta quello nuovo", "lancio della palla e servizio nel tennis"], ["Negativo", "il gesto noto disturba", "tennis e polso nel badminton"], ["Bilaterale", "una mano insegna un po' all'altra", "firma, palleggio con la sinistra"]],
      sp: "Conoscerlo serve a decidere l'ordine in cui si insegnano le cose: prima i gesti con elementi in comune, separati nel tempo quelli che si confondono. Il transfer bilaterale è la sorpresa della prova iniziale: la mano che non scrive mai non parte da zero. Per questo chi ha un braccio ingessato può continuare ad allenare l'altro, e perde meno." },

    { t: "graf", h: "Diecimila ore non bastano, e forse non servono", fig: "am-pratica", g: 1, src: "B. N. Macnamara e altri, 2016",
      l: [["La pratica conta,", "ma spiega solo una parte."], ["Tra i campioni", "quasi nulla: si allenano **tutti** tantissimo."]],
      sp: "La regola delle diecimila ore viene da un libro di successo che semplificava uno studio su violinisti. In quello sui giocatori di sport diversi, la quantità di pratica mirata spiegava il 18 per cento delle differenze. Il resto dipende da genetica, età, allenatore, salute, motivazione, occasioni. Non è una brutta notizia: significa che conta **come** ti alleni, e che non devi confrontare le tue ore con quelle degli altri." },

    { t: "caso", h: "«Gli esercizi misti non funzionano»", p: "Un'allenatrice di pallavolo under 17 prova una settimana di esercizi mescolati: servizio, ricezione e palleggio in ordine sempre diverso. Alla fine dell'allenamento gli errori sono aumentati del 30 per cento. Dice: «Torniamo alle file da venti, almeno così li vedo riuscire».",
      l: ["Che cosa sta misurando?", "Quale prova le proponi per decidere?", "Per chi avrebbe ragione lei?"],
      a: "Sta misurando la **prestazione** del momento, che con la pratica mista peggiora sempre. Per decidere serve una prova di **ritenzione** dopo qualche giorno, uguale per due gruppi, senza aiuti e possibilmente in gioco. Potrebbe però avere ragione lei per le atlete alle **primissime** armi: finché il gesto non ha una forma conviene lavorare a blocchi, e nei giovani il vantaggio del mescolare è piccolo. Soluzione intermedia: dieci minuti a blocchi, poi si mescola.",
      sp: "Notate che non le abbiamo dato torto: le abbiamo proposto una misura migliore. È un modo utile di discutere, anche fuori dalla palestra. E notate un'altra cosa: gli esercizi in cui tutto riesce fanno sentire bravi sia l'allievo sia l'insegnante, e per questo sono difficili da abbandonare. Se durante la seduta non si sbaglia mai, probabilmente non si sta imparando nulla di nuovo." },

    { t: "miti", h: "Vero o falso", v: [["Se in allenamento riesce, l'ho imparato", false, "Può essere solo prestazione. Si verifica dopo giorni e in condizioni nuove."], ["Bisogna correggere ogni errore subito", false, "Un feedback continuo crea dipendenza. Meglio dosarlo e far riflettere."], ["Servono diecimila ore per diventare bravi", false, "È una semplificazione. Contano la qualità della pratica e molti altri fattori."], ["Si può migliorare un gesto anche immaginandolo", true, "Un po' sì. Ma la pratica vera funziona di più, e insieme meglio ancora."], ["Un gesto automatico non si può più cambiare", false, "Si può, ma costa: all'inizio si peggiora, perché bisogna tornare a pensarci."]],
      sp: "L'ultima frase riguarda chi deve correggere un errore vecchio, per esempio un servizio imparato male da piccolo. Funziona ma richiede pazienza: per qualche settimana il gesto peggiora. Conviene farlo lontano dalle gare, a velocità ridotta, esagerando la correzione. Ed è un buon motivo per imparare bene la prima volta, senza fretta." },

    { t: "chiudi", h: "Allora, che cosa misuravano i nove servizi?", fig: "am-due", cap: "La prestazione inganna, il tempo rivela",
      p: ["Una **prestazione** in condizioni facili: stesso punto, stesso gesto, correzione continua.", "In partita cambiano distanza, tempo e pressione, e il gesto va **ricostruito** da capo.", "Se in allenamento non hai mai dovuto adattarlo né scegliere, in gara ti manca proprio quella parte.", "Rimedio: **varia, distribuisci, riduci gli aiuti, verifica dopo qualche giorno**."],
      sp: "Alla prossima lezione ricordati di rifare la firma con l'altra mano, senza esserti esercitato: vedrai quanta parte di quel miglioramento è rimasta. Poi pensa all'ultima abilità che hai imparato bene, qualunque sia. Scommetto che l'hai provata in tanti posti, in tanti giorni diversi, e spesso senza nessuno che ti correggesse." },

    { t: "fine", h: "Sei cose da ricordare", l: ["Apprendere è un cambiamento relativamente stabile. Si verifica con ritenzione e transfer.", "Anello aperto per i gesti rapidi, anello chiuso per quelli lenti.", "Adams: confronto con il ricordo. Schmidt: programma generalizzato e parametri. Ecologico: vincoli.", "Fasi: cognitiva, associativa, autonoma. Prima si bloccano i gradi di libertà, poi si liberano.", "Pratica variata e distribuita. Casuale quando la forma c'è già.", "Feedback dosato, focus esterno, immaginazione come aiuto."],
      sp: "Per ripassare scegli un gesto che sai fare molto bene e uno che non sai fare. Per il primo racconta come l'hai imparato usando le parole della lezione. Per il secondo scrivi un piano di quattro sedute da venti minuti: ordine degli esercizi, quando varierai, che feedback chiederai e quando farai la prova di ritenzione." },

    { t: "fonti", h: "Fonti", l: ["A. Bertelli, Metodologia dell'allenamento, manuale di studio, Liceo Galilei, 2026: capitolo su coordinazione e apprendimento motorio.", "R. A. Schmidt, T. D. Lee, Controllo motorio e apprendimento, Calzetti Mariucci. K. Meinel, G. Schnabel, Teoria del movimento.", "K. G. Hall e altri, 1994, pratica casuale nel baseball. doi 10.1177/003151259407800331", "S. H. Czyż e altri, 2024, revisione sull'interferenza contestuale. doi 10.3389/fpsyg.2024.1377122", "L. K. Chua e altri, 2021, focus esterno. doi 10.1037/bul0000335", "V. K. Ranganathan e altri, 2004, allenamento mentale. doi 10.1016/j.neuropsychologia.2003.11.018", "B. N. Macnamara e altri, 2016, quanto conta la pratica. doi 10.1177/1745691616635591"] }
  ]
};
