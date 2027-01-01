# Arcana Narrativa: scheda «Discorsi»

Aggiungi ad Arcana Narrativa uno strumento che guida nella scrittura di un discorso di un personaggio (esortazione prima della battaglia, addio, arringa, ecc.). Lo strumento fa domande e suggerisce dove collocare il discorso. Non scrive il testo al posto dell'autore e non lo valuta.

Il prompt è stato preparato leggendo il repository alla versione 1.6. Se il codice è cambiato, vale il codice: segnalami le differenze nel piano.

## Come procedere

1. Leggi `README.md`, `build.py`, `src/app.js`, `src/index.html`, `src/stile.css`, `test/prove.py`.
2. Presentami un piano breve, con i file toccati e gli eventuali dubbi. Non modificare nulla prima della mia approvazione.
3. Dopo l'approvazione: modifica `src/`, aggiorna le prove, esegui `python3 build.py` e `python3 test/prove.py`. Non modificare `docs/` a mano.
4. Non fare commit né push. Alla fine elenca i file cambiati e l'esito delle prove.

## Principi

- Il pregio principale dell'app è la semplicità. Chi non attiva la scheda non deve notare nulla.
- I suggerimenti di posizione sono indicazioni, mai vincoli: nessun blocco, nessuna conferma, nessun avviso in «Controlli» se un discorso è altrove. Un romanzo può iniziare con un commiato.
- Nessuna connessione, nessuna dipendenza nuova, un solo file HTML finale.
- Riusa i componenti esistenti (`campo`, `scelta`, `elencoE` o lo schema a elenco e dettaglio di `vistaMondo`, `mostraAnnulla`, i suggerimenti `data-tip`). Niente terza colonna.
- Interfaccia in italiano, tono sobrio, apostrofi tipografici come nel resto dell'app.

## Funzionamento

### Attivazione
Nuova scheda avanzata «Discorsi» in `SCHEDE_AV`, chiave `discorsi`, spenta di norma e attivabile da Progetto come le altre. Si attiva da sola se il progetto contiene già discorsi.

### Scheda «Discorsi»
A sinistra l'elenco dei discorsi e «+ Aggiungi discorso»; a destra il dettaglio, in quest'ordine:

1. **Titolo**, **Tipo**, **Scena** (facoltativa), **Chi parla** (personaggio, facoltativo), **A chi** (testo libero: può essere una folla). Il menu Tipo è diviso nei tre gruppi indicati sotto.
2. **Funzione** del tipo, in una riga.
3. **Dove metterlo**: posizione consigliata, tappe adatte nello schema del progetto, scene già assegnate a quelle tappe (cliccabili) e la voce «Fuori posto», che descrive l'effetto di una collocazione insolita.
4. **Domande comuni**, poi i **passi** del tipo scelto: ogni passo ha nome, domanda e una casella per la risposta. Tutte facoltative.
5. **Tecniche**, **Varianti** (se presenti), **Rischi**, **Esempi**: in un `<details>` chiuso.
6. **Stesura**: casella ampia con conteggio delle parole. Sopra, il pulsante «Porta le risposte nella stesura», che aggiunge in fondo le risposte non vuote, nell'ordine dei passi e separate da una riga vuota, senza cancellare ciò che c'è già.
7. «Aggiungi in fondo alla scena» (attivo solo con una scena scelta e una stesura non vuota), «Copia», «Elimina discorso».

«Aggiungi in fondo alla scena» accoda la stesura al testo della scena dopo una riga vuota, offre l'annullamento come le eliminazioni e non svuota la stesura. Non aggiunge virgolette o trattini di dialogo: lo dice il suggerimento del pulsante.

Se si cambia tipo, le risposte ai passi precedenti restano nei dati e ricompaiono tornando al tipo di prima.

### Scheda «Scene»
Solo con «Discorsi» attiva: sotto le relazioni della scena, elenco cliccabile dei discorsi collegati e pulsante «+ Discorso», che ne crea uno già collegato alla scena e apre la scheda Discorsi.

### Tappe
Le tappe predefinite hanno id stabili (`v1`…`v12` viaggio dell'eroe, `p1`…`p31` Propp, `g1`…`g15` Save the Cat!, `h1`…`h8` Story Circle, `w1`…`w7` Dan Wells, `t1`…`t3` tre atti, `k1`…`k4` Kishōtenketsu). Abbina per id, non per nome, e mostra il nome attuale, che l'autore può avere cambiato. Ignora le tappe eliminate. Se lo schema è libero o il tipo non ha corrispondenze, mostra solo la posizione consigliata.

## Dati

Nuovo array `discorsi` nel progetto, `schemaDati` resta 1:

- `id`, `titolo`, `tipo` (chiave, vuota se non scelta), `scena` (id o vuoto), `chi` (id personaggio o vuoto), `aChi`, `stesura`: stringhe.
- `risposte`: oggetto con chiavi `tipo.passo` (per esempio `battaglia.pericolo`) e, per le domande comuni, `comune.passo`; valori stringa.

Da aggiornare: `normalizza` (dati mancanti o non validi non devono dare errore; un tipo sconosciuto diventa vuoto), `COLL`, la selezione iniziale in `apri`, `campiTesto` (cerca e sostituisci: titolo, a chi, risposte, stesura), eliminazione con annullamento, tabelle dei suggerimenti `SUGG_*`. Verifica come i gestori generici degli `input` scrivono i valori: `risposte` è annidato e può richiedere un caso a parte. Eliminando una scena o un personaggio, il discorso resta e il riferimento si svuota; «Annulla» deve ripristinarlo.

Le parole della stesura non contano nel totale del progetto finché non sono in una scena. Lettura, Markdown e Word non cambiano.

Limite da scrivere nel README: aprendo e salvando il progetto con una versione precedente alla 1.7, i discorsi si perdono, perché `normalizza` scarta i campi che non conosce.

## Contenuti

Metti i contenuti in un nuovo file `src/discorsi.js`, separato dalla logica, e adegua `build.py` e `src/index.html` (segnaposto come per gli altri file). Usa i testi seguenti; correggi solo i refusi e segnalami le correzioni. La classificazione è una sintesi di lavoro, non una tassonomia ufficiale: scrivilo nella scheda, in una riga.

### Domande comuni a tutti i tipi
- `cambia`: **Che cosa cambia** · Che cosa è diverso, nella storia o in chi ascolta, quando il discorso finisce?
- `resistenza`: **Resistenza** · Che cosa pensa o teme chi ascolta, prima che il discorso cominci?
- `rischio`: **Rischio** · Che cosa mette in gioco, di suo, chi parla?
- `immagine`: **Immagine concreta** · Quale oggetto, luogo o ricordo può sostituire una parola astratta come «onore» o «libertà»?

### Gruppo A: a un gruppo

#### `battaglia` · Esortazione prima della battaglia
- **Funzione:** trasformare la paura in azione.
- **Posizione:** subito prima dello scontro, quando l'esito è incerto e non si può più tornare indietro. Dopo il discorso, l'azione parte senza altre scene intermedie.
- **Fuori posto:** dopo la battaglia, o ricordato da un superstite, diventa ironico o tragico, perché il lettore ne conosce il prezzo.
- **Passi:**
  - `identita` Appello · Con quale nome chi parla chiama chi ascolta, e che cosa li unisce?
  - `pericolo` Pericolo ammesso · Quale verità sfavorevole viene detta apertamente?
  - `posta` Posta in gioco · Che cosa va perduto se nessuno combatte?
  - `ordine` Ordine finale · Quale gesto preciso segue l'ultima parola?
- **Tecniche:** anafora, imperativi, prima persona plurale, frasi sempre più brevi.
- **Varianti:** rinvio (la sconfitta verrà, ma non oggi); accettazione della morte (nessuna promessa di vittoria); i pochi (l'inferiorità numerica diventa un privilegio).
- **Rischi:** promettere una vittoria certa; parlare a soldati già convinti.
- **Esempi:** Théoden ai Campi del Pelennor; *Enrico V*, discorso di San Crispino.
- **Tappe:** v7 v8 v11 · p15 p16 · g13 g14 · h4 · w6 w7 · t2 t3

#### `motivazionale` · Motivazionale
- **Funzione:** ridare fiducia a chi sta per rinunciare.
- **Posizione:** dopo una sconfitta e prima del nuovo tentativo.
- **Fuori posto:** prima di ogni difficoltà rivela un personaggio che ha paura, o che vende qualcosa.
- **Passi:**
  - `diagnosi` Diagnosi · Qual è la situazione, detta senza attenuarla?
  - `esperienza` Esperienza · Quale fallimento proprio racconta chi parla?
  - `principio` Principio · Che cosa ne ha imparato, in una frase?
  - `scelta` Scelta · Quale decisione resta a chi ascolta?
- **Tecniche:** passaggio da «voi» a «noi», esempi minimi, una metafora sola portata fino in fondo.
- **Rischi:** massime generiche; un cambiamento di umore troppo rapido in chi ascolta.
- **Esempi:** il discorso dello spogliatoio in *Ogni maledetta domenica*.
- **Tappe:** v6 v7 v10 · p13 p25 · g10 g12 g13 · h4 h6 · w5 w6 · t2 · k2

#### `rivolta` · Chiamata alla rivolta
- **Funzione:** trasformare una folla passiva in un gruppo che agisce.
- **Posizione:** quando l'ingiustizia è già stata mostrata al lettore e manca solo chi la nomini.
- **Fuori posto:** in apertura, prima che si conosca l'ingiustizia, lascia il dubbio se chi parla sia un liberatore o un demagogo.
- **Passi:**
  - `ingiustizia` Ingiustizia · Quale fatto, visto da tutti, nessuno ha ancora nominato?
  - `responsabile` Responsabile · Chi ne risponde?
  - `crepa` Crepa · Che cosa prova che quel potere può cadere?
  - `azione` Azione · Che cosa deve fare la folla, adesso?
- **Tecniche:** domande retoriche, antitesi, ripetizione che la folla può riprendere.
- **Rischi:** enunciare il tema del libro; una folla che reagisce tutta allo stesso modo.
- **Esempi:** il finale de *Il grande dittatore*; *Quinto potere*.
- **Tappe:** v5 v10 · p9 p10 · g6 g14 · h3 h7 · w4 · t2 t3 · k3

#### `elogio` · Elogio funebre
- **Funzione:** dare un senso a una morte e ricomporre chi resta.
- **Posizione:** dopo la perdita, nella pausa che precede la ripresa dell'azione.
- **Fuori posto:** in apertura presenta il morto come centro assente della storia; pronunciato per un vivo, crea inquietudine o commedia.
- **Passi:**
  - `ritratto` Ritratto · Quale gesto piccolo e vero descrive il morto?
  - `perdita` Perdita · Che cosa non accadrà più?
  - `ombra` Ombra · Quale difetto o conflitto si può ammettere?
  - `eredita` Eredità · Che cosa passa ai vivi?
- **Tecniche:** aneddoto, passaggio dall'imperfetto al presente, tono basso.
- **Varianti:** elogio manipolatorio (lodare per spingere all'azione); elogio reticente (ciò che viene taciuto conta più del resto).
- **Rischi:** santificare il morto; dire al lettore che cosa deve provare.
- **Esempi:** Antonio nel *Giulio Cesare*; Pericle in Tucidide.
- **Tappe:** v8 v9 v10 · p8 · g11 g12 · h6 · w5 · t2 t3 · k4

#### `arringa` · Arringa
- **Funzione:** ottenere un giudizio da chi ha il potere di decidere.
- **Posizione:** dopo che le prove sono note al lettore e prima del verdetto.
- **Fuori posto:** in apertura, il resto del romanzo diventa la verifica di ciò che è stato sostenuto.
- **Passi:**
  - `esordio` Esordio · Come si guadagna l'ascolto di chi giudica?
  - `fatti` Narrazione · In quale ordine conviene raccontare i fatti?
  - `prove` Prove · Qual è la prova decisiva?
  - `confutazione` Confutazione · Qual è l'argomento avversario più forte, e come si risponde?
  - `perorazione` Perorazione · Che cosa si chiede, con precisione?
- **Tecniche:** ordine logico, concessioni parziali, emozione riservata alla chiusa.
- **Rischi:** introdurre qui un fatto decisivo che il lettore non poteva conoscere, soprattutto in un giallo.
- **Esempi:** Atticus Finch ne *Il buio oltre la siepe*.
- **Tappe:** v11 · p24 p27 p28 · g14 · h6 h7 · w7 · t3 · k3

### Gruppo B: a una persona

#### `addio` · Addio
- **Funzione:** chiudere un legame o una vita.
- **Posizione:** poco prima della separazione, quando è già inevitabile. Meglio se chi parla ha poco tempo.
- **Fuori posto:** come incipit pone subito due domande, chi se ne va e perché, e il romanzo può rispondere a ritroso.
- **Passi:**
  - `fine` Riconoscimento · Con quali parole si ammette che è finita?
  - `ricordo` Ricordo · Quale momento condiviso torna, e perché proprio quello?
  - `lascito` Lascito · Che cosa resta a chi rimane: un oggetto, un compito, un perdono?
  - `taciuto` Non detto · Che cosa chi parla non riesce a dire?
  - `congedo` Congedo · Qual è l'ultimo gesto?
- **Tecniche:** sottrazione, parole semplici, dettagli concreti, silenzi.
- **Varianti:** in punto di morte; separazione per scelta; addio che solo uno dei due sa essere tale.
- **Rischi:** dire tutto; un morente troppo eloquente.
- **Esempi:** Rick in *Casablanca*; Boromir; Roy Batty in *Blade Runner*.
- **Tappe:** v5 v8 v12 · p1 p11 p31 · g6 g11 g15 · h3 h6 h8 · w5 w7 · t1 t3 · k4

#### `mentore` · Discorso del mentore
- **Funzione:** cambiare il modo in cui il protagonista vede il problema.
- **Posizione:** nel momento del dubbio, prima di una prova. Il senso pieno può emergere molto più tardi.
- **Fuori posto:** dopo la prova non aiuta più: diventa un rimprovero o una confessione.
- **Passi:**
  - `dubbio` Dubbio · Quale domanda pone, o evita, l'allievo?
  - `rovesciamento` Nuovo sguardo · Quale aspetto del problema non aveva considerato?
  - `limite` Limite · Che cosa il mentore non sa, o non vuole dire?
  - `frase` Frase da ricordare · Quale frase potrà tornare più avanti, con un altro significato?
- **Tecniche:** dialogo e non monologo, domande, esempi indiretti.
- **Varianti:** ruoli invertiti (è l'allievo a sostenere il maestro); mentore in errore.
- **Rischi:** fornire la soluzione; parlare per proverbi.
- **Esempi:** Gandalf a Moria; Sam a Osgiliath, nel film.
- **Tappe:** v4 v7 · p12 p14 · g7 g12 · h4 · w3 w5 · t2 · k2

#### `reclutamento` · Reclutamento
- **Funzione:** convincere qualcuno a varcare una soglia.
- **Posizione:** dopo che il disagio del protagonista è stato mostrato e prima della sua decisione.
- **Fuori posto:** a storia avanzata, rivolto a un nemico o a chi aveva già rifiutato, misura quanto sono cambiati i rapporti.
- **Passi:**
  - `disagio` Disagio · Quale inquietudine di chi ascolta viene nominata?
  - `rivelazione` Rivelazione parziale · Che cosa si rivela, e che cosa si tace?
  - `prezzo` Prezzo · Che cosa costa accettare?
  - `bivio` Bivio · Quali sono le due strade, e quando scade la scelta?
- **Tecniche:** informazioni incomplete, attenzione alla persona, chiusura su una domanda.
- **Rischi:** spiegare tutto il mondo narrativo; un sì immediato.
- **Esempi:** Morpheus in *Matrix*.
- **Tappe:** v2 v3 v4 · p9 p10 · g4 g5 · h2 h3 · w2 · t1

#### `dichiarazione` · Dichiarazione d'amore
- **Funzione:** esporsi a un possibile rifiuto.
- **Posizione:** quando tacere costa ormai più che parlare; di solito dopo un ostacolo o una separazione.
- **Fuori posto:** troppo presto crea squilibrio fra i due; troppo tardi, a chi non può più ascoltare, diventa un addio.
- **Passi:**
  - `occasione` Occasione · Perché proprio adesso?
  - `dettagli` Dettagli · Che cosa ha notato dell'altro che nessuno nota?
  - `ammissione` Ammissione · Qual è la frase più difficile da dire?
  - `attesa` Attesa · Che cosa accade nel silenzio dopo?
- **Tecniche:** esitazioni, correzioni, particolari quotidiani.
- **Rischi:** aggettivi generici; una risposta scontata.
- **Esempi:** il finale di *Harry, ti presento Sally…*
- **Tappe:** v9 v11 v12 · p31 · g9 g14 · h5 h8 · w4 w7 · t2 t3 · k3 k4

#### `invettiva` · Invettiva
- **Funzione:** rompere un rapporto o smascherare qualcuno.
- **Posizione:** quando la tensione accumulata trova un pretesto, spesso minimo.
- **Fuori posto:** in apertura, senza antefatti, il lettore parteggia per chi viene accusato, e si può poi smentirlo.
- **Passi:**
  - `innesco` Innesco · Quale fatto, anche piccolo, fa scattare l'accusa?
  - `accuse` Accuse · Quali colpe, dalla meno grave alla più grave?
  - `colpo` Colpo · Quale verità non si potrà più ritirare?
  - `dopo` Dopo · Che cosa prova chi ha parlato, appena finito?
- **Tecniche:** «tu» ripetuto, accumulazione, climax, chiusa secca.
- **Rischi:** accuse tutte della stessa intensità; un bersaglio che non reagisce.
- **Esempi:** le *Catilinarie* di Cicerone.
- **Tappe:** v6 v8 v10 · p28 · g10 g11 · h6 · w5 · t2 · k3

### Gruppo C: rivelano chi parla

#### `antagonista` · Monologo dell'antagonista
- **Funzione:** esporre una logica coerente, che metta in difficoltà quella del protagonista.
- **Posizione:** nel confronto diretto, quando l'antagonista crede di avere il controllo.
- **Fuori posto:** in apertura, senza dire chi parla, il lettore può dargli ragione prima di sapere chi è.
- **Passi:**
  - `ragione` Ragione · In che cosa ha ragione?
  - `specchio` Specchio · Che cosa ha in comune con il protagonista?
  - `motivo` Motivo di parlare · Che cosa vuole ottenere parlando, invece di agire?
  - `incrinatura` Incrinatura · Quale parola tradisce la sua debolezza?
- **Tecniche:** calma, cortesia, argomenti verificabili, lessico preciso.
- **Rischi:** spiegare il piano; parlare solo per dare al protagonista il tempo di liberarsi.
- **Esempi:** il colonnello Jessep in *Codice d'onore*.
- **Tappe:** v8 v11 · p6 p16 p28 · g9 g10 g14 · h4 h6 · w3 w5 · t2 t3

#### `trauma` · Racconto del trauma
- **Funzione:** spiegare un personaggio attraverso un episodio passato.
- **Posizione:** in una pausa prima del pericolo, dopo che il comportamento da spiegare è già stato visto.
- **Fuori posto:** in apertura toglie il mistero ma crea attesa: il lettore sa ciò che gli altri personaggi ignorano.
- **Passi:**
  - `appiglio` Appiglio · Quale oggetto, domanda o cicatrice avvia il racconto?
  - `cronaca` Cronaca · Che cosa accadde, in ordine, senza commenti?
  - `dettaglio` Dettaglio · Quale particolare marginale è rimasto impresso?
  - `silenzio` Omissione · Che cosa viene saltato, e chi se ne accorge?
- **Tecniche:** tono piatto, numeri e orari, emozione trattenuta.
- **Rischi:** usare il trauma come giustificazione completa; un ascoltatore che commenta troppo.
- **Esempi:** Quint ne *Lo squalo*.
- **Tappe:** v7 v9 · p12 p27 · g7 g12 · h4 h5 · w4 w6 · t2 · k2 k3

#### `soliloquio` · Soliloquio
- **Funzione:** mostrare una decisione mentre si forma.
- **Posizione:** fra l'evento che impone la scelta e la scelta stessa.
- **Fuori posto:** dopo la decisione diventa giustificazione, e chi parla può mentire a se stesso.
- **Passi:**
  - `dilemma` Dilemma · Quali sono le due possibilità, entrambe costose?
  - `pro` Prima voce · Qual è l'argomento migliore per agire?
  - `contro` Seconda voce · Qual è l'argomento migliore per non agire?
  - `svolta` Svolta · Quale pensiero inatteso sposta l'equilibrio, o lo blocca?
- **Tecniche:** domande, interruzioni, ritorni sullo stesso punto; discorso diretto o indiretto libero.
- **Rischi:** riassumere la trama; un pensiero troppo ordinato.
- **Esempi:** Amleto.
- **Tappe:** v3 v7 v11 · p10 p25 · g5 g12 · h2 h3 h7 · w2 w6 · t1 t2 t3 · k3

### Fuori dai gruppi: `libero` · Discorso libero
Solo domande comuni e stesura. Nessuna posizione consigliata.

### Nota finale della scheda
«Prova a togliere il discorso dalla scena: se non cambia nulla, forse non serve. La frase più forte sta di solito alla fine, seguita da un'azione.»

## Da non fare

- Nessun punteggio, percentuale di completamento o giudizio sul testo.
- Nessuna generazione automatica e nessuna nuova voce in «Copia per l'AI».
- Nessuna citazione testuale da libri o film: solo i titoli indicati.
- Nessuna modifica a `src/orbis-lettore.js`, che è generato da un altro repository.

## Prove da aggiungere in `test/prove.py`

1. Scheda assente di norma, presente dopo l'attivazione, conservata dopo la ricarica.
2. Creazione di un discorso, risposte, stesura; i dati restano dopo la ricarica e dopo esportazione e reimportazione JSON.
3. Cambio di tipo e ritorno: le risposte ricompaiono.
4. «Porta le risposte nella stesura» non cancella il testo esistente.
5. «Aggiungi in fondo alla scena» conserva il testo della scena e si può annullare.
6. Con il viaggio dell'eroe e tipo `battaglia` compaiono le tappe v7, v8, v11 e le scene assegnate; una tappa rinominata mostra il nuovo nome; con schema libero non ci sono errori.
7. Un addio nella prima scena non produce segnalazioni in «Controlli».
8. Eliminando la scena o il personaggio il discorso resta; «Annulla» ripristina il collegamento.
9. Un progetto della 1.6 si apre senza errori; un tipo sconosciuto e `risposte` non valide vengono gestiti.
10. Coerenza dei contenuti: ogni id di tappa citato esiste negli schemi; i passi di un tipo non hanno chiavi doppie.
11. Cerca e sostituisci trova un testo nella stesura.
12. Schermo stretto: nessuno scorrimento orizzontale.

Tutte le prove esistenti devono restare superate.

## Documentazione e versione

Aggiorna le Istruzioni interne, il README (funzioni, tabella dei sorgenti, limite sulle versioni precedenti) e porta `VERSIONE` a 1.7.
