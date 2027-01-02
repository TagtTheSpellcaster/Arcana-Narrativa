# Arcana Narrativa

Pianificazione e stesura di racconti e romanzi. App web in un solo file HTML: nessuna dipendenza esterna, nessun server applicativo. Nessun dato viene inviato in rete, a meno che non si attivi il Collaboratore (facoltativo). Il numero di versione è nel file `VERSIONE`.

## Funzioni
- **Progetto**: forma (dal micro-racconto al romanzo epico, con lunghezza indicativa), genere, premessa, tema, lunghezza prevista. I **capitoli** esistono solo se la forma è un romanzo; racconti e novelette sono una sequenza di scene senza capitoli.
- **Trama**: viaggio dell'eroe, 31 funzioni di Propp, Save the Cat!, Story Circle, 7 punti di Dan Wells, tre atti, Kishōtenketsu o schema libero, ciascuno con una breve spiegazione; tappe modificabili. «Save the Cat!» è un marchio dei rispettivi titolari; il progetto non è affiliato.
- **Spunti per cominciare** (in Progetto): 80 idee originali divise in dieci generi, ciascuna con seme, gancio, incipit e semina, più combinazioni casuali di personaggio, luogo ed evento. Offline, senza AI.
- **Fiocco di neve** (in Trama, facoltativo): i dieci passi del metodo di Randy Ingermanson, affiancati a qualsiasi schema. Le spiegazioni sono riformulate; il progetto non è affiliato all'autore.
- **Scene**: il testo è subito in vista; la scheda della scena si apre con un clic e l’app ricorda se lasciarla aperta. Sintesi, tappa, stato, luogo, linea narrativa, personaggi presenti, punto di vista, testo in Markdown con barra di formattazione, note di revisione.
- **Sinonimi e contrari** in italiano, offline, a fianco del testo.
- **Personaggi**: desiderio, bisogno, difetto, arco, voce, relazioni, sfere d'azione (Propp), archetipi (Vogler).
- Schede avanzate, attivabili per progetto e singolarmente:
- **Copia per l'AI** (scheda Scene): copia negli appunti un'istruzione e il testo selezionato (o la scena intera) da incollare in un'app AI; nessuna connessione, nessuna chiave API.
- **Collaboratore** (facoltativo): pannello laterale per lavorare con Claude, ChatGPT, Gemini o i modelli di OpenRouter sul testo della scena, con una propria chiave API. Si sceglie che cosa inviare; le modifiche arrivano come proposte da accettare, scartare o salvare come commento. Vedi [Collaboratore](#collaboratore).
- **Proposte di nomi** per personaggi e luoghi (reali, verosimili, fantasy, fantascienza; 22 lingue), dal motore in `src/nomi-motore.js`, derivato da Officina dei Nomi; caricato solo alla prima richiesta. Genera anche personaggi completi (nome, descrizione, ruolo, desiderio, bisogno, difetto, arco, voce, relazioni, note, sfera e archetipo) e luoghi, e completa o rigenera i singoli campi.
- **Luoghi** annidabili (dal continente allo scomparto, con via, piazza, viale e strada), divisi in geografici ed edifici/interni/veicoli; le collocazioni insolite chiedono conferma, senza blocchi. **Oggetti**.
- **Relazioni** fra personaggi, luoghi e oggetti, predefinite (parentela, rapporti, possesso, posizione) o libere, con scena e nota; posizioni calcolate in qualsiasi punto dell'elenco.
- **Lettura**: indice laterale con capitoli (apribili) e scene, barra di spostamento in fondo, testo continuo impaginato, scelta del carattere e del corpo, riordino delle scene, commenti a margine.
- **Cerca e sostituisci** in tutte le scene o in tutto il progetto, con scelta delle singole occorrenze.
- **Modalità concentrazione**: solo il testo, a tutto schermo.
- **Controlli** sulla struttura.
- **Cronologia** (scheda avanzata): la **fabula**, cioè i fatti nell’ordine in cui accadono (deciso a mano, con data facoltativa), ciascuno collegato alle scene che lo raccontano; il confronto con l’**intreccio**, con linee che mostrano dove il racconto torna indietro, anticipa o tace; scene, fatti e relazioni insieme in ordine di tempo, secondo un campo «Quando» (date riconosciute, oppure testo con numeri in ordine naturale).
- **Mondo** (scheda avanzata): voci libere (magia, fazioni, culture…) raggruppate per categoria.
- **Ganci e semine** (scheda avanzata): domande in sospeso e dettagli da riprendere, con la scena in cui si aprono e quella in cui si chiudono; quelli rimasti aperti compaiono in Controlli.
- **Discorsi** (scheda avanzata): domande guida e posizione consigliata per il discorso di un personaggio, in 13 tipi (esortazione, addio, arringa, soliloquio…) più uno libero; le tappe adatte sono quelle dello schema del progetto. La stesura si può accodare al testo di una scena. Nessuna generazione e nessun giudizio sul testo.
- **Dialogo** (riquadro facoltativo della scheda Scene): sopra il testo, voce e desiderio dei personaggi in scena, presi dalle loro schede, e alcune domande. Le Istruzioni hanno una sezione sulla scrittura dei dialoghi.
- **Orbis Fictus** (nella scheda Mondo): consultazione in sola lettura di un mondo creato con Orbis Fictus (file `.orbis.json`), con ricerca, filtro per tipo e relazioni. Se il mondo definisce dei calendari, le date usano i nomi dei mesi; inizio e fine compaiono anche negli altri calendari, compresi quelli lunari. Se il mondo ha una settimana, le date complete ne indicano il giorno; le festività compaiono nelle voci collegate e, tutte insieme, nella testata.
- **Stampa / PDF** della Lettura (senza barre, indice e commenti; un capitolo per pagina); il PDF si ottiene dalla stampa del browser.
- **Importa personaggi** da un altro progetto JSON (o dall'esportazione di Officina dei Nomi), con scelta dei personaggi e segnalazione dei nomi già presenti.
- **Importa testo** da file .md/.txt o incollato, diviso in scene sugli stacchi o sui titoli `#` (nei romanzi anche in capitoli).
- **Avanzamento**: parole totali rispetto alla lunghezza prevista, parole di oggi rispetto a un obiettivo giornaliero facoltativo, ultimi sette giorni.
- **Annulla** dopo un'eliminazione (finché non si fa un'altra modifica) e interruttore per la correzione ortografica del browser.
- **Menu** in alto: nuovo progetto, apertura di un JSON, esportazioni, stampa e tema. Nella barra restano il progetto aperto, «Salva JSON», «Collega file», «Cerca», «Collaboratore» e «Istruzioni».
- Tema chiaro e scuro, istruzioni interne (cinque passi per cominciare, il resto in sezioni richiudibili), salvataggio JSON, esportazione Markdown e Word (.docx), conteggio in parole, battute e cartelle (1.800 battute).

## Uso
La procedura tipica è Progetto, Trama, Scene, Personaggi, Luoghi, Oggetti, Relazioni, Lettura, Controlli, ma l'ordine è libero. Il pulsante «Istruzioni» descrive le funzioni e contiene alcuni suggerimenti di scrittura.

| Scorciatoia | Azione |
|---|---|
| Ctrl+B, Ctrl+I, Ctrl+U | Grassetto, corsivo, sottolineato |
| Ctrl+Alt+S | Sinonimi e contrari (scheda Scene) |
| Ctrl+Maiusc+F | Cerca e sostituisci |
| Ctrl+Alt+F | Modalità concentrazione (scheda Scene) |
| Ctrl+Alt+M | Commenta la selezione (Lettura) |

Il Markdown supportato è un sottoinsieme; `<u>testo</u>` (sottolineato) e `==testo==` (evidenziato) non sono Markdown standard e altri programmi potrebbero mostrarli come testo.

## Salvataggio automatico su file
«Collega file» associa un file JSON al progetto e lo aggiorna a ogni modifica. Usa la File System Access API: è disponibile in Chrome e nei browser derivati su computer, non in Firefox né Safari, dove il pulsante non compare. Non funziona nelle anteprime incorporate in altre pagine. Dopo la riapertura il browser può chiedere di confermare il permesso. Un file modificato altrove non viene sovrascritto senza conferma. Il salvataggio con cartelle sincronizzate non è stato provato.

## Consultare un mondo di Orbis Fictus
Nella scheda «Mondo», sezione «Orbis Fictus», si collega un file `.orbis.json`. Arcana Narrativa lo legge soltanto. Dove c'è la File System Access API lo rilegge al ritorno sulla finestra, se è cambiato; altrove conserva una copia e ne mostra la data. Se il file non è più leggibile resta consultabile l'ultima copia valida.

Il collegamento è in un database IndexedDB separato (`arcana-narrativa-mondi`), con chiave l'id del progetto: il formato dei progetti non cambia e il collegamento non segue il progetto su altri dispositivi.

`src/orbis-lettore.js` è generato dal repository di Orbis Fictus e non va modificato a mano. Per aggiornarlo, da quel repository:

    python3 build.py --lettore ../Arcana-Narrativa/src/orbis-lettore.js

## Collaboratore
È spento finché non si inserisce una chiave API del servizio scelto. L'uso si paga al servizio. Le richieste vanno direttamente dal browser al servizio; una regola nella pagina (Content-Security-Policy) blocca i collegamenti via script verso altri indirizzi.

| Servizio | Dove si crea la chiave | Protocollo | Da sapere |
|---|---|---|---|
| Claude | [Claude Console](https://platform.claude.com/settings/keys) | Messages | Opus 5.6 richiede che Anthropic conservi i dati per 30 giorni; le organizzazioni senza conservazione (ZDR) possono non poterlo usare, e alcune non ammettono richieste dal browser. Se un controllo di sicurezza ferma una richiesta può completarla un altro modello Claude (`fallbacks`) |
| ChatGPT | [OpenAI](https://platform.openai.com/api-keys) | Responses | Chiave separata dall'abbonamento a ChatGPT |
| Gemini | [Google AI Studio](https://aistudio.google.com/api-keys) | Interactions | Con il piano gratuito i testi possono servire a migliorare i prodotti Google; per le app offerte in Europa i [termini](https://ai.google.dev/gemini-api/terms) chiedono il piano a pagamento |
| OpenRouter | [OpenRouter](https://openrouter.ai/settings/keys) | Responses | Modelli di molte aziende, con il nome da scrivere. I testi passano da un intermediario; si chiedono solo fornitori che non li raccolgono (`data_collection: deny`) |

- **Chiavi**: una per servizio; restano fino alla chiusura della scheda o, a scelta, nel browser. Non entrano nei progetti, nelle esportazioni e nelle copie. Usare una chiave in una pagina web comporta un rischio: conviene crearne una apposita, con limite di spesa e, dove si può, scadenza. Una chiave ricordata è leggibile dalle altre pagine pubblicate sullo stesso dominio.
- **Testi**: parte solo ciò che è spuntato nel pannello; «Mostra il testo che verrà inviato» lo fa vedere per intero. A ChatGPT e Gemini si chiede di non conservare la conversazione (`store: false`); i registri contro gli abusi seguono le regole di ciascun servizio.
- **Conversazioni**: separate per progetto e servizio (per ChatGPT, Gemini e OpenRouter anche per modello), solo in memoria; si perdono ricaricando la pagina. Un servizio non riceve ciò che è stato inviato a un altro.
- **Costi**: la cifra mostrata è una stima, tranne con OpenRouter, che comunica il costo. Modelli e prezzi sono in `src/servizi-ai.js` e vanno aggiornati a mano.
- **Limiti**: le proposte riguardano solo il testo delle scene, non schede né trama.
- **Aggiungere un servizio**: una voce in `COLL_SERVIZI` e il suo indirizzo nella Content-Security-Policy di `src/index.html`.

## Requisiti
Browser recente. Il dizionario richiede `DecompressionStream` (presente in Chrome e Chromium attuali).

## Sorgenti

| Percorso | Contenuto |
|---|---|
| `src/` | `index.html` (struttura e istruzioni), `stile.css`, `app.js`, `orbis.js` (consultazione di Orbis Fictus), `orbis-lettore.js` (generato), `discorsi.js` (contenuti della scheda Discorsi), `spunti.js` (spunti e passi del fiocco di neve), `collaboratore.js` (pannello AI), `servizi-ai.js` (formati, modelli e prezzi dei servizi AI), `sw.js`, manifest, icone |
| `dati/sinonimi/` | dizionario di LibreOffice, non modificato, con il suo README |
| `dati/contrari/` | estratto del Wikizionario; la pulizia è in `build.py` |
| `dati/caratteri/` | file `woff2` dei pacchetti Fontsource 5.3.1, con le licenze, e `caratteri.css` |
| `strumenti/estrai_contrari.py` | rigenera l'estratto dei contrari (scarica i dati da kaikki.org) |
| `test/prove.py` | prove automatiche |
| `build.py` | compone tutto in `docs/` |
| `SITO` | indirizzo pubblico del sito, per i meta tag delle anteprime |
| `src/og-image.png` | immagine dell'anteprima sui social |
| `docs/` | **file generati**: l'app pronta. Non modificarli a mano |

## Modificare l'app

    python3 build.py           # solo libreria standard di Python 3
    python3 test/prove.py      # richiede Playwright con Chromium
    python3 test/prove.py coll # solo le prove con «coll» nel nome

Le prove del Collaboratore usano risposte simulate: non servono chiavi e non si spende nulla. Per le prove, la prima volta:

    pip install playwright
    playwright install chromium

Per una nuova versione cambiare il numero in `VERSIONE` ed eseguire di nuovo `build.py`: il numero viene riportato nell'app e nella cache di `sw.js`. Includere `docs/` nel commit.

L'anteprima sui social usa `src/og-image.png` (1200×630, copiata in `docs/`) e l'indirizzo assoluto scritto nel file `SITO`; senza quel file `build.py` non scrive i meta tag `og:`. Dopo la pubblicazione le anteprime già memorizzate dai social si aggiornano con i loro strumenti di verifica (per esempio il Debugger di Facebook).

## Uso senza compilare
Basta `docs/index.html`, aperto in Chrome.

## Pubblicazione
In GitHub: Settings → Pages → «Deploy from a branch», ramo principale, cartella `/docs`. Aprire l'indirizzo con Chrome e scegliere «Installa». Dopo il primo caricamento funziona offline.

## Uso locale e Raspberry Pi
Dalla cartella del progetto:

    python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
    chromium --app=http://localhost:8080     # in un secondo terminale

Per una macchina dedicata: `chromium --kiosk http://localhost:8080`, con i due comandi in avvio automatico (il nome del comando del browser può variare con la distribuzione). Le prestazioni su Raspberry Pi non sono state provate.

Aprendo `index.html` direttamente dal disco l'app può funzionare, ma senza installazione né cache offline.

## Dati
I progetti sono salvati nel browser (IndexedDB), separatamente per ogni indirizzo. Cancellando i dati del sito si perdono: usare «Salva JSON» come copia e per passare a un altro dispositivo. Le copie automatiche (ogni 10 minuti, ultime 36 per progetto) restano anch'esse nel browser. Non tenere lo stesso progetto aperto in due schede.

I discorsi esistono dalla versione 1.7: aprendo e salvando il progetto con una versione precedente si perdono (lo stesso vale, prima della 1.9, per le caselle del fiocco di neve e, prima della 1.10, per ganci e semine e, prima della 1.14, per i collegamenti tra fatti della cronologia e scene), perché quelle versioni scartano i campi che non conoscono.

## Licenze
Il codice è distribuito con licenza **GPL-3.0-or-later** (vedi `LICENSE`). I contenuti di terzi incorporati nell'app mantengono le proprie licenze:

| Contenuto | Fonte | Licenza |
|---|---|---|
| Sinonimi | [Dizionario italiano di LibreOffice](https://github.com/LibreOffice/dictionaries/tree/master/it_IT), th_it_IT 5.1.1 (D. Volta, G. Zuliani, D. Prina, A. Pescetti, LibreItalia - M. Latini) | GPL-3 |
| Contrari | [Wikizionario italiano](https://it.wiktionary.org), estratto tramite [kaikki.org](https://kaikki.org) (wiktextract). Modifiche: solo i contrari, categorie grammaticali unite, voci anomale scartate | CC BY-SA 4.0 / GFDL |
| Caratteri Literata, Lora, Merriweather, EB Garamond, Atkinson Hyperlegible, Lexend, Andika | dei rispettivi autori (note nel sorgente) | SIL Open Font License 1.1 |
