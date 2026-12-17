# Arcana Narrativa 0.13

Pianificazione e stesura di racconti e romanzi. App web in un solo file HTML: nessuna dipendenza esterna, nessun server applicativo, nessun dato inviato in rete. Versione di sviluppo (precedente alla 1.0).

## Funzioni
- **Progetto**: forma (dal micro-racconto al romanzo epico, con lunghezza indicativa), genere, premessa, tema, lunghezza prevista, capitoli.
- **Trama**: viaggio dell'eroe, 31 funzioni di Propp, Save the Cat!, Story Circle, tre atti, Kishōtenketsu o schema libero, ciascuno con una breve spiegazione; tappe modificabili. «Save the Cat!» è un marchio dei rispettivi titolari; il progetto non è affiliato.
- **Scene**: sintesi, tappa, stato, luogo, linea narrativa, personaggi presenti, punto di vista, testo in Markdown con barra di formattazione, note di revisione.
- **Sinonimi e contrari** in italiano, offline, a fianco del testo.
- **Personaggi**: desiderio, bisogno, difetto, arco, voce, relazioni, sfere d'azione (Propp), archetipi (Vogler).
- **Lettura**: testo continuo impaginato, scelta del carattere e del corpo, riordino delle scene, commenti a margine.
- **Controlli** sulla struttura.
- Tema chiaro e scuro, istruzioni interne, salvataggio JSON, esportazione Markdown.

## Uso
La procedura tipica è Progetto, Trama, Scene, Personaggi, Lettura, Controlli, ma l'ordine è libero. Il pulsante «Istruzioni» descrive le funzioni e contiene alcuni suggerimenti di scrittura.

| Scorciatoia | Azione |
|---|---|
| Ctrl+B, Ctrl+I, Ctrl+U | Grassetto, corsivo, sottolineato |
| Ctrl+Alt+S | Sinonimi e contrari (scheda Scene) |
| Ctrl+Alt+M | Commenta la selezione (Lettura) |

Il Markdown supportato è un sottoinsieme; `<u>testo</u>` (sottolineato) e `==testo==` (evidenziato) non sono Markdown standard e altri programmi potrebbero mostrarli come testo.

## Requisiti
Browser recente. Il dizionario richiede `DecompressionStream` (presente in Chrome e Chromium attuali).

## File
`index.html` (l'app), `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `LICENSE`.

## Pubblicazione
Copiare tutti i file nella radice di un repository e attivare GitHub Pages. Aprire l'indirizzo con Chrome e scegliere «Installa». Dopo il primo caricamento funziona offline. A ogni nuova versione aggiornare il nome della cache in `sw.js`.

## Uso locale e Raspberry Pi
Nella cartella dei file:

    python3 -m http.server 8080 --bind 127.0.0.1
    chromium --app=http://localhost:8080     # in un secondo terminale

Per una macchina dedicata: `chromium --kiosk http://localhost:8080`, con i due comandi in avvio automatico (il nome del comando del browser può variare con la distribuzione). Le prestazioni su Raspberry Pi non sono state provate.

Aprendo `index.html` direttamente dal disco l'app può funzionare, ma senza installazione né cache offline.

## Dati
I progetti sono salvati nel browser (IndexedDB), separatamente per ogni indirizzo. Cancellando i dati del sito si perdono: usare «Salva JSON» come copia e per passare a un altro dispositivo. Le copie automatiche (ogni 10 minuti, ultime 36 per progetto) restano anch'esse nel browser. Non tenere lo stesso progetto aperto in due schede.

## Licenze
Il codice è distribuito con licenza **GPL-3.0-or-later** (vedi `LICENSE`). I contenuti di terzi incorporati in `index.html` mantengono le proprie licenze:

| Contenuto | Fonte | Licenza |
|---|---|---|
| Sinonimi | [Dizionario italiano di LibreOffice](https://github.com/LibreOffice/dictionaries/tree/master/it_IT), th_it_IT 5.1.1 (D. Volta, G. Zuliani, D. Prina, A. Pescetti, LibreItalia - M. Latini) | GPL-3 |
| Contrari | [Wikizionario italiano](https://it.wiktionary.org), estratto tramite [kaikki.org](https://kaikki.org) (wiktextract). Modifiche: solo i contrari, categorie grammaticali unite, voci anomale scartate | CC BY-SA 4.0 / GFDL |
| Caratteri Literata, Lora, Merriweather, EB Garamond, Atkinson Hyperlegible, Lexend, Andika | dei rispettivi autori (note nel sorgente) | SIL Open Font License 1.1 |
