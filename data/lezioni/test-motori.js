/* I test motori. Fonti: materiali e manuale del prof. Bertelli e opere citate nell'ultima slide. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["test-motori"] = {
  v: 2,
  titolo: "I test motori",
  sottotitolo: "Come trasformare un salto in un numero, e un numero in una decisione",
  slides: [
    { t: "cover", fig: "tm-cover", alt: "Una persona salta in lungo sopra un metro, con un cronometro accanto" },

    { t: "apri", h: "Hai saltato 4 centimetri in più rispetto a settembre. Sei migliorato davvero?", p: ["Il numero è più alto, quindi verrebbe da dire di sì.", "Ma se saltassi di nuovo tra cinque minuti, otterresti lo stesso risultato? E se l'avesse misurato un'altra persona?"],
      sp: "Sembra una domanda da pignoli, invece decide se un allenamento funziona o no. Alla fine della lezione saprai rispondere con un conto, e lo stesso conto ti servirà per leggere il cardiofrequenzimetro, la bilancia o una statistica al telegiornale. Per ora scrivi: sì, no, dipende. Se hai scritto dipende, scrivi anche da che cosa." },

    { t: "prova", min: 6, h: "Una camminata, cinque cronometri", l: ["Un compagno cammina da una parete all'altra a passo normale, una volta sola.", "Cinque persone lo cronometrano con il telefono, senza guardarsi.", "Scrivete i cinque tempi alla lavagna, con i centesimi.", "Calcolate la differenza tra il più alto e il più basso."],
      os: ["Cinque tempi diversi per **una sola** camminata.", "La differenza è di solito di due o tre decimi.", "Chi ha ragione? Nessuno: ogni misura ha un errore."],
      sp: "Il compagno ha camminato una volta sola, quindi il tempo vero è uno. Tutte le differenze vengono da chi misura: quando ha deciso che era partito, quanto è stato rapido a premere, che cosa ha considerato arrivo. Da qui nascono due bisogni: regole uguali per tutti, e la capacità di dire quanto è grande l'errore. È quello che studieremo." },

    { h: "Da una sensazione a un numero", l: [["Test motorio:", "una prova eseguita **sempre allo stesso modo** che misura una capacità."], ["Batteria:", "più test insieme, per capacità diverse."], ["Serve a conoscere", "i tuoi punti forti e quelli da migliorare."], ["Serve a programmare", "partendo dal tuo livello."], ["Serve a verificare", "se l'allenamento funziona."]],
      sp: "«Mi sento più veloce» è una sensazione, può essere vera ma non si può controllare. «Ho corso i 30 metri in 5,0 secondi» si può confrontare tra un mese. Attenzione però: un test misura una prestazione in un certo giorno, non il valore di una persona e nemmeno il tuo futuro. È una fotografia, e le fotografie vengono anche mosse." },

    { t: "graf", h: "Nessuno salta due volte uguale", fig: "tm-ripetute", g: 1, cap: "Esempio: dieci salti con recupero completo",
      l: [["Stesso ragazzo,", "stesso giorno, stessa linea."], ["I salti vanno", "da 196 a 204 centimetri."], ["Il suo valore", "è intorno a 200, con un'oscillazione normale."]],
      sp: "Guarda il quarto e il sesto salto: 8 centimetri di differenza in pochi minuti. Nessuno direbbe che è migliorato tanto in così poco tempo. Eppure, se a settembre gli fosse capitato il quarto e a maggio il sesto, avremmo fatto festa. Una sola misura racconta poco: per questo si fanno due o tre prove e si scrivono tutte, non solo la migliore." },

    { h: "Due qualità da non confondere", fig: "tm-bersagli", g: 1, cap: "Ogni punto è una misura, il centro è il valore vero",
      l: [["Validità:", "misura **la cosa giusta**."], ["Affidabilità:", "ripetuta, dà **risultati simili**."], ["Un test può essere", "affidabile senza essere valido. Il contrario no."]],
      sp: "Il primo bersaglio è il più insidioso, perché i numeri sono tutti uguali e quindi danno fiducia. Misurare la resistenza con il salto in lungo sarebbe affidabilissimo e del tutto inutile. La validità inoltre dipende dallo scopo: il salto verticale va benissimo per sapere quanto salti, molto meno per sapere se sei un buon schiacciatore." },

    { t: "tab", h: "Le cinque qualità di un buon test", th: ["Parola", "Domanda a cui risponde", "Se manca"], r: [["Validità", "misura davvero quello che dichiara?", "il numero parla d'altro"], ["Affidabilità", "se lo ripeto, esce lo stesso valore?", "il numero è un caso"], ["Oggettività", "e se misura un'altra persona?", "dipende da chi c'è"], ["Standardizzazione", "regole, spazi e attrezzi sono uguali?", "non si può confrontare"], ["Sensibilità", "si accorge dei piccoli progressi?", "sembra che nulla cambi"]],
      sp: "Un trucco per ricordarle: immagina di difendere un risultato davanti a qualcuno che non ci crede. «Hai misurato un'altra cosa», «era fortuna», «chi l'ha misurato ti è amico», «il pavimento era diverso», «con quel metro non si vede niente». Ogni obiezione corrisponde a una riga. Se sai rispondere a tutte, il tuo dato è solido." },

    { t: "quiz", h: "Una bilancia segna sempre 3 chili in più. Com'è?",
      o: ["Valida ma non affidabile, perché il valore cambia sempre", "Affidabile ma non valida, perché sbaglia sempre allo stesso modo", "Né valida né affidabile, perché il risultato è sbagliato", "Valida e affidabile, perché basta togliere 3 chili"], ok: 1,
      pq: "È **affidabile**, perché ripete lo stesso risultato, ma non è **valida**, perché quel risultato è sbagliato. Se conosci l'errore puoi correggerlo; se il numero cambiasse ogni volta non potresti farci niente.",
      sp: "L'ultima risposta contiene un'idea giusta: un errore costante si può correggere, e per seguire i cambiamenti nel tempo una bilancia così funziona benissimo. Gli scienziati lo chiamano errore **sistematico**, per distinguerlo da quello **casuale**, che oscilla da una parte e dall'altra e si riduce ripetendo la misura." },

    { h: "Il cronometro è gentile", fig: "tm-crono", g: 1,
      l: [["A mano", "si ottengono tempi più bassi di circa due decimi."], ["Non è merito tuo:", "chi cronometra parte in ritardo e si ferma puntuale."]],
      sp: "Chi misura vede il movimento e poi preme: ci mette un paio di decimi, come avete visto con i tempi di reazione. All'arrivo invece anticipa, perché vede avvicinarsi l'atleta. Risultato: la corsa sembra più breve. Per questo un tempo preso a mano non si confronta mai con uno delle fotocellule. E chi scrive 4,83 con il telefono sta inventando i centesimi." },

    { t: "passi", h: "Come si esegue bene", v: [["Prima", "Riscaldamento uguale per tutti, spiegazione, una prova per capire il compito."], ["Durante", "Massimo impegno, stesse regole, stesse parole di incoraggiamento."], ["Dopo", "Si scrive **subito**: risultato, data, luogo, condizioni."], ["Tra tre mesi", "Stessa ora, stesse scarpe, stesso ordine dei test."]],
      sp: "La prova iniziale è importante: se la seconda volta migliorate tutti, forse non siete più forti, avete solo capito il compito. Anche l'incoraggiamento conta: in uno studio su un test al massimo, chi veniva incitato ogni 20 secondi raggiungeva valori più alti della volta precedente, chi non veniva incitato no. Quindi o si incitano tutti allo stesso modo o nessuno." },

    { h: "L'ordine non è a caso", fig: "tm-ordine", g: 1,
      l: [["Prima", "i test che richiedono freschezza."], ["Per ultimo", "quello di resistenza, che stanca di più."]],
      sp: "Se il Cooper viene prima del salto, il salto non misura più la forza esplosiva: misura la stanchezza. Il test ha perso validità senza che nessuno abbia sbagliato la tecnica. Tra una prova massimale e l'altra servono almeno due o tre minuti. E un test di resistenza al massimo richiede salute: con vertigini, dolore al petto o malessere ci si ferma subito e si avvisa." },

    { h: "Salto in lungo da fermo", fig: "tm-lungo", g: 1, cap: "Misura la forza esplosiva delle gambe",
      l: [["Partenza:", "piedi paralleli dietro la linea, slancio delle braccia."], ["Arrivo:", "si misura dal punto più arretrato."], ["Prove:", "tre, vale la migliore."]],
      sp: "Se cadi all'indietro e appoggi una mano, si misura dalla mano. Sembra una regola cattiva, ma senza di essa ognuno misurerebbe a modo suo. Un piccolo salto prima di staccare annulla la prova, perché aggiunge una spinta che gli altri non hanno. Il test è semplice, costa zero e si usa in tutta Europa: è il motivo per cui abbiamo milioni di dati per confrontarci." },

    { t: "graf", h: "Quanto salti? Basta un cronometro", fig: "tm-volo", g: 1, cap: "L'altezza ricavata dal tempo passato in aria",
      l: [["Pedane e app", "misurano il tempo di volo, non l'altezza."], ["Un decimo in più", "vale da 11 a 16 centimetri."]],
      sp: "Quando sei in aria comanda solo la gravità. Metà del tempo sali, metà scendi, quindi dal tempo si ricava l'altezza. La curva sale sempre più ripida perché il tempo va elevato al quadrato. Molte app usano la telecamera rallentata del telefono: contano i fotogrammi tra lo stacco e l'atterraggio. A 240 fotogrammi al secondo l'errore è di circa un centimetro." },

    { t: "conto", h: "Dal tempo all'altezza", f: "h = g × t² ÷ 8", r: [["Tempo di volo", "0,50 s"], ["Tempo al quadrato", "0,50 × 0,50 = 0,25"], ["Per la gravità", "9,81 × 0,25 = 2,45"], ["Diviso otto", "2,45 ÷ 8 = 0,307 m"]], e: "Hai saltato **31 centimetri**. E mezzo secondo in aria ti era sembrato lunghissimo.",
      sp: "Da dove viene l'otto? Cadendo da fermo si percorre ½ g t². Ma la caduta dura solo metà del tempo in aria, cioè t ÷ 2, che al quadrato diventa t² ÷ 4. Un mezzo per un quarto fa un ottavo. Un saltatore di altissimo livello resta in aria circa 0,8 secondi: prova a calcolare la sua altezza prima di leggere il risultato, 78 centimetri." },

    { h: "Il trucco dell'atterraggio", fig: "tm-trucco", g: 1, cap: "La formula funziona solo se arrivi nella posizione in cui sei partito",
      l: [["Se raccogli le gambe", "tocchi terra più tardi."], ["Il tempo aumenta,", "ma il salto è lo stesso."]],
      sp: "Bastano sei centesimi di secondo per regalarsi sette centimetri. È un errore di **validità**: il test non misura più quanto è salito il corpo, ma quanto sei bravo a rimandare l'atterraggio. La regola quindi è: si atterra a gambe quasi tese e si ammortizza dopo. Quando qualcuno si vanta del salto misurato con un'app, chiedigli il video dell'atterraggio." },

    { t: "graf", h: "Il beep test accelera ogni minuto", fig: "tm-beep", g: 1, cap: "Navetta di 20 metri: velocità di ogni minuto e metri percorsi in tutto", src: "protocollo di L. A. Léger, 1988",
      l: [["Si corre", "avanti e indietro su 20 metri, seguendo un segnale."], ["Si finisce", "quando non arrivi alla linea per due volte di seguito."], ["Misura", "la resistenza aerobica."]],
      sp: "I primi minuti sono facilissimi e ingannano: chi cambia direzione male spreca energie che gli mancheranno al settimo. Sul sito puoi inserire i **metri** e avere la stima del VO₂max. Si raggiunge il massimo solo alla fine, quindi il test è adatto anche a chi non ha idea del proprio ritmo, mentre nel Cooper partire troppo forte rovina tutto." },

    { t: "conto", h: "Dal Cooper al VO₂max", f: "VO₂max = (metri − 504,9) ÷ 44,73", p: "Nel test di Cooper si percorrono più metri possibile in 12 minuti.", r: [["Metri percorsi", "2400"], ["Meno 504,9", "1895,1"], ["Diviso 44,73", "42,4 mL/kg/min"]], e: "È una **stima**: il valore vero si misura in laboratorio, con una maschera.",
      sp: "La formula nasce da persone che hanno fatto sia il Cooper sia il test in laboratorio: si è cercata la retta che collega meglio i due valori. Vale quindi in media, e per una persona singola può sbagliare di qualche punto. In più il risultato dipende da quanto sei bravo a distribuire lo sforzo: due persone con lo stesso motore possono finire a 300 metri di distanza." },

    { t: "graf", h: "Quanto ci indovinano i test da palestra", fig: "tm-validita", g: 1, cap: "Accordo con la misura di riferimento", src: "D. Mayorga-Vega e altri, 2014 e 2015",
      l: [["Il beep test", "stima molto bene la resistenza degli adulti, bene quella dei ragazzi."], ["Il sit and reach", "dice qualcosa sulla coscia, quasi niente sulla schiena."]],
      sp: "Il numero si chiama **coefficiente di correlazione**: più è vicino a 1, più il test da campo va d'accordo con quello di laboratorio. Il sit and reach è un buon esempio di validità parziale. Chi ha braccia lunghe e gambe corte arriva più avanti senza essere più flessibile. Rimane utile per confrontarti con te stesso, perché le tue braccia non cambiano da un mese all'altro." },

    { t: "tab", h: "La batteria europea Eurofit", th: ["Test", "Che cosa misura"], r: [["Flamingo, una gamba per 1 minuto", "equilibrio"], ["Plate tapping, 25 tocchi alternati", "velocità delle braccia"], ["Sit and reach", "flessibilità"], ["Salto in lungo da fermo", "forza esplosiva"], ["Handgrip, stretta della mano", "forza massima"], ["Addominali in 30 secondi", "forza resistente del tronco"], ["Sospensione alla sbarra", "forza resistente delle braccia"], ["Navetta 10 × 5 metri", "velocità e cambi di direzione"], ["Navetta 20 metri", "resistenza"]],
      sp: "Nata nel 1988 su proposta del Consiglio d'Europa, è ancora la base di molte prove scolastiche. Uno studio del 2018 ha raccolto quasi 2,8 milioni di risultati di ragazzi tra i 9 e i 17 anni in 30 paesi: circa quattro su cinque avevano una resistenza sufficiente per la salute, ma la quota **diminuiva con l'età**. Le schede di ogni test sono nel laboratorio pratico del sito." },

    { t: "quiz", h: "Un pallavolista vuole sapere se il suo stacco è migliorato. Quale test scegli?",
      o: ["Il Cooper, perché misura la condizione generale dell'atleta", "Il salto verticale, perché è valido e simile al suo gesto", "Il sit and reach, perché la mobilità aiuta a saltare", "I 30 metri, perché misurano la forza esplosiva in corsa"], ok: 1,
      pq: "Il **salto verticale** misura proprio la qualità che gli interessa, con un gesto simile. Gli altri test sono buoni, ma rispondono ad altre domande: nessun test è valido in assoluto, lo è per uno scopo.",
      sp: "La regola da portare via: prima scrivi la domanda, poi scegli il test. Quasi tutti fanno il contrario, cominciano dal test che conoscono e poi cercano di dargli un significato. E nessun test da fermo dirà mai se quel pallavolista sa leggere l'alzata: per quello serve guardarlo giocare." },

    { t: "graf", h: "Progresso o rumore?", fig: "tm-mdc", g: 1, cap: "La fascia è l'errore del test, la linea rossa il minimo per crederci",
      l: [["Gennaio:", "le fasce si sovrappongono. Potrebbe essere una buona giornata."], ["Maggio:", "9 centimetri superano la soglia. È un progresso."]],
      sp: "È la differenza tra **segnale** e **rumore**. Il rumore è l'oscillazione normale, quella dei dieci salti di prima. Il segnale è il cambiamento vero. Quando il cambiamento è più piccolo del rumore non puoi dire «sono migliorato», ma nemmeno «non sono migliorato»: puoi solo dire che questo test non basta per saperlo. È una risposta seria, non una scusa." },

    { t: "conto", h: "Il minimo per crederci", f: "1,96 × √2 × errore del test", p: "Si chiama **cambiamento minimo rilevabile**.", r: [["Errore del salto", "1,5 cm"], ["1,96 × 1,41", "circa 2,8"], ["2,8 × 1,5", "4,2 cm"]], e: "Il tuo guadagno di **4 cm** è appena sotto la soglia: promettente, non dimostrato.",
      sp: "La radice di due c'è perché le misure sono due, quella di prima e quella di dopo, e ognuna ha il suo errore. Il fattore 1,96 serve per essere sicuri al 95 per cento. Con uno strumento meno preciso, errore 2 centimetri, la soglia salirebbe a 5,5. Ecco perché conviene spendere tempo per misurare bene: con meno rumore si vedono anche i progressi piccoli." },

    { h: "Percentili: che posto occupi", fig: "tm-percentili", g: 1,
      l: [["70° percentile:", "fai meglio di 70 coetanei su 100."], ["50° percentile:", "sei esattamente al centro."], ["I confronti", "si fanno con ragazzi della stessa età e dello stesso sesso."]],
      sp: "I percentili si usano anche per altezza e peso dei bambini. L'errore più comune è leggerli come un voto: il 50° non è un'insufficienza, è il valore di chi sta a metà della fila. Un altro errore è crederli fissi: puoi migliorare in assoluto e restare allo stesso percentile, perché nel frattempo sono cresciuti anche gli altri." },

    { t: "graf", h: "Gli studenti italiani come te", fig: "tm-fasce", g: 1, cap: "Salto in lungo da fermo, studenti delle superiori", src: "N. Lovecchio, Physical fitness, Marietti Scuola",
      l: [["La fascia media", "va da 145 a 180 cm per le ragazze, da 181 a 218 per i ragazzi."], ["Nel profilo fisico", "del sito trovi le fasce degli altri test."]],
      sp: "Le tabelle vengono da studenti delle superiori misurati tra il 2017 e il 2021. Le differenze medie tra maschi e femmine nascono soprattutto con la pubertà e riguardano i gruppi, non le singole persone: guarda quanto le due strisce si sovrappongono. Una ragazza che salta 200 centimetri supera moltissimi ragazzi. Il confronto più utile rimane quello con il tuo risultato precedente." },

    { t: "caso", h: "Due compagne, due profili", fig: "tm-profilo", alt: "Grafico a cinque punte. Marta: salto 5, forza 4, velocità 4, resistenza 2, mobilità 2. Lucia: resistenza 5, mobilità 4, velocità 3, forza 2, salto 2", p: "Marta e Lucia hanno completato la stessa batteria. Tutte e due vogliono preparare la corsa campestre di febbraio.",
      l: ["Chi parte avvantaggiata per la campestre?", "Devono seguire lo stesso programma?", "Che cosa rimisureresti dopo otto settimane?"],
      a: "Parte avvantaggiata **Lucia**, perché la campestre è una prova di resistenza. I programmi devono essere diversi: Marta ha bisogno soprattutto di corsa continua, con aumenti graduali; Lucia ha già la base e può guadagnare con un po' di forza, che rende la corsa più economica. Dopo otto settimane si ripete il test di **resistenza**, nelle stesse condizioni, e si guarda se la differenza supera l'errore.",
      sp: "Un errore frequente è voler rendere il profilo rotondo, cioè lavorare solo sui punti deboli. Dipende dall'obiettivo: per la salute conviene non avere buchi, per una gara conviene partire da ciò che la gara richiede. Costruisci il tuo profilo nel sito e scrivi una sola frase: «Il mio obiettivo è… quindi nelle prossime settimane lavorerò su…»." },

    { t: "miti", h: "Vero o falso", v: [["Affidabile e valido vogliono dire la stessa cosa", false, "Affidabile vuol dire ripetibile. Valido vuol dire che misura la cosa giusta."], ["Se il numero è più alto, sono migliorato", false, "Solo se il cambiamento supera l'errore del test e le condizioni erano uguali."], ["Il 70° percentile vale un 7 in pagella", false, "Significa che fai meglio di 70 coetanei su 100. Non è un voto."], ["Il beep test misura la velocità", false, "Misura la resistenza: la velocità cresce poco alla volta finché non riesci più a seguirla."], ["Un incitamento può cambiare il risultato di un test", true, "Sì, per questo va fatto uguale per tutti."]],
      sp: "Se vuoi una prova che la seconda frase è falsa, torna al grafico dei dieci salti: tra il terzo e il sesto il numero sale e scende di continuo, senza che il ragazzo sia cambiato. Lo stesso accade con il voto di una sola verifica, con un sondaggio, con la temperatura di un giorno. Un numero da solo è quasi sempre meno importante di come cambia nel tempo." },

    { t: "chiudi", h: "Allora, quei 4 centimetri sono un miglioramento?", fig: "tm-mdc", cap: "Tre domande prima di festeggiare",
      p: ["**Il cambiamento supera l'errore?** Con 1,5 cm di errore servono almeno 4,2 cm.", "**Le condizioni erano uguali?** Scarpe, pavimento, riscaldamento, persona che misura.", "**Si ripete?** Se anche la settimana prossima salti così, comincia a essere vero.", "Quindi: **forse**. E adesso sai perché."],
      sp: "«Forse» sembra una risposta debole, invece è quella di chi ha capito. Chi risponde sempre sì cambia allenamento a ogni oscillazione; chi risponde sempre no si perde i progressi. Nota anche un'altra cosa: a sedici anni si cresce. Se in sei mesi hai preso 5 centimetri di statura, una parte del cambiamento può venire da lì." },

    { t: "fine", h: "Sei cose da ricordare", l: ["Un test motorio è una prova standard che trasforma una capacità in un numero confrontabile.", "Valido: misura la cosa giusta. Affidabile: dà risultati simili. Poi oggettivo, standardizzato, sensibile.", "Riscaldamento, stesse regole, dati scritti subito. La resistenza per ultima.", "Salto da fermo per la forza esplosiva; Cooper e beep test per la resistenza; sit and reach per la flessibilità.", "Un cambiamento conta se supera l'errore: circa 2,8 volte l'errore del test.", "Percentile: quanti coetanei su cento fanno peggio di te. Il confronto più utile è con te stesso."],
      sp: "Per ripassare inventa un test per una capacità che ti interessa, anche strana, come la precisione nel lancio delle cartacce. Scrivi il protocollo in cinque righe, fallo provare a due compagni e discutete: è valido? È affidabile? Chi misura può barare? In dieci minuti avrete usato tutte le parole della lezione." },

    { t: "fonti", h: "Fonti", l: ["Consiglio d'Europa, Eurofit: Handbook for the Eurofit Tests of Physical Fitness, 1988.", "G. R. Tomkinson e altri, 2018, valori europei Eurofit. doi 10.1136/bjsports-2017-098253", "N. Lovecchio, Physical fitness, guida per l'insegnante, Marietti Scuola: fasce degli studenti italiani.", "L. A. Léger e altri, 1988, navetta di 20 metri. doi 10.1080/02640418808729800", "K. H. Cooper, 1968, A means of assessing maximal oxygen intake, JAMA.", "D. Mayorga-Vega e altri, Journal of Sports Science and Medicine, 2014 e 2015: validità di sit and reach e beep test.", "J. P. Weir, 2005, affidabilità ed errore di misura. doi 10.1519/15184.1", "J. L. Andreacci e altri, 2002, l'effetto dell'incitamento. doi 10.1080/026404102753576125", "A. Bertelli, Metodologia dell'allenamento, manuale di studio, Liceo Galilei, 2026: qualità dei test e tempo di volo."] }
  ]
};
