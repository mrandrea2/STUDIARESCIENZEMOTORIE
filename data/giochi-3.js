/* =========================================================
   GIOCHI DI RIPASSO — Classe quarta e quinta
   ========================================================= */
window.GAMES = window.GAMES || {};

GAMES["il-sistema-nervoso"] = {
  quiz: [
    ["Da cosa è formato il sistema nervoso centrale?", ["Nervi cranici e nervi spinali", "Encefalo e midollo spinale", "Cervello e nervi motori", "Simpatico e parasimpatico"], 1, "Il sistema nervoso periferico è formato da nervi e gangli."],
    ["Quale parte dell'encefalo coordina movimento ed equilibrio?", ["Ipotalamo", "Cervelletto", "Bulbo", "Lobo occipitale"], 1, "Confronta il movimento voluto con quello eseguito e lo corregge."],
    ["La guaina mielinica serve a…", ["Rendere la conduzione dell'impulso più veloce", "Produrre i neurotrasmettitori della sinapsi", "Ricevere i segnali dagli altri neuroni", "Rallentare l'impulso per proteggere il nervo"], 0, "L'impulso salta da un nodo di Ranvier all'altro (conduzione saltatoria)."],
    ["Il potenziale di riposo di un neurone è circa…", ["+30 mV", "0 mV", "−70 mV", "−200 mV"], 2, "L'interno della cellula è negativo rispetto all'esterno."],
    ["Durante la depolarizzazione…", ["Il potassio entra nella cellula", "Il sodio esce dalla cellula", "Il calcio esce dalla cellula", "Il sodio entra nella cellula"], 3, "Poi il potassio esce e la cellula si ripolarizza."],
    ["Il sistema simpatico prepara il corpo a…", ["Riposo e digestione", "Attacco o fuga", "Sonno profondo", "Crescita"], 1, "Aumenta FC, pressione e glicemia; il parasimpatico fa l'opposto."],
    ["Quale neurotrasmettitore agisce sulla placca neuromuscolare?", ["Dopamina", "Noradrenalina", "Acetilcolina", "Serotonina"], 2, "Viene liberato dal motoneurone e fa contrarre la fibra."],
    ["Nelle prime settimane di allenamento della forza si migliora soprattutto per…", ["Ipertrofia: aumento rapido del diametro delle fibre muscolari", "Adattamenti nervosi: più unità motorie reclutate e meglio sincronizzate", "Adattamenti vascolari: più capillari intorno a ogni fibra", "Adattamenti ossei: aumento della densità minerale"], 1, "L'ipertrofia arriva dopo alcune settimane."]
  ],
  vf: [
    ["Il potenziale d'azione segue la legge del tutto o nulla.", true, "Se lo stimolo supera la soglia, l'impulso parte sempre con la stessa ampiezza."],
    ["I nervi spinali sono 12 paia.", false, "Sono 31 paia; i nervi cranici sono 12 paia."],
    ["Il riflesso rotuleo non passa dal cervello.", true, "È un arco riflesso midollare."],
    ["I fusi neuromuscolari misurano l'allungamento del muscolo.", true, "Gli organi tendinei del Golgi misurano invece la tensione."],
    ["Il cervello non cambia più dopo l'infanzia.", false, "La plasticità neurale continua per tutta la vita."],
    ["La corteccia motoria si trova nel lobo frontale.", true, "Nel giro precentrale."]
  ],
  flash: [
    ["SNC", "Sistema nervoso centrale: encefalo e midollo spinale."],
    ["SNP", "Sistema nervoso periferico: 12 paia di nervi cranici e 31 paia di nervi spinali."],
    ["Neurone", "Cellula nervosa: dendriti, corpo cellulare, assone."],
    ["Sinapsi", "Punto di contatto tra due neuroni o tra neurone e muscolo."],
    ["Potenziale d'azione", "Inversione rapida del potenziale di membrana che trasmette l'impulso."],
    ["Simpatico", "Sistema \"attacco o fuga\": prepara all'azione."],
    ["Parasimpatico", "Sistema \"riposo e digestione\": favorisce il recupero."],
    ["Plasticità neurale", "Capacità del sistema nervoso di modificarsi con l'esperienza e l'allenamento."]
  ],
  abbina: [
    ["Cervelletto", "Coordinazione ed equilibrio"],
    ["Mielina", "Conduzione veloce"],
    ["Acetilcolina", "Placca neuromuscolare"],
    ["Fuso neuromuscolare", "Sente l'allungamento"],
    ["Golgi", "Sente la tensione del tendine"],
    ["Simpatico", "Attacco o fuga"]
  ],
  completa: [
    "Il sistema nervoso centrale è formato da encefalo e midollo {spinale}.",
    "Il {cervelletto} coordina movimento ed equilibrio.",
    "Durante la depolarizzazione entra il {sodio}.",
    "Il sistema {parasimpatico} favorisce riposo e digestione."
  ]
};

GAMES["il-sistema-endocrino"] = {
  quiz: [
    ["Le ghiandole endocrine rilasciano i loro prodotti…", ["In un dotto verso l'esterno", "Direttamente nel sangue", "Nell'intestino", "Nella saliva"], 1, "Le ghiandole esocrine invece usano un dotto (es. ghiandole sudoripare)."],
    ["Quale ghiandola è considerata la \"direttrice d'orchestra\"?", ["Tiroide", "Ipofisi", "Pancreas", "Surrene"], 1, "È controllata dall'ipotalamo e regola molte altre ghiandole."],
    ["Quale ormone abbassa la glicemia?", ["Glucagone", "Insulina", "Cortisolo", "Adrenalina"], 1, "È prodotto dalle cellule beta del pancreas."],
    ["Durante l'esercizio intenso l'adrenalina…", ["Aumenta, alzando FC e disponibilità di energia", "Diminuisce, per risparmiare il glucosio del sangue", "Resta stabile, perché agisce solo a riposo", "Aumenta, rallentando il battito e il respiro"], 0, "È prodotta dalla parte midollare del surrene."],
    ["La tiroide produce ormoni che regolano…", ["Il metabolismo", "La vista", "La digestione delle proteine", "La coagulazione"], 0, "T3 e T4 aumentano il consumo energetico delle cellule."],
    ["Quale organo produce l'eritropoietina (EPO)?", ["Fegato", "Reni", "Cuore", "Polmoni"], 1, "Stimola la produzione di globuli rossi; il suo uso esterno è doping."],
    ["Il cortisolo è…", ["Un ormone che abbassa la glicemia dopo i pasti", "Un neurotrasmettitore liberato dai muscoli", "Un enzima che digerisce le proteine", "Un ormone dello stress che mobilita energia"], 3, "Se resta alto a lungo, deprime le difese immunitarie."],
    ["Il meccanismo che riporta un ormone ai valori normali si chiama…", ["Feedback positivo", "Feedback negativo", "Riflesso", "Omeostasi zero"], 1, "Come un termostato: quando il valore sale, la produzione cala."]
  ],
  vf: [
    ["Il pancreas è una ghiandola sia endocrina sia esocrina.", true, "Produce ormoni (insulina, glucagone) ed enzimi digestivi."],
    ["L'ormone della crescita (GH) aumenta con l'esercizio e durante il sonno profondo.", true, "Favorisce riparazione e crescita dei tessuti."],
    ["Il glucagone abbassa la glicemia.", false, "La alza, facendo liberare glucosio dal fegato."],
    ["La melatonina regola il ritmo sonno-veglia.", true, "È prodotta dall'epifisi soprattutto al buio."],
    ["Il testosterone è prodotto solo dagli uomini.", false, "È presente anche nelle donne, in quantità minori."],
    ["Gli squilibri ormonali possono peggiorare la prestazione sportiva.", true, "Ad esempio nella sindrome da sovrallenamento."]
  ],
  flash: [
    ["Ormone", "Messaggero chimico rilasciato nel sangue che agisce su organi bersaglio."],
    ["Ipotalamo-ipofisi", "Asse che controlla gran parte del sistema endocrino."],
    ["Insulina", "Pancreas: fa entrare il glucosio nelle cellule e abbassa la glicemia."],
    ["Glucagone", "Pancreas: alza la glicemia liberando glucosio dal fegato."],
    ["Adrenalina", "Surrene midollare: ormone dell'azione, aumenta FC e glicemia."],
    ["Cortisolo", "Surrene corticale: ormone dello stress."],
    ["Tiroxina (T4)", "Tiroide: regola il metabolismo."],
    ["EPO", "Reni: stimola la produzione di globuli rossi."]
  ],
  abbina: [
    ["Pancreas", "Insulina e glucagone"],
    ["Surrene", "Adrenalina e cortisolo"],
    ["Tiroide", "T3 e T4"],
    ["Reni", "Eritropoietina"],
    ["Epifisi", "Melatonina"],
    ["Ipofisi", "Ormone della crescita"]
  ],
  completa: [
    "L'{insulina} abbassa la glicemia.",
    "L'ipofisi è controllata dall'{ipotalamo}.",
    "L'{adrenalina} aumenta durante l'esercizio intenso.",
    "L'EPO è prodotta dai {reni}."
  ]
};

GAMES["il-sistema-immunitario"] = {
  quiz: [
    ["L'immunità innata è…", ["Specifica e con memoria", "Rapida e aspecifica", "Presente solo dopo i vaccini", "Formata solo da anticorpi"], 1, "È la prima linea di difesa: barriere, fagociti, infiammazione."],
    ["Quali cellule producono gli anticorpi?", ["Linfociti T citotossici", "Linfociti B (plasmacellule)", "Macrofagi e neutrofili", "Cellule Natural Killer"], 1, "I linfociti B, attivati, diventano plasmacellule."],
    ["I linfociti T maturano…", ["Nel timo", "Nel fegato", "Nello stomaco", "Nei reni"], 0, "Il timo è un organo linfoide primario come il midollo osseo."],
    ["Un vaccino agisce…", ["Insegnando al sistema immunitario a riconoscere un agente e creando memoria", "Uccidendo direttamente i virus e i batteri già presenti nel sangue", "Fornendo anticorpi già pronti che durano per tutta la vita", "Bloccando l'infiammazione per non far sentire i sintomi"], 0, "È un'immunizzazione attiva."],
    ["Una malattia autoimmune si verifica quando…", ["Il sistema immunitario reagisce a sostanze innocue come i pollini", "Il corpo produce troppo pochi globuli bianchi per difendersi", "Un virus resta nascosto nelle cellule per molti anni", "Il sistema immunitario attacca le cellule del proprio corpo"], 3, "Esempi: diabete di tipo 1, artrite reumatoide."],
    ["I linfonodi fanno parte…", ["Dell'apparato digerente", "Del sistema linfatico", "Del sistema nervoso", "Dell'apparato respiratorio"], 1, "Filtrano la linfa e ospitano i linfociti."],
    ["Cosa riconosce un anticorpo?", ["Qualunque batterio", "Le cellule del sangue", "Un antigene specifico", "Tutti i virus insieme"], 2, "Ogni anticorpo si lega a un antigene preciso, come chiave e serratura."],
    ["L'attività fisica moderata e regolare…", ["Riduce i globuli bianchi", "Sostiene il sistema immunitario", "Aumenta l'infiammazione cronica", "Indebolisce le difese per giorni"], 1, "Sforzi molto lunghi e intensi senza recupero possono invece ridurle temporaneamente."]
  ],
  vf: [
    ["La pelle è una barriera dell'immunità innata.", true, "Insieme alle mucose, è la prima difesa."],
    ["La febbre è sempre inutile.", false, "Moderata, aiuta a contrastare l'infezione."],
    ["I macrofagi inglobano e distruggono i microrganismi.", true, "È il processo di fagocitosi."],
    ["L'immunità acquisita ha memoria.", true, "Al secondo incontro con lo stesso agente la risposta è più rapida."],
    ["Gli antibiotici funzionano contro i virus.", false, "Agiscono sui batteri, non sui virus."],
    ["Stress cronico e poco sonno possono indebolire le difese.", true, "È il collegamento studiato dalla PNEI."]
  ],
  flash: [
    ["Immunità innata", "Difesa rapida e aspecifica: barriere, fagociti, infiammazione."],
    ["Immunità acquisita", "Difesa specifica e con memoria: linfociti B e T."],
    ["Antigene", "Molecola riconosciuta come estranea dal sistema immunitario."],
    ["Anticorpo", "Proteina a Y prodotta dai linfociti B che si lega a un antigene."],
    ["Linfociti T", "Coordinano la risposta (helper) o uccidono cellule infette (citotossici)."],
    ["Sistema linfatico", "Vasi e linfonodi che drenano i liquidi e filtrano la linfa."],
    ["Vaccino", "Stimola la memoria immunitaria senza causare la malattia."],
    ["Autoimmunità", "Il sistema immunitario attacca i tessuti del proprio corpo."]
  ],
  abbina: [
    ["Linfociti B", "Anticorpi"],
    ["Timo", "Maturazione dei linfociti T"],
    ["Macrofagi", "Fagocitosi"],
    ["Linfonodi", "Filtrano la linfa"],
    ["Vaccino", "Memoria immunitaria"],
    ["Pelle", "Barriera fisica"]
  ],
  completa: [
    "Gli anticorpi sono prodotti dai linfociti {B}.",
    "L'immunità {innata} è rapida e aspecifica.",
    "Il {vaccino} crea memoria immunitaria.",
    "Un anticorpo riconosce uno specifico {antigene}."
  ]
};

GAMES["pnei-lifestyle-e-salute"] = {
  quiz: [
    ["Cosa significa PNEI?", ["Prevenzione Nutrizionale e Igiene", "Psico-Neuro-Endocrino-Immunologia", "Piano Nazionale di Educazione Igienica", "Pressione Neurale e Immunità"], 1, "Studia come mente, sistema nervoso, ormoni e difese comunicano."],
    ["Lo stress cronico tende a…", ["Abbassare il cortisolo e rafforzare le difese", "Migliorare il sonno profondo e la memoria", "Ridurre l'infiammazione e la pressione", "Mantenere alto il cortisolo e indebolire le difese"], 3, "Un po' di stress acuto è utile, quello cronico no."],
    ["Cosa sono le exerchine (o miochine)?", ["Integratori assunti prima dell'esercizio per aumentare la concentrazione", "Scarti dell'esercizio che il corpo deve eliminare il prima possibile", "Molecole rilasciate dal muscolo che lavora, con effetti positivi su tutto il corpo", "Ormoni dello stress prodotti solo quando si è troppo allenati"], 2, "Il muscolo in contrazione si comporta come un organo che comunica."],
    ["La respirazione diaframmatica lenta…", ["Attiva il simpatico e aumenta il battito", "Favorisce il parasimpatico e riduce lo stress", "Blocca la produzione di melatonina", "Aumenta la pressione e la vigilanza"], 1, "Rallenta il battito e calma il sistema nervoso."],
    ["L'asse dello stress è formato da…", ["Ipotalamo, ipofisi e surrene", "Ipotalamo, tiroide e pancreas", "Epifisi, timo e milza", "Ipofisi, fegato e rene"], 0, "Asse HPA: porta alla produzione di cortisolo."],
    ["Quale stile alimentare ha un effetto antinfiammatorio?", ["Ricco di zuccheri e fritti", "Dieta mediterranea", "Solo carne", "Digiuno continuo"], 1, "Verdura, frutta, legumi, pesce e olio d'oliva."],
    ["Dormire poco prima di una verifica…", ["Aumenta la memoria a breve termine", "Non ha effetti prima dei 18 anni", "Migliora l'attenzione grazie al cortisolo", "Peggiora memoria, attenzione e umore"], 3, "Il sonno è parte attiva dello studio e del recupero."],
    ["Il nervo vago è legato…", ["Al sistema simpatico", "Al sistema nervoso somatico", "Al sistema parasimpatico", "Al midollo spinale lombare"], 2, "Rallenta il cuore e favorisce digestione e recupero."]
  ],
  vf: [
    ["Mente e corpo si influenzano a vicenda.", true, "È il principio di base della PNEI."],
    ["L'attività fisica regolare ha effetti antinfiammatori.", true, "Anche grazie alle exerchine."],
    ["Il sonno serve solo a riposare i muscoli.", false, "Serve anche a memoria, ormoni e difese immunitarie."],
    ["Respirare con il diaframma può aiutare la concentrazione.", true, "Riduce l'agitazione e migliora il controllo."],
    ["Lo stress acuto è sempre dannoso.", false, "Uno stress breve e gestibile prepara all'azione."],
    ["Lo stile di vita influenza il rischio di malattie metaboliche.", true, "Alimentazione, movimento e sonno contano molto."]
  ],
  flash: [
    ["PNEI", "Psico-Neuro-Endocrino-Immunologia: studia la comunicazione tra mente, nervi, ormoni e difese."],
    ["Asse HPA", "Ipotalamo-ipofisi-surrene: il circuito dello stress."],
    ["Cortisolo cronico", "Se resta alto, indebolisce le difese e altera sonno e umore."],
    ["Exerchine", "Molecole rilasciate dal muscolo durante l'esercizio, con effetti benefici."],
    ["Respirazione diaframmatica", "Respiro lento con la pancia che attiva il parasimpatico."],
    ["Nervo vago", "Principale nervo del parasimpatico."],
    ["Infiammazione cronica", "Infiammazione di basso grado legata a stile di vita scorretto."],
    ["Igiene del sonno", "Orari regolari, niente schermi prima di dormire, stanza buia."]
  ],
  abbina: [
    ["Asse HPA", "Stress"],
    ["Exerchine", "Muscolo che comunica"],
    ["Nervo vago", "Parasimpatico"],
    ["Dieta mediterranea", "Effetto antinfiammatorio"],
    ["Melatonina", "Sonno"],
    ["Diaframma", "Respiro lento"]
  ],
  completa: [
    "L'ormone principale dello stress è il {cortisolo}.",
    "Il muscolo che lavora rilascia le {exerchine}.",
    "La respirazione {diaframmatica} riduce lo stress.",
    "Il nervo {vago} rallenta il cuore."
  ]
};

GAMES["adattamenti-in-quota-e-in-profondita"] = {
  quiz: [
    ["In alta quota la percentuale di ossigeno nell'aria…", ["Scende al 10%, ma la pressione resta uguale", "Resta circa il 21% e la pressione parziale aumenta", "Resta circa il 21%, ma cala la pressione parziale", "Sale leggermente perché l'aria è più pulita"], 2, "È la minore pressione a ridurre l'ossigeno che arriva al sangue (ipossia)."],
    ["Quale ormone aumenta con la permanenza in quota?", ["Aldosterone", "Eritropoietina (EPO)", "Insulina", "Ormone della crescita (GH)"], 1, "Stimola la produzione di globuli rossi."],
    ["Nei primi giorni in quota la frequenza cardiaca a riposo…", ["Diminuisce", "Aumenta", "Resta uguale", "Si azzera"], 1, "Il cuore compensa il minor contenuto di ossigeno."],
    ["Cosa significa \"live high, train low\"?", ["Dormire in quota e allenarsi in basso", "Dormire in basso e allenarsi in quota", "Vivere e allenarsi sempre in quota", "Allenarsi in quota solo di notte"], 0, "Si sfruttano gli adattamenti della quota senza ridurre l'intensità degli allenamenti."],
    ["Ogni 10 m di profondità in acqua la pressione aumenta di circa…", ["0,1 atmosfere", "1 atmosfera", "10 atmosfere", "Non cambia"], 1, "A 10 m sei a 2 atmosfere totali."],
    ["Il riflesso d'immersione provoca…", ["Tachicardia e vasodilatazione periferica", "Bradicardia e vasodilatazione cutanea", "Aumento del respiro e del battito", "Bradicardia e vasocostrizione periferica"], 3, "Il corpo risparmia ossigeno per cuore e cervello."],
    ["La malattia da decompressione è causata da…", ["Mancanza di ossigeno durante la discesa", "Accumulo di anidride carbonica in profondità", "Bolle di azoto per una risalita troppo rapida", "Compressione dei polmoni oltre i 30 metri"], 2, "Per questo i subacquei fanno soste di decompressione."],
    ["La narcosi da azoto si manifesta con…", ["Dolori articolari dopo la risalita", "Euforia e confusione in profondità", "Mal di testa e nausea in superficie", "Crampi alle gambe durante la discesa"], 1, "Si chiama anche \"ebbrezza degli abissi\"."]
  ],
  vf: [
    ["Gli adattamenti alla quota richiedono settimane di acclimatamento.", true, "L'aumento dei globuli rossi non è immediato."],
    ["In quota si respira più velocemente.", true, "L'iperventilazione è una delle prime risposte."],
    ["Il mal di montagna colpisce solo chi non è allenato.", false, "Può colpire chiunque: conta salire gradualmente."],
    ["Secondo la legge di Boyle, scendendo in profondità il volume dei polmoni si riduce.", true, "Volume e pressione sono inversamente proporzionali."],
    ["Il doping con EPO è permesso se l'atleta si allena in quota.", false, "L'EPO assunta dall'esterno è sempre doping."],
    ["Risalire lentamente riduce il rischio di malattia da decompressione.", true, "L'azoto ha il tempo di essere eliminato."]
  ],
  flash: [
    ["Ipossia", "Ridotta disponibilità di ossigeno per i tessuti."],
    ["Acclimatamento", "Insieme degli adattamenti alla quota, in giorni e settimane."],
    ["EPO", "Ormone renale che stimola la produzione di globuli rossi."],
    ["Live high, train low", "Vivere in quota, allenarsi a bassa quota."],
    ["Riflesso d'immersione", "Bradicardia e vasocostrizione quando il viso entra in acqua fredda."],
    ["Legge di Boyle", "A temperatura costante, volume e pressione di un gas sono inversamente proporzionali."],
    ["Narcosi da azoto", "Alterazione mentale in profondità dovuta all'azoto ad alta pressione."],
    ["Malattia da decompressione", "Bolle di azoto nei tessuti per risalita troppo rapida."]
  ],
  abbina: [
    ["Quota", "Ipossia ipobarica"],
    ["EPO", "Più globuli rossi"],
    ["10 m di profondità", "+1 atmosfera"],
    ["Apnea", "Riflesso d'immersione"],
    ["Risalita rapida", "Decompressione"],
    ["Ebbrezza degli abissi", "Narcosi da azoto"]
  ],
  completa: [
    "In quota cala la pressione {parziale} dell'ossigeno.",
    "La permanenza in quota stimola la produzione di {EPO}.",
    "Ogni 10 m di profondità la pressione aumenta di 1 {atmosfera}.",
    "Il riflesso d'immersione provoca {bradicardia}."
  ]
};

GAMES["psicologia-dello-sport"] = {
  quiz: [
    ["La motivazione intrinseca nasce…", ["Dal piacere e dall'interesse per l'attività stessa", "Dal desiderio di ricevere premi e riconoscimenti", "Dalla voglia di non deludere l'allenatore", "Dalla paura di perdere il posto in squadra"], 0, "È la motivazione più stabile nel tempo."],
    ["Cosa descrive la curva a U rovesciata (Yerkes-Dodson)?", ["Più alta è l'attivazione, migliore è la prestazione, senza un limite superiore", "Più bassa è l'attivazione, migliore è la prestazione, perché si è più calmi", "La prestazione non dipende dall'attivazione ma solo dall'allenamento fisico", "Esiste un livello ottimale di attivazione: troppo poco o troppo peggiorano la prestazione"], 3, "Il livello ottimale cambia da persona a persona e da sport a sport."],
    ["L'imagery è…", ["Guardare più volte il video di un campione che esegue il gesto", "Descrivere a voce alta i punti tecnici prima di eseguire il gesto", "Rappresentarsi mentalmente un gesto o una situazione con tutti i sensi", "Svuotare la mente da ogni immagine prima della gara"], 2, "Attiva aree cerebrali simili a quelle del movimento reale."],
    ["Il self-talk è…", ["Il colloquio tra l'atleta e il suo allenatore", "Il dialogo interno che l'atleta fa con se stesso", "L'incitamento che arriva dai compagni di squadra", "La tecnica per provocare l'avversario a parole"], 1, "Frasi brevi e positive aiutano concentrazione e fiducia."],
    ["Un obiettivo di prestazione è…", ["Migliorare il proprio risultato o un aspetto tecnico", "Arrivare davanti a un avversario preciso", "Vincere il campionato con la propria squadra", "Ottenere la convocazione in nazionale"], 0, "Dipende da te, a differenza dell'obiettivo di risultato."],
    ["L'ansia somatica si manifesta con…", ["Pensieri negativi e previsioni di sconfitta", "Perdita di interesse per l'allenamento", "Dubbi sulle proprie capacità prima della gara", "Sintomi fisici: battito accelerato, tensione, mani sudate"], 3, "L'ansia cognitiva riguarda invece preoccupazioni e pensieri."],
    ["Una routine pre-prestazione serve a…", ["Confondere l'avversario prima del proprio gesto", "Riscaldare i muscoli poco prima di iniziare", "Entrare nello stato mentale giusto in modo ripetibile", "Evitare di pensare alla tattica della partita"], 2, "Ad esempio la sequenza fissa prima di un servizio."],
    ["La psicologia dello sport è…", ["Utile solo a chi ha problemi personali", "Utile a tutti: si allena come qualsiasi capacità", "Utile solo negli sport individuali", "Utile solo agli atleti professionisti"], 1, "Concentrazione e gestione delle emozioni si possono allenare."]
  ],
  vf: [
    ["La concentrazione è una capacità allenabile.", true, "Con esercizi specifici e routine."],
    ["Un livello medio di attivazione è spesso il migliore per la prestazione.", true, "È ciò che descrive la U rovesciata."],
    ["La motivazione estrinseca è sempre negativa.", false, "Può aiutare, ma da sola è meno stabile di quella intrinseca."],
    ["La visualizzazione può migliorare l'apprendimento di un gesto tecnico.", true, "Funziona meglio insieme alla pratica reale."],
    ["Il rilassamento muscolare progressivo alterna contrazione e rilassamento dei muscoli.", true, "È il metodo di Jacobson."],
    ["Gli obiettivi migliori sono vaghi e senza scadenza.", false, "Funzionano meglio obiettivi specifici, misurabili e con una scadenza."]
  ],
  flash: [
    ["Motivazione intrinseca", "Fare un'attività per il piacere e l'interesse che dà."],
    ["Motivazione estrinseca", "Fare un'attività per ottenere qualcosa di esterno (premi, riconoscimenti)."],
    ["Arousal", "Livello di attivazione fisica e mentale."],
    ["U rovesciata", "Prestazione massima con un livello ottimale, non massimo, di arousal."],
    ["Imagery", "Visualizzazione mentale multisensoriale di un gesto o di una situazione."],
    ["Self-talk", "Dialogo interno usato per guidare attenzione ed emozioni."],
    ["Goal setting", "Tecnica per fissare obiettivi efficaci (SMART)."],
    ["Routine pre-prestazione", "Sequenza fissa di azioni e pensieri prima del gesto."]
  ],
  abbina: [
    ["Yerkes-Dodson", "U rovesciata"],
    ["Jacobson", "Rilassamento progressivo"],
    ["Imagery", "Visualizzazione"],
    ["Self-talk", "Dialogo interno"],
    ["Goal setting", "Obiettivi"],
    ["Ansia somatica", "Sintomi fisici"]
  ],
  completa: [
    "La motivazione {intrinseca} nasce dal piacere dell'attività.",
    "Il livello di attivazione si chiama {arousal}.",
    "Con l'{imagery} si visualizza un gesto con tutti i sensi.",
    "Il dialogo interno dell'atleta si chiama {self-talk}."
  ]
};

GAMES["adattamenti-fisiologici-allallenamento"] = {
  quiz: [
    ["Qual è un adattamento cronico all'allenamento di resistenza?", ["Frequenza cardiaca massima molto più alta", "Meno globuli rossi e più plasma", "Più fibre muscolari di tipo IIx", "Più mitocondri e più capillari nei muscoli"], 3, "I muscoli diventano più bravi a usare l'ossigeno."],
    ["Cosa distingue una risposta acuta da un adattamento cronico?", ["La risposta acuta riguarda i muscoli, l'adattamento soltanto il cuore e i polmoni", "La risposta acuta è dannosa e va evitata, l'adattamento è sempre positivo", "La risposta acuta avviene durante lo sforzo, l'adattamento dopo settimane di allenamento", "La risposta acuta dura mesi, l'adattamento sparisce dopo poche ore di riposo"], 2, "Es. acuta: la FC sale; cronica: la FC a riposo scende."],
    ["Nelle prime 4–6 settimane di allenamento della forza si migliora soprattutto per…", ["Ipertrofia delle fibre", "Adattamenti nervosi", "Aumento dei capillari", "Crescita dei tendini"], 1, "Migliori reclutamento, frequenza di scarica e coordinazione."],
    ["Un atleta di resistenza allenato usa più grassi a parità di intensità. Perché?", ["Perché ha più mitocondri ed enzimi ossidativi", "Perché introduce più grassi con la dieta", "Perché ha meno glicogeno nei muscoli", "Perché ha una frequenza massima più alta"], 0, "Così risparmia glicogeno e ritarda la fatica."],
    ["L'allenamento anaerobico lattacido migliora…", ["Il numero di alveoli e la superficie dei polmoni", "La percentuale di fibre lente e il volume del plasma", "La lunghezza dei tendini e la mobilità articolare", "La capacità di tamponare l'acidità e gli enzimi glicolitici"], 3, "Si tollera meglio lo sforzo intenso di media durata."],
    ["Cosa significa analizzare il modello prestativo di uno sport?", ["Copiare il programma di allenamento del campione più forte", "Stabilire quale fisico deve avere un atleta per essere ammesso", "Capire quali richieste energetiche, muscolari e tecniche ha quello sport", "Calcolare in anticipo il risultato di una gara con una formula"], 2, "È il punto di partenza per programmare l'allenamento."],
    ["Cosa succede con il detraining?", ["Gli adattamenti si mantengono per sempre", "Gli adattamenti si riducono gradualmente", "Gli adattamenti crescono grazie al riposo", "Si perde la tecnica ma non la forma"], 1, "Principio di reversibilità."],
    ["La gittata sistolica dopo mesi di allenamento aerobico…", ["Diminuisce", "Aumenta", "Non cambia", "Si annulla"], 1, "Il ventricolo si riempie e si svuota di più a ogni battito."]
  ],
  vf: [
    ["Il VO₂max migliora con l'allenamento aerobico.", true, "Anche se dipende in parte dalla genetica."],
    ["L'ipertrofia è il primo adattamento all'allenamento della forza.", false, "Prima arrivano gli adattamenti nervosi."],
    ["L'allenamento aerobico aumenta il volume del plasma.", true, "Il sangue circola meglio e si suda prima."],
    ["Gli adattamenti dipendono dal tipo di allenamento svolto.", true, "Principio di specificità."],
    ["La soglia anaerobica di un atleta allenato è più alta.", true, "Può correre più veloce senza accumulare lattato."],
    ["Allenare la forza fa sempre perdere velocità.", false, "Un buon allenamento della forza migliora spesso la velocità."]
  ],
  flash: [
    ["Risposta acuta", "Cambiamento immediato durante lo sforzo (es. FC che sale)."],
    ["Adattamento cronico", "Modifica stabile dopo settimane o mesi di allenamento."],
    ["Biogenesi mitocondriale", "Aumento del numero di mitocondri nei muscoli allenati."],
    ["Capillarizzazione", "Aumento dei capillari attorno alle fibre muscolari."],
    ["Adattamenti nervosi", "Migliore reclutamento e sincronizzazione delle unità motorie."],
    ["Ipertrofia", "Aumento del volume delle fibre muscolari."],
    ["Modello prestativo", "Profilo delle richieste fisiche e tecniche di uno sport."],
    ["Detraining", "Perdita degli adattamenti quando ci si ferma."]
  ],
  abbina: [
    ["Mitocondri", "Più energia aerobica"],
    ["Capillari", "Più ossigeno al muscolo"],
    ["Prime settimane di forza", "Adattamenti nervosi"],
    ["Dopo 6–8 settimane", "Ipertrofia"],
    ["Bradicardia", "Cuore più efficiente"],
    ["Detraining", "Reversibilità"]
  ],
  completa: [
    "L'allenamento aerobico aumenta il numero di {mitocondri}.",
    "Nelle prime settimane di forza prevalgono gli adattamenti {nervosi}.",
    "L'aumento del volume delle fibre si chiama {ipertrofia}.",
    "Quando ci si ferma gli adattamenti si perdono: è il {detraining}."
  ]
};

GAMES["alimentazione-e-sport-integratori-e-doping"] = {
  quiz: [
    ["Qual è il carburante principale negli sforzi ad alta intensità?", ["Grassi (trigliceridi)", "Proteine (aminoacidi)", "Carboidrati (glicogeno)", "Vitamine e minerali"], 2, "Per questo le scorte di glicogeno sono così importanti."],
    ["Perdere il 2% del peso corporeo in liquidi…", ["Non ha effetti misurabili", "Peggiora già la prestazione", "Migliora la prestazione", "È pericoloso per la vita"], 1, "Pesarsi prima e dopo l'allenamento aiuta a capire quanto bere."],
    ["Quando fare un pasto completo prima di una gara?", ["10 minuti prima", "3–4 ore prima", "Il giorno dopo", "Mai"], 1, "Ricco di carboidrati, povero di grassi e fibre."],
    ["Nel recupero dopo l'allenamento sono utili…", ["Carboidrati e proteine", "Solo proteine in polvere", "Grassi e fibre", "Solo acqua e sali"], 0, "Ricaricano glicogeno e aiutano la riparazione muscolare."],
    ["Il bilancio energetico è…", ["Calorie dei carboidrati meno calorie dei grassi", "Peso di oggi meno peso di ieri", "Calorie bruciate solo durante lo sport", "Calorie introdotte meno calorie consumate"], 3, "Se è positivo si accumula energia, se negativo si perde."],
    ["Un integratore…", ["È necessario per chiunque si alleni più di due volte a settimana", "È sempre sicuro, perché viene controllato come un farmaco", "Può essere utile solo in situazioni specifiche, non sostituisce la dieta", "Può sostituire i pasti principali nei giorni di allenamento"], 2, "Alcuni prodotti sono risultati contaminati da sostanze dopanti."],
    ["Chi stila la lista internazionale delle sostanze proibite?", ["CIO (Comitato Olimpico Internazionale)", "WADA (Agenzia Mondiale Antidoping)", "OMS (Organizzazione Mondiale della Sanità)", "CONI (Comitato Olimpico Nazionale Italiano)"], 1, "In Italia opera NADO Italia."],
    ["Il principio di responsabilità oggettiva dice che…", ["L'atleta è responsabile di qualunque sostanza trovata nel suo corpo", "L'atleta è responsabile solo se ha assunto la sostanza di proposito", "Il medico della squadra risponde al posto dell'atleta", "La società paga una multa e l'atleta può continuare a gareggiare"], 0, "Per questo bisogna fare molta attenzione a farmaci e integratori."]
  ],
  vf: [
    ["Il doping può causare danni gravi a cuore, fegato e sistema ormonale.", true, "Anche danni psicologici."],
    ["In Italia il doping è anche un reato penale.", true, "Lo prevede la legge 376 del 2000."],
    ["Più proteine si mangiano, più muscoli si costruiscono, senza limiti.", false, "Oltre il fabbisogno l'eccesso non aumenta i muscoli."],
    ["L'acqua è la bevanda migliore per sforzi brevi.", true, "Le bevande sportive servono negli sforzi lunghi."],
    ["L'EPO aumenta i globuli rossi ed è una sostanza dopante.", true, "Aumenta anche la viscosità del sangue e il rischio di trombosi."],
    ["I diuretici sono vietati perché possono mascherare altre sostanze.", true, "Fanno anche perdere peso velocemente."]
  ],
  flash: [
    ["Glicogeno", "Riserva di carboidrati in muscoli e fegato."],
    ["Bilancio energetico", "Calorie introdotte meno calorie consumate."],
    ["Bilancio idrico", "Liquidi assunti meno liquidi persi (sudore, urine, respiro)."],
    ["Integratore", "Prodotto che completa la dieta; utile solo in casi specifici."],
    ["WADA", "Agenzia Mondiale Antidoping: pubblica la lista delle sostanze proibite."],
    ["Anabolizzanti", "Sostanze derivate dal testosterone per aumentare la massa muscolare: vietate."],
    ["Doping ematico", "Aumentare artificialmente i globuli rossi (EPO, trasfusioni)."],
    ["Responsabilità oggettiva", "L'atleta risponde di qualunque sostanza trovata nel suo organismo."]
  ],
  abbina: [
    ["Carboidrati", "Benzina per l'alta intensità"],
    ["Proteine", "Riparazione muscolare"],
    ["EPO", "Doping ematico"],
    ["WADA", "Lista proibita"],
    ["Legge 376/2000", "Doping come reato"],
    ["Diuretici", "Agenti mascheranti"]
  ],
  completa: [
    "La riserva di carboidrati nei muscoli si chiama {glicogeno}.",
    "Perdere il {2}% del peso in liquidi peggiora la prestazione.",
    "La lista delle sostanze proibite è pubblicata dalla {WADA}.",
    "Un integratore non sostituisce una {dieta} corretta."
  ]
};

GAMES["disabilita-e-sport-le-paralimpiadi"] = {
  quiz: [
    ["Chi è considerato il padre del movimento paralimpico?", ["Pierre de Coubertin", "Ludwig Guttmann", "Alex Zanardi", "Jesse Owens"], 1, "Nel 1948 organizzò i Giochi di Stoke Mandeville per veterani con lesioni spinali."],
    ["In quale città si sono svolte le prime Paralimpiadi nel 1960?", ["Londra", "Roma", "Tokyo", "Parigi"], 1, "Subito dopo le Olimpiadi di Roma."],
    ["Il modello biopsicosociale considera la disabilità…", ["Come malattia della persona, da curare con la medicina", "Come problema creato soltanto dalle barriere architettoniche", "Come condizione fissa, uguale in ogni ambiente", "Come interazione tra condizione della persona e ambiente"], 3, "È il modello ICF dell'OMS: l'ambiente può creare o abbattere barriere."],
    ["A cosa serve la classificazione degli atleti paralimpici?", ["A raggruppare gli atleti in base all'età e al peso", "A premiare gli atleti con la disabilità più grave", "A far gareggiare atleti con limitazioni funzionali simili", "A dividere gli atleti secondo la causa della disabilità"], 2, "Rende la competizione equa."],
    ["Il simbolo paralimpico si chiama…", ["Cinque cerchi", "Agitos", "Fiaccola", "Stella"], 1, "Tre forme rossa, blu e verde: significa \"mi muovo\"."],
    ["Quale organizzazione guida il movimento paralimpico mondiale?", ["CIO (Comitato Olimpico Internazionale)", "IPC (Comitato Paralimpico Internazionale)", "CIP (Comitato Italiano Paralimpico)", "WADA (Agenzia mondiale antidoping)"], 1, "In Italia c'è il CIP, Comitato Italiano Paralimpico."],
    ["Bebe Vio è campionessa di…", ["Scherma in carrozzina", "Nuoto paralimpico", "Atletica leggera", "Tennis in carrozzina"], 0, "Ha vinto ori paralimpici nel fioretto."],
    ["Gli Special Olympics sono rivolti ad atleti con…", ["Disabilità visiva", "Disabilità motoria", "Disabilità uditiva", "Disabilità intellettiva"], 3, "Sono un movimento diverso dalle Paralimpiadi."]
  ],
  vf: [
    ["Lo sport per persone con disabilità ha anche un valore riabilitativo e sociale.", true, "Fu proprio l'idea di Guttmann."],
    ["Le Paralimpiadi si svolgono solo in estate.", false, "Esistono anche le Paralimpiadi invernali."],
    ["Le barriere architettoniche fanno parte del concetto di disabilità.", true, "Secondo il modello biopsicosociale l'ambiente conta."],
    ["Alex Zanardi ha vinto medaglie paralimpiche nell'handbike.", true, "Dopo l'incidente automobilistico del 2001."],
    ["Gli atleti paralimpici non si allenano come gli atleti olimpici.", false, "Seguono programmi di allenamento rigorosi come tutti gli atleti."],
    ["Le Paralimpiadi invernali del 2026 si sono svolte in Italia, a Milano Cortina.", true, "Si sono tenute dopo le Olimpiadi invernali."]
  ],
  flash: [
    ["Ludwig Guttmann", "Neurologo, fondatore del movimento paralimpico (Stoke Mandeville, 1948)."],
    ["Roma 1960", "Prime Paralimpiadi della storia."],
    ["IPC", "International Paralympic Committee."],
    ["CIP", "Comitato Italiano Paralimpico."],
    ["Agitos", "Simbolo paralimpico: \"mi muovo\" in latino."],
    ["Modello biopsicosociale", "La disabilità nasce dall'interazione tra persona e ambiente."],
    ["Classificazione funzionale", "Raggruppa gli atleti per limitazioni simili, per gare eque."],
    ["Special Olympics", "Movimento sportivo per persone con disabilità intellettiva."]
  ],
  abbina: [
    ["Guttmann", "Stoke Mandeville"],
    ["Roma", "1960"],
    ["Agitos", "Simbolo paralimpico"],
    ["Bebe Vio", "Scherma"],
    ["Zanardi", "Handbike"],
    ["ICF", "Modello biopsicosociale"]
  ],
  completa: [
    "Il padre del movimento paralimpico è Ludwig {Guttmann}.",
    "Le prime Paralimpiadi si sono svolte a {Roma} nel 1960.",
    "Il simbolo paralimpico si chiama {Agitos}.",
    "Secondo il modello biopsicosociale conta anche l'{ambiente}."
  ]
};
