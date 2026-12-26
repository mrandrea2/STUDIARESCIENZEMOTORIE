/* Il sistema immunitario. Fonti: materiali del prof. Bertelli e opere citate nell'ultima slide. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["il-sistema-immunitario"] = {
  v: 2,
  titolo: "Le difese del corpo",
  sottotitolo: "Come il corpo riconosce un nemico, come se lo ricorda e che cosa c'entrano sonno e allenamento",
  slides: [
    { t: "cover", fig: "im-cover", alt: "Un virus rosso circondato da anticorpi a forma di Y" },

    { t: "apri", h: "Perché la varicella si prende una volta sola e il raffreddore ogni anno?", p: ["Sono tutti e due virus. Il corpo è lo stesso, e il raffreddore è molto più leggero.", "Allora perché le difese imparano a fermare quello più serio e non quello più banale?"],
      sp: "Tieni da parte la tua ipotesi, la riprendiamo alla fine. Per rispondere serve capire tre cose: come il corpo distingue ciò che è suo da ciò che non lo è, come fabbrica un'arma su misura per un nemico mai visto, e dove conserva il ricordo. Poi vedremo perché dormire e allenarsi contano più di quasi tutto quello che si compra in farmacia per le «difese»." },

    { t: "prova", min: 10, h: "L'epidemia in palestra", l: ["Distribuitevi in uno spazio di 10 per 10 metri. Uno solo è «malato»: ha una pettorina.", "Si cammina. Chi viene toccato dal malato diventa malato e tocca a sua volta. Contate i secondi finché lo sono tutti.", "Ripetete con metà classe **immune**: se toccata, non si ammala. Poi con nove decimi."],
      os: ["Senza immuni l'epidemia esplode: lenta all'inizio, poi velocissima.", "Con metà classe immune rallenta, ma arriva quasi a tutti.", "Con quasi tutti immuni si spegne, e si salva anche qualcuno che immune non era."],
      sp: "Disegnate alla lavagna quanti malati c'erano ogni dieci secondi: otterrete una curva a S. L'ultima osservazione è la più importante, e tornerà tra poco con il nome di **immunità di gregge**. Notate anche che spostarsi meno, o distanziarsi, rallenta il contagio: due modi diversi di ottenere lo stesso effetto. In sicurezza: si cammina, non si corre, e si tocca solo la spalla." },

    { h: "Tre linee di difesa", fig: "im-linee", g: 1,
      l: [["Barriere:", "impediscono di entrare."], ["Immunità innata:", "ci nasci, è rapida, uguale per tutti gli invasori."], ["Immunità acquisita:", "si costruisce, è lenta la prima volta, precisa, e **ricorda**."]],
      sp: "Quasi tutti i microbi sono innocui e alcuni ci servono: nell'intestino ne vivono migliaia di miliardi. Il compito delle difese non è sterilizzare il corpo, è riconoscere chi è pericoloso. Le linee non lavorano una alla volta come in un videogioco: la seconda chiama la terza e la terza rende più efficace la seconda. Lo schema serve a orientarsi." },

    { h: "Le barriere: fermati alla porta", l: [["Pelle:", "un muro compatto e un po' acido."], ["Mucose:", "il muco intrappola, le ciglia spingono fuori."], ["Lacrime e saliva:", "contengono **lisozima**, che rompe i batteri."], ["Stomaco:", "l'acido distrugge molti microbi ingeriti."], ["Batteri buoni:", "occupano il posto."]],
      sp: "Ecco perché una sbucciatura va lavata subito con acqua: hai aperto una porta. E perché in inverno ci si ammala di più: si sta al chiuso, vicini, con aria secca che rovina il muco. Il freddo da solo non basta, servono i virus. Lavarsi le mani è ancora la misura più economica che esista, e negli spogliatoi vale il doppio: borraccia e asciugamano **personali**." },

    { t: "conf", h: "Un medico contro tutti: Semmelweis, 1847", c: [{ h: "Il fatto", l: ["A Vienna, in un reparto di maternità, molte donne morivano di febbre", "Nel reparto delle ostetriche ne morivano molte meno", "I medici arrivavano dalle autopsie, le ostetriche no"] }, { h: "La prova", l: ["Fa lavare le mani con cloruro di calce", "In pochi mesi la mortalità crolla", "I colleghi non gli credono: nessuno aveva ancora visto un batterio"] }],
      sp: "Ignác Semmelweis aveva i dati ma non la spiegazione, e i colleghi si offesero all'idea di essere loro a portare la malattia. Ci vollero altri vent'anni, con Louis Pasteur e Joseph Lister, perché lavarsi le mani diventasse normale. È una lezione doppia: sull'igiene, e su quanto sia difficile accettare un dato che ci dà torto. Vale anche per un allenatore." },

    { h: "La risposta rapida", fig: "im-fagocitosi", g: 1, cap: "La fagocitosi",
      l: [["Neutrofili:", "i più numerosi, arrivano per primi."], ["Macrofagi:", "inglobano, ripuliscono e danno l'allarme."], ["Cellule Natural Killer:", "eliminano cellule infettate o tumorali."]],
      sp: "Il **pus** è fatto in gran parte di neutrofili morti dopo aver combattuto. Queste cellule non riconoscono un microbo preciso ma caratteristiche comuni a molti, come una guardia che ferma chiunque sia senza documento. Il macrofago ha anche un altro compito: porta un pezzo del nemico ai linfociti e glielo mostra. È così che la seconda linea avvisa la terza." },

    { h: "L'infiammazione è l'inizio della riparazione", fig: "im-infiammazione", g: 1,
      l: [["I vasi si allargano:", "rossore e calore."], ["Escono liquidi e cellule:", "gonfiore."], ["Il risultato:", "le difese arrivano dove servono."]],
      sp: "Una distorsione alla caviglia segue lo stesso copione, anche senza microbi. L'infiammazione breve è utile e si spegne da sola. Quella **cronica**, bassa e silenziosa, è un'altra cosa: accompagna fumo, sedentarietà e molte malattie, e la ritroverete tra un argomento. Anche la **febbre** è una difesa: una temperatura un po' più alta ostacola molti microbi e accelera le reazioni immunitarie." },

    { h: "Un'arma su misura", fig: "im-anticorpo", g: 1, cap: "L'anticorpo",
      l: [["Antigene:", "la firma del microbo."], ["Linfociti B:", "producono **anticorpi**."], ["Linfociti T:", "gli helper coordinano, i citotossici uccidono le cellule infette."]],
      sp: "Un anticorpo da solo di solito non uccide. Fa due lavori: **neutralizza**, cioè copre le punte con cui il virus si aggancerebbe alle cellule, e **segnala**, cioè rende il bersaglio più facile da inglobare. I linfociti T maturano nel **timo**, i B nel midollo osseo. Durante la maturazione quelli che reagirebbero contro il proprio corpo vengono eliminati: quando il controllo fallisce nascono le malattie autoimmuni." },

    { t: "passi", h: "Come si fabbrica una difesa mai vista prima", v: [["Il caso", "Nascono miliardi di linfociti, ognuno con un recettore **diverso**, assortito a caso."], ["L'incontro", "Entra un microbo. Pochissimi linfociti, per fortuna, hanno la forma giusta."], ["La copia", "Quei pochi si moltiplicano: in una settimana diventano milioni."], ["Il ricordo", "Vinta la battaglia quasi tutti muoiono. Alcuni restano per anni."]],
      sp: "È un'idea che sorprende: il corpo non studia il nemico per poi costruire l'arma. Ha già in magazzino miliardi di armi diverse, quasi tutte inutili, e copia quella che funziona. È una **selezione**, simile a quella di Darwin, che avviene dentro di te in pochi giorni. Per questo la prima volta ci si ammala: per fare le copie servono da una a due settimane." },

    { t: "graf", h: "La seconda volta è un'altra partita", fig: "im-memoria", g: 1,
      l: [["Primo incontro:", "lento e debole."], ["Secondo incontro:", "in tre o quattro giorni, e molto più forte."], ["Spesso", "non ti accorgi di nulla."]],
      sp: "Guarda due cose nel grafico: quanto tempo passa prima che la curva salga, e quanto in alto arriva. Le **cellule della memoria** accorciano il primo e alzano la seconda. I **linfonodi**, che senti gonfi sotto la mandibola quando hai mal di gola, sono i luoghi dove i linfociti si incontrano e si moltiplicano: la linfa ci passa dentro come da una stazione di controllo." },

    { t: "quiz", h: "Hai l'influenza e in casa c'è un antibiotico avanzato. Che cosa fai?",
      o: ["Lo prendo: agisce contro tutti i microbi", "Lo prendo a metà dose, per prudenza", "Non lo prendo: agisce sui batteri, l'influenza è un virus", "Lo prendo solo se la febbre supera i 39"], ok: 2,
      pq: "Gli antibiotici colpiscono strutture che i **virus non hanno**. Presi quando non servono fanno sopravvivere i batteri più resistenti.",
      sp: "La resistenza agli antibiotici è uno dei problemi sanitari più seri di oggi, e l'Italia è tra i Paesi europei più colpiti. Attenzione alla frase «mi sono abituato all'antibiotico»: non è il tuo corpo ad abituarsi, sono i **batteri** che vengono selezionati. Quando invece l'antibiotico serve, si prende per il tempo indicato dal medico e non si conservano gli avanzi." },

    { h: "Il vaccino: allenarsi senza giocare la partita", fig: "im-vaccini", g: 1,
      l: [["Che cosa presenta:", "un pezzo di microbo, un microbo inattivo, oppure le istruzioni."], ["Che cosa lascia:", "cellule della memoria."], ["Che cosa non fa:", "non cura una malattia già iniziata."]],
      sp: "Il nome viene da «vacca». Nel 1796 il medico inglese Edward Jenner notò che le mungitrici che avevano preso il vaiolo dei bovini, leggero, non si ammalavano di quello umano, che uccideva. Nel 1980 il vaiolo è stato dichiarato scomparso dalla Terra. Il braccio indolenzito e un po' di febbre il giorno dopo sono le difese che lavorano. Effetti gravi esistono ma sono molto rari, e vengono sorvegliati." },

    { h: "Proteggere anche chi non può", fig: "im-gregge", g: 1, cap: "Se quasi tutti sono immuni il contagio si ferma",
      l: [["Immunità di gregge:", "il microbo trova poche strade."], ["Chi ne beneficia:", "neonati, persone in chemioterapia, chi ha difese deboli."]],
      sp: "È quello che avete visto nella prova in palestra. I pallini bianchi della terza figura non sono immuni, eppure sono al sicuro perché intorno a loro nessuno trasmette. Vaccinarsi è quindi una scelta che riguarda anche gli altri. Non funziona per tutte le malattie: contro il **tetano**, che sta nella terra e non passa da persona a persona, sei protetto soltanto se sei vaccinato tu." },

    { t: "conto", h: "Quanti devono essere immuni?", p: "R₀ è il numero medio di persone contagiate da un malato, se nessuno è immune.", f: "quota da immunizzare = 1 − 1 ÷ R₀", r: [["Morbillo", "R₀ circa 15"], ["1 ÷ 15", "0,07"], ["1 − 0,07", "0,93 = 93%"], ["Influenza, R₀ 1,5", "1 − 0,67 = 33%"]], e: "Per questo contro il morbillo si punta al **95 per cento** di vaccinati.",
      sp: "Il ragionamento: per spegnere un'epidemia ogni malato deve contagiare in media **meno di una** persona. Se ne incontrerebbe quindici, quattordici devono essere già protette. Sono stime, perché il contagio cambia con la densità e le abitudini. E c'è un motivo in più per prendere sul serio il morbillo, nella prossima slide." },

    { t: "conf", h: "Tre risultati sui vaccini", c: [{ h: "Nel mondo", l: ["154 milioni di vite salvate in cinquant'anni", "Di queste, 146 milioni sono bambini sotto i cinque anni"] }, { h: "HPV", l: ["Svezia, oltre un milione e mezzo di ragazze seguite", "Tumore del collo dell'utero: **88 per cento** in meno in chi si era vaccinata prima dei 17 anni"] }, { h: "Morbillo", l: ["Chi si ammala perde dall'11 al 73 per cento degli anticorpi già acquisiti", "Chi si vaccina no"] }],
      sp: "Il morbillo cancella una parte della memoria immunitaria: dopo averlo avuto puoi riprendere malattie che avevi già superato. Il vaccino contro l'**HPV** è offerto gratuitamente, a ragazze **e ragazzi**, a partire dagli undici anni, e protegge anche da altri tumori. Se non l'hai fatto, chiedi al medico o al centro vaccinale fino a che età è gratuito nella tua regione: è una delle poche forme di prevenzione dei tumori che si fa con un'iniezione." },

    { h: "Quando le difese sbagliano", fig: "im-errori", g: 1,
      l: [["Allergia:", "reazione forte a qualcosa di innocuo."], ["Immunodeficienza:", "difese troppo deboli, per nascita o per una malattia."], ["Autoimmunità:", "attacco alle proprie cellule."]],
      sp: "Esempi: pollini e arachidi per le allergie; l'AIDS, causato dall'HIV, per le immunodeficienze; diabete di tipo 1 e artrite reumatoide per l'autoimmunità. Ecco perché «potenziare le difese» è uno slogan senza senso: in due casi su tre il problema è che lavorano **troppo**. Una reazione allergica grave, l'**anafilassi**, è un'emergenza: labbra gonfie, respiro difficile, si usa l'autoiniettore di adrenalina e si chiama il 112." },

    { t: "graf", h: "Il sonno è un'arma", fig: "im-raffreddore", g: 1, cap: "A. A. Prather e altri, 2015",
      l: [["164 volontari", "hanno accettato di farsi mettere un virus nel naso."], ["Prima,", "per una settimana, un sensore aveva misurato quanto dormivano."], ["Sotto le sei ore", "ammalarsi era molto più probabile."]],
      sp: "Che cosa significa 4,5? È un rapporto tra **odds**, cioè tra «quanti si ammalano per ogni persona che resta sana»: in chi dormiva meno di cinque ore era quattro volte e mezzo quello di chi superava le sette. Tutti avevano ricevuto lo stesso virus, nella stessa dose, chiusi nello stesso albergo. Età, stress, fumo e istruzione non spiegavano la differenza. I volontari però erano pochi, quindi il numero esatto è incerto: la direzione no." },

    { t: "graf", h: "Chi si muove si ammala meno", fig: "im-attivi", g: 1, cap: "D. C. Nieman e altri, 2011",
      l: [["1002 adulti", "seguiti per dodici settimane, tra autunno e inverno."], ["Attivi cinque giorni a settimana:", "il 43 per cento di giorni di raffreddore in meno."], ["Anche i sintomi", "erano più leggeri."]],
      sp: "È uno studio **osservativo**: nessuno ha deciso chi doveva allenarsi. Chi si muove forse mangia meglio, dorme di più, è meno stressato. I ricercatori ne hanno tenuto conto nei calcoli, ma un dubbio resta sempre. Il meccanismo però è plausibile: a ogni allenamento milioni di cellule immunitarie, soprattutto Natural Killer, passano nel sangue e poi vanno a pattugliare polmoni e intestino." },

    { t: "graf", h: "La curva a J: una teoria che è cambiata", fig: "im-curvaj", g: 1,
      l: [["Per trent'anni:", "allenarsi troppo «apre una finestra» ai virus."], ["Oggi:", "le cellule che mancano nel sangue si sono spostate nei tessuti."], ["Il rischio c'è,", "ma viene da viaggi, folla, poco sonno, stress."]],
      sp: "La teoria nasceva da maratoneti che dopo la gara dicevano di avere mal di gola. Quando qualcuno ha fatto i tamponi, spesso non c'era nessun virus: era irritazione delle vie aeree. È un bell'esempio di come la scienza si corregge. In pratica non cambia molto: carichi alti **senza recupero** restano una cattiva idea, ma è il contorno da curare più che l'allenamento da temere." },

    { t: "tab", h: "Che cosa aiuta davvero", th: ["Rimedio", "Che cosa dicono gli studi"], r: [["Vaccini", "la protezione più forte e provata"], ["Sonno", "effetto grande"], ["Attività regolare", "meno giorni di malattia"], ["Lavarsi le mani", "meno contagi, costo zero"], ["Vitamina C", "raffreddori: nessuna differenza per quasi tutti"], ["«Immunostimolanti»", "prove deboli o assenti"]],
      sp: "Sulla **vitamina C** la revisione più completa, 29 confronti e oltre undicimila persone, è chiara: presa ogni giorno non riduce il numero di raffreddori, li accorcia appena, dell'8 per cento negli adulti. C'è un'eccezione curiosa: tra maratoneti, sciatori e soldati in condizioni estreme i raffreddori si dimezzavano. Mangiare frutta e verdura copre il fabbisogno. Se manca davvero qualcosa lo dice un esame, non una pubblicità." },

    { h: "Mi alleno o no?", fig: "im-collo", g: 1, cap: "Una regola pratica, non una diagnosi",
      l: [["Naso chiuso, niente febbre:", "attività leggera, se ti senti bene."], ["Febbre o sintomi al petto:", "riposo."], ["Per rientrare:", "un giorno intero senza febbre, poi gradualmente."]],
      sp: "Con la febbre il cuore è già sotto sforzo, e alcuni virus possono infiammarlo: si chiama **miocardite** ed è una delle cause di morte improvvisa nei giovani sportivi. È rara, ma non vale una partita. Se dopo un'influenza senti dolore al petto, palpitazioni o un affanno che non riconosci, fermati e fatti visitare. C'è anche un motivo di squadra: con la febbre sei contagioso." },

    { t: "caso", h: "La finale di domani", p: "Venerdì sera, 38,2 di febbre, dolori dappertutto. Sabato c'è la finale. Un compagno propone: «Prendi qualcosa per abbassarla, gioca e poi riposi».", l: ["Che cosa succede alla febbre se prendi il farmaco?", "Quali sono i rischi, per te e per gli altri?", "Che cosa rispondi?"],
      a: "Il farmaco abbassa la temperatura, non toglie il virus: ti senti meglio ma sei malato come prima. Forza, riflessi e resistenza calano, e con la febbre il cuore corre un rischio raro ma serio. In più contagi la squadra. La risposta: «Resto a casa, e lo dico subito all'allenatore così può organizzarsi».",
      sp: "La parte difficile non è la biologia, è dire di no. Aiuta averne parlato prima, a mente fredda: una squadra può decidere all'inizio dell'anno che chi ha la febbre non gioca, così nessuno deve fare l'eroe la sera prima. È lo stesso principio che si usa per le commozioni cerebrali: la regola protegge chi in quel momento non è nella condizione migliore per decidere." },

    { t: "miti", h: "Vero o falso?", v: [["Prendere freddo fa venire il raffreddore.", false, "Lo fanno venire i virus. In inverno si sta al chiuso e le mucose sono più secche, quindi passano meglio."], ["Troppi vaccini insieme stancano le difese.", false, "Ogni giorno le difese incontrano migliaia di antigeni diversi. Un vaccino ne contiene pochi."], ["L'influenza può essere una malattia seria.", true, "Il raffreddore no, l'influenza sì: ogni inverno causa molti ricoveri, soprattutto tra gli anziani."], ["La febbre va sempre abbassata.", false, "È una difesa. Si interviene se dà molto fastidio, e con i bambini piccoli si chiede al medico."]],
      sp: "Un modo per controllare un'affermazione sulla salute: chiediti chi la dice, se vende qualcosa, e se cita uno studio che puoi trovare. In Italia il sito ISSalute, dell'Istituto Superiore di Sanità, ha una sezione dedicata proprio alle bufale. Usalo prima di inoltrare un messaggio nella chat di famiglia." },

    { t: "chiudi", h: "Varicella e raffreddore: la risposta", fig: "im-memoria", p: ["Il virus della varicella è **uno solo** e cambia pochissimo: le cellule della memoria lo riconoscono anche dopo decenni.", "Il raffreddore è causato da **oltre 200 virus** diversi. Il corpo impara a fermare quello di quest'anno, ma l'anno prossimo ne arriva un altro.", "La memoria funziona in entrambi i casi. Cambia il nemico."],
      sp: "E l'influenza? È una via di mezzo: il virus è uno, ma cambia le punte ogni anno, ed è per questo che il vaccino si rifà. Una curiosità sulla varicella: il virus non se ne va, resta addormentato in un nervo e da anziani può risvegliarsi come **fuoco di Sant'Antonio**. La memoria lo tiene a bada finché le difese sono in forma." },

    { t: "fine", h: "Sei cose da ricordare", l: ["Tre linee: **barriere**, immunità **innata**, immunità **acquisita**.", "I fagociti sono rapidi e generici. I **linfociti** sono lenti la prima volta, ma precisi.", "I T coordinano e uccidono, i B producono **anticorpi**.", "La **memoria** è la base dei vaccini, che proteggono anche chi non può farli.", "**Dormire**, muoversi con regolarità e lavarsi le mani contano più di qualsiasi integratore.", "Con la **febbre** non ci si allena."],
      sp: "Per ripassare, racconta la storia di un virus dal suo punto di vista: come entra, chi lo ferma, chi lo riconosce, che cosa succede se torna. Se nel racconto compaiono muco, macrofago, linfocita T, linfocita B, anticorpo e memoria nell'ordine giusto, hai tutto quello che serve. Nel prossimo argomento scopriremo che umore e stress hanno voce in capitolo." },

    { t: "fonti", h: "Fonti e approfondimenti", l: ["A. Bertelli, materiali di lezione, Liceo Galilei, Verona.", "Istituto Superiore di Sanità, EpiCentro e ISSalute: vaccini, resistenza agli antibiotici.", "A. J. Shattock e altri, 2024, cinquant'anni di vaccinazioni. doi 10.1016/S0140-6736(24)00850-X", "J. Lei e altri, 2020, vaccino HPV e tumore. doi 10.1056/NEJMoa1917338", "M. J. Mina e altri, 2019, morbillo e memoria immunitaria. doi 10.1126/science.aay6485", "A. A. Prather e altri, 2015, sonno e raffreddore. doi 10.5665/sleep.4968", "D. C. Nieman e altri, 2011, attività e raffreddore. doi 10.1136/bjsm.2010.077875", "J. P. Campbell, J. E. Turner, 2018, esercizio e difese. doi 10.3389/fimmu.2018.00648", "H. Hemilä, E. Chalker, 2013, vitamina C. doi 10.1002/14651858.CD000980.pub4"] }
  ]
};
