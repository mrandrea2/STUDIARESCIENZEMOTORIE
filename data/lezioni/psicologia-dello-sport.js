/* Psicologia dello sport. Fonti: materiali del prof. Bertelli e opere citate nell'ultima slide. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["psicologia-dello-sport"] = {
  v: 2,
  titolo: "Allenare la mente",
  sottotitolo: "Motivazione, attenzione, pressione: abilità che si imparano, in campo e davanti a una commissione",
  slides: [
    { t: "cover", fig: "pf-cover", alt: "Una testa di profilo con dentro un bersaglio e una freccia al centro" },

    { t: "apri", h: "Perché un tiro libero che entra nove volte su dieci esce all'ultimo secondo?", p: ["Stessa distanza, stessa palla, stesse braccia.", "Eppure il canestro sembra più piccolo."],
      sp: "Non è cambiato il fisico, è cambiato ciò che succede nella testa negli ultimi cinque secondi. In questa lezione cerchiamo che cosa, con gli strumenti degli psicologi dello sport. E ogni strumento lo proviamo subito, perché tra qualche mese ti servirà in una situazione che assomiglia molto a un tiro libero decisivo: il colloquio dell'esame." },

    { t: "prova", min: 8, h: "Lo stesso tiro, con gli occhi addosso", l: ["Carta in un cestino da tre metri, dieci tiri da soli. Segna i centri.", "Altri dieci: ora la classe guarda in silenzio, e l'ultimo tiro vale doppio.", "Dopo, scrivi **a che cosa pensavi** nei secondi prima dell'ultimo."],
      os: ["Qualcuno peggiora, qualcuno resta uguale, qualcuno migliora.", "Chi peggiora di solito pensava al risultato o alla propria mano.", "Chi tiene pensava al cestino."],
      sp: "Raccogliete i pensieri in due colonne: quelli sul **compito** e quelli su tutto il resto. È il modo più semplice per vedere che la pressione non toglie forza alle braccia, sposta l'attenzione. Non è una gara a chi è più bravo: se qualcuno non vuole tirare davanti a tutti può fare l'osservatore, che è il ruolo più utile." },

    { t: "conf", h: "Perché ti alzi alle sei per allenarti?", c: [{ h: "Motivazione intrinseca", l: ["Il piacere di farlo", "Il gusto di migliorare", "Resiste quando le cose vanno male"] }, { h: "Motivazione estrinseca", l: ["Medaglie, voti, approvazione", "Funziona, spesso in fretta", "Se il premio sparisce, sparisce anche la voglia"] }],
      sp: "Non sono nemiche: quasi tutti abbiamo un po' dell'una e un po' dell'altra. Il problema nasce quando il premio prende il posto del piacere. Un esempio classico: bambini che amavano disegnare, premiati ogni volta che disegnavano, finito il premio disegnavano meno di prima. Prova a pensare a una cosa che facevi per gioco e che è diventata un dovere: che cosa è cambiato?" },

    { h: "Tre bisogni che tengono su tutto", fig: "pf-sdt", g: 1, cap: "La teoria dell'autodeterminazione, E. Deci e R. Ryan",
      l: [["Autonomia:", "poter scegliere qualcosa."], ["Competenza:", "sentire di progredire."], ["Relazione:", "sentirsi parte di un gruppo."]],
      sp: "Se togli una colonna il tetto cade. Funziona come lista di controllo quando la voglia cala: quale mi manca? Un allenatore può agire su tutte e tre anche in una seduta molto strutturata: fissa il problema e le regole di sicurezza, e lascia che la coppia scelga il bersaglio e spieghi perché. Autonomia non significa «fate quello che volete»." },

    { h: "Tre tipi di obiettivo", fig: "pf-obiettivi", g: 1,
      l: [["Risultato:", "dipende anche dagli altri."], ["Prestazione:", "un confronto con te stesso."], ["Processo:", "che cosa fare **adesso**."]],
      sp: "Servono tutti e tre, in momenti diversi. Il risultato dà la direzione in settembre, la prestazione dice a gennaio se sei in strada, il processo guida l'azione nel momento della gara. Pensare al risultato mentre giochi è come guardare il tabellone invece della palla. Le revisioni degli studi trovano gli effetti migliori proprio con gli obiettivi di **processo**." },

    { t: "tab", h: "Da un sogno a un piano", th: ["Lettera", "Significa", "Esempio"], r: [["S", "specifico", "servizio flottante in zona 5"], ["M", "misurabile", "8 su 10"], ["A", "accessibile", "oggi ne metto 5"], ["R", "rilevante", "è la zona debole di molti avversari"], ["T", "a tempo", "entro il 30 marzo, 15 minuti due volte a settimana"]],
      sp: "«Voglio migliorare nel servizio» non dice quando hai finito né da dove cominciare. Riscritto così, puoi controllarlo. Attenzione però a non trasformare tutto in numeri: alcune cose che contano, come divertirsi o fidarsi dei compagni, non stanno in una tabella. Esercizio: riscrivi così il tuo prossimo obiettivo di studio, poi trova il pezzo di **processo** da fare domani." },

    { t: "graf", h: "Attivazione: né troppo poco, né troppo", fig: "pf-arousal", g: 1, cap: "Legge di Yerkes e Dodson, con due compiti diversi",
      l: [["Arousal:", "il livello di attivazione, dal sonno al panico."], ["Troppo basso:", "riflessi lenti, distrazione."], ["Troppo alto:", "muscoli rigidi, decisioni affrettate."], ["Il punto migliore", "cambia con il **compito**."]],
      sp: "L'esperimento originale è del 1908 e riguardava dei topi: il modello è una semplificazione, ma aiuta a ragionare. Un tiratore a segno cerca di sparare tra un battito e l'altro, un sollevatore si fa dare una pacca sulla schiena. Anche nello stesso sport cambia: nella pallavolo l'attaccante e il palleggiatore non hanno bisogno della stessa accensione." },

    { t: "graf", h: "Trova la tua zona", fig: "pf-diario", g: 1, cap: "Esempio: dodici gare della stessa atleta",
      l: [["Prima della gara:", "dai un voto da 1 a 10 alla tua attivazione."], ["Dopo:", "un voto alla prestazione."], ["Con dieci gare", "vedi il tuo schema."]],
      sp: "Il modello si chiama **IZOF**, zona individuale di funzionamento ottimale, ed è dello psicologo Jurij Hanin. L'idea è che non esiste un livello giusto per tutti: c'è chi rende da 4 e chi da 8. Una volta trovata la zona, prima di una gara la domanda diventa concreta: sono sopra o sotto? Se sei sotto, musica ritmata e movimenti rapidi. Se sei sopra, respiro lento." },

    { t: "conf", h: "L'ansia ha due facce", c: [{ h: "Nel corpo", l: ["Mani sudate, battito, stomaco chiuso", "Strumento: **respiro**, rilassamento, riscaldamento"] }, { h: "Nella testa", l: ["«Se sbaglio…», «non sono all'altezza»", "Strumento: lavoro sui **pensieri**, piano, routine"] }],
      sp: "Distinguerle serve perché chiedono strumenti diversi: respirare non basta se il problema è un pensiero che gira in tondo, e ripetersi frasi positive non basta se le mani tremano. E una buona notizia: i segni fisici dell'ansia e quelli dell'eccitazione sono quasi identici. In una serie di esperimenti, chi prima di cantare, parlare in pubblico o fare matematica diceva «sono carico» è andato meglio di chi cercava di calmarsi." },

    { t: "quiz", h: "Hai il cuore a mille prima di un'interrogazione. Quale frase, in media, aiuta di più?",
      o: ["«Devo assolutamente calmarmi»", "«Sono carico, questa energia mi serve»", "«Se vado male è un disastro»", "«Non sento niente, è tutto normale»"], ok: 1,
      pq: "Passare da agitato a calmo è un salto lungo. Da agitato a **carico** è breve: l'attivazione resta, cambia il significato.",
      sp: "Si chiama **rivalutazione** e non è un trucco per ingannarsi: il cuore accelerato porta davvero più sangue al cervello. L'ultima risposta è la soppressione, cioè fare finta di niente, e costa attenzione proprio quando ne hai bisogno. Lo studio è di Alison Wood Brooks, 2014. Come sempre vale in media: prova su di te, prima in situazioni che contano poco." },

    { h: "Quattro modi di stare attenti", fig: "pf-nideffer", g: 1, cap: "Il modello di Robert Nideffer, un palleggiatore in tre secondi",
      l: [["Ampiezza:", "ampia o stretta."], ["Direzione:", "fuori o dentro di te."], ["L'abilità", "è **passare** dall'uno all'altro."]],
      sp: "Il palleggiatore esperto li usa tutti e quattro in un'azione, senza accorgersene. L'errore tipico è restare incastrati in uno: chi continua a pensare allo schema (ampia interna) non guarda più la palla. Allenalo così: durante un gioco l'insegnante chiama «fuori largo», «dentro stretto», e tu sposti l'attenzione. Vale anche quando studi: lettura veloce di tutto il capitolo e poi un solo paragrafo sono due attenzioni diverse." },

    { h: "Come si rompe un gesto automatico", fig: "pf-choking", g: 1, cap: "L'attenzione è una sola: si può solo dividere",
      l: [["Distrazione:", "la mente va sulle conseguenze."], ["Troppo controllo:", "torni a pensare a ogni pezzo del gesto."], ["In inglese", "si chiama *choking*."]],
      sp: "Il secondo modo colpisce gli **esperti**. Sian Beilock e Thomas Carr hanno studiato dei golfisti: i più bravi ricordavano pochissimo di come avevano eseguito il colpo, segno che era automatico. Sotto pressione tornavano a controllarlo passo per passo, e lo rovinavano. Prova a scendere le scale pensando a ogni piede. Il rimedio è quello visto in quarta: attenzione **all'effetto**, il bersaglio, non al corpo." },

    { h: "Primo attrezzo: la routine", fig: "pf-routine", g: 1,
      l: [["Occupa la mente", "con ciò che puoi controllare."], ["È sempre uguale,", "quindi dice al corpo: lo so fare."], ["Si costruisce in allenamento,", "non il giorno della finale."]],
      sp: "Scegli tre elementi: uno per il corpo, uno per lo sguardo, una parola. Usali identici per due settimane ogni volta che ti alleni. Dopo un errore la routine cambia poco: riconosco senza ricostruire tutto il movimento, scelgo un bersaglio ampio, dico la parola. Per controllare se funziona non contare i punti vinti, che dipendono anche dall'avversario: conta quante volte l'hai **rispettata**. Vale lo stesso prima di rispondere a una domanda d'esame." },

    { t: "graf", h: "Parlarsi, e la musica", fig: "pf-aiuti", g: 1, cap: "A. Hatzigeorgiadis e altri, 2011; P. C. Terry e altri, 2020",
      l: [["Istruttivo:", "«guarda il ferro». Per i gesti fini."], ["Motivante:", "«ci sono». Per forza e resistenza."], ["Musica:", "rende lo sforzo più piacevole."]],
      sp: "Il dialogo interno c'è sempre, tanto vale sceglierlo: breve, concreto, detto a te stesso come lo diresti a un amico. «Che schifo» non è un'istruzione. Dai numeri si vede anche un'altra cosa: sono effetti **medi**, non miracoli. Con la musica aumenta soprattutto il piacere, e quella veloce aiuta di più. In gara spesso non è permessa: conviene usarla prima." },

    { h: "Immaginare per bene", l: [["Con tutti i sensi:", "il rumore della palestra, il peso della palla."], ["Alla velocità vera,", "con gli occhi tuoi."], ["Compreso l'imprevisto:", "sbaglio il primo servizio, e poi?"], ["Affianca", "la pratica, non la sostituisce."]],
      sp: "Il tiratore Niccolò Campriani, tre ori olimpici, ha raccontato quanto lavoro mentale ci fosse dietro a pochi secondi di mira. L'immaginazione è utile soprattutto per provare ciò che in allenamento non puoi ricreare: il pubblico, l'attesa, l'errore. Provala per l'esame: siediti, immagina di entrare, salutare, ricevere una domanda che non ti aspetti, prenderti tre secondi e cominciare." },

    { h: "Regolare le emozioni: prima è meglio di dopo", fig: "pf-gross", g: 1, cap: "Il modello di James Gross",
      l: [["Le emozioni", "sono informazioni, non nemici."], ["Rivalutare", "funziona meglio che sopprimere."], ["Prima intervieni,", "meno fatica fai."]],
      sp: "La paura ti dice che qualcosa conta. La rabbia che un confine è stato superato. Il problema non è averle, è che cosa ci fai. Più in alto agisci nello schema, meno energia serve: il mezzofondista che si mette davanti non dovrà gestire il panico di restare chiuso. Uno studio fatto qui a Verona, sulla mezza maratona Giulietta e Romeo, ha collegato l'**intelligenza emotiva** dei corridori a tempi migliori." },

    { h: "Flow: quando tutto scorre", fig: "pf-flow", g: 1, cap: "Il modello di Mihály Csíkszentmihályi",
      l: [["Sfida e abilità", "alla pari, tutte e due alte."], ["Il tempo cambia,", "i gesti vengono da soli."], ["Non si comanda:", "si prepara."]],
      sp: "Il nome dell'autore si legge più o meno «cicsentmiài». Ha intervistato scalatori, chirurghi, musicisti, e tutti descrivevano la stessa esperienza. Tre condizioni la favoriscono: uno scopo chiaro, un riscontro immediato, una difficoltà appena sopra quella che padroneggi. È anche un consiglio per allenatori e insegnanti: se metà classe si annoia e metà è in ansia, l'esercizio va reso regolabile." },

    { h: "Dieci secondi dopo un errore", fig: "pf-errore", g: 1,
      l: [["Riconosco:", "una parola, senza insulti."], ["Lascio:", "un gesto che chiude."], ["Torno:", "che cosa devo fare adesso?"]],
      sp: "L'errore costa un punto, restarci dentro ne costa tre. Il gesto può essere qualsiasi cosa: stringere e aprire il pugno, sistemare la maglia, un'espirazione. Conta che sia sempre lo stesso. L'analisi vera si fa dopo, a mente fredda, con una domanda che separa utile e inutile: **che cosa dipendeva da me?** Tecnica, tattica, fisico o testa? Una sola correzione alla volta." },

    { h: "Più felice il terzo del secondo?", fig: "pf-podio", g: 1, cap: "V. H. Medvec e altri, 1995",
      l: [["Olimpiadi del 1992:", "alcune persone hanno valutato le facce dei medagliati."], ["Risultato:", "i bronzi sembravano più contenti degli argenti."], ["Dipende", "da **con chi** ti confronti."]],
      sp: "L'argento pensa «per poco non ero primo», il bronzo «per poco non ero quarto». Oggettivamente chi ha fatto meglio sta peggio. È una lezione sui confronti: il risultato è lo stesso, la storia che ti racconti no. Chiediti dopo la prossima prestazione: rispetto a **me** di tre mesi fa, com'è andata? Non è consolarsi, è usare il metro giusto." },

    { t: "caso", h: "Il rigore di Tommaso", p: "Tommaso ha sbagliato un rigore decisivo. Da allora in allenamento li segna quasi tutti, in partita non vuole più tirarli. Dice: «Continuo a pensare a dove mettere il piede».", l: ["Quale dei due modi di rompersi riconosci?", "Che cosa gli proporresti per le prossime tre settimane?", "Quale obiettivo darà la misura giusta?"],
      a: "È **eccesso di controllo**, con un po' di distrazione. Proposta: scegliere il punto della porta prima di partire e non cambiarlo; una routine breve, uguale ogni volta; rigori in allenamento con pressione crescente, compagni che guardano, uno solo a fine seduta. L'obiettivo è di processo: «ho scelto l'angolo e ho rispettato la routine», non «ho segnato». In partita si riparte da un'occasione che pesa poco.",
      sp: "Un rigore di alto livello entra circa tre volte su quattro: uno sbaglio su quattro è normale, non un difetto di carattere. Dirlo a Tommaso aiuta più di «non pensarci», che di solito fa pensare il doppio. E se il ricordo gli toglie il sonno o la voglia di giocare, parlarne con uno psicologo non è un'esagerazione: è quello che fanno i professionisti." },

    { t: "conf", h: "Quanto ci possiamo fidare?", c: [{ h: "Che cosa dice la ricerca", l: ["25 studi confrontati nel 2024", "Allenamento mentale, mindfulness e immaginazione hanno un effetto medio"] }, { h: "Che cosa resta incerto", l: ["Tenendo solo gli studi fatti meglio, l'effetto non è più chiaro", "Servono ricerche più solide"] }],
      sp: "È importante dirlo, in un campo dove molti vendono sicurezze. Gli autori non concludono che la mente non conti, ma che non sappiamo ancora bene quanto e per chi funzioni ogni tecnica. Per te vuol dire: prova, misura, tieni ciò che ti aiuta. È la differenza tra uno strumento e una superstizione. Saper raccontare i limiti di una teoria, all'esame, fa più colpo che recitarla." },

    { h: "Anche i campioni chiedono aiuto", l: [["Simone Biles", "si è fermata durante un'Olimpiade, ed è tornata a vincere."], ["Michael Phelps", "ha parlato apertamente della sua depressione."], ["Lo psicologo", "allena abilità **e** cura il benessere."], ["Quando:", "se ansia, tristezza, sonno o rapporto con il cibo diventano un peso."]],
      sp: "La forza mentale non è non avere mai problemi: è accorgersene e fare qualcosa. A scuola c'è lo **sportello di ascolto**, e basta chiedere a un insegnante come si prenota. Se un compagno ti confida che sta male, non devi essere tu a risolvere: ascolta e accompagnalo da un adulto. Biles, alle Olimpiadi di Parigi del 2024, ha vinto tre ori dopo essersi presa il tempo che le serviva." },

    { t: "miti", h: "Vero o falso?", v: [["La forza mentale è innata.", false, "È fatta di abilità che si imparano: attenzione, routine, gestione delle emozioni."], ["Per rendere bisogna essere calmissimi.", false, "Dipende dal compito e dalla persona. Molti sport chiedono un'attivazione alta."], ["Pensare a ogni dettaglio del gesto aiuta l'esperto.", false, "Lo riporta principiante. Meglio pensare all'effetto."], ["Lo psicologo dello sport serve anche a chi sta bene.", true, "Gran parte del suo lavoro è allenare abilità."]],
      sp: "Attento a una trappola: queste frasi vengono spesso usate per giudicare le persone. «Non ha carattere» è una spiegazione comoda che chiude il discorso. «Non ha ancora una routine» è una spiegazione che apre un lavoro. Prova a tradurre così il prossimo giudizio che senti in spogliatoio, o che dai a te stesso." },

    { t: "chiudi", h: "L'ultimo tiro libero", fig: "pf-choking", p: ["Sotto pressione l'**attivazione** supera la zona giusta e i muscoli si irrigidiscono.", "L'**attenzione** lascia il ferro e va alle conseguenze, oppure al gomito.", "Una **routine allenata** la riporta sul compito. Non garantisce il canestro: rimette il tiro nelle tue mani."],
      sp: "Prendi questa risposta e cambia una parola: al posto di «tiro libero» metti «colloquio». Attivazione alta, attenzione sulle conseguenze o sul modo in cui parli, una routine che ti riporta alla domanda. Una proposta concreta: respiro lento, sguardo su chi ha fatto la domanda, prima frase già pronta. Allenala da adesso, in ogni interrogazione." },

    { t: "fine", h: "Sei cose da ricordare", l: ["Motivazione **intrinseca** ed estrinseca. Autonomia, competenza, relazione la nutrono.", "Gli obiettivi di **processo** dipendono da te e guidano in gara.", "**Arousal**: una zona migliore per ogni compito e per ogni persona.", "L'attenzione è **ampia o stretta, esterna o interna**. La bravura è spostarla.", "**Rivalutare** è meglio che sopprimere. Routine, dialogo interno e immaginazione si allenano.", "Dopo un errore: riconosco, lascio, torno. E chiedere aiuto è una **competenza**."],
      sp: "Per ripassare scegli una tua gara o interrogazione andata storta e raccontala con sei parole di questa lezione: attivazione, attenzione, processo, routine, rivalutazione, errore. Poi racconta la stessa scena come vorresti che andasse la prossima volta. È un esercizio di studio e insieme un esercizio mentale." },

    { t: "fonti", h: "Fonti e approfondimenti", l: ["A. Bertelli, Psicologia dello sport e Metodologia dell'allenamento, Liceo Galilei, Verona.", "R. S. Weinberg, D. Gould, Psicologia dello sport e dell'esercizio.", "S. L. Beilock, T. H. Carr, 2001, il gesto automatico sotto pressione, J Exp Psychol Gen.", "A. W. Brooks, 2014, «sono carico». doi 10.1037/a0035325", "A. Hatzigeorgiadis e altri, 2011, dialogo interno. doi 10.1177/1745691611413136", "P. C. Terry e altri, 2020, musica. doi 10.1037/bul0000216", "G. Reinebo e altri, 2024, interventi psicologici. doi 10.1007/s40279-023-01931-z", "V. H. Medvec e altri, 1995, argento e bronzo. doi 10.1037//0022-3514.69.4.603", "E. Rubaltelli e altri, 2018, intelligenza emotiva e mezza maratona.", "N. Campriani, Ricordati di dimenticare la paura, Mondadori, 2013."] }
  ]
};
