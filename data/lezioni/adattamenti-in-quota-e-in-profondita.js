/* Quota e profondità. Fonti: materiali del prof. Bertelli e opere citate nell'ultima slide. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["adattamenti-in-quota-e-in-profondita"] = {
  v: 2,
  titolo: "Su in montagna, giù nel mare",
  sottotitolo: "Che cosa fa il corpo quando la pressione cambia, e come non farsi male",
  slides: [
    { t: "cover", fig: "qp-cover", alt: "Una montagna con una bandiera in cima e, sotto la superficie del mare, un apneista che scende" },

    { t: "apri", h: "Perché un fondista va a dormire in montagna, se lassù corre più piano?", p: ["A 2500 metri i suoi tempi peggiorano, dorme male, ha il fiatone sulle scale.", "Eppure molte squadre pagano settimane di ritiro proprio per questo."],
      sp: "Sembra un controsenso, come allenarsi con le scarpe bucate. La risposta passa dai reni e dal midollo osseo, due organi a cui un corridore pensa di rado. In questa lezione andremo nei due posti dove il corpo umano non è fatto per stare: l'aria sottile e l'acqua profonda. In entrambi comanda la stessa grandezza, la **pressione**." },

    { t: "prova", min: 8, h: "Il viso nell'acqua", l: ["In coppia, seduti. Uno misura il battito dell'altro al polso.", "**Prima prova:** trattieni il fiato 20 secondi, all'asciutto. Conta i battiti negli ultimi 10.", "**Seconda prova:** stessa cosa con il viso in una bacinella d'acqua fredda. Il compagno ti sta accanto."],
      os: ["Con il viso in acqua il cuore rallenta di più, anche di 10-20 battiti.", "Non lo hai deciso tu.", "Succede più in fretta se l'acqua è fredda."],
      sp: "È il **riflesso d'immersione**, lo stesso delle foche. Regole di sicurezza: si resta seduti, un solo respiro normale prima, **mai** tanti respiri profondi, ci si ferma appena se ne ha voglia. Chi ha problemi di cuore non partecipa e aiuta a misurare. Non si ripete la prova da soli, a casa o in piscina: più avanti capirete perché." },

    { h: "Non è l'ossigeno che manca, è la spinta", fig: "qp-aria", g: 1,
      l: [["La percentuale", "è sempre il **21 per cento**, anche sull'Everest."], ["Cala la pressione:", "in ogni respiro entrano meno molecole di tutto."], ["Ipossia:", "poco ossigeno ai tessuti."]],
      sp: "L'aria ha un peso, e quella in basso è schiacciata da tutta quella che sta sopra. Salendo ce n'è meno sopra, e si dilata. Immagina una folla: la proporzione tra ragazzi e ragazze resta uguale, ma le persone sono più lontane tra loro. L'ossigeno entra nel sangue perché viene **spinto**, da dove ce n'è di più a dove ce n'è di meno: con meno molecole la spinta si indebolisce." },

    { t: "conto", h: "Calcola la spinta", p: "La pressione parziale è la parte di pressione che spetta all'ossigeno.", f: "PO₂ = 0,21 × pressione dell'aria", r: [["Al mare", "0,21 × 760 = 160 mmHg"], ["A 3000 metri", "0,21 × 525 = 110 mmHg"], ["In cima all'Everest", "0,21 × 253 = 53 mmHg"], ["Rispetto al mare", "53 ÷ 160 = un terzo"]], e: "Stessa percentuale, **un terzo** della spinta.",
      sp: "Dentro gli alveoli va ancora peggio, perché l'aria si mescola con vapore acqueo e anidride carbonica. Prova da solo con il Monte Bianco, dove la pressione è di circa 420 mmHg: trovi 88. E con la cabina di un aereo, tenuta come se fosse a 2000 metri, circa 600 mmHg: 126. Ecco perché in volo la saturazione del sangue scende di qualche punto anche a chi sta benissimo." },

    { t: "graf", h: "Più sali, meno spinta", fig: "qp-po2", g: 1,
      l: [["La curva scende", "più in fretta all'inizio."], ["Fino a 1500 metri", "chi sta fermo non se ne accorge."], ["Oltre i 5500", "nessuna popolazione vive stabilmente a lungo."]],
      sp: "Un gruppo di medici ha misurato il proprio sangue arterioso a 8400 metri, scendendo dall'Everest. La pressione dell'ossigeno era in media **24,6 millimetri di mercurio**, contro i 90-100 di chi legge questa frase. In ospedale, al livello del mare, un valore simile sarebbe un'emergenza disperata. Loro camminavano: la differenza la fanno le settimane di acclimatamento." },

    { t: "graf", h: "Quanto rallenta un atleta", fig: "qp-vo2", g: 1, cap: "J. P. Wehrlin e J. Hallén, 2006",
      l: [["Otto fondisti", "in una camera a pressione regolabile, senza sapere a che quota erano."], ["Il VO₂max", "cala del **6 per cento ogni mille metri**."], ["Comincia subito,", "già a 800 metri."]],
      sp: "Lo studio era in doppio cieco: né gli atleti né chi li misurava sapevano la quota, così nessuno poteva suggestionarsi. Negli sprint invece succede il contrario: servono pochi secondi e poco ossigeno, e l'aria meno densa frena meno. Alle Olimpiadi di Città del Messico, a 2240 metri, nel 1968 caddero i record di velocità e Bob Beamon saltò 8,90. Nelle corse lunghe i tempi furono molto lenti." },

    { t: "conf", h: "Prima l'emergenza, poi l'adattamento", c: [{ h: "Minuti e giorni", l: ["Respiri di più, anche da fermo", "Il cuore batte più in fretta", "Urini di più e il sangue si concentra", "Dormi peggio"] }, { h: "Settimane", l: ["Aumenta l'**EPO**", "Aumentano globuli rossi ed emoglobina", "Il battito torna verso il normale", "Il respiro resta più ampio"] }],
      sp: "Attenzione a un trucco. Dopo due giorni in quota l'ematocrito, cioè la parte di sangue occupata dai globuli rossi, è già salito. Non sono globuli nuovi: hai solo perso acqua, e gli stessi globuli sono più concentrati. Per averne davvero di più ci vogliono settimane. È la differenza tra far bollire un brodo per restringerlo e aggiungere carne." },

    { h: "Il rene che ordina globuli rossi", fig: "qp-epo", g: 1,
      l: [["Il sensore:", "sta nel **rene**, che misura l'ossigeno."], ["Il messaggio:", "l'eritropoietina, EPO."], ["Il risultato:", "più emoglobina, più ossigeno per ogni battito."]],
      sp: "Riconosci il disegno? È un **feedback negativo**, come quelli del sistema endocrino: quando l'ossigeno torna sufficiente, il rene riduce l'ordine. Per aver scoperto come le cellule sentono l'ossigeno tre scienziati hanno ricevuto il Nobel nel 2019. Al midollo servono mattoni, soprattutto **ferro**: chi parte con le scorte basse torna quasi come prima. È uno dei motivi per cui gli atleti fanno le analisi prima di salire." },

    { t: "quiz", h: "Dopo due giorni a 2500 metri l'ematocrito è salito. Perché?",
      o: ["Il midollo ha già prodotto molti globuli rossi", "Hai perso acqua e il sangue è più concentrato", "I globuli rossi si sono ingranditi", "L'aria di montagna è più ricca di ferro"], ok: 1,
      pq: "Nei primi giorni si perde plasma con l'urina e con il respiro. I globuli rossi **nuovi** arrivano dopo settimane.",
      sp: "Per questo in quota bisogna bere più del solito: l'aria è secca, respiri di più e perdi vapore a ogni fiato. La stessa domanda si può fare al contrario per chi si allena in pianura: spesso ha un ematocrito un po' **basso**, non perché manchino globuli, ma perché ha più plasma. Un numero da solo dice poco se non si sa che cosa c'è sotto." },

    { h: "Dormire in alto, lavorare in basso", fig: "qp-alto", g: 1,
      l: [["In quota", "ti adatti meglio."], ["In basso", "ti alleni meglio."], ["Il metodo «live high, train low»", "prende il buono di entrambi."]],
      sp: "È la risposta alla domanda iniziale. In alto non riesci a tenere i ritmi di gara, e i muscoli si abituano ad andare piano. Allora si dorme a 2000-2500 metri, almeno dodici ore al giorno per tre o quattro settimane, e si scende per i lavori veloci. Chi non ha una montagna usa stanze con aria impoverita di ossigeno. In alcuni Paesi, e in Italia per lungo tempo, il loro uso è stato discusso anche sul piano delle regole." },

    { t: "tab", h: "Lo studio che ha fatto scuola", th: ["Gruppo, 4 settimane", "Globuli rossi", "VO₂max", "5000 metri"], r: [["Alto e alto", "+9%", "+5%", "nessun miglioramento"], ["**Alto e basso**", "+9%", "+5%", "**13 secondi** in meno"], ["Basso e basso", "invariati", "invariato", "nessun miglioramento"]],
      sp: "Benjamin Levine e James Stray-Gundersen, 1997, trentanove corridori divisi in tre gruppi. I due gruppi che dormivano in alto hanno avuto lo stesso guadagno nel sangue, ma solo chi scendeva ad allenarsi è diventato più veloce. Avere più ossigeno non basta: bisogna saperlo usare a ritmo di gara. Attenzione: 13 secondi è una **media**, con grandi differenze. Alcuni rispondono molto, altri per niente." },

    { t: "conf", h: "EPO della montagna, EPO della siringa", c: [{ h: "In quota", l: ["La produce il tuo rene", "Il freno funziona", "Aumento di pochi punti"] }, { h: "Doping", l: ["Arriva da fuori, senza freno", "Il sangue diventa denso", "Trombosi, infarto, ictus"] }],
      sp: "La molecola è quasi identica, cambia chi decide la quantità. Con l'EPO iniettata l'ematocrito può superare il 55 per cento, e di notte, quando il cuore rallenta, un sangue così denso può fermarsi. Tra la fine degli anni ottanta e i novanta diversi giovani ciclisti morirono nel sonno, e il sospetto, mai dimostrato con certezza, cadde su questa sostanza. Oggi il **passaporto biologico** segue i valori di ogni atleta negli anni e segnala i salti innaturali." },

    { h: "Tre popoli, tre soluzioni", fig: "qp-popoli", g: 1, cap: "C. M. Beall, 2006",
      l: [["Vivono lassù", "da migliaia di anni."], ["Stesso problema,", "risposte genetiche diverse."], ["Più emoglobina", "non è l'unica strada, e nemmeno la migliore."]],
      sp: "I tibetani hanno valori di emoglobina vicini a quelli di chi vive al mare: respirano di più e hanno vasi più aperti. Le popolazioni andine ne hanno molta, e alcuni, con l'età, si ammalano proprio per il sangue troppo denso. È l'evoluzione vista in diretta: tre gruppi umani hanno trovato tre strade. Attenzione però a distinguere: il tuo acclimatamento dura settimane e svanisce, il loro è scritto nel DNA." },

    { h: "Il mal di montagna", l: [["Quando:", "da uno a cinque giorni dopo essere saliti oltre i **2500 metri**."], ["Segni:", "mal di testa, e poi nausea, stanchezza, capogiri, insonnia."], ["Chi:", "chiunque. Essere allenati **non protegge**."], ["Allarme rosso:", "confusione, passo da ubriaco, fiato corto da fermi."]],
      sp: "Chi è in forma rischia persino di più, perché sale troppo in fretta. I segni d'allarme indicano un edema del cervello o dei polmoni: si può morire in poche ore. Un controllo semplice è far camminare la persona in linea retta, un piede davanti all'altro: se barcolla si **scende subito**, anche di notte, anche a pochi metri dal rifugio, e si chiama il 112. Scendere è la cura." },

    { h: "Salire piano è la prevenzione", fig: "qp-regola", g: 1,
      l: [["Conta dove dormi,", "non fin dove arrivi di giorno."], ["Bevi e mangia,", "niente alcol."], ["Se hai sintomi:", "fermati. Se peggiorano: scendi."]],
      sp: "Il detto degli alpinisti è «sali alto, dormi basso». La regola dei 500 metri vale sopra i 3000. Sulle Alpi si può arrivare in funivia da 1000 a oltre 3000 metri in venti minuti: per una passeggiata va bene quasi a tutti, ma il mal di testa la sera è possibile. In montagna contano anche due nemici che non si vedono: il **sole**, che brucia di più a ogni mille metri, e il **freddo**, circa sei gradi in meno ogni mille." },

    { t: "caso", h: "Il più forte del gruppo", p: "Rifugio a 3200 metri, siete saliti ieri. Davide, il più allenato, ha mal di testa e nausea. Dice: «È solo stanchezza, domani in cima mi passa». Mancano 700 metri di dislivello.", l: ["Che cosa pensi che abbia?", "Che cosa fate stasera e domani?", "Quale segno vi farebbe scendere subito?"],
      a: "Probabile **mal di montagna**, ed essere allenato non lo protegge. Stasera riposo, acqua, un pasto leggero. Domani Davide non sale: se sta bene aspetta un giorno, se è uguale o peggio scende, **accompagnato**. Se barcolla, è confuso o ha il fiato corto da fermo, si scende subito e si chiama il soccorso.",
      sp: "La decisione difficile è sociale: nessuno vuole rovinare la gita agli altri. Per questo i gruppi seri si accordano prima di partire: se uno sta male si rinuncia, senza discussioni. È lo stesso principio della febbre prima della finale. Nota anche che i sintomi del mal di montagna somigliano a quelli della disidratazione e della stanchezza: nel dubbio, in quota, si tratta come mal di montagna." },

    { h: "Ora giù: la legge di Boyle", fig: "qp-boyle", g: 1,
      l: [["Ogni 10 metri d'acqua", "**un'atmosfera** in più."], ["I liquidi", "non si comprimono, i **gas** sì."], ["Pressione × volume", "resta costante."]],
      sp: "Il corpo è fatto in gran parte d'acqua, quindi non viene schiacciato: a soffrire sono gli spazi pieni d'aria, cioè polmoni, orecchie, seni nasali, maschera. Guarda dove cambia di più: nei primi dieci metri il volume si **dimezza**, tra i venti e i trenta cala solo di un quarto. Ecco perché le orecchie fanno male subito, già a due o tre metri, e perché gli ultimi metri della risalita sono i più delicati." },

    { t: "conto", h: "I polmoni di un apneista", f: "volume in fondo = volume in superficie ÷ pressione", r: [["In superficie", "6 litri a 1 atm"], ["A 20 metri", "6 ÷ 3 = 2 litri"], ["A 30 metri", "6 ÷ 4 = 1,5 litri"], ["A 100 metri", "6 ÷ 11 = 0,55 litri"]], e: "Mezzo litro in una cassa toracica che ne contiene almeno uno e mezzo. Come fa a non schiacciarsi?",
      sp: "Se lo chiedevano anche i medici. Nel 1961, quando il siciliano Enzo Maiorca superò i 50 metri, molti erano convinti che il torace avrebbe ceduto. Poi si scoprì il **blood shift**: il sangue si sposta dalle gambe e dalle braccia ai vasi del torace, che si riempiono e occupano il posto dell'aria. Essendo liquido non si comprime. Nel 1976 Jacques Mayol arrivò a 100 metri." },

    { t: "graf", h: "Il corpo passa al risparmio", fig: "qp-riflesso", g: 1, cap: "Andamento di esempio",
      l: [["Bradicardia:", "il cuore rallenta e consuma meno."], ["Vasocostrizione:", "meno sangue a braccia e gambe."], ["Milza:", "si contrae e libera globuli rossi di riserva."]],
      sp: "Il sangue viene riservato a chi non può farne a meno: cuore e cervello. I **Bajau**, pescatori del Sud-est asiatico che si immergono da secoli per vivere, hanno una milza più grande dei loro vicini di terra, e i ricercatori ne hanno trovato la base genetica. È un altro esempio di adattamento scritto nel DNA, come quello dei tibetani, ma verso il basso." },

    { t: "quiz", h: "Il sub con le bombole trattiene il fiato mentre risale da 20 metri. Che cosa rischia?",
      o: ["Niente: anche l'apneista risale senza respirare", "L'aria si espande e può lacerare i polmoni", "I polmoni si schiacciano per la pressione", "L'aria si trasforma in anidride carbonica"], ok: 1,
      pq: "A 20 metri ha riempito 6 litri d'aria a **3 atmosfere**. In superficie diventerebbero 18 litri. L'apneista invece era partito con 6 litri a 1 atmosfera, e a 6 torna.",
      sp: "Per questo la prima regola di ogni corso è: **non trattenere mai il respiro**. Può succedere anche in piscina, da pochi metri, a chi prova le bombole senza istruttore. Se l'aria passa nel sangue può arrivare al cervello in pochi secondi. Il disegno della prossima slide mostra i due casi affiancati." },

    { h: "Due risalite, due storie", fig: "qp-risalita", g: 1,
      l: [["Apneista:", "l'aria torna com'era."], ["Sub:", "l'aria che ha respirato in fondo **si triplica**."], ["Regola:", "espirare di continuo, salire piano."]],
      sp: "Prova a rifare il conto da 30 metri: il sub avrebbe 6 litri a 4 atmosfere, cioè 24 litri in superficie. Da soli 5 metri: 6 × 1,5 = 9 litri, comunque troppi. È un caso in cui una moltiplicazione da scuola media può salvare la vita." },

    { h: "Il pericolo più subdolo: la sincope", fig: "qp-sincope", g: 1,
      l: [["La voglia di respirare", "dipende dall'**anidride carbonica**, non dall'ossigeno."], ["Tanti respiri profondi prima", "la buttano fuori: spegni l'allarme."], ["L'ossigeno finisce", "senza che te ne accorga."]],
      sp: "Lo avete visto con il respiratorio: è la CO₂ a comandare il respiro. Iperventilare non riempie il serbatoio, stacca la spia. Si sviene senza preavviso, spesso negli ultimi metri di risalita, quando la pressione cala e con lei l'ossigeno disponibile. Le vittime sono spesso giovani, bravi a nuotare, **in piscina**: a New York un'indagine ha ricostruito sedici casi. La gara a chi fa più vasche sott'acqua non si fa. Mai." },

    { h: "Bolle nel sangue", fig: "qp-bolle", g: 1,
      l: [["Sotto pressione", "l'azoto si scioglie nei tessuti."], ["Se risali piano", "esce dal respiro."], ["Se risali in fretta", "fa **bolle**, come una bibita aperta di colpo."]],
      sp: "È la **malattia da decompressione**: prurito, dolore alle articolazioni, formicolii, nei casi gravi paralisi. Si cura con ossigeno e camera iperbarica, e il primo soccorso è già l'ossigeno al cento per cento. I computer subacquei calcolano quanto e dove fermarsi. Una conseguenza che pochi conoscono: dopo un'immersione non si prende l'**aereo** per almeno 18-24 ore, perché la cabina ha meno pressione del mare." },

    { t: "tab", h: "I gas sotto pressione", th: ["Problema", "Che cosa succede", "Come si evita"], r: [["Barotrauma dell'orecchio", "dolore già a 2-3 metri", "compensare, non forzare"], ["Narcosi da azoto", "oltre i 30 metri: euforia, confusione", "limiti di profondità"], ["Tossicità dell'ossigeno", "convulsioni", "miscele giuste"], ["Decompressione", "bolle", "risalita lenta e soste"]],
      sp: "La **narcosi** è chiamata ebbrezza degli abissi: si dice che ogni dieci metri oltre i trenta equivalga a un bicchiere a stomaco vuoto. Il rischio è che chi ne è colpito si sente benissimo. Compensare significa spingere aria nell'orecchio medio, naso chiuso e soffio delicato, **prima** che faccia male. Con il raffreddore non ci si immerge: la tuba è chiusa." },

    { t: "miti", h: "Vero o falso?", v: [["In montagna c'è una percentuale di ossigeno più bassa.", false, "È sempre il 21 per cento. Cala la pressione, quindi la spinta."], ["Le mascherine da allenamento simulano l'altitudine.", false, "Rendono faticoso respirare, ma l'aria ha la stessa pressione di ossigeno. Non aumentano i globuli rossi."], ["Un caffè o un tè in quota fanno male.", false, "In quantità normali no. È l'alcol da evitare, perché peggiora sonno e respiro."], ["In apnea il cuore rallenta.", true, "È il riflesso d'immersione. Succede a tutti, più ai subacquei allenati."]],
      sp: "La mascherina è un bell'esempio di oggetto venduto con una spiegazione che sembra scientifica. La domanda giusta è: che cosa cambia davvero? La **resistenza** del respiro, non la pressione parziale. Può allenare un po' i muscoli respiratori, nient'altro. Usa lo stesso metodo con ogni attrezzo che promette scorciatoie: quale grandezza modifica, e qualcuno l'ha misurato?" },

    { t: "chiudi", h: "Perché dormire lassù", fig: "qp-alto", p: ["In quota l'ossigeno entra con **meno spinta**. I reni se ne accorgono e producono **EPO**.", "In tre o quattro settimane il midollo fabbrica più globuli rossi.", "Tornato in basso, dove la spinta è piena, il sangue trasporta più ossigeno. Il vantaggio è piccolo e dura qualche settimana."],
      sp: "Il corridore non va in montagna per allenarsi meglio, ma per **vivere** in un posto che costringe il corpo ad adattarsi, e scende per lavorare. È lo stesso principio di tutto l'allenamento: uno stimolo, un recupero, un adattamento. Qui lo stimolo è l'aria e il recupero è il tempo. E, come sempre, se lo stimolo è troppo forte o troppo rapido, invece di adattarti ti ammali." },

    { t: "fine", h: "Sei cose da ricordare", l: ["In quota resta il **21 per cento** di ossigeno. Cala la **pressione parziale**.", "Prima respiro e battito, poi **EPO** e globuli rossi, in settimane.", "**Dormire in alto, lavorare in basso** dà il risultato migliore, ma non a tutti.", "Mal di montagna: essere allenati non protegge. Si sale piano, e se peggiora **si scende**.", "In acqua: un'atmosfera ogni 10 metri, **pressione × volume** costante.", "Mai iperventilare, mai da soli, mai trattenere il fiato con le bombole."],
      sp: "Per ripassare, disegna una linea verticale: in alto l'Everest, al centro il mare, in basso trenta metri di profondità. Per ogni punto scrivi la pressione, la spinta dell'ossigeno e una cosa che può andare storta. Se riesci a riempire la linea senza guardare, hai l'argomento in mano. E hai anche le regole che servono in vacanza." },

    { t: "fonti", h: "Fonti e approfondimenti", l: ["A. Bertelli, materiali di lezione, Liceo Galilei, Verona.", "J. P. Wehrlin, J. Hallén, 2006, VO₂max e quota. doi 10.1007/s00421-005-0081-9", "M. P. W. Grocott e altri, 2009, sangue sull'Everest. doi 10.1056/NEJMoa0801581", "B. D. Levine, J. Stray-Gundersen, 1997, dormire in alto. doi 10.1152/jappl.1997.83.1.102", "C. M. Beall, 2006, popoli d'alta quota. doi 10.1093/icb/icj004", "A. M. Luks e altri, 2017, mal di montagna. doi 10.1183/16000617.0096-2016", "P. Lindholm, C. E. G. Lundgren, 2009, apnea. doi 10.1152/japplphysiol.90991.2008", "M. A. Ilardo e altri, 2018, i Bajau. doi 10.1016/j.cell.2018.03.054", "R. D. Vann e altri, 2011, decompressione. doi 10.1016/S0140-6736(10)61085-9", "C. Boyd e altri, 2015, apnee pericolose in piscina, MMWR."] }
  ]
};
