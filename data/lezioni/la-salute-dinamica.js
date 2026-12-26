/* La salute dinamica. Fonti: materiali del prof. Bertelli, OMS e studi citati nell'ultima slide. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["la-salute-dinamica"] = {
  v: 2,
  titolo: "Ogni movimento conta",
  sottotitolo: "Che cos'è la salute, quanto muoversi, quanto forte, e perché il sonno fa parte dell'allenamento.",
  slides: [
    { t: "cover", fig: "sa-cover", alt: "Una giornata di 24 ore con al centro una persona che corre" },

    { t: "apri", h: "Se ti alleni tre volte a settimana, puoi stare seduto tutto il resto del tempo?", p: ["Pensa alla tua settimana: allenamenti, scuola, studio, telefono, divano.", "Rispondi sì o no e scrivi perché. Ci torniamo alla fine, con i dati."],
      sp: "Molti rispondono «sì, mi alleno, quindi sono a posto». Altri «no, stare seduti fa male comunque». I dati di oltre un milione di persone danno una risposta più interessante di tutte e due." },

    { t: "prova", min: 3, h: "Conta le tue ore seduto", l: ["Scrivi quante ore passi seduto a **scuola** in un giorno normale.", "Aggiungi lo **studio** a casa, i pasti e i viaggi in auto o in autobus.", "Aggiungi **telefono, serie e videogiochi**.", "Somma. Poi conta i minuti in cui ti muovi abbastanza da avere il fiato un po' corto."],
      os: ["Molti ragazzi arrivano a 9-11 ore seduti, senza accorgersene.", "Tieni da parte i due numeri: ore seduto e minuti di movimento. Sono due cose diverse e ti serviranno tra poco."],
      sp: "La settimana ha 168 ore. Tolte 56-60 ore di sonno, tre allenamenti da un'ora e mezza occupano meno del 5% del tempo che resta. È chiaro che anche tutto il resto conta." },

    { h: "La salute non è solo non essere malati", fig: "sa-determinanti", g: 1, cap: "Da che cosa dipende la salute",
      p: "Per l'OMS è uno stato di benessere **fisico, mentale e sociale**.",
      l: [["Non dipende da te:", "genetica, età, ambiente."], ["Dipende da te:", "movimento, cibo, sonno, fumo, relazioni."], ["È dinamica:", "cambia ogni giorno."]],
      sp: "Puoi non avere la febbre e stare comunque male, perché dormi poco, sei isolato o sempre in ansia. Gli **stili di vita** sono il cerchio su cui puoi agire subito. Gli altri cerchi però contano: è più facile muoversi se vicino a casa ci sono una pista ciclabile, un campetto, degli amici che ti chiamano." },

    { t: "conf", h: "Tre parole da non confondere", c: [{ h: "Attività fisica", l: ["Qualsiasi movimento che consuma energia", "Scale, spesa, zaino, ballo"] }, { h: "Esercizio fisico", l: ["Attività pianificata e ripetuta con uno scopo", "Corsa tre volte a settimana, palestra"] }, { h: "Sport", l: ["Esercizio con regole e spesso con una gara", "Partita, torneo, allenamento di squadra"] }],
      sp: "Sono tre cerchi uno dentro l'altro: tutto lo sport è esercizio, tutto l'esercizio è attività fisica, ma non viceversa. La differenza è importante perché per la salute vale **tutta** l'attività fisica, anche quella che non sembra allenamento." },

    { h: "Attivi e sedentari allo stesso tempo", fig: "sa-giorno", g: 1, alt: "Due giornate a confronto: Marta fa sport ma sta seduta 12 ore, Luca non fa sport ma sta seduto 8 ore e mezza",
      l: [["Sedentario:", "chi passa molte ore seduto o sdraiato da sveglio."], ["Inattivo:", "chi non raggiunge i minuti di movimento consigliati."], ["Marta", "è attiva e anche sedentaria."], ["Luca", "non fa sport, ma non è né l'uno né l'altro."]],
      sp: "Sono due misure diverse: una conta quanto stai fermo, l'altra quanto ti muovi. Marta fa pallavolo, ma va a scuola in auto e la sera studia e guarda il telefono. Luca va in bici, fa le commissioni a piedi, aiuta in casa. Il suo nastro celeste, fatto di attività leggere, è molto più lungo." },

    { t: "graf", h: "Quanto pesa stare seduti", fig: "sa-sedere", cap: "Oltre un milione di adulti seguiti per anni", src: "Ekelund e altri, The Lancet, 2016",
      l: [["A sinistra:", "chi si muove poco rischia di più, e stare seduto peggiora molto le cose."], ["A destra:", "chi si muove più di un'ora al giorno annulla quasi del tutto il rischio dello stare seduti."], ["Il confronto", "è con chi si muove molto e sta poco seduto."]],
      sp: "Attenzione al tipo di studio: i ricercatori hanno osservato le persone, non hanno deciso loro chi doveva muoversi. Quindi è un'associazione molto solida, non una prova di causa. Il messaggio pratico: 60-75 minuti al giorno di movimento compensano quasi del tutto molte ore seduti. Tre allenamenti a settimana, da soli, di solito non arrivano a quella quota." },

    { t: "graf", h: "Quanto costa ogni attività", fig: "sa-met", g: 1, cap: "Valori medi per un adulto", src: "Ainsworth e altri, Compendio delle attività fisiche, 2011",
      l: [["1 MET:", "il consumo a riposo, circa 1 kcal per chilo in un'ora."], ["Sotto 1,5:", "comportamento sedentario."], ["Da 3 a 6:", "attività moderata."], ["Oltre 6:", "attività vigorosa."]],
      sp: "Il MET è un multiplo: correre a 10 km/h vale circa 10 MET, cioè dieci volte il consumo a riposo. Il vantaggio è che funziona per tutti: basta moltiplicare per il peso e per il tempo. Il limite è che non tiene conto di quanto sei allenato." },

    { t: "conto", h: "Quanta energia consumi", p: "Persona di 60 kg, mezz'ora.", f: "kcal = MET × peso (kg) × tempo (ore)", r: [["Seduto: 1,3 × 60 × 0,5", "39 kcal"], ["A piedi: 3,5 × 60 × 0,5", "105 kcal"], ["In bici: 6,8 × 60 × 0,5", "204 kcal"], ["Di corsa: 9,8 × 60 × 0,5", "294 kcal"]], e: "Andare a scuola a piedi, 15 minuti all'andata e 15 al ritorno, vale 105 kcal al giorno.",
      sp: "Prova a rifare il conto con il tuo peso e con lo sport che pratichi. Poi confronta: una settimana di tragitti casa-scuola a piedi, cinque giorni, consuma quanto quasi un'ora di corsa. I movimenti piccoli e regolari sembrano niente, ma si sommano." },

    { h: "Quanto movimento serve", fig: "sa-oms", g: 1, cap: "Raccomandazioni dell'Organizzazione Mondiale della Sanità, 2020",
      l: [["Alla tua età:", "in media 60 minuti al giorno, moderati o vigorosi."], ["Muscoli e ossa:", "salti, forza, giochi con la palla, 3 volte a settimana."], ["Seduti:", "il meno possibile, soprattutto davanti agli schermi."]],
      sp: "È una **media** settimanale: se il martedì ne fai 90 e il mercoledì 30 va bene. Sessanta minuti non devono essere tutti di fila: dieci a piedi verso scuola, l'ora di scienze motorie, venti di bici nel pomeriggio si sommano. Le stesse raccomandazioni valgono per i ragazzi con disabilità, adattando le attività." },

    { t: "graf", h: "Otto ragazzi su dieci non ci arrivano", fig: "sa-ragazzi", g: 1, cap: "1,6 milioni di studenti di 11-17 anni in 146 Paesi", src: "Guthold e altri, The Lancet Child & Adolescent Health, 2020",
      l: [["Nel mondo:", "l'81% non raggiunge i 60 minuti."], ["Ragazze:", "85%. **Ragazzi:** 78%."], ["In Italia", "fa peggio della media: ci arriva ogni giorno solo un adolescente su dieci."]],
      sp: "Il dato italiano viene dall'indagine HBSC 2022 dell'Istituto Superiore di Sanità, che conta solo chi raggiunge i 60 minuti *tutti* i giorni. La quota cala con l'età, di più tra le ragazze. Secondo voi perché? Meno tempo, meno spazi, vergogna, sport troppo competitivi? Provate a proporre tre cose che la vostra scuola potrebbe cambiare." },

    { h: "Quanto forte? Prova a parlare", fig: "sa-talk", g: 1, alt: "Il talk test: a intensità leggera canti, a intensità moderata parli, a intensità vigorosa dici poche parole",
      l: [["Intensità assoluta:", "il lavoro fatto. Correre a 10 km/h è uguale per tutti."], ["Intensità relativa:", "quanto pesa a te. Dipende da quanto sei allenato."]],
      sp: "Il **talk test** misura l'intensità relativa senza strumenti. Funziona perché quando lo sforzo supera una certa soglia il respiro accelera e non riesci più a controllarlo per parlare. Puoi usare anche una scala da 0 a 10: moderata è 5-6, vigorosa è 7-8." },

    { t: "quiz", h: "Corri con un amico. Tu parli a frasi intere, lui risponde a monosillabi. Che cosa è diverso?",
      o: ["L'intensità assoluta: lui sta correndo più veloce di te", "L'intensità relativa: per lui è vigorosa, per te moderata", "Il tipo di attività: la tua è aerobica, la sua no", "Il consumo in MET: il suo è il doppio del tuo"], ok: 1,
      pq: "La velocità è la stessa, quindi anche i MET. Cambia quanto lo sforzo è vicino al massimo di ciascuno.",
      sp: "Per questo confrontarsi con gli altri è spesso inutile. L'allenamento giusto si regola sull'intensità relativa: due persone che corrono a velocità diverse possono fare lo stesso identico lavoro, ognuna rispetto a sé." },

    { t: "graf", h: "I primi passi valgono di più", fig: "sa-passi", cap: "47 471 adulti in 15 studi, seguiti in media per 7 anni", src: "Paluch e altri, The Lancet Public Health, 2022",
      l: [["Da 3500 a 5800 passi:", "il rischio cala del 40%."], ["Dopo 8000:", "continua a calare, ma poco."], ["10 000 passi", "non è un numero magico: nasce da una pubblicità giapponese degli anni Sessanta."]],
      sp: "La curva scende ripida e poi si appiattisce. Vuol dire che il guadagno più grande è di chi parte da quasi zero. Una rassegna del 2025 conferma: 7000 passi al giorno, rispetto a 2000, sono associati a un rischio di morte quasi dimezzato (Ding e altri). Sono dati su adulti: per i ragazzi valgono i 60 minuti." },

    { t: "tab", h: "Che cosa cambia nel corpo", th: ["Dove", "Subito, dopo una sola volta", "Dopo mesi di regolarità"], r: [["Cervello", "attenzione e umore migliori", "memoria, meno sintomi di ansia e depressione"], ["Cuore", "pressione più bassa per alcune ore", "battito a riposo più lento"], ["Muscoli", "assorbono più zucchero dal sangue", "più forza e più mitocondri"], ["Ossa", "stimolo a costruire", "più densità"], ["Sonno", "ci si addormenta prima", "sonno più profondo"]],
      sp: "La colonna di mezzo è quella che ti interessa oggi. In un esperimento, bambini di 9 anni che avevano camminato 20 minuti sono stati più precisi in un test di attenzione e hanno fatto meglio una prova scolastica rispetto a quando erano rimasti seduti (Hillman e altri, 2009). Muoversi prima di studiare non è tempo perso." },

    { h: "Prevenire, a ogni livello", fig: "sa-prevenzione", g: 1, alt: "Prevenzione primaria, secondaria e terziaria",
      l: [["Malattie croniche:", "cuore, tumori, diabete di tipo 2, bronchi. Non si prendono da altri e durano a lungo."], ["Nel mondo", "causano circa tre morti su quattro."], ["Quattro cause comuni:", "fumo, inattività, alimentazione scorretta, alcol."]],
      sp: "Il movimento è utile in tutti e tre i livelli: riduce la probabilità di ammalarsi, aiuta a tenere sotto controllo la malattia, fa parte della riabilitazione dopo un infarto o un tumore. Secondo l'OMS nel 2023 le malattie croniche hanno causato circa 45 milioni di morti." },

    { h: "Essere in forma vuol dire cinque cose", fig: "sa-fitness", g: 1, cap: "Due atleti molto in forma, in modo diverso (profili indicativi)",
      l: [["Cardiorespiratoria:", "durare a lungo."], ["Forza:", "muscoli che spingono, tirano, sostengono."], ["Flessibilità:", "movimenti ampi."], ["Equilibrio:", "controllare il corpo."], ["Velocità:", "muoversi nel minor tempo."]],
      sp: "Si allenano in modi diversi, quindi si può essere fortissimi in una e deboli in un'altra. Per la salute non serve eccellere: serve non avere un lato quasi a zero. Nel *Laboratorio fitness* del sito puoi disegnare il tuo profilo con i risultati dei test e scegliere la componente su cui lavorare." },

    { h: "Il sonno fa parte dell'allenamento", fig: "sa-notte", g: 1, cap: "Una notte tipica di otto ore",
      l: [["Quanto:", "8-10 ore per notte tra i 13 e i 18 anni."], ["Sonno profondo:", "ripara il corpo e libera ormone della crescita."], ["Fase REM:", "fissa ciò che hai imparato."]],
      sp: "Il sonno procede a cicli di circa 90 minuti: all'inizio prevale quello profondo, verso il mattino la fase REM. Se ti alzi tre ore prima non perdi un pezzo a caso, perdi soprattutto REM. In una scuola americana gli studenti sportivi che dormivano meno di 8 ore avevano 1,7 volte più probabilità di essersi infortunati (Milewski e altri, 2014)." },

    { t: "caso", h: "La settimana di Giulia", p: "Giulia, 15 anni, non fa sport e non le piace correre. Va a scuola in auto, dieci minuti. Studia due ore al giorno. Ama la musica e ha un cane. Vuole arrivare a 60 minuti senza iscriversi a niente.",
      l: ["Dove può trovare il tempo?", "Come faresti ad arrivare a tre volte a settimana con muscoli e ossa?"],
      a: ["Un esempio: scuola a piedi o in bici (20 minuti tra andata e ritorno), cane 20 minuti a passo veloce, quattro pause da 5 minuti durante lo studio ballando o facendo le scale. Totale: 60 minuti.", "Tre volte a settimana le pause diventano salti con la corda, squat e piegamenti: dieci minuti bastano per iniziare."],
      sp: "La strategia è agganciare il movimento a cose che fai già. Le abitudini nuove che resistono sono quelle piccole, piacevoli e legate a un momento preciso della giornata. Provate a riscrivere il piano per una persona vera che conoscete." },

    { t: "miti", h: "Vero o falso sulla salute", v: [["Conta solo l'attività fatta in palestra.", false, "Contano anche camminare, bici, scale e giochi. Ogni minuto si somma."], ["Se non sudo non serve a niente.", false, "L'attività moderata, in cui riesci ancora a parlare, porta già grandi benefici."], ["Chi parte da zero guadagna più di chi è già allenato.", true, "La curva è più ripida all'inizio: i primi minuti sono i più preziosi."], ["Recupero il sonno perso dormendo fino a tardi la domenica.", false, "In parte sì, ma orari sempre diversi disturbano l'orologio biologico, come un piccolo jet lag."]],
      sp: "Per ognuna prova a trovare il dato della lezione che la conferma o la smentisce: il grafico dei passi, quello del tempo seduti, quello del sonno." },

    { t: "chiudi", h: "Tre allenamenti e poi seduti: va bene?", fig: "sa-sedere", cap: "La colonna di destra è l'obiettivo",
      p: ["Allenarsi **aiuta molto**, ma tre allenamenti da un'ora e mezza sono circa 40 minuti al giorno di media: da soli di solito non bastano.", "Il rischio dello stare seduti sparisce quasi del tutto sopra un'ora di movimento al giorno.", "Quindi: tieni gli allenamenti e aggiungi movimento negli altri giorni, a piedi, in bici, con pause attive."],
      sp: "Riprendi i due numeri della prima prova, ore seduto e minuti di movimento. In quale colonna del grafico ti trovi oggi? Scrivi una cosa sola che puoi cambiare da domani, piccola e precisa: che cosa, quando, dove." },

    { t: "fine", h: "Sei cose da ricordare", l: ["La salute è benessere fisico, mentale e sociale e cambia ogni giorno.", "Sedentario e inattivo non sono sinonimi: si può essere attivi e sedentari insieme.", "Tra i 5 e i 17 anni servono in media 60 minuti al giorno, moderati o vigorosi.", "L'intensità si misura in MET o con il talk test.", "I benefici più grandi arrivano dai primi minuti.", "Dormire 8-10 ore ripara il corpo e fissa ciò che impari."],
      sp: "Copri lo schermo e prova a spiegare ogni punto a un compagno con un esempio preso dalla tua giornata." },

    { t: "fonti", h: "Fonti", l: ["Organizzazione Mondiale della Sanità, Linee guida su attività fisica e comportamenti sedentari, 2020 (Bull e altri, doi 10.1136/bjsports-2020-102955)", "U. Ekelund e altri, attività fisica, tempo seduti e mortalità, The Lancet, 2016. doi 10.1016/S0140-6736(16)30370-1", "A. Paluch e altri, «Daily steps and all-cause mortality», The Lancet Public Health, 2022. doi 10.1016/S2468-2667(21)00302-9", "D. Ding e altri, passi e salute, The Lancet Public Health, 2025. doi 10.1016/S2468-2667(25)00164-1", "R. Guthold e altri, adolescenti e attività fisica, 2020. doi 10.1016/S2352-4642(19)30323-2", "Istituto Superiore di Sanità, HBSC Italia 2022, attività fisica.", "C. Hillman e altri, cammino e attenzione, Neuroscience, 2009. doi 10.1016/j.neuroscience.2009.01.057", "M. Milewski e altri, sonno e infortuni, 2014. doi 10.1097/BPO.0000000000000151", "A. Bertelli, «Ogni movimento conta», «Physical fitness e intensità dell'esercizio», «Sonno e benessere»."] }
  ]
};
