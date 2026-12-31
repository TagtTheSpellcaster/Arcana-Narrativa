// Lettore di Orbis Fictus 0.3.0 - GPL-3.0-or-later. File generato da build.py --lettore nel repository
// orbis-fictus: non modificarlo a mano.
const OrbisLettore = (() => {
'use strict';
// Tutti i testi dell'interfaccia. Le letture delle relazioni stanno in relazioni.js, perché fanno parte del formato.

const plurale = (n, uno, molti) => `${n.toLocaleString('it')} ${n === 1 ? uno : molti}`;
const giornoAnno = d => [d.giorno, d.mese, d.anno].filter(x => x !== null).join('/');
const conEra = (t, era) => era ? `${t} ${era}` : t;
const senzaEra = d => (d.circa ? 'circa ' : '') + giornoAnno(d);

const T = {
  app: 'Orbis Fictus',
  copyright: 'Officina degli Enigmi – Copyright © 2026 by Alessandro Valli',
  versione: v => `Orbis Fictus ${v} · GPL-3.0`,

  saltaAllaScheda: 'Vai alla scheda',
  scheda: 'Scheda',
  mondo: 'Mondo',
  nuovoMondo: 'Nuovo mondo',
  datiMondo: 'Dati del mondo',
  apriFile: 'Apri file',
  salvaFile: 'Salva file',
  tema: {chiaro: 'Tema: chiaro', scuro: 'Tema: scuro', auto: 'Tema: automatico'},
  senzaTitolo: '(senza titolo)',
  senzaNome: '(senza nome)',
  voceAssente: id => `(voce inesistente: ${id})`,

  benvenuto: 'Un archivio di schede collegate per descrivere un mondo immaginario.',
  benvenutoAiuto: 'Crea un mondo oppure apri un file .orbis.json.',
  mondoVuoto: 'Il mondo è vuoto. Comincia da «Nuova voce».',
  titolo: 'Titolo',
  descrizione: 'Descrizione',
  era: 'Sigla dell’era',
  eraAiuto: 'Compare dopo l’anno, per esempio «d.F.».',
  annoCorrente: 'Anno corrente',
  annoNonIntero: 'L’anno deve essere un numero intero, anche negativo: finché non lo è, non viene salvato.',
  conteggio: (v, r) => `${plurale(v, 'voce', 'voci')}, ${plurale(r, 'relazione', 'relazioni')}`,
  eliminaMondo: 'Elimina il mondo',
  confermaMondo: t => `Eliminare «${t}» da questo browser?`,
  confermaMondoDettagli: (v, r) => `Contiene ${T.conteggio(v, r)}. I file su disco non vengono toccati. Si può annullare fino alla chiusura della pagina.`,
  elimina: 'Elimina',
  annulla: 'Annulla',
  chiudi: 'Chiudi',

  elenco: 'Elenco delle voci',
  cerca: 'Cerca',
  cercaAiuto: 'Nome, etichette, testo',
  filtroTipo: 'Tipo',
  tuttiTipi: 'Tutti i tipi',
  trovate: n => n ? plurale(n, 'voce', 'voci') : 'Nessuna voce trovata',
  trovatoIn: {altriNomi: 'negli altri nomi', etichette: 'nelle etichette', sottotipo: 'nel sottotipo', sintesi: 'nella sintesi', descrizione: 'nella descrizione', note: 'nelle note'},
  nuovaVoce: 'Nuova voce',
  lettoreVecchio: 'È stato creato con una versione più recente di Orbis Fictus: per consultarlo serve aggiornare Arcana Narrativa.',
  tornaElenco: '← Elenco',

  tipi: {luogo: 'Luogo', popolo: 'Popolo', stato: 'Stato o fazione', religione: 'Religione', lingua: 'Lingua', personaggio: 'Personaggio', evento: 'Evento', altro: 'Altro'},
  verita: {vero: 'Vero', falso: 'Falso', incerto: 'Incerto'},
  nome: 'Nome',
  tipo: 'Tipo',
  sintesi: 'Sintesi',
  sintesiAiuto: 'Una riga, per la consultazione rapida.',
  altriCampi: 'Altri campi',
  sottotipo: 'Sottotipo',
  sottotipoAiuto: 'Testo libero: città, monarchia, guerra…',
  altriNomi: 'Altri nomi',
  unoPerRiga: 'Uno per riga.',
  etichette: 'Etichette',
  descrizioneAiuto: 'Markdown: titoli, **grassetto**, *corsivo*, elenchi, citazioni e link.',
  note: 'Note dell’autore',
  noteAiuto: 'Visibili solo in modifica.',
  inizio: t => t === 'personaggio' ? 'Nascita' : 'Inizio',
  fine: t => t === 'personaggio' ? 'Morte' : 'Fine',
  anno: 'Anno', mese: 'Mese', giorno: 'Giorno', circa: 'Circa',
  avvisiData: {
    nonIntero: 'Servono numeri interi; mese e giorno partono da 1. La parte non valida non viene salvata.',
    annoMancante: 'Senza l’anno la data non viene salvata.',
    meseMancante: 'Il giorno richiede il mese: finché manca, non viene salvato.',
  },
  statoVerita: 'Nel mondo è',
  secondo: 'Secondo',
  secondoAiuto: 'Chi sostiene questo contenuto, vero o falso che sia.',
  aggiungiSecondo: 'Aggiungi chi lo sostiene',
  togli: nome => `Togli ${nome}`,
  modifica: 'Modifica',
  fatto: 'Fatto',
  modificaVoce: nome => `Modifica di ${nome}`,

  data: (d, era) => conEra(senzaEra(d), era),
  periodo(inizio, fine, era) {
    if (inizio && fine) return conEra(`${senzaEra(inizio)} – ${senzaEra(fine)}`, era);
    if (inizio) return `${T.data(inizio, era)} – …`;
    return fine ? `… – ${T.data(fine, era)}` : '';
  },

  controlli: {
    titolo: 'Controlli sulle date',
    link: n => n ? `Controlli (${n.toLocaleString('it')})` : 'Controlli',
    spiegazione: 'Sono solo segnalazioni: nessuna impedisce di salvare. Le voci e le relazioni false non vengono controllate.',
    nessuna: 'Nessuna segnalazione.',
    certa: 'Incoerente',
    dubbia: 'Da verificare',
    riepilogo: (certe, dubbie) => `${plurale(certe, 'incoerenza', 'incoerenze')}, ${dubbie.toLocaleString('it')} da verificare`,
    // n: nome della voce, x e y: date già scritte
    codici: {
      fineInizio: (n, x, y) => `la fine (${x}) precede l’inizio (${y})`,
      relazionePrima: (n, x, y) => `la relazione (${x}) precede l’inizio di ${n} (${y})`,
      relazioneDopo: (n, x, y) => `la relazione (${x}) va oltre la fine di ${n} (${y})`,
      genitoreNato: (n, x, y) => `${n} nasce (${x}) dopo il figlio o la figlia (${y})`,
      genitoreMorto: (n, x, y) => `${n} muore (${x}) più di un anno prima della nascita del figlio o della figlia (${y})`,
      eventoPrima: (n, x, y) => `l’evento finisce (${x}) prima dell’inizio di ${n} (${y})`,
      eventoDopo: (n, x, y) => `l’evento comincia (${x}) dopo la fine di ${n} (${y})`,
      partePrima: (n, x, y) => `l’evento contenuto (${x}) precede l’inizio di ${n} (${y})`,
      parteDopo: (n, x, y) => `l’evento contenuto (${x}) va oltre la fine di ${n} (${y})`,
      causaDopo: (n, x, y) => `la causa, ${n}, comincia (${x}) dopo l’effetto (${y})`,
      origineDopo: (n, x, y) => `l’origine, ${n}, comincia (${x}) dopo ciò che ne deriva (${y})`,
    },
  },

  cronologia: {
    titolo: 'Cronologia',
    diVoce: nome => `Cronologia di ${nome}`,
    link: 'Cronologia',
    linkVoce: 'Cronologia di questa voce',
    da: 'Da anno', a: 'Ad anno', tutto: 'Tutto il periodo',
    limiti: 'Servono anni interi, e il secondo non può precedere il primo.',
    senzaData: n => `${plurale(n, 'voce', 'voci')} senza data`,
    relazioniSenzaData: n => `${plurale(n, 'relazione', 'relazioni')} senza data`,
    mostrate: n => plurale(n, 'voce datata', 'voci datate'),
    nessuna: 'Nessuna data nel periodo e con i filtri scelti.',
    legenda: 'Una barra sfumata indica una data non indicata, un’estremità a righe una data approssimata.',
    corrente: a => `La linea verticale è l’anno corrente (${a}).`,
    esistenza: 'Esistenza',
    apri: 'Torna alla scheda',
  },

  relazioni: 'Relazioni',
  nessunaRelazione: 'Nessuna relazione.',
  aggiungiRelazione: 'Aggiungi relazione',
  modificaRelazione: 'Modifica relazione',
  altraVoce: 'Altra voce',
  altraVoceAiuto: 'Scrivi per cercare. Se la voce non esiste puoi crearla dall’elenco.',
  altraScelta: nome => `Scelta: ${nome}`,
  daCreare: (nome, tipo) => `${nome} (nuova voce: ${tipo})`,
  crea: (nome, tipo) => `Crea «${nome}» come ${tipo.toLowerCase()}`,
  relazione: 'Relazione',
  relazioneLibera: 'Testo libero…',
  relazioneSenzaTesto: '(relazione senza testo)',
  nonCompatibile: 'non compatibile con i tipi delle due voci',
  testoLibero: 'Testo della relazione',
  verso: 'Verso',
  altriDati: 'Periodo, verità e note',
  noteRelazione: 'Note',
  aggiungi: 'Aggiungi',
  salva: 'Salva',
  serveVoce: 'Scegli l’altra voce dall’elenco dei risultati.',
  serveTesto: 'Scrivi il testo della relazione.',
  azioneRelazione: (azione, testo) => `${azione}: ${testo}`,
  relazioneAggiunta: 'Relazione salvata.',

  annullaEliminazione: cosa => `Annulla: elimina ${cosa}`,
  cosaVoce: nome => `«${nome}»`,
  cosaRelazione: 'relazione',
  cosaMondo: nome => `mondo «${nome}»`,
  eliminata: (cosa, n) => `Eliminata: ${cosa}${n ? `, con ${plurale(n, 'relazione', 'relazioni')}` : ''}. Si può annullare.`,
  ripristinata: cosa => `Ripristinato: ${cosa}.`,

  salvataggio: {
    attesa: 'Salvataggio…',
    ok: 'Salvato nel browser',
    errore: 'NON salvato nel browser: usa «Salva file»',
    temporaneo: 'Il browser non permette l’archivio: usa «Salva file» prima di chiudere',
  },
  file: {
    titolo: 'File collegato',
    spiegazione: 'L’app aggiorna il file poco dopo ogni modifica, e chiede che cosa fare se è cambiato altrove.',
    nonDisponibile: 'Questo browser non permette di collegare un file. Usa «Salva file» e «Apri file».',
    nuovo: 'Collega a un file nuovo',
    esistente: 'Collega a un file esistente',
    scollega: 'Scollega',
    nessuno: 'Nessun file collegato.',
    ok: n => `${n} aggiornato`,
    permesso: n => `${n}: serve il permesso`,
    cambiato: n => `${n} è cambiato fuori dall’app`,
    mancante: n => `${n} non si trova più`,
    errore: n => `${n}: scrittura non riuscita`,
    azione: {permesso: 'Riattiva il file', cambiato: 'Scegli la versione', mancante: 'Dati del mondo', errore: 'Riprova'},
    chiediCollegamento: n => `Collegare il mondo a ${n}?`,
    collega: 'Collega',
    nonCollegare: 'Non collegare',
    altroMondo: n => `${n} contiene un altro mondo. Aprilo con «Apri file» oppure scegli un file diverso.`,
    nonApribile: 'La finestra di scelta del file non si apre qui.',
    descrizioneTipo: 'Mondo di Orbis Fictus',
  },
  versioni: {
    fileTitolo: n => `${n} è cambiato fuori dall’app`,
    altroveTitolo: 'Mondo modificato in un’altra finestra',
    altroveTesto: 'Le due finestre contengono versioni diverse. Quale vuoi tenere?',
    fileTesto: 'Quale versione vuoi tenere? L’altra viene sostituita.',
    app: d => `Quella dell’app (${d})`,
    file: d => `Quella del file (${d})`,
    questa: 'Quella di questa finestra',
    altra: 'Quella dell’altra finestra',
    entrambe: 'Conserva entrambe (questa diventa una copia)',
    dopo: 'Decidi più tardi',
    illeggibile: 'non leggibile',
    eliminatoAltrove: 'Il mondo è stato eliminato in un’altra finestra. Vuoi conservarlo?',
    conserva: 'Conserva',
    scarta: 'Lascialo eliminato',
    aggiornata: 'Mondo aggiornato da un’altra finestra.',
  },
  apertura: {
    nonRiuscita: n => `${n} non si può aprire`,
    errori: {
      nonJson: 'Il contenuto non è JSON valido: il file potrebbe essere incompleto o danneggiato.',
      formatoDiverso: 'Non è un file di Orbis Fictus.',
      schemaFuturo: 'È stato creato con una versione più recente dell’app. Aprirlo qui farebbe perdere dati.',
      schemaNonValido: 'Il numero di schema non è valido.',
      struttura: 'Le voci o le relazioni non sono un elenco.',
      lettura: 'Il browser non riesce a leggere il file.',
    },
    riepilogo: n => `${n}: da controllare`,
    intatto: 'Il file originale non cambia, a meno che tu non lo salvi o lo colleghi.',
    correzioni: n => plurale(n, 'segnalazione', 'segnalazioni'),
    orfane: n => `${plurale(n, 'relazione punta', 'relazioni puntano')} a voci inesistenti`,
    cicli: n => `${plurale(n, 'ciclo', 'cicli')} nelle relazioni (non vengono corretti)`,
    altri: n => `…e altre ${n}`,
    apri: 'Apri',
    escludi: 'Apri escludendo le relazioni orfane',
    conserva: 'Apri conservandole',
    esisteTitolo: t => `«${t}» è già in questo browser`,
    esisteTesto: (qui, file) => `Nel browser: modificato il ${qui}. Nel file: ${file}. Se sostituisci, la versione nel browser va persa.`,
    sostituisci: 'Sostituisci',
    copia: 'Apri come copia',
    titoloCopia: t => `${t} (copia)`,
    aperto: t => `Aperto: ${t}.`,
  },
  problemi: {
    valore: p => `${p.dove || 'Mondo'}: «${p.campo}» non valido (${p.valore})`,
    data: p => `${p.dove}: data «${p.campo}» non valida (${p.valore})`,
    tipo: p => `${p.dove}: tipo sconosciuto (${p.valore}), diventa «altro»`,
    idNonValido: p => `${p.dove || 'Mondo'}: identificatore non valido (${p.valore}), sostituito`,
    idDoppio: p => `${p.dove}: identificatore già usato (${p.valore}), sostituito`,
    elementoScartato: p => `${p.dove}: non è una scheda o una relazione (${p.valore}), escluso`,
    relSconosciuta: p => `${p.dove}: relazione non prevista, letta come testo libero`,
    secondoAssente: p => `${p.dove}: «secondo» cita una voce inesistente (${p.valore}), conservata`,
  },
  dataReale: iso => new Date(iso).toLocaleString('it', {dateStyle: 'short', timeStyle: 'short'}),
  mondoPredefinito: 'Nuovo mondo',
};

// Relazioni tra voci: tabella di FORMATO.md, letture inverse, compatibilità e cicli. Nessun accesso al browser.

const ALLEABILI = ['popolo', 'stato', 'religione', 'personaggio'];
const DERIVABILI = ['popolo', 'stato', 'religione', 'lingua'];
const COMPONIBILI = ['popolo', 'stato', 'evento'];
const tra = (da, a) => (x, y) => da.includes(x) && a.includes(y);

// inversa null = relazione simmetrica
const TABELLA = new Map([
  ['si trova in', {inversa: 'contiene', ammette: tra(['luogo', 'evento'], ['luogo'])}],
  ['vive in', {inversa: 'è abitato da', ammette: tra(['personaggio', 'popolo'], ['luogo'])}],
  ['controlla', {inversa: 'è controllato da', ammette: tra(['stato'], ['luogo'])}],
  ['fa parte di', {inversa: 'comprende', ammette: (x, y) => x === y && COMPONIBILI.includes(x)}],
  ['appartiene a', {inversa: 'ha tra i membri', ammette: tra(['personaggio'], ['popolo', 'stato', 'religione'])}],
  ['guida', {inversa: 'è guidato da', ammette: tra(['personaggio'], ['popolo', 'stato', 'religione'])}],
  ['parla', {inversa: 'è parlata da', ammette: tra(['personaggio', 'popolo'], ['lingua'])}],
  ['professa', {inversa: 'è professata da', ammette: tra(['personaggio', 'popolo', 'stato'], ['religione'])}],
  ['deriva da', {inversa: 'ha dato origine a', ammette: (x, y) => x === y && DERIVABILI.includes(x)}],
  ['è genitore di', {inversa: 'è figlio o figlia di', ammette: tra(['personaggio'], ['personaggio'])}],
  ['è coniuge di', {inversa: null, ammette: tra(['personaggio'], ['personaggio'])}],
  ['è alleato di', {inversa: null, ammette: tra(ALLEABILI, ALLEABILI)}],
  ['è in conflitto con', {inversa: null, ammette: tra(ALLEABILI, ALLEABILI)}],
  ['coinvolge', {inversa: 'è coinvolto in', ammette: (x, y) => x === 'evento' && !!y && y !== 'evento'}],
  ['ha causato', {inversa: 'è stato causato da', ammette: tra(['evento'], ['evento'])}],
]);

const SENZA_CICLI = ['si trova in', 'fa parte di', 'deriva da', 'è genitore di'];

const predefinita = r => !r.libera && TABELLA.has(r.rel);

// Come si legge la relazione dalla scheda `id`. frase = va letta per intero («altra» testo «questa»),
// perché una relazione libera non ha una lettura inversa.
function leggi(r, id) {
  const diretta = r.a === id;
  const voce = predefinita(r) ? TABELLA.get(r.rel) : null;
  return {
    altra: diretta ? r.b : r.a,
    verso: diretta ? 'd' : 'i',
    testo: diretta || !voce ? r.rel : voce.inversa ?? r.rel,
    frase: !diretta && !voce,
  };
}

const relazioniDi = (mondo, id) => mondo.relazioni.filter(r => r.a === id || r.b === id);

// Letture ammesse da una voce di tipo `questa` verso una di tipo `altra`, nei due versi.
function letture(questa, altra) {
  const esito = [];
  for (const [rel, {inversa, ammette}] of TABELLA) {
    if (ammette(questa, altra)) esito.push({rel, verso: 'd', testo: rel});
    if (inversa && ammette(altra, questa)) esito.push({rel, verso: 'i', testo: inversa});
  }
  return esito;
}

const compatibile = (r, tipoA, tipoB) => !predefinita(r) || TABELLA.get(r.rel).ammette(tipoA, tipoB);

// Cicli nelle relazioni che non dovrebbero averne: [{rel, voci: [id, …]}]. Visita iterativa: regge catene lunghe.
function cicli(mondo) {
  const esito = [];
  for (const rel of SENZA_CICLI) {
    const archi = new Map();
    for (const r of mondo.relazioni) {
      if (r.rel !== rel || r.libera) continue;
      if (!archi.has(r.a)) archi.set(r.a, []);
      archi.get(r.a).push(r.b);
    }
    const visti = new Set();
    for (const radice of archi.keys()) {
      if (visti.has(radice)) continue;
      const cammino = [radice], posto = new Map([[radice, 0]]), indici = [0];
      visti.add(radice);
      while (cammino.length) {
        const n = cammino.at(-1), prossimo = (archi.get(n) ?? [])[indici[indici.length - 1]++];
        if (prossimo === undefined) {
          posto.delete(n); cammino.pop(); indici.pop();
        } else if (posto.has(prossimo)) {
          esito.push({rel, voci: cammino.slice(posto.get(prossimo))});
        } else if (!visti.has(prossimo)) {
          visti.add(prossimo); posto.set(prossimo, cammino.length); cammino.push(prossimo); indici.push(0);
        }
      }
    }
  }
  return esito;
}

// Formato dei dati (FORMATO.md): lettura, normalizzazione e scrittura. Nessun accesso al browser.

const FORMATO = 'orbis-fictus';
const SCHEMA = 1;
const TIPI = ['luogo', 'popolo', 'stato', 'religione', 'lingua', 'personaggio', 'evento', 'altro'];
const VERITA = ['vero', 'falso', 'incerto'];

const idValido = v => typeof v === 'string' && /^[A-Za-z0-9_-]{1,40}$/.test(v);
const nuovoId = () => crypto.randomUUID();
const adesso = () => new Date().toISOString();

const oggetto = v => typeof v === 'object' && v !== null && !Array.isArray(v);

class ErroreFile extends Error {
  constructor(codice) { super(codice); this.name = 'ErroreFile'; this.codice = codice; }
}

// Testo del file → {mondo, problemi, orfane, cicli}. Lancia ErroreFile se il file non è utilizzabile.
function leggiMondo(testo) {
  let grezzo;
  try { grezzo = JSON.parse(testo.replace(/^\uFEFF/, '')); } catch { throw new ErroreFile('nonJson'); }
  return normalizza(grezzo);
}

// Completa i campi mancanti senza dirlo; ogni altra correzione finisce in `problemi`.
// I campi sconosciuti e l'ordine delle chiavi restano come nel file.
function normalizza(grezzo, ora = adesso()) {
  if (!oggetto(grezzo) || grezzo.formato !== FORMATO) throw new ErroreFile('formatoDiverso');
  const schema = grezzo.schemaDati ?? SCHEMA;
  if (!Number.isInteger(schema) || schema < 1) throw new ErroreFile('schemaNonValido');
  if (schema > SCHEMA) throw new ErroreFile('schemaFuturo');
  for (const k of ['voci', 'relazioni']) {
    if (grezzo[k] !== undefined && !Array.isArray(grezzo[k])) throw new ErroreFile('struttura');
  }

  const problemi = [];
  const segnala = (codice, dove, campo, valore) => problemi.push({codice, dove, campo, valore});

  const testo = (o, k, dove, base = '') => {
    const v = o[k];
    if (typeof v === 'string') return;
    o[k] = base;
    if (v === undefined || v === null) return;
    if (typeof v === 'number' || typeof v === 'boolean') o[k] = String(v);
    segnala('valore', dove, k, v);
  };
  const istante = (o, k, dove) => {
    const v = o[k];
    if (typeof v === 'string' && !Number.isNaN(Date.parse(v))) return;
    o[k] = ora;
    if (v !== undefined && v !== null) segnala('valore', dove, k, v);
  };
  const elenco = (o, k, dove) => {
    const v = o[k];
    if (v === undefined || v === null) { o[k] = []; return; }
    if (!Array.isArray(v)) { o[k] = []; segnala('valore', dove, k, v); return; }
    o[k] = v.filter(x => typeof x === 'string');
    if (o[k].length !== v.length) segnala('valore', dove, k, v.filter(x => typeof x !== 'string'));
  };
  const data = (o, k, dove) => {
    const v = o[k];
    if (v === undefined || v === null) { o[k] = null; return; }
    if (!oggetto(v) || !Number.isSafeInteger(v.anno)) { o[k] = null; segnala('data', dove, k, v); return; }
    const d = {...v};
    let guasta = false;
    for (const p of ['mese', 'giorno']) {
      if (d[p] === undefined || d[p] === null) d[p] = null;
      else if (!Number.isSafeInteger(d[p]) || d[p] < 1) { d[p] = null; guasta = true; }
    }
    if (d.giorno !== null && d.mese === null) { d.giorno = null; guasta = true; }
    if (typeof d.circa !== 'boolean') { guasta ||= d.circa !== undefined && d.circa !== null; d.circa = !!d.circa; }
    if (guasta) segnala('data', dove, k, v);
    o[k] = d;
  };
  const verita = (o, dove) => {
    const v = o.verita;
    if (VERITA.includes(v)) return;
    o.verita = 'vero';
    if (v !== undefined && v !== null) segnala('valore', dove, 'verita', v);
  };
  // `cambiati` ricorda gli id non validi sostituiti, per aggiornare chi li usa
  const cambiati = new Map();
  const identifica = (o, usati, dove) => {
    const v = o.id;
    if (idValido(v) && !usati.has(v)) { usati.add(v); return; }
    o.id = nuovoId();
    usati.add(o.id);
    if (idValido(v)) segnala('idDoppio', dove, 'id', v);
    else {
      segnala('idNonValido', dove, 'id', v);
      if (v !== undefined && usati !== idRelazioni && !cambiati.has(v)) cambiati.set(v, o.id);
    }
  };
  const idVoci = new Set(), idRelazioni = new Set();

  const mondo = {...grezzo, schemaDati: SCHEMA};
  if (!idValido(mondo.id)) { segnala('idNonValido', '', 'id', mondo.id); mondo.id = nuovoId(); }
  for (const k of ['titolo', 'descrizione', 'era']) testo(mondo, k, '');
  if (!Number.isSafeInteger(mondo.annoCorrente)) {
    if (mondo.annoCorrente !== undefined && mondo.annoCorrente !== null) segnala('valore', '', 'annoCorrente', mondo.annoCorrente);
    mondo.annoCorrente = null;
  }
  for (const k of ['creato', 'modificato']) istante(mondo, k, '');

  mondo.voci = [];
  for (const [i, g] of (grezzo.voci ?? []).entries()) {
    if (!oggetto(g)) { segnala('elementoScartato', `voci[${i}]`, '', g); continue; }
    const v = {...g};
    testo(v, 'nome', `voci[${i}]`);
    const dove = v.nome || `voci[${i}]`;
    identifica(v, idVoci, dove);
    testo(v, 'sottotipo', dove);
    if (!TIPI.includes(v.tipo)) {
      segnala('tipo', dove, 'tipo', v.tipo);
      if (!v.sottotipo && typeof v.tipo === 'string') v.sottotipo = v.tipo;
      v.tipo = 'altro';
    }
    elenco(v, 'altriNomi', dove);
    for (const k of ['sintesi', 'descrizione', 'note']) testo(v, k, dove);
    elenco(v, 'etichette', dove);
    data(v, 'inizio', dove); data(v, 'fine', dove);
    verita(v, dove);
    elenco(v, 'secondo', dove);
    istante(v, 'creato', dove); istante(v, 'modificato', dove);
    mondo.voci.push(v);
  }

  mondo.relazioni = [];
  const nomi = new Map(mondo.voci.map(v => [v.id, v.nome || v.id]));
  const orfane = [];
  for (const [i, g] of (grezzo.relazioni ?? []).entries()) {
    if (!oggetto(g)) { segnala('elementoScartato', `relazioni[${i}]`, '', g); continue; }
    const r = {...g};
    for (const k of ['a', 'b']) {
      if (cambiati.has(r[k])) r[k] = cambiati.get(r[k]);
      testo(r, k, `relazioni[${i}]`);
    }
    testo(r, 'rel', `relazioni[${i}]`);
    const dove = `${nomi.get(r.a) ?? r.a} ${r.rel} ${nomi.get(r.b) ?? r.b}`;
    identifica(r, idRelazioni, dove);
    if (typeof r.libera !== 'boolean') {
      if (r.libera !== undefined && r.libera !== null) segnala('valore', dove, 'libera', r.libera);
      r.libera = !TABELLA.has(r.rel);
    } else if (!r.libera && !TABELLA.has(r.rel)) segnala('relSconosciuta', dove, 'rel', r.rel);
    data(r, 'inizio', dove); data(r, 'fine', dove);
    verita(r, dove);
    elenco(r, 'secondo', dove);
    testo(r, 'note', dove);
    mondo.relazioni.push(r);
    if (!nomi.has(r.a) || !nomi.has(r.b)) orfane.push({id: r.id, dove});
  }

  for (const o of [...mondo.voci, ...mondo.relazioni]) {
    o.secondo = o.secondo.map(id => cambiati.get(id) ?? id);
    for (const id of o.secondo) if (!nomi.has(id)) segnala('secondoAssente', o.nome ?? `${nomi.get(o.a) ?? o.a} ${o.rel} ${nomi.get(o.b) ?? o.b}`, 'secondo', id);
  }
  return {mondo, problemi, orfane, cicli: cicli(mondo)};
}

function escludiRelazioni(mondo, orfane) {
  const via = new Set(orfane.map(o => o.id));
  mondo.relazioni = mondo.relazioni.filter(r => !via.has(r.id));
}

const inRiga = v => Array.isArray(v) ? `[${v.map(inRiga).join(', ')}]`
  : oggetto(v) ? `{${Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => `${JSON.stringify(k)}: ${inRiga(x)}`).join(', ')}}`
  : JSON.stringify(v ?? null);

// Una voce per riga: le differenze tra due versioni del file restano leggibili.
function scriviMondo(mondo) {
  const campi = Object.entries(mondo).filter(([, v]) => v !== undefined).map(([k, v]) => {
    const righe = (k === 'voci' || k === 'relazioni') && v.length;
    return `  ${JSON.stringify(k)}: ${righe ? `[\n${v.map(x => `    ${inRiga(x)}`).join(',\n')}\n  ]` : inRiga(v)}`;
  });
  return `{\n${campi.join(',\n')}\n}\n`;
}

// Data scritta a mano nei campi di testo → {data, avviso}. L'avviso non impedisce il salvataggio.
function componiData(campi, base = null) {
  const intero = t => /^[-+]?\d+$/.test(t.trim()) && Number.isSafeInteger(Number(t)) ? Number(t) : null;
  const vuoto = t => t.trim() === '';
  const anno = intero(campi.anno), mese = intero(campi.mese), giorno = intero(campi.giorno);
  const guasto = (t, n, minimo) => !vuoto(t) && (n === null || n < minimo);
  if (guasto(campi.anno, anno, -Infinity)) return {data: null, avviso: 'nonIntero'};
  if (anno === null) return {data: null, avviso: vuoto(campi.mese) && vuoto(campi.giorno) ? '' : 'annoMancante'};
  const buonMese = guasto(campi.mese, mese, 1) ? null : mese;
  const buonGiorno = guasto(campi.giorno, giorno, 1) ? null : giorno;
  const data = {...base, anno, mese: buonMese, giorno: buonMese === null ? null : buonGiorno, circa: campi.circa};
  const avviso = guasto(campi.mese, mese, 1) || guasto(campi.giorno, giorno, 1) ? 'nonIntero'
    : giorno !== null && mese === null ? 'meseMancante' : '';
  return {data, avviso};
}

// Ricerca senza accenti e maiuscole. Nessun accesso al browser.

const LETTERE = {ø: 'o', đ: 'd', ð: 'd', ł: 'l', æ: 'ae', œ: 'oe', ß: 'ss', þ: 'th', ı: 'i', '’': "'"};
const piega = t => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[øđðłæœßþı’]/g, c => LETTERE[c]);

const ordine = new Intl.Collator('it', {numeric: true, sensitivity: 'base'});
// dal più al meno importante: decide l'ordine dei risultati
const CAMPI = ['nome', 'altriNomi', 'etichette', 'sottotipo', 'sintesi', 'descrizione', 'note'];

class Indice {
  constructor(voci) {
    this.voci = new Map();
    this.testi = new Map();
    for (const v of voci) this.aggiorna(v);
  }
  aggiorna(v) {
    this.voci.set(v.id, v);
    this.testi.set(v.id, CAMPI.map(k => piega(Array.isArray(v[k]) ? v[k].join('\n') : v[k])));
    this.ordinate = null;
  }
  rimuovi(id) { this.voci.delete(id); this.testi.delete(id); this.ordinate = null; }

  // Ogni parola deve comparire in qualche campo. `campo` è il meno importante tra quelli necessari a trovarla.
  cerca(testo, tipo = '') {
    this.ordinate ??= [...this.voci.values()].sort((x, y) => ordine.compare(x.nome, y.nome));
    const parole = piega(testo).split(/\s+/).filter(Boolean);
    const gruppi = [[], ...CAMPI.map(() => [])];
    for (const voce of this.ordinate) {
      if (tipo && voce.tipo !== tipo) continue;
      const testi = this.testi.get(voce.id);
      let peggiore = 0;
      for (const p of parole) {
        const i = testi.findIndex(t => t.includes(p));
        peggiore = i < 0 ? Infinity : Math.max(peggiore, i);
        if (i < 0) break;
      }
      if (peggiore === Infinity) continue;
      const inizia = peggiore === 0 && testi[0].startsWith(parole[0] ?? '');
      gruppi[inizia ? 0 : peggiore + 1].push({voce, campo: parole.length ? CAMPI[peggiore] : 'nome'});
    }
    return gruppi.flat();
  }
}

// Markdown essenziale → albero di nodi. L'interfaccia lo trasforma in elementi: qui non si produce HTML.
// Blocchi: {t: 'titolo'|'p'|'citazione'|'ul'|'ol'|'riga', …}. In linea: stringhe o {t: 'b'|'i'|'a', c, href}.

const INLINE = /\\([\\*_[\]()#>+.!-])|\*\*(?=\S)(.+?)\*\*|(?<![\p{L}\p{N}_])__(?=\S)(.+?)__(?![\p{L}\p{N}_])|\*(?=\S)([^*]+)\*|(?<![\p{L}\p{N}_])_(?=\S)([^_]+)_(?![\p{L}\p{N}_])|\[([^[\]]+)\]\(([^()\s]+)\)/su;

function inLinea(testo) {
  const esito = [];
  const aggiungi = t => {
    if (!t) return;
    if (typeof esito.at(-1) === 'string') esito[esito.length - 1] += t; else esito.push(t);
  };
  for (let m; (m = INLINE.exec(testo)); testo = testo.slice(m.index + m[0].length)) {
    aggiungi(testo.slice(0, m.index));
    const [tutto, letterale, b1, b2, i1, i2, nome, href] = m;
    if (letterale) aggiungi(letterale);
    else if (b1 ?? b2) esito.push({t: 'b', c: inLinea(b1 ?? b2)});
    else if (i1 ?? i2) esito.push({t: 'i', c: inLinea(i1 ?? i2)});
    else if (/^(https?:\/\/|mailto:)/i.test(href)) esito.push({t: 'a', href, c: inLinea(nome)});
    else aggiungi(tutto);
  }
  aggiungi(testo);
  return esito;
}

const PUNTO = /^\s{0,3}[-*+]\s+(.*)$/, NUMERO = /^\s{0,3}\d+[.)]\s+(.*)$/, TITOLO = /^(#{1,6})\s+(.*)$/;
const RIGA = /^\s{0,3}([-*_])(\s*\1){2,}\s*$/, CITA = /^>\s?(.*)$/;

function markdown(testo) {
  const esito = [], righe = testo.replace(/\r\n?/g, '\n').split('\n');
  const raccogli = (i, schema) => {
    const presi = [];
    for (let m; i < righe.length && !RIGA.test(righe[i]) && (m = schema.exec(righe[i])); i++) presi.push(m[1]);
    return presi;
  };
  for (let i = 0; i < righe.length;) {
    const r = righe[i];
    let m;
    if (!r.trim()) i++;
    else if (RIGA.test(r)) { esito.push({t: 'riga'}); i++; }
    else if ((m = TITOLO.exec(r))) { esito.push({t: 'titolo', livello: m[1].length, c: inLinea(m[2])}); i++; }
    else if (CITA.test(r)) { const p = raccogli(i, CITA); i += p.length; esito.push({t: 'citazione', c: inLinea(p.join('\n'))}); }
    else if (PUNTO.test(r)) { const p = raccogli(i, PUNTO); i += p.length; esito.push({t: 'ul', c: p.map(inLinea)}); }
    else if (NUMERO.test(r)) { const p = raccogli(i, NUMERO); i += p.length; esito.push({t: 'ol', c: p.map(inLinea)}); }
    else {
      const p = [];
      while (i < righe.length && righe[i].trim() && (!p.length || ![RIGA, TITOLO, CITA, PUNTO, NUMERO].some(x => x.test(righe[i])))) p.push(righe[i++]);
      esito.push({t: 'p', c: inLinea(p.join('\n'))});
    }
  }
  return esito;
}

// Consultazione in sola lettura per Arcana Narrativa: build.py --lettore ne fa un file unico. Nessun accesso al browser.

// Testo del file → mondo consultabile. Un file inutilizzabile dà un Error con un messaggio già leggibile.
// Le note delle voci non escono da qui: non si vedono e non si trovano. I testi restituiti non sono HTML.
function apriMondo(testo) {
  let letto;
  try { letto = leggiMondo(testo); } catch (e) {
    throw e instanceof ErroreFile ? new Error(e.codice === 'schemaFuturo' ? T.lettoreVecchio : T.apertura.errori[e.codice]) : e;
  }
  const {mondo, orfane, problemi} = letto, saltate = new Set(orfane.map(o => o.id));
  const indice = new Indice(mondo.voci.map(v => ({...v, note: ''}))), relazioni = new Map();
  for (const r of mondo.relazioni) {
    if (saltate.has(r.id)) continue;
    for (const id of new Set([r.a, r.b])) {
      if (!relazioni.has(id)) relazioni.set(id, []);
      relazioni.get(id).push(r);
    }
  }
  const nome = v => v.nome || T.senzaNome;
  const verita = o => o.verita === 'vero' ? '' : T.verita[o.verita];
  const rinvio = id => {
    const v = indice.voci.get(id);
    return v ? {id, nome: nome(v)} : {id: '', nome: T.voceAssente(id)};
  };
  return {
    titolo: mondo.titolo || T.senzaTitolo,
    descrizione: markdown(mondo.descrizione),
    annoCorrente: mondo.annoCorrente === null ? '' : `${mondo.annoCorrente} ${mondo.era}`.trim(),
    modificato: mondo.modificato,
    conteggio: T.conteggio(mondo.voci.length, mondo.relazioni.length - saltate.size),
    correzioni: problemi.length,
    escluse: saltate.size,
    tipi: TIPI.filter(t => mondo.voci.some(v => v.tipo === t)).map(t => [t, T.tipi[t]]),
    cerca: (cercato, tipo = '') => indice.cerca(cercato, tipo).map(({voce: v, campo}) =>
      ({id: v.id, nome: nome(v), tipo: T.tipi[v.tipo], sintesi: v.sintesi, verita: verita(v), trovatoIn: T.trovatoIn[campo] ?? ''})),
    scheda(id) {
      const v = indice.voci.get(id);
      if (!v) return null;
      return {
        id, nome: nome(v), tipo: [T.tipi[v.tipo], v.sottotipo].filter(Boolean).join(' · '), verita: verita(v),
        sintesi: v.sintesi, descrizione: markdown(v.descrizione),
        dati: [
          [T.altriNomi, v.altriNomi.join(', ')],
          [T.inizio(v.tipo), v.inizio ? T.data(v.inizio, mondo.era) : ''],
          [T.fine(v.tipo), v.fine ? T.data(v.fine, mondo.era) : ''],
          [T.etichette, v.etichette.join(', ')],
        ].filter(([, x]) => x),
        secondo: v.secondo.map(rinvio),
        // la frase si compone come prima + altra + dopo
        relazioni: (relazioni.get(id) ?? []).map(r => {
          const l = leggi(r, id), t = l.testo || T.relazioneSenzaTesto;
          return {
            prima: l.frase ? '' : t, altra: rinvio(l.altra), dopo: l.frase ? `${t} ${nome(v)}` : '', verita: verita(r),
            periodo: T.periodo(r.inizio, r.fine, mondo.era), note: r.note, secondo: r.secondo.map(rinvio),
          };
        }),
      };
    },
  };
}

return {apriMondo};
})();
