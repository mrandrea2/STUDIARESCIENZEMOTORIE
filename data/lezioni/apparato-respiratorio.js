/* L'apparato respiratorio. Fonti: materiali del prof. Bertelli e studi citati nell'ultima slide. */
window.LEZIONI = window.LEZIONI || {};
LEZIONI["apparato-respiratorio"] = {
  v: 2,
  titolo: "Il respiro e lo sport",
  sottotitolo: "Due polmoni, un muscolo a forma di cupola e un gas che decide quando devi respirare. Non è quello che pensi.",
  slides: [
    { t: "cover", fig: "re-cover", alt: "I polmoni, la trachea e il diaframma" },

    { t: "apri", h: "Quando hai il fiatone, è davvero l'ossigeno che ti manca?", p: ["Hai appena finito uno scatto. Respiri forte, non riesci a parlare, ti sembra di non avere abbastanza aria.", "Che cosa sta chiedendo il tuo corpo? Scrivi la tua ipotesi. Ci torniamo alla fine."],
      sp: "Quasi tutti rispondono «ossigeno». È una risposta ragionevole, ma se misuri il sangue di una persona sana subito dopo uno scatto lo trovi ancora quasi pieno di ossigeno. Allora che cosa ti fa respirare così? Per scoprirlo seguiamo l'aria, dal naso ai muscoli." },

    { t: "prova", min: 3, h: "Conta i tuoi respiri", l: ["Siediti comodo, una mano sul petto e una sulla pancia.", "Un compagno conta i tuoi respiri per 30 secondi, poi moltiplica per 2.", "Fai 30 secondi di corsa sul posto a ginocchia alte.", "Riconta subito, per 30 secondi."],
      os: ["Da fermi di solito sono tra 12 e 20 al minuto. Dopo la corsa circa il doppio, e molto più profondi.", "Da seduto si muove soprattutto la pancia: è il diaframma. Dopo lo sforzo si muove anche il torace."],
      sp: "Se sai che qualcuno ti sta contando i respiri, li cambi senza volerlo. Per questo in ospedale spesso si contano fingendo di sentire il polso. Il respiro è l'unica funzione vitale automatica che puoi anche comandare: se ci pensi, la modifichi." },

    { t: "passi", h: "Dall'aria al muscolo in quattro tappe", v: [["Ventilazione", "L'aria entra ed esce dai polmoni."], ["Diffusione", "I gas passano tra gli alveoli e il sangue."], ["Trasporto", "Il sangue porta l'ossigeno ai muscoli e riporta indietro l'anidride carbonica."], ["Respirazione cellulare", "Nei mitocondri l'ossigeno serve a produrre ATP."]],
      sp: "Nel linguaggio comune «respirare» è solo la prima tappa. Per un biologo il vero scopo è l'ultima: senza ossigeno i mitocondri si fermano. Le prime due avvengono nei polmoni, la terza è compito del cuore e dei vasi, la quarta avviene in ogni cellula. Se una sola tappa si inceppa, si ferma tutta la catena." },

    { h: "Un albero capovolto", fig: "re-albero", g: 1, cap: "Il viaggio dell'aria",
      l: [["Naso:", "filtra, scalda e umidifica."], ["Laringe:", "contiene le corde vocali."], ["Trachea e bronchi:", "si dividono in rami sempre più sottili."], ["Alveoli:", "qui, e solo qui, l'aria incontra il sangue."]],
      sp: "Gli anelli di cartilagine tengono aperta la trachea come un tubo dell'aspirapolvere. Nella laringe l'**epiglottide** chiude il passaggio quando deglutisci: se parli mentre mangi può non fare in tempo, e il cibo va «di traverso». Il polmone destro ha tre lobi, il sinistro due: a sinistra c'è il cuore. Sotto sforzo il naso non basta più e, in genere oltre i 35 litri al minuto, si apre anche la bocca." },

    { h: "Quasi mezzo campo da tennis dentro il torace", fig: "re-campo", g: 1, src: "H. Colebatch e C. Ng, 1992: misure su 147 adulti sani",
      p: "Perché tanti sacchetti minuscoli invece di due palloni? Per avere **superficie**.",
      l: [["Quanti:", "in media 480 milioni di alveoli."], ["Quanta superficie:", "circa 118 m² negli uomini, 91 nelle donne."], ["Quanto sottili:", "aria e sangue sono separati da meno di un millesimo di millimetro."]],
      sp: "In molti libri trovi «300 milioni»: era una stima degli anni Sessanta. Nel 2004 un metodo di conteggio più preciso ha dato in media 480 milioni, con grandi differenze da persona a persona (da 274 a 790). La scienza funziona così: si misura meglio e si corregge. Il motivo della forma invece non cambia: più superficie, più gas che passa." },

    { h: "I polmoni non hanno muscoli", fig: "re-diaframma", g: 1, cap: "Il motore del respiro",
      l: [["Inspirazione:", "sempre attiva. Il diaframma scende, le coste si alzano."], ["Espirazione a riposo:", "passiva. Il polmone, elastico, torna indietro."], ["Espirazione sotto sforzo:", "attiva. Spingono gli addominali."]],
      sp: "I polmoni seguono il torace perché sono avvolti dalle **pleure**, due membrane con un velo di liquido in mezzo: aderiscono come due vetri bagnati, che scorrono ma non si staccano. Con il diaframma lavorano gli **intercostali esterni**; sotto sforzo si aggiungono i muscoli del collo per inspirare, gli addominali e gli intercostali interni per espirare." },

    { t: "quiz", h: "Il diaframma si contrae e l'aria entra nei polmoni. Perché?",
      o: ["Perché il diaframma tira l'aria verso il basso", "Perché i polmoni si gonfiano e allargano il torace", "Perché il torace si allarga e la pressione dentro scende", "Perché l'ossigeno è attirato dal sangue povero"], ok: 2,
      pq: "Prima si allarga il torace, **poi** entra l'aria. Più spazio, meno pressione: l'aria va da dove la pressione è più alta (fuori) a dove è più bassa (dentro).",
      sp: "È lo stesso principio della siringa: tiri lo stantuffo e il liquido entra. A riposo basta una differenza di circa 1 millimetro di mercurio su 760, una spinta minima. L'errore più comune è pensare che sia l'aria a gonfiare il torace, come in un palloncino: succede solo quando qualcuno ti soffia dentro, nella respirazione artificiale." },

    { h: "Quanta aria c'è nei polmoni", fig: "re-volumi", g: 1, cap: "Uno spirogramma: ogni onda è un respiro", src: "Valori medi di un giovane uomo; nelle donne circa il 20-25% in meno",
      l: [["Usi mezzo litro", "a ogni respiro, su quasi sei."], ["Il resto è riserva:", "si apre quando fai sport."], ["Un litro e più", "non esce mai, nemmeno se soffi con tutta la forza."]],
      sp: "Il volume residuo sembra spazio sprecato, invece è prezioso: tiene aperti gli alveoli, che altrimenti si chiuderebbero e andrebbero riaperti a ogni respiro con una fatica enorme. Il volume dei polmoni dipende soprattutto da **altezza**, sesso ed età: per questo un compagno molto alto soffia di più, anche se non fa sport." },

    { t: "tab", h: "Volumi e capacità", th: ["Nome", "Che cos'è", "Quanto"], r: [["Volume corrente", "un respiro normale", "0,5 L"], ["Riserva inspiratoria", "aria in più che posso inspirare", "3 L"], ["Riserva espiratoria", "aria in più che posso espirare", "1,1 L"], ["Volume residuo", "aria che non esce mai", "1,2 L"], ["Capacità vitale", "le prime tre insieme: il massimo che posso soffiare", "4,6 L"], ["Capacità totale", "capacità vitale + residuo", "5,8 L"]],
      sp: "Il trucco per ricordarli: i **volumi** sono i mattoni, le **capacità** sono somme di mattoni. Ce ne sono altre due: la capacità inspiratoria (corrente + riserva inspiratoria, 3,5 L) e la capacità funzionale residua (riserva espiratoria + residuo, 2,3 L), cioè l'aria che resta nei polmoni alla fine di un respiro normale. Il residuo non si misura soffiando, proprio perché non esce." },

    { t: "conto", h: "Quanta aria in un minuto", f: "Ventilazione = volume corrente × respiri al minuto", p: "Sotto sforzo cresce prima la profondità del respiro, poi la frequenza.", r: [["A riposo: 0,5 L × 12", "6 L/min"], ["Corsa moderata: 1,8 L × 28", "50 L/min"], ["Sforzo massimo: 2,8 L × 45", "126 L/min"]], e: "In un campione di fondo si superano i 180 litri al minuto: più o meno una vasca da bagno.",
      sp: "Da fermo a tutta velocità la ventilazione cresce di venti volte o più, la portata del cuore solo di quattro o cinque. È uno dei motivi per cui, in una persona sana e al livello del mare, a mettere il limite di solito è il cuore e non il polmone. Il volume corrente cresce «mangiando» le due riserve; il volume residuo non cambia." },

    { t: "graf", h: "Lento e profondo batte corto e veloce", fig: "re-spazio", g: 1, cap: "Stessa aria al minuto, risultato molto diverso",
      l: [["Spazio morto:", "a ogni respiro 150 mL restano in naso, trachea e bronchi."], ["Anna:", "(500 − 150) × 12 = 4,2 L utili."], ["Bruno:", "(250 − 150) × 24 = 2,4 L utili."]],
      sp: "Lo spazio morto si paga a ogni respiro: chi fa respiri piccoli e frequenti lo paga più volte. Bruno muove 6 litri al minuto come Anna, ma agli alveoli ne arriva poco più della metà. Quando sei agitato respiri proprio come Bruno. Rallentare e allungare il respiro, soprattutto l'espirazione, è la prima cosa da fare nelle pause di una partita." },

    { h: "I gas passano da soli", fig: "re-alveolo", g: 1, cap: "Lo scambio tra un alveolo e un capillare",
      l: [["Diffusione:", "ogni gas va da dove la sua pressione è alta a dove è bassa."], ["Nel muscolo", "succede il contrario: l'ossigeno esce dal sangue."], ["In viaggio:", "l'ossigeno sta sull'emoglobina (98%), l'anidride carbonica diventa soprattutto bicarbonato (70%)."]],
      sp: "Nessuna pompa, nessuna energia spesa: bastano una differenza di pressione e una parete sottilissima. A riposo un globulo rosso resta nel capillare del polmone circa tre quarti di secondo e ne usa solo un quarto per caricarsi di ossigeno. È una riserva di tempo: anche quando corri e il sangue passa più in fretta, quasi sempre fa in tempo a riempirsi." },

    { t: "graf", h: "L'emoglobina lascia l'ossigeno dove serve", fig: "re-bohr", g: 1, cap: "Curva di dissociazione dell'emoglobina",
      l: [["Nei polmoni", "si carica quasi al 100%."], ["In un muscolo fermo", "ne lascia solo un quarto."], ["In un muscolo che lavora", "ne lascia circa l'80%: è caldo e acido."]],
      sp: "La curva rossa è spostata a destra: a parità di ossigeno disponibile, l'emoglobina ne trattiene meno. È l'**effetto Bohr**, descritto nel 1904 da Christian Bohr, fisiologo danese e padre del fisico Niels. A provocarlo sono calore, acidità e anidride carbonica: esattamente ciò che produce un muscolo quando lavora. È uno dei motivi per cui il riscaldamento migliora la prestazione." },

    { t: "graf", h: "L'aria che espiri non è aria usata", fig: "re-aria", g: 1, cap: "Che cosa cambia tra l'aria che entra e quella che esce",
      l: [["Usi solo un quarto circa", "dell'ossigeno che inspiri."], ["Restituisci", "cento volte più anidride carbonica."], ["Conseguenza:", "con il tuo fiato puoi ossigenare un'altra persona."]],
      sp: "Nella respirazione bocca a bocca chi soccorre soffia aria con circa il 16% di ossigeno: più che sufficiente per il sangue di chi non respira. L'idea che «espiriamo solo anidride carbonica» è uno degli errori più comuni nelle verifiche. La quota maggiore dell'aria, circa il 78%, è azoto: entra ed esce senza che il corpo lo usi." },

    { t: "graf", h: "A comandare è l'anidride carbonica", fig: "re-comando", g: 1, cap: "Quanto respireresti, da fermo, se cambiasse un solo gas", src: "Stime dai dati di J. Weil e altri, 1970, e J. Vázquez-García e altri, 1998",
      l: [["Un po' meno ossigeno:", "quasi non te ne accorgi."], ["Un po' più anidride carbonica:", "respiri il triplo."], ["Chi misura:", "sensori nel cervello, nell'aorta e nelle carotidi."]],
      sp: "L'anidride carbonica rende il sangue più acido, e il cervello non lo tollera: basta un aumento piccolissimo per accelerare il respiro. L'ossigeno diventa un vero allarme solo quando scende di molto, sotto i 60 mmHg circa, come in alta montagna. Alcuni atleti di resistenza molto allenati fanno eccezione: negli sforzi massimi il loro sangue può perdere qualche punto di ossigeno." },

    { h: "Perché non si iperventila prima di un'apnea", fig: "re-apnea", g: 1, cap: "Schema: l'ordine dei due eventi si inverte",
      l: [["Tanti respiri veloci", "tolgono anidride carbonica, ma non aggiungono quasi ossigeno."], ["L'allarme", "che ti fa risalire arriva in ritardo."], ["Il risultato:", "si può svenire sott'acqua senza alcun segnale."]],
      sp: "Non è una paura teorica. Uno studio ha raccolto 58 casi di svenimento durante il nuoto subacqueo: quasi tutti maschi, l'età più frequente era tra 16 e 20 anni, erano tutti buoni nuotatori e otto su dieci si trovavano in una piscina con il bagnino. Regola senza eccezioni: niente gare di apnea, niente respiri veloci prima di immergersi, mai da soli." },

    { t: "graf", h: "Dall'avvio al recupero in quattro tempi", fig: "re-ventila", g: 1, cap: "Schema della ventilazione in una corsa a ritmo costante",
      l: [["1. Scatto:", "sale al primo passo. È il cervello che anticipa."], ["2. Adattamento:", "2-3 minuti, guidati dai gas del sangue."], ["3. Stato stabile:", "entra quello che serve."], ["4. Recupero:", "scende subito, poi piano."]],
      sp: "Il primo salto avviene prima che nel sangue sia cambiato qualcosa: il cervello manda insieme il comando ai muscoli e al respiro. I primi minuti di corsa sembrano sempre i più duri proprio perché ventilazione e cuore stanno ancora raggiungendo la richiesta. Un riscaldamento graduale serve anche a questo: arrivi all'inizio della gara con la seconda fase già alle spalle." },

    { t: "graf", h: "Il respiro ti dice a che ritmo stai andando", fig: "re-soglie", g: 1, cap: "Esempio di una studentessa allenata: i valori cambiano da persona a persona",
      l: [["Parli a frasi intere:", "sei sotto la prima soglia, ritmo di fondo."], ["Parli a pezzi:", "sei nel mezzo."], ["Solo «sì» e «no»:", "sopra la seconda soglia, pochi minuti di autonomia."]],
      sp: "Alle soglie il respiro accelera più della velocità. Il motivo è chimico: il corpo neutralizza l'acidità prodotta dai muscoli con il bicarbonato, e da questa reazione nasce altra anidride carbonica da buttare fuori. Il **test della frase** funziona perché parlare occupa l'espirazione: quando il fiato serve tutto per i gas, non ne avanza per le parole. Non servono strumenti." },

    { t: "conf", h: "Che cosa cambia con l'allenamento", c: [{ h: "Cambia molto", l: ["A parità di ritmo respiri più lento e profondo", "I muscoli del respiro si stancano più tardi", "Le due soglie si spostano a velocità più alte"] }, { h: "Cambia poco", l: ["Il volume dei polmoni", "Il numero degli alveoli", "L'ossigeno nel sangue, che era già quasi al massimo"] }],
      sp: "Chi si allena non ha polmoni giganti: ha muscoli che usano meglio l'ossigeno e un respiro più economico. I muscoli respiratori si possono allenare anche con piccoli attrezzi che fanno resistenza: una revisione di 46 studi ha trovato miglioramenti nelle prove di resistenza, più grandi in chi era poco allenato. I nuotatori hanno in media polmoni un po' più ampi, forse anche perché chi li ha così sceglie il nuoto." },

    { h: "Il fumo spegne le pulizie", fig: "re-ciglia", g: 1, cap: "La parete di un bronco al microscopio",
      l: [["Ciglia:", "ferme. Lo sporco resta dentro."], ["Monossido di carbonio:", "occupa il posto dell'ossigeno sull'emoglobina."], ["Alveoli:", "con gli anni le pareti si rompono, e non si riparano."]],
      sp: "Il danno comincia presto. In oltre 10.000 ragazzi americani visitati ogni anno tra il 1974 e il 1989, chi fumava aveva polmoni che crescevano più lentamente, e nelle ragazze fumatrici di 17-18 anni la funzione stava già calando. Anche lo svapo non è vapore: in uno studio su 10.483 ragazzi chi lo usava spesso segnalava più sintomi di bronchite e fiato corto. È un'associazione, non ancora la prova di una causa, ma va nella stessa direzione." },

    { h: "Quando i bronchi si chiudono", fig: "re-asma", g: 1, cap: "Lo stesso bronco, visto in sezione",
      p: "Nell'**asma** i bronchi sono infiammati e reagiscono troppo. Si stringono per sforzo, aria fredda, allergie o infezioni.",
      l: [["Segnali:", "fischio, tosse secca, petto stretto, fatica a espirare."], ["Si può fare sport?", "Sì. Circa l'8% degli atleti olimpici ha asma o bronchi troppo sensibili."]],
      sp: "Alle Olimpiadi è la malattia cronica più comune, e chi ne soffre ha ottenuto in media risultati anche migliori degli altri, non per merito dei farmaci. Servono la terapia prescritta dal medico, un riscaldamento lungo e graduale, l'inalatore a bordo campo e non nello spogliatoio. L'aria fredda e secca è la più irritante, quella umida della piscina di solito si tollera meglio." },

    { t: "caso", h: "Il fischio di Marta", p: "Gennaio, corsa all'aperto. Dopo sei minuti Marta, 15 anni, tossisce, sente un fischio quando espira e il petto stretto. Ha l'asma. L'inalatore è nello zaino, in spogliatoio.",
      l: ["Che cosa deve fare Marta, subito?", "Che cosa fate voi compagni?", "Come si poteva evitare?"],
      a: "Marta si ferma, si siede con il busto dritto e avvisa. Un compagno resta con lei, uno chiama l'insegnante, uno corre a prendere l'inalatore, che va usato come ha indicato il suo medico. Se non migliora in pochi minuti, se fatica a parlare o le labbra diventano blu, si chiama il **112** (o il 118). Si poteva evitare con un riscaldamento più lungo, una sciarpa sulla bocca e l'inalatore in tasca.",
      sp: "Il fischio si sente soprattutto **espirando**, perché in quel momento i bronchi si restringono ancora di più. Non si deve far sdraiare chi respira male, né farlo «respirare in un sacchetto». Se Marta ha spesso sintomi quando corre, ne va parlato con il medico: di solito vuol dire che la terapia va rivista, non che deve smettere." },

    { t: "miti", h: "Vero o falso", v: [["Quando corro piano sto usando tutta la mia capacità polmonare", false, "Usi una piccola parte. Le riserve si aprono poco alla volta, e il volume residuo non si usa mai."], ["Un compagno più alto di solito ha polmoni più grandi", true, "Il volume dipende soprattutto da altezza, sesso ed età, molto meno dall'allenamento."], ["La fitta al fianco viene perché non respiri abbastanza", false, "Non è dimostrato. La causa è ancora discussa: oggi l'ipotesi più solida è un'irritazione della membrana che riveste l'addome. Aiuta non mangiare molto nelle due ore prima."], ["Il cerotto sul naso fa entrare più ossigeno nel sangue", false, "Apre un po' le narici, ma il sangue arterioso è già quasi pieno di ossigeno."], ["Seduto al banco, nessuno riesce a trattenere il respiro fino a svenire", true, "In condizioni normali il comando automatico vince sulla volontà. Dopo tanti respiri veloci, o nuotando sott'acqua, questa protezione può non bastare."]],
      sp: "La fitta al fianco capita a circa sette corridori su dieci in un anno, soprattutto ai più giovani, e non risparmia gli atleti allenati. Se arriva, rallenta, respira a fondo e piega un po' il busto: molti trovano sollievo, anche se le prove sono poche. Passa da sola e non lascia danni." },

    { t: "chiudi", h: "Allora, ti mancava l'ossigeno?", fig: "re-comando", cap: "Il respiro segue soprattutto l'anidride carbonica",
      p: ["**Quasi mai.** Dopo lo scatto il tuo sangue è ancora quasi pieno di ossigeno.", "I muscoli hanno prodotto molta anidride carbonica e acidità. I sensori del cervello se ne accorgono e aumentano il respiro, per buttarle fuori.", "Rileggi l'ipotesi che avevi scritto: che cosa cambieresti?"],
      sp: "Il fiatone quindi è prima di tutto una **pulizia**. Continua anche quando ti sei fermato, perché l'anidride carbonica e l'acidità accumulate vanno smaltite e perché i muscoli devono ricostituire le loro scorte di energia. In alta quota invece la risposta cambia: lì l'ossigeno manca davvero, ed è lui a farti ansimare." },

    { t: "fine", h: "Sei cose da ricordare", l: ["L'aria arriva agli alveoli: tantissimi e sottilissimi, per avere molta superficie.", "Il diaframma si contrae, scende e l'aria entra. A riposo l'espirazione è passiva.", "A riposo muovi mezzo litro d'aria a respiro, 6 litri al minuto. Sotto sforzo oltre 100.", "I gas passano per diffusione. L'ossigeno viaggia sull'emoglobina, che lo lascia dove c'è lavoro.", "A comandare il respiro è soprattutto l'anidride carbonica. Mai iperventilare prima di un'apnea.", "Con l'allenamento i polmoni cambiano poco, il respiro molto. Il fumo fa il contrario."],
      sp: "Per ripassare chiudi il libro e prova a disegnare il viaggio di una molecola di ossigeno, dal naso al mitocondrio di un quadricipite. Se riesci a nominare tutte le tappe senza guardare, sei pronto. Poi fai il percorso al contrario con l'anidride carbonica." },

    { t: "fonti", h: "Fonti", l: ["E. N. Marieb, Il corpo umano, Zanichelli: capitolo sull'apparato respiratorio.", "M. Ochs e altri, 2004, numero di alveoli nel polmone umano. doi 10.1164/rccm.200308-1107OC", "H. Colebatch, C. Ng, 1992, superficie degli alveoli. doi 10.1016/0034-5687(92)90037-w", "J. Weil e altri, 1970, risposta del respiro alla mancanza di ossigeno. doi 10.1172/JCI106322", "A. B. Craig, 1976, 58 casi di perdita di coscienza nel nuoto subacqueo. doi 10.1249/00005768-197600830-00007", "J. Dempsey, P. Wagner, 1999, ossigeno nel sangue sotto sforzo. doi 10.1152/jappl.1999.87.6.1997", "S. Illi e altri, 2012, allenamento dei muscoli respiratori. doi 10.1007/BF03262290", "D. Gold e altri, 1996, fumo e crescita dei polmoni nei ragazzi. doi 10.1056/NEJM199609263351304", "B. Chaffee e altri, 2021, sigarette elettroniche e sintomi respiratori. doi 10.1016/j.ypmed.2021.106766", "K. Fitch, 2012, asma negli atleti olimpici. doi 10.1136/bjsports-2011-090814", "D. Morton, R. Callister, 2015, la fitta al fianco. doi 10.1007/s40279-014-0245-z", "V. Niinimaa e altri, 1980, dal naso alla bocca. doi 10.1016/0034-5687(80)90104-8"] }
  ]
};
