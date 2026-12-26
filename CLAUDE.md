# Istruzioni per Claude — sito «Studiare Scienze Motorie e Sportive»

Sito di studio del prof. Andrea Bertelli (Liceo Galilei, Verona) per le classi prime–quinte.
Repository GitHub `mrandrea2/STUDIARESCIENZEMOTORIE`, ramo `main`. Vercel pubblica da solo ogni push su
https://studiarescienzemotorie.vercel.app. Claude è autorizzato a fare commit e push direttamente su `main`.

## Regole del prof. (da rispettare sempre)
- Rispondere in italiano, brevi e pratici. Fare le modifiche e pubblicarle, poi riassumere in poche righe.
- È un sito **di studio prima che di ripasso**: i contenuti contano più degli effetti.
- **Mai inviare email** per conto del prof., nessuna eccezione.
- **Copyright:** non pubblicare slide, verifiche, immagini o clipart dei libri (Marietti, DeA, Zanichelli…).
  Si possono usare come spunto, riscritti. I numeri delle tabelle vanno bene citando la fonte
  (es. N. Lovecchio, «Physical fitness», Marietti Scuola). Non ridistribuire il PDF «METABOLISMI» del prof. Mischiati.
- **Solo le lezioni del sito** (slide in `data/lezioni/`): niente link a slide esterne (Drive, Canva, PDF di slide).
- **Video:** al massimo uno per argomento, di preferenza «La Biologia per tutti».
- Stile delle slide: fondo avorio, blu notte e rosso corallo, titoli in grassetto sans con i due punti,
  testo a sinistra e illustrazione a destra, niente elementi «da IA».
- **Privacy:** il sito non usa cookie, analytics né richieste automatiche a server esterni (font in locale,
  video e giochi esterni caricati solo al clic). Se si aggiunge qualcosa di esterno, aggiornare la pagina `#/privacy`.
- Si dice **FSL (Formazione scuola-lavoro)**, non più PCTO.
- Riquadri colorati: in Schemi e Laboratorio ogni riquadro ha un fondo diverso (tavolozza a 6 colori in
  `assets/style.css`, blocchi v9.x); Ripasso/Gioca su fondo arancio. Mantenere questo stile.

## Organizzazione delle classi (data/topics.js → CLASSI)
- **Le terze non ripetono gli argomenti delle seconde** (richiesta del prof., 26 dicembre 2026): metabolismi energetici, teoria dell'allenamento e capacità condizionali stanno solo in seconda
  (la teoria dell'allenamento anche in quarta). Nei testi di terza si richiamano in una riga, senza rispiegarli.
- Capacità coordinative: **terza**. L'apprendimento motorio (teorie): **quarta**, dopo il sistema nervoso.
- Cardio-circolatorio e respiratorio: solo **seconda**. Primo soccorso: seconda.
- Quinta: sezione «Percorsi per l'esame» che rimanda a `#/orale/<n>` (dati in `data/orale.js`).
- I manuali del prof. «Metodologia dell'allenamento» e «L'apparato digerente e lo sport» (dicembre 2026) sono **integrati**
  negli argomenti esistenti «Teoria dell'allenamento» e «L'apparato digerente» (slide aggiunte nelle lezioni; giochi, schemi
  e laboratorio aggiunti da `data/manuali-argomenti.js`; manuali PDF in `docs/`). Il prof. vuole integrare, non creare nuovi argomenti.
- I riquadri «Cervello in gioco» e «Sblocca il tuo potenziale» del metodo di studio sono **riquadri cliccabili** (bit.ly/CERVELLOINGIOCO,
  bit.ly/SBLOCCAILTUOPOTENZIALE) che si aprono in una nuova scheda, senza indirizzo visibile.

## Struttura tecnica
- Sito statico in JavaScript puro, nessuna build. Router con hash (`#/classe/3`, `#/argomento/<id>/<scheda>`).
- `index.html` carica subito i dati leggeri (`data/*.js`: `TOPICS`, `CLASSI`, `GAMES`, `SCHEMI`, `LAB`, `DOMANDE`, `CONSIGLI`, `ORALE`, `FITNESS`, più gli indici
  `data/lezioni/indice.js` e `data/manuali.js`) e infine `assets/app.js`. **Lezioni, manuali, disegni e sport si caricano solo quando servono** con `carica(...)`.
- Un argomento completo ha: voce in `TOPICS` (+ id in `CLASSI`), lezione `data/lezioni/<id>.js`, giochi in `GAMES`
  (quiz, vf, flash, abbina, completa, ordina, gruppi), `SCHEMI`, `LAB`, 4 domande in `domande.js`, 3 consigli in
  `consigli.js`. Modello recente da copiare: `l-apprendimento-motorio` (in `data/nuovi-argomenti.js`).
- Approfondimenti (laboratori esterni del prof.): `data/approfondimenti.js` (`window.APPROF`). Sono **riquadri
  cliccabili, mai link visibili**; compaiono (non in home) nelle pagine di classe indicate in `classi` e, tramite `temi`,
  in Lezione e Laboratorio dell'argomento. Metabolismo 3D: classi **seconde**; Cellule in equilibrio: classi **quarte e quinte**.
  Ora: «Metabolismo 3D» (metabolismi energetici) e «Cellule in equilibrio» (PNEI, sistema immunitario, salute dinamica, sana alimentazione).
- Strumenti di studio in `assets/app.js`: **Ripasso mirato** `#/ripasso` (gli errori di quiz, V/F, sfida e simulazioni
  tornano dopo 1, 3 e 7 giorni; `mem._err`), **Simulazione di verifica** `#/argomento/<id>/gioca/verifica`
  (15 domande, correzione alla fine, voto indicativo in decimi, sufficienza al 60%), **Verso la verifica** `#/piano`
  (piano giorno per giorno dalla data della verifica; `mem._ver`), **Glossario** `#/glossario[/<classe>|<id>]`
  (creato da solo dalle flashcard `flash` di ogni argomento: per aggiungere una parola basta aggiungere una flashcard;
  modalità «Mettiti alla prova»), **Interrogazione** `#/interrogazione[/<classe>|<id>]` (tre domande di `domande.js`
  da esporre a voce con cronometro, poi risposta modello e punti chiave; `mem._int`).
- Progressi degli studenti solo nel browser (`localStorage` `ssm-progressi-v1`, profilo fitness `ssm-fitness-v1`).
- **Prima di ogni commit: `node strumenti/versioni.mjs`.** Mette l'impronta `?v=…` ai file in `index.html`, aggiorna l'elenco `VERSIONI` di quelli caricati quando servono
  e `VERSIONE` in `sw.js`. Così il telefono riusa i file che non sono cambiati (seconda visita quasi immediata, anche offline) e scarica subito quelli nuovi.
  Un file nuovo da caricare quando serve va aggiunto alla lista in quello strumento e aperto con `carica(...)` di `app.js`. `README.md` descrive le funzioni: aggiornarlo se cambiano.

## Lezioni a slide (riscritte tutte il 26 dicembre 2026)
- 25 lezioni in `data/lezioni/<id>.js`, circa 27 slide l'una: `LEZIONI["<id>"] = { v: 2, titolo, sottotitolo, slides: [...] }`. Motore in `assets/lezioni.js` (`window.LEZ`), stile in `assets/lezioni.css`.
- Filo di ogni lezione: domanda di partenza (`apri`), una prova da fare in palestra o in classe (`prova`), spiegazioni con disegni e grafici, un conto svolto, quiz, un caso, vero o falso,
  ritorno alla domanda (`chiudi`), «Sei cose da ricordare» (`fine`), `fonti` con doi.
- Tipi: `cover` (fig, alt) · `apri` (h, p, sp) · testo senza `t` (h, l: [["Parola:", "testo"]], p, fig, g: 1, cap) · `graf` · `passi` (v: [[titolo, testo]]) · `conf` (c: [{ h, l }]) · `tab` (th, r)
  · `conto` (p, f, r, e) · `prova` (min, l, os) · `quiz` (o, ok, pq) · `caso` (p, l, a) · `miti` (v: [[frase, vero, perché]]) · `chiudi` · `fine` · `fonti`.
  `sp` è la spiegazione sotto la slide, 40-90 parole. Titoli senza due punti finali: li aggiunge il motore.
- **Disegni** in `data/figure/<id>.js`, tutti originali e in codice, con le etichette in italiano: funzioni di `LEZ` (`S` foglio, `T` testo, `fr` freccia, `bt` riquadro, `linee`, `barre`, `oriz` grafici, `omo` omino). Larghezza 360, testo almeno 12, meglio 14.
  Ogni argomento ha il suo prefisso (`sn-`, `en-`, `im-`…). Un grafico con dati veri cita lo studio in `cap`; se è un andamento indicativo scrivere **(schema)**.
- Controllo: `node strumenti/indice-lezioni.mjs [-v]` (riscrive `data/lezioni/indice.js`, segnala spazi, chiavi mancanti, disegni inesistenti).
- I numeri citati con il doi sono stati controllati sull'abstract (PubMed); gli altri vengono dai libri di testo o da OMS, WADA, IPC: non cambiarli a memoria. Dove la scienza è incerta va detto. Mai obiettivi di peso, calorie o diete; per disagio e cibo rimandare a medico, adulto di fiducia, sportello di ascolto.

## Mini manuali di studio (riscritti il 26 dicembre 2026)
- 26 manuali, uno per argomento più «Metodo di studio»: testi in `data/manuali/<id>.md` (circa 2500 parole, 7-8 capitoli), scheda **Manuale** di ogni argomento
  (`#/argomento/<id>/manuale[/c<n>]`), scaffale `#/manuali[/<classe>]`, stampa `#/stampa/<id>/manuale` e `#/stampa/classe-<n>`.
- Testata: `versione: 2`, `domanda`, `risposta`, `perche`, `prima` (argomenti utili). Capitoli `# Titolo` con testo discorsivo e **una** domanda finale `? domanda || risposta`.
  Blocchi: `[fig <chiave>] didascalia @ fonte`, `[tab] titolo` con righe `| a | b`, `[esempio]`, `[sport]`, `[attenzione]`, `[formula]`, `[appr]` (per chi vuole saperne di più), `[palestra]` (prova pratica),
  `[storia]`: titolo | testo // altro paragrafo; `[caso] titolo | testo || soluzione`.
  In fondo: `## breve`, `## parole` (termine = definizione, 12), `## errori` (falso => vero), `## collega`, `## voce` (esempio di esposizione), `## fonti`.
- Dopo ogni modifica ai testi: `node strumenti/indice-manuali.mjs [-v]` (controlla e riscrive `data/manuali.js`), poi con il server locale acceso
  `python3 strumenti/pdf-manuali.py [3 4]` (rifà i `docs/mini-manuali-<classe>.pdf`; senza numeri tutti e cinque).
- Lo studente scrive la prima idea e quella finale, segna i capitoli «La sapevo / Da rivedere» (`mem._man`) e gli obiettivi (`mem._ob`): tutto solo nel browser.
- Quiz: le opzioni sbagliate devono essere **errori plausibili** e lunghe più o meno come quella giusta.
- Il manuale del prof. «Metodologia dell'allenamento» alimenta teoria dell'allenamento, capacità condizionali, apprendimento motorio, adattamenti fisiologici (Fick) e psicologia dello sport (obiettivi di processo, routine, fatica o pressione).
- Fonti da ricontrollare: Lista WADA (cambia ogni 1° gennaio; ora 2027), linee guida ERC 2025 per il primo soccorso, scheda OMS malattie croniche, numeri delle Paralimpiadi.

## Unità di apprendimento, Laboratorio pratico, Sport (dicembre 2026)
- Tre sezioni separate dagli argomenti, volute dal prof. Codice in `assets/pratica.js` (`window.PRA`, riceve gli strumenti di `app.js` in `HP`),
  grafica in `assets/sezioni.css`, disegni in `assets/campi.js` (campi in scala) e `assets/figure.js` (figure degli esercizi, fatte di angoli).
- **UdA** `#/uda[/<classe>|/<id>]` (`data/uda.js`): **due per classe, una per quadrimestre** (id `1a`…`5b`). Insieme devono coprire tutti gli argomenti
  della classe in `CLASSI`: se si sposta un argomento, aggiornare anche `temi` e `piano`. Ritmo: 2 ore di teoria e 1 di pratica a settimana.
  Contengono esempi di organizzazione (piano settimanale, lezione tipo, otto modelli `UDA_MODELLI`, ruoli, rubrica). Stampa `#/stampa/uda-<id>`.
- **Laboratorio pratico** `#/pratica` (`/test`, `/esercizi`, `/circuiti`, `/esercitazioni/<id>`, `/esperienze`, `/torneo`): `data/pratica.js` e `data/esercizi.js`.
  I calcoli dei test sono in `CALC`, le fasce con la fonte in `PRATICA.fasce`. Beep test sempre **in metri**. Stampa `#/stampa/lab-<id>`.
- **Torneo e segnapunti** `#/pratica/torneo[/<n>|/s-<sport>|/c/<torneo>]` (`assets/torneo.js`, `window.TORNEO`, caricato quando serve; `mem._tor`, al massimo otto tornei): girone unico, gironi e finali,
  eliminazione diretta, da 3 a 16 squadre e da 1 a 4 campi. `crea()` non fa mai giocare o arbitrare una squadra due volte nello stesso turno; `classifica()`: punti, scontro diretto (solo tra due squadre), differenza, punti segnati.
  Chiedere **classi o nomi di squadra, mai nomi e cognomi**. Stampa `#/stampa/torneo-<n>`. Gli sport con il torneo pronto sono in `TOR` (`assets/sport.js`).
- **Sport** `#/sport[/individuali|/squadra]`: 19 individuali in cinque famiglie (`GRUPPI` in `assets/sport.js`) e 8 di squadra, presi dalla
  programmazione di Discipline sportive 2026/27; **mai indicare la classe o l'annualità**. Vedi «Schede degli sport» qui sotto.
- Dati dello studente solo nel browser: `mem._tst` (test), `mem._esp` (esercitazioni), `mem._uda` (riflessioni, rubrica); sport: `mem._sp` (tappe),
  `mem._sq` (quiz), `mem._sg` (parole imparate), `mem._so` (osservazione), `mem._lav` (schemi della lavagna), `mem._tor` (tornei).
- Menu: in alto 1ª-5ª, Unità, Pratica, Sport, Sfida; in basso sul telefono Home, Classi, Pratica, Sport, Cerca (Sfida e Trofei restano in home).

## Schede degli sport (ampliate il 25 dicembre 2026)
- Un file per sport: `data/sport/<id>.js` (circa 19 KB, caricato quando serve). `data/sport/elenco.js` è l'indice leggero caricato subito
  (nome, colore, campo, etichette `tg` per i filtri, profilo `p`): se cambi nome, colore o etichette, aggiorna **tutti e due**.
- La scheda ha sei parti, `#/sport/<id>/<parte>`: **regole** (idea, numeri `num`, regole `reg`, novità `nov`, segnali `arb`, misure `mis`, `scu` a scuola, `sic`, parole `glo`),
  **tecnica** (gesti `gst`, fondamentali `fond`), **tattica** (ruoli `ruo`, idee `tat`, schemi `sch`), **allenati** (corpo `cor`: `p` profilo 1-5, `e` energia, `m` muscoli, `d` studio [testo, fonte, doi];
  riscaldamento `ris`, progressione `prog`, esercizi `ese`, percorso `per`, sei lezioni `mod`, infortuni `inf`), **storia** (`sto`, persone `gen`, primati `rec`, per tutti `ada`, materie `lega`, `temi`, `fonti`),
  **prova** (casi `casi`, quiz `qz` [domanda, 4 opzioni, indice giusta, spiegazione], parole, osservazione `oss`).
- Codice in `assets/sport.js` (`window.SPO`), stile in `assets/sport.css`. Disegni, tutti originali e in codice:
  `assets/gesti.js` (omino che si muove tra pose chiave: angoli 0 = destra, 90 = giù; istruzioni in testa al file), `assets/tattica.js` (schemi: pedine in metri sui campi di `campi.js`, passi `st`),
  `assets/segnali.js` (arbitro visto di fronte). Dopo un gesto nuovo guardarlo sempre fase per fase: piedi a terra, palla sopra la rete.
- `#/sport/confronta[/<a>/<b>]`, `#/sport/sfida` (dieci domande da dieci sport), **Lavagna tattica** `#/lavagna[/<campo>]` (`assets/lavagna.js`): pedine da trascinare, passi, immagine, link che contiene lo schema.
- `et` cambia i titoli «Regole essenziali» e «Che cosa fischi?» dove non c'è un arbitro (krav maga, rieducazione). Regole verificate a dicembre 2026
  (basket FIBA ottobre 2026, badminton 3×15 dal 4 gennaio 2027, pallavolo 2025-2028, judo 2025-2028 con chiarimenti 2026, pallamano luglio 2025, IFAB 2026/27); primati aggiornati a dicembre 2026
  (corse, salti, lanci, nuoto): `nov` e `rec` da ricontrollare ogni anno. Nei quiz vale il **testo ufficiale** internazionale e italiano, non le varianti americane (nella pallavolo il soffitto è palla fuori, regola 8.4.2). A scuola niente placcaggi, leve, strangolamenti, colpi ai compagni o salti mortali;
  la scheda di rieducazione serve a capire il percorso, non a curarsi da soli. Il profilo 1-5 è una **stima indicativa**, va sempre detto. Stampa `#/stampa/sport-<id>`;
  tutte insieme `#/stampa/sport-individuali` e `#/stampa/sport-squadra`. Dopo una modifica ai testi: `node strumenti/controlla-sport.js` (doppioni, date in ordine, quiz completi) e, con il server locale acceso, `python3 strumenti/pdf-sport.py` (rifà i due PDF in `docs/`).

## Aspetto (dicembre 2026, «La pista»)
- `assets/design.css` si carica dopo `style.css` e contiene il disegno attuale: modificare lì. Un colore pieno per classe,
  niente sfumature decorative, niente comparse allo scorrimento, etichette in minuscolo.
- Home: titolo, «Riprendi da dove eri», **le classi come cinque corsie di pista** (`classTiles()`, `.track/.lane`, barra = percorso svolto),
  il **film** (`filmHtml()`), i tre ingressi a Unità, Laboratorio pratico e Sport,
  poi profilo fisico e VO₂max, strumenti di memoria, accessibilità, domanda del giorno, metodo di studio. Non toglierne nessuno.
- Film della home «Come è cambiato lo sport» (81 secondi, chiesto dal prof.: **storia, evoluzione degli attrezzi, sport per atleti con disabilità**, i media solo come cenno), con **voce che racconta** (sintetica, testo in `strumenti/video/testo.py`) e sottotitoli `evoluzione-sport.vtt`;
  a schermo solo parole chiave, perché leggere e ascoltare le stesse frasi distrae: `assets/video/evoluzione-sport-1080.mp4` (computer) e `-720.mp4`
  (telefono), parte **solo al tocco** perché i browser bloccano l'audio automatico; tappe, testo e fonti in `FILM` dentro `assets/app.js`. Disegni e musica originali,
  niente immagini d'archivio o marchi. Sorgenti e istruzioni in `strumenti/video/`. `sw.js` non intercetta gli mp4 (serve agli iPhone).
- **Leggibilità** (controllata con axe a dicembre 2026): contrasto del testo almeno 4,5:1, titoli in ordine h1-h2-h3 (`.vh` = titolo solo per chi usa il lettore di schermo),
  `aria-label` che contiene le parole visibili, niente che esce dallo schermo nemmeno a 320 px. Ultimo blocco di `design.css`.
- Lezione: `#/argomento/<id>/lezione/s<n>` apre la slide n; «Indice», titolo della slide dopo, frecce della tastiera.
- `#/cerca` cerca anche dentro le slide (`slideIndex()`); tasto `/` da computer. In fondo a ogni argomento: precedente e successivo della classe.
- Laboratorio: salti rapidi in alto e schede richiudibili sul telefono. I suoni si accendono e spengono dal menu «Aa».

## Come lavorare
1. `gh repo clone mrandrea2/STUDIARESCIENZEMOTORIE` (o `git pull` se già clonato).
2. Prova locale: `python3 -m http.server 8766` e controllo con Playwright (telefono 390 px e computer 1280 px):
   nessun errore JS, niente che esce dallo schermo (nemmeno a 320 e 360 px). In una scheda sport aprire tutte e sei le parti: se manca un dato compare «Non riesco ad aprire».
3. Controllo veloce dei dati: `node -e 'global.window={};require("./data/topics.js")'`.
4. `node strumenti/versioni.mjs`, poi commit e push su `main`, con il trailer di attribuzione indicato dalla sessione.
