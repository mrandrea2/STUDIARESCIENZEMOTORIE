# Studiare Scienze Motorie e Sportive

Sito didattico del **prof. Andrea Bertelli**, Liceo Statale «Galileo Galilei» di Verona, Liceo Scientifico a indirizzo sportivo.

È un sito statico: HTML, CSS e JavaScript, senza installazioni e senza compilazione. Funziona su Vercel, su GitHub Pages o aprendo `index.html` nel browser.

## Cosa c'è dentro

```
index.html          la pagina del sito
assets/style.css    la grafica (colori, caratteri, impaginazione)
assets/app.js       il funzionamento (pagine, giochi, livelli, suoni)
assets/logo-galilei.jpg  logo del Liceo Galilei
data/topics.js      ARGOMENTI E MATERIALI  ← è il file che modificherai più spesso
data/giochi-1.js    giochi: metodo di studio e classe prima
data/giochi-2.js    giochi: classe seconda e terza
data/giochi-3.js    giochi: classe quarta e quinta
data/giochi-extra.js  domande in più e i giochi «Metti in ordine» e «Dividi in gruppi»
data/schemi.js      SCHEMI RIASSUNTIVI di ogni argomento (flussi, cicli, confronti, barre)
data/lezioni/       LEZIONI UNICHE (slide integrate), un file per argomento
data/approfondimenti.js  APPROFONDIMENTI: i laboratori esterni del prof. mostrati come riquadri cliccabili
data/laboratori.js  LABORATORIO di ogni argomento: esperienze, strumenti, modelli 3D, link
assets/lab.js       il funzionamento degli strumenti interattivi del laboratorio
assets/illustrazioni.js  i disegni delle slide (SVG con etichette in italiano)
data/uda.js         UNITÀ DI APPRENDIMENTO: due per classe, una per quadrimestre
data/pratica.js     LABORATORIO PRATICO: test, esercitazioni con raccolta dati, circuiti pronti
data/esercizi.js    gli esercizi con la figura, l'errore da evitare e le varianti
data/sport/elenco.js     indice degli SPORT; data/sport/<id>.js  una scheda completa per sport, caricata quando serve
assets/pratica.js   il funzionamento di queste tre sezioni (e il timer)
assets/torneo.js    TORNEI: calendario, classifica, finali e segnapunti a tutto schermo
assets/campi.js     i campi di gioco in scala · assets/figure.js le figure degli esercizi
assets/sezioni.css  la grafica di queste tre sezioni
```

## Pubblicare: GitHub + Vercel

1. **GitHub.** Crea un nuovo repository (es. `studiare-scienze-motorie`), pubblico o privato. Clicca **Add file → Upload files** e trascina **il contenuto** della cartella: `index.html` e le cartelle `assets` e `data`, non la cartella esterna. Poi clicca **Commit changes**.
2. **Vercel.** Accedi con l'account GitHub, clicca **Add New → Project**, scegli il repository e clicca **Deploy**. Non serve cambiare nessuna impostazione: il preset è «Other» e non c'è un comando di build.
3. Dopo circa 30 secondi avrai un indirizzo tipo `studiare-scienze-motorie.vercel.app`. Puoi cambiarlo in **Settings → Domains**, oppure collegarlo a bit.ly/STUDIARESCIENZEMOTORIE aggiornando la destinazione del link breve.

Da quel momento ogni modifica salvata su GitHub aggiorna il sito da sola.

Se modifichi un file a mano, chi ha già aperto il sito vede la novità alla **seconda apertura** della pagina: il telefono mostra subito la copia salvata e intanto scarica quella nuova. Per farla arrivare subito a tutti esegui `node strumenti/versioni.mjs` prima di salvare (lo fa Claude a ogni pubblicazione).

In alternativa, **GitHub Pages**: Settings → Pages → Branch `main` → Save.

## Aggiungere o cambiare un materiale

Apri `data/topics.js` su GitHub, clicca la matita e aggiungi una riga nell'elenco `materiali` dell'argomento:

```js
{ tipo: "pdf",   id: "ID_DEL_FILE_DRIVE", titolo: "Titolo che vedono gli studenti", nota: "Lezione del prof. Bertelli" },
{ tipo: "yt",    id: "CODICE_YOUTUBE",    titolo: "Video di ripasso" },
{ tipo: "slides",id: "ID_PRESENTAZIONE",  titolo: "Le mie slide" },
```

- **ID Drive**: è la parte del link tra `/d/` e `/view`.
  `drive.google.com/file/d/`**`1AbCdEf123`**`/view` → `id: "1AbCdEf123"`
- **Codice YouTube**: la parte dopo `v=`.
  `youtube.com/watch?v=`**`ub747pprmJ8`** → `id: "ub747pprmJ8"`
- Tipi: `pdf` (anche PPTX e DOCX su Drive), `video`, `audio`, `slides`, `yt`, `form`, `la` (LearningApps), `link`.

## Approfondimenti (riquadri cliccabili)

In `data/approfondimenti.js` ci sono i laboratori esterni del prof. («Metabolismo 3D», «Cellule in equilibrio»). Ogni blocco ha titolo, testo, indirizzo, l'elenco `classi` (le pagine di classe in cui compare: Metabolismo 3D in seconda e terza, Cellule in equilibrio in quarta e quinta) e l'elenco `temi` degli argomenti in cui deve comparire. Il sito li mostra come grandi riquadri colorati (mai come link scritti) nelle pagine di classe e nelle schede Lezione e Laboratorio. Per aggiungerne uno, copia un blocco e cambia i testi.

## Unità di apprendimento, Laboratorio pratico, Sport

- **Unità di apprendimento** (`#/uda`): dieci unità, due per classe, che insieme coprono tutti gli argomenti dell'anno. Ognuna ha domanda guida, aggancio, argomenti in ordine, piano settimana per settimana (aula, palestra, casa, controllo), una lezione tipo con i tempi, pratica, compito di realtà con ruoli, rubrica con autovalutazione, collegamenti e riflessione. In fondo alla pagina, otto modi di organizzare una lezione. Si stampano. I testi sono in `data/uda.js`.
- **Laboratorio pratico** (`#/pratica`): 26 test con protocollo, calcolo e registro dei risultati; 37 esercizi disegnati; circuiti pronti o creati dallo studente, con timer a tutto schermo e segnali sonori; 10 esercitazioni con ipotesi, tabella dei dati, grafico e conclusione, anche da stampare. Testi in `data/pratica.js` ed `data/esercizi.js`.
- **Film della home** «Come è cambiato lo sport» (80 secondi, con voce narrante sintetica, sottotitoli, disegni e musica originali: storia, attrezzi, Paralimpiadi, media): file in `assets/video/`, nove tappe cliccabili, testo e fonti sotto; si scarica solo al tocco. Per rifarlo: `strumenti/video/LEGGIMI.md`.
- **Sport** (`#/sport`): 27 schede (19 individuali in cinque famiglie, 8 di squadra), senza indicare la classe. Ogni scheda ha sei parti: **Regole** (numeri, novità del regolamento, segnali dell'arbitro disegnati, misure, parole), **Tecnica** (gesti in movimento, da rallentare e fermare fase per fase, con i muscoli al lavoro), **Tattica** (ruoli, schemi animati passo per passo), **Allenati** (profilo dello sport, uno studio scientifico, riscaldamento, progressione, 8 esercizi, percorso con timer, sei lezioni, infortuni e prevenzione), **Storia** (date, persone, primati, sport per tutti, collegamenti), **Prova** (casi da arbitro, quiz, parole da ricordare, osservazione di un compagno). Filtri per caratteristiche, confronto tra due sport, sfida con dieci domande, scheda da stampare.
- **Torneo e segnapunti** (`#/pratica/torneo`): scrivi le squadre (da 3 a 16), scegli la formula (tutti contro tutti, gironi e finali, eliminazione diretta), i campi e l'orario. Il sito crea il calendario con gli arbitri scelti tra le squadre che riposano, calcola la classifica, riempie le finali e stampa il foglio da appendere. Il segnapunti a tutto schermo ha cronometro, +1, +2 e +3. I tornei restano sul dispositivo; il link copiato contiene i risultati di quel momento.
- **Lavagna tattica** (`#/lavagna`): undici campi in scala, pedine da trascinare (anche da tastiera), passi salvati e rivisti in movimento, immagine PNG, link che contiene lo schema.

## Strumenti per studiare

- **Ripasso mirato** (`#/ripasso`): le domande sbagliate nei quiz, nel vero o falso, nella sfida e nelle simulazioni tornano dopo 1, 3 e 7 giorni. Dopo tre risposte giuste distanziate la domanda esce dall'elenco.
- **Simulazione di verifica** (nella scheda Gioca di ogni argomento): 10 domande a scelta multipla e 5 vero o falso, senza aiuti; alla fine la correzione completa e un voto indicativo in decimi (sufficienza al 60%).
- **Verso la verifica** (`#/piano`): lo studente sceglie argomento e data e riceve un piano giorno per giorno (lezione, schemi, flashcard, quiz, domande aperte, simulazione, ripasso finale). I passi si spuntano da soli.

- **Glossario** (`#/glossario`): tutte le parole chiave della materia in ordine alfabetico, con ricerca e filtro per classe. Si crea da solo dalle flashcard: per aggiungere una parola basta aggiungere una flashcard all'argomento. Con «Mettiti alla prova» le definizioni si nascondono e lo studente prova a dirle prima di scoprirle.
- **Interrogazione** (`#/interrogazione`): tre domande aperte da esporre a voce, con cronometro (due minuti consigliati) e scaletta «definisci, spiega, fai un esempio, collega». Poi la risposta modello e i punti chiave da spuntare. Usa le domande di `data/domande.js`.

Tutto resta salvato solo sul dispositivo dello studente.

## Aggiungere domande ai giochi

Nei file `data/giochi-*.js`, ogni argomento ha cinque elenchi:

```js
quiz:     ["Domanda?", ["Risposta A", "Risposta B", "Risposta C", "Risposta D"], 1, "Spiegazione"],
//                                                                            ↑ numero della risposta giusta: 0 = prima, 1 = seconda…
vf:       ["Affermazione.", true, "Spiegazione"],
flash:    ["Fronte della carta", "Retro della carta"],
abbina:   ["Termine", "Definizione"],
completa: "Frase con la {parola} da trovare tra graffe."
```

Attenzione alle virgole tra una riga e l'altra e alle virgolette: se il sito diventa bianco dopo una modifica, di solito manca una virgola.

## Schemi riassuntivi

Ogni argomento ha la scheda **Schemi**. Li trovi in `data/schemi.js`: ogni schema ha un `tipo` (hub, flow, cycle, compare, bars) e un elenco di voci. In cima al file c'è la spiegazione di ogni tipo.

## Lezioni (slide integrate)

Gli argomenti con un file in `data/lezioni/` mostrano la scheda **Lezione** con le slide sfogliabili (frecce, swipe, indice, schermo intero; la slide raggiunta viene ricordata). Ci sono le lezioni di tutti i 22 argomenti, dalla prima alla quinta. Il pulsante «Leggi tutto» mostra tutte le slide una sotto l'altra, come un testo da studiare. Sotto le slide ci sono i video (YouTube e Drive) e le dispense del prof.

Per aggiungere una lezione: copia un file di `data/lezioni/`, cambia il nome dell'argomento tra parentesi quadre e aggiungi la riga `<script src="data/lezioni/NOME.js"></script>` in `index.html`. Tipi di slide: cover, cards, steps, list, split, key, stack, stats, formula, table, points, end, fonti.

Per mettere un'immagine accanto al testo aggiungi a una slide `fig: { svg: "cuore", cap: "Didascalia" }` (i nomi dei disegni sono in `assets/illustrazioni.js`) oppure `fig: { src: "indirizzo dell'immagine", svg: "disegno di riserva", cap: "...", credit: "autore e licenza" }`.

## Laboratorio

Ogni argomento ha la scheda **Laboratorio** (`data/laboratori.js`). Si possono aggiungere quattro tipi di voci:

```js
{ t: "esperienza", titolo: "…", dove: "in palestra", tempo: "20 minuti", obiettivo: "…", materiale: ["…"], passi: ["…"], osserva: ["…"] },
{ t: "tool", tool: "battito" },        // strumenti: battito, karvonen, cooper, imc, watson, reazione, respiro, attivita, met, rpe, sonno, idratazione, profondita, quota, supercomp, arousal, smart
// «cooper» = «Mettiti alla prova: stima il tuo VO₂max» (test di Cooper oppure beep test/navetta 20 m: metri totali ed età)
{ t: "3d", uid: "codice-sketchfab", titolo: "…", autore: "…" },   // il codice è l'ultima parte dell'indirizzo del modello su Sketchfab
{ t: "link", url: "https://…", titolo: "…", testo: "…" }
```

I modelli 3D arrivano da Sketchfab e si caricano solo quando lo studente preme «Apri il modello 3D».

## Percorso guidato
Ogni argomento ha cinque passi con spunta e tempo stimato: video → lezione → schema → quiz → domanda aperta.
Le spunte si mettono da sole (aprendo il video, arrivando all'ultima slide, aprendo gli schemi,
finendo il quiz, confrontando una risposta aperta) e si possono anche togliere o mettere a mano.
Le domande aperte, con risposta modello e punti chiave, sono in `data/domande.js`.
I consigli «Come studiarlo» di ogni argomento sono in `data/consigli.js`.

## Nuovi argomenti, profilo fitness e orale
- `data/nuovi-argomenti.js`: giochi, schemi e laboratorio di «Le capacità coordinative» (terze), «L'apprendimento motorio» (quarte, lezione in `data/lezioni/l-apprendimento-motorio.js`) e «Il primo soccorso» (seconde).
- Laboratorio: test della cicogna, metronomo per la RCP, simulazione della chiamata al 112.
- `data/orale.js`: la pagina «Verso l'orale» per le quinte (`#/orale`), con sei percorsi pluridisciplinari e la guida alla relazione FSL (Formazione scuola-lavoro).

## Laboratorio fitness (`#/fitness`)
Pagina con banner animato in home e nel laboratorio di Test motori e Capacità condizionali. Lo studente inserisce i risultati
di Cooper, 1000 m, addominali 30″, salto in lungo da fermo, navetta 10 × 5 m e sprint 30 m: vede la fascia di ogni prova,
il profilo delle capacità, un livello fisico stimato, il VO₂max stimato dal Cooper e un consiglio su che cosa allenare.
Tabelle e protocolli sono in `data/fitness.js` (fasce di N. Lovecchio, Physical fitness, Marietti Scuola). I profili restano nel browser.

## Privacy e cookie (`#/privacy`)
Il sito non usa cookie né strumenti di statistica e non fa richieste automatiche a server esterni: i caratteri sono in `assets/fonts`,
le anteprime dei video non vengono caricate e YouTube, Drive, LearningApps e Sketchfab partono solo quando lo studente li apre.
Se aggiungi script esterni (statistiche, Vercel Analytics, caratteri da Google Fonts, immagini da altri siti), aggiorna la pagina privacy.

## Accessibilità e studio ovunque
- Banner **Accessibilità** in home (interruttori immediati) e barra «Per leggere meglio» in ogni lezione.
- Pulsante con l'omino e **Aa** in alto: testo più grande e modalità ad alta leggibilità (carattere Atkinson Hyperlegible, più spazio, niente corsivo).
- **Ascolta** nella barra delle slide: legge la lezione ad alta voce con la voce italiana del dispositivo.
- **Stampa la sintesi** (`#/stampa/<argomento>`): versione da stampare o salvare in PDF di ogni lezione, con domande di ripasso.
- **App installabile e offline**: `manifest.webmanifest` + `sw.js`. Il service worker salva tutti i file richiamati da `index.html`;
  video, PDF di Drive e modelli 3D restano solo online. Se cambi molti file, aumenta `VERSIONE` in `sw.js`.

## Metodo di studio

La pagina del metodo di studio e la home presentano i due percorsi «Cervello in gioco» e «Sblocca il tuo potenziale» (riquadri senza link). Per cambiarli modifica `evidenza` nell'argomento «metodo-di-studio» in `data/topics.js`. In quinta la pagina della classe mostra i sei percorsi per l'esame, che rimandano a `#/orale/<n>`.

## Importante: condivisione dei file Drive

Gli studenti vedono un file nel visualizzatore solo se su Drive è condiviso come **«Chiunque abbia il link: Visualizzatore»**. Se invece è condiviso solo con galileivr.org, lo vedono solo dopo l'accesso con l'account della scuola.

Questi file sono nel Drive personale (Gmail) e non nella cartella del sito: controlla che siano condivisi.

- Il respiro e lo sport (apparato respiratorio)
- Oltre i limiti, Sport e disabilità, Lo spirito paralimpico, podcast Paralimpiadi
- Le slide del libro sulle capacità condizionali (forza, resistenza, velocità, flessibilità) sono nella cartella CAPACITÀ MOTORIE del sito

## Progressi degli studenti

Ogni gioco assegna fino a 3 stelle: 1 dal 40%, 2 dal 70%, 3 dal 90%. Con le stelle si sale di livello, da «Principiante» a «Leggenda». Nella pagina Trofei si vedono il livello, i record della Sfida lampo e i giorni di fila. La domanda del giorno cambia ogni giorno in automatico.

Tutto resta salvato **solo sul dispositivo dello studente**, nel browser. Il sito non raccoglie dati e non richiede l'accesso.

---
© Prof. Andrea Bertelli · Liceo Statale «Galileo Galilei» · Verona


## Argomenti dai manuali del prof. (dicembre 2026)
- Integrati in «Teoria dell'allenamento» e «L'apparato digerente»: slide aggiunte alle lezioni, giochi, schemi e laboratorio aggiunti da `data/manuali-argomenti.js`, manuali scaricabili in `docs/`.
- Nuovi strumenti del Laboratorio (`assets/lab.js`): `srpe` (session-RPE e rapporto acuto:cronico), `volo` (altezza dal tempo di volo e MDC), `borraccia` (grammi e g/h di carboidrati), `sudore` (bilancio del sudore).
- Un materiale `tipo: "pdf"` con `url` apre un PDF del sito invece di uno su Drive.

## Aggiornamento «La pista» (dicembre 2026)

- Nuovo disegno in `assets/design.css` (caricato dopo `style.css`): le classi sono cinque corsie di atletica.
- «Riprendi da dove eri» riapre la lezione alla slide lasciata; ogni slide ha un indirizzo (`#/argomento/<id>/lezione/s7`).
- La ricerca trova le parole anche dentro le lezioni e porta alla slide giusta.
- Argomento precedente e successivo in fondo a ogni pagina, schede con passi fatti e minuti che restano.

## Mini manuali di studio (dicembre 2026)

- 26 manuali brevi (uno per argomento, più «Metodo di studio») in `data/manuali/`: spiegazione, esempi svolti, applicazioni nello sport, domanda di controllo in ogni capitolo, errori comuni, esempio di esposizione.
- Nuova scheda «Manuale» in ogni argomento, scaffale `#/manuali` e cinque PDF per classe in `docs/`.
- «Lo so spiegare?»: gli obiettivi di ogni lezione sono diventati un'autovalutazione.
- Riscritte le opzioni di 221 domande dei quiz; aggiornati i dati OMS, il primo soccorso (ERC 2025) e l'antidoping (Lista 2027).
- `strumenti/indice-manuali.mjs` controlla i testi, `strumenti/pdf-manuali.py` rigenera i PDF.

## Manuali e schede da stampare
In `docs/` ci sono i mini manuali di ogni classe e le schede degli sport (`sport-individuali.pdf`, `sport-squadra.pdf`). Dopo una modifica ai testi si rifanno con `python3 strumenti/pdf-manuali.py` e `python3 strumenti/pdf-sport.py`, con il sito acceso in locale (`python3 -m http.server 8766`).
