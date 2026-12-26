/* Il primo soccorso. Fonti: linee guida europee 2025, materiali del prof. Bertelli e studi citati nell'ultima slide. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["il-primo-soccorso"] = {
  v: 2,
  titolo: "Sapere cosa fare",
  sottotitolo: "Il primo soccorso: poche mosse, nell'ordine giusto. Forse le userai una volta sola nella vita. Quella che conta.",
  slides: [
    { t: "cover", fig: "ps-cover", alt: "Una persona fa le compressioni toraciche, accanto c'è un defibrillatore" },

    { t: "apri", h: "Un compagno si accascia senza che nessuno lo abbia toccato. Che cosa fai nei primi tre minuti?", p: ["Siete in palestra. Non risponde. L'insegnante è dall'altra parte del campo, l'ambulanza arriverà tra otto o dieci minuti.", "Scrivi le tue mosse, in ordine. Le confronteremo alla fine."],
      sp: "È la domanda più importante di tutto l'anno, e quella a cui quasi nessuno sa rispondere. Quando succede davvero le persone si bloccano: guardano, aspettano che faccia qualcosa qualcun altro. Chi ha già deciso prima che cosa fare invece si muove. Oggi costruiamo quella sequenza, un pezzo alla volta." },

    { t: "graf", h: "Ogni minuto costa", fig: "ps-minuti", g: 1, cap: "Arresto cardiaco davanti a testimoni, nei casi più favorevoli (modello su 1667 persone)", src: "M. Larsen e altri, 1993",
      l: [["Nessuno interviene:", "ogni minuto toglie 5-6 punti."], ["Qualcuno comprime subito:", "la perdita quasi si dimezza."], ["A dieci minuti:", "35 probabilità su 100 invece di 12."]],
      sp: "Quando il cuore si ferma, nel sangue c'è ancora ossigeno per qualche minuto. Il problema è che nessuno lo sta muovendo, e il cervello è il primo a soffrirne. Le compressioni non «riaccendono» il cuore: fanno il suo lavoro al posto suo, quanto basta per aspettare il defibrillatore. Il tempo che guadagni è tutto lì." },

    { h: "Una catena con quattro anelli", fig: "ps-catena", g: 1, cap: "La catena della sopravvivenza",
      l: [["Tre anelli su quattro", "dipendono da chi è già sul posto."], ["Se ne manca uno,", "la catena si spezza."], ["Non servono medici:", "servono persone che iniziano."]],
      sp: "Un'ambulanza, anche velocissima, impiega diversi minuti. In quel tempo l'unico soccorso possibile sei tu, con i tuoi compagni. Uno chiama, uno comprime, uno corre a prendere il DAE: tre ruoli, tre anelli. Sai dov'è il defibrillatore più vicino alla vostra palestra? Se nessuno alza la mano, cercatelo oggi." },

    { t: "graf", h: "Chi è già lì fa la differenza", fig: "ps-svezia", g: 1, cap: "Persone vive dopo 30 giorni", src: "I. Hasselqvist-Ax e altri, 2015: 30.381 arresti cardiaci in Svezia",
      l: [["Più del doppio:", "10,5 contro 4 su 100."], ["In Svezia", "tre milioni di persone hanno fatto un corso."], ["In Europa", "qualcuno inizia prima dell'ambulanza in poco più di un caso su due."]],
      sp: "I ricercatori hanno guardato ventidue anni di dati. Non è un esperimento, quindi hanno controllato altre spiegazioni possibili: età, luogo, tempi dell'ambulanza. Il vantaggio restava. La percentuale europea è una media: tra un Paese e l'altro va dal 13 all'82 per cento. A fare la differenza è quanti cittadini hanno imparato, e molti Paesi iniziano dalla scuola." },

    { t: "passi", h: "Quattro mosse, sempre in quest'ordine", v: [["Sicurezza", "Traffico, corrente, fuoco, acqua? Se è pericoloso non avvicinarti e chiama."], ["Valuta", "Chiamalo a voce alta, scuoti piano le spalle. Risponde?"], ["Chiama il 112", "Se non risponde, subito. In vivavoce."], ["Intervieni", "Solo con ciò che sai fare."]],
      sp: "La prima regola del soccorso è non diventare la seconda vittima: due persone a terra sono peggio di una. In Italia non prestare aiuto a chi è in pericolo è un reato, l'**omissione di soccorso**. Nessuno però ti chiede di fare il medico: il minimo richiesto dalla legge è avvisare i soccorsi. Se siete in tanti, indica una persona precisa: «Tu, con la felpa rossa, chiama il 112»." },

    { h: "Che cosa dire al 112", fig: "ps-112", g: 1,
      l: [["Prima dove, poi che cosa:", "se cade la linea sanno già dove andare."], ["Vivavoce:", "ti restano le mani libere."], ["Non riattaccare:", "l'operatore ti guida passo per passo."]],
      sp: "Un esempio che dura dieci secondi: «Sono nella palestra del Liceo Galilei, sede succursale, ingresso dal cortile. Un ragazzo di 16 anni è caduto mentre correva, non risponde. Sono in vivavoce accanto a lui». Mandate anche qualcuno ad aspettare l'ambulanza al cancello: cercare l'ingresso giusto fa perdere minuti preziosi." },

    { h: "Due domande decidono tutto", fig: "ps-schema", g: 1,
      l: [["Prima domanda:", "risponde?"], ["Seconda domanda:", "respira **normalmente**?"], ["Come si guarda:", "testa indietro, mento su. Guarda il torace, ascolta, senti l'aria."]],
      sp: "Non cercare il polso: chi non è esperto perde tempo e sbaglia. Attenzione ai respiri che ingannano. Subito dopo un arresto possono comparire boccheggiamenti lenti e rumorosi, il **gasping**, o brevi scosse simili a convulsioni. Un atleta può sembrare solo affannato. Se non risponde e hai un dubbio, trattalo come un arresto: se ti sbagli, i rischi sono minimi." },

    { h: "Respira ma non risponde", fig: "ps-pls", g: 1, cap: "Posizione laterale di sicurezza, vista dall'alto",
      l: [["A che cosa serve:", "la lingua e il vomito non chiudono la gola."], ["Poi", "resta lì e controlla il respiro di continuo."], ["Mai", "se sospetti un trauma alla schiena o al collo, salvo pericolo."]],
      sp: "Come si fa: inginocchiati di fianco, metti il braccio vicino a te ad angolo retto, porta l'altra mano sulla sua guancia, solleva il ginocchio più lontano e usalo come leva per ruotarlo verso di te. Poi inclina un po' la testa indietro. Se il respiro cambia o si ferma, rimettilo sulla schiena e inizia le compressioni." },

    { h: "Non respira: comprimi", fig: "ps-rcp", g: 1, cap: "Le compressioni toraciche",
      l: [["Dove:", "al centro del torace, metà inferiore dello sterno."], ["Quanto:", "forte, e lascia risalire ogni volta."], ["Ritmo:", "30 compressioni e 2 ventilazioni se sei addestrato, altrimenti solo compressioni."]],
      sp: "Spingi con il peso del corpo, non con i muscoli delle braccia: se i gomiti si piegano ti stanchi in un attimo. Cinque centimetri sono tanti, più di quanto immagini. Può capitare di sentire scricchiolare una costola: continua. Una costola guarisce, un arresto senza compressioni no. Ci si ferma solo quando arrivano i soccorsi, la persona si muove o non ce la fai più." },

    { t: "prova", min: 5, h: "Trova il ritmo giusto", l: ["Metti a terra uno zaino pieno o un tappetino arrotolato. **Mai provare su una persona.**", "Inginocchiati, braccia tese, e comprimi per 30 secondi mentre un compagno conta.", "Obiettivo: tra **50 e 60** compressioni.", "Adesso continua per due minuti senza fermarti. Il compagno conta di nuovo negli ultimi 30 secondi."],
      os: ["Quasi tutti all'inizio vanno troppo veloci e poco a fondo.", "Dopo un minuto il ritmo o la profondità calano, anche in chi è allenato: per questo ci si dà il cambio ogni due minuti."],
      sp: "Un trucco: canta a mente una canzone tra 100 e 120 battiti al minuto. Il cambio va organizzato prima: chi sta per entrare si inginocchia già dall'altra parte, così la pausa dura pochi secondi. Uno zaino non insegna la profondità giusta: per quella serve un manichino, e quindi un corso." },

    { h: "Il defibrillatore parla da solo", fig: "ps-dae", g: 1, cap: "Il disegno è anche sulle placche",
      l: [["1.", "Accendilo e segui la voce."], ["2.", "Placche sul torace nudo e asciutto."], ["3.", "Nessuno tocca durante analisi e scarica."], ["4.", "Subito dopo riprendi a comprimere."]],
      sp: "Il **DAE** legge il ritmo del cuore e decide lui se serve la scarica: su un cuore sano non la dà, quindi non puoi fare danni. In Italia, dalla legge 116 del 2021, può usarlo chiunque per soccorrere, anche senza corso. Lo riconosci dal cartello verde con il cuore e il fulmine. Mentre uno lo prepara, l'altro continua le compressioni." },

    { t: "graf", h: "A scuola se ne salvano quasi due su tre", fig: "ps-scuola", g: 1, cap: "Arresti cardiaci in 1710 scuole superiori degli Stati Uniti che avevano un DAE", src: "J. Drezner e altri, 2009",
      l: [["14 erano studenti atleti", "di circa 16 anni: 9 si sono salvati."], ["Quasi sempre", "qualcuno ha iniziato subito le compressioni."], ["Il segreto:", "DAE vicino e persone preparate."]],
      sp: "Confronta con la Svezia: 10 su 100 per strada, 64 su 100 qui. Non perché i ragazzi americani siano più forti, ma perché tutto succedeva davanti a testimoni, il DAE era a due passi e qualcuno sapeva usarlo. Lo stesso studio dice però che solo quattro scuole su dieci facevano le prove ogni anno. Un piano scritto che nessuno ha mai provato vale poco." },

    { t: "quiz", h: "Un ragazzo a terra non risponde. Ogni tanto fa un respiro rumoroso. Che cosa fai?",
      o: ["Lo metto su un fianco, perché sta respirando", "Chiamo il 112 e inizio a comprimere", "Aspetto un minuto per vedere se si riprende", "Gli alzo le gambe e gli bagno il viso"], ok: 1,
      pq: "Quello è **gasping**: respiri che non servono a niente. Se non risponde e non respira normalmente è un arresto cardiaco. 112 in vivavoce, DAE, compressioni.",
      sp: "È l'errore che costa più vite, perché quei respiri sembrano un buon segno. Gambe alzate e acqua sul viso si usano in uno svenimento, che è un'altra cosa: chi sviene torna a rispondere in pochi secondi, appena è sdraiato. Se dopo pochi secondi non risponde, non è un semplice svenimento." },

    { h: "Qualcosa di traverso", fig: "ps-soffoca", g: 1, cap: "Se si libera ci si ferma, altrimenti si alternano",
      l: [["Tossisce forte?", "Incoraggialo. Non dare pacche."], ["Non riesce più a tossire o parlare?", "5 colpi, poi 5 compressioni, e di nuovo."], ["Perde coscienza?", "112 e compressioni toraciche."]],
      sp: "Se tossisce vuol dire che l'aria passa ancora, e la tosse è più efficace di qualsiasi manovra. Per le compressioni addominali: pugno tra ombelico e sterno, l'altra mano sopra, strappo verso di te e verso l'alto. Se non si libera, qualcuno chiama il 112 mentre tu continui. Chi ha ricevuto compressioni addominali va comunque visitato. Non infilare le dita in bocca alla cieca." },

    { h: "Colpo di calore: raffredda subito", fig: "ps-caldo", g: 1,
      l: [["Segnali:", "sforzo al caldo, confusione, barcolla, dice cose strane."], ["Che cosa fare:", "112 e acqua fredda su tutto il corpo."], ["Funziona:", "in 18 anni di una corsa americana, 274 casi immersi subito e 274 salvi."]],
      sp: "La confusione è il segnale che distingue un'emergenza da un semplice colpo di caldo: vuol dire che il cervello si sta surriscaldando. L'ombra e una bottiglietta non bastano. La regola degli esperti è «prima raffredda, poi trasporta». Se non c'è una vasca vanno bene doccia fredda, tubo dell'acqua, teli bagnati cambiati spesso, ghiaccio. Studio: J. DeMartini e altri, 2015." },

    { t: "tab", h: "Malori: riconoscerli e agire", th: ["Che cosa vedi", "Che cosa può essere", "Che cosa fai"], r: [["Pallido, gli gira la testa, si accascia, torna in sé in pochi secondi", "svenimento", "sdraiato, gambe sollevate, aria. Se non si riprende subito: 112"], ["Ha il diabete, trema, suda, è confuso", "calo di zuccheri", "se è sveglio, 15-20 g di zucchero o un succo. Si ripete dopo 15 minuti"], ["Gonfiore di viso e gola, respira male, macchie sulla pelle", "reazione allergica grave", "112, adrenalina con la sua penna, nella coscia"], ["Fischio nel respiro, non riesce a dire una frase", "crisi d'asma", "seduto, il suo inalatore. Se non migliora: 112"], ["Scosse di tutto il corpo, non risponde", "crisi epilettica", "proteggi la testa, guarda l'ora, niente in bocca. Finita la crisi, controlla il respiro"]],
      sp: "Regole valide per tutti: mai cibo o bevande a chi non è del tutto cosciente, perché può soffocare. Mai dare un farmaco che non è suo. In una crisi epilettica non bloccare braccia e gambe e chiama il 112 se dura più di cinque minuti, se si ripete o se è la prima volta. Se conosci la malattia di un compagno, chiedigli oggi, con calma, che cosa vorrebbe che tu facessi." },

    { h: "Sangue: premi forte", fig: "ps-sangue", g: 1,
      l: [["Prima", "pressione diretta, a lungo. Se la garza si inzuppa, aggiungine un'altra sopra."], ["Laccio:", "solo per un'emorragia violenta di braccio o gamba. Scrivi l'ora, non allentarlo."], ["Naso:", "testa in **avanti**, narici strette per 10 minuti."]],
      sp: "Se puoi metti i guanti, o interponi un sacchetto pulito. Il laccio va 5-7 centimetri sopra la ferita, mai su un'articolazione, e si stringe finché il sangue si ferma: fa male, ed è normale. Pallore, sudore freddo e battito veloce dicono che la persona sta perdendo troppo sangue: 112, sdraiata, coperta. Per una ferita piccola: acqua, disinfettante, garza." },

    { h: "Ustione: venti minuti d'acqua", fig: "ps-ustione", g: 1,
      l: [["Subito:", "acqua corrente fresca, per 20 minuti."], ["Poi:", "via anelli e orologio, garza pulita o pellicola."], ["Mai:", "ghiaccio, olio, dentifricio, pomate. Le bolle non si rompono."]],
      sp: "Venti minuti sembrano eterni, ma contano. In uno studio australiano su 2495 bambini ustionati, in chi aveva ricevuto venti minuti di acqua corrente entro tre ore il rischio di dover fare un innesto di pelle calava di oltre un terzo. Il calore infatti continua a danneggiare i tessuti anche dopo che ti sei allontanato dalla fonte. Studio: B. Griffin e altri, 2020." },

    { t: "tab", h: "I traumi in palestra", th: ["Trauma", "Che cosa succede", "Che cosa fai"], r: [["Contusione", "un colpo, un livido", "freddo in un panno, riposo"], ["Crampo", "contrazione involontaria", "allunga piano il muscolo"], ["Stiramento, strappo", "fibre allungate o rotte, dolore improvviso", "fermati, fascia, freddo, visita"], ["Distorsione", "l'articolazione si torce, soffrono i legamenti", "proteggi, fascia, alza"], ["Lussazione", "le ossa escono dalla sede", "**ferma così com'è**, 112 o pronto soccorso"], ["Frattura", "l'osso si rompe", "**ferma così com'è**, anche le articolazioni vicine"]],
      sp: "Il ghiaccio non si mette mai direttamente sulla pelle: un panno in mezzo, 15-20 minuti alla volta. Rimettere a posto un'articolazione uscita è un gesto da film: può ferire vasi e nervi, lo fa solo un medico. Se dopo una distorsione non riesci a fare quattro passi, o fa molto male premendo sull'osso, serve una radiografia." },

    { h: "Caviglia girata: proteggi, poi muovi", fig: "ps-caviglia", g: 1,
      l: [["Lo schema classico:", "**RICE**, cioè riposo, ghiaccio, compressione, elevazione."], ["Oggi si aggiunge", "il movimento graduale dopo i primi giorni."], ["Il ghiaccio", "serve soprattutto a sentire meno dolore."]],
      sp: "RICE va ancora bene per le prime ore. Ma restare immobili per settimane fa guarire peggio: il legamento ha bisogno di carico leggero per ricostruirsi forte. Dal 2019 molti fisioterapisti usano una sigla più completa, **PEACE & LOVE**: prima proteggere, poi caricare, fare movimento ed esercizi, con fiducia. Massaggi e calore subito dopo il trauma restano sconsigliati." },

    { h: "Un colpo alla testa", fig: "ps-testa", g: 1, cap: "Basta uno di questi segnali",
      l: [["Fuori dal campo", "subito, anche se «sta meglio»."], ["Visita medica,", "e non resta da solo nelle ore dopo."], ["112", "se perde i sensi, vomita più volte, ha convulsioni o peggiora."]],
      sp: "La **commozione cerebrale** non si vede da fuori: niente sangue, spesso nessun livido. I sintomi possono comparire dopo ore, oppure sparire e tornare. Un secondo colpo mentre il cervello sta ancora recuperando può essere molto grave. Secondo gli esperti servono uno o due giorni di riposo relativo, poi si riprende un passo alla volta, con il via libera del medico." },

    { t: "caso", h: "«Sto bene, fammi rientrare»", p: "Finale del torneo di istituto. Marco sbatte la testa contro un avversario. Resta seduto, un po' confuso, e chiede due volte quanto stiamo. Dopo cinque minuti si alza: «Sto bene, fammi rientrare». Mancano dieci minuti e senza di lui siete in dieci.",
      l: ["Può rientrare?", "Quale segnale hai notato?", "Che cosa dici ai compagni che protestano?"],
      a: "**No**, e non c'è nulla da discutere. Chiedere due volte il punteggio è un vuoto di memoria: basta quello. Oggi Marco ha finito, va visto da un medico e qualcuno deve restare con lui. Ai compagni: una partita si rigioca, un secondo colpo su un cervello già scosso può lasciare danni per sempre. Non decide Marco, perché chi ha una commozione spesso non se ne rende conto.",
      sp: "Prova a pensare a come avreste reagito davvero, in finale. La pressione del gruppo è uno dei motivi per cui le commozioni vengono nascoste. Le regole di molti sport oggi permettono un cambio in più proprio per questo. Un buon capitano è quello che chiede il cambio per il compagno, non quello che lo rimanda in campo." },

    { t: "miti", h: "Vero o falso", v: [["Prima delle compressioni devo sentire il polso", false, "Chi non è esperto perde tempo e sbaglia. Bastano due segni: non risponde e non respira normalmente."], ["Il DAE può dare la scossa a chi non ne ha bisogno", false, "Analizza il cuore da solo e dà la scarica soltanto se serve."], ["Se il naso sanguina la testa va indietro", false, "Il sangue finirebbe in gola. Testa in avanti e narici strette per dieci minuti."], ["Anche solo le compressioni, senza ventilazioni, aiutano", true, "Se non sei addestrato o non te la senti, comprimi senza fermarti. È molto meglio che non fare nulla."], ["Durante una crisi epilettica si mette qualcosa tra i denti", false, "Mai: si rompono i denti e si può soffocare. Si protegge la testa e si guarda l'orologio."]],
      sp: "Molte di queste idee arrivano dai film, dove servono a rendere la scena più drammatica. Nella realtà il soccorso è fatto di gesti semplici e ripetuti. Se ricordi una cosa sola di questa slide, ricorda la quarta: fare qualcosa di imperfetto è quasi sempre meglio che aspettare." },

    { t: "chiudi", h: "Allora, che cosa fai nei primi tre minuti?", fig: "ps-schema", cap: "La sequenza completa",
      p: ["**Primi dieci secondi:** guardo se il posto è sicuro, lo chiamo, gli scuoto le spalle.", "**Entro mezzo minuto:** 112 in vivavoce. Indico un compagno: «Tu, porta il DAE».", "**Subito dopo:** controllo il respiro per non più di dieci secondi. Non respira normalmente: comprimo al centro del torace, 100-120 al minuto, e non mi fermo.", "Riprendi le mosse che avevi scritto: che cosa mancava?"],
      sp: "Questa lezione ti dà la sequenza, non la mano. I gesti si imparano su un manichino, in un corso **BLSD** di poche ore: chiedi alla scuola come frequentarne uno, bastano una mattina e un po' di pazienza. Poi ripassa ogni anno, perché si dimentica in fretta. Tre milioni di svedesi lo hanno fatto." },

    { t: "fine", h: "Sei cose da ricordare", l: ["Sicurezza, valutazione, 112, intervento. Sempre in quest'ordine.", "Non risponde e non respira normalmente: compressioni al centro del torace, 5-6 cm, 100-120 al minuto.", "Il DAE lo può usare chiunque: si accende e guida lui.", "Respira ma non risponde: posizione laterale di sicurezza.", "Colpo di calore: acqua fredda su tutto il corpo. Ustione: acqua corrente per 20 minuti.", "Colpo alla testa: fuori dal campo per tutto il giorno. Fratture e lussazioni: ferme così come sono."],
      sp: "Per ripassare chiudi gli occhi e immagina la vostra palestra. Dov'è il telefono? Dov'è il DAE? Da che ingresso entra l'ambulanza? Ripercorri le mosse ad alta voce, come un atleta che visualizza la gara. È uno dei modi più efficaci per ricordarsele quando servono davvero." },

    { t: "fonti", h: "Fonti", l: ["European Resuscitation Council, linee guida 2025, supporto vitale di base negli adulti. doi 10.1016/j.resuscitation.2025.110771", "European Resuscitation Council, linee guida 2025, primo soccorso. doi 10.1016/j.resuscitation.2025.110752", "Italian Resuscitation Council, ircouncil.it.", "M. Larsen e altri, 1993, sopravvivenza e tempi di intervento. doi 10.1016/s0196-0644(05)81302-2", "I. Hasselqvist-Ax e altri, 2015, compressioni prima dell'ambulanza. doi 10.1056/NEJMoa1405796", "J. T. Gräsner e altri, 2020, arresti cardiaci in Europa. doi 10.1016/j.resuscitation.2019.12.042", "J. Drezner e altri, 2009, DAE nelle scuole. doi 10.1161/CIRCULATIONAHA.109.855890", "J. DeMartini e altri, 2015, acqua fredda e colpo di calore. doi 10.1249/MSS.0000000000000409", "B. Griffin e altri, 2020, acqua corrente e ustioni. doi 10.1016/j.annemergmed.2019.06.028", "B. Dubois, J. F. Esculier, 2020, PEACE & LOVE. doi 10.1136/bjsports-2019-101253", "J. Patricios e altri, 2023, commozione cerebrale nello sport. doi 10.1136/bjsports-2023-106898", "Legge 4 agosto 2021, n. 116, sui defibrillatori; articolo 593 del Codice penale."] }
  ]
};
