/* ---------- Contenuti della scheda «Discorsi» ----------
   Solo testi: la logica è in app.js. La classificazione è una sintesi di lavoro, non una tassonomia ufficiale.
   Le chiavi dei tipi e dei passi sono salvate nei progetti («battaglia.pericolo»): non vanno cambiate.
   «tappe» usa gli id delle tappe predefinite in app.js; nei testi, *…* è il corsivo. */
// [chiave, nome, domanda]
const DISCORSI_COMUNI = [
  ['cambia', 'Che cosa cambia', 'Che cosa è diverso, nella storia o in chi ascolta, quando il discorso finisce?'],
  ['resistenza', 'Resistenza', 'Che cosa pensa o teme chi ascolta, prima che il discorso cominci?'],
  ['rischio', 'Rischio', 'Che cosa mette in gioco, di suo, chi parla?'],
  ['immagine', 'Immagine concreta', 'Quale oggetto, luogo o ricordo può sostituire una parola astratta come «onore» o «libertà»?']
];
const DISCORSI_TIPI = {
  battaglia: {
    nome: 'Esortazione prima della battaglia',
    funzione: 'trasformare la paura in azione.',
    posizione: 'subito prima dello scontro, quando l’esito è incerto e non si può più tornare indietro. Dopo il discorso, l’azione parte senza altre scene intermedie.',
    fuori: 'dopo la battaglia, o ricordato da un superstite, diventa ironico o tragico, perché il lettore ne conosce il prezzo.',
    passi: [
      ['identita', 'Appello', 'Con quale nome chi parla chiama chi ascolta, e che cosa li unisce?'],
      ['pericolo', 'Pericolo ammesso', 'Quale verità sfavorevole viene detta apertamente?'],
      ['posta', 'Posta in gioco', 'Che cosa va perduto se nessuno combatte?'],
      ['ordine', 'Ordine finale', 'Quale gesto preciso segue l’ultima parola?']
    ],
    tecniche: 'anafora, imperativi, prima persona plurale, frasi sempre più brevi.',
    varianti: 'rinvio (la sconfitta verrà, ma non oggi); accettazione della morte (nessuna promessa di vittoria); i pochi (l’inferiorità numerica diventa un privilegio).',
    rischi: 'promettere una vittoria certa; parlare a soldati già convinti.',
    esempi: 'Théoden ai Campi del Pelennor; *Enrico V*, discorso di San Crispino.',
    tappe: ['v7', 'v8', 'v11', 'p15', 'p16', 'g13', 'g14', 'h4', 'w6', 'w7', 't2', 't3']
  },
  motivazionale: {
    nome: 'Motivazionale',
    funzione: 'ridare fiducia a chi sta per rinunciare.',
    posizione: 'dopo una sconfitta e prima del nuovo tentativo.',
    fuori: 'prima di ogni difficoltà rivela un personaggio che ha paura, o che vende qualcosa.',
    passi: [
      ['diagnosi', 'Diagnosi', 'Qual è la situazione, detta senza attenuarla?'],
      ['esperienza', 'Esperienza', 'Quale fallimento proprio racconta chi parla?'],
      ['principio', 'Principio', 'Che cosa ne ha imparato, in una frase?'],
      ['scelta', 'Scelta', 'Quale decisione resta a chi ascolta?']
    ],
    tecniche: 'passaggio da «voi» a «noi», esempi minimi, una metafora sola portata fino in fondo.',
    rischi: 'massime generiche; un cambiamento di umore troppo rapido in chi ascolta.',
    esempi: 'il discorso dello spogliatoio in *Ogni maledetta domenica*.',
    tappe: ['v6', 'v7', 'v10', 'p13', 'p25', 'g10', 'g12', 'g13', 'h4', 'h6', 'w5', 'w6', 't2', 'k2']
  },
  rivolta: {
    nome: 'Chiamata alla rivolta',
    funzione: 'trasformare una folla passiva in un gruppo che agisce.',
    posizione: 'quando l’ingiustizia è già stata mostrata al lettore e manca solo chi la nomini.',
    fuori: 'in apertura, prima che si conosca l’ingiustizia, lascia il dubbio se chi parla sia un liberatore o un demagogo.',
    passi: [
      ['ingiustizia', 'Ingiustizia', 'Quale fatto, visto da tutti, nessuno ha ancora nominato?'],
      ['responsabile', 'Responsabile', 'Chi ne risponde?'],
      ['crepa', 'Crepa', 'Che cosa prova che quel potere può cadere?'],
      ['azione', 'Azione', 'Che cosa deve fare la folla, adesso?']
    ],
    tecniche: 'domande retoriche, antitesi, ripetizione che la folla può riprendere.',
    rischi: 'enunciare il tema del libro; una folla che reagisce tutta allo stesso modo.',
    esempi: 'il finale de *Il grande dittatore*; *Quinto potere*.',
    tappe: ['v5', 'v10', 'p9', 'p10', 'g6', 'g14', 'h3', 'h7', 'w4', 't2', 't3', 'k3']
  },
  elogio: {
    nome: 'Elogio funebre',
    funzione: 'dare un senso a una morte e ricomporre chi resta.',
    posizione: 'dopo la perdita, nella pausa che precede la ripresa dell’azione.',
    fuori: 'in apertura presenta il morto come centro assente della storia; pronunciato per un vivo, crea inquietudine o commedia.',
    passi: [
      ['ritratto', 'Ritratto', 'Quale gesto piccolo e vero descrive il morto?'],
      ['perdita', 'Perdita', 'Che cosa non accadrà più?'],
      ['ombra', 'Ombra', 'Quale difetto o conflitto si può ammettere?'],
      ['eredita', 'Eredità', 'Che cosa passa ai vivi?']
    ],
    tecniche: 'aneddoto, passaggio dall’imperfetto al presente, tono basso.',
    varianti: 'elogio manipolatorio (lodare per spingere all’azione); elogio reticente (ciò che viene taciuto conta più del resto).',
    rischi: 'santificare il morto; dire al lettore che cosa deve provare.',
    esempi: 'Antonio nel *Giulio Cesare*; Pericle in Tucidide.',
    tappe: ['v8', 'v9', 'v10', 'p8', 'g11', 'g12', 'h6', 'w5', 't2', 't3', 'k4']
  },
  arringa: {
    nome: 'Arringa',
    funzione: 'ottenere un giudizio da chi ha il potere di decidere.',
    posizione: 'dopo che le prove sono note al lettore e prima del verdetto.',
    fuori: 'in apertura, il resto del romanzo diventa la verifica di ciò che è stato sostenuto.',
    passi: [
      ['esordio', 'Esordio', 'Come si guadagna l’ascolto di chi giudica?'],
      ['fatti', 'Narrazione', 'In quale ordine conviene raccontare i fatti?'],
      ['prove', 'Prove', 'Qual è la prova decisiva?'],
      ['confutazione', 'Confutazione', 'Qual è l’argomento avversario più forte, e come si risponde?'],
      ['perorazione', 'Perorazione', 'Che cosa si chiede, con precisione?']
    ],
    tecniche: 'ordine logico, concessioni parziali, emozione riservata alla chiusa.',
    rischi: 'introdurre qui un fatto decisivo che il lettore non poteva conoscere, soprattutto in un giallo.',
    esempi: 'Atticus Finch ne *Il buio oltre la siepe*.',
    tappe: ['v11', 'p24', 'p27', 'p28', 'g14', 'h6', 'h7', 'w7', 't3', 'k3']
  },
  addio: {
    nome: 'Addio',
    funzione: 'chiudere un legame o una vita.',
    posizione: 'poco prima della separazione, quando è già inevitabile. Meglio se chi parla ha poco tempo.',
    fuori: 'come incipit pone subito due domande, chi se ne va e perché, e il romanzo può rispondere a ritroso.',
    passi: [
      ['fine', 'Riconoscimento', 'Con quali parole si ammette che è finita?'],
      ['ricordo', 'Ricordo', 'Quale momento condiviso torna, e perché proprio quello?'],
      ['lascito', 'Lascito', 'Che cosa resta a chi rimane: un oggetto, un compito, un perdono?'],
      ['taciuto', 'Non detto', 'Che cosa chi parla non riesce a dire?'],
      ['congedo', 'Congedo', 'Qual è l’ultimo gesto?']
    ],
    tecniche: 'sottrazione, parole semplici, dettagli concreti, silenzi.',
    varianti: 'in punto di morte; separazione per scelta; addio che solo uno dei due sa essere tale.',
    rischi: 'dire tutto; un morente troppo eloquente.',
    esempi: 'Rick in *Casablanca*; Boromir; Roy Batty in *Blade Runner*.',
    tappe: ['v5', 'v8', 'v12', 'p1', 'p11', 'p31', 'g6', 'g11', 'g15', 'h3', 'h6', 'h8', 'w5', 'w7', 't1', 't3', 'k4']
  },
  mentore: {
    nome: 'Discorso del mentore',
    funzione: 'cambiare il modo in cui il protagonista vede il problema.',
    posizione: 'nel momento del dubbio, prima di una prova. Il senso pieno può emergere molto più tardi.',
    fuori: 'dopo la prova non aiuta più: diventa un rimprovero o una confessione.',
    passi: [
      ['dubbio', 'Dubbio', 'Quale domanda pone, o evita, l’allievo?'],
      ['rovesciamento', 'Nuovo sguardo', 'Quale aspetto del problema non aveva considerato?'],
      ['limite', 'Limite', 'Che cosa il mentore non sa, o non vuole dire?'],
      ['frase', 'Frase da ricordare', 'Quale frase potrà tornare più avanti, con un altro significato?']
    ],
    tecniche: 'dialogo e non monologo, domande, esempi indiretti.',
    varianti: 'ruoli invertiti (è l’allievo a sostenere il maestro); mentore in errore.',
    rischi: 'fornire la soluzione; parlare per proverbi.',
    esempi: 'Gandalf a Moria; Sam a Osgiliath, nel film.',
    tappe: ['v4', 'v7', 'p12', 'p14', 'g7', 'g12', 'h4', 'w3', 'w5', 't2', 'k2']
  },
  reclutamento: {
    nome: 'Reclutamento',
    funzione: 'convincere qualcuno a varcare una soglia.',
    posizione: 'dopo che il disagio del protagonista è stato mostrato e prima della sua decisione.',
    fuori: 'a storia avanzata, rivolto a un nemico o a chi aveva già rifiutato, misura quanto sono cambiati i rapporti.',
    passi: [
      ['disagio', 'Disagio', 'Quale inquietudine di chi ascolta viene nominata?'],
      ['rivelazione', 'Rivelazione parziale', 'Che cosa si rivela, e che cosa si tace?'],
      ['prezzo', 'Prezzo', 'Che cosa costa accettare?'],
      ['bivio', 'Bivio', 'Quali sono le due strade, e quando scade la scelta?']
    ],
    tecniche: 'informazioni incomplete, attenzione alla persona, chiusura su una domanda.',
    rischi: 'spiegare tutto il mondo narrativo; un sì immediato.',
    esempi: 'Morpheus in *Matrix*.',
    tappe: ['v2', 'v3', 'v4', 'p9', 'p10', 'g4', 'g5', 'h2', 'h3', 'w2', 't1']
  },
  dichiarazione: {
    nome: 'Dichiarazione d’amore',
    funzione: 'esporsi a un possibile rifiuto.',
    posizione: 'quando tacere costa ormai più che parlare; di solito dopo un ostacolo o una separazione.',
    fuori: 'troppo presto crea squilibrio fra i due; troppo tardi, a chi non può più ascoltare, diventa un addio.',
    passi: [
      ['occasione', 'Occasione', 'Perché proprio adesso?'],
      ['dettagli', 'Dettagli', 'Che cosa ha notato dell’altro che nessuno nota?'],
      ['ammissione', 'Ammissione', 'Qual è la frase più difficile da dire?'],
      ['attesa', 'Attesa', 'Che cosa accade nel silenzio dopo?']
    ],
    tecniche: 'esitazioni, correzioni, particolari quotidiani.',
    rischi: 'aggettivi generici; una risposta scontata.',
    esempi: 'il finale di *Harry, ti presento Sally…*',
    tappe: ['v9', 'v11', 'v12', 'p31', 'g9', 'g14', 'h5', 'h8', 'w4', 'w7', 't2', 't3', 'k3', 'k4']
  },
  invettiva: {
    nome: 'Invettiva',
    funzione: 'rompere un rapporto o smascherare qualcuno.',
    posizione: 'quando la tensione accumulata trova un pretesto, spesso minimo.',
    fuori: 'in apertura, senza antefatti, il lettore parteggia per chi viene accusato, e si può poi smentirlo.',
    passi: [
      ['innesco', 'Innesco', 'Quale fatto, anche piccolo, fa scattare l’accusa?'],
      ['accuse', 'Accuse', 'Quali colpe, dalla meno grave alla più grave?'],
      ['colpo', 'Colpo', 'Quale verità non si potrà più ritirare?'],
      ['dopo', 'Dopo', 'Che cosa prova chi ha parlato, appena finito?']
    ],
    tecniche: '«tu» ripetuto, accumulazione, climax, chiusa secca.',
    rischi: 'accuse tutte della stessa intensità; un bersaglio che non reagisce.',
    esempi: 'le *Catilinarie* di Cicerone.',
    tappe: ['v6', 'v8', 'v10', 'p28', 'g10', 'g11', 'h6', 'w5', 't2', 'k3']
  },
  antagonista: {
    nome: 'Monologo dell’antagonista',
    funzione: 'esporre una logica coerente, che metta in difficoltà quella del protagonista.',
    posizione: 'nel confronto diretto, quando l’antagonista crede di avere il controllo.',
    fuori: 'in apertura, senza dire chi parla, il lettore può dargli ragione prima di sapere chi è.',
    passi: [
      ['ragione', 'Ragione', 'In che cosa ha ragione?'],
      ['specchio', 'Specchio', 'Che cosa ha in comune con il protagonista?'],
      ['motivo', 'Motivo di parlare', 'Che cosa vuole ottenere parlando, invece di agire?'],
      ['incrinatura', 'Incrinatura', 'Quale parola tradisce la sua debolezza?']
    ],
    tecniche: 'calma, cortesia, argomenti verificabili, lessico preciso.',
    rischi: 'spiegare il piano; parlare solo per dare al protagonista il tempo di liberarsi.',
    esempi: 'il colonnello Jessep in *Codice d’onore*.',
    tappe: ['v8', 'v11', 'p6', 'p16', 'p28', 'g9', 'g10', 'g14', 'h4', 'h6', 'w3', 'w5', 't2', 't3']
  },
  trauma: {
    nome: 'Racconto del trauma',
    funzione: 'spiegare un personaggio attraverso un episodio passato.',
    posizione: 'in una pausa prima del pericolo, dopo che il comportamento da spiegare è già stato visto.',
    fuori: 'in apertura toglie il mistero ma crea attesa: il lettore sa ciò che gli altri personaggi ignorano.',
    passi: [
      ['appiglio', 'Appiglio', 'Quale oggetto, domanda o cicatrice avvia il racconto?'],
      ['cronaca', 'Cronaca', 'Che cosa accadde, in ordine, senza commenti?'],
      ['dettaglio', 'Dettaglio', 'Quale particolare marginale è rimasto impresso?'],
      ['silenzio', 'Omissione', 'Che cosa viene saltato, e chi se ne accorge?']
    ],
    tecniche: 'tono piatto, numeri e orari, emozione trattenuta.',
    rischi: 'usare il trauma come giustificazione completa; un ascoltatore che commenta troppo.',
    esempi: 'Quint ne *Lo squalo*.',
    tappe: ['v7', 'v9', 'p12', 'p27', 'g7', 'g12', 'h4', 'h5', 'w4', 'w6', 't2', 'k2', 'k3']
  },
  soliloquio: {
    nome: 'Soliloquio',
    funzione: 'mostrare una decisione mentre si forma.',
    posizione: 'fra l’evento che impone la scelta e la scelta stessa.',
    fuori: 'dopo la decisione diventa giustificazione, e chi parla può mentire a se stesso.',
    passi: [
      ['dilemma', 'Dilemma', 'Quali sono le due possibilità, entrambe costose?'],
      ['pro', 'Prima voce', 'Qual è l’argomento migliore per agire?'],
      ['contro', 'Seconda voce', 'Qual è l’argomento migliore per non agire?'],
      ['svolta', 'Svolta', 'Quale pensiero inatteso sposta l’equilibrio, o lo blocca?']
    ],
    tecniche: 'domande, interruzioni, ritorni sullo stesso punto; discorso diretto o indiretto libero.',
    rischi: 'riassumere la trama; un pensiero troppo ordinato.',
    esempi: 'Amleto.',
    tappe: ['v3', 'v7', 'v11', 'p10', 'p25', 'g5', 'g12', 'h2', 'h3', 'h7', 'w2', 'w6', 't1', 't2', 't3', 'k3']
  },
  libero: {nome: 'Discorso libero', passi: [], tappe: []}
};
// gruppi del menu Tipo; «libero» resta fuori
const DISCORSI_GRUPPI = [
  ['A un gruppo', ['battaglia', 'motivazionale', 'rivolta', 'elogio', 'arringa']],
  ['A una persona', ['addio', 'mentore', 'reclutamento', 'dichiarazione', 'invettiva']],
  ['Rivelano chi parla', ['antagonista', 'trauma', 'soliloquio']]
];
const DISCORSI_NOTA = 'Prova a togliere il discorso dalla scena: se non cambia nulla, forse non serve. La frase più forte sta di solito alla fine, seguita da un’azione.';
