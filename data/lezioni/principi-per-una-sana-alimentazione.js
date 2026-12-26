/* Principi per una sana alimentazione. Fonti: materiali del prof. Bertelli e opere citate nell'ultima slide. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["principi-per-una-sana-alimentazione"] = {
  v: 2,
  titolo: "Principi per una sana alimentazione",
  sottotitolo: "Mangi circa mille volte all'anno. Contano le abitudini, non il singolo piatto",
  slides: [
    { t: "cover", fig: "pa-cover", alt: "Un piatto diviso in metà verdura, un quarto cereali e un quarto proteine, con forchetta e coltello" },

    { t: "apri", h: "Esistono cibi buoni e cibi cattivi?", p: ["Sui social ogni settimana un alimento diventa miracoloso e un altro diventa veleno.", "Prova tu: metti in ordine, dal migliore al peggiore, **patatine fritte, mela, pasta, cioccolato, lenticchie**. Poi chiediti: migliore per chi, quando, quanto?"],
      sp: "Conserva la tua classifica. Alla fine della lezione ti accorgerai che la domanda era posta male, e saprai come farla meglio. Useremo dati di studi veri, le etichette dei prodotti e quello che si sa degli adolescenti italiani. Una regola per oggi: non si commenta mai quello che mangia un compagno, né il suo corpo. Si parla di cibi e di prove." },

    { t: "prova", min: 5, h: "Disegna il pranzo di ieri", l: ["Traccia un cerchio grande: è il tuo piatto di ieri a pranzo.", "Dividilo in spicchi in base allo spazio occupato da **verdura e frutta**, **cereali**, **proteine**.", "Usa tre colori. Accanto scrivi che cosa hai bevuto.", "Tienilo per te: servirà tra poco."],
      os: ["Quasi sempre uno spicchio occupa più di metà del piatto.", "Spesso manca del tutto il verde.", "Non è un voto: è una fotografia di un solo pasto."],
      sp: "Il disegno funziona meglio del conto delle calorie, perché mostra in un colpo d'occhio le proporzioni. Più avanti lo confronterai con il modello del piatto. Se ieri era una giornata strana, di festa o di corsa, disegnane una normale. E ricorda che quello che conta è la settimana intera, non un pranzo." },

    { h: "Tre lavori, tante squadre", fig: "pa-funzioni", g: 1,
      l: [["Energetica:", "dà energia per muoversi, pensare, scaldarsi."], ["Plastica:", "costruisce e ripara i tessuti."], ["Regolatrice:", "fa funzionare le reazioni."]],
      sp: "Un **alimento** è quello che mangi, un **nutriente** è una delle sostanze che contiene. La pasta è un alimento, l'amido un nutriente. Quasi nessun alimento ha un solo nutriente e nessuno li contiene tutti. Per questo la regola più importante della nutrizione è anche la più semplice, ed è vecchia come il mondo: **variare**." },

    { t: "graf", h: "L'energia non pesa uguale", fig: "pa-grammo", g: 1,
      l: [["Grassi:", "più del doppio dell'energia a parità di peso."], ["Non sono cattivi:", "sono **concentrati**."], ["Servono", "per membrane, ormoni, vitamine A, D, E, K."]],
      sp: "Per il corpo è un vantaggio: con pochi chili di grasso si trasporta un'enorme riserva, come avete visto in seconda con i metabolismi. A tavola significa che un cucchiaio d'olio conta più di quanto sembri, e anche che eliminarlo sarebbe un errore: senza grassi alcune vitamine non vengono assorbite, e l'insalata scondita vale meno di quella con l'olio." },

    { h: "Leggere un'etichetta in trenta secondi", fig: "pa-etichetta", g: 1,
      l: [["Prima domanda:", "per quale quantità?"], ["Seconda:", "quanti zuccheri, saturi e sale?"], ["Terza:", "quanta fibra?"], ["Ingredienti:", "sono in ordine di quantità."]],
      sp: "I numeri sono quasi sempre per 100 grammi, che raramente corrispondono a quello che mangi. Leggi poi l'elenco degli ingredienti: se lo zucchero, magari chiamato sciroppo o destrosio, è tra i primi tre, ce n'è parecchio. La scritta grande sul davanti, «con cereali integrali», è pubblicità; la tabella piccola sul retro è regolata dalla legge. Fidati del retro." },

    { t: "conto", h: "Da dove viene l'energia dei biscotti", f: "kcal = carboidrati × 4 + grassi × 9 + proteine × 4", r: [["Carboidrati, 70 g", "70 × 4 = 280"], ["Grassi, 18 g", "18 × 9 = 162"], ["Proteine, 7 g", "7 × 4 = 28"], ["Totale per 100 g", "470 kcal"]], e: "I grassi pesano 18 grammi su 100, ma danno **un terzo** dell'energia.",
      sp: "Il conto serve a capire come è fatto un alimento, non a contare tutto quello che mangi: nessuno ne ha bisogno, e farlo ogni giorno può diventare una fissazione. È utile invece per smascherare le etichette: un prodotto «light» con meno grassi può avere più zucchero, e il totale cambia pochissimo. Rifai il calcolo con lo yogurt alla frutta che hai in frigo." },

    { t: "graf", h: "Le proporzioni sono intervalli, non numeri esatti", fig: "pa-larn", g: 1, cap: "Quanta energia della giornata viene da ogni nutriente", src: "SINU, LARN, V revisione, 2024",
      l: [["Carboidrati:", "circa metà, soprattutto complessi."], ["Grassi:", "tra un quinto e un terzo."], ["Proteine:", "il resto."]],
      sp: "Per anni si è insegnata una terna fissa: 55, 30 e 15 per cento. Resta un buon riferimento e cade dentro gli intervalli, ma oggi si preferiscono i **margini**, perché persone diverse stanno bene con diete diverse. Vale sulla settimana, non sul singolo pasto. Nessuno dei tre va eliminato: chi taglia tutti i carboidrati toglie al cervello e ai muscoli il loro carburante preferito." },

    { t: "graf", h: "Stesso zucchero, arrivo diverso", fig: "pa-glicemia", g: 1, cap: "Schema dell'andamento della glicemia",
      l: [["Zuccheri semplici da soli:", "salita rapida e poi discesa."], ["Con fibra, proteine e grassi:", "l'energia arriva piano."], ["Prima di verifiche e allenamenti", "conviene la curva verde."]],
      sp: "La risposta cambia da persona a persona e il corpo sano riporta sempre la glicemia al suo posto, grazie all'insulina. Non bisogna averne paura. Ma la curva rossa spiega perché dopo una colazione di soli dolci alle dieci si ha di nuovo fame. L'accostamento conta più del singolo alimento: un frutto con qualche noce si comporta diversamente da un succo." },

    { t: "graf", h: "Sette zollette in una lattina", fig: "pa-zucchero", g: 1, cap: "Per una giornata da circa 2000 kcal", src: "Organizzazione Mondiale della Sanità, 2015",
      l: [["Il limite", "riguarda gli zuccheri **liberi**: aggiunti, più miele e succhi."], ["Non riguarda", "quelli della frutta intera e del latte."]],
      sp: "Perché la frutta è diversa dal succo? Nella frutta intera lo zucchero è chiuso nelle cellule insieme a fibra e acqua: si mangia piano e sazia. Per un bicchiere di succo ne servono tre o quattro, e si beve in dieci secondi. Una lattina ogni tanto non fa danni; una a ogni pasto porta da sola oltre il limite, oltre ai problemi per i denti." },

    { t: "quiz", h: "Sull'etichetta c'è scritto «senza zuccheri aggiunti». Che cosa significa?",
      o: ["Che il prodotto non contiene nessun tipo di zucchero", "Che non ne è stato aggiunto, ma può esserci quello naturale", "Che lo zucchero è stato sostituito con un dolcificante", "Che gli zuccheri sono meno di cinque grammi per etto"], ok: 1,
      pq: "Un succo di mela «senza zuccheri aggiunti» può contenere 10 grammi di zucchero ogni 100 mL, tutti della mela. La risposta sta nella riga **«di cui zuccheri»**.",
      sp: "La pubblicità dice raramente bugie: sceglie quali verità mettere in grande. «Ricco di fibre», «fonte di vitamine», «naturale» possono convivere con molto zucchero e molto sale. Nessuna di queste scritte rende un prodotto buono o cattivo. L'abitudine utile è una sola: girare la confezione." },

    { t: "tab", h: "I grassi non sono tutti uguali", th: ["Tipo", "Dove si trova", "Consiglio"], r: [["Insaturi", "olio d'oliva, frutta secca, pesce azzurro", "la scelta di ogni giorno"], ["Omega 3", "sardine, sgombro, noci, semi di lino", "pesce due volte a settimana"], ["Saturi", "burro, salumi, formaggi, dolci industriali", "sotto il 10 per cento dell'energia"], ["Trans industriali", "vecchie margarine, fritti ripetuti", "il meno possibile"]],
      sp: "La differenza sta nella forma delle molecole. Quelle sature sono dritte, si impacchettano bene e il grasso è solido a temperatura ambiente; quelle insature hanno una piega e il grasso è liquido. Oggi si guarda anche all'alimento intero: lo yogurt e il formaggio contengono saturi, ma portano calcio e proteine e non si comportano come un wurstel. La quantità decide il resto." },

    { h: "Pasta e fagioli, una coppia geniale", fig: "pa-coppia", g: 1,
      l: [["Le proteine", "sono fatte di 20 aminoacidi, nove **essenziali**."], ["Ai cereali", "ne manca uno, ai legumi un altro."], ["Insieme,", "anche in pasti diversi della giornata, si completano."]],
      sp: "Riso e lenticchie in India, mais e fagioli in Messico, pasta e ceci in Italia: popoli lontanissimi hanno trovato la stessa soluzione senza conoscere gli aminoacidi. Altre fonti sono pesce, uova, latticini, carni bianche. Chi segue un'alimentazione vegetariana può coprire tutto; chi non mangia nessun alimento animale deve assumere la vitamina **B12** con un integratore, seguito da un professionista." },

    { t: "tab", h: "Piccole quantità, lavori enormi", th: ["Nutriente", "A che cosa serve", "Dove trovarlo"], r: [["Calcio", "ossa e denti", "latte, yogurt, acqua calcica, mandorle"], ["Ferro", "trasporto dell'ossigeno", "carne, legumi con il limone"], ["Vitamina D", "assorbire il calcio", "sole, pesce grasso, uova"], ["Vitamina C", "difese, assorbimento del ferro", "agrumi, kiwi, peperoni"], ["Folati", "costruire cellule nuove", "verdure a foglia, legumi"], ["Iodio", "ormoni della tiroide", "sale iodato, pesce"]],
      sp: "Si chiamano **micronutrienti** perché ne bastano milligrammi o meno. Tra i tuoi coetanei quelli che mancano più spesso sono calcio, ferro e vitamina D. Il ferro serve soprattutto alle ragazze, per il ciclo, e a chi si allena molto. Un trucco da cuochi: il limone sulle lenticchie, perché la vitamina C aiuta ad assorbire il ferro dei vegetali. Gli integratori si prendono solo se un esame ne mostra il bisogno." },

    { t: "graf", h: "La fibra: poca, e fa la differenza", fig: "pa-fibra", g: 1, src: "valori arrotondati da tabelle CREA ed etichette",
      l: [["Obiettivo:", "circa 25-30 grammi al giorno."], ["Chi ne mangia di più", "ha dal 15 al 30 per cento in meno di infarti, ictus, diabete di tipo 2, tumore del colon."]],
      sp: "Quel confronto viene da una revisione del 2019 con 185 studi: riguarda gruppi molto grandi osservati per anni, quindi mostra un legame forte, non una garanzia per la singola persona. Avete già visto il motivo: la fibra nutre il microbiota, rallenta l'arrivo degli zuccheri e sazia. Passa dal succo al frutto e dal pane bianco a quello integrale: due scambi, nessuna rinuncia." },

    { h: "Il piatto: nessun conto da fare", fig: "pa-piatto", g: 1,
      l: [["Metà", "verdura e frutta."], ["Un quarto", "cereali, meglio se integrali."], ["Un quarto", "proteine: legumi, pesce, uova, carni bianche."], ["Accanto", "acqua e olio extravergine."]],
      sp: "Confronta con il disegno di ieri. Che cosa sposteresti, senza rifare tutto? Di solito basta una mossa: aggiungere un contorno, o mettere i ceci nella pasta. Cinque porzioni al giorno di frutta e verdura sembrano tante, ma una porzione è un frutto medio o un piatto di insalata. Cinque colori diversi, perché ogni colore corrisponde a sostanze protettive diverse." },

    { h: "Una piramide che comincia dalla tavola", fig: "pa-piramide", g: 1, cap: "La dieta mediterranea, patrimonio dell'umanità UNESCO dal 2010",
      l: [["Più in basso,", "più spesso."], ["Niente è vietato,", "nemmeno la punta."], ["La base", "non è un cibo: acqua, movimento, mangiare insieme."]],
      sp: "Il nome viene da uno studioso americano, Ancel Keys, che negli anni Cinquanta notò quanti pochi infarti ci fossero nel Sud Italia e a Creta, e andò a vivere nel Cilento. *Dieta* in greco vuol dire **stile di vita**: stagioni, orto, cucina di casa, camminate. Ironia della sorte: oggi proprio nei paesi del Mediterraneo molti ragazzi la stanno abbandonando." },

    { t: "graf", h: "Funziona davvero? La prova", fig: "pa-predimed", g: 1, cap: "7.447 persone tra 55 e 80 anni ad alto rischio, seguite per quasi 5 anni", src: "R. Estruch e altri, New England Journal of Medicine, 2018",
      l: [["Gruppi:", "olio extravergine, frutta secca, oppure meno grassi."], ["Risultato:", "circa **30 per cento** di eventi gravi in meno con la mediterranea."]],
      sp: "È uno degli studi più grandi mai fatti sulla dieta. Nel 2013 fu pubblicato, poi si scoprì che in alcuni centri i gruppi non erano stati sorteggiati bene: gli autori lo ritirarono, rifecero i calcoli e lo ripubblicarono nel 2018 con lo stesso risultato. Non è uno scandalo, è la scienza che si corregge. Limite da ricordare: erano adulti e anziani a rischio, non adolescenti." },

    { t: "graf", h: "E gli studenti italiani?", fig: "pa-studenti", g: 1, cap: "Ragazzi e ragazze tra 11 e 17 anni", src: "Istituto Superiore di Sanità, indagine HBSC 2022",
      l: [["Uno su quattro", "non fa **mai** colazione nei giorni di scuola."], ["Due su tre", "non mangiano frutta ogni giorno."]],
      sp: "Alle otto del mattino l'ultimo pasto risale a dodici ore prima. In uno studio su studenti inglesi di 16-18 anni, chi faceva colazione quasi ogni giorno aveva voti un po' migliori: è un'associazione, potrebbe dipendere anche da altre abitudini. Se appena sveglio non riesci a mangiare, porta qualcosa per l'intervallo: pane e ricotta, yogurt e frutta secca, un panino. Va benissimo anche salata." },

    { h: "L'acqua: il controllo è gratis", fig: "pa-acqua", g: 1,
      l: [["Circa 60 per cento", "del corpo è acqua."], ["6-8 bicchieri", "al giorno, di più con caldo e sport."], ["La sete", "arriva quando ne hai già persa un po'."]],
      sp: "L'acqua trasporta le sostanze, regola la temperatura, lubrifica le articolazioni. Una parte arriva dal cibo: frutta e verdura ne contengono fino al 90 per cento. Alcune vitamine e la barbabietola cambiano il colore dell'urina, non spaventarti. Bibite e succhi idratano ma portano zucchero, e l'alcol fa l'opposto di quello che promette: per i ragazzi la quantità giusta è zero." },

    { t: "conto", h: "Una lattina di energy drink", f: "Caffeina al giorno: fino a 3 mg × kg di peso", p: "È la quantità che per l'autorità europea EFSA non preoccupa nei ragazzi. Oltre, meglio di no.", r: [["Ragazzo di 55 kg", "3 × 55 = 165 mg"], ["Lattina da mezzo litro", "circa 160 mg"], ["Zucchero nella lattina", "oltre 50 g"]], e: "Una sola lattina **esaurisce** la giornata, e il caffè della mattina la supera.",
      sp: "Non è una bevanda per lo sport: non reintegra i sali che servono e prima di uno sforzo può dare tachicardia. Quello che senti non è energia, è un segnale di stanchezza spento per qualche ora: la caffeina blocca la molecola che ti fa venire sonno, ma il sonno resta da recuperare. Cinque ore dopo averla bevuta ne hai ancora in circolo circa metà. Mescolata all'alcol è pericolosa, perché nasconde l'ubriachezza." },

    { t: "graf", h: "Perché è difficile fermarsi", fig: "pa-hall", g: 1, cap: "Differenza tra due settimane di cibi ultraprocessati e due di cibi poco lavorati", src: "K. D. Hall e altri, Cell Metabolism, 2019",
      l: [["Stesse persone,", "20 adulti chiusi in un centro di ricerca."], ["Stessi nutrienti offerti", "e libertà di mangiare quanto volevano."], ["Con gli ultraprocessati", "circa **500 kcal** in più al giorno."]],
      sp: "Il menu era preparato in modo che zuccheri, grassi, fibre e sale offerti fossero uguali. Eppure con i cibi **ultraprocessati**, come merendine, nuggets e bibite, si mangiava di più, forse perché sono morbidi e si finiscono in fretta, prima che arrivi il segnale di sazietà. La lezione non è «sei debole»: è che certi prodotti sono progettati per non farti smettere." },

    { h: "Due date, due significati", fig: "pa-date", g: 1,
      l: [["Entro il:", "è una **scadenza** vera."], ["Preferibilmente entro:", "cala la qualità, non la sicurezza. Guarda, annusa, decidi."]],
      sp: "In Italia una famiglia butta nella spazzatura diversi chili di cibo al mese, spesso per una data letta male. Un pacco di riso passato da un mese non è pericoloso; il pollo passato da un giorno sì. Il freddo rallenta i batteri ma non li uccide: quello che hai scongelato non si ricongela crudo. Sprecare un panino significa sprecare anche l'acqua, la terra e l'energia che è servita per farlo." },

    { t: "graf", h: "Il pianeta nel piatto", fig: "pa-co2", g: 1, cap: "Media mondiale, con grandi differenze tra produttori", src: "J. Poore, T. Nemecek, Science, 2018",
      l: [["A parità di proteine", "la carne bovina pesa **sessanta volte** i legumi."], ["Doppia piramide:", "ciò che fa bene a te di solito inquina meno."]],
      sp: "I dati vengono da quasi 39 mila aziende agricole. Non serve diventare vegetariani per ridurre l'impronta: sostituire la carne rossa con legumi, uova o pollo un paio di volte alla settimana cambia già molto. Conta meno di quanto si creda il trasporto; contano di più che cosa scegli e quanto butti. Prodotti di stagione, porzioni giuste, avanzi riutilizzati: è anche il modo in cui cucinavano i nonni." },

    { h: "Un numero non racconta una persona", l: [["L'indice di massa corporea", "è il peso in chili diviso l'altezza in metri al quadrato."], ["Negli adulti", "serve a studiare grandi gruppi di persone."], ["Non distingue", "muscoli, ossa, grasso e acqua: un rugbista può risultare «sovrappeso»."], ["Nei ragazzi", "quei valori non si usano: il medico guarda le curve di crescita."]],
      sp: "Tra i 13 e i 18 anni il corpo cambia moltissimo, con tempi diversi per ognuno: confrontarsi con un compagno o con una foto ritoccata non ha senso. In questa età saltare i pasti o eliminare gruppi di alimenti può danneggiare crescita, ossa, concentrazione e umore. Se il pensiero del cibo o del corpo occupa gran parte delle tue giornate non è una questione di volontà: parlane con una persona di cui ti fidi, con il medico o con lo sportello della scuola." },

    { t: "caso", h: "La sfida dei social", p: "Un video con due milioni di visualizzazioni propone: «Sette giorni senza carboidrati: più energia e più concentrazione». Lo presenta un ragazzo atletico che alla fine mostra una polvere con il suo codice sconto. Giada, 16 anni, gioca a pallavolo quattro volte a settimana e vuole provare.",
      l: ["Qual è l'affermazione? Quale prova viene data?", "Chi ci guadagna?", "Che cosa succederebbe a Giada in allenamento?", "Che cosa le rispondi, da amica?"],
      a: "L'affermazione è forte, la prova è **una sola persona**, che per di più vende il prodotto. I carboidrati sono il carburante degli sforzi intensi: togliendoli Giada avrebbe meno glicogeno, salti più pesanti e meno lucidità, proprio il contrario della promessa. A 16 anni ha anche bisogno di energia per crescere. Risposta da amica: «Se ti senti scarica guardiamo prima sonno, colazione e pranzo. E se vuoi cambiare alimentazione chiedi a un professionista, non a chi vende la polvere».",
      sp: "Tre domande bastano per smontare quasi tutti i video sul cibo: **che cosa** afferma, **come** lo dimostra, **chi** ci guadagna. Attenzione anche alla parola «dieta»: per molti significa rinuncia, mentre in origine vuol dire modo di vivere. Chi propone un cambiamento serio parla di abitudini, non di sette giorni." },

    { t: "miti", h: "Vero o falso", v: [["I carboidrati la sera fanno male", false, "Conta la giornata intera. Dopo un allenamento serale servono proprio a ricaricare il glicogeno."], ["I grassi vanno eliminati", false, "Servono a cellule, ormoni e vitamine. Conta scegliere quelli giusti."], ["Pasta e fagioli danno proteine buone quanto la carne", true, "Cereali e legumi si completano a vicenda."], ["La frutta va mangiata solo lontano dai pasti", false, "Va bene sempre. L'importante è mangiarla."], ["Per stare bene serve una dieta speciale", false, "Per la maggior parte delle persone basta mangiare vario, con molti vegetali. Le diete per una malattia le prescrive il medico."]],
      sp: "Molti di questi miti hanno un'origine comprensibile: qualcuno si è sentito meglio cambiando qualcosa e l'ha trasformato in una regola per tutti. È un errore di ragionamento che conoscete: una persona sola, nessun gruppo di confronto, nessuna misura. Lo stesso motivo per cui 4 centimetri in più nel salto non bastano a dimostrare un progresso." },

    { t: "chiudi", h: "Allora, buoni o cattivi?", fig: "pa-piramide", cap: "Nessun cibo vietato, frequenze diverse",
      p: ["**Quasi mai.** Conta l'insieme: che cosa mangi di solito, quanto spesso, in quale quantità.", "Le lenticchie non salvano una settimana di merendine, e una fetta di torta non rovina una settimana di pasti veri.", "La domanda giusta non è «fa male?» ma «**quanto spesso?**»."],
      sp: "Riprendi la tua classifica. Prima di una partita la pasta batte le lenticchie, a cena le lenticchie battono la pasta, a un compleanno vince il cioccolato. Dividere i cibi in permessi e proibiti aiuta poco e può creare un rapporto difficile con il cibo, che è anche piacere, cultura e compagnia. Scegli un solo cambiamento piccolo per questa settimana, e scrivilo." },

    { t: "fine", h: "Sei cose da ricordare", l: ["Tre funzioni: energetica, plastica, regolatrice. Nessun alimento le copre tutte: bisogna variare.", "Energia: carboidrati 45-60%, soprattutto complessi, grassi 20-35%, proteine il resto.", "Zuccheri liberi sotto il 10%. Fibra circa 25-30 grammi al giorno.", "Il piatto: metà verdura e frutta, un quarto cereali, un quarto proteine. Acqua e olio extravergine.", "Dieta mediterranea: uno stile di vita, con prove solide dalla sua.", "Legumi più spesso, meno sprechi: fa bene anche al pianeta."],
      sp: "Per ripassare apri il frigorifero o la dispensa e scegli tre prodotti. Per ognuno di' quale funzione svolge soprattutto, dove lo metteresti nella piramide e che cosa ti dice la sua etichetta. In cinque minuti avrai ripassato tutta la lezione, e forse scoperto qualcosa su quello che mangi da anni." },

    { t: "fonti", h: "Fonti", l: ["A. Bertelli, unità di apprendimento «Come costruire una dieta sana», «Mangiare a colori per vivere meglio», «Colazione e sostenibilità».", "CREA, Linee guida per una sana alimentazione, revisione 2018. SINU, LARN, V revisione, 2024.", "Organizzazione Mondiale della Sanità, raccomandazioni sugli zuccheri, 2015. EFSA, sicurezza della caffeina, 2015.", "Istituto Superiore di Sanità, EpiCentro, indagine HBSC Italia 2022: abitudini alimentari.", "A. Reynolds e altri, 2019, fibra e salute. doi 10.1016/S0140-6736(18)31809-9", "R. Estruch e altri, 2018, dieta mediterranea. doi 10.1056/NEJMoa1800389", "K. D. Hall e altri, 2019, cibi ultraprocessati. doi 10.1016/j.cmet.2019.05.008", "J. Poore, T. Nemecek, 2018, impronta degli alimenti. doi 10.1126/science.aaq0216", "K. Adolphus e altri, 2019, colazione e scuola. doi 10.3389/fpubh.2019.00283"] }
  ]
};
