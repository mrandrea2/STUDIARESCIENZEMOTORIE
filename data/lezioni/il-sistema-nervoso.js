/* Il sistema nervoso. Fonti: materiali del prof. Bertelli e opere citate nell'ultima slide. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["il-sistema-nervoso"] = {
  v: 2,
  titolo: "Il cervello in campo",
  sottotitolo: "Come decidi, come ti muovi e perché il cervello di oggi non è quello di ieri",
  slides: [
    { t: "cover", fig: "sn-cover", alt: "Una testa di profilo con il cervello colorato e i nervi che partono verso il corpo" },

    { t: "apri", h: "Come fai a togliere la mano da una pentola che scotta prima ancora di sentire il dolore?", p: ["Il braccio è già lontano, e solo dopo arriva «ahi».", "Se il cervello comanda i movimenti, come può la mano muoversi prima che il cervello lo sappia?"],
      sp: "C'è qualcosa che decide al posto tuo, e meno male. Per scoprire chi è bisogna capire come viaggiano i messaggi nel corpo, a che velocità e su quali strade. Misureremo la velocità dei nostri nervi con un cronometro, e alla fine vedremo che cosa succede al cervello quando impari, quando sei stanco e quando prendi un colpo." },

    { t: "prova", min: 10, h: "Misura la velocità dei tuoi nervi", l: ["Venti compagni in cerchio a occhi chiusi, ognuno con la mano **sulla caviglia** del vicino.", "Il primo stringe e fa partire il cronometro. Appena senti la stretta, stringi il successivo.", "Ripetete finché il tempo smette di migliorare, poi segnate il migliore.", "Rifate tutto con la mano **sulla spalla** del vicino."],
      os: ["Con la spalla il giro è più veloce, di solito di circa mezzo secondo.", "Il lavoro del cervello e della mano è identico nei due casi.", "Cambia solo la strada: dalla caviglia al cervello c'è oltre un metro in più."],
      sp: "Il trucco dell'esperimento è la sottrazione. Riconoscere la stretta, decidere e stringere richiede sempre lo stesso tempo, quindi la differenza tra le due prove dipende soltanto dal tratto di nervo in più. È lo stesso ragionamento con cui nell'Ottocento il fisico Hermann von Helmholtz misurò per primo la velocità dell'impulso, quando molti credevano che il pensiero fosse istantaneo." },

    { t: "conto", h: "Il risultato della classe", f: "velocità = strada in più ÷ tempo in più", r: [["Strada in più a persona", "1,2 m"], ["Per venti persone", "20 × 1,2 = 24 m"], ["Tempo in più", "0,45 s"], ["Velocità", "24 ÷ 0,45 = 53 m/s"]], e: "Circa **190 chilometri all'ora**. Veloce, ma non istantaneo.",
      sp: "I numeri sono un esempio: sostituiscili con i vostri. Se ottenete valori strani, per esempio 200 metri al secondo, qualcuno ha anticipato la stretta. Nota quanto conta avere tante persone: su una sola la differenza sarebbe di due centesimi di secondo, impossibile da misurare a mano. Moltiplicando per venti l'errore del cronometro pesa molto meno, come avete visto parlando dei test." },

    { h: "Un centro che decide, una periferia che collega", fig: "sn-mappa", g: 1,
      l: [["SNC:", "encefalo e midollo spinale. Elabora e decide."], ["SNP:", "i nervi. Portano informazioni e ordini."], ["Autonomo:", "cuore, respiro, digestione, senza chiedere permesso."]],
      sp: "La divisione segue il lavoro, non la posizione: un nervo della schiena può contenere insieme fibre che sentono, fibre che muovono e fibre che regolano un organo. Per orientarti chiediti due cose: dove si **decide** (centro) e dove si **trasporta** (periferia). E poi: posso controllarlo se voglio? Se sì, è il somatico. Il respiro è un caso speciale: va da solo, ma puoi prenderne il comando." },

    { h: "Una cellula fatta per parlare", fig: "sn-neurone", g: 1, cap: "Il neurone",
      l: [["Riceve", "con i **dendriti**."], ["Somma", "nel **corpo cellulare**."], ["Trasmette", "lungo l'**assone**, che può superare il metro."]],
      sp: "Nel cervello ce ne sono circa **86 miliardi**. Il numero viene da una ricercatrice brasiliana che ha sciolto dei cervelli in una specie di zuppa e ha contato i nuclei: prima si ripeteva cento miliardi senza che nessuno avesse controllato. Si distinguono neuroni **sensitivi**, che portano informazioni al centro, **motori**, che comandano i muscoli, e **interneuroni**, che collegano gli altri." },

    { t: "graf", h: "Un impulso è sempre uguale", fig: "sn-potenziale", g: 1, cap: "Il potenziale d'azione",
      l: [["A riposo:", "dentro la cellula ci sono **−70 millivolt**."], ["Sopra la soglia:", "entra sodio, la carica si inverte."], ["Poi:", "esce potassio e si torna a riposo."]],
      sp: "Funziona come una fila di tessere del domino: o cade o non cade, non esiste un impulso a metà. Allora come distingui una carezza da una stretta? Dal **numero** di impulsi al secondo e da quante fibre si attivano. Dopo ogni impulso c'è un attimo in cui la cellula non può ripartire: serve a far viaggiare il messaggio in una sola direzione. Una pompa, consumando ATP, rimette a posto sodio e potassio." },

    { t: "graf", h: "La mielina fa la differenza", fig: "sn-velocita", g: 1, cap: "Velocità di alcune fibre nervose, valori tipici",
      l: [["La mielina", "isola l'assone a tratti e l'impulso **salta** da uno all'altro."], ["Il dolore lento", "viaggia senza mielina."], ["Dal piede al cervello", "15 millesimi di secondo oppure un secondo e mezzo."]],
      sp: "Hai mai sbattuto il mignolo del piede? Senti subito il contatto, e solo un attimo dopo arriva il dolore vero, sordo e lungo: sono due messaggi partiti insieme su strade diverse. La mielina cresce fino ai vent'anni e oltre, anche in base a quanto usi quelle fibre. In malattie come la **sclerosi multipla** si danneggia, e i segnali rallentano o si perdono." },

    { h: "Uno spazio da attraversare a nuoto", fig: "sn-sinapsi", g: 1, cap: "La sinapsi",
      l: [["L'impulso elettrico", "arriva in fondo all'assone e si ferma."], ["Si liberano molecole,", "i **neurotrasmettitori**."], ["Si legano ai recettori", "della cellula successiva, e il segnale riparte."]],
      sp: "Tra nervo e muscolo il neurotrasmettitore è l'**acetilcolina**. Nel cervello ce ne sono molti: la **dopamina** partecipa alla motivazione, la **serotonina** all'umore. Non credere a chi dice che una molecola è «l'ormone della felicità»: ognuna fa molte cose diverse. Caffeina, nicotina, alcol e molti farmaci agiscono proprio qui, imitando o bloccando questi messaggi." },

    { t: "quiz", h: "Se l'impulso è sempre uguale, come distingui una carezza da una pressione forte?",
      o: ["Dall'altezza dell'impulso, che cresce con la forza dello stimolo", "Dal numero di impulsi al secondo e di fibre che si attivano", "Dalla velocità dell'impulso, che aumenta con la pressione", "Dal tipo di neurotrasmettitore, diverso per ogni intensità"], ok: 1,
      pq: "L'impulso è **tutto o niente**. Uno stimolo forte ne produce di più ogni secondo e coinvolge più fibre. È un messaggio in codice, un po' come l'alfabeto Morse.",
      sp: "Lo stesso vale per i muscoli: per sollevare una penna o uno zaino il cervello non manda impulsi più grandi, ne manda di più e recluta più unità motorie. L'avete visto in prima con il sistema muscolare. Pochi segnali semplici, combinati in modo diverso, bastano a fare tutto." },

    { h: "Chi fa che cosa", fig: "sn-lobi", g: 1, cap: "L'encefalo visto di lato: la fronte è a sinistra",
      l: [["Quattro lobi", "con funzioni prevalenti."], ["Il cervelletto", "confronta il gesto previsto con quello reale e lo corregge."], ["Il tronco", "controlla le funzioni vitali."]],
      sp: "Sono specializzazioni, non stanze chiuse. In una schiacciata l'occipitale segue la palla, il parietale sa dove sono le braccia, il frontale sceglie il colpo, il cervelletto lo rende fluido. Il lobo frontale è l'ultimo a maturare, verso i 25 anni: è quello che frena gli impulsi e pesa i rischi. Non è una scusa, ma spiega perché a sedici anni, con gli amici che guardano, certe decisioni vengono peggio." },

    { t: "graf", h: "Il corpo visto dal cervello", fig: "sn-omuncolo", g: 1,
      l: [["Le mani", "pesano circa 1 per cento, ma occupano quasi un terzo della mappa."], ["Conta la precisione,", "non la grandezza."]],
      sp: "Se disegnassi una persona con queste proporzioni otterresti un omino con mani e labbra enormi: si chiama **homunculus**. Una prova: tocca la schiena di un compagno con due matite vicine, dirà che è una sola. Sul polpastrello le distingue a due millimetri. E la mappa si può ridisegnare: nei **violinisti** l'area delle dita della mano sinistra è più grande, soprattutto in chi ha cominciato presto." },

    { h: "La scorciatoia: l'arco riflesso", fig: "sn-riflesso", g: 1, cap: "Il riflesso rotuleo",
      l: [["Recettore,", "neurone sensitivo, **midollo**, neurone motorio, muscolo."], ["Il cervello", "viene avvisato dopo."]],
      sp: "Il martelletto allunga di colpo il tendine, e quindi il quadricipite. Il midollo risponde da solo: contrai! In campo lo stesso meccanismo ti salva quando il piede cade in una buca. Nel frattempo il messaggio sale anche al cervello, ma la strada è più lunga e il dolore viaggia piano: ecco perché «ahi» arriva quando la mano è già via dalla pentola. Il medico usa il martelletto per controllare che la strada sia libera." },

    { t: "conf", h: "Riflesso e reazione non sono sinonimi", c: [{ h: "Riflesso", l: ["Decide il midollo", "Circa 40 millesimi di secondo", "Innato, sempre uguale", "Esempio: il ginocchio"] }, { h: "Reazione", l: ["Decide il cervello", "Da 150 millesimi in su", "Si impara e si allena", "Esempio: la partenza dei 100 metri"] }],
      sp: "Nei 100 metri i blocchi misurano quando inizi a spingere. Se spingi prima di un decimo di secondo dallo sparo la partenza è falsa, anche se eri convinto di aver sentito: nessun cervello umano può reagire così in fretta, quindi hai tirato a indovinare. L'orecchio trasforma il suono in impulsi più in fretta di quanto l'occhio faccia con la luce: a un segnale sonoro si reagisce qualche centesimo prima che a uno visivo." },

    { t: "tab", h: "Acceleratore e freno", th: ["Organo", "Simpatico: azione", "Parasimpatico: riposo"], r: [["Pupille", "si allargano", "si stringono"], ["Cuore", "accelera", "rallenta"], ["Bronchi", "si aprono", "si chiudono un po'"], ["Digestione", "si ferma", "lavora"], ["Sangue", "ai muscoli", "agli organi interni"]],
      sp: "I due rami del sistema autonomo non sono mai spenti: conta l'equilibrio. Prima di una gara mani sudate, cuore veloce e bocca secca sono il simpatico che fa il suo lavoro: non sono debolezza, sono preparazione. Il problema nasce quando l'acceleratore resta premuto per settimane. Chi è ben allenato ha un freno più efficiente, e infatti ha il cuore più lento a riposo e recupera più in fretta." },

    { t: "graf", h: "Il freno si può premere: con il respiro", fig: "sn-respiro", g: 1,
      l: [["Quando inspiri", "il cuore accelera un po'."], ["Quando espiri", "rallenta."], ["Respirando piano,", "le oscillazioni si ampliano: è il parasimpatico al lavoro."]],
      sp: "Provate adesso, due minuti: cinque secondi dentro, cinque fuori, dal naso, senza forzare. Una revisione degli studi mostra che respirare a meno di dieci atti al minuto aumenta la variabilità del battito e si accompagna a più calma e meno ansia. Funziona prima di un'interrogazione, tra due punti di una partita, a letto quando i pensieri girano. È l'unico comando del sistema autonomo che hai a portata di mano." },

    { h: "Il cervello si scava le strade", fig: "sn-sentiero", g: 1, cap: "La plasticità è come un sentiero: più passi, più diventa largo",
      l: [["Ripetendo", "le sinapsi usate insieme si rinforzano e la mielina aumenta."], ["Tre condizioni:", "**ripetizione**, **attenzione**, **sonno**."]],
      sp: "Si chiama **plasticità**, e non è un modo di dire: adulti che per tre mesi hanno imparato a far girare tre palline avevano un po' più materia grigia nelle zone che seguono il movimento, e il guadagno calava quando smettevano. Vale anche al contrario: un gesto ripetuto male scava il sentiero sbagliato. In uno studio una notte di sonno migliorava del 20 per cento una sequenza di dita imparata la sera, senza altra pratica." },

    { t: "graf", h: "Camminare fa bene alla memoria", fig: "sn-ippocampo", g: 1, cap: "120 persone tra 55 e 80 anni, un anno di attività", src: "K. I. Erickson e altri, PNAS, 2011",
      l: [["L'ippocampo", "è la porta dei nuovi ricordi, e con l'età si riduce."], ["Con le camminate", "è **cresciuto**, e la memoria spaziale è migliorata."]],
      sp: "Quaranta minuti di camminata svelta tre volte a settimana hanno riportato indietro l'orologio di uno o due anni. Cresceva anche una proteina, il **BDNF**, che aiuta i neuroni a collegarsi. Lo studio riguardava persone anziane, quindi non possiamo promettere lo stesso a te; ma altre ricerche mostrano che anche nei ragazzi, dopo venti minuti di movimento, attenzione e risultati ai test migliorano per un po'." },

    { t: "graf", h: "Stanchi nella testa, meno forti nelle gambe", fig: "sn-fatica", g: 1, cap: "Sedici persone, la stessa prova in bici in due giorni diversi", src: "S. M. Marcora e altri, 2009",
      l: [["Dopo 90 minuti di compiti mentali", "hanno ceduto **due minuti prima**."], ["Cuore e muscoli", "erano uguali. La fatica **sembrava** maggiore."]],
      sp: "È la **fatica centrale**: non cedono i muscoli, è il cervello che calcola quanto costa e decide di fermarsi. Pratico: se hai allenamento dopo sei ore di scuola, la prima parte ti sembrerà più dura di quanto sia. Una pausa vera, senza schermo, uno spuntino e un riscaldamento graduale aiutano più di uno scatto di volontà. E spiega perché la musica o i compagni ti fanno resistere di più." },

    { t: "quiz", h: "Guidare parlando al telefono in vivavoce è sicuro?",
      o: ["Sì, perché le mani restano libere e gli occhi sulla strada", "No, perché l'attenzione è occupata e si frena in ritardo", "Sì, purché la conversazione duri pochi minuti", "No, ma soltanto se chi guida ha la patente da poco"], ok: 1,
      pq: "In un simulatore chi parlava al telefono, **anche in vivavoce**, frenava più tardi e aveva più incidenti: il peggioramento era paragonabile a quello di chi aveva bevuto fino al limite di 0,8 grammi per litro.",
      sp: "Gli occhi guardano ma il cervello non vede: l'attenzione è una sola e la stai usando per la conversazione. Con un passeggero va meglio, perché anche lui vede la strada e tace quando serve. Vale in motorino, in monopattino e in bici con gli auricolari. E vale per lo studio: con le notifiche accese non fai due cose insieme, passi di continuo dall'una all'altra e paghi ogni passaggio." },

    { h: "Un colpo alla testa: nel dubbio, fuori", fig: "sn-rientro", g: 1, cap: "Il ritorno graduale allo sport", src: "J. S. Patricios e altri, consenso internazionale, 2023",
      l: [["Segnali:", "mal di testa, confusione, nausea, fastidio per la luce, testa nella nebbia."], ["Di solito", "**non si sviene**."], ["Mai", "tornare in campo lo stesso giorno."]],
      sp: "La **commozione cerebrale** è un disturbo del funzionamento, per questo la TAC spesso è normale. Si guarisce quasi sempre, in genere entro un mese, ma un secondo colpo prima della guarigione può essere molto grave. Prima si torna a scuola a tempo pieno, poi allo sport. Vomito ripetuto, sonnolenza, convulsioni, debolezza a un braccio o mal di testa che peggiora: si chiama subito il **112**. E chi vede un compagno strano lo dice: nascondere non è coraggio." },

    { t: "tab", h: "Proteggere ciò che non si ricambia", th: ["Rischio", "Che cosa può succedere", "Prevenzione"], r: [["Tuffo dove non conosci il fondale", "lesione del midollo: non si rigenera", "si entra in acqua dai piedi"], ["Bici, sci, monopattino", "trauma cranico", "casco allacciato"], ["Alcol e droghe", "disturbano un cervello in costruzione", "prima dei 18 zero"], ["Poco sonno", "attenzione e memoria peggiorano", "8-10 ore alla tua età"]],
      sp: "I neuroni in gran parte non si sostituiscono, e il midollo spinale non ricresce: chi subisce una lesione completa non recupera i movimenti sotto quel punto. Quasi sempre bastava una scelta diversa un secondo prima. Il casco riduce di molto le ferite gravi alla testa, ma solo se è allacciato e della misura giusta. Dopo un urto forte va cambiato, anche se sembra intatto." },

    { t: "caso", h: "«Sto bene, fammi rientrare»", p: "Calcio a 5, ventesimo minuto. Riccardo batte la testa contro un avversario. Non sviene, si rialza subito. Dopo un minuto chiede due volte il punteggio e strizza gli occhi alla luce. Dice: «Sto bene, mancano dieci minuti, fammi rientrare».",
      l: ["Quali segnali riconosci?", "Può essere una commozione anche senza svenimento?", "Che cosa fate adesso, e nei giorni dopo?"],
      a: "Chiede due volte la stessa cosa e la luce gli dà fastidio: **confusione** e **fotofobia**. Non essere svenuto non esclude nulla. Esce e non rientra, anche se protesta: proprio il cervello che dovrebbe giudicare è quello che ha preso il colpo. Non resta solo, non torna a casa in motorino, si avvisano i genitori e viene visitato. Riposo relativo uno o due giorni, poi ritorno graduale con il medico.",
      sp: "Provate a scambiarvi i ruoli: che cosa direste all'allenatore che insiste perché «è una finale»? La regola «nel dubbio, fuori» esiste proprio per togliere la decisione dalle mani di chi è coinvolto. Non serve essere sicuri della diagnosi, la farà il medico: basta il sospetto. Dieci minuti di partita contro il rischio di un danno permanente non sono una scelta difficile." },

    { t: "miti", h: "Vero o falso", v: [["Usiamo solo il 10 per cento del cervello", false, "Le immagini cerebrali mostrano che nell'arco della giornata lo usiamo tutto, anche mentre dormiamo."], ["L'impulso nervoso viaggia come la corrente in un filo", false, "È uno spostamento di ioni attraverso la membrana, milioni di volte più lento."], ["C'è chi usa l'emisfero destro ed è creativo, e chi il sinistro ed è logico", false, "Alcune funzioni sono più da una parte, ma i due emisferi lavorano sempre insieme."], ["Un adulto può ancora imparare gesti nuovi", true, "La plasticità dura tutta la vita, anche se da giovani è più facile."], ["Chi non sviene non ha una commozione cerebrale", false, "Nella maggior parte dei casi la coscienza non si perde."]],
      sp: "Il mito del 10 per cento piace perché promette un tesoro nascosto. Ma il cervello pesa il 2 per cento del corpo e consuma circa un quinto dell'energia: nessun organismo manterrebbe una macchina così costosa per usarne un decimo. E basta una piccola lesione, quasi ovunque, per perdere una capacità. Non c'è una riserva spenta: c'è un organo che migliora se lo usi bene." },

    { t: "chiudi", h: "Allora, chi ha tolto la mano?", fig: "sn-riflesso", cap: "Lo stesso percorso, dal ginocchio alla mano",
      p: ["Il **midollo spinale**. Ha ricevuto il segnale e ha risposto ai muscoli senza aspettare il cervello.", "Il messaggio è salito anche verso l'alto, ma su una strada più lunga e in parte su **fibre lente**.", "Quando il cervello ha sentito il dolore, la mano era già al sicuro."],
      sp: "Ora puoi anche spiegare perché quel riflesso si può vincere: se in mano hai un piatto rovente ma prezioso, il cervello manda un ordine contrario e lo appoggi prima di mollarlo. I due sistemi convivono: uno rapido e grezzo, uno lento e intelligente. Quasi tutto quello che fai in campo è un accordo tra loro, e l'allenamento serve a rendere automatico ciò che all'inizio richiedeva pensiero." },

    { t: "fine", h: "Sei cose da ricordare", l: ["SNC: encefalo e midollo, decide. SNP: nervi, collega. Il SNP è somatico o autonomo.", "Neurone: dendriti, corpo cellulare, assone. L'impulso è tutto o niente, la mielina lo accelera.", "Alla sinapsi il segnale diventa chimico: neurotrasmettitori. Nel muscolo, acetilcolina.", "Riflesso: risponde il midollo. Reazione: decide il cervello.", "Simpatico acceleratore, parasimpatico freno. Il respiro lento aiuta il freno.", "Plasticità: ripetizione, attenzione, sonno. Dopo un colpo alla testa, nel dubbio, fuori."],
      sp: "Per ripassare segui un messaggio dall'inizio alla fine: una zanzara si posa sul braccio, la senti, la guardi, decidi, la scacci. Nomina ogni tappa: recettore, neurone sensitivo, midollo, lobi coinvolti, neurone motorio, sinapsi, muscolo. Poi rifai il percorso con uno spillo. Se sai spiegare le differenze hai in mano tutto l'argomento." },

    { t: "fonti", h: "Fonti", l: ["Libro di testo in adozione, capitolo sul sistema nervoso (rielaborazione del prof. A. Bertelli).", "F. A. C. Azevedo e altri, 2009, quanti neuroni. doi 10.1002/cne.21974", "T. Elbert e altri, 1995, le dita dei violinisti. doi 10.1126/science.270.5234.305", "K. I. Erickson e altri, 2011, movimento e ippocampo. doi 10.1073/pnas.1015950108", "S. M. Marcora e altri, 2009, fatica mentale. doi 10.1152/japplphysiol.91324.2008", "D. L. Strayer e altri, 2006, telefono e guida. doi 10.1518/001872006777724471", "A. Zaccaro e altri, 2018, respiro lento. doi 10.3389/fnhum.2018.00353", "J. S. Patricios e altri, 2023, commozione cerebrale nello sport. doi 10.1136/bjsports-2023-106898"] }
  ]
};
