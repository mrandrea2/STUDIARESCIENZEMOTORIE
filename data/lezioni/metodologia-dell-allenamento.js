/* LEZIONE UNICA — Metodologia dell'allenamento (classe quinta)
   Dal manuale e dalle lezioni del prof. Andrea Bertelli «Metodologia dell'allenamento e sport del quinto anno»
   (Liceo Galilei, dicembre 2026). Gli esempi numerici sono costruzioni a scopo di studio. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["metodologia-dell-allenamento"] = {
  titolo: "Dal problema alla decisione",
  sottotitolo: "Metodologia dell'allenamento e sport del quinto anno",
  slides: [
    { t: "cover", kicker: "Scienze motorie · Classe quinta", title: "Dal problema alla decisione", sub: "Metodologia dell'allenamento e sport del quinto anno" },

    { t: "cards", kicker: "Un caso per cominciare", title: "Più salto non significa muro in tempo", cards: [
      { n: "1", h: "Il dato", p: "Settembre: Sara salta 32 cm. Novembre: 36 cm. La preparatrice è soddisfatta." },
      { n: "2", h: "Il campo", p: "Sulle alzate veloci l'attaccante trova ancora il varco tra le mani del muro." },
      { n: "3", h: "Tre ipotesi", p: "Legge tardi l'alzata? Frena troppo tardi? O il salto migliore richiede un piegamento che in gara non ha il tempo di fare?", dark: true }
    ], note: "Ogni ipotesi suggerisce un allenamento diverso: prima si definisce il problema, poi si sceglie l'esercizio." },

    { t: "cards", kicker: "Le parole del metodo", title: "Obiettivo, mezzo, metodo e dose", grid: 2, cards: [
      { h: "Obiettivo", p: "Il cambiamento desiderato: partire prima sulle palle corte, non «essere più veloci»." },
      { h: "Mezzo", p: "L'esercizio scelto: la corsa, un salto, una situazione di gioco." },
      { h: "Metodo", p: "Il modo di organizzarlo: continuo, intervallato, a ripetizioni." },
      { h: "Dose", p: "Quanto lavoro: durata, ripetizioni, intensità, recuperi.", dark: true }
    ], note: "Stesso mezzo, la corsa, due obiettivi diversi: con pause brevi si accumula lavoro, con pause ampie si protegge la qualità." },

    { t: "points", kicker: "Dalla seduta all'adattamento", title: "Il modello fitness-fatica", fig: { svg: "fitfat", cap: "Prestazione = base + effetto favorevole − fatica" }, items: [
      ["Risposta acuta:", "dopo tre rampe di scale salgono frequenza cardiaca e ventilazione."],
      ["Adattamento:", "dopo settimane quelle scale costano meno, in condizioni comparabili. Nel muscolo: più mitocondri, capillari, enzimi."],
      ["Due effetti:", "ogni carico produce un effetto favorevole che dura a lungo e una fatica che sale e scende più in fretta."],
      ["Attenzione:", "sono grandezze del modello. Nessun sensore le legge direttamente."]
    ] },

    { t: "points", kicker: "Energia", title: "Tre vie rigenerano l'ATP", bg: "blue", fig: { svg: "sistemi", cap: "Le vie lavorano sempre insieme, in proporzioni diverse" }, items: [
      ["Fosfageni:", "primo passo, stacco, lancio: la fosfocreatina (PCr) rigenera ATP in un attimo."],
      ["Glicolisi:", "sforzi intensi di decine di secondi; il lattato rigenera NAD⁺ ed è anche un combustibile, non un rifiuto."],
      ["Ossidativa:", "sforzi lunghi e recupero tra gli scatti: durante la pausa la PCr si ricostruisce grazie all'ossigeno."],
      ["La pausa cambia il compito:", "stessi metri, pausa diversa. Se i tempi peggiorano a ogni prova, non è più uno sprint di qualità."]
    ] },

    { t: "split", kicker: "Ossigeno e forza", title: "Due formule da saper usare", left: { h: "Principio di Fick", items: ["V̇O₂ = Q × (CaO₂ − CvO₂)", "Q = FC × gittata sistolica", "FC 150 × 100 mL = 15 L/min", "15 L × 140 mL O₂/L = 2100 mL/min: con 70 kg sono 30 mL/kg/min"] }, right: { h: "Momento e impulso", items: ["Momento = forza × braccio", "Lo stesso peso, con il braccio più lungo, chiede uno sforzo molto maggiore", "Impulso = area sotto la curva forza-tempo", "A parità di picco, una spinta più lunga dà più impulso"] }, note: "Squat jump e salto con contromovimento (CMJ) misurano cose diverse: nel CMJ entra in gioco il ciclo stiramento-accorciamento." },

    { t: "split", kicker: "Quantificare il carico", title: "Esterno e interno", left: { h: "Carico esterno", items: ["Il lavoro svolto", "Chilometri, ripetizioni, kg, salti", "Cambi di direzione"] }, right: { h: "Carico interno", items: ["La risposta dell'organismo", "Frequenza cardiaca, lattato", "Sforzo percepito (RPE)"] }, note: "A parità di percorso due compagni possono rispondere in modo molto diverso. Nessuno dei due indicatori è migliore in assoluto." },

    { t: "points", kicker: "Lo sforzo in un numero", title: "Session-RPE e rapporto acuto:cronico", items: [
      ["La formula:", "unità arbitrarie (UA) = RPE della seduta (0–10) × minuti. 60 minuti a RPE 5 = 300 UA."],
      ["Il voto:", "riguarda l'intera seduta, non il minuto peggiore. Si conservano sempre durata e voto originali."],
      ["Rapporto acuto:cronico:", "settimana da 1240 UA, media delle quattro precedenti 1000 UA → 1,24."],
      ["Il limite:", "il rapporto cambia con il metodo di calcolo e non prevede chi si farà male: non esiste una fascia di sicurezza universale."]
    ] },

    { t: "cards", kicker: "Forza", title: "Forza, potenza e ipertrofia sono obiettivi diversi", grid: 2, line: true, cards: [
      { h: "Forza elevata", p: "Carichi intorno o sopra l'80% di 1RM favoriscono soprattutto la forza massima." },
      { h: "Potenza", p: "Carichi moderati e fase concentrica rapida." },
      { h: "Ipertrofia", p: "Conta il volume settimanale; arrivare sempre al cedimento non dà vantaggi coerenti." },
      { h: "Leggere una scheda", p: "3 × 6, recupero 2': tre serie da sei. Con 1RM di 80 kg, 60 kg sono il 75%. RIR = ripetizioni ancora possibili, una stima.", dark: true }
    ], note: "Fonte: documento ACSM 2026 su adulti sani. Indica tendenze medie, non soglie sotto cui l'esercizio è inutile." },

    { t: "points", kicker: "Resistenza", title: "A parità di VO₂max vince chi spende meno", fig: { svg: "resistenza", cap: "VO₂max, frazione sostenibile ed economia" }, items: [
      ["Tre fattori:", "massimo consumo di ossigeno, frazione che riesci a sostenere, economia di corsa."],
      ["Esempio:", "a 12 km/h due atleti con VO₂max 60 consumano 40 e 45 mL/kg/min: usano il 67% e il 75%. Il primo è più economico."],
      ["Potenza critica:", "P(t) = CP + W′ / t. CP separa due domini di intensità, ma non è sostenibile per sempre."],
      ["Senza laboratorio:", "il test della conversazione: se parli comodamente sei, in genere, sotto la prima soglia."]
    ] },

    { t: "list", kicker: "Metodi per la resistenza", title: "Sei modi di organizzare la corsa", items: [
      ["Continuo uniforme", "12 minuti a ritmo conversazionale: conta la regolarità."],
      ["Continuo progressivo", "Tre tratti di 4 minuti, dal facile al sostenuto."],
      ["Fartlek", "Il passo cambia con il terreno e le sensazioni."],
      ["Intervallato estensivo", "6 × 1 minuto sostenuto e 1 facile, tempi simili."],
      ["Intervallato intenso", "4 × 2 minuti impegnativi con 2 minuti facili."],
      ["Ripetizioni", "Pochi tratti con pausa ampia per ritrovare ritmo e tecnica."]
    ], note: "Piramidale o polarizzata? Entrambe sono prevalentemente facili; il polarizzato ha mostrato un piccolo vantaggio sul VO₂peak ma non sul tempo di gara. Nessun metodo vince sempre." },

    { t: "points", kicker: "Velocità e riscaldamento", title: "Prima di saltare conta il riscaldamento specifico", bg: "blue", items: [
      ["Le componenti:", "reazione, accelerazione, velocità massima, velocità ripetuta. Per cambiare direzione bisogna prima frenare."],
      ["Serie di sprint:", "media 3,52 s, migliore 3,40 s; il quinto è l'8,8% più lento. Il calo è un'informazione."],
      ["Stretching statico:", "oltre 60 s per muscolo può ridurre subito la prestazione, soprattutto senza riattivazione dinamica."],
      ["Prevenzione:", "programmi di riscaldamento strutturati e continuativi riducono gli infortuni nei giovani (rapporto tra tassi 0,64)."]
    ] },

    { t: "points", kicker: "Apprendere e motivare", title: "Una prestazione assistita non dimostra che si è appreso", items: [
      ["Il caso:", "con le correzioni entrano 9 servizi su 10; tre giorni dopo, senza aiuti, 4. Serve la ritenzione."],
      ["Globale-analitico-globale:", "dal gioco si isola la difficoltà, la si tratta brevemente e si torna al gioco per verificare."],
      ["Il feedback utile:", "dà un'informazione su cui si può agire: risultato (dov'è finita la palla) o prestazione (un elemento del gesto)."],
      ["Obiettivi di processo:", "«scegliere il bersaglio prima della routine» dipende da te; «vincere il torneo» anche dagli avversari."],
      ["Fair play:", "è un comportamento che si osserva e si allena, anche cambiando ruolo: giocatore, arbitro, osservatore."]
    ] },

    { t: "steps", kicker: "Programmare", title: "Dalla stagione al singolo blocco", steps: [
      { h: "Macrociclo", p: "Una parte importante della stagione: da settembre al torneo di maggio." },
      { h: "Mesociclo", p: "Più settimane con una priorità comune, per esempio la ricezione." },
      { h: "Microciclo", p: "La settimana: sedute, recupero e partita del sabato." },
      { h: "Seduta e blocchi", p: "L'unità di allenamento ha una priorità che decide l'ordine; ogni blocco di dieci minuti ha uno scopo verificabile." }
    ], lastDark: true, note: "Tapering: circa due settimane prima della gara si riduce il volume del 41–60%, mantenendo intensità e frequenza." },

    { t: "points", kicker: "Valutare", title: "Una buona misura è valida, affidabile e sensibile", fig: { svg: "salto", cap: "L'altezza si può ricavare dal tempo di volo" }, items: [
      ["Validità:", "il risultato serve davvero a quello scopo? Il salto da fermo non misura la lettura dell'alzata."],
      ["Affidabilità:", "a parità di condizioni la misura si ripete. Prima serve la familiarizzazione."],
      ["Errore di misura:", "MDC₉₅ = 1,96 × √2 × SEM. Quattro centimetri sono tanti solo se superano l'errore."],
      ["Tempo di volo:", "h = g × t² / 8. Con t = 0,50 s, h ≈ 30,7 cm. Se atterri raccolto, la formula sovrastima."]
    ] },

    { t: "cards", kicker: "Salute", title: "Crescere, recuperare, mangiare", grid: 2, cards: [
      { h: "Età diverse", p: "Età cronologica, maturazione biologica ed esperienza sono tre cose distinte. La forza ben guidata non blocca la crescita." },
      { h: "Sonno", p: "Tra 13 e 18 anni servono di norma 8–10 ore. Rientro alle 22:15 e sveglia alle 6:15 lasciano circa sette ore." },
      { h: "Urto alla testa", p: "Con sintomi si esce subito dal campo, si chiede una valutazione sanitaria e non si rientra nella stessa giornata." },
      { h: "Energia", p: "Troppa poca energia (REDs) compromette salute e prestazione. Non si giudica la salute dall'aspetto fisico.", dark: true }
    ] },

    { t: "cards", kicker: "Dalla teoria agli sport", title: "Ogni sport pone un problema diverso", grid: 3, cards: [
      { h: "1500 m", p: "Due ritmi diversi possono dare lo stesso tempo: 5 m/s, cioè 3'20\" al km." },
      { h: "Nuoto", p: "Velocità = frequenza dei cicli × metri per ciclo." },
      { h: "Tennis", p: "Scambi di circa 8 s fatti di frenate, ripartenze e decisioni." },
      { h: "Pallavolo", p: "Il numero di salti non dice quali salti: conta il ruolo." },
      { h: "Giochi di invasione", p: "Cambiare le dimensioni del campo cambia il problema." },
      { h: "Sport adattati", p: "Modello STEP: spazio, compito, attrezzatura, persone.", dark: true }
    ] },

    { t: "cards", kicker: "Torniamo a Sara", title: "Definire il «muro in tempo»", cards: [
      { n: "1", h: "Definizione operativa", p: "Al contatto dell'attaccante le mani sono già sopra la rete e il varco assegnato è chiuso." },
      { n: "2", h: "Il protocollo", p: "Due giornate, 20 azioni valide per condizione, alzate e attaccanti il più possibile confrontabili." },
      { n: "3", h: "La decisione", p: "Il salto è cresciuto, il muro con direzione annunciata è migliorato, la scelta su alzata libera è ferma: martedì si allena la lettura.", dark: true }
    ] },

    { t: "end", kicker: "In sintesi", title: "Sei idee da portare via", items: [
      "Definisci il problema prima di scegliere l'esercizio.",
      "Distingui carico esterno, carico interno e prestazione.",
      "Misura in condizioni stabili e confronta il risultato con l'errore di misura.",
      "Una media di studio non descrive ogni atleta.",
      "Adatta l'attività alla persona, mai il contrario.",
      "Fissa prima i criteri per cambiare programma."
    ] },

    { t: "fonti", kicker: "Fonti", title: "Per approfondire", items: [
      "A. Bertelli, Metodologia dell'allenamento e sport del quinto anno, manuale per la classe quinta, Liceo Galilei, 2026 (scaricabile da questa pagina, con tutti i riferimenti numerati).",
      "American College of Sports Medicine, documento di posizione sull'allenamento contro resistenza, 2026.",
      "D. Bosquet e colleghi, meta-analisi sul tapering; M. Buchheit e P. Laursen sull'allenamento intervallato.",
      "I numeri indicati come esempi sono costruzioni a scopo di studio, non protocolli."
    ] }
  ]
};
