
'use strict';
/* ---------- Carte ---------- */
const mk = (pref, righe) => righe.map((r, i) => ({id: pref + (i + 1), nome: r[0], desc: r[1], domanda: r[2]}));
const VIAGGIO = mk('v', [
 ['Mondo ordinario','La condizione di partenza del protagonista, con ciò che gli manca.','Che cosa nella sua vita non funziona, anche se non lo ammette?'],
 ['Chiamata all’avventura','Un evento rompe l’equilibrio e richiede una risposta.','Che cosa accade che non può essere ignorato?'],
 ['Rifiuto della chiamata','Il protagonista esita o si sottrae.','Che cosa teme di perdere?'],
 ['Incontro con il mentore','Riceve consiglio, strumenti o motivazione.','Chi gli dà ciò che da solo non avrebbe?'],
 ['Varco della prima soglia','Entra in una situazione da cui non può tornare come prima.','Quale azione rende impossibile tornare indietro?'],
 ['Prove, alleati, nemici','Impara le regole della nuova situazione.','Chi sta con lui, chi contro, e da che cosa si capisce?'],
 ['Avvicinamento alla caverna più profonda','Si prepara alla crisi principale.','Che cosa deve affrontare e con quale piano?'],
 ['Prova centrale (ordalia)','Affronta la morte, reale o simbolica.','Che cosa rischia di perdere in modo definitivo?'],
 ['Ricompensa','Ottiene un oggetto, una conoscenza o un legame.','Che cosa possiede ora che prima non aveva?'],
 ['Via del ritorno','Riprende il cammino e paga le conseguenze.','Quale conseguenza lo insegue?'],
 ['Resurrezione','Ultima prova: deve dimostrare di essere cambiato.','Quale scelta non avrebbe saputo fare all’inizio?'],
 ['Ritorno con l’elisir','Rientra portando qualcosa che ha valore anche per altri.','Che cosa cambia nel mondo di partenza?']
]);
const PROPP = mk('p', [
 ['Allontanamento','Un familiare si allontana da casa.','Chi lascia un vuoto, e perché?'],
 ['Divieto','All’eroe è imposto un divieto o un ordine.','Quale regola viene enunciata?'],
 ['Infrazione','Il divieto è violato.','Chi lo viola, e per quale motivo?'],
 ['Investigazione','L’antagonista cerca informazioni.','Che cosa vuole sapere l’antagonista?'],
 ['Delazione','L’antagonista ottiene notizie sulla vittima.','Chi parla, volontariamente o no?'],
 ['Tranello','L’antagonista tenta di ingannare la vittima.','Quale inganno usa?'],
 ['Connivenza','La vittima cade nell’inganno e aiuta il nemico.','Che cosa la rende vulnerabile?'],
 ['Danneggiamento o mancanza','L’antagonista causa un danno, oppure manca qualcosa di necessario.','Quale perdita o mancanza mette in moto la storia?'],
 ['Mediazione','Il danno è reso noto e l’eroe è chiamato a intervenire.','Come lo viene a sapere l’eroe?'],
 ['Inizio della reazione','L’eroe accetta di agire.','Che cosa lo decide?'],
 ['Partenza','L’eroe lascia la casa.','Che cosa porta con sé e che cosa lascia?'],
 ['Prima funzione del donatore','L’eroe è messo alla prova in vista di un aiuto.','Chi lo esamina, e su che cosa?'],
 ['Reazione dell’eroe','L’eroe risponde alla prova.','Quale qualità o difetto rivela la risposta?'],
 ['Conseguimento del mezzo magico','L’eroe ottiene lo strumento o l’aiutante.','Che cosa riceve, e con quali limiti?'],
 ['Trasferimento','L’eroe raggiunge il luogo di ciò che cerca.','Come ci arriva?'],
 ['Lotta','Eroe e antagonista si affrontano.','Su quale terreno avviene lo scontro?'],
 ['Marchiatura','All’eroe è impresso un segno.','Quale segno permetterà di riconoscerlo?'],
 ['Vittoria','L’antagonista è vinto.','Che cosa determina la vittoria?'],
 ['Rimozione del danno o della mancanza','La situazione iniziale è riparata.','Che cosa viene recuperato, e in quale stato?'],
 ['Ritorno','L’eroe torna.','Che cosa è cambiato nel frattempo?'],
 ['Persecuzione','L’eroe è inseguito.','Chi non accetta l’esito dello scontro?'],
 ['Salvataggio','L’eroe si sottrae all’inseguimento.','Quale risorsa lo salva?'],
 ['Arrivo in incognito','L’eroe arriva senza essere riconosciuto.','Perché nasconde la propria identità?'],
 ['Pretese infondate','Un falso eroe rivendica il merito.','Chi si appropria dell’impresa, e con quali prove?'],
 ['Compito difficile','All’eroe è proposto un compito arduo.','Quale compito può riuscire solo a lui?'],
 ['Adempimento','Il compito è eseguito.','Come riesce?'],
 ['Identificazione','L’eroe è riconosciuto.','Da quale segno o da chi?'],
 ['Smascheramento','Il falso eroe o l’antagonista è scoperto.','Che cosa fa crollare la menzogna?'],
 ['Trasfigurazione','L’eroe assume un nuovo aspetto.','Come si vede il cambiamento?'],
 ['Punizione','L’antagonista o il falso eroe è punito.','Quale sorte gli tocca, e chi la decide?'],
 ['Nozze o incoronazione','L’eroe ottiene la ricompensa finale.','Quale nuova condizione raggiunge?']
]);
const TRE = mk('t', [
 ['Atto I · Impostazione','Situazione, personaggi, evento scatenante.','Quale domanda deve porsi chi legge?'],
 ['Atto II · Conflitto','Ostacoli crescenti e svolta centrale.','Che cosa peggiora, e perché?'],
 ['Atto III · Risoluzione','Climax e conseguenze.','Come riceve risposta la domanda iniziale?']
]);
// Save the Cat!: i 15 «beat» di Blake Snyder (nome registrato dei rispettivi titolari); descrizioni riformulate
const GATTO = mk('g', [
 ['Immagine iniziale','Un’istantanea del mondo e del protagonista prima del cambiamento.','Che cosa si vede, che alla fine sarà diverso?'],
 ['Enunciazione del tema','Qualcuno accenna alla lezione che il protagonista non è ancora pronto a capire.','Quale frase contiene il tema?'],
 ['Impostazione','La vita ordinaria, le mancanze, i personaggi principali.','Che cosa non funziona, anche se il protagonista non lo ammette?'],
 ['Catalizzatore','Un evento rompe l’equilibrio.','Che cosa rende impossibile continuare come prima?'],
 ['Dibattito','Il protagonista esita e valuta.','Quale dubbio lo trattiene?'],
 ['Ingresso nel secondo atto','Sceglie di agire ed entra in una situazione nuova.','Quale decisione prende, di sua volontà?'],
 ['Storia secondaria','Si avvia una linea parallela, spesso un rapporto, che porta il tema.','Chi lo aiuta a capire ciò che gli serve?'],
 ['Divertimento e giochi','La parte che la premessa promette: prove, successi e fallimenti nel nuovo mondo.','Che cosa si aspetta chi ha scelto questa storia?'],
 ['Punto centrale','Una falsa vittoria o una falsa sconfitta alza la posta.','Che cosa cambia la direzione?'],
 ['I cattivi si avvicinano','Le pressioni esterne e le debolezze interne crescono.','Che cosa si incrina?'],
 ['Tutto è perduto','Il punto più basso.','Che cosa viene perso, concretamente o simbolicamente?'],
 ['Notte oscura dell’anima','Il protagonista assorbe la perdita prima di reagire.','Che cosa deve finalmente riconoscere?'],
 ['Ingresso nel terzo atto','Trova la soluzione unendo storia principale e secondaria.','Che cosa ha capito che prima non vedeva?'],
 ['Finale','Applica la lezione e risolve il conflitto.','Come dimostra con i fatti di essere cambiato?'],
 ['Immagine finale','Il riflesso dell’immagine iniziale, trasformato.','Che cosa è diverso?']
]);
const CERCHIO = mk('h', [
 ['1 · Tu','Un personaggio in una situazione familiare.','Chi è, e dove si sente al sicuro?'],
 ['2 · Bisogno','Vuole o gli manca qualcosa.','Che cosa desidera?'],
 ['3 · Andare','Entra in una situazione sconosciuta.','Quale soglia attraversa?'],
 ['4 · Cercare','Si adatta, affrontando difficoltà.','Che cosa deve imparare?'],
 ['5 · Trovare','Ottiene ciò che cercava.','È davvero ciò che immaginava?'],
 ['6 · Pagare','Ne paga il prezzo.','Che cosa gli costa?'],
 ['7 · Tornare','Rientra nella situazione familiare.','Che cosa porta con sé?'],
 ['8 · Cambiare','È cambiato.','Che cosa può fare ora che prima non poteva?']
]);
const KISHO = mk('k', [
 ['Ki · Introduzione','Presenta personaggi, luogo e situazione.','Che cosa deve sapere chi legge?'],
 ['Shō · Sviluppo','Approfondisce quanto introdotto, senza svolte brusche.','Quali dettagli rendono viva la situazione?'],
 ['Ten · Svolta','Entra un elemento inatteso o si cambia prospettiva.','Che cosa costringe a guardare diversamente ki e shō?'],
 ['Ketsu · Ricomposizione','Mette in relazione la svolta con ciò che precede.','Quale nuovo significato emerge?']
]);
const WELLS = mk('w', [
 ['Gancio','La situazione di partenza, opposta a quella finale.','Da dove parte il protagonista, e perché interessa?'],
 ['Prima svolta','Un evento mette in moto il conflitto e introduce qualcosa di nuovo.','Che cosa lo porta dentro la storia?'],
 ['Primo punto di pressione','La minaccia si manifesta e costringe ad agire.','Quale forza si oppone?'],
 ['Punto centrale','Il protagonista passa dalla reazione all’azione.','Quale decisione prende?'],
 ['Secondo punto di pressione','La pressione massima: le risorse vengono meno e tutto sembra perduto.','Che cosa gli viene tolto?'],
 ['Seconda svolta','Ottiene l’ultimo elemento che gli serve per risolvere.','Che cosa scopre o capisce?'],
 ['Risoluzione','Il conflitto si chiude e si vede il cambiamento.','Che cosa è diverso rispetto al gancio?']
]);
// [nome, tappe, spiegazione]
const SCHEMI = {
  viaggio: ['Viaggio dell’eroe (12)', VIAGGIO, 'Il protagonista lascia il mondo noto, affronta prove crescenti e torna trasformato (Joseph Campbell, adattato da Christopher Vogler). Adatto ad avventura, fantasy, fantascienza, romanzi di formazione.'],
  propp: ['Funzioni di Propp (31)', PROPP, 'Le azioni ricorrenti che Vladimir Propp individuò nelle fiabe di magia russe, in ordine stabile ma non tutte presenti in ogni fiaba. Adatto a fiabe, fantasy di impianto tradizionale, narrativa per ragazzi.'],
  gatto: ['Save the Cat! (15)', GATTO, 'Quindici momenti con un ritmo serrato, ideati da Blake Snyder per la sceneggiatura e poi applicati al romanzo. Adatto a narrativa commerciale e di genere, commedia, romance, Young Adult.'],
  cerchio: ['Story Circle (8)', CERCHIO, 'Versione ridotta e circolare del viaggio dell’eroe, proposta da Dan Harmon: bisogno, ricerca, prezzo, ritorno, cambiamento. Adatto a racconti, episodi di una serie, singoli archi di un personaggio.'],
  wells: ['Struttura in 7 punti (Dan Wells)', WELLS, 'Sette snodi proposti da Dan Wells; si progetta di solito partendo dalla risoluzione e costruendo il gancio come suo opposto. Adatto a narrativa di genere e a trame da pianificare a ritroso, dal racconto al romanzo.'],
  tre: ['Tre atti (3)', TRE, 'Impostazione, conflitto, risoluzione: la struttura più generale, con pochi vincoli. Adatto a quasi ogni genere e lunghezza, quando si vuole solo un’ossatura.'],
  kisho: ['Kishōtenketsu (4)', KISHO, 'Struttura in quattro parti di origine cinese, diffusa in Giappone e Corea: l’interesse nasce da una svolta di prospettiva e può non dipendere da un conflitto. Adatto a racconti brevi, storie contemplative o di vita quotidiana.'],
  libera: ['Schema libero', [], 'Nessuna tappa predefinita: le crei tu. Adatto a narrativa sperimentale, strutture non lineari o a chi preferisce pianificare a modo proprio.']
};
const SFERE = ['Antagonista','Donatore','Aiutante','Principessa e padre','Mandante','Eroe','Falso eroe'];
const ARCHETIPI = ['Eroe','Mentore','Guardiano della soglia','Messaggero','Mutaforma','Ombra','Alleato','Briccone'];
const STATI = ['Idea','Da scrivere','Bozza','Rivista'];

/* ---------- Modello ---------- */
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tappeDi = k => SCHEMI[k][1].map(({id, nome, desc, domanda}) => ({id, nome, desc, domanda}));

// lunghezze indicative (le convenzioni variano tra editori e mercati); «parole» è il valore proposto
const FORMATI_NARRATIVI = [
  ['flash', 'racconto', 'Flash fiction / micro-racconto', 500, 'Meno di 1.000 parole (meno di 4 cartelle)', 'Narrativa sperimentale, bozzetti, colpi di scena fulminei, concorsi lampo.'],
  ['breve', 'racconto', 'Racconto breve', 2000, '1.000–3.500 parole (circa 4–12 cartelle)', 'Antologie, riviste letterarie, narrativa d’atmosfera con pochi personaggi.'],
  ['lungo', 'racconto', 'Racconto lungo', 6000, '3.500–10.000 parole (circa 12–35 cartelle)', 'Gialli classici, horror, fantascienza breve, storie autoconclusive più strutturate.'],
  ['novelette', 'racconto', 'Novelette (racconto esteso)', 15000, '10.000–20.000 parole (circa 35–70 cartelle)', 'Fantascienza e fantasy da rivista, più scene e snodi.'],
  ['novella', 'romanzo', 'Novella / romanzo breve', 35000, '20.000–50.000 parole (circa 70–175 cartelle)', 'Middle Grade (25.000–50.000), classici brevi, distopie essenziali, romance breve.'],
  ['medio', 'romanzo', 'Romanzo medio', 65000, '50.000–80.000 parole (circa 175–280 cartelle)', 'Young Adult (55.000–80.000), romance (60.000–90.000), narrativa contemporanea agile.'],
  ['pieno', 'romanzo', 'Romanzo di piena misura', 90000, '80.000–100.000 parole (circa 280–350 cartelle)', 'Giallo, thriller, noir (70.000–95.000), narrativa letteraria (70.000–100.000).'],
  ['epico', 'romanzo', 'Romanzo lungo / epico', 120000, 'Oltre 100.000 parole (oltre 350 cartelle)', 'Romanzo storico (85.000–115.000), fantasy e fantascienza (90.000–120.000 e oltre), saghe familiari.']
];
const formatoNarrativo = k => FORMATI_NARRATIVI.find(f => f[0] === k);
function sceltaForma() {
  const gruppo = (tipo, nome) => `<optgroup label="${nome}">${[[tipo, nome + ' (lunghezza libera)'], ...FORMATI_NARRATIVI.filter(f => f[1] === tipo).map(f => [f[0], f[2]])]
    .map(([k, v]) => `<option value="${k}"${(P.taglia || P.tipo) === k ? ' selected' : ''}>${v}</option>`).join('')}</optgroup>`;
  return `<label>Forma<select id="forma">${gruppo('racconto', 'Racconto')}${gruppo('romanzo', 'Romanzo')}</select></label>`;
}
function impostaForma(k) {
  const f = formatoNarrativo(k);
  P.taglia = f ? k : ''; P.tipo = f ? f[1] : k;
  // il valore scritto a mano dall'utente non viene sovrascritto
  const proposto = !P.obiettivo.trim() || FORMATI_NARRATIVI.some(x => String(x[3]) === P.obiettivo);
  if (f && proposto) P.obiettivo = String(f[3]);
}
// un luogo non può stare dentro se stesso, nemmeno indirettamente
function senzaCicli(luoghi) {
  for (const l of luoghi) {
    const visti = new Set([l.id]);
    for (let x = l; x.dentro; ) {
      const su = luoghi.find(y => y.id === x.dentro);
      if (!su || visti.has(su.id)) { x.dentro = ''; break; }
      visti.add(su.id); x = su;
    }
  }
  return luoghi;
}
// i «movimenti» della 0.14 diventano relazioni «si trova in»
function daMovimenti(movimenti) {
  return movimenti.flatMap(m => [...(Array.isArray(m.personaggi) ? m.personaggi : []), ...(Array.isArray(m.oggetti) ? m.oggetti : [])]
    .map(a => ({a, rel: 'si trova in', b: m.luogo, scena: m.scena, note: [m.quando, m.nota].filter(Boolean).join(' · ')})));
}
// schede avanzate attivabili una per una; i vecchi progetti avevano un solo interruttore («estese»)
const SCHEDE_AV = [['luoghi', 'Luoghi'], ['oggetti', 'Oggetti'], ['relazioni', 'Relazioni'], ['cronologia', 'Cronologia'], ['mondo', 'Mondo'], ['discorsi', 'Discorsi'], ['fili', 'Ganci e semine']];
// riquadri facoltativi della scheda Scene: stesso interruttore, ma nessuna scheda nella barra
const RIQUADRI_AV = [['dialogo', 'Riquadro «Dialogo» nelle scene']];
function avanzate(d) {
  const a = d.avanzate && typeof d.avanzate === 'object' ? d.avanzate : null, pieno = k => k.some(x => Array.isArray(d[x]) && d[x].length > 0);
  const haQuando = [d.scene, d.relazioni].some(l => Array.isArray(l) && l.some(x => x && typeof x.quando === 'string' && x.quando.trim()));
  const auto = {luoghi: pieno(['luoghi']), oggetti: pieno(['oggetti']), relazioni: pieno(['relazioni', 'movimenti']), cronologia: pieno(['eventi']) || haQuando, mondo: pieno(['voci']), discorsi: pieno(['discorsi']), fili: pieno(['fili']), dialogo: false};
  // il vecchio interruttore unico («estese») riguardava solo le prime tre schede
  return Object.fromEntries([...SCHEDE_AV, ...RIQUADRI_AV].map(([k]) => [k, a && typeof a[k] === 'boolean' ? a[k] : typeof d.estese === 'boolean' && ['luoghi', 'oggetti', 'relazioni'].includes(k) ? d.estese : auto[k]]));
}
function normalizza(d) {
  if (!d || d.formato !== 'arcana-narrativa') throw new Error('Il file non è un progetto di Arcana Narrativa 0.1 o successivo.');
  if (d.schemaDati !== 1) throw new Error('Versione dei dati non supportata: serve un’app più recente.');
  const s = v => typeof v === 'string' ? v : '';
  const id = v => typeof v === 'string' && /^[\w-]{1,40}$/.test(v) ? v : uid();
  const arr = v => Array.isArray(v) ? v.filter(x => x && typeof x === 'object') : [];
  const str = v => Array.isArray(v) ? v.filter(x => typeof x === 'string') : [];
  const pick = (o, ks) => Object.fromEntries(ks.map(k => [k, s(o[k])]));
  return {
    formato: 'arcana-narrativa', schemaDati: 1, id: id(d.id),
    ...pick(d, ['titolo','genere','premessa','tema','obiettivo','obiettivoGiorno','note','modificato','esportato','fioccoParagrafo','fioccoPagina','fioccoSinossi']),
    paroleTot: Number.isFinite(d.paroleTot) && d.paroleTot >= 0 ? Math.floor(d.paroleTot) : undefined,
    diario: Object.fromEntries(Object.entries(d.diario && typeof d.diario === 'object' ? d.diario : {}).filter(([k, v]) => /^\d{4}-\d\d-\d\d$/.test(k) && Number.isFinite(v) && v >= 0).map(([k, v]) => [k, Math.floor(v)])),
    taglia: formatoNarrativo(d.taglia)?.[0] || '',
    tipo: formatoNarrativo(d.taglia)?.[1] || (d.tipo === 'racconto' ? 'racconto' : 'romanzo'),
    schema: Object.hasOwn(SCHEMI, d.schema) ? d.schema : 'libera',
    tappe: arr(d.tappe).map(t => ({id: id(t.id), ...pick(t, ['nome','desc','domanda'])})),
    capitoli: arr(d.capitoli).map(c => ({id: id(c.id), ...pick(c, ['titolo'])})),
    personaggi: arr(d.personaggi).map(p => ({id: id(p.id), ...pick(p, ['nome','descrizione','ruolo','desiderio','bisogno','difetto','arco','voce','relazioni','note']), sfere: str(p.sfere), archetipi: str(p.archetipi)})),
    luoghi: senzaCicli(arr(d.luoghi).map(x => ({id: id(x.id), ...pick(x, ['nome','tipo','dentro','descrizione','note'])}))),
    oggetti: arr(d.oggetti).map(x => ({id: id(x.id), ...pick(x, ['nome','descrizione','importanza','note'])})),
    // schede Luoghi, Oggetti, Relazioni: di norma nascoste, visibili se il progetto ha già quei dati
    avanzate: avanzate(d),
    relazioni: (arr(d.relazioni).length ? arr(d.relazioni) : daMovimenti(arr(d.movimenti))).map(x => ({id: id(x.id), ...pick(x, ['a','rel','b','scena','note','quando']), altro: x.altro === true})),
    // fatti della fabula, nell'ordine in cui accadono; prima della 1.14 avevano una sola «scena» e si vedevano in ordine di data
    eventi: (e => arr(d.eventi).some(x => !Array.isArray(x.scene)) ? ordinaFatti(e) : e)(arr(d.eventi).map(x => ({id: id(x.id), ...pick(x, ['titolo','quando','nota']), scene: Array.isArray(x.scene) ? str(x.scene) : str([x.scena]).filter(Boolean)}))),
    voci: arr(d.voci).map(x => ({id: id(x.id), ...pick(x, ['nome','categoria','descrizione'])})),
    // ganci e semine: «apre» e «chiude» sono id di scene
    fili: arr(d.fili).map(x => ({id: id(x.id), ...pick(x, ['titolo','descrizione','apre','chiude']), tipo: x.tipo === 'gancio' ? 'gancio' : 'semina'})),
    // risposte: chiavi «tipo.passo»; restano anche quelle dei tipi non scelti
    discorsi: arr(d.discorsi).map(x => ({id: id(x.id), ...pick(x, ['titolo','scena','chi','aChi','stesura']), tipo: typeof x.tipo === 'string' && Object.hasOwn(DISCORSI_TIPI, x.tipo) ? x.tipo : '',
      risposte: Object.fromEntries(Object.entries(x.risposte && typeof x.risposte === 'object' ? x.risposte : {}).filter(([k, v]) => /^\w+\.\w+$/.test(k) && typeof v === 'string'))})),
    scene: arr(d.scene).map(x => ({id: id(x.id), ...pick(x, ['titolo','sintesi','pov','povAltro','luogo','linea','stato','capitolo','tappa','testo','note','quando']), presenti: str(x.presenti),
      commenti: arr(x.commenti).map(c => ({id: id(c.id), ...pick(c, ['testo','cit','mostra','prima','dopo','creato']), pos: Number.isFinite(c.pos) ? c.pos : 0}))}))
  };
}
function nuovoProgetto(titolo, tipo, schema) {
  return normalizza({formato: 'arcana-narrativa', schemaDati: 1, id: uid(), titolo, tipo, schema, tappe: tappeDi(schema), paroleTot: 0, modificato: new Date().toISOString()});
}

/* ---------- Archivio: IndexedDB, con ripiego su localStorage ---------- */
let db = null;
const req = r => new Promise((ok, ko) => { r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); });
async function apriDb() {
  try {
    const r = indexedDB.open('arcana-narrativa', 3);
    r.onupgradeneeded = () => {
      const d = r.result;
      if (!d.objectStoreNames.contains('progetti')) d.createObjectStore('progetti', {keyPath: 'id'});
      if (!d.objectStoreNames.contains('copie')) d.createObjectStore('copie', {keyPath: 'n', autoIncrement: true}).createIndex('pid', 'pid');
      if (!d.objectStoreNames.contains('file')) d.createObjectStore('file', {keyPath: 'pid'});
    };
    r.onblocked = () => $('#stato').textContent = 'Chiudi le altre schede di Arcana Narrativa';
    db = await req(r);
    db.onversionchange = () => db.close();
  } catch (e) { console.warn('IndexedDB non disponibile', e); }
}
const lsLeggi = () => { try { return JSON.parse(localStorage.getItem('arcana-progetti')) || {}; } catch { return {}; } };
async function tutti() {
  return db ? req(db.transaction('progetti').objectStore('progetti').getAll()) : Object.values(lsLeggi());
}
async function scrivi(pr) {
  if (db) {
    const t = db.transaction('progetti', 'readwrite');
    t.objectStore('progetti').put(pr);
    await new Promise((ok, ko) => { t.oncomplete = ok; t.onerror = t.onabort = () => ko(t.error); });
  } else {
    const a = lsLeggi(); a[pr.id] = pr; localStorage.setItem('arcana-progetti', JSON.stringify(a));
  }
  programmaFile(pr);
}
async function cancella(id) {
  if (db) await req(db.transaction('progetti', 'readwrite').objectStore('progetti').delete(id));
  else { const a = lsLeggi(); delete a[id]; localStorage.setItem('arcana-progetti', JSON.stringify(a)); }
}

/* ---------- Stato ---------- */
let elenco = [], P = null, vista = 'Progetto', selP = null, selS = null, timer = null;

/* La scrittura in IndexedDB è asincrona e può non concludersi se la pagina si chiude.
   In quel caso si lascia subito una copia in localStorage, che è sincrono, e la si recupera all'avvio. */
const EMERGENZA = 'arcana-emergenza';
let salvato = ''; // campo «modificato» dell'ultima versione sicuramente scritta
function alChiudere() {
  if (!P || P.modificato === salvato) return;
  try { localStorage.setItem(EMERGENZA, JSON.stringify(P)); } catch (e) { console.warn('Copia di emergenza non riuscita', e); }
  salva();
}
function togliEmergenza(id, versione) {
  try {
    const d = JSON.parse(localStorage.getItem(EMERGENZA));
    if (d?.id === id && d.modificato <= versione) localStorage.removeItem(EMERGENZA);
  } catch {}
}
async function recupera() {
  try {
    const testo = localStorage.getItem(EMERGENZA);
    if (!testo) return;
    const d = normalizza(JSON.parse(testo)), i = elenco.findIndex(x => x.id === d.id);
    if (i >= 0 && d.modificato > elenco[i].modificato) { await scrivi(d); elenco[i] = d; }
    localStorage.removeItem(EMERGENZA);
  } catch (e) { console.warn('Recupero non riuscito', e); }
}

// chiede al browser di non cancellare l'archivio locale quando manca spazio; una volta sola, dopo il primo salvataggio
// (Chrome decide da solo; Firefox può mostrare una richiesta di permesso)
let durevoleChiesto = false;
function archivioDurevole() {
  if (durevoleChiesto) return;
  durevoleChiesto = true;
  try { navigator.storage?.persist?.().catch(() => {}); } catch {}
}
async function salva() {
  clearTimeout(timer); timer = null;
  if (!P) return;
  const pr = P, versione = pr.modificato;
  try { aggiornaDiario(); await scrivi(pr); salvato = versione; togliEmergenza(pr.id, versione); stato(); archivioDurevole(); }
  catch (e) { $('#stato').textContent = 'ERRORE di salvataggio: usa «Salva JSON»'; console.error(e); }
}
// «Annulla» dopo un'eliminazione: vale finché non si fa un'altra modifica
let annullaDati = null, annullaTimer = 0;
function nascondiAnnulla() { clearTimeout(annullaTimer); annullaDati = null; const t = $('#annulla'); if (t) t.hidden = true; }
function mostraAnnulla(msg, snap) {
  annullaDati = {snap, pid: P.id};
  $('#annulla span').textContent = msg; $('#annulla').hidden = false;
  clearTimeout(annullaTimer); annullaTimer = setTimeout(nascondiAnnulla, 15000);
}
function tocca() {
  nascondiAnnulla();
  P.modificato = new Date().toISOString();
  $('#stato').textContent = 'Salvataggio…';
  clearTimeout(timer); timer = setTimeout(salva, 400);
}
function stato() {
  const b = $('#autoFile');
  b.hidden = !fileDisponibile();
  b.textContent = !fr ? 'Collega file' : {ok: 'File collegato', permesso: 'Riattiva file', cambiato: 'File cambiato', errore: 'File non scritto'}[fileStato] || 'File collegato';
  b.classList.toggle('avviso-file', !!fr && fileStato !== 'ok');
  if (!P) return $('#stato').textContent = '';
  if (!fr) {
    const aggiornato = P.esportato && P.esportato >= P.modificato, giorni = P.esportato ? (Date.now() - Date.parse(P.esportato)) / 864e5 : Infinity;
    // promemoria: nessun JSON salvato da tempo (o mai) mentre il lavoro continua
    const vecchio = !aggiornato && (P.esportato ? giorni > 3 : P.paroleTot >= 300);
    $('#stato').classList.toggle('avviso-json', vecchio);
    $('#stato').title = vecchio ? 'Il progetto è solo in questo browser: salva un JSON come copia di sicurezza (Salva JSON)' : '';
    return $('#stato').textContent = aggiornato ? 'Salvato · JSON aggiornato'
      : `Salvato nel browser · JSON non aggiornato${P.esportato ? ` (ultimo: ${giorni < 1 ? 'oggi' : giorni < 2 ? 'ieri' : Math.floor(giorni) + ' giorni fa'})` : ' (mai salvato)'}`;
  }
  $('#stato').classList.remove('avviso-json'); $('#stato').title = '';
  $('#stato').textContent = fileStato !== 'ok' ? 'Salvato nel browser · file NON aggiornato'
    : fr.versione >= P.modificato ? `Salvato · file aggiornato alle ${new Date(fr.quando).toLocaleTimeString('it-IT', {hour: '2-digit', minute: '2-digit'})}` : 'Salvato nel browser · aggiorno il file…';
}
function apri(pr) {
  P = pr; nascondiAnnulla(); if (typeof P.paroleTot !== 'number') P.paroleTot = totale(); salvato = pr.modificato; selP = P.personaggi[0]?.id ?? null; selS = P.scene[0]?.id ?? null;
  selL = P.luoghi[0]?.id ?? null; selO = P.oggetti[0]?.id ?? null; selM = P.voci[0]?.id ?? null; selD = P.discorsi[0]?.id ?? null; selF = P.fili[0]?.id ?? null; selC = null; filtroR = ''; alRel = '';
  try { localStorage.setItem('arcana-ultimo', P.id); } catch {}
  copie = []; fr = null; fileStato = '';
  disegna(); stato(); mostraCopie(); mostraFile(); mostraOrbis(); collMostra();
}

/* ---------- Componenti ---------- */
// proposte per il campo Genere; il campo resta libero
const GENERI_LETTERARI = ['Giallo', 'Thriller', 'Noir', 'Poliziesco', 'Spionaggio', 'Horror', 'Gotico', 'Fantasy', 'Fantasy storico', 'Fantascienza', 'Distopico', 'Steampunk', 'Romanzo storico', 'Avventura', 'Western', 'Romance', 'Narrativa contemporanea', 'Narrativa letteraria', 'Romanzo di formazione', 'Umoristico', 'Satira', 'Fiaba', 'Favola', 'Realismo magico', 'Young Adult', 'Per ragazzi', 'Mistero', 'Psicologico', 'Drammatico', 'Sperimentale'];
// spiegazione mostrata accanto a «Testo (Markdown)»; \n va a capo nel suggerimento
const INFO_MD = esc('Questa casella usa il Markdown: non è un editor come Word. I simboli che vedi sono indicatori di formato, non errori:\n**grassetto**  *corsivo*  ~~barrato~~  ==evidenziato==  # titolo\nL’effetto si vede in Lettura e nelle esportazioni. La barra sopra e Ctrl+B / Ctrl+I / Ctrl+U li inseriscono per te. Ogni riga è un paragrafo.');
const campo = (et, o, k, id = '', area = false, extra = '') => {
  const v = (o === 'p' ? P : trova(o, id))[k];
  const at = `data-o="${o}" data-id="${id}" data-k="${k}"`;
  return `<label>${et}${area ? `<textarea ${at} ${extra}>${esc(v)}</textarea>` : `<input ${at} value="${esc(v)}" ${extra}>`}</label>`;
};
const opzioni = (voci, sel) => voci.map(([v, t]) => `<option value="${esc(v)}" ${v === sel ? 'selected' : ''}>${esc(t)}</option>`).join('');
const scelta = (et, o, k, id, voci) => `<label>${et}<select data-o="${o}" data-id="${id}" data-k="${k}">${opzioni(voci, (o === 'p' ? P : trova(o, id))[k])}</select></label>`;
const spunte = (et, o, k, id, voci) => `<fieldset><legend>${et}</legend>${voci.map(([v, t]) => `<label><input type="checkbox" data-o="${o}" data-id="${id}" data-k="${k}" value="${esc(v)}" ${trova(o, id)[k].includes(v) ? 'checked' : ''}>${esc(t)}</label>`).join('') || '<span class="mut">Nessuna voce.</span>'}</fieldset>`;
const COLL = {pe: 'personaggi', sc: 'scene', ta: 'tappe', ca: 'capitoli', lu: 'luoghi', og: 'oggetti', rl: 'relazioni', ev: 'eventi', vc: 'voci', di: 'discorsi', fi: 'fili'};
// «dr»: le risposte di un discorso, così campi e gestori generici le trattano come un oggetto qualsiasi
function trova(o, id) { if (o === 'dr') return trova('di', id).risposte; return o === 'p' ? P : P[COLL[o]].find(x => x.id === id); }
const nomeP = p => p.nome || 'Senza nome';
const nomeS = s => s.titolo || 'Scena senza titolo';
const parole = t => (t.replace(/<\/?u>/g, '').match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || []).length;
const totale = () => P.scene.reduce((n, s) => n + parole(s.testo), 0);
// cartella editoriale: 1800 battute (spazi compresi); i segni di formattazione e gli a capo non contano
const BATTUTE_CARTELLA = 1800;
// parole scritte per giorno: a ogni salvataggio si somma la differenza di totale; le cancellazioni la riducono, mai sotto zero
const giorno = (d = new Date()) => d.toLocaleDateString('sv-SE');
function aggiornaDiario() {
  if (!P) return;
  const t = totale();
  if (typeof P.paroleTot !== 'number') { P.paroleTot = t; return; }
  if (t === P.paroleTot) return;
  const g = giorno();
  P.diario[g] = Math.max(0, (P.diario[g] || 0) + t - P.paroleTot);
  P.paroleTot = t;
  const limite = giorno(new Date(Date.now() - 400 * 864e5));
  for (const k of Object.keys(P.diario)) if (k < limite) delete P.diario[k];
}
const intero = v => parseInt(String(v).replace(/\D/g, ''), 10) || 0;
function datiStat() {
  aggiornaDiario();
  const n = totale(), ob = intero(P.obiettivo), og = intero(P.obiettivoGiorno), oggi = P.diario[giorno()] || 0;
  const barra = (v, m) => m ? `<progress value="${Math.min(v, m)}" max="${m}"></progress>` : '';
  const sett = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return [d.toLocaleDateString('it-IT', {weekday: 'short'}), P.diario[giorno(d)] || 0]; });
  const max = Math.max(1, og, ...sett.map(x => x[1])), somma = sett.reduce((a, x) => a + x[1], 0);
  return `<p>Parole: <b>${n.toLocaleString('it-IT')}</b>${ob ? ` di ${ob.toLocaleString('it-IT')} (${Math.round(n / ob * 100)}%)` : ''} ${barra(n, ob)}</p>
    <p>Oggi: <b>${oggi.toLocaleString('it-IT')}</b> parole${og ? ` di ${og.toLocaleString('it-IT')}` : ''} ${barra(oggi, og)}</p>
    <div class="sett" aria-label="Parole negli ultimi sette giorni">${sett.map(([e, v]) => `<div title="${v} parole"><span style="height:${Math.round(v / max * 100)}%"></span><small>${e}</small><small>${v}</small></div>`).join('')}</div>
    <p class="mut">Ultimi 7 giorni: ${somma.toLocaleString('it-IT')} parole (media ${Math.round(somma / 7).toLocaleString('it-IT')} al giorno). Le parole cancellate riducono il conteggio del giorno, che non scende sotto zero; il conteggio parte da quando apri il progetto con questa versione.</p>`;
}
const battute = t => [...t.replace(/<\/?u>/g, '').replace(/^\s*#{1,3}\s+/gm, '').replace(/\*\*\*|\*\*|\*|~~|==|\\(?=[\\*_~=#<>"'])/g, '').replace(/\n+/g, ' ').trim()].length;
const totaleBattute = () => P.scene.reduce((n, s) => n + battute(s.testo), 0);
const cartelle = b => (b / BATTUTE_CARTELLA).toLocaleString('it-IT', {minimumFractionDigits: 1, maximumFractionDigits: 1});
const frecce = (o, id) => `<button data-a="su" data-o="${o}" data-id="${id}" aria-label="Sposta su" data-tip="Sposta su di una posizione">↑</button><button data-a="giu" data-o="${o}" data-id="${id}" aria-label="Sposta giù" data-tip="Sposta giù di una posizione">↓</button>`;

/* ---------- Finestre interne: confirm/prompt del browser possono essere bloccati ---------- */
function chiedi(msg, {testo = false, annulla = true} = {}) {
  return new Promise(ok => {
    const d = document.createElement('dialog');
    d.innerHTML = `<p>${esc(msg)}</p>${testo ? '<input aria-label="Risposta">' : ''}<div class="row">${annulla ? '<button type="button" value="no">Annulla</button>' : ''}<button type="button" value="si" class="pri">OK</button></div>`;
    const campoTesto = d.querySelector('input');
    const chiudi = si => { d.close(); d.remove(); ok(si ? (testo ? campoTesto.value : true) : null); };
    d.addEventListener('click', e => { const b = e.target.closest('button'); if (b) chiudi(b.value === 'si'); });
    d.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === campoTesto) { e.preventDefault(); chiudi(true); } });
    d.addEventListener('cancel', e => { e.preventDefault(); chiudi(false); });
    document.body.append(d); d.showModal();
  });
}

/* ---------- Personaggi presenti e punto di vista ---------- */
// pov: '', 'onnisciente', 'esterno', 'seconda', 'altro', 'prima:ID', 'terza:ID' (nei progetti 0.1: solo ID)
const povId = s => s.pov.startsWith('prima:') || s.pov.startsWith('terza:') ? s.pov.slice(6) : (P.personaggi.some(p => p.id === s.pov) ? s.pov : '');
const inScena = (s, id) => povId(s) === id || s.presenti.includes(id);

function cast(s) {
  return `<fieldset><legend>Personaggi presenti</legend>${P.personaggi.map(p => `<label><input type="checkbox" data-o="sc" data-id="${s.id}" data-k="presenti" value="${p.id}" ${s.presenti.includes(p.id) ? 'checked' : ''}><span data-nome="${p.id}">${esc(nomeP(p))}</span></label>`).join('')}
    <div class="row nuovo-pg"><input id="nuovoPg" aria-label="Nome del nuovo personaggio" placeholder="Nuovo personaggio…" autocomplete="off"><button type="button" data-a="pgVeloce">Aggiungi</button></div></fieldset>`;
}
function puntoDiVista(s) {
  const scelti = P.personaggi.filter(p => s.presenti.includes(p.id) || povId(s) === p.id);
  const gruppo = (k, et) => scelti.length ? `<optgroup label="${et}">${opzioni(scelti.map(p => [`${k}:${p.id}`, `${et}: ${nomeP(p)}`]), s.pov)}</optgroup>` : '';
  const vecchio = P.personaggi.find(p => p.id === s.pov);
  const altri = [...new Set(P.scene.map(x => x.povAltro).filter(Boolean))];
  return `<label>Punto di vista<select data-o="sc" data-id="${s.id}" data-k="pov">${opzioni([['', '—'], ['onnisciente', 'Narratore onnisciente'], ['esterno', 'Narratore esterno (oggettivo)']], s.pov)}
      ${gruppo('terza', 'Terza persona')}${gruppo('prima', 'Prima persona')}
      ${opzioni([['seconda', 'Seconda persona'], ['altro', 'Altro…'], ...(vecchio ? [[vecchio.id, `${nomeP(vecchio)} (persona da precisare)`]] : [])], s.pov)}</select></label>
    ${s.pov === 'altro' ? `${campo('Quale punto di vista', 'sc', 'povAltro', s.id, false, 'list="altriPov"')}<datalist id="altriPov">${altri.map(v => `<option value="${esc(v)}">`).join('')}</datalist>` : ''}
    ${scelti.length ? '' : '<p class="mut">Per la prima o la terza persona, segna prima un personaggio presente.</p>'}`;
}
// ridisegna solo questi due riquadri: il testo e la posizione del cursore restano intatti
// scheda della scena: chiusa finché non la si apre, così il testo è subito in vista; la scelta resta nel browser
let schedaAperta = false;
try { schedaAperta = localStorage.getItem('arcana-scheda-scena') === '1'; } catch {}
function riassuntoScena(s) {
  const n = s.presenti.length;
  const v = [trova('ta', s.tappa)?.nome, s.luogo, n ? (n === 1 ? '1 personaggio' : `${n} personaggi`) : ''].filter(Boolean);
  return esc([s.stato, ...(v.length || s.sintesi ? v : ['sintesi, tappa, luogo, personaggi, punto di vista'])].filter(Boolean).join(' · '));
}
const aggiornaRiassunto = s => { const x = $('#scRiassunto'); if (x) x.innerHTML = riassuntoScena(s); };
document.addEventListener('click', e => {
  const d = e.target.closest('#schedaSc > summary')?.parentElement;
  if (!d) return;
  schedaAperta = !d.open; // il clic arriva prima che il riquadro cambi
  try { localStorage.setItem('arcana-scheda-scena', schedaAperta ? '1' : '0'); } catch {}
});
function aggiornaCast(s) { aggiornaRiassunto(s); $('#cast').innerHTML = cast(s); $('#pov').innerHTML = puntoDiVista(s); aggiornaDialogo(s); }
function pgVeloce() {
  const nome = $('#nuovoPg').value.trim(), s = trova('sc', selS);
  if (!nome) return $('#nuovoPg').focus();
  let p = P.personaggi.find(x => x.nome.trim().toLocaleLowerCase('it') === nome.toLocaleLowerCase('it'));
  if (!p) { p = nuovoPersonaggio(nome); P.personaggi.push(p); selP ??= p.id; }
  if (!s.presenti.includes(p.id)) s.presenti.push(p.id);
  tocca(); aggiornaCast(s); $('#nuovoPg').focus({preventScroll: true});
}
const nuovoPersonaggio = (nome = '') => ({id: uid(), nome, descrizione: '', ruolo: '', desiderio: '', bisogno: '', difetto: '', arco: '', voce: '', relazioni: '', note: '', sfere: [], archetipi: []});

/* ---------- Markdown: barra di formattazione e resa ---------- */
const FORMATI = [['h1','H1','Titolo 1'],['h2','H2','Titolo 2'],['h3','H3','Titolo 3'],['g','<b>G</b>','Grassetto (Ctrl+B)'],['c','<i>C</i>','Corsivo (Ctrl+I)'],
  ['gc','<b><i>GC</i></b>','Grassetto corsivo'],['s','<u>S</u>','Sottolineato (Ctrl+U)'],['b','<del>abc</del>','Barrato'],['e','<mark>ab</mark>','Evidenziato']];
// la barra ha anche il pulsante dei sinonimi
/* ---------- Copia per l'AI: testo selezionato (o scena intera) con un'istruzione, negli appunti ---------- */
const PROMPT_AI = {
  correggi: ['Correggi refusi', 'Correggi refusi, ortografia e punteggiatura del testo seguente senza cambiare stile, lessico o contenuto. Restituisci il testo corretto e, in un elenco breve, le modifiche fatte.'],
  alternative: ['Tre alternative', 'Proponi tre alternative per riformulare il passaggio seguente, mantenendo significato, tono e punto di vista. Non aggiungere informazioni nuove.'],
  scorrevole: ['Rendi più scorrevole', 'Rendi più scorrevole il testo seguente eliminando ripetizioni e giri di parole, senza cambiare la voce dell’autore. Segnala le modifiche più importanti.'],
  critica: ['Lettura critica', 'Fai una lettura critica del testo seguente: ritmo, chiarezza, incongruenze, dialoghi. Elenca i problemi con esempi tratti dal testo; non riscriverlo.'],
  sintesi: ['Riassumi', 'Riassumi in tre frasi il testo seguente.'],
  personale: ['Istruzione scritta da me…', '']
};
let aiOpz = {prompt: 'correggi', personale: ''};
try { Object.assign(aiOpz, JSON.parse(localStorage.getItem('arcana-ai')) || {}); } catch {}
if (!PROMPT_AI[aiOpz.prompt]) aiOpz.prompt = 'correggi';
const salvaAiOpz = () => { try { localStorage.setItem('arcana-ai', JSON.stringify(aiOpz)); } catch {} };
const controlliAi = () => `<span class="ai"><select data-ai-prompt aria-label="Istruzione da copiare insieme al testo" data-tip="Istruzione che precede il testo copiato">${Object.entries(PROMPT_AI).map(([k, [et]]) => `<option value="${k}" ${k === aiOpz.prompt ? 'selected' : ''}>${et}</option>`).join('')}</select><button type="button" data-ai data-tip="Copia negli appunti l’istruzione e il testo selezionato (o l’intera scena, se non c’è una selezione). Poi incollali nell’app di Gemini, Claude o ChatGPT. Il testo lascia l’app solo quando lo incolli là.">Copia per l’AI</button><span class="mut" id="aiStato" role="status"></span></span>
  <label class="ai-personale" ${aiOpz.prompt === 'personale' ? '' : 'hidden'}>La tua istruzione<textarea data-ai-personale rows="2" placeholder="Per esempio: Controlla che il dialogo suoni naturale per un personaggio di dieci anni.">${esc(aiOpz.personale)}</textarea></label>`;
async function copiaAppunti(testo) {
  try { await navigator.clipboard.writeText(testo); return true; } catch {}
  const t = document.createElement('textarea'); t.value = testo; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch {}
  t.remove(); return ok;
}
async function copiaPerAi() {
  const el = $('#main textarea[data-k=testo]'), stato = $('#aiStato');
  if (!el) return;
  const istruzione = (aiOpz.prompt === 'personale' ? aiOpz.personale : PROMPT_AI[aiOpz.prompt][1]).trim();
  if (!istruzione) { stato.textContent = 'Scrivi prima l’istruzione.'; return; }
  const parte = el.selectionStart !== el.selectionEnd, testo = parte ? el.value.slice(el.selectionStart, el.selectionEnd) : el.value;
  if (!testo.trim()) { stato.textContent = 'Non c’è testo da copiare.'; return; }
  const ok = await copiaAppunti(`${istruzione}\n\n---\n${testo.trim()}\n---`);
  const n = parole(testo);
  stato.textContent = ok ? `Copiato: ${parte ? 'passaggio selezionato' : 'scena intera'} (${n} ${n === 1 ? 'parola' : 'parole'}). Incollalo nell’app AI.` : 'Non è stato possibile copiare negli appunti.';
}
document.addEventListener('click', e => { if (e.target.closest('[data-ai]')) copiaPerAi(); });
document.addEventListener('mousedown', e => { if (e.target.closest('[data-ai]')) e.preventDefault(); }); // la selezione resta
document.addEventListener('change', e => {
  if (!e.target.matches('[data-ai-prompt]')) return;
  aiOpz.prompt = e.target.value; salvaAiOpz();
  const l = $('.ai-personale'); if (l) { l.hidden = aiOpz.prompt !== 'personale'; if (!l.hidden) l.querySelector('textarea').focus(); }
});
document.addEventListener('input', e => { if (e.target.matches('[data-ai-personale]')) { aiOpz.personale = e.target.value; salvaAiOpz(); } });

const barraFmt = () => `<div class="fmt" role="toolbar" aria-label="Formattazione">${FORMATI.map(([k, v, t]) => `<button type="button" data-f="${k}" data-tip="${t}" aria-label="${t}">${v}</button>`).join('')}<button type="button" data-sin data-tip="Sinonimi e contrari della parola selezionata (Ctrl+Alt+S)">Sinonimi e contrari</button><button type="button" data-ort aria-pressed="true" data-tip="Attiva o disattiva la correzione ortografica del browser (sottolinea le parole che non conosce).\nPer funzionare, il controllo ortografico deve essere attivo anche in Chrome, con l’italiano tra le lingue: Impostazioni → Lingue → Controllo ortografico (su Chromebook: Impostazioni → Lingue e input).">Ortografia</button><button type="button" data-conc data-tip="Mostra solo il testo, a tutto schermo (Ctrl+Alt+F). Esci con Esc">Concentrazione</button></div><div class="fmt ai-barra">${controlliAi()}</div><div id="sinonimi" hidden></div>`;

function sostituisci(el, da, a, testo) {
  el.focus(); el.setSelectionRange(da, a);
  if (!document.execCommand(testo ? 'insertText' : 'delete', false, testo)) { // execCommand conserva «annulla»
    el.setRangeText(testo, da, a, 'end'); el.dispatchEvent(new Event('input', {bubbles: true}));
  }
}
function formatta(el, f) {
  const v = el.value; let da = el.selectionStart, a = el.selectionEnd;
  if (f[0] === 'h') {
    da = da ? v.lastIndexOf('\n', da - 1) + 1 : 0;
    const fine = v.indexOf('\n', a > el.selectionStart ? a - 1 : a); a = fine < 0 ? v.length : fine;
    const righe = v.slice(da, a).split('\n'), segno = '#'.repeat(+f[1]) + ' ';
    const togli = righe.every(r => r.startsWith(segno));
    const nuovo = righe.map(r => (togli ? '' : segno) + r.replace(/^#{1,6}\s+/, '')).join('\n');
    sostituisci(el, da, a, nuovo); el.setSelectionRange(togli ? da : da + segno.length, da + nuovo.length);
    return;
  }
  while (da < a && /\s/.test(v[da])) da++;
  while (a > da && /\s/.test(v[a - 1])) a--;
  const bit = {g: 2, c: 1, gc: 3}[f], coppia = {s: ['<u>', '</u>'], b: ['~~', '~~'], e: ['==', '==']}[f];
  // estende la selezione ai segni che la circondano, per poterli togliere
  if (bit) { while (v[da - 1] === '*') da--; while (v[a] === '*') a++; }
  else if (v.slice(0, da).endsWith(coppia[0]) && v.slice(a).startsWith(coppia[1])) { da -= coppia[0].length; a += coppia[1].length; }
  const pezzi = v.slice(da, a).split('\n');
  let prima = 0, dopo = 0;
  const nuovo = pezzi.map(r => {
    if (pezzi.length > 1 && !r.trim()) return r;
    const [, tit, resto] = r.match(/^(\s*(?:#{1,3}\s+)?)([\s\S]*?)\s*$/);
    let t = resto, x, y;
    if (bit) {
      const sx = t.match(/^\**/)[0].length, dx = t.slice(sx).match(/\**$/)[0].length;
      const n = sx === t.length ? Math.floor(sx / 2) : Math.min(sx, dx, 3);
      t = sx === t.length ? '' : t.slice(n, t.length - n);
      const m = bit === 3 ? (n === 3 ? 0 : 3) : n ^ bit;
      x = y = '*'.repeat(m);
    } else {
      [x, y] = coppia;
      if (t.startsWith(x) && t.endsWith(y) && t.length >= x.length + y.length) { t = t.slice(x.length, -y.length); x = y = ''; }
    }
    prima = x.length + tit.length; dopo = y.length;
    return tit + x + t + y;
  }).join('\n');
  sostituisci(el, da, a, nuovo);
  el.setSelectionRange(da + (pezzi.length > 1 ? 0 : prima), da + nuovo.length - (pezzi.length > 1 ? 0 : dopo));
}

// resa di un sottoinsieme di Markdown; il testo è reso innocuo (esc) prima di aggiungere i tag
// i segni di formattazione non contano nel decidere se una virgoletta apre o chiude
function tipografiche(t) {
  return t.replace(/["']/g, (q, i) => {
    const prima = t.slice(0, i).replace(/(<\/?u>|[*_~=])+$/, '').slice(-1), dopo = t.slice(i + 1).replace(/^(<\/?u>|[*_~=])+/, '')[0] || '';
    const inizio = !prima || /[\s([{«“‘—–\-\/]/.test(prima);
    if (q === '"') return inizio || (/['’]/.test(prima) && /[\p{L}\p{N}]/u.test(dopo)) ? '“' : '”';
    return (inizio || prima === '"') && /\p{L}/u.test(dopo) ? '‘' : '’';
  });
}
// titoli mostrati in Lettura: stesse virgolette e apostrofi tipografici del testo (nei dati restano come scritti)
const tit = t => esc(tipografiche(t));
function inRiga(t) {
  const fissi = [];
  return esc(tipografiche(t.replace(/\\([\\*_~=#<>"'])/g, (_, c) => `\u0000${fissi.push(c) - 1}\u0000`)))
    .replace(/&lt;u&gt;(.+?)&lt;\/u&gt;/g, '<u>$1</u>')
    .replace(/\*\*\*(?=\S)(.*?\S)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(?=\S)(.*?\S\**)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(?=[^\s*])(.*?[^\s*])\*/g, '<em>$1</em>')
    .replace(/(?<![\p{L}\p{N}])__(?=\S)(.*?\S)__(?![\p{L}\p{N}])/gu, '<strong>$1</strong>')
    .replace(/(?<![\p{L}\p{N}])_(?=\S)(.*?\S)_(?![\p{L}\p{N}])/gu, '<em>$1</em>')
    .replace(/~~(?=\S)(.*?\S)~~/g, '<del>$1</del>')
    .replace(/==(?=\S)(.*?\S)==/g, '<mark>$1</mark>')
    .replace(/\u0000(\d+)\u0000/g, (_, i) => esc(fissi[i]));
}
// ogni riga è un capoverso, come si scrive di solito in narrativa
const resa = t => t.split('\n').map((r, i) => {
  if (!r.trim()) return '';
  if (/^\s*(\*\s*){3,}$|^\s*(-\s*){3,}$/.test(r)) return `<p class="stacco" data-r="${i}">* * *</p>`;
  const h = r.match(/^(#{1,3})\s+(.*)$/);
  return h ? `<h4 class="h${h[1].length}" data-r="${i}">${inRiga(h[2])}</h4>` : `<p data-r="${i}">${inRiga(r)}</p>`;
}).join('');
const paginaResa = x => `<div class="resa" data-s="${x.id}">${resa(x.testo) || '<p class="mut">Scena senza testo.</p>'}</div>`;

/* ---------- Carattere di lettura ---------- */
const CARATTERI = ['Literata', 'Lora', 'Merriweather', 'EB Garamond', 'Georgia', 'Atkinson Hyperlegible', 'Lexend', 'Andika'];
let carattere = 'Literata';
try { const c = localStorage.getItem('arcana-carattere'); if (CARATTERI.includes(c)) carattere = c; } catch {}
const usaCarattere = c => document.documentElement.style.setProperty('--lettura', `'${c}'`);
usaCarattere(carattere);

let corpo = 13; // punti tipografici
const usaCorpo = n => {
  corpo = Math.min(28, Math.max(9, n));
  document.documentElement.style.setProperty('--corpo', corpo + 'pt');
};
try { usaCorpo(+localStorage.getItem('arcana-corpo') || corpo); } catch { usaCorpo(corpo); }
document.addEventListener('click', e => {
  const b = e.target.closest('button[data-corpo]');
  if (!b) return;
  usaCorpo(corpo + +b.dataset.corpo);
  misura();
  try { localStorage.setItem('arcana-corpo', corpo); } catch {}
});

const PER_RIGA = 74;
const CAMPIONE = 'La mattina Ettore si alzava presto, metteva l’acqua sul fuoco e guardava la fotografia sul mobile dell’ingresso; il fornaio gli teneva da parte il pane senza che lui lo chiedesse.';
const penna = document.createElement('canvas').getContext('2d');
function larghezzaRiga(font) {
  penna.font = font;
  return Math.floor(penna.measureText(CAMPIONE).width / CAMPIONE.length * PER_RIGA);
}
async function misura() {
  const font = `${corpo}pt "${carattere}"`;
  try { await document.fonts.load(font); } catch {}
  const radice = document.documentElement.style;
  radice.setProperty('--colonna', larghezzaRiga(`${font}, Georgia, serif`) + 'px');
  radice.setProperty('--colonna-scene', larghezzaRiga('16px system-ui, sans-serif') + 'px');
}
misura();

/* ---------- Copie automatiche (IndexedDB) ---------- */
const OGNI = 10 * 60 * 1000, MASSIMO = 36;
let copie = []; // copie del progetto aperto, dalla più recente
const leggiCopie = async pid => db ? (await req(db.transaction('copie').objectStore('copie').index('pid').getAll(pid))).sort((a, b) => b.n - a.n) : [];
const archivio = () => db.transaction('copie', 'readwrite').objectStore('copie');
async function copia(pr) {
  if (!db) return;
  const vecchie = await leggiCopie(pr.id);
  if (vecchie[0]?.dati.modificato === pr.modificato) return; // niente di nuovo
  await req(archivio().add({pid: pr.id, quando: new Date().toISOString(), dati: structuredClone(pr)}));
  for (const c of vecchie.slice(MASSIMO - 1)) await req(archivio().delete(c.n));
}
const elencoCopie = () => !db ? '<p class="mut">Non disponibili in questo browser.</p>' : copie.map(c => `<div class="row" style="margin-top:6px"><span>${new Date(c.quando).toLocaleString('it-IT')}</span><span class="mut">${c.dati.scene.length} scene · ${c.dati.scene.reduce((n, x) => n + parole(x.testo), 0)} parole</span><button data-a="ripristina" data-id="${c.n}">Ripristina</button></div>`).join('') || '<p class="mut">Ancora nessuna copia.</p>';
async function mostraCopie() {
  if (!P) return;
  copie = await leggiCopie(P.id);
  if ($('#copie')) $('#copie').innerHTML = elencoCopie();
}
async function giroCopie() {
  try { await salva(); for (const pr of elenco) await copia(pr); await mostraCopie(); }
  catch (e) { console.warn('Copia automatica non riuscita', e); $('#stato').textContent = 'Copia automatica non riuscita: usa «Salva JSON»'; }
}

/* ---------- Salvataggio automatico su file (File System Access: Chrome e derivati) ----------
   Un file per progetto. Se il file cambia fuori dall'app (cartella sincronizzata, altro dispositivo)
   non viene sovrascritto: decide l'utente. */
let fr = null, fileStato = '', fileTimer = new Map(), fileCoda = Promise.resolve(); // fr: {pid, handle, visto, versione, quando}
const fileDisponibile = () => !!db && 'showSaveFilePicker' in window;
const fileArchivio = modo => db.transaction('file', modo).objectStore('file');
const leggiFile = pid => req(fileArchivio('readonly').get(pid));
const PERMESSO = {mode: 'readwrite'};
function segnaFile(rec, esito) {
  if (rec.pid !== P?.id) return;
  fr = rec; fileStato = esito;
  if (!timer) stato();
}
function programmaFile(pr) {
  if (!fileDisponibile()) return;
  clearTimeout(fileTimer.get(pr.id));
  fileTimer.set(pr.id, setTimeout(() => accodaFile(pr), 1500));
}
const accodaFile = pr => fileCoda = fileCoda.then(() => scriviFile(pr)).catch(e => console.warn('File', e));
// il file è ancora come l'abbiamo lasciato?
async function fileEstraneo(rec, f) {
  if (rec.visto === undefined || f.lastModified === rec.visto) return false;
  try { return JSON.parse(await f.text()).modificato !== rec.versione; } catch { return true; }
}
async function scriviFile(pr) {
  const rec = await leggiFile(pr.id);
  if (!rec) return;
  try {
    if (await rec.handle.queryPermission(PERMESSO) !== 'granted') return segnaFile(rec, 'permesso');
    if (await fileEstraneo(rec, await rec.handle.getFile())) return segnaFile(rec, 'cambiato');
    if (rec.versione !== pr.modificato) {
      const versione = pr.modificato, testo = JSON.stringify(pr, null, 2);
      const w = await rec.handle.createWritable();
      await w.write(testo); await w.close();
      Object.assign(rec, {versione, quando: Date.now(), visto: (await rec.handle.getFile()).lastModified});
      await req(fileArchivio('readwrite').put(rec));
    }
    segnaFile(rec, 'ok');
  } catch (e) { console.warn('Scrittura su file non riuscita', e); segnaFile(rec, 'errore'); }
}
async function mostraFile() {
  if (!fileDisponibile()) return;
  const pr = P, rec = await leggiFile(pr.id);
  if (!rec || pr !== P) return;
  fr = rec; await accodaFile(pr);
}
const scollega = async pid => { if (db) await req(fileArchivio('readwrite').delete(pid)); if (P?.id === pid) { fr = null; fileStato = ''; } };
function scegliAzione(msg, scelte) {
  return new Promise(ok => {
    const d = document.createElement('dialog');
    d.innerHTML = `<p>${esc(msg)}</p><div class="row">${scelte.map(([v, t]) => `<button type="button" value="${v}">${t}</button>`).join('')}<button type="button" value="" class="pri">Annulla</button></div>`;
    const chiudi = v => { d.close(); d.remove(); ok(v); };
    d.addEventListener('click', e => { const b = e.target.closest('button'); if (b) chiudi(b.value); });
    d.addEventListener('cancel', e => { e.preventDefault(); chiudi(''); });
    document.body.append(d); d.showModal();
  });
}
async function collegaFile() {
  let handle;
  try {
    handle = await showSaveFilePicker({suggestedName: nomeFile() + '.arcana.json', types: [{description: 'Progetto Arcana Narrativa', accept: {'application/json': ['.json']}}]});
  } catch (e) {
    if (e.name !== 'AbortError') await chiedi('Qui non è possibile scegliere un file. Apri l’app direttamente in Chrome, non in un’anteprima dentro un’altra pagina.', {annulla: false});
    return;
  }
  const pr = P, f = await handle.getFile(), rec = {pid: pr.id, handle};
  if (f.size) {
    let d = null; try { d = normalizza(JSON.parse(await f.text())); } catch {}
    if (d?.id !== pr.id) {
      if (!await chiedi(d ? `Il file contiene un altro progetto («${d.titolo || 'Senza titolo'}»). Sovrascriverlo?` : 'Il file non è vuoto e non è un progetto di Arcana Narrativa. Sovrascriverlo?')) return;
    } else if (d.modificato > pr.modificato) Object.assign(rec, {visto: 0, versione: ''}); // più recente del browser: si chiede
  }
  await req(fileArchivio('readwrite').put(rec));
  fr = rec; await accodaFile(pr);
  if (fileStato === 'cambiato') await risolviFile();
}
async function risolviFile() {
  const rec = fr, pr = P;
  const scelta = await scegliAzione('Il file collegato è stato modificato fuori da questa finestra. Quale versione vuoi tenere?', [['carica', 'Quella del file'], ['scrivi', 'Quella del browser']]);
  if (!scelta) return;
  if (scelta === 'scrivi') {
    Object.assign(rec, {visto: undefined, versione: ''});
    await req(fileArchivio('readwrite').put(rec));
    return accodaFile(pr);
  }
  try {
    const f = await rec.handle.getFile(), n = normalizza(JSON.parse(await f.text()));
    if (n.id !== pr.id) throw new Error('contiene un altro progetto.');
    await salva(); await copia(pr); // la versione del browser resta tra le copie automatiche
    Object.assign(rec, {visto: f.lastModified, versione: n.modificato, quando: f.lastModified});
    await req(fileArchivio('readwrite').put(rec));
    await scrivi(n);
    elenco = elenco.map(x => x.id === n.id ? n : x);
    apri(n);
  } catch (e) { await chiedi('Impossibile leggere il file: ' + e.message, {annulla: false}); }
}
async function premiFile() {
  if (!fr) return collegaFile();
  if (fileStato === 'permesso') {
    // la richiesta di permesso deve partire direttamente dal clic
    if (await fr.handle.requestPermission(PERMESSO) === 'granted') { await accodaFile(P); if (fileStato === 'cambiato') await risolviFile(); }
    return;
  }
  if (fileStato === 'cambiato') return risolviFile();
  const scelta = await scegliAzione(`File collegato: ${fr.handle.name}${fileStato === 'errore' ? '\nL’ultima scrittura non è riuscita: il file potrebbe essere stato spostato o eliminato.' : ''}`, [['riprova', 'Aggiorna ora'], ['scollega', 'Scollega']]);
  if (scelta === 'scollega') { await scollega(P.id); stato(); }
  if (scelta === 'riprova') await accodaFile(P);
}

/* ---------- Commenti in Lettura ----------
   L'ancora è il testo reso (citazione, contesto, posizione): regge alle modifiche altrove nella scena. */
let bozza = null; // commento in scrittura: {pid, sid, id, testo, ...ancora}
function trovaAncora(t, c) {
  let meglio = -1, voto = -Infinity;
  for (let i = t.indexOf(c.cit); c.cit && i >= 0; i = t.indexOf(c.cit, i + 1)) {
    const v = (t.slice(0, i).endsWith(c.prima) ? 1e7 : 0) + (t.startsWith(c.dopo, i + c.cit.length) ? 1e7 : 0) - Math.abs(i - c.pos);
    if (v > voto) { voto = v; meglio = i; }
  }
  return meglio;
}
function segna(pag, da, a, id) {
  const w = document.createTreeWalker(pag, NodeFilter.SHOW_TEXT), nodi = [];
  for (let n, inizio = 0; (n = w.nextNode()); inizio += n.length) nodi.push([n, inizio, n.length]);
  for (const [n, inizio, lung] of nodi) {
    const x = Math.max(da - inizio, 0), y = Math.min(a - inizio, lung);
    if (x >= y) continue;
    const r = document.createRange(), m = document.createElement('span');
    r.setStart(n, x); r.setEnd(n, y); m.className = 'commentato'; m.dataset.c = id; r.surroundContents(m);
  }
}
const modulo = () => `<textarea id="testoCommento" aria-label="Testo del commento" placeholder="Commento…">${esc(bozza.testo)}</textarea>
  <div class="row"><button type="button" class="pri" data-cm="salva">Salva</button><button type="button" data-cm="annulla">Annulla</button></div>`;
function scheda(c, sid, perso) {
  const corpoScheda = bozza?.id === c.id ? modulo() : `<p>${esc(c.testo)}</p><div class="row"><button type="button" data-cm="modifica">Modifica</button><button type="button" data-cm="elimina">Elimina</button></div>`;
  return `<div class="nota" data-c="${c.id}" data-s="${sid}"><q>${esc(c.mostra || c.cit)}</q>${perso ? '<div class="avviso">Il testo commentato è cambiato.</div>' : ''}${corpoScheda}</div>`;
}
function decora() {
  const margine = $('.margine');
  if (!margine) return;
  if (bozza && bozza.pid !== P.id) bozza = null;
  let html = '';
  document.querySelectorAll('.resa[data-s]').forEach(pag => {
    const x = trova('sc', pag.dataset.s);
    const voci = [...x.commenti, ...(bozza?.sid === x.id && !x.commenti.some(c => c.id === bozza.id) ? [bozza] : [])];
    voci.map(c => ({c, i: trovaAncora(pag.textContent, c)})).sort((a, b) => (a.i < 0 ? 1e9 : a.i) - (b.i < 0 ? 1e9 : b.i)).forEach(({c, i}) => {
      if (i >= 0) segna(pag, i, i + c.cit.length, c.id);
      html += scheda(c, x.id, i < 0);
    });
  });
  margine.innerHTML = html || '<p class="mut suggerimento">Per commentare, seleziona un passo del testo.</p>';
  guardia.disconnect(); guardia.observe($('.libro'));
  disponi();
}
// allinea ogni nota al passo commentato, senza sovrapposizioni
function disponi() {
  const margine = $('.margine');
  if (!margine) return;
  const affiancato = matchMedia('(min-width:1040px)').matches, alto = margine.getBoundingClientRect().top;
  let fine = 0;
  margine.querySelectorAll('.nota').forEach(n => {
    if (!affiancato) { n.style.top = ''; return; }
    const segno = $(`.commentato[data-c="${n.dataset.c}"]`) || $(`.resa[data-s="${n.dataset.s}"]`);
    const top = Math.max(segno.getBoundingClientRect().top - alto, fine);
    n.style.top = top + 'px'; fine = top + n.offsetHeight + 8;
  });
  margine.style.minHeight = affiancato ? fine + 'px' : '';
}
const guardia = new ResizeObserver(() => disponi());
addEventListener('resize', () => disponi());
document.fonts.addEventListener('loadingdone', () => disponi());

function selezione() {
  const sel = getSelection();
  if (vista !== 'Lettura' || !sel.rangeCount || sel.isCollapsed) return null;
  const r = sel.getRangeAt(0), pag = r.startContainer.parentElement?.closest('.resa[data-s]');
  if (!pag || !pag.contains(r.endContainer)) return null; // un commento sta dentro una sola scena
  const prima = document.createRange(); prima.selectNodeContents(pag); prima.setEnd(r.startContainer, r.startOffset);
  const tutto = pag.textContent;
  let da = prima.toString().length, a = da + r.toString().length;
  while (da < a && /\s/.test(tutto[da])) da++;
  while (a > da && /\s/.test(tutto[a - 1])) a--;
  if (da === a) return null;
  return {r, ancora: {sid: pag.dataset.s, cit: tutto.slice(da, a), mostra: sel.toString().trim(), pos: da, prima: tutto.slice(Math.max(0, da - 30), da), dopo: tutto.slice(a, a + 30)}};
}
const fumetto = Object.assign(document.createElement('button'), {type: 'button', id: 'fumetto', hidden: true, textContent: 'Commenta', title: 'Ctrl+Alt+M'});
document.body.append(fumetto);
document.addEventListener('selectionchange', () => {
  const x = selezione();
  fumetto.hidden = !x;
  if (!x) return;
  const q = [...x.r.getClientRects()].at(-1);
  fumetto.style.left = Math.max(8, Math.min(q.right + scrollX - 40, document.documentElement.clientWidth - 110)) + 'px';
  fumetto.style.top = q.bottom + scrollY + 6 + 'px';
});
function scriviBozza(nuova) {
  bozza = nuova; disegna();
  const t = $('#testoCommento');
  t?.focus({preventScroll: true}); t?.closest('.nota').scrollIntoView({block: 'nearest'});
}
function commenta() {
  const x = selezione();
  if (!x) return;
  getSelection().removeAllRanges();
  scriviBozza({pid: P.id, id: uid(), testo: '', creato: new Date().toISOString(), ...x.ancora});
}
function salvaCommento() {
  if (!bozza.testo.trim()) return $('#testoCommento').focus();
  const x = trova('sc', bozza.sid), {pid, sid, ...c} = bozza, i = x.commenti.findIndex(v => v.id === c.id);
  if (i < 0) x.commenti.push(c); else x.commenti[i] = c;
  bozza = null; tocca(); disegna();
}
const evidenzia = id => document.querySelectorAll('[data-c]').forEach(e => e.classList.toggle('attivo', e.dataset.c === id));
fumetto.addEventListener('mousedown', e => e.preventDefault()); // la selezione resta
fumetto.addEventListener('click', commenta);
document.addEventListener('input', e => { if (e.target.id === 'testoCommento') { bozza.testo = e.target.value; disponi(); } });
document.addEventListener('keydown', e => {
  if (vista !== 'Lettura') return;
  if (e.ctrlKey && e.altKey && e.code === 'KeyM') { e.preventDefault(); commenta(); }
  if (e.target.id === 'testoCommento') {
    if (e.key === 'Escape') { bozza = null; disegna(); }
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); salvaCommento(); }
  }
});
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-cm]'), elem = e.target.closest('.nota, .commentato');
  if (!b) {
    if (!elem || e.target.closest('textarea')) return;
    const id = elem.dataset.c;
    evidenzia(id);
    $(elem.matches('.nota') ? `.commentato[data-c="${id}"]` : `.nota[data-c="${id}"]`)?.scrollIntoView({block: 'nearest'});
    return;
  }
  const n = b.closest('.nota'), x = trova('sc', n.dataset.s), c = x.commenti.find(v => v.id === n.dataset.c);
  if (b.dataset.cm === 'salva') salvaCommento();
  if (b.dataset.cm === 'annulla') { bozza = null; disegna(); }
  if (b.dataset.cm === 'modifica') scriviBozza({pid: P.id, sid: x.id, ...c});
  if (b.dataset.cm === 'elimina' && await chiedi('Eliminare il commento?')) {
    x.commenti = x.commenti.filter(v => v !== c); tocca(); disegna();
  }
});

/* ---------- Sinonimi ---------- */
let dizionario = null, contrari = null, sin = null; // sin: parola selezionata nel testo {sid, da, a, parola}
async function righeCompresse(sel) {
  const byte = Uint8Array.from(atob($(sel).textContent), c => c.charCodeAt(0));
  return (await new Response(new Blob([byte]).stream().pipeThrough(new DecompressionStream('gzip'))).text()).split('\n');
}
// motore dei nomi (src/nomi-motore.js): decompresso e creato solo alla prima richiesta
let nomi = null;
async function caricaNomi() {
  if (!nomi) nomi = new Function((await righeCompresse('#nomi')).join('\n') + '\nreturn Nomi;')();
  return nomi;
}
async function caricaDizionario() {
  if (dizionario) return;
  const righe = await righeCompresse('#thes');
  const d = new Map();
  for (let i = 1; i < righe.length; i++) {
    const [parola, n] = righe[i].split('|');
    if (!/^\d+\s*$/.test(n || '')) continue;
    d.set(parola.toLowerCase(), righe.slice(i + 1, i + 1 + +n).map(r => { const [senso, ...voci] = r.trim().split('|'); return {senso, voci}; }));
    i += +n;
  }
  contrari = new Map((await righeCompresse('#contr')).map(r => { const [parola, tipi, ...voci] = r.split('\t'); return [parola, {tipi, voci}]; }));
  dizionario = d;
}
// risale da plurali e forme verbali regolari alla voce del dizionario; le forme irregolari restano escluse
const DESINENZE_VERBO = {
  are: 'o i a iamo ate ano avo avi ava avamo avate avano ai asti ò ammo aste arono ato ata ati ate ando erò erai erà eremo erete eranno erei erebbe erebbero assi asse assero ino',
  ere: 'o i e iamo ete ono evo evi eva evamo evate evano ei esti é emmo este erono ette ettero uto uta uti ute endo erò erai erà eremo erete eranno erei erebbe erebbero essi esse essero a ano',
  ire: 'o i e iamo ite ono isco isci isce iscono ivo ivi iva ivamo ivate ivano ii isti ì immo iste irono ito ita iti ite endo irò irai irà iremo irete iranno irei irebbe irebbero issi isse issero a ano'
};
const NOMINALI = [['chi','co'],['che','ca'],['ghi','go'],['ghe','ga'],['ci','cia'],['gi','gia'],['chi','chio'],['i','o'],['i','e'],['i','io'],['e','a'],['a','o']];
function formeBase(parola) {
  const w = parola.toLowerCase(), trovate = new Map();
  const prova = (l, verbo) => {
    if (trovate.has(l)) return;
    const sensi = dizionario.get(l)?.filter(v => verbo === null || /^\(v/.test(v.senso) === verbo) || [];
    const c = contrari.get(l), opposti = c && (verbo === null || c.tipi.includes(verbo ? 'v' : 'n')) ? c.voci : [];
    if (sensi.length || opposti.length) trovate.set(l, {sensi, opposti});
  };
  prova(w, null);
  const senzaPronome = w.replace(/(?<=(ar|er|ir|ando|endo))(glielo|gliela|lo|la|li|le|mi|ti|si|ci|vi|ne|gli)$/, '');
  if (senzaPronome !== w) prova(senzaPronome.endsWith('r') ? senzaPronome + 'e' : senzaPronome, true);
  for (const [fine, base] of NOMINALI) if (w.endsWith(fine) && w.length > fine.length + 1) prova(w.slice(0, -fine.length) + base, false);
  for (const [coniugazione, elenco] of Object.entries(DESINENZE_VERBO))
    for (const fine of elenco.split(' ')) if (w.endsWith(fine) && w.length > fine.length + 1) prova(w.slice(0, -fine.length) + coniugazione, true);
  return [...trovate].slice(0, 4);
}
function parolaNelTesto(el) {
  let da = el.selectionStart, a = el.selectionEnd;
  const v = el.value, lettera = /[\p{L}]/u;
  if (da === a) { while (da > 0 && lettera.test(v[da - 1])) da--; while (a < v.length && lettera.test(v[a])) a++; }
  const scelta = v.slice(da, a), m = scelta.match(/^([^\p{L}]*(?:\p{L}+['’](?=\p{L}))?)([\s\S]*?)[^\p{L}]*$/u);
  return {da: da + m[1].length, a: da + m[1].length + m[2].length, parola: m[2]};
}
async function mostraSinonimi(cercata) {
  const riquadro = $('#sinonimi'), el = $('textarea[data-k=testo]');
  if (!riquadro || !el) return;
  if (cercata === undefined) { sin = {sid: el.dataset.id, ...parolaNelTesto(el)}; cercata = sin.parola; }
  riquadro.hidden = false;
  riquadro.innerHTML = `<div class="row" style="flex-wrap:nowrap"><input id="cercaSin" aria-label="Parola da cercare" placeholder="Parola in forma base…" value="${esc(cercata)}"><button type="button" data-cerca>Cerca</button><button type="button" data-chiudi aria-label="Chiudi i sinonimi">×</button></div><div id="esitoSin" role="status">Caricamento…</div>`;
  if (!cercata) $('#cercaSin').focus();
  try {
    await caricaDizionario();
    const trovate = formeBase(cercata.trim());
    const esito = $('#esitoSin');
    if (!esito) return;
    esito.innerHTML = !cercata ? '' : trovate.map(([lemma, {sensi, opposti}]) => `<h3>${esc(lemma)}</h3>${lemma !== cercata.toLowerCase() ? '<p class="mut">Forma base: adatta a mano la voce scelta (genere, numero, tempo).</p>' : ''}${sensi.map(v => `<div class="row senso"><span class="mut">${esc(v.senso)}</span>${v.voci.map(x => `<button type="button" data-voce="${esc(x.replace(/\s*\([^)]*\)/g, ''))}">${esc(x)}</button>`).join('')}</div>`).join('')}${opposti.length ? `<div class="row senso"><span class="mut">Contrari (significati non distinti)</span>${opposti.map(x => `<button type="button" data-voce="${esc(x)}">${esc(x)}</button>`).join('')}</div>` : ''}`).join('')
      || '<p class="mut">Nessuna voce. Prova con la forma base (infinito o singolare).</p>';
    if (trovate.some(([, t]) => t.opposti.length)) esito.insertAdjacentHTML('beforeend', '<p class="mut">Contrari: <a href="https://it.wiktionary.org" target="_blank" rel="noopener">Wikizionario</a> (CC BY-SA 4.0), estratti con wiktextract.</p>');
  } catch (e) { console.warn(e); $('#esitoSin').textContent = 'Il dizionario non si carica in questo browser.'; }
}
function inserisciSinonimo(voce) {
  const el = $('textarea[data-k=testo]');
  // senza una parola di partenza, la voce va al posto del cursore
  if (!sin || sin.sid !== el.dataset.id || el.value.slice(sin.da, sin.a) !== sin.parola) sin = {sid: el.dataset.id, ...parolaNelTesto(el)};
  if (/^\p{Lu}/u.test(sin.parola)) voce = voce[0].toUpperCase() + voce.slice(1);
  const da = sin.da;
  sostituisci(el, da, sin.a, voce);
  sin = {sid: el.dataset.id, da, a: da + voce.length, parola: voce};
  el.setSelectionRange(da, sin.a);
}
document.addEventListener('mousedown', e => { if (e.target.closest('[data-sin], [data-voce]')) e.preventDefault(); });
document.addEventListener('click', e => {
  if (e.target.closest('[data-sin]')) mostraSinonimi();
  if (e.target.closest('[data-chiudi]')) $('#sinonimi').hidden = true;
  if (e.target.closest('[data-cerca]')) mostraSinonimi($('#cercaSin').value);
  const v = e.target.closest('[data-voce]');
  if (v) inserisciSinonimo(v.dataset.voce);
});
document.addEventListener('keydown', e => {
  if (vista !== 'Scene') return;
  if (e.ctrlKey && e.altKey && e.code === 'KeyS') { e.preventDefault(); mostraSinonimi(); }
  if (e.key === 'Enter' && e.target.id === 'cercaSin') { e.preventDefault(); mostraSinonimi(e.target.value); }
  if (e.key === 'Escape' && $('#sinonimi')) $('#sinonimi').hidden = true;
});

/* ---------- Viste ---------- */
/* ---------- Luoghi, oggetti, relazioni ---------- */
let selL = null, selO = null, selM = null, selC = null, filtroR = '', alRel = ''; // alRel: situazione dopo quella relazione ('' = l'ultima)
const TIPI_GEO = ['Continente','Paese','Regione','Città','Quartiere','Via','Piazza','Viale','Strada','Ambiente naturale'];
const TIPI_INTERNI = ['Edificio','Piano','Stanza','Mobile','Contenitore','Scomparto','Veicolo'];
const TIPI_LUOGO = [...TIPI_GEO, ...TIPI_INTERNI];
const GRUPPI_LUOGO = {geo: 'Luoghi geografici', interno: 'Edifici, interni, veicoli', altro: 'Altri luoghi (tipo libero o non indicato)'};
const STRADE = ['Via','Piazza','Viale','Strada'];
const ALL_APERTO = ['Continente','Paese','Regione','Città','Quartiere',...STRADE,'Ambiente naturale'];
// per ogni tipo, i tipi di contenitore che non richiedono conferma (il primo livello è sempre ammesso)
const AMMESSO_IN = {
  'Continente': [],
  'Paese': ['Continente'],
  'Regione': ['Continente','Paese','Regione'],
  'Città': ['Continente','Paese','Regione','Ambiente naturale'],
  'Quartiere': ['Città','Quartiere'],
  'Via': ['Città','Quartiere'], 'Piazza': ['Città','Quartiere'], 'Viale': ['Città','Quartiere'],
  'Strada': ['Continente','Paese','Regione','Città','Quartiere','Ambiente naturale'],
  'Ambiente naturale': ['Continente','Paese','Regione','Città','Quartiere','Ambiente naturale'],
  'Edificio': [...ALL_APERTO, 'Edificio'],
  'Piano': ['Edificio','Veicolo'],
  'Stanza': ['Edificio','Piano','Stanza','Veicolo','Ambiente naturale'],
  'Mobile': ['Edificio','Piano','Stanza','Veicolo','Ambiente naturale',...STRADE],
  'Contenitore': ['Edificio','Piano','Stanza','Mobile','Contenitore','Scomparto','Veicolo','Ambiente naturale',...STRADE],
  'Scomparto': ['Edificio','Stanza','Mobile','Contenitore','Scomparto','Veicolo'],
  'Veicolo': [...ALL_APERTO, 'Edificio','Piano','Stanza','Veicolo']
};
const CON_ARTICOLO = {'Continente':'un continente','Paese':'un paese','Regione':'una regione','Città':'una città','Quartiere':'un quartiere','Via':'una via','Piazza':'una piazza','Viale':'un viale','Strada':'una strada','Ambiente naturale':'un ambiente naturale','Edificio':'un edificio','Piano':'un piano','Stanza':'una stanza','Mobile':'un mobile','Contenitore':'un contenitore','Scomparto':'uno scomparto','Veicolo':'un veicolo'};
// il tipo resta testo libero: si riconoscono solo quelli in elenco, senza badare alle maiuscole
const tipoNoto = t => TIPI_LUOGO.find(k => k.toLocaleLowerCase('it') === String(t || '').trim().toLocaleLowerCase('it')) || null;
const famigliaLuogo = t => TIPI_GEO.includes(tipoNoto(t)) ? 'geo' : tipoNoto(t) ? 'interno' : 'altro';
const nomeDi = x => x?.nome || 'Senza nome';
const luogoDi = id => P.luoghi.find(l => l.id === id);
function percorso(id) {
  const out = [];
  for (let l = luogoDi(id); l; l = luogoDi(l.dentro)) out.unshift(nomeDi(l));
  return out.join(' › ');
}
function dentroDi(id, contenitore) {
  for (let l = luogoDi(id); l; l = luogoDi(l.dentro)) if (l.id === contenitore) return true;
  return false;
}
// collocazione insolita: si confronta col primo antenato di tipo riconosciuto (un livello senza tipo non nasconde l'anomalia)
function fuoriPosto(l) {
  const tipo = tipoNoto(l.tipo);
  if (!tipo) return null;
  for (let su = luogoDi(l.dentro), n = 0; su && n < 50; su = luogoDi(su.dentro), n++) {
    const tipoSu = tipoNoto(su.tipo);
    if (tipoSu) return AMMESSO_IN[tipo].includes(tipoSu) ? null : {luogo: l, tipo, su, tipoSu};
  }
  return null;
}
const descriviLuogo = (l, tipo) => CON_ARTICOLO[tipo] + (l.nome.trim() ? ` («${l.nome.trim()}»)` : '');
const chiaveFuori = a => `${a.luogo.id}|${a.tipo}|${a.su.id}|${a.tipoSu}`;
const messaggioFuori = a => { const m = `${descriviLuogo(a.luogo, a.tipo)} dentro ${descriviLuogo(a.su, a.tipoSu)} è una collocazione insolita.`; return m[0].toUpperCase() + m.slice(1); };
// anomalie del luogo e di tutto ciò che contiene (cambiando tipo o posizione cambiano anche quelle dei discendenti)
const fuoriPostoDi = l => [l, ...P.luoghi.filter(x => x !== l && dentroDi(x.id, l.id))].map(fuoriPosto).filter(Boolean);
// luoghi in ordine gerarchico: [luogo, profondità]
const albero = (su = '', liv = 0) => P.luoghi.filter(l => (luogoDi(l.dentro) ? l.dentro : '') === su).flatMap(l => [[l, liv], ...albero(l.id, liv + 1)]);
// relazioni predefinite: [nome, tipi ammessi per il soggetto, tipi ammessi per il complemento]; p personaggio, o oggetto, l luogo
const RELAZIONI = [
  ['Parentela', ['coniuge di','partner di','ex di','genitore di','figlio/a di','fratello o sorella di','nonno/a di','nipote (di nonno/a) di','zio/a di','nipote (di zio/a) di','cugino/a di','parente di'].map(n => [n, 'p', 'p'])],
  ['Rapporti fra personaggi', ['amico/a di','nemico/a di','innamorato/a di','rivale di','alleato/a di','collega di','capo di','maestro/a di','allievo/a di','sospetta di','non si fida di','ricatta','protegge','ha ucciso'].map(n => [n, 'p', 'p'])],
  ['Azioni e conoscenza', [['conosce','p','plo'],['cerca','p','plo'],['segue','p','p'],['possiede','p','ol'],['porta con sé','p','o'],['usa','p','o'],['ha rubato','p','o'],['ha creato','p','o'],['ha distrutto','p','ol']]],
  ['Posizione', [['si trova in','po','l'],['si nasconde in','p','l'],['è nascosto in','o','lo'],['si trova dentro','o','o'],['contiene','lo','o'],['ospita','l','p']]],
  ['Personaggi e luoghi', [['abita in','p','l'],['lavora in','p','l'],['è nato/a in','p','l'],['è diretto/a a','p','l'],['è morto/a in','p','l']]],
  ['Oggetti e luoghi', [['appartiene a','ol','p'],['è stato creato da','o','p'],['è destinato a','o','p'],['raffigura','o','plo'],['proviene da','o','l'],['apre','o','ol'],['fa parte di','o','o'],['è collegato a','o','o']]],
  ['Fra luoghi', [['comunica con','l','l'],['confina con','l','l'],['è vicino a','l','l'],['si vede da','l','l']]]
];
const DEF_REL = new Map(RELAZIONI.flatMap(([, v]) => v.map(([n, da, a]) => [n, {da, a}])));
const GENERI = [['p','personaggi','Personaggi','personaggio'],['l','luoghi','Luoghi','luogo'],['o','oggetti','Oggetti','oggetto']];
const tuttiE = () => GENERI.flatMap(([g, coll]) => P[coll].map(x => ({g, x})));
const entita = id => tuttiE().find(e => e.x.id === id);
const nomeE = id => entita(id) ? nomeDi(entita(id).x) : '…';
const frase = r => `${nomeE(r.a)} ${r.rel || '…'} ${nomeE(r.b)}`;
function titoloR(r) {
  const i = P.scene.findIndex(x => x.id === r.scena);
  return `${P.relazioni.indexOf(r) + 1}. ${frase(r)}${i < 0 ? '' : ` (scena ${i + 1})`}`;
}
// ultima posizione nota, secondo l'ordine dell'elenco: in un luogo, oppure insieme a chi o a che cosa porta o contiene
function posizioni(fino = '') {
  const pos = new Map();
  const metti = (chi, dove) => {
    const e = entita(dove), c = entita(chi);
    if (!e || !c || c.g === 'l') return;
    pos.set(chi, e.g === 'l' ? {luogo: dove} : {con: dove});
  };
  for (const r of P.relazioni) {
    if (['si trova in','si nasconde in','è nascosto in','si trova dentro','è morto/a in'].includes(r.rel)) metti(r.a, r.b);
    if (['contiene','ospita','porta con sé'].includes(r.rel)) metti(r.b, r.a);
    if (r.id === fino) break;
  }
  return pos;
}
// risale la catena «con …» fino al luogo
function dove(pos, id) {
  const catena = [], visti = new Set([id]);
  let q = pos.get(id);
  while (q?.con && !visti.has(q.con)) { visti.add(q.con); catena.push(q.con); q = pos.get(q.con); }
  return {luogo: q?.luogo || '', con: catena[0] || ''};
}
function testoDove(pos, id) {
  const d = dove(pos, id), luogo = d.luogo ? percorso(d.luogo) : '';
  if (d.con) return `con ${nomeE(d.con)}${luogo ? ` (${luogo})` : ''}`;
  return luogo;
}
const linkR = elenco => elenco.map(r => `<button type="button" data-a="apriRel" data-id="${r.id}">${esc(titoloR(r))}</button>`).join('');
// scene in cui un personaggio è presente o è il punto di vista, con il capitolo nei romanzi
function sceneDi(id) {
  const elenco = P.scene.map((s, i) => [s, i + 1]).filter(([s]) => inScena(s, id));
  if (!elenco.length) return '<p class="mut">Non è presente in nessuna scena.</p>';
  const righe = elenco.map(([s, n]) => {
    const c = P.tipo === 'romanzo' && P.capitoli.find(c => c.id === s.capitolo);
    return `<li><button type="button" class="vai-scena" data-a="apriScena" data-id="${s.id}" data-tip="Apre questa scena">${c ? `<span class="mut">${tit(c.titolo || 'Capitolo ' + (P.capitoli.indexOf(c) + 1))} · </span>` : ''}${n}. ${tit(nomeS(s))}</button>${povId(s) === id ? ' <span class="mut" title="Punto di vista">(PdV)</span>' : ''}</li>`;
  }).join('');
  return `<details class="scene-di"><summary>Presente in ${elenco.length} ${elenco.length === 1 ? 'scena' : 'scene'}</summary><ul>${righe}</ul></details>`;
}
function legami(id, posizione = true) {
  if (!P.avanzate.relazioni) return '';
  const mie = P.relazioni.filter(r => r.a === id || r.b === id), ora = posizione ? testoDove(posizioni(), id) : '';
  return `<h3>Relazioni</h3>${posizione ? `<p>${ora ? `Ultima posizione: <b>${esc(ora)}</b>` : '<span class="mut">Nessuna posizione registrata.</span>'}</p>` : ''}<div class="list">${linkR(mie)}</div><button type="button" data-a="relDi" data-id="${id}">+ Relazione</button>`;
}
const veloce = (id, a, nome) => `<div class="row nuovo-pg"><input id="${id}" aria-label="${nome}" placeholder="${nome}…" autocomplete="off"><button type="button" data-a="${a}">Aggiungi</button></div>`;
function elencoE(voci, sel, azione, nuovo, et, marca = null) {
  return `<div class="list">${voci.map(([x, liv]) => `<button data-a="${azione}" data-id="${x.id}" class="${x.id === sel ? 'on' : ''}${marca ? ' ' + marca(x).cl : ''}" ${marca && marca(x).tip ? `title="${esc(marca(x).tip)}"` : ''} style="padding-left:${10 + liv * 14}px">${esc(nomeDi(x))}${marca && marca(x).odd ? ' ⚠' : ''}</button>`).join('')}<button data-a="${nuovo}" class="agg">+ ${et}</button></div>`;
}
// il tipo è testo libero: il menu propone i tipi noti, in gruppi; «Altro…» apre un campo di testo
let tipoLibero = null; // id del luogo con campo di testo aperto
function selezioneTipoLuogo(l) {
  const libero = tipoLibero === l.id || (!tipoNoto(l.tipo) && l.tipo.trim() !== ''), noto = libero ? null : tipoNoto(l.tipo);
  const gruppo = (et, voci) => `<optgroup label="${et}">${voci.map(t => `<option ${t === noto ? 'selected' : ''}>${t}</option>`).join('')}</optgroup>`;
  return `<div><label>Tipo<select data-tipoluogo="${l.id}" data-prev="${esc(l.tipo)}"><option value="">—</option>${gruppo(GRUPPI_LUOGO.geo, TIPI_GEO)}${gruppo(GRUPPI_LUOGO.interno, TIPI_INTERNI)}<option value="__altro" ${libero ? 'selected' : ''}>Altro…</option></select></label>${libero ? `<input data-o="lu" data-id="${l.id}" data-k="tipo" value="${esc(l.tipo)}" aria-label="Tipo scritto a mano" placeholder="Scrivi il tipo" autocomplete="off" style="margin-top:6px">` : ''}</div>`;
}
function selezioneDentro(l, sopra) {
  const per = {geo: [], interno: [], altro: []};
  sopra.forEach(([x]) => per[famigliaLuogo(x.tipo)].push(x));
  const gruppi = Object.keys(per).filter(g => per[g].length).map(g => `<optgroup label="${GRUPPI_LUOGO[g]}">${opzioni(per[g].map(x => [x.id, percorso(x.id)]), l.dentro)}</optgroup>`).join('');
  return `<label>Si trova dentro<select data-o="lu" data-id="${l.id}" data-k="dentro" data-prev="${esc(l.dentro)}"><option value="">—</option>${gruppi}</select></label>`;
}
function vistaLuoghi() {
  const l = luogoDi(selL);
  let dettaglio = '<p class="mut">Un luogo può contenerne altri: continente, paese, città, casa, studio, scrivania, cassetto. Parti dal livello che ti serve.</p>';
  if (l) {
    const sopra = albero().filter(([x]) => !dentroDi(x.id, l.id)), fuori = fuoriPosto(l);
    const pos = posizioni(), qui = [...pos.keys()].map(id => [entita(id).x, dove(pos, id)]).filter(([, d]) => d.luogo && dentroDi(d.luogo, l.id));
    dettaglio = `<div class="card">${l.dentro ? `<p class="mut">${esc(percorso(l.id))}</p>` : ''}
      ${campo('Nome', 'lu', 'nome', l.id)}<div id="nm" data-o="lu" data-id="${l.id}">${pannelloNomi('lu', l.id)}</div>
      <div class="g2">${selezioneTipoLuogo(l)}${selezioneDentro(l, sopra)}</div>
      ${fuori ? `<p class="avviso" role="status">⚠ ${esc(messaggioFuori(fuori))} Puoi lasciarla così.</p>` : ''}
      ${campo('Descrizione (disposizione, accessi, atmosfera)', 'lu', 'descrizione', l.id, true)}${campo('Note', 'lu', 'note', l.id, true)}
      <h3>Chi e che cosa si trova qui ora</h3>${qui.length ? `<ul>${qui.map(([x, d]) => `<li>${esc(nomeDi(x))}${d.luogo === l.id ? '' : ` <span class="mut">(${esc(percorso(d.luogo))})</span>`}</li>`).join('')}</ul>` : '<p class="mut">Nessuno e niente.</p>'}
      ${legami(l.id, false)}
      <div class="row" style="margin-top:12px"><button data-a="aggiungiDentro" data-id="${l.id}">+ Luogo al suo interno</button><button data-a="togli" data-o="lu" data-id="${l.id}">Elimina luogo</button></div></div>`;
  }
  const marca = x => ({cl: 'k-' + famigliaLuogo(x.tipo), odd: !!fuoriPosto(x), tip: fuoriPosto(x) ? messaggioFuori(fuoriPosto(x)) : ''});
  const legenda = '<p class="legenda"><span class="k-geo">geografico</span><span class="k-interno">edificio, interno, veicolo</span><span class="k-altro">altro</span></p>';
  return `<div class="cols"><div>${elencoE(albero(), selL, 'selL', 'aggiungiL', 'Aggiungi luogo', marca)}${controlliLuogo()}${legenda}</div><div>${dettaglio}</div></div>`;
}
// scheda Mondo: voci libere (magia, fazioni, culture…), raggruppate per categoria
const CATEGORIE_MONDO = ['Magia', 'Fazione', 'Cultura', 'Religione', 'Lingua', 'Storia', 'Creatura', 'Tecnologia', 'Regola', 'Geografia'];
function vistaMondo() {
  if (orbisAperto) return orbisSezioni() + vistaOrbis();
  if (!P.voci.some(x => x.id === selM)) selM = P.voci[0]?.id ?? null;
  const v = P.voci.find(x => x.id === selM);
  const cat = x => x.categoria.trim() || 'Senza categoria';
  const gruppi = [...new Set(P.voci.map(cat))].sort((a, b) => a === 'Senza categoria' ? 1 : b === 'Senza categoria' ? -1 : a.localeCompare(b, 'it'));
  const lista = gruppi.map(g => `<h4 class="mut" style="margin:10px 0 2px">${esc(g)}</h4>${P.voci.filter(x => cat(x) === g).sort((a, b) => nomeDi(a).localeCompare(nomeDi(b), 'it')).map(x => `<button data-a="selM" data-id="${x.id}" class="${x.id === selM ? 'on' : ''}">${esc(nomeDi(x))}</button>`).join('')}`).join('');
  const usate = [...new Set([...CATEGORIE_MONDO, ...P.voci.map(x => x.categoria.trim()).filter(Boolean)])];
  const dettaglio = !v ? '<p class="mut">Una voce descrive un elemento del mondo che non è un personaggio, un luogo o un oggetto: il sistema magico, una fazione, una religione, una lingua, un evento storico. Dai un nome e una categoria (facoltativa).</p>' : `<div class="card">
    <div class="g2">${campo('Nome', 'vc', 'nome', v.id)}${campo('Categoria', 'vc', 'categoria', v.id, false, 'list="categorieMondo" autocomplete="off" placeholder="Scegli o scrivi"')}<datalist id="categorieMondo">${usate.map(c => `<option value="${esc(c)}">`).join('')}</datalist></div>
    ${campo('Descrizione', 'vc', 'descrizione', v.id, true)}
    <div class="row" style="margin-top:12px"><button data-a="togli" data-o="vc" data-id="${v.id}">Elimina voce</button></div></div>`;
  return `${orbisSezioni()}<div class="cols"><div class="list">${lista}<button data-a="aggiungiVc" class="agg">+ Aggiungi voce</button></div><div>${dettaglio}</div></div>`;
}

// scheda Cronologia: fabula, confronto con l'intreccio, e tutto in ordine di «Quando» (momento nella storia)
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const due = n => String(n).padStart(2, '0');
// r: 0 data riconosciuta (ordinata per data), 1 altro testo (ordine alfabetico con i numeri «naturali»), 2 vuoto
function chiaveQuando(q) {
  const t = (q || '').trim().toLowerCase();
  if (!t) return {r: 2, k: ''};
  const ora = x => { const h = x.match(/(\d{1,2})[:.](\d{2})/); return h ? due(h[1]) + ':' + h[2] : '00:00'; };
  let m, i;
  if ((m = t.match(/(\d{3,4})-(\d{1,2})-(\d{1,2})/))) return {r: 0, k: `${m[1].padStart(4, '0')}-${due(m[2])}-${due(m[3])} ${ora(t.replace(m[0], ''))}`};
  if ((m = t.match(/(\d{1,2})[\/.](\d{1,2})[\/.](\d{3,4})/))) return {r: 0, k: `${m[3].padStart(4, '0')}-${due(m[2])}-${due(m[1])} ${ora(t.replace(m[0], ''))}`};
  if ((m = t.match(/(\d{1,2})\s*[°º]?\s+([a-zà]{3,})\s+(\d{3,4})/)) && (i = MESI.findIndex(x => x.startsWith(m[2]))) >= 0) return {r: 0, k: `${m[3].padStart(4, '0')}-${due(i + 1)}-${due(m[1])} ${ora(t.replace(m[0], ''))}`};
  return {r: 1, k: t};
}
const confrontaQuando = (a, b) => a.r - b.r || (a.r === 0 ? (a.k < b.k ? -1 : a.k > b.k ? 1 : 0) : a.r === 1 ? a.k.localeCompare(b.k, 'it', {numeric: true}) : 0);
function vociCronologia() {
  const v = [];
  P.scene.forEach((s, i) => v.push({o: 'sc', id: s.id, q: s.quando, tipo: 'Scena ' + (i + 1), nome: nomeS(s)}));
  P.eventi.forEach(e => v.push({o: 'ev', id: e.id, q: e.quando, tipo: 'Fatto', nome: nomeEv(e)}));
  if (P.avanzate.relazioni) P.relazioni.forEach(r => v.push({o: 'rl', id: r.id, q: r.quando, tipo: 'Relazione', nome: frase(r)}));
  v.forEach((x, i) => { x.c = chiaveQuando(x.q); x.n = i; });
  return v.sort((a, b) => confrontaQuando(a.c, b.c) || a.n - b.n);
}
function listaPerData() {
  const tutte = vociCronologia(), con = tutte.filter(x => x.c.r < 2), senza = tutte.filter(x => x.c.r === 2 && x.o !== 'rl'), nascoste = tutte.filter(x => x.c.r === 2 && x.o === 'rl').length;
  const b = x => `<button data-a="selC" data-o="${x.o}" data-id="${x.id}" class="${selC && selC.id === x.id ? 'on' : ''}"><span class="mut">${esc(x.q || '—')}</span> · ${esc(x.tipo)}<br>${esc(x.nome)}</button>`;
  return `<button data-a="aggiungiEv" class="agg">+ Aggiungi fatto</button>${con.map(b).join('')}${senza.length ? `<h4 class="mut" style="margin:10px 0 2px">Senza data</h4>${senza.map(b).join('')}` : ''}${nascoste ? `<p class="mut">${nascoste} ${nascoste === 1 ? 'relazione senza data non è elencata' : 'relazioni senza data non sono elencate'}.</p>` : ''}`;
}
// fabula: i fatti (P.eventi) nell'ordine in cui accadono, cioè quello dell'elenco, deciso dall'autore.
// intreccio: le scene, nell'ordine in cui si leggono; ogni fatto indica le scene che lo raccontano.
let cronoVista = 'fabula';
const CRONO_VISTE = [['fabula', 'Fabula'], ['confronto', 'Fabula e intreccio'], ['date', 'Tutto per data']];
const nomeEv = e => e.titolo || 'Fatto senza titolo';
const sceneEv = e => P.scene.flatMap((s, i) => e.scene.includes(s.id) ? [i + 1] : []);
const doveRaccontato = e => { const n = sceneEv(e); return !n.length ? 'non raccontato' : (n.length === 1 ? 'scena ' : 'scene ') + n.join(', '); };
// due fatti con una data riconosciuta, messi in ordine contrario alle date; se a uno manca l'ora si confrontano solo i giorni
function dateContrarie() {
  const v = P.eventi.map((e, n) => ({n, ...chiaveQuando(e.quando)})).filter(x => x.r === 0), ora = x => !x.k.endsWith(' 00:00');
  for (let j = 1; j < v.length; j++) for (let i = 0; i < j; i++) {
    const a = v[i], b = v[j], L = ora(a) && ora(b) ? 16 : 10;
    if (a.k.slice(0, L) > b.k.slice(0, L)) return [a.n, b.n];
  }
  return null;
}
// ordina i fatti con una data; quelli senza restano subito dopo il fatto che li precede
function ordinaFatti(eventi) {
  const gruppi = [{k: '', v: []}];
  for (const e of eventi) { const c = chiaveQuando(e.quando); if (c.r === 0) gruppi.push({k: c.k, v: [e]}); else gruppi.at(-1).v.push(e); }
  return [gruppi[0], ...gruppi.slice(1).sort((a, b) => a.k < b.k ? -1 : a.k > b.k ? 1 : 0)].flatMap(g => g.v);
}
// Ogni racconto di un fatto, nell'ordine delle scene → [{s, n, tipo}]. La linea principale è la più lunga serie di fatti
// raccontati nell'ordine in cui accadono; fuori da quella un fatto «torna» indietro (analessi) o «anticipa» (prolessi).
// «riprende»: già raccontato in una scena precedente. Dentro una stessa scena l'ordine non si conosce: si suppone quello dei fatti.
function intreccio() {
  const visti = new Set(), tutti = [];
  P.scene.forEach(s => P.eventi.forEach((e, n) => {
    if (!e.scene.includes(s.id)) return;
    tutti.push({s: s.id, n, tipo: visti.has(n) ? 'riprende' : ''}); visti.add(n);
  }));
  const v = tutti.filter(x => !x.tipo), L = [];
  for (let i = v.length - 1; i >= 0; i--) { L[i] = 1; for (let j = i + 1; j < v.length; j++) if (v[j].n > v[i].n && L[j] >= L[i]) L[i] = L[j] + 1; }
  let resta = L.reduce((a, b) => Math.max(a, b), 0), ultimo = -1;
  v.forEach((x, i) => {
    if (L[i] === resta && x.n > ultimo) { x.tipo = 'linea'; ultimo = x.n; resta--; }
    else x.tipo = x.n < ultimo ? 'torna' : 'anticipa';
  });
  return tutti;
}
const sceneScoperte = () => P.scene.filter(s => !P.eventi.some(e => e.scene.includes(s.id)));
function listaFabula() {
  const d = dateContrarie(), libere = sceneScoperte().length;
  return `${P.eventi.map((e, i) => `<button data-a="selC" data-o="ev" data-id="${e.id}" class="${selC?.id === e.id ? 'on' : ''}">${i + 1}. ${esc(nomeEv(e))}<br><span class="mut">${e.quando.trim() ? esc(e.quando) + ' · ' : ''}${doveRaccontato(e)}</span></button>`).join('')}<button data-a="aggiungiEv" class="agg">+ Aggiungi fatto</button>
    ${libere ? `<button data-a="fattiDaScene" class="agg">Ricava i fatti dalle scene (${libere})</button>` : ''}
    ${d ? `<p class="mut" id="dateContrarie">Le date non seguono l’ordine dei fatti: il ${d[0] + 1} ha una data successiva al ${d[1] + 1}.</p><button data-a="ordinaFatti" class="agg">Ordina per data</button>` : ''}`;
}
const listaCronologia = () => cronoVista === 'date' ? listaPerData() : listaFabula();
function vistaConfronto() {
  if (!P.eventi.length || !P.scene.length) return `<p class="mut">Il confronto compare quando ci sono almeno un fatto nella Fabula e una scena.</p>`;
  const tutti = intreccio(), riga = {}, H = Math.max(P.eventi.length, P.scene.length);
  P.scene.forEach((s, i) => riga[s.id] = i);
  const ET = [['linea', 'in ordine'], ['torna', '↶ torna indietro'], ['anticipa', '↷ anticipa'], ['riprende', 'riprende']];
  const linee = tutti.map(x => `<line class="cf-${x.tipo}" x1="0" y1="${x.n + .5}" x2="1" y2="${riga[x.s] + .5}"/>`).join('');
  const fatti = P.eventi.map((e, i) => `<button data-a="selC" data-o="ev" data-id="${e.id}" class="${e.scene.some(id => id in riga) ? '' : 'vuoto'}" title="${esc(nomeEv(e))}"><span>${i + 1}. ${esc(nomeEv(e))}</span><span class="mut">${[e.quando.trim() && esc(e.quando), doveRaccontato(e)].filter(Boolean).join(' · ')}</span></button>`).join('');
  const scene = P.scene.map((s, i) => {
    const miei = tutti.filter(x => x.s === s.id);
    const note = ET.map(([k, et]) => { const n = miei.filter(x => x.tipo === k).map(x => x.n + 1); return n.length ? `${k === 'linea' ? (n.length === 1 ? 'fatto' : 'fatti') : et + ':'} ${n.join(', ')}` : ''; }).filter(Boolean).join(' · ') || 'nessun fatto collegato';
    return `<button data-a="apriScena" data-id="${s.id}" class="${miei.length ? '' : 'vuoto'}" title="${esc(nomeS(s))} · ${note}"><span>${i + 1}. ${esc(nomeS(s))}</span><span class="mut">${note}</span></button>`;
  }).join('');
  const usati = ET.filter(([k]) => tutti.some(x => x.tipo === k));
  return `<p class="mut">A sinistra i fatti come accadono, a destra le scene come si leggono. Dove le linee si incrociano, il racconto si allontana dall’ordine dei fatti. Un clic su un fatto o su una scena lo apre.</p>
    <div class="confronto"><h3>Fabula</h3><span></span><h3>Intreccio</h3>
      <div class="cf-col">${fatti}</div><svg viewBox="0 0 1 ${H}" preserveAspectRatio="none" style="height:calc(${H} * var(--cf))" aria-hidden="true">${linee}</svg><div class="cf-col">${scene}</div></div>
    ${usati.length ? `<p class="cf-legenda mut">${usati.map(([k, et]) => `<span><svg viewBox="0 0 28 8" width="28" height="8" aria-hidden="true"><line class="cf-${k}" x1="0" y1="4" x2="28" y2="4"/></svg> ${{linea: 'nell’ordine dei fatti', torna: 'torna indietro (analessi, flashback)', anticipa: 'anticipa (prolessi)', riprende: 'riprende un fatto già raccontato'}[k] || et}</span>`).join('')}</p>` : ''}`;
}
function dettaglioFatto(e) {
  const i = P.eventi.indexOf(e), altri = P.eventi.filter(x => x !== e);
  return `<div class="card"><div class="row" style="justify-content:flex-end;margin-bottom:8px">${frecce('ev', e.id)}<button data-a="togli" data-o="ev" data-id="${e.id}">Elimina fatto</button></div>
    ${campo('Fatto', 'ev', 'titolo', e.id, false, 'placeholder="es. Il conte cambia il testamento"')}
    <div class="g2">${campo('Quando (facoltativo)', 'ev', 'quando', e.id, false, 'placeholder="es. 12/03/1894 23:00 oppure Giorno 1, notte"')}
    ${altri.length ? `<label>Accade dopo<select id="evDopo" data-id="${e.id}">${opzioni([['', '— (è il primo)'], ...altri.map(x => [x.id, `${P.eventi.indexOf(x) + 1}. ${nomeEv(x)}`])], P.eventi[i - 1]?.id || '')}</select></label>` : ''}</div>
    ${campo('Che cosa accade davvero', 'ev', 'nota', e.id, true)}
    ${spunte('Scene che lo raccontano', 'ev', 'scene', e.id, P.scene.map((x, n) => [x.id, `${n + 1}. ${nomeS(x)}`])).replace('<fieldset>', '<fieldset class="elenco-spunte">')}
    <p class="mut">Nessuna scena: il fatto accade, ma chi legge non lo vede raccontato. Più scene: lo stesso fatto torna più volte, magari da punti di vista diversi.</p></div>`;
}
function vistaCronologia() {
  if (selC && !(P[COLL[selC.o]] || []).some(x => x.id === selC.id)) selC = null;
  const barra = `<h2>Cronologia</h2><div class="row crono-viste" role="group" aria-label="Vista della cronologia">${CRONO_VISTE.map(([k, t]) => `<button data-a="cronoVista" data-id="${k}" class="${k === cronoVista ? 'on' : ''}" aria-pressed="${k === cronoVista}">${t}</button>`).join('')}</div>`;
  if (cronoVista === 'confronto') return barra + vistaConfronto();
  let dettaglio = cronoVista === 'fabula' ? `<p class="mut">La <b>fabula</b> è ciò che accade davvero, dal primo fatto all’ultimo, anche quando il racconto lo tace o lo rivela tardi. L’<b>intreccio</b> sono le tue scene, nell’ordine in cui si leggono.</p>
    <p class="mut">Aggiungi un fatto per volta e mettili nell’ordine in cui accadono: la data è facoltativa. Per ciascuno indica le scene che lo raccontano; «Fabula e intreccio» mostra poi dove il racconto torna indietro o anticipa.</p>
    ${sceneScoperte().length ? '<p class="mut">Hai già delle scene? «Ricava i fatti dalle scene» crea un fatto per ogni scena che non ne ha, con il suo titolo e la sua sintesi; poi li riordini. Il testo delle scene non cambia.</p>' : ''}`
    : `<p class="mut">Qui scene, fatti e relazioni sono mescolati e ordinati in base al campo <b>Quando</b>: il momento in cui accadono nella storia, che può essere diverso dall’ordine in cui li racconti.</p>
    <p class="mut">Come scrivere il momento: una data («14/03/1894», «14 marzo 1894» o «1894-03-14», con l’ora facoltativa: «21:30») e le date vengono ordinate per data. Altri testi («Giorno 3», «Anno 1203») sono ordinati alfabeticamente con i numeri in ordine naturale, dopo le date: per lo stesso giorno scrivi l’ora («Giorno 3, 22:00») e usa sempre lo stesso formato.</p>`;
  if (selC?.o === 'ev') dettaglio = dettaglioFatto(P.eventi.find(x => x.id === selC.id));
  else if (selC?.o === 'sc' && cronoVista === 'date') {
    const x = P.scene.find(y => y.id === selC.id);
    dettaglio = `<div class="card"><h3>Scena ${P.scene.indexOf(x) + 1}: ${esc(nomeS(x))}</h3>${campo('Quando', 'sc', 'quando', x.id, false, 'placeholder="es. 14/03/1894 21:30 oppure Giorno 3, 22:00"')}
      <div class="row" style="margin-top:12px"><button data-a="apriScena" data-id="${x.id}">Apri la scena</button></div></div>`;
  } else if (selC?.o === 'rl' && cronoVista === 'date') {
    const r = P.relazioni.find(y => y.id === selC.id);
    dettaglio = `<div class="card"><h3>${esc(frase(r))}</h3>${campo('Quando', 'rl', 'quando', r.id, false, 'placeholder="data o momento"')}
      <div class="row" style="margin-top:12px"><button data-a="apriRel" data-id="${r.id}">Apri la relazione</button></div></div>`;
  }
  return `${barra}<div class="cols"><div class="list" id="cronoLista">${listaCronologia()}</div><div>${dettaglio}</div></div>`;
}
function nuovoFatto(scene = []) {
  const e = {id: uid(), titolo: '', quando: '', scene, nota: ''};
  P.eventi.push(e); selC = {o: 'ev', id: e.id}; tocca();
}
// nella scheda Scene: le spunte scrivono direttamente in «scene» di ciascun fatto
const fattiScena = s => `<fieldset class="elenco-spunte fatti"><legend>Fatti raccontati in questa scena</legend>${P.eventi.map((e, i) => `<label><input type="checkbox" data-o="ev" data-id="${e.id}" data-k="scene" value="${s.id}" ${e.scene.includes(s.id) ? 'checked' : ''}><span>${i + 1}. ${esc(nomeEv(e))}</span></label>`).join('')}<button type="button" data-a="fattoInScena" data-id="${s.id}">+ Fatto</button></fieldset>`;
function vistaOggetti() {
  const x = P.oggetti.find(o => o.id === selO);
  const dettaglio = !x ? '<p class="mut">Aggiungi un oggetto per compilarne la scheda. La posizione si ricava dalle Relazioni.</p>' : `<div class="card">
    ${campo('Nome', 'og', 'nome', x.id)}${campo('Descrizione', 'og', 'descrizione', x.id, true)}
    ${campo('Importanza nella storia', 'og', 'importanza', x.id, true)}${campo('Note', 'og', 'note', x.id, true)}
    ${legami(x.id)}<div class="row" style="margin-top:12px"><button data-a="togli" data-o="og" data-id="${x.id}">Elimina oggetto</button></div></div>`;
  return `<div class="cols">${elencoE(P.oggetti.map(o => [o, 0]), selO, 'selO', 'aggiungiO', 'Aggiungi oggetto')}<div>${dettaglio}</div></div>`;
}
const opzioniE = (generi, sel, escluso) => `<option value="">—</option>` + GENERI.filter(([g]) => generi.includes(g)).map(([g, coll, et, uno]) =>
  `<optgroup label="${et}">${opzioni((g === 'l' ? albero().map(([x]) => [x.id, percorso(x.id)]) : P[coll].map(x => [x.id, nomeDi(x)])).filter(([v]) => v !== escluso), sel)}<option value="+${g}">+ nuovo ${uno}…</option></optgroup>`).join('');
// con molte relazioni le schede complete (quattro menu a tendina ciascuna) rallentano la scheda: le altre restano in riga
const RELAZIONI_COMPATTE = 40;
const relAperte = new Set();
function rigaR(r) {
  if (P.relazioni.length > RELAZIONI_COMPATTE && !relAperte.has(r.id))
    return `<div class="card rel compatta" id="r-${r.id}"><span>${esc(titoloR(r))}</span><button type="button" data-a="apriRelazione" data-id="${r.id}" data-tip="Apre la scheda completa di questa relazione per modificarla">Modifica</button></div>`;
  const da = entita(r.a)?.g, def = !r.altro && DEF_REL.get(r.rel);
  const voci = RELAZIONI.map(([gruppo, v]) => {
    const adatte = v.filter(([, g]) => !da || g.includes(da));
    return adatte.length ? `<optgroup label="${gruppo}">${opzioni(adatte.map(([n]) => [n, n]), r.altro ? null : r.rel)}</optgroup>` : '';
  }).join('');
  const at = k => `data-o="rl" data-id="${r.id}" data-k="${k}"`;
  return `<div class="card rel" id="r-${r.id}"><div class="terna">
    <label>${P.relazioni.indexOf(r) + 1}. Chi o che cosa<select ${at('a')}>${opzioniE('plo', r.a)}</select></label>
    <div><label>Relazione<select ${at('rel')}><option value="">—</option>${voci}<option value="__" ${r.altro ? 'selected' : ''}>altra (scrivila tu)…</option></select></label>
      ${r.altro ? `<input ${at('rel')} aria-label="Relazione libera" placeholder="La tua relazione…" value="${esc(r.rel)}">` : ''}</div>
    <label>Con chi o che cosa<select ${at('b')}>${opzioniE(def ? def.a : 'plo', r.b, r.a)}</select></label></div>
    <div class="coda"><label>Scena<select ${at('scena')}>${opzioni([['', '—'], ...P.scene.map((x, i) => [x.id, `${i + 1}. ${nomeS(x)}`])], r.scena)}</select></label>
    ${P.avanzate.cronologia ? `<label>Quando<input ${at('quando')} value="${esc(r.quando)}" placeholder="data o momento"></label>` : ''}
    <label>Note<input ${at('note')} value="${esc(r.note)}"></label>
    <div class="row">${filtroR ? '' : frecce('rl', r.id)}<button data-a="togli" data-o="rl" data-id="${r.id}">Elimina</button></div></div></div>`;
}
function vistaRelazioni() {
  if (!P.relazioni.some(r => r.id === alRel)) alRel = '';
  if (filtroR && !entita(filtroR)) filtroR = '';
  const pos = posizioni(alRel);
  const righe = tuttiE().filter(e => e.g !== 'l').map(({x}) => `<tr><td>${esc(nomeDi(x))}</td><td>${esc(testoDove(pos, x.id)) || '<span class="mut">non registrata</span>'}</td></tr>`).join('');
  const situazione = !righe ? '' : `<div class="card"><details><summary>Riepilogo: dove si trovano personaggi e oggetti</summary>
    <p class="mut">Calcolato dalle relazioni di posizione qui sotto. Per sapere dov’erano in un momento precedente, scegli fino a quale relazione contare.</p>
    <label>Conta le relazioni<select id="alRel">${opzioni([['', 'tutte (posizioni più recenti)'], ...P.relazioni.map(r => [r.id, 'fino alla n. ' + titoloR(r)])], alRel)}</select></label>
    <table class="pos"><tr><th>Chi o che cosa</th><th>Dove si trova</th></tr>${righe}</table></details></div>`;
  const mostrate = P.relazioni.filter(r => !filtroR || r.a === filtroR || r.b === filtroR);
  return `${situazione}<div class="card"><label>Mostra le relazioni di<select id="filtroR"><option value="">tutti</option>${GENERI.map(([, coll, et]) => `<optgroup label="${et}">${opzioni(P[coll].map(x => [x.id, nomeDi(x)]), filtroR)}</optgroup>`).join('')}</select></label>
    <p class="mut">L’elenco va letto in ordine di tempo: per le posizioni vale l’ultima indicata.</p></div>
    ${mostrate.map(rigaR).join('')}<button data-a="aggiungiR">+ Aggiungi relazione</button>`;
}
const relazioniScena = s => `<fieldset><legend>Relazioni stabilite in questa scena</legend><div class="list">${linkR(P.relazioni.filter(r => r.scena === s.id))}</div><button type="button" data-a="relInScena" data-id="${s.id}">+ Relazione</button></fieldset>`;

// scheda Discorsi: domande e posizione consigliata per il discorso di un personaggio (contenuti in discorsi.js)
let selD = null;
const nomeD = d => d.titolo || 'Discorso senza titolo';
const tipoD = d => DISCORSI_TIPI[d.tipo] || DISCORSI_TIPI.libero;
// chiavi delle risposte da portare nella stesura: i passi del tipo; senza passi, le domande comuni
const chiaviPasso = d => tipoD(d).passi.length ? tipoD(d).passi.map(([k]) => `${d.tipo}.${k}`) : DISCORSI_COMUNI.map(([k]) => 'comune.' + k);
const risposteD = d => chiaviPasso(d).map(k => (d.risposte[k] || '').trim()).filter(Boolean);
// tutte le chiavi previste dai contenuti, per la ricerca
const CHIAVI_RISPOSTE = [['comune', DISCORSI_COMUNI], ...Object.entries(DISCORSI_TIPI).map(([t, v]) => [t, v.passi])].flatMap(([t, passi]) => passi.map(([k]) => `${t}.${k}`));
// aggiunge un testo dopo una riga vuota, senza toccare quello che c'è
const accoda = (testo, nuovo) => !testo.trim() ? nuovo : testo + (testo.endsWith('\n\n') ? '' : testo.endsWith('\n') ? '\n' : '\n\n') + nuovo;
function nuovoDiscorso(scena = '') {
  const d = {id: uid(), titolo: '', tipo: '', scena, chi: '', aChi: '', stesura: '', risposte: {}};
  P.discorsi.push(d); selD = d.id; vista = 'Discorsi'; tocca();
}
function doveMetterlo(t) {
  if (!t.posizione) return '';
  const tappe = P.schema === 'libera' ? [] : P.tappe.filter(x => t.tappe.includes(x.id));
  const scene = id => P.scene.filter(s => s.tappa === id).map(s => `<button type="button" data-a="apriScena" data-id="${s.id}">${P.scene.indexOf(s) + 1}. ${esc(nomeS(s))}</button>`).join('') || '<span class="mut">nessuna scena assegnata</span>';
  return `<fieldset class="dove"><legend>Dove metterlo</legend><p><b>Posizione consigliata:</b> ${inRiga(t.posizione)}</p>
    ${tappe.length ? `<p class="mut">Tappe adatte nello schema del progetto, con le scene già assegnate:</p><ul>${tappe.map(x => `<li data-tappa="${x.id}"><span>${esc(x.nome || 'Tappa senza nome')}</span> ${scene(x.id)}</li>`).join('')}</ul>` : ''}
    <p><b>Fuori posto:</b> ${inRiga(t.fuori)}</p></fieldset>`;
}
function vistaDiscorsi() {
  if (!P.discorsi.some(x => x.id === selD)) selD = P.discorsi[0]?.id ?? null;
  const d = P.discorsi.find(x => x.id === selD);
  const lista = P.discorsi.map(x => `<button data-a="selD" data-id="${x.id}" class="${x.id === selD ? 'on' : ''}">${esc(nomeD(x))}</button>`).join('');
  let dettaglio = '<p class="mut">Un discorso è un momento in cui un personaggio parla a lungo: un’esortazione, un addio, un’arringa, un soliloquio. Qui trovi domande per prepararlo e indicazioni su dove metterlo. Il testo lo scrivi tu.</p>';
  if (d) {
    const t = tipoD(d), voci = ks => ks.map(k => `<option value="${k}" ${k === d.tipo ? 'selected' : ''}>${esc(DISCORSI_TIPI[k].nome)}</option>`).join('');
    const domande = (pref, passi) => passi.map(([k, nome, domanda]) => campo(`<b>${esc(nome)}</b> · ${esc(domanda)}`, 'dr', `${pref}.${k}`, d.id, true)).join('');
    const altro = [['Tecniche', t.tecniche], ['Varianti', t.varianti], ['Rischi', t.rischi], ['Esempi', t.esempi]].filter(([, v]) => v);
    dettaglio = `<div class="card discorso">${campo('Titolo', 'di', 'titolo', d.id)}
      <div class="g2"><label>Tipo<select data-o="di" data-id="${d.id}" data-k="tipo"><option value="">—</option>${DISCORSI_GRUPPI.map(([g, ks]) => `<optgroup label="${g}">${voci(ks)}</optgroup>`).join('')}${voci(['libero'])}</select></label>
      ${scelta('Scena (facoltativa)', 'di', 'scena', d.id, [['', '—'], ...P.scene.map((x, i) => [x.id, `${i + 1}. ${nomeS(x)}`])])}
      ${scelta('Chi parla (facoltativo)', 'di', 'chi', d.id, [['', '—'], ...P.personaggi.map(p => [p.id, nomeP(p)])])}
      ${campo('A chi', 'di', 'aChi', d.id, false, 'placeholder="una persona, una folla, se stesso…"')}</div>
      <p class="mut">${d.tipo ? '' : 'Scegli un tipo per avere domande specifiche e una posizione consigliata. '}La classificazione dei tipi è una sintesi di lavoro, non una tassonomia ufficiale.</p>
      ${t.funzione ? `<p id="funzione"><b>Funzione:</b> ${inRiga(t.funzione)}</p>` : ''}
      ${doveMetterlo(t)}
      <h3>Domande comuni</h3>${domande('comune', DISCORSI_COMUNI)}
      ${t.passi.length ? `<h3>Passi: ${esc(t.nome)}</h3>${domande(d.tipo, t.passi)}` : ''}
      ${altro.length ? `<details class="spunti"><summary>${altro.map(([et]) => et).join(', ')}</summary>${altro.map(([et, v]) => `<p><b>${et}:</b> ${inRiga(v)}</p>`).join('')}</details>` : ''}
      <div class="row porta"><button type="button" data-a="discPorta" data-id="${d.id}">Porta le risposte nella stesura</button></div>
      ${campo('Stesura', 'di', 'stesura', d.id, true, 'class="testo"')}
      <p class="mut"><span id="contaD"></span> parole · contano nel totale del progetto solo quando sono in una scena</p>
      <div class="row"><button type="button" data-a="discInFondo" data-id="${d.id}">Aggiungi in fondo alla scena</button><button type="button" data-a="discCopia" data-id="${d.id}">Copia</button><button type="button" data-a="togli" data-o="di" data-id="${d.id}">Elimina discorso</button><span class="mut" id="discStato" role="status"></span></div>
      <p class="mut nota-finale">${esc(DISCORSI_NOTA)}</p></div>`;
  }
  return `<div class="cols"><div class="list">${lista}<button data-a="aggiungiD" class="agg">+ Aggiungi discorso</button></div><div>${dettaglio}</div></div>`;
}
// conteggio e pulsanti si aggiornano mentre si scrive, senza ridisegnare
function aggiornaDiscorso() {
  const d = P.discorsi.find(x => x.id === selD);
  if (!d || !$('#contaD')) return;
  $('#contaD').textContent = parole(d.stesura);
  $('[data-a=discPorta]').disabled = !risposteD(d).length;
  $('[data-a=discCopia]').disabled = !d.stesura.trim();
  $('[data-a=discInFondo]').disabled = !d.stesura.trim() || !trova('sc', d.scena);
  $('#discStato').textContent = d.stesura.trim() && !trova('sc', d.scena) ? 'Per aggiungerla a una scena, scegline una in alto.' : '';
}
const discorsiScena = s => `<fieldset><legend>Discorsi in questa scena</legend><div class="list">${P.discorsi.filter(d => d.scena === s.id).map(d => `<button type="button" data-a="apriD" data-id="${d.id}">${esc(nomeD(d))}</button>`).join('')}</div><button type="button" data-a="discInScena" data-id="${s.id}">+ Discorso</button></fieldset>`;

// riquadro «Dialogo»: le voci di chi è in scena, in sola lettura, e domande da consultare
let dialogoAperto = false;
const DOMANDE_DIALOGO = ['Che cosa vuole ottenere ciascuno, in questa conversazione?', 'Che cosa tace, o dice solo a metà?', 'Chi ha il controllo, e quando passa all’altro?', 'Che cosa è cambiato quando smettono di parlare?', 'Si capisce chi parla anche togliendo i «disse»?'];
function vociDialogo(s) {
  const riga = (et, v) => `<p><b>${et}:</b> ${v.trim() ? esc(v) : '<span class="mut">non indicato</span>'}</p>`;
  return P.personaggi.filter(p => inScena(s, p.id)).map(p => `<div class="voce"><button type="button" data-a="apriP" data-id="${p.id}">${esc(nomeP(p))}</button>${riga('Voce e modo di parlare', p.voce)}${riga('Desiderio', p.desiderio)}</div>`).join('')
    || '<p class="mut">Segna i personaggi presenti per vedere qui la loro voce e il loro desiderio.</p>';
}
const riquadroDialogo = s => `<details id="dialogo" ${dialogoAperto ? 'open' : ''}><summary>Dialogo: voci dei presenti e domande</summary><div id="dialogoVoci">${vociDialogo(s)}</div><ul>${DOMANDE_DIALOGO.map(d => `<li>${d}</li>`).join('')}</ul></details>`;
function aggiornaDialogo(s) { const v = $('#dialogoVoci'); if (v) v.innerHTML = vociDialogo(s); }
document.addEventListener('toggle', e => { if (e.target.id === 'dialogo') dialogoAperto = e.target.open; }, true);

// metodo del fiocco di neve (scheda Trama): fasi di lavoro, da affiancare a qualsiasi schema; contenuti in spunti.js
let fioccoAperto = false;
function vistaFiocco() {
  const passo = (f, i) => `<li><h3>${i + 1}. ${f.nome}</h3><p>${f.testo}</p><p class="mut">Domanda guida: ${f.domanda}</p>
    ${f.da ? `<button type="button" data-a="fioccoPorta" data-id="${i}">Porta qui il testo del passo ${f.n}</button>` : ''}
    ${f.campo ? campo(f.et, 'p', f.campo, '', true, `rows="${f.campo === 'premessa' ? 2 : f.campo === 'fioccoParagrafo' ? 5 : 12}"`) : `<div class="row">${f.vai === 'Personaggi' ? P.personaggi.map(p => `<button type="button" data-a="apriP" data-id="${p.id}">${esc(nomeP(p))}</button>`).join('') : ''}<button type="button" data-a="vista" data-id="${f.vai}">Vai a ${f.vai}</button></div>`}</li>`;
  return `<div class="card"><details id="fiocco" ${fioccoAperto ? 'open' : ''}><summary>Metodo del fiocco di neve (facoltativo): dall’idea alla stesura in dieci passi</summary>
    <p>Si parte da una frase e la si allarga un passo alla volta. Sono fasi di lavoro, non parti della storia: il metodo si affianca allo schema scelto sopra. Ideato da Randy Ingermanson; spiegazioni riformulate.</p>
    <ol>${FIOCCO.map(passo).join('')}</ol></details></div>`;
}
function aggiornaFiocco() { document.querySelectorAll('[data-a=fioccoPorta]').forEach(b => { b.disabled = !P[FIOCCO[b.dataset.id].da].trim(); }); }
document.addEventListener('toggle', e => { if (e.target.id === 'fiocco') fioccoAperto = e.target.open; }, true);

// Spunti (Progetto): seme, gancio, incipit e semina per cominciare
let spuntiVisti = new Set(), spuntiStoria = [], spuntoPos = -1; // storia: spunti mostrati da quando la finestra è aperta
const aCaso = v => v[Math.floor(Math.random() * v.length)];
function mostraSpunto() {
  const x = spuntiStoria[spuntoPos], riga = (et, v) => `<p><b>${et}</b><br>${esc(v)}</p>`;
  $('#spEsito').innerHTML = !x ? '' : riga('Seme', x.seme) + (x.incipit ? riga('Gancio', x.gancio) + riga('Incipit', x.incipit) + riga('Semina', x.semina)
    : '<p class="mut">Combinazione casuale: può servire qualche ritocco. Che cosa vuole questa persona? Perché non può andarsene?</p>');
  $('#spPrec').disabled = spuntoPos < 1;
}
function aggiungiSpunto(x) { spuntiStoria = [...spuntiStoria.slice(0, spuntoPos + 1), x]; spuntoPos = spuntiStoria.length - 1; mostraSpunto(); }
// non ripete uno spunto finché non li ha mostrati tutti
function nuovoSpunto() {
  const k = $('#spGenere').value, tutti = SPUNTI.filter((g, i) => !k || String(i) === k).flatMap(g => g.voci), ora = spuntiStoria[spuntoPos]?.seme;
  let liberi = tutti.filter(v => !spuntiVisti.has(v[0]));
  if (!liberi.length) { tutti.forEach(v => spuntiVisti.delete(v[0])); liberi = tutti.filter(v => v[0] !== ora); }
  const [seme, gancio, incipit, semina] = aCaso(liberi);
  spuntiVisti.add(seme); aggiungiSpunto({seme, gancio, incipit, semina});
}
function usaSpunto() {
  const x = spuntiStoria[spuntoPos], snap = structuredClone(P);
  $('#spunti').close();
  P.premessa = accoda(P.premessa, x.gancio ? `${x.seme} ${x.gancio}` : x.seme);
  if (x.incipit) {
    ordina();
    let s = P.scene[0];
    if (!s || s.testo.trim()) { // la prima scena ha già un testo: se ne crea una prima
      const capitolo = s?.capitolo || '';
      nuovaScena(); s = P.scene.pop(); P.scene.unshift(s);
      s.titolo = 'Incipit'; s.capitolo = capitolo;
    }
    s.testo = x.incipit; s.note = accoda(s.note, 'Semina: ' + x.semina); selS = s.id;
  }
  vista = 'Trama'; fioccoAperto = true;
  tocca(); disegna(); scrollTo(0, 0);
  mostraAnnulla(x.incipit ? 'Spunto aggiunto: seme e gancio nella Premessa, incipit nella prima scena' : 'Spunto aggiunto alla Premessa', snap);
}

// scheda Ganci e semine: ciò che si apre in una scena e si chiude in un'altra
let selF = null;
const nomeF = f => f.titolo || (f.tipo === 'gancio' ? 'Gancio' : 'Semina') + ' senza titolo';
const TIPI_FILO = {gancio: ['Gancio', 'Si apre nella scena', 'Trova risposta nella scena'], semina: ['Semina', 'Si semina nella scena', 'Si raccoglie nella scena']};
// numeri delle scene (0 = non indicata) e stato; l'ordine è quello delle scene, quindi cambia se si spostano
function statoFilo(f) {
  const n = id => P.scene.findIndex(s => s.id === id) + 1, a = n(f.apre), c = n(f.chiude);
  return {a, c, stato: a && c ? (c < a ? 'rovescio' : 'chiuso') : a ? 'aperto' : c ? 'senzaApertura' : 'libero'};
}
const STATI_FILO = [['aperto', 'Aperti'], ['rovescio', 'Chiusi prima di essere aperti'], ['senzaApertura', 'Senza scena di apertura'], ['libero', 'Da collocare'], ['chiuso', 'Chiusi']];
function listaFili() {
  const voci = P.fili.map(f => ({f, ...statoFilo(f)}));
  return STATI_FILO.map(([k, et]) => {
    const v = voci.filter(x => x.stato === k).sort((x, y) => x.a - y.a || x.c - y.c);
    return v.length ? `<h4 class="mut" style="margin:10px 0 2px">${et} (${v.length})</h4>${v.map(({f, a, c}) => `<button data-a="selF" data-id="${f.id}" class="${f.id === selF ? 'on' : ''}">${esc(nomeF(f))}<br><span class="mut">${TIPI_FILO[f.tipo][0]}${a || c ? ` · scena ${a || '?'} → ${c || '?'}` : ''}</span></button>`).join('')}` : '';
  }).join('') + '<button data-a="aggiungiF" class="agg">+ Aggiungi gancio o semina</button>';
}
function vistaFili() {
  if (!P.fili.some(x => x.id === selF)) selF = P.fili[0]?.id ?? null;
  const f = P.fili.find(x => x.id === selF), scene = [['', '—'], ...P.scene.map((x, i) => [x.id, `${i + 1}. ${nomeS(x)}`])];
  let dettaglio = '<p class="mut">Un <b>gancio</b> è una domanda che spinge a continuare: si apre in una scena e trova risposta in un’altra. Una <b>semina</b> è un dettaglio messo presto che darà frutto più avanti. Qui li annoti e vedi quali sono rimasti aperti.</p>';
  if (f) {
    const {a, c, stato} = statoFilo(f), [, apre, chiude] = TIPI_FILO[f.tipo];
    const vai = (n, et) => n ? `<button type="button" data-a="apriScena" data-id="${P.scene[n - 1].id}">${et}</button>` : '';
    dettaglio = `<div class="card">${campo('Titolo', 'fi', 'titolo', f.id)}
      ${scelta('Tipo', 'fi', 'tipo', f.id, Object.entries(TIPI_FILO).map(([k, v]) => [k, v[0]]))}
      <div class="g2">${scelta(apre, 'fi', 'apre', f.id, scene)}${scelta(chiude, 'fi', 'chiude', f.id, scene)}</div>
      ${stato === 'rovescio' ? '<p class="mut" id="filoNota">Nell’ordine delle scene si chiude prima di aprirsi. Puoi lasciarlo così, se è voluto.</p>' : ''}
      ${campo(f.tipo === 'gancio' ? 'Quale domanda apre, e qual è la risposta' : 'Che cosa si vede all’inizio, e che cosa significa alla fine', 'fi', 'descrizione', f.id, true)}
      <div class="row" style="margin-top:12px">${vai(a, 'Vai alla scena di apertura')}${vai(c, 'Vai alla scena di chiusura')}<button data-a="togli" data-o="fi" data-id="${f.id}">Elimina</button></div></div>`;
  }
  return `<div class="cols"><div class="list" id="filiLista">${listaFili()}</div><div>${dettaglio}</div></div>`;
}
function nuovoFilo(apre = '') {
  const f = {id: uid(), titolo: '', descrizione: '', tipo: 'semina', apre, chiude: ''};
  P.fili.push(f); selF = f.id; vista = 'Ganci e semine'; tocca();
}
function filiScena(s) {
  const gruppo = (k, et) => { const v = P.fili.filter(f => f[k] === s.id); return v.length ? `<p class="mut">${et}</p><div class="list">${v.map(f => `<button type="button" data-a="apriF" data-id="${f.id}">${TIPI_FILO[f.tipo][0]}: ${esc(nomeF(f))}</button>`).join('')}</div>` : ''; };
  return `<fieldset class="fili"><legend>Ganci e semine</legend>${gruppo('apre', 'Si aprono qui')}${gruppo('chiude', 'Si chiudono qui')}<button type="button" data-a="filoInScena" data-id="${s.id}">+ Gancio o semina</button></fieldset>`;
}

const VISTE = {
  'Ganci e semine': vistaFili,
  Discorsi: vistaDiscorsi,
  Luoghi: vistaLuoghi,
  Cronologia: vistaCronologia,
  Mondo: vistaMondo,
  Oggetti: vistaOggetti,
  Relazioni: vistaRelazioni,
  Progetto() {
    return `<div class="card">${campo('Titolo', 'p', 'titolo')}
    <div class="g2">${sceltaForma()}${campo('Genere', 'p', 'genere', '', false, 'list="generi" autocomplete="off" placeholder="Scegli o scrivi"')}<datalist id="generi">${GENERI_LETTERARI.map(g => `<option value="${esc(g)}">`).join('')}</datalist></div>
    ${formatoNarrativo(P.taglia) ? `<p class="mut">${formatoNarrativo(P.taglia)[4]}. ${formatoNarrativo(P.taglia)[5]}</p>` : ''}
    ${campo('Premessa', 'p', 'premessa', '', true)}<button type="button" class="apri-spunti" data-a="spunti">Spunti per cominciare…</button>${campo('Tema', 'p', 'tema', '', true)}
    <div class="g2">${campo('Lunghezza prevista (parole)', 'p', 'obiettivo', '', false, 'inputmode="numeric"')}${campo('Obiettivo giornaliero (parole)', 'p', 'obiettivoGiorno', '', false, 'inputmode="numeric" placeholder="facoltativo"')}</div>
    <fieldset><legend>Avanzamento</legend><div id="stat">${datiStat()}</div></fieldset>
    <fieldset><legend>Testo scritto altrove</legend><p class="mut">Hai già un testo in un file .md o .txt, o negli appunti? Si divide in scene, che vengono aggiunte a quelle esistenti.</p><button type="button" data-a="importaTesto">Importa testo…</button></fieldset>
    ${campo('Note', 'p', 'note', '', true)}
    <fieldset><legend>Schede avanzate (utili per gialli e storie complesse)</legend>${SCHEDE_AV.map(([k, t]) => `<label class="opzione"><input type="checkbox" data-av="${k}" ${P.avanzate[k] ? 'checked' : ''}> ${t}${k === 'cronologia' ? ' (fabula e intreccio)' : ''}</label>`).join('')}${RIQUADRI_AV.map(([k, t]) => `<label class="opzione"><input type="checkbox" data-av="${k}" ${P.avanzate[k] ? 'checked' : ''}> ${t}</label>`).join('')}</fieldset>
    <p class="mut">Parole scritte: <b>${totale()}</b> · Battute: <b>${totaleBattute().toLocaleString('it-IT')}</b> · Cartelle: <b>${cartelle(totaleBattute())}</b> · Scene: ${P.scene.length} · Personaggi: ${P.personaggi.length}</p></div>
    ${P.tipo === 'romanzo' ? `<div class="card"><h2>Capitoli</h2>${P.capitoli.map((c, i) => `<div class="row" style="flex-wrap:nowrap;margin-bottom:6px"><span class="mut">${i + 1}</span><input aria-label="Titolo del capitolo" data-o="ca" data-id="${c.id}" data-k="titolo" value="${esc(c.titolo)}">${frecce('ca', c.id)}<button data-a="togli" data-o="ca" data-id="${c.id}">Elimina</button></div>`).join('')}<button data-a="aggiungiCapitolo">Aggiungi capitolo</button></div>` : ''}
    <div class="card"><details><summary>Copie automatiche (ogni 10 minuti, ultime ${MASSIMO})</summary><div id="copie">${elencoCopie()}</div>
    <p class="mut">Restano in questo browser: non sostituiscono «Salva JSON».</p></details></div>
    <button data-a="eliminaProgetto">Elimina questo progetto</button>`;
  },
  Personaggi() {
    const p = trova('pe', selP);
    const lista = P.personaggi.map(x => `<button data-a="selP" data-id="${x.id}" class="${x.id === selP ? 'on' : ''}">${esc(nomeP(x))}</button>`).join('');
    const rig = (k, et) => `<button type="button" class="nm-rig" data-a="nomiRigenera" data-id="${p.id}" data-k="${k}" aria-label="Rigenera: ${et}">↻</button>`;
    const cr = (et, k, area = true) => `<div class="nm-campo">${campo(et, 'pe', k, p.id, area)}${rig(k, et)}</div>`;
    const scheda = !p ? '<p class="mut">Aggiungi un personaggio per compilarne la scheda.</p>' : `<div class="card">
      ${campo('Nome', 'pe', 'nome', p.id)}<div id="nm" data-o="pe" data-id="${p.id}">${pannelloNomi('pe', p.id)}</div>
      <div class="row" style="margin-bottom:10px"><button type="button" data-a="nomiCompleta" data-id="${p.id}">Completa i campi vuoti</button></div>
      ${cr('Descrizione generale', 'descrizione')}
      ${cr('Ruolo nella storia', 'ruolo', false)}
      ${cr('Desiderio (ciò che vuole)', 'desiderio')}${cr('Bisogno (ciò che gli serve)', 'bisogno')}
      ${cr('Difetto o ferita', 'difetto')}${cr('Arco di trasformazione', 'arco')}
      ${cr('Voce e modo di parlare', 'voce')}${cr('Note sui rapporti', 'relazioni')}
      ${spunte('Sfere d’azione (Propp)', 'pe', 'sfere', p.id, SFERE.map(x => [x, x]))}
      ${spunte('Archetipi (Vogler)', 'pe', 'archetipi', p.id, ARCHETIPI.map(x => [x, x]))}
      ${campo('Note', 'pe', 'note', p.id, true)}
      ${sceneDi(p.id)}
      ${legami(p.id)}
      <button data-a="togli" data-o="pe" data-id="${p.id}">Elimina personaggio</button></div>`;
    return `<div class="cols"><div class="list">${lista}<button data-a="aggiungiP" class="agg">+ Aggiungi personaggio</button><button data-a="nomiGeneraP" class="agg">Genera personaggio</button><button data-a="importaPers" class="agg">Importa personaggi…</button></div><div>${scheda}</div></div>`;
  },
  Trama() {
    const scene = id => P.scene.filter(s => s.tappa === id).map(s => `<button data-a="apriScena" data-id="${s.id}">${P.scene.indexOf(s) + 1}. ${esc(nomeS(s))}</button>`).join('');
    const libere = P.scene.filter(s => !P.tappe.some(t => t.id === s.tappa));
    return `<div class="card">${`<label>Schema narrativo<select id="schema">${opzioni(Object.entries(SCHEMI).map(([k, v]) => [k, v[0]]), P.schema)}</select></label>`}
      <p style="margin:4px 0 8px">${SCHEMI[P.schema][2]}</p>
      <span class="mut">Le tappe sono facoltative: puoi rinominarle, riordinarle, eliminarle o aggiungerne.</span></div>
    ${vistaFiocco()}
    ${P.tappe.map((t, i) => `<div class="card"><div class="row" style="flex-wrap:nowrap"><b>${i + 1}</b><input aria-label="Nome della tappa" data-o="ta" data-id="${t.id}" data-k="nome" value="${esc(t.nome)}">${frecce('ta', t.id)}</div>
      ${t.desc ? `<p style="margin:8px 0 2px">${esc(t.desc)}</p>` : ''}${t.domanda ? `<p class="mut" style="margin:0 0 8px">Domanda guida: ${esc(t.domanda)}</p>` : ''}
      <div class="row">${scene(t.id)}<button data-a="scenaInTappa" data-id="${t.id}">+ scena</button><button data-a="togli" data-o="ta" data-id="${t.id}">Elimina tappa</button></div></div>`).join('')}
    <button data-a="aggiungiTappa">Aggiungi tappa</button>
    ${libere.length ? `<div class="card" style="margin-top:12px"><h3>Scene senza tappa</h3><div class="row">${libere.map(s => `<button data-a="apriScena" data-id="${s.id}">${esc(nomeS(s))}</button>`).join('')}</div></div>` : ''}`;
  },
  Scene() {
    const s = trova('sc', selS);
    let ultimo = null;
    const lista = P.scene.map((x, i) => {
      const c = P.capitoli.findIndex(c => c.id === x.capitolo);
      const testa = P.tipo === 'romanzo' && x.capitolo !== ultimo ? `<div class="mut">${c < 0 ? 'Senza capitolo' : esc(`Cap. ${c + 1} ${P.capitoli[c].titolo}`)}</div>` : '';
      ultimo = x.capitolo;
      return `${testa}<button data-a="selS" data-id="${x.id}" class="${x.id === selS ? 'on' : ''}">${i + 1}. ${esc(nomeS(x))}</button>`;
    }).join('');
    const t = s && trova('ta', s.tappa);
    const sugg = (id, k) => `<datalist id="${id}">${[...new Set([...(k === 'luogo' ? P.luoghi.map(l => l.nome) : []), ...P.scene.map(x => x[k])].filter(Boolean))].map(v => `<option value="${esc(v)}">`).join('')}</datalist>`;
    const editor = !s ? '<p class="mut">Aggiungi una scena. Un racconto breve può averne una sola.</p>' : `<div class="card">
      <div class="row" style="justify-content:flex-end;margin-bottom:8px">${frecce('sc', s.id)}<button data-a="togli" data-o="sc" data-id="${s.id}">Elimina scena</button></div>
      <div class="scheda-scena"><div>
      ${campo('Titolo', 'sc', 'titolo', s.id)}
      <details id="schedaSc" ${schedaAperta ? 'open' : ''}><summary><b>Scheda della scena</b> <span id="scRiassunto">${riassuntoScena(s)}</span></summary>
      ${campo('Sintesi: chi vuole che cosa, che cosa lo impedisce, come finisce', 'sc', 'sintesi', s.id, true)}
      <div class="g2">${scelta('Tappa', 'sc', 'tappa', s.id, [['', '—'], ...P.tappe.map(t => [t.id, t.nome])])}
      ${P.tipo === 'romanzo' ? scelta('Capitolo', 'sc', 'capitolo', s.id, [['', '—'], ...P.capitoli.map((c, i) => [c.id, `${i + 1}. ${c.titolo}`])]) : ''}
      ${scelta('Stato', 'sc', 'stato', s.id, STATI.map(x => [x, x]))}
      ${campo('Luogo', 'sc', 'luogo', s.id, false, 'list="luoghi"')}${campo('Linea narrativa', 'sc', 'linea', s.id, false, 'list="linee"')}</div>
      ${sugg('luoghi', 'luogo')}${sugg('linee', 'linea')}
      ${P.avanzate.cronologia ? campo('Quando (nella storia)', 'sc', 'quando', s.id, false, 'placeholder="es. 14/03/1894 21:30 oppure Giorno 3, 22:00"') + '<p class="mut">Il momento in cui accadono i fatti della scena, non quando li racconti. Serve alla scheda Cronologia.</p>' : ''}
      <p class="mut">Linea narrativa: il filo della storia a cui appartiene la scena. Scrivi «Principale» per la trama centrale, oppure il nome di un filone parallelo (per esempio «Indagine», «Storia d’amore», «Passato di Elena»). Serve solo a te, per distinguere le trame; il campo è libero e suggerisce i valori già usati.</p>
      ${t?.domanda ? `<p class="mut">Domanda guida (${esc(t.nome)}): ${esc(t.domanda)}</p>` : ''}
      <div id="cast">${cast(s)}</div>
      <div id="pov">${puntoDiVista(s)}</div>
      ${P.avanzate.relazioni ? relazioniScena(s) : ''}
      ${P.avanzate.discorsi ? discorsiScena(s) : ''}
      ${P.avanzate.fili ? filiScena(s) : ''}
      ${P.avanzate.cronologia ? fattiScena(s) : ''}
      </details></div><div class="stesura">${P.avanzate.dialogo ? riquadroDialogo(s) : ''}<div class="foglio">
      <div class="barra-conc"><span class="mut">${esc(nomeS(s))}</span><button type="button" data-sin>Sinonimi</button><button type="button" data-conc>Esci (Esc)</button></div>
      ${barraFmt()}
      ${campo(`Testo (Markdown) <span class="info" tabindex="0" role="note" aria-label="Informazioni sul Markdown" data-tip="${INFO_MD}">i</span>`, 'sc', 'testo', s.id, true, 'class="testo" spellcheck="true"')}
      <p class="mut"><span id="conta">${parole(s.testo)}</span> parole · <span id="contaB">${battute(s.testo).toLocaleString('it-IT')}</span> battute · <span id="contaC">${cartelle(battute(s.testo))}</span> cartelle</p></div>
      ${campo('Note di revisione', 'sc', 'note', s.id, true)}
      ${s.commenti.length ? `<details open><summary>Commenti dalla Lettura (${s.commenti.length})</summary>${s.commenti.map(c => `<p><q class="mut">${esc(c.mostra || c.cit)}</q><br>${esc(c.testo)}</p>`).join('')}</details>` : ''}</div></div></div>`;
    return `<div class="cols"><div class="list">${lista}<button data-a="aggiungiS" class="agg">+ Aggiungi scena</button></div><div>${editor}</div></div>`;
  },
  Lettura() {
    const barraNav = `<nav class="barra-nav" aria-label="Spostamento nella lettura"><button type="button" data-nav="inizio" data-tip="Torna all’inizio del testo">Inizio</button><button type="button" data-nav="prec" data-tip="Va all’inizio della scena precedente">Scena precedente</button><button type="button" data-nav="succ" data-tip="Va all’inizio della scena successiva">Scena successiva</button><button type="button" data-nav="fine" data-tip="Va alla fine del testo">Fine</button></nav>`;
    const romanzo = P.tipo === 'romanzo' && P.capitoli.length;
    const pezzo = (x, n) => `<article id="l-${x.id}" class="pezzo">
      <div class="barra"><span>${n}</span><span class="titolo">${tit(x.titolo)}</span>
        ${frecce('sc', x.id)}<button data-a="apriScena" data-id="${x.id}" data-tip="Apre la scheda della scena per modificarla">Scheda</button></div>
      ${paginaResa(x)}</article>`;
    const blocco = scene => scene.map(x => pezzo(x, P.scene.indexOf(x) + 1)).join('<div class="stacco">* * *</div>');
    const piu = cap => `<div class="stacco"><button class="agg" data-a="scenaInLettura" data-id="${cap}" data-tip="Crea una nuova scena in questo punto e ne apre la scheda">+ Aggiungi scena</button></div>`;
    const corpo = !romanzo ? blocco(P.scene) + piu('') : P.capitoli.map((c, i) => `<h3 class="capitolo" id="c-${c.id}">${tit(c.titolo || 'Capitolo ' + (i + 1))}</h3>${blocco(P.scene.filter(x => x.capitolo === c.id))}${piu(c.id)}`).join('')
      + (P.scene.some(x => ordineCap(x) === P.capitoli.length) ? `<h3 class="capitolo mut" id="c-senza">Senza capitolo</h3>${blocco(P.scene.filter(x => ordineCap(x) === P.capitoli.length))}` : '');
    const vs = x => `<button type="button" class="ind-s" data-ind="l-${x.id}" data-sc="${x.id}" data-tip="Va a questa scena">${P.scene.indexOf(x) + 1}. ${tit(nomeS(x))}</button>`;
    const gruppo = (id, tit, sc) => `<details class="ind-c"><summary data-tip="Mostra o nasconde le scene del capitolo"><button type="button" class="ind-t" data-ind="${id}" data-tip="Va all’inizio del capitolo">${tit}</button></summary>${sc.length ? sc.map(vs).join('') : '<span class="mut ind-v">Nessuna scena</span>'}</details>`;
    const senza = romanzo ? P.scene.filter(x => ordineCap(x) === P.capitoli.length) : [];
    const voci = !romanzo ? P.scene.map(vs).join('')
      : P.capitoli.map((c, i) => gruppo('c-' + c.id, tit(c.titolo || 'Capitolo ' + (i + 1)), P.scene.filter(x => x.capitolo === c.id))).join('') + (senza.length ? gruppo('c-senza', 'Senza capitolo', senza) : '');
    const indice = `<aside class="indice${indiceAperto ? ' aperto' : ''}" aria-label="Indice"><button type="button" class="ind-btn" data-ind-toggle data-tip="Mostra o nasconde l’indice">Indice</button><div class="ind-corpo">${voci || '<p class="mut">Nessuna scena.</p>'}</div></aside>`;
    const font = `<div class="scelta-font"><label class="scelta-font" style="margin:0">Carattere <select id="carattere" data-tip="Carattere usato per la lettura">${opzioni(CARATTERI.map(c => [c, c]), carattere)}</select></label><button type="button" data-corpo="-1" aria-label="Riduci il testo" data-tip="Riduci il corpo del testo">−</button><button type="button" data-corpo="1" aria-label="Ingrandisci il testo" data-tip="Ingrandisci il corpo del testo">+</button></div>`;
    return `<div class="banco">${indice}<div class="libro">${font}<h2>${tit(P.titolo || 'Senza titolo')}</h2><p class="mut" style="text-align:center"><span id="totale">${totale()}</span> parole · ${cartelle(totaleBattute())} cartelle</p>${corpo}</div><aside class="margine" aria-label="Commenti"></aside></div>${barraNav}`;
  },
  Controlli() {
    const a = controlli();
    return `<h2>Controlli</h2><p class="mut">Segnalazioni calcolate sui dati inseriti. Non sono errori: decidi tu se intervenire.</p>${a.map(([t, d]) => `<div class="card warn"><h3>${esc(t)}</h3>${esc(d)}</div>`).join('') || '<div class="card">Nessuna segnalazione.</div>'}`;
  }
};

function controlli() {
  const out = [], sc = P.scene, add = (t, d) => out.push([t, d]);
  const elencoS = f => sc.map((s, i) => f(s) ? `${i + 1}. ${nomeS(s)}` : null).filter(Boolean).join('; ');
  if (P.avanzate.relazioni) {
    const monche = P.relazioni.map((r, i) => !entita(r.a) || !entita(r.b) || !r.rel.trim() ? i + 1 : null).filter(Boolean);
    if (monche.length) add('Relazioni incomplete', 'N. ' + monche.join(', '));
  }
  if (P.avanzate.relazioni && P.avanzate.oggetti) {
    const pos = posizioni(), persi = P.oggetti.filter(o => !testoDove(pos, o.id)).map(nomeDi);
    if (persi.length) add('Oggetti senza posizione', persi.join('; '));
  }
  if (!sc.length) return out.length ? out : [['Nessuna scena', 'I controlli sulla trama partono quando esiste almeno una scena.']];
  const vuote = P.tappe.filter(t => !sc.some(s => s.tappa === t.id)).map(t => t.nome);
  if (vuote.length) add(`Tappe senza scene (${vuote.length})`, vuote.join('; '));
  if (P.tappe.length) { const x = elencoS(s => !P.tappe.some(t => t.id === s.tappa)); if (x) add('Scene senza tappa', x); }
  const noPov = elencoS(s => !s.pov); if (noPov) add('Scene senza punto di vista', noPov);
  const noSint = elencoS(s => !s.sintesi.trim()); if (noSint) add('Scene senza sintesi', noSint);
  if (P.tipo === 'romanzo' && P.capitoli.length) { const x = elencoS(s => !s.capitolo); if (x) add('Scene senza capitolo', x); }
  let prima = -1; const indietro = [];
  sc.forEach((s, i) => { const k = P.tappe.findIndex(t => t.id === s.tappa); if (k < 0) return; if (k < prima) indietro.push(`${i + 1}. ${nomeS(s)}`); prima = k; });
  if (indietro.length) add('Ordine delle scene diverso dall’ordine dello schema', indietro.join('; '));
  if (P.avanzate.fili) {
    const di = k => P.fili.filter(f => statoFilo(f).stato === k).map(f => { const {a, c} = statoFilo(f); return `${nomeF(f)} (scena ${a}${c ? ` → ${c}` : ''})`; }).join('; ');
    const aperti = di('aperto'), rovesci = di('rovescio');
    if (aperti) add('Ganci e semine rimasti aperti', aperti);
    if (rovesci) add('Ganci e semine chiusi prima di essere aperti', rovesci);
  }
  if (P.avanzate.cronologia && P.eventi.length) {
    const taciuti = P.eventi.map((e, i) => sceneEv(e).length ? null : `${i + 1}. ${nomeEv(e)}`).filter(Boolean), d = dateContrarie();
    if (taciuti.length) add('Fatti della fabula non raccontati in nessuna scena', taciuti.join('; '));
    if (d) add('Fabula: ordine dei fatti diverso dalle date', d.map(n => `${n + 1}. ${nomeEv(P.eventi[n])} (${P.eventi[n].quando})`).join('; '));
  }
  const soglia = Math.max(5, Math.ceil(sc.length / 4));
  P.personaggi.forEach(p => {
    const pos = sc.map((s, i) => inScena(s, p.id) ? i : -1).filter(i => i >= 0);
    if (!pos.length) return add('Personaggio mai in scena', nomeP(p));
    const buco = Math.max(0, ...pos.slice(1).map((v, i) => v - pos[i] - 1));
    if (buco >= soglia) add('Assenza prolungata', `${nomeP(p)}: ${buco} scene consecutive senza comparire.`);
  });
  if (P.schema === 'propp') { const x = SFERE.filter(f => !P.personaggi.some(p => p.sfere.includes(f))); if (x.length) add('Sfere d’azione non assegnate', x.join('; ')); }
  const ob = parseInt(P.obiettivo.replace(/\D/g, ''), 10), n = totale();
  if (ob && n > ob) add('Lunghezza prevista superata', `${n} parole su ${ob}.`);
  return out;
}

// nei romanzi l'ordine delle scene segue quello dei capitoli, in tutte le viste
const ordina = () => P.scene.sort((a, b) => ordineCap(a) - ordineCap(b));
function spostaScena(id, d) {
  ordina();
  const i = P.scene.findIndex(x => x.id === id), s = P.scene[i], n = P.scene[i + d];
  if (P.tipo === 'romanzo' && P.capitoli.length && (!n || ordineCap(n) !== ordineCap(s))) {
    const cap = P.capitoli[ordineCap(s) + d]; // al bordo del capitolo la scena passa a quello vicino
    if (!cap) return;
    s.capitolo = cap.id;
  } else {
    if (!n) return;
    [P.scene[i], P.scene[i + d]] = [n, s];
  }
  tocca();
}
function disegna() {
  if (vista !== 'Scene' || !trova('sc', selS)) concentra(false);
  ordina();
  $('#progetti').innerHTML = opzioni(elenco.map(p => [p.id, p.titolo || 'Senza titolo']), P?.id);
  $('#nav').innerHTML = ['Progetto', 'Trama', 'Scene', 'Personaggi', ...SCHEDE_AV.filter(([k]) => P.avanzate[k]).map(([, t]) => t), 'Lettura', 'Controlli'].map(v => `<button data-a="vista" data-id="${v}" class="${v === vista ? 'on' : ''}">${v}</button>`).join('');
  $('#main').innerHTML = VISTE[vista]();
  applicaOrtografia();
  fumetto.hidden = true;
  if (vista === 'Lettura') { decora(); aggiornaIndice(); }
  if (vista === 'Discorsi') aggiornaDiscorso();
  if (vista === 'Trama') aggiornaFiocco();
  collContesto();
}

/* ---------- Azioni ---------- */
function scarica(nome, testo, tipo) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([testo], {type: tipo}));
  a.download = nome; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const nomeFile = () => (P.titolo || 'progetto').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').toLowerCase() || 'progetto';

function markdown() {
  let md = `# ${P.titolo || 'Senza titolo'}\n`, ultimo = null, primaScena = true;
  P.scene.filter(s => s.testo.trim()).sort((a, b) => ordineCap(a) - ordineCap(b)).forEach(s => {
    const c = P.tipo === 'romanzo' ? P.capitoli.find(c => c.id === s.capitolo) : null;
    if (!c && ultimo) { md += '\n## Senza capitolo\n'; ultimo = null; primaScena = true; }
    if (c && c.id !== ultimo) { md += `\n## ${c.titolo || 'Capitolo ' + (P.capitoli.indexOf(c) + 1)}\n`; ultimo = c.id; primaScena = true; }
    md += `${primaScena ? '' : '\n* * *\n'}\n${s.testo.trim().replace(/\s*\n(\s*\n)*/g, '\n\n')}\n`;
    primaScena = false;
  });
  return md;
}
function ordineCap(s) {
  if (P.tipo !== 'romanzo') return 0;
  const i = P.capitoli.findIndex(c => c.id === s.capitolo);
  return i < 0 ? P.capitoli.length : i;
}

/* ---------- Esportazione DOCX (OOXML scritto a mano, senza librerie) ---------- */
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = b => { let c = 0xFFFFFFFF; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
// zip senza compressione (metodo "stored"): basta e avanza per un documento di testo
function zip(file) {
  const enc = new TextEncoder(), parti = [], centrale = [];
  let pos = 0;
  const u16 = n => [n & 255, n >> 8 & 255], u32 = n => [n & 255, n >> 8 & 255, n >> 16 & 255, n >>> 24 & 255];
  for (const [nome, testo] of file) {
    const n = enc.encode(nome), d = enc.encode(testo), c = crc32(d);
    const comune = [...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(c), ...u32(d.length), ...u32(d.length), ...u16(n.length), ...u16(0)];
    const locale = new Uint8Array([0x50, 0x4B, 3, 4, ...comune, ...n]);
    parti.push(locale, d);
    centrale.push(new Uint8Array([0x50, 0x4B, 1, 2, ...u16(20), ...comune.slice(0, 26), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(pos), ...n]));
    pos += locale.length + d.length;
  }
  const dim = centrale.reduce((a, x) => a + x.length, 0);
  const fine = new Uint8Array([0x50, 0x4B, 5, 6, 0, 0, 0, 0, ...u16(file.length), ...u16(file.length), ...u32(dim), ...u32(pos), 0, 0]);
  return new Blob([...parti, ...centrale, fine], {type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
}
const xml = t => t.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
// una riga di testo con il Markdown dell'app diventa una serie di «run» Word
function corse(riga) {
  const t = tipografiche(riga.replace(/\\([\\*_~=#<>"'])/g, (_, c) => `\u0000${c}`));
  const stato = {b: false, i: false, u: false, s: false, h: false};
  const segni = [['<u>', 'u'], ['</u>', 'u'], ['***', 'bi'], ['**', 'b'], ['*', 'i'], ['~~', 's'], ['==', 'h']];
  let out = '', buf = '', i = 0;
  const vuota = () => {
    if (!buf) return;
    const pr = (stato.b ? '<w:b/>' : '') + (stato.i ? '<w:i/>' : '') + (stato.u ? '<w:u w:val="single"/>' : '') + (stato.s ? '<w:strike/>' : '') + (stato.h ? '<w:highlight w:val="yellow"/>' : '');
    out += `<w:r>${pr ? `<w:rPr>${pr}</w:rPr>` : ''}<w:t xml:space="preserve">${xml(buf)}</w:t></w:r>`;
    buf = '';
  };
  while (i < t.length) {
    if (t[i] === '\u0000') { buf += t[i + 1]; i += 2; continue; }
    const m = segni.find(([x]) => t.startsWith(x, i));
    if (m) {
      const [x, k] = m, apre = x !== '</u>' && !(k.length === 1 && stato[k]) && !(k === 'bi' && stato.b && stato.i);
      const chiude = x === '</u>' || (k.length === 1 ? stato[k] : stato.b && stato.i);
      // un segno vale solo se ha il suo compagno più avanti nella riga, come nella resa a video
      const compagno = x === '<u>' ? t.indexOf('</u>', i + 3) > 0 : x === '</u>' ? true : t.indexOf(x, i + x.length) > 0;
      if (chiude || (apre && compagno && !/\s/.test(t[i + x.length] || ' '))) {
        vuota();
        for (const c of k) stato[c] = !chiude;
        i += x.length; continue;
      }
    }
    buf += t[i++];
  }
  vuota();
  return out;
}
const par = (stile, contenuto, extra = '') => `<w:p><w:pPr><w:pStyle w:val="${stile}"/>${extra}</w:pPr>${contenuto}</w:p>`;
function corpoDocx() {
  const romanzo = P.tipo === 'romanzo';
  let x = par('Title', corse(P.titolo || 'Senza titolo')), ultimo = null, prima = true;
  const titolo = t => { x += par('Heading1', corse(t)); };
  P.scene.filter(s => s.testo.trim()).sort((a, b) => ordineCap(a) - ordineCap(b)).forEach(s => {
    const c = romanzo ? P.capitoli.find(c => c.id === s.capitolo) : null;
    if (!c && ultimo) { titolo('Senza capitolo'); ultimo = null; prima = true; }
    if (c && c.id !== ultimo) { titolo(c.titolo || 'Capitolo ' + (P.capitoli.indexOf(c) + 1)); ultimo = c.id; prima = true; }
    if (!prima) x += par('Stacco', '<w:r><w:t>* * *</w:t></w:r>');
    prima = false;
    s.testo.split('\n').filter(r => r.trim()).forEach(r => {
      if (/^\s*(\*\s*){3,}$|^\s*(-\s*){3,}$/.test(r)) return x += par('Stacco', '<w:r><w:t>* * *</w:t></w:r>');
      const h = r.match(/^(#{1,3})\s+(.*)$/);
      x += h ? par('Heading' + Math.min(3, h[1].length + (romanzo ? 1 : 0)), corse(h[2])) : par('Normal', corse(r.trim()));
    });
  });
  return x;
}
function docx() {
  const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
  const stile = (id, nome, rpr, ppr, base = 'Normal', extra = '') => `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${nome}"/>${base ? `<w:basedOn w:val="${base}"/>` : ''}<w:qFormat/>${extra}<w:pPr>${ppr}</w:pPr><w:rPr>${rpr}</w:rPr></w:style>`;
  const stili = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles ${NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:sz w:val="24"/><w:lang w:val="it-IT"/></w:rPr></w:rPrDefault></w:docDefaults>`
    + `<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:after="0" w:line="360" w:lineRule="auto"/><w:ind w:firstLine="567"/><w:jc w:val="both"/></w:pPr></w:style>`
    + stile('Title', 'Title', '<w:b/><w:sz w:val="40"/>', '<w:spacing w:before="0" w:after="480"/><w:ind w:firstLine="0"/><w:jc w:val="center"/>')
    + stile('Heading1', 'heading 1', '<w:b/><w:sz w:val="32"/>', '<w:keepNext/><w:spacing w:before="480" w:after="240"/><w:ind w:firstLine="0"/><w:jc w:val="left"/><w:outlineLvl w:val="0"/>')
    + stile('Heading2', 'heading 2', '<w:b/><w:sz w:val="28"/>', '<w:keepNext/><w:spacing w:before="360" w:after="200"/><w:ind w:firstLine="0"/><w:jc w:val="left"/><w:outlineLvl w:val="1"/>')
    + stile('Heading3', 'heading 3', '<w:b/><w:i/><w:sz w:val="24"/>', '<w:keepNext/><w:spacing w:before="280" w:after="160"/><w:ind w:firstLine="0"/><w:jc w:val="left"/><w:outlineLvl w:val="2"/>')
    + stile('Stacco', 'Stacco', '', '<w:spacing w:before="240" w:after="240"/><w:ind w:firstLine="0"/><w:jc w:val="center"/>')
    + '</w:styles>';
  const doc = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${NS}><w:body>${corpoDocx()}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1417" w:right="1417" w:bottom="1417" w:left="1417" w:header="709" w:footer="709" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  return zip([
    ['[Content_Types].xml', `${H}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`],
    ['_rels/.rels', `${H}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`],
    ['word/_rels/document.xml.rels', `${H}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
    ['word/document.xml', doc],
    ['word/styles.xml', stili]
  ]);
}

async function aggiungiAllElenco(pr) {
  await salva();
  await scrivi(pr);
  elenco = [...elenco.filter(x => x.id !== pr.id), pr];
  vista = 'Progetto'; apri(pr);
}
function nuovaScena(tappa = '') {
  const s = {id: uid(), titolo: '', sintesi: '', pov: '', luogo: '', linea: '', stato: 'Idea', capitolo: P.scene.at(-1)?.capitolo || '', tappa, testo: '', note: '', quando: '', presenti: [], commenti: []};
  P.scene.push(s); selS = s.id; vista = 'Scene'; tocca();
}

/* ---------- Proposte di nomi (motore: src/nomi-motore.js, caricato alla prima richiesta) ---------- */
const NOMI_STD = {category: 'reali', language: 'it', race: 'orchi', genere: 'maschile', setting: 'auto', includeSurname: true, includeEpithet: false, complexity: 'medium', markovOrder: 3, fantasyIdentity: ''};
let nomiOpz = {...NOMI_STD}, nomiAperto = false, proposte = null; // proposte: {o, id, nomi, fonte}
try { Object.assign(nomiOpz, JSON.parse(localStorage.getItem('arcana-nomi')) || {}); } catch {}
const salvaNomiOpz = () => { try { localStorage.setItem('arcana-nomi', JSON.stringify(nomiOpz)); } catch {} };
// riporta a valori ammessi ciò che arriva da localStorage o da un cambio di categoria
function validaNomiOpz(N) {
  const o = nomiOpz;
  if (!['reali', 'sounding', 'fantasy', 'scifi'].includes(o.category)) o.category = 'reali';
  if (!N.lingue[o.language]) o.language = 'it';
  const razze = o.category === 'scifi' ? N.razzeScifi : N.razzeFantasy;
  if (!razze[o.race]) o.race = Object.keys(razze)[0];
  if (!['maschile', 'femminile', 'casuale'].includes(o.genere)) o.genere = 'maschile';
  if (!['auto', 'contemporanea', 'fantasy', 'fantascienza'].includes(o.setting)) o.setting = 'auto';
  if (!['short', 'medium', 'long'].includes(o.complexity)) o.complexity = 'medium';
  if (![2, 3].includes(o.markovOrder)) o.markovOrder = 3;
  o.includeSurname = o.includeSurname !== false; o.includeEpithet = o.includeEpithet === true;
  o.fantasyIdentity = String(o.fantasyIdentity || '');
}
// italiano in cima, le altre lingue in ordine alfabetico
const lingueOrdinate = N => Object.entries(N.lingue).sort(([a, x], [b, y]) => (b === 'it') - (a === 'it') || x.localeCompare(y, 'it'));
function pannelloNomi(o, id) {
  const pe = o === 'pe', mio = proposte?.o === o && proposte.id === id;
  const base = `<div class="row nm-azioni"><button type="button" data-a="nomiProponi" data-o="${o}" data-id="${id}">${mio ? 'Altri nomi' : 'Proponi nomi'}</button></div>`;
  const chips = mio ? `<div class="nm-chips">${proposte.nomi.map((n, i) => `<button type="button" class="nm-chip" data-a="nomiScegli" data-o="${o}" data-id="${id}" data-n="${i}">${esc(n)}</button>`).join('')}</div>
    <p class="mut nm-fonte">${esc(proposte.fonte)}</p>` : '';
  if (!nomi) return base;
  const N = nomi, c = nomiOpz, razza = c.category === 'fantasy' || c.category === 'scifi', sint = c.category === 'scifi' && c.race === 'sintetici';
  const lung = c.category === 'sounding' || c.category === 'fantasy' || (c.category === 'scifi' && c.race !== 'umani_scifi');
  const sel = (k, et, voci) => `<label>${et}<select data-nm="${k}">${opzioni(voci, String(c[k]))}</select></label>`;
  const spunta = (k, et) => `<label><input type="checkbox" data-nm="${k}" ${c[k] ? 'checked' : ''}> ${et}</label>`;
  const imp = `<details id="nmImp" ${nomiAperto ? 'open' : ''}><summary>Impostazioni dei nomi</summary><div class="g2" style="margin-top:8px">
    ${sel('category', 'Tipo di nomi', [['reali', 'Reali'], ['sounding', 'Verosimili'], ['fantasy', 'High Fantasy'], ['scifi', 'Fantascienza']])}
    ${razza ? sel('race', c.category === 'fantasy' ? 'Razza' : 'Razza o archetipo', Object.entries(c.category === 'scifi' ? N.razzeScifi : N.razzeFantasy))
            : sel('language', 'Lingua di riferimento', lingueOrdinate(N))}
    ${pe ? sel('genere', 'Genere del nome', [['maschile', 'Maschile'], ['femminile', 'Femminile'], ['casuale', 'Casuale']]) : ''}
    ${pe ? sel('setting', 'Ambientazione del personaggio', [['auto', 'Automatica (dal tipo di nomi)'], ['contemporanea', 'Contemporanea'], ['fantasy', 'Fantasy'], ['fantascienza', 'Fantascienza']]) : ''}
    ${lung ? sel('complexity', 'Lunghezza', [['short', 'Breve'], ['medium', 'Media'], ['long', 'Lunga']]) : ''}
    ${c.category === 'sounding' ? sel('markovOrder', 'Catena di Markov', [['2', 'Ordine 2 (creativo)'], ['3', 'Ordine 3 (fedele)']]) : ''}</div>
    ${pe ? `<div>${spunta('includeSurname', sint ? 'Includi designazione secondaria' : c.category === 'scifi' ? 'Includi cognome o designazione' : 'Includi cognome')}${razza ? ' ' + spunta('includeEpithet', sint ? 'Includi ruolo o funzione' : c.category === 'scifi' ? 'Includi epiteto o grado' : 'Includi epiteto o casato') : ''}</div>` : ''}
    ${c.category === 'fantasy' ? `<label>Fonetica personalizzata (facoltativa)<textarea data-nm="fantasyIdentity" rows="2" placeholder="Attacchi: kr, gr, th; Vocali: a, o, u; Code: rk, gh, z">${esc(c.fantasyIdentity)}</textarea></label>` : ''}
    <p class="mut">Le impostazioni restano in questo browser, non nel progetto.</p></details>`;
  return base + chips + imp;
}
async function motoreNomi() {
  try {
    const N = await caricaNomi();
    validaNomiOpz(N); N.config(nomiOpz);
    return N;
  } catch (err) { await chiedi('Impossibile caricare il generatore di nomi: ' + err.message, {annulla: false}); return null; }
}
const genereCasuale = () => nomiOpz.genere === 'casuale' ? (Math.random() < 0.5 ? 'maschile' : 'femminile') : nomiOpz.genere;
// sottotipi del generatore per un tipo di luogo; null = nomi geografici generici
function sottotipiPerLuogo(N, tipoTesto) {
  const t = tipoNoto(tipoTesto), m = t ? N.sottotipiDiTipo[t] : null;
  // in fantascienza i sottotipi geografici sono altri; quelli di edifici e interni sono comuni
  return m && (nomiOpz.category !== 'scifi' || m[0] in N.etichetteStrutture || m[0] in N.etichetteGrandi) ? m : null;
}
const nomeLuogo = (N, sott) => N.genera('localita', sott ? sott[Math.floor(Math.random() * sott.length)] : 'all');
async function proponiNomi(o, id) {
  const N = await motoreNomi();
  if (!N) return;
  const ogg = trova(o, id);
  let tipo = genereCasuale(), sott = null, generico = false;
  if (o === 'lu') {
    tipo = 'localita';
    sott = sottotipiPerLuogo(N, ogg.tipo);
    generico = ogg.tipo.trim() !== '' && !sott;
  }
  const trovati = new Set();
  for (let i = 0; i < 200 && trovati.size < 8; i++) {
    const n = o === 'lu' ? nomeLuogo(N, sott) : N.genera(tipo);
    if (n) trovati.add(n);
  }
  proposte = {o, id, nomi: [...trovati], fonte: N.etichetta(tipo) + (generico ? ` · nessun generatore specifico per «${ogg.tipo.trim()}»: nomi geografici generici` : '')};
}
/* ---------- Generazione di personaggi e luoghi ---------- */
const CAMPI_VUOTI = (p, chiavi) => chiavi.filter(k => !p[k].length);
const altriNomi = id => P.personaggi.filter(x => x.id !== id && x.nome.trim()).map(x => x.nome);
async function generaPersonaggio() {
  const N = await motoreNomi();
  if (!N) return;
  const p = nuovoPersonaggio();
  Object.assign(p, N.personaggio(N.chiaviPersonaggio, genereCasuale(), {altri: altriNomi(p.id)}));
  P.personaggi.push(p); selP = p.id; tocca();
}
// chiavi: campi da (ri)generare; i campi collegati (difetto, bisogno, arco) restano coerenti fra loro
async function riempiPersonaggio(id, chiavi) {
  const N = await motoreNomi(), p = trova('pe', id);
  if (!N) return;
  if (!chiavi.length) { await chiedi('Nessun campo vuoto da completare.', {annulla: false}); return; }
  Object.assign(p, N.personaggio(chiavi, genereCasuale(), {difetto: p.difetto, altri: altriNomi(id)}));
  tocca();
}
let nomiTipoGen = 'Città';
async function generaLuogo() {
  const N = await motoreNomi();
  if (!N) return;
  const l = nuovoLuogo(nomeLuogo(N, sottotipiPerLuogo(N, nomiTipoGen)) || '');
  l.tipo = nomiTipoGen;
}
const controlliLuogo = () => `<div class="nm-gen"><select id="nmTipoGen" aria-label="Tipo di luogo da generare">${[[GRUPPI_LUOGO.geo, TIPI_GEO], [GRUPPI_LUOGO.interno, TIPI_INTERNI]].map(([et, v]) => `<optgroup label="${et}">${opzioni(v.map(t => [t, t]), nomiTipoGen)}</optgroup>`).join('')}</select><button type="button" data-a="nomiGeneraL">Genera luogo</button></div>`;
function cambiaImpostazioneNomi(el) {
  const k = el.dataset.nm;
  nomiOpz[k] = el.type === 'checkbox' ? el.checked : k === 'markovOrder' ? +el.value : el.value;
  if (nomi) validaNomiOpz(nomi);
  salvaNomiOpz();
  const box = $('#nm');
  nomiAperto = $('#nmImp')?.open ?? nomiAperto; // l'evento toggle è asincrono
  if (box) { box.innerHTML = pannelloNomi(box.dataset.o, box.dataset.id); $(`#nm [data-nm="${k}"]`)?.focus(); }
}
document.addEventListener('toggle', e => { if (e.target.id === 'nmImp') nomiAperto = e.target.open; }, true);

const AZIONI = {
  vista: id => vista = id,
  selP: id => selP = id,
  selS: id => selS = id,
  apriScena: id => { selS = id; vista = 'Scene'; },
  aggiungiS: () => nuovaScena(),
  scenaInTappa: id => nuovaScena(id),
  scenaInLettura: cap => { nuovaScena(); P.scene.at(-1).capitolo = cap; },
  nomiProponi: (id, o) => proponiNomi(o, id),
  nomiGeneraP: generaPersonaggio, nomiGeneraL: generaLuogo,
  nomiCompleta: id => riempiPersonaggio(id, CAMPI_VUOTI(trova('pe', id), ['nome', 'descrizione', 'ruolo', 'desiderio', 'difetto', 'bisogno', 'arco', 'voce', 'relazioni', 'note', 'sfere', 'archetipi'])),
  nomiRigenera: (id, o, d) => riempiPersonaggio(id, ['difetto', 'bisogno', 'arco'].includes(d.k) ? ['difetto', 'bisogno', 'arco'] : [d.k]),
  nomiScegli: (id, o, d) => { if (proposte?.o === o && proposte.id === id) { trova(o, id).nome = proposte.nomi[+d.n]; tocca(); } },
  aggiungiP: () => { const p = nuovoPersonaggio(); P.personaggi.push(p); selP = p.id; tocca(); },
  pgVeloce,
  selL: id => selL = id,
  selO: id => selO = id,
  aggiungiL: () => nuovoLuogo(),
  aggiungiDentro: su => nuovoLuogo('', su),
  aggiungiO: () => nuovoOggetto(),
  aggiungiEv: () => nuovoFatto(),
  fattoInScena: id => { nuovoFatto([id]); vista = 'Cronologia'; cronoVista = 'fabula'; },
  cronoVista: id => cronoVista = id,
  ordinaFatti: () => { const snap = structuredClone(P); P.eventi = ordinaFatti(P.eventi); tocca(); mostraAnnulla('Fatti ordinati per data', snap); },
  fattiDaScene: () => {
    const snap = structuredClone(P), v = sceneScoperte();
    P.eventi.push(...v.map(s => ({id: uid(), titolo: s.titolo || `Scena ${P.scene.indexOf(s) + 1}`, quando: s.quando, scene: [s.id], nota: s.sintesi})));
    tocca(); mostraAnnulla(v.length === 1 ? 'Aggiunto un fatto' : `Aggiunti ${v.length} fatti, nell’ordine delle scene`, snap);
  },
  aggiungiVc: () => { const x = {id: uid(), nome: '', categoria: P.voci.find(y => y.id === selM)?.categoria || '', descrizione: ''}; P.voci.push(x); selM = x.id; tocca(); },
  selC: (id, o) => { selC = {o: o || 'ev', id}; if (cronoVista === 'confronto') cronoVista = 'fabula'; },
  selM: id => selM = id,
  selD: id => selD = id,
  apriD: id => { selD = id; vista = 'Discorsi'; },
  aggiungiD: () => nuovoDiscorso(),
  selF: id => selF = id,
  apriF: id => { selF = id; vista = 'Ganci e semine'; },
  aggiungiF: () => nuovoFilo(),
  filoInScena: id => nuovoFilo(id),
  spunti: () => {
    $('#spGenere').innerHTML = opzioni([['', 'Qualsiasi genere'], ...SPUNTI.map((g, i) => [String(i), g.nome])], String(Math.max(-1, SPUNTI.findIndex(g => g.generi.includes(P.genere.trim())))).replace('-1', ''));
    spuntiStoria = []; spuntoPos = -1; nuovoSpunto(); $('#spunti').showModal();
  },
  fioccoPorta: i => {
    const f = FIOCCO[i], snap = structuredClone(P);
    P[f.campo] = accoda(P[f.campo], P[f.da].trim());
    tocca(); mostraAnnulla(`Testo del passo ${f.n} portato nel passo ${+i + 1}`, snap);
  },
  apriP: id => { selP = id; vista = 'Personaggi'; },
  discInScena: id => nuovoDiscorso(id),
  discPorta: id => { const d = trova('di', id); d.stesura = accoda(d.stesura, risposteD(d).join('\n\n')); tocca(); },
  discInFondo: id => {
    const d = trova('di', id), s = trova('sc', d.scena), snap = structuredClone(P);
    s.testo = accoda(s.testo, d.stesura.trim());
    tocca(); mostraAnnulla(`Stesura aggiunta in fondo a «${nomeS(s)}»`, snap);
  },
  discCopia: async id => { const ok = await copiaAppunti(trova('di', id).stesura), x = $('#discStato'); if (x) x.textContent = ok ? 'Stesura copiata.' : 'Non è stato possibile copiare negli appunti.'; },
  aggiungiR: () => nuovaRelazione(filtroR),
  apriRelazione: id => { relAperte.add(id); },
  relDi: id => { nuovaRelazione(id); filtroR = id; vista = 'Relazioni'; },
  relInScena: id => { nuovaRelazione('', id); filtroR = ''; vista = 'Relazioni'; },
  apriRel: id => { filtroR = ''; vista = 'Relazioni'; },
  aggiungiCapitolo: () => { P.capitoli.push({id: uid(), titolo: ''}); tocca(); },
  aggiungiTappa: () => { P.tappe.push({id: uid(), nome: 'Nuova tappa', desc: '', domanda: ''}); tocca(); },
  su: (id, o) => sposta(o, id, -1),
  giu: (id, o) => sposta(o, id, 1),
  togli: async (id, o) => {
    const nomi = {lu: 'il luogo (quelli che contiene salgono di un livello)', og: 'l’oggetto', rl: 'la relazione', pe: 'il personaggio', ev: 'il fatto (le scene restano)', vc: 'la voce di mondo', di: 'il discorso (il testo già aggiunto a una scena resta)', fi: 'questa voce', sc: 'la scena, testo compreso', ta: 'la tappa (le scene restano)', ca: 'il capitolo (le scene restano)'};
    if (!await chiedi(`Eliminare ${nomi[o]}?${['pe', 'lu', 'og'].includes(o) && P.relazioni.some(r => r.a === id || r.b === id) ? ' Saranno eliminate anche le relazioni che lo riguardano.' : ''}`)) return;
    const snap = structuredClone(P);
    if (o === 'lu') {
      const su = luogoDi(id).dentro;
      P.luoghi.forEach(l => { if (l.dentro === id) l.dentro = su; });
    }
    if (['pe', 'lu', 'og'].includes(o)) P.relazioni = P.relazioni.filter(r => r.a !== id && r.b !== id);
    if (o === 'sc') { P.relazioni.forEach(r => { if (r.scena === id) r.scena = ''; }); P.eventi.forEach(e => { e.scene = e.scene.filter(x => x !== id); }); }
    P.discorsi.forEach(d => { if (o === 'sc' && d.scena === id) d.scena = ''; if (o === 'pe' && d.chi === id) d.chi = ''; });
    P[COLL[o]] = P[COLL[o]].filter(x => x.id !== id);
    P.scene.forEach(s => {
      if (o === 'pe') { if (povId(s) === id) s.pov = ''; s.presenti = s.presenti.filter(x => x !== id); }
      if (o === 'ta' && s.tappa === id) s.tappa = '';
      if (o === 'ca' && s.capitolo === id) s.capitolo = '';
    });
    if (selC?.id === id) selC = null;
    if (selM === id) selM = P.voci[0]?.id ?? null;
    if (o === 'sc') P.fili.forEach(f => { for (const k of ['apre', 'chiude']) if (f[k] === id) f[k] = ''; });
    if (selF === id) selF = P.fili[0]?.id ?? null;
    if (selD === id) selD = P.discorsi[0]?.id ?? null;
    if (selP === id) selP = P.personaggi[0]?.id ?? null;
    if (selS === id) selS = P.scene[0]?.id ?? null;
    tocca();
    mostraAnnulla({sc: 'Scena eliminata', pe: 'Personaggio eliminato', ta: 'Tappa eliminata', ca: 'Capitolo eliminato', lu: 'Luogo eliminato', og: 'Oggetto eliminato', rl: 'Relazione eliminata', ev: 'Fatto eliminato', vc: 'Voce eliminata', di: 'Discorso eliminato', fi: 'Voce eliminata'}[o] || 'Elemento eliminato', snap);
  },
  nuovo: async () => {
    const t = await chiedi('Titolo del nuovo progetto:', {testo: true});
    if (t === null) return;
    await aggiungiAllElenco(nuovoProgetto(t.trim(), 'romanzo', 'viaggio'));
  },
  eliminaProgetto: async () => {
    if (!await chiedi(`Eliminare «${P.titolo || 'Senza titolo'}» da questo browser? L’operazione non è reversibile.`)) return;
    clearTimeout(timer);
    await cancella(P.id);
    await scollega(P.id);
    await orbisDimentica(P.id);
    for (const c of await leggiCopie(P.id)) await req(archivio().delete(c.n));
    elenco = elenco.filter(x => x.id !== P.id);
    if (!elenco.length) { const n = nuovoProgetto('Nuovo progetto', 'romanzo', 'viaggio'); await scrivi(n); elenco = [n]; }
    apri(elenco[0]);
  },
  importa: () => $('#file').click(),
  stampa: () => print(),
  esporta: async () => {
    P.esportato = new Date().toISOString();
    scarica(nomeFile() + '.arcana.json', JSON.stringify(P, null, 2), 'application/json');
    await salva();
  },
  ripristina: async n => {
    const c = copie.find(x => x.n === +n);
    if (!c || !await chiedi('Ripristinare questa copia? Lo stato attuale viene prima salvato tra le copie.')) return;
    await salva(); await copia(P);
    const vecchio = normalizza(c.dati);
    vecchio.modificato = new Date().toISOString();
    await scrivi(vecchio);
    elenco = elenco.map(x => x.id === vecchio.id ? vecchio : x);
    apri(vecchio);
  },
  md: () => {
    if (!P.scene.some(s => s.testo.trim())) return chiedi('Non c’è ancora testo nelle scene.', {annulla: false});
    scarica(nomeFile() + '.md', markdown(), 'text/markdown;charset=utf-8');
  },
  docx: () => {
    if (!P.scene.some(s => s.testo.trim())) return chiedi('Non c’è ancora testo nelle scene.', {annulla: false});
    scarica(nomeFile() + '.docx', docx(), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
  }
};
function nuovoLuogo(nome = '', dentro = '') {
  const l = {id: uid(), nome, tipo: '', dentro, descrizione: '', note: ''};
  P.luoghi.push(l); selL = l.id; tocca(); return l;
}
function nuovoOggetto(nome = '') {
  const o = {id: uid(), nome, descrizione: '', importanza: '', note: ''};
  P.oggetti.push(o); selO = o.id; tocca(); return o;
}
function nuovaRelazione(a = '', scena = '') {
  const r = {id: uid(), a, rel: '', b: '', scena, note: '', quando: '', altro: false};
  P.relazioni.push(r); relAperte.add(r.id); tocca();
}
// dopo una scelta nei menu di una relazione: nuova voce, relazione libera, complemento non più compatibile
async function scegliRelazione(el) {
  const r = P.relazioni.find(x => x.id === el.dataset.id), k = el.dataset.k;
  if (el.value.startsWith('+')) {
    const [g, , , uno] = GENERI.find(x => x[0] === el.value[1]);
    r[k] = '';
    const nome = (await chiedi(`Nome del nuovo ${uno}:`, {testo: true}))?.trim();
    if (nome) {
      if (g === 'p') { const x = nuovoPersonaggio(); x.nome = nome; P.personaggi.push(x); r[k] = x.id; }
      else r[k] = (g === 'l' ? nuovoLuogo(nome) : nuovoOggetto(nome)).id;
    }
  }
  if (el.value === '__') { r.altro = true; r.rel = ''; } else if (k === 'rel') r.altro = false;
  const def = !r.altro && DEF_REL.get(r.rel);
  if (def && r.a && !def.da.includes(entita(r.a).g)) r.rel = '';
  else if (def && r.b && !def.a.includes(entita(r.b).g)) r.b = '';
  if (r.b === r.a) r.b = '';
  if (filtroR && r.a !== filtroR && r.b !== filtroR) filtroR = '';
  tocca(); disegna();
  $(`#r-${r.id} [data-k="${k}"]`)?.focus({preventScroll: true});
}
function sposta(o, id, d) {
  if (o === 'sc') return spostaScena(id, d);
  const a = P[COLL[o]], i = a.findIndex(x => x.id === id), j = i + d;
  if (j < 0 || j >= a.length) return;
  [a[i], a[j]] = [a[j], a[i]]; tocca();
}

// indice laterale di Lettura: segue la scena che si sta leggendo
let indiceAperto = false, rafI = 0;
function aggiornaIndice() {
  if (vista !== 'Lettura') return;
  const pezzi = [...document.querySelectorAll('#main article.pezzo')];
  if (!pezzi.length) return;
  let c = 0;
  pezzi.forEach((a, i) => { if (a.getBoundingClientRect().top <= innerHeight * 0.35) c = i; });
  const id = pezzi[c].id.slice(2), cur = document.querySelector('.ind-s.on');
  if (cur?.dataset.sc === id) return;
  cur?.classList.remove('on'); cur?.removeAttribute('aria-current');
  const b = document.querySelector(`.ind-s[data-sc="${id}"]`);
  if (!b) return;
  b.classList.add('on'); b.setAttribute('aria-current', 'location');
  const d = b.closest('details'); if (d && !d.open) d.open = true;
  const box = b.closest('.indice'), r = b.getBoundingClientRect(), q = box.getBoundingClientRect();
  if (box.scrollHeight > box.clientHeight && (r.top < q.top || r.bottom > q.bottom)) box.scrollTop += r.top - q.top - 40;
}
addEventListener('scroll', () => { cancelAnimationFrame(rafI); rafI = requestAnimationFrame(aggiornaIndice); }, {passive: true});
document.addEventListener('click', e => {
  const t = e.target.closest('[data-ind-toggle]');
  if (t) { indiceAperto = !indiceAperto; t.closest('.indice').classList.toggle('aperto', indiceAperto); return; }
  const b = e.target.closest('button[data-ind]');
  if (b) document.getElementById(b.dataset.ind)?.scrollIntoView({block: 'start'});
});
// barra di spostamento in Lettura: la scena «corrente» è l'ultima la cui testata è già in cima alla finestra
document.addEventListener('click', e => {
  const b = e.target.closest('button[data-nav]');
  if (!b) return;
  const pezzi = [...document.querySelectorAll('#main article.pezzo')], n = b.dataset.nav;
  const vai = el => el.scrollIntoView({block: 'start'});
  if (n === 'inizio') return scrollTo(0, 0);
  if (n === 'fine') return scrollTo(0, document.documentElement.scrollHeight);
  if (!pezzi.length) return;
  let c = -1;
  pezzi.forEach((a, i) => { if (a.getBoundingClientRect().top <= 16) c = i; });
  const i = n === 'prec' ? Math.max(0, c - 1) : Math.min(pezzi.length - 1, c + 1);
  if (n === 'prec' && c <= 0) return scrollTo(0, 0);
  vai(pezzi[i]);
});
document.addEventListener('click', async e => {
  const b = e.target.closest('button[data-a]');
  if (!b) return;
  const a = b.dataset.a;
  if (a === 'apriRel') relAperte.add(b.dataset.id);
  await AZIONI[a](b.dataset.id, b.dataset.o, b.dataset);
  if (!['importa', 'esporta', 'md', 'docx', 'nuovo', 'eliminaProgetto', 'pgVeloce', 'ripristina', 'discCopia'].includes(a)) disegna();
  if (['apriScena', 'scenaInLettura', 'apriD', 'apriP', 'discInScena', 'apriF', 'filoInScena', 'fattoInScena', 'cronoVista'].includes(a)) scrollTo(0, 0);
  if (a === 'apriRel' || a === 'apriRelazione') $(`#r-${b.dataset.id}`)?.scrollIntoView({block: 'center'});
  if (['aggiungiR', 'relDi', 'relInScena'].includes(a)) $(`#r-${P.relazioni.at(-1).id}`)?.scrollIntoView({block: 'nearest'});
  if (vista === 'Lettura' && ['su', 'giu'].includes(a)) {
    const art = document.getElementById('l-' + b.dataset.id);
    art?.scrollIntoView({block: 'nearest'});
    art?.querySelector(`[data-a="${a}"]`).focus({preventScroll: true});
  }
});
document.addEventListener('input', e => {
  const el = e.target, {o, id, k} = el.dataset;
  if (!o) return;
  const ogg = trova(o, id);
  if (el.type === 'checkbox') ogg[k] = el.checked ? [...ogg[k], el.value] : ogg[k].filter(x => x !== el.value);
  else ogg[k] = el.value;
  if ((k === 'quando' || o === 'ev') && $('#cronoLista')) $('#cronoLista').innerHTML = listaCronologia();
  if (o === 'p' && (k === 'obiettivo' || k === 'obiettivoGiorno') && $('#stat')) $('#stat').innerHTML = datiStat();
  if (k === 'testo') {
    $('#conta').textContent = parole(el.value);
    const b = battute(el.value);
    $('#contaB').textContent = b.toLocaleString('it-IT');
    $('#contaC').textContent = cartelle(b);
  }
  // aggiorna le etichette senza ridisegnare (un ridisegno farebbe perdere il clic successivo)
  if (o === 'p' && k === 'titolo') $('#progetti').selectedOptions[0].textContent = el.value || 'Senza titolo';
  if (o === 'pe' && k === 'nome') $(`[data-a="selP"][data-id="${id}"]`).textContent = nomeP(ogg);
  if (o === 'sc' && k === 'titolo') (vista === 'Scene' ? $(`[data-a="selS"][data-id="${id}"]`) : {}).textContent = `${P.scene.indexOf(ogg) + 1}. ${nomeS(ogg)}`;
  if (o === 'sc') aggiornaRiassunto(ogg);
  if (k === 'presenti') { $('#pov').innerHTML = puntoDiVista(ogg); aggiornaDialogo(ogg); }
  if (o === 'di' && k === 'titolo') $(`[data-a="selD"][data-id="${id}"]`).textContent = nomeD(ogg);
  if (o === 'di' || o === 'dr') aggiornaDiscorso();
  if (o === 'fi' && k === 'titolo') $('#filiLista').innerHTML = listaFili();
  if (o === 'p' && vista === 'Trama') aggiornaFiocco();
  if ((o === 'lu' || o === 'og') && k === 'nome') $(`[data-a="${o === 'lu' ? 'selL' : 'selO'}"][data-id="${id}"]`).textContent = nomeDi(ogg);
  tocca();
});
document.addEventListener('mousedown', e => { if (e.target.closest('[data-f]')) e.preventDefault(); }); // la selezione resta
document.addEventListener('click', e => {
  const f = e.target.closest('[data-f]');
  if (f) return formatta(f.closest('.card').querySelector('textarea[data-k=testo]'), f.dataset.f);
});
document.addEventListener('keydown', e => {
  if (e.target.matches?.('textarea[data-k=testo]') && (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey) {
    const f = {b: 'g', i: 'c', u: 's'}[e.key.toLowerCase()];
    if (f) { e.preventDefault(); formatta(e.target, f); }
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'nuovoPg') { e.preventDefault(); pgVeloce(); } });

document.addEventListener('click', e => {
  if (!e.target.closest('#annullaBtn') || !annullaDati || annullaDati.pid !== P?.id) return;
  const snap = annullaDati.snap;
  for (const k of Object.keys(P)) delete P[k];
  Object.assign(P, snap);
  tocca(); disegna();
});
// collocazione insolita: si chiede conferma, ma non si blocca mai (l'annullamento ripristina il valore precedente)
async function confermaCollocazione(l, campo, prima) {
  const dopo = fuoriPostoDi(l), valore = l[campo];
  l[campo] = prima; const vecchie = new Set(fuoriPostoDi(l).map(chiaveFuori)); l[campo] = valore;
  const nuove = dopo.filter(a => !vecchie.has(chiaveFuori(a)));
  if (nuove.length && !await chiedi(`${messaggioFuori(nuove[0])}${nuove.length > 1 ? `\nAltre collocazioni insolite: ${nuove.length - 1}.` : ''}\nVuoi mantenerla?`)) {
    l[campo] = prima; if (campo === 'tipo') tipoLibero = null;
  }
  tocca(); disegna();
}
document.addEventListener('change', async e => {
  const el = e.target;
  if (el.id === 'carattere') {
    carattere = el.value; usaCarattere(carattere); misura();
    try { localStorage.setItem('arcana-carattere', carattere); } catch {}
    return;
  }
  if (el.dataset.nm) { cambiaImpostazioneNomi(el); return; }
  if (el.id === 'nmTipoGen') { nomiTipoGen = el.value; return; }
  if (el.dataset.av) { P.avanzate[el.dataset.av] = el.checked; tocca(); disegna(); $(`[data-av="${el.dataset.av}"]`).focus({preventScroll: true}); return; }
  if (el.id === 'forma') { impostaForma(el.value); tocca(); disegna(); return; }
  if (el.id === 'alRel' || el.id === 'filtroR') { if (el.id === 'alRel') alRel = el.value; else filtroR = el.value; const aperto = $('#main details')?.open; disegna(); if (aperto) $('#main details').open = true; return; }
  if (el.dataset.o === 'rl' && el.tagName === 'SELECT') return scegliRelazione(el);
  // solo scelte e spunte: ridisegnare all'uscita da un campo di testo farebbe perdere il clic successivo
  if (el.dataset.o === 'lu' && el.dataset.k === 'dentro') { await confermaCollocazione(trova('lu', el.dataset.id), 'dentro', el.dataset.prev); return; }
  if (el.dataset.tipoluogo) {
    const l = trova('lu', el.dataset.tipoluogo);
    if (el.value === '__altro') { tipoLibero = l.id; disegna(); $('#main [data-k="tipo"]')?.focus(); return; }
    tipoLibero = null; l.tipo = el.value; tocca();
    await confermaCollocazione(l, 'tipo', el.dataset.prev); return;
  }
  if (el.id === 'evDopo') {
    const e = trova('ev', el.dataset.id), v = P.eventi.filter(x => x !== e);
    v.splice(v.findIndex(x => x.id === el.value) + 1, 0, e); P.eventi = v;
    tocca(); disegna(); $('#evDopo')?.focus({preventScroll: true}); return;
  }
  if (el.id === 'progetti') { await salva(); apri(elenco.find(p => p.id === el.value)); return; }
  if (el.id === 'schema') {
    const usate = P.scene.some(s => s.tappa);
    const modificate = JSON.stringify(P.tappe) !== JSON.stringify(tappeDi(P.schema));
    if ((usate || modificate) && !await chiedi('Sostituire le tappe attuali?' + (usate ? ' Le scene resteranno, senza tappa.' : ''))) { el.value = P.schema; return; }
    P.schema = el.value; P.tappe = tappeDi(el.value); P.scene.forEach(s => s.tappa = '');
    tocca(); disegna(); return;
  }
  if (el.id === 'filePers') { const f = el.files[0]; el.value = ''; if (f) await leggiPersonaggi(f); return; }
  if (el.id === 'file') {
    const f = el.files[0]; el.value = '';
    if (!f) return;
    try {
      const n = normalizza(JSON.parse(await f.text()));
      const v = elenco.find(x => x.id === n.id);
      const data = d => d ? new Date(d).toLocaleString('it-IT') : 'data ignota';
      if (v && !await chiedi(`Il progetto è già presente.\nNel browser: ${data(v.modificato)}\nNel file: ${data(n.modificato)}\nSostituire la copia del browser con quella del file?`)) return;
      n.esportato = n.modificato;
      await aggiungiAllElenco(n);
    } catch (err) { await chiedi('Impossibile aprire il file: ' + err.message, {annulla: false}); }
    return;
  }
  if (el.dataset.k === 'pov') { const s = trova('sc', el.dataset.id); $('#pov').innerHTML = puntoDiVista(s); aggiornaDialogo(s); return; }
  if (el.tagName === 'SELECT' && ['tipo', 'tappa', 'capitolo'].includes(el.dataset.k)) disegna();
  if (el.dataset.o === 'fi' && el.tagName === 'SELECT') { disegna(); $(`#main [data-o="fi"][data-k="${el.dataset.k}"]`).focus({preventScroll: true}); }
  if (el.dataset.o === 'di' && el.dataset.k === 'tipo') $('#main [data-k="tipo"]').focus({preventScroll: true});
});
addEventListener('pagehide', alChiudere);
document.addEventListener('visibilitychange', () => { if (document.hidden) alChiudere(); });

function tema(scuro) {
  if (scuro) document.documentElement.dataset.tema = 'scuro'; else delete document.documentElement.dataset.tema;
  $('#tema').textContent = scuro ? 'Tema chiaro' : 'Tema scuro';
  $('meta[name=theme-color]').content = scuro ? '#1b1c1e' : '#efece6';
  try { localStorage.setItem('arcana-tema', scuro ? 'scuro' : 'chiaro'); } catch {}
}
$('#tema').addEventListener('click', () => tema(!document.documentElement.dataset.tema));
tema(!!document.documentElement.dataset.tema);

(async () => {
  await apriDb();
  // i progetti salvati da versioni precedenti vengono completati con i campi nuovi
  elenco = (await tutti()).map(d => { try { return normalizza(d); } catch (e) { console.warn('Progetto non leggibile', d.id, e); return d; } });
  await recupera();
  if (!elenco.length) { const n = nuovoProgetto('Nuovo progetto', 'romanzo', 'viaggio'); await scrivi(n); elenco = [n]; }
  let u = null; try { u = localStorage.getItem('arcana-ultimo'); } catch {}
  apri(elenco.find(p => p.id === u) || elenco[0]);
  navigator.storage?.persist?.();
  await giroCopie();
  setInterval(giroCopie, OGNI);
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(console.warn);
})();

$('#autoFile').addEventListener('click', premiFile);

/* ---------- Cerca e sostituisci ---------- */
let esclusi = new Set(), trovati = [];
// tutti i campi di testo in cui cercare: oggetto, chiave, dove si trova, come raggiungerlo
function campiTesto(tutto) {
  const out = [], campi = (ogg, chiavi, dove, vai) => chiavi.forEach(k => ogg[k] && out.push({ogg, k, dove, vai}));
  P.scene.forEach((s, i) => {
    const dove = `Scena ${i + 1}`, vai = ['Scene', 'selS', s.id];
    campi(s, ['testo'], dove, vai);
    if (!tutto) return;
    campi(s, ['titolo', 'sintesi', 'note', 'luogo', 'linea', 'quando', 'povAltro'], dove, vai);
    s.commenti.forEach(c => campi(c, ['testo'], dove + ', commento', vai));
  });
  if (!tutto) return out;
  campi(P, ['titolo', 'genere', 'premessa', 'tema', 'note'], 'Progetto', ['Progetto']);
  campi(P, ['fioccoParagrafo', 'fioccoPagina', 'fioccoSinossi'], 'Fiocco di neve', ['Trama']);
  P.capitoli.forEach(c => campi(c, ['titolo'], 'Capitolo', ['Progetto']));
  P.tappe.forEach(t => campi(t, ['nome'], 'Trama', ['Trama']));
  P.personaggi.forEach(p => campi(p, ['nome', 'descrizione', 'ruolo', 'desiderio', 'bisogno', 'difetto', 'arco', 'voce', 'relazioni', 'note'], `Personaggio: ${nomeP(p)}`, ['Personaggi', 'selP', p.id]));
  P.luoghi.forEach(l => campi(l, ['nome', 'tipo', 'descrizione', 'note'], `Luogo: ${nomeDi(l)}`, ['Luoghi', 'selL', l.id]));
  P.oggetti.forEach(o => campi(o, ['nome', 'descrizione', 'importanza', 'note'], `Oggetto: ${nomeDi(o)}`, ['Oggetti', 'selO', o.id]));
  P.relazioni.forEach((r, i) => campi(r, r.altro ? ['rel', 'note', 'quando'] : ['note', 'quando'], `Relazione ${i + 1}`, ['Relazioni']));
  P.eventi.forEach(e => campi(e, ['titolo', 'quando', 'nota'], `Fatto: ${e.titolo || 'senza titolo'}`, ['Cronologia', 'selC', e.id]));
  P.voci.forEach(x => campi(x, ['nome', 'categoria', 'descrizione'], `Mondo: ${nomeDi(x)}`, ['Mondo', 'selM', x.id]));
  P.fili.forEach(f => campi(f, ['titolo', 'descrizione'], `${TIPI_FILO[f.tipo][0]}: ${nomeF(f)}`, ['Ganci e semine', 'selF', f.id]));
  P.discorsi.forEach(d => {
    const dove = `Discorso: ${nomeD(d)}`, vai = ['Discorsi', 'selD', d.id];
    campi(d, ['titolo', 'aChi', 'stesura'], dove, vai);
    campi(d.risposte, CHIAVI_RISPOSTE, dove + ', risposta', vai);
  });
  return out;
}
function modello() {
  const q = $('#cq').value;
  if (!q) return null;
  // apostrofo dritto e tipografico si equivalgono
  let re = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/['’]/g, "['’]");
  if ($('#cparole').checked) re = `(?<![\\p{L}\\p{N}_])${re}(?![\\p{L}\\p{N}_])`;
  return new RegExp(re, $('#cmaiusc').checked ? 'gu' : 'giu');
}
// senza distinzione di maiuscole, la sostituzione riprende l'iniziale maiuscola o il tutto maiuscolo
function adatta(trovato, nuovo) {
  if ($('#cmaiusc').checked || !nuovo) return nuovo;
  if (trovato.length > 1 && trovato === trovato.toUpperCase() && trovato !== trovato.toLowerCase()) return nuovo.toUpperCase();
  return /^\p{Lu}/u.test(trovato) ? nuovo[0].toUpperCase() + nuovo.slice(1) : nuovo;
}
function cercaNelProgetto() {
  const re = modello();
  trovati = !re ? [] : campiTesto($('#ctutto').checked).flatMap((c, n) => [...c.ogg[c.k].matchAll(re)].map(m => ({...c, chiave: `${n}:${m.index}`, da: m.index, a: m.index + m[0].length})));
  const scelti = trovati.filter(t => !esclusi.has(t.chiave)).length;
  $('#cesito').textContent = !re ? '' : `${trovati.length} occorrenze${scelti < trovati.length ? `, ${scelti} da sostituire` : ''}`;
  $('#csost').disabled = !scelti;
  $('#crisultati').innerHTML = trovati.slice(0, 300).map((t, i) => {
    const v = t.ogg[t.k], prima = v.slice(Math.max(0, t.da - 30), t.da), dopo = v.slice(t.a, t.a + 30);
    return `<div class="trovato"><input type="checkbox" data-t="${i}" aria-label="Sostituisci questa" ${esclusi.has(t.chiave) ? '' : 'checked'}><button type="button" data-vai="${i}"><span class="mut">${esc(t.dove)}</span><br>…${esc(prima)}<mark>${esc(v.slice(t.da, t.a))}</mark>${esc(dopo)}…</button></div>`;
  }).join('') + (trovati.length > 300 ? '<p class="mut">Sono elencate le prime 300; la sostituzione vale anche per le altre.</p>' : '');
}
async function sostituisciTutto() {
  const re = modello(), nuovo = $('#cr').value, scelti = trovati.filter(t => !esclusi.has(t.chiave));
  if (!re || !scelti.length) return;
  await salva(); await copia(P);
  const perCampo = new Map();
  for (const t of scelti) {
    if (!perCampo.has(t.ogg)) perCampo.set(t.ogg, new Map());
    const m = perCampo.get(t.ogg);
    if (!m.has(t.k)) m.set(t.k, []);
    m.get(t.k).push(t);
  }
  for (const [ogg, campi] of perCampo) for (const [k, voci] of campi) {
    let v = ogg[k];
    for (const t of [...voci].reverse()) v = v.slice(0, t.da) + adatta(v.slice(t.da, t.a), nuovo) + v.slice(t.a);
    ogg[k] = v;
    // i commenti restano agganciati al testo sostituito (solo se in quella scena si sostituisce ovunque)
    if (k === 'testo' && ogg.commenti && voci.length === trovati.filter(t => t.ogg === ogg && t.k === k).length)
      for (const c of ogg.commenti) for (const x of ['cit', 'mostra', 'prima', 'dopo']) c[x] = c[x].replace(re, m => adatta(m, nuovo));
  }
  esclusi.clear(); tocca(); disegna(); cercaNelProgetto();
  $('#cesito').textContent = `Sostituite ${scelti.length}. La versione precedente è in Progetto → Copie automatiche.`;
}
function vaiA(t) {
  $('#cerca').close();
  const [v, sel, id] = t.vai;
  vista = v; if (sel) AZIONI[sel](id);
  const av = SCHEDE_AV.find(([, t]) => t === v)?.[0];
  if (av) P.avanzate[av] = true;
  if (t.k.startsWith('fiocco')) fioccoAperto = true;
  disegna();
  const campo = $(`#main [data-id="${id}"][data-k="${t.k}"]`) || (['Progetto', 'Trama'].includes(v) && !id ? $(`#main [data-o="p"][data-k="${t.k}"]`) : null);
  if (!campo || !campo.setSelectionRange) return;
  const chiusa = campo.closest('#schedaSc:not([open])'); // il campo trovato è nella scheda chiusa: la si apre, senza cambiare la preferenza salvata
  if (chiusa) chiusa.open = schedaAperta = true;
  campo.focus(); campo.setSelectionRange(t.da, t.a);
  campo.scrollIntoView({block: 'center'});
}
function apriCerca() {
  if (document.querySelector('dialog[open]')) return;
  esclusi.clear(); $('#cerca').showModal(); $('#cq').select(); cercaNelProgetto();
}
$('#apriCerca').addEventListener('click', apriCerca);
$('#chiudiCerca').addEventListener('click', () => $('#cerca').close());
$('#csost').addEventListener('click', sostituisciTutto);
$('#cerca').addEventListener('input', e => {
  if (e.target.dataset.t !== undefined) {
    const chiave = trovati[e.target.dataset.t].chiave;
    if (e.target.checked) esclusi.delete(chiave); else esclusi.add(chiave);
    const scelti = trovati.length - esclusi.size;
    $('#cesito').textContent = `${trovati.length} occorrenze, ${scelti} da sostituire`;
    $('#csost').disabled = !scelti;
  } else if (e.target.id !== 'cr') { esclusi.clear(); cercaNelProgetto(); }
});
$('#cerca').addEventListener('click', e => { const b = e.target.closest('[data-vai]'); if (b) vaiA(trovati[b.dataset.vai]); });

$('#spChiudi').addEventListener('click', () => $('#spunti').close());
$('#spNuovo').addEventListener('click', nuovoSpunto);
$('#spMescola').addEventListener('click', () => aggiungiSpunto({seme: `${aCaso(MESCOLA.chi)}, ${aCaso(MESCOLA.dove)}. ${aCaso(MESCOLA.evento)}.`}));
$('#spPrec').addEventListener('click', () => { spuntoPos--; mostraSpunto(); });
$('#spGenere').addEventListener('change', nuovoSpunto);
$('#spUsa').addEventListener('click', usaSpunto);

/* ---------- Modalità concentrazione ---------- */
let inSchermoIntero = false; // lo schermo intero è stato davvero ottenuto da questa modalità
function concentra(si) {
  if (si === document.body.classList.contains('concentrato')) return;
  document.body.classList.toggle('concentrato', si);
  if (si) {
    document.documentElement.requestFullscreen?.().then(() => { inSchermoIntero = document.body.classList.contains('concentrato'); if (!inSchermoIntero) document.exitFullscreen().catch(() => {}); }).catch(() => {}); // non concesso nelle anteprime: resta a finestra
    $('textarea[data-k=testo]')?.focus({preventScroll: true});
    scrollTo(0, 0);
  } else { inSchermoIntero = false; if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }
}
const alternaConcentrazione = () => concentra(!document.body.classList.contains('concentrato'));
document.addEventListener('click', e => { if (e.target.closest('[data-conc]')) alternaConcentrazione(); });
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && inSchermoIntero) concentra(false); });
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.code === 'KeyF') { e.preventDefault(); apriCerca(); }
  if (e.ctrlKey && e.altKey && e.code === 'KeyF' && vista === 'Scene' && trova('sc', selS)) { e.preventDefault(); alternaConcentrazione(); }
});
// Esc chiude prima il pannello dei sinonimi, poi la concentrazione
addEventListener('keydown', e => {
  if (e.key === 'Escape' && !document.querySelector('dialog[open]') && ($('#sinonimi')?.hidden ?? true)) concentra(false);
}, true);

/* ---------- Menu in alto ---------- */
function mostraMenu(si) {
  const m = $('#menu'), b = $('#apriMenu');
  m.hidden = !si; b.setAttribute('aria-expanded', si);
  if (!si) return;
  // resta dentro la barra anche nelle finestre strette
  m.style.left = '0px';
  m.style.left = Math.min(0, $('header').getBoundingClientRect().right - 8 - m.getBoundingClientRect().right) + 'px';
}
$('#apriMenu').addEventListener('click', () => mostraMenu($('#menu').hidden));
document.addEventListener('click', e => { if (!$('#menu').hidden && (!e.target.closest('.menu') || e.target.closest('#menu button'))) mostraMenu(false); });
document.addEventListener('focusin', e => { if (!$('#menu').hidden && !e.target.closest('.menu')) mostraMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#menu').hidden) { mostraMenu(false); $('#apriMenu').focus(); } });
addEventListener('resize', () => mostraMenu(false));

/* ---------- Istruzioni ---------- */
$('#apriGuida').addEventListener('click', () => { $('#guida').showModal(); $('#guida').scrollTop = 0; });
$('#chiudiGuida').addEventListener('click', () => $('#guida').close());

/* ---------- Suggerimenti (tooltip) nello stile dell'app ---------- */
const SUGG_VISTE = {
  Progetto: 'Titolo, forma, genere, lunghezza prevista, capitoli, copie di sicurezza e opzioni del progetto',
  Trama: 'Schema narrativo e tappe: la struttura della storia',
  Scene: 'Le scene: sintesi, personaggi presenti, punto di vista e testo da scrivere',
  Personaggi: 'Le schede dei personaggi',
  Luoghi: 'I luoghi della storia, annidabili (dalla stanza al continente)',
  Oggetti: 'Gli oggetti importanti della storia',
  Relazioni: 'Relazioni fra personaggi, luoghi e oggetti, con scena e note',
  Cronologia: 'La fabula: i fatti nell’ordine in cui accadono, a confronto con l’ordine delle scene (intreccio)',
  Mondo: 'Voci libere sul mondo della storia: magia, fazioni, culture, storia… e consultazione di Orbis Fictus',
  'Ganci e semine': 'Ciò che si apre in una scena e si chiude in un’altra: domande in sospeso e dettagli da riprendere',
  Discorsi: 'Domande e posizione consigliata per scrivere il discorso di un personaggio',
  Lettura: 'Il testo continuo come verrà letto: indice, commenti, riordino delle scene',
  Controlli: 'Segnalazioni su parti mancanti o incongruenti'
};
const SUGG_TOGLI = {ta: 'Elimina questa tappa', sc: 'Elimina questa scena, testo compreso', pe: 'Elimina questo personaggio', lu: 'Elimina questo luogo', og: 'Elimina questo oggetto', rl: 'Elimina questa relazione', ca: 'Elimina questo capitolo', ev: 'Elimina questo fatto; le scene restano', vc: 'Elimina questa voce', fi: 'Elimina questo gancio o questa semina; le scene restano', di: 'Elimina questo discorso; il testo già aggiunto a una scena resta'};
const SUGG_AZ = {
  aggiungiCapitolo: 'Aggiunge un capitolo in fondo all’elenco', aggiungiTappa: 'Aggiunge una tappa allo schema', scenaInTappa: 'Crea una scena collegata a questa tappa',
  importaTesto: 'Incolla o apre un testo .md o .txt e lo divide in scene',
  aggiungiS: 'Crea una nuova scena e ne apre la scheda', aggiungiP: 'Crea un nuovo personaggio', aggiungiL: 'Crea un nuovo luogo', aggiungiO: 'Crea un nuovo oggetto', aggiungiR: 'Crea una nuova relazione',
  aggiungiDentro: 'Crea un luogo contenuto in questo',
  importaPers: 'Aggiunge personaggi presi da un altro progetto di Arcana Narrativa (file JSON), anche quello esportato da Officina dei Nomi',
  nomiProponi: 'Propone otto nomi secondo le impostazioni; un clic su un nome lo scrive nella scheda', nomiScegli: 'Scrive questo nome nella scheda, al posto di quello attuale',
  nomiGeneraP: 'Crea un personaggio con nome e tutti i campi generati a caso: poi modificali a piacere', nomiGeneraL: 'Crea un luogo del tipo scelto, con un nome generato', nomiCompleta: 'Compila solo i campi ancora vuoti; quelli scritti da te non cambiano', nomiRigenera: 'Rigenera questo campo (difetto, bisogno e arco insieme) e sostituisce il testo attuale', pgVeloce: 'Crea un personaggio con questo nome e lo segna come presente nella scena',
  relInScena: 'Crea una relazione stabilita in questa scena', relDi: 'Crea una relazione che parte da questo elemento', apriRel: 'Apre questa relazione nella scheda Relazioni',
  aggiungiEv: 'Aggiunge un fatto in fondo alla fabula', fattoInScena: 'Crea un fatto raccontato in questa scena e apre la Cronologia', fattiDaScene: 'Crea un fatto per ogni scena che non ne ha, con titolo, sintesi e momento della scena; le scene non cambiano', ordinaFatti: 'Mette in ordine i fatti con una data; quelli senza data restano dopo il fatto che li precede', cronoVista: 'Cambia il modo di vedere la cronologia', aggiungiVc: 'Crea una nuova voce del mondo', selC: 'Mostra questa voce della cronologia', selM: 'Apre questa voce',
  apriP: 'Apre la scheda di questo personaggio',
  spunti: 'Idee da cui far partire una storia: seme, gancio, incipit e semina', fioccoPorta: 'Aggiunge in fondo a questa casella il testo del passo indicato, senza cancellare ciò che c’è già',
  aggiungiF: 'Annota un nuovo gancio o una nuova semina', selF: 'Apre questa voce', apriF: 'Apre questa voce nella scheda Ganci e semine', filoInScena: 'Annota un gancio o una semina che si apre in questa scena',
  aggiungiD: 'Crea un nuovo discorso', selD: 'Apre questo discorso', apriD: 'Apre questo discorso nella scheda Discorsi', discInScena: 'Crea un discorso collegato a questa scena e apre la scheda Discorsi',
  discPorta: 'Aggiunge in fondo alla stesura le risposte non vuote, nell’ordine dei passi, senza cancellare ciò che c’è già. Nel discorso libero porta le risposte alle domande comuni', discCopia: 'Copia la stesura negli appunti',
  discInFondo: 'Accoda la stesura al testo della scena scelta, dopo una riga vuota. Virgolette e trattini di dialogo non vengono aggiunti. La stesura resta qui',
  selS: 'Apre questa scena', selP: 'Apre questo personaggio', selL: 'Apre questo luogo', selO: 'Apre questo oggetto',
  ripristina: 'Ripristina il progetto allo stato di questa copia di sicurezza', eliminaProgetto: 'Elimina questo progetto da questo browser'
};
const SUGG_ALTRI = [
  ['[data-cm=salva]', 'Salva il commento'], ['[data-cm=annulla]', 'Chiude senza salvare'], ['[data-cm=modifica]', 'Modifica il testo del commento'], ['[data-cm=elimina]', 'Elimina il commento'],
  ['[data-cerca]', 'Cerca nel dizionario'], ['[data-chiudi]', 'Chiude il pannello dei sinonimi'], ['[data-vai]', 'Va a questo punto del progetto'],
  ['[data-sin]', 'Sinonimi e contrari della parola selezionata (Ctrl+Alt+S)'], ['[data-conc]', 'Esce dalla modalità concentrazione (Esc)'],
  ['#spChiudi', 'Chiude gli spunti senza usarli (Esc)'], ['#spNuovo', 'Propone un altro spunto del genere scelto'], ['#spMescola', 'Combina a caso un personaggio, un luogo e un evento'], ['#spPrec', 'Torna allo spunto precedente'],
  ['#spUsa', 'Aggiunge seme e gancio alla Premessa, e l’incipit alla prima scena (o a una nuova scena iniziale, se la prima ha già un testo). La semina va nelle note di quella scena. Non cancella nulla'],
  ['#chiudiGuida', 'Chiude le istruzioni (Esc)'], ['#chiudiCerca', 'Chiude la ricerca (Esc)'], ['#csost', 'Sostituisce le occorrenze con la casella spuntata']
];
const suggerimento = el => {
  if (el.dataset.tip) return el.dataset.tip;
  if (el.tagName !== 'BUTTON') return '';
  const d = el.dataset;
  if (d.a === 'vista') return SUGG_VISTE[d.id] || '';
  if (d.a === 'togli') return SUGG_TOGLI[d.o] || '';
  if (d.a) return SUGG_AZ[d.a] || '';
  return SUGG_ALTRI.find(([sel]) => el.matches(sel))?.[1] || '';
};
(() => {
  const t = document.createElement('div');
  // popover: sta sopra anche alle finestre di dialogo modali
  const pop = 'showPopover' in t;
  t.id = 'tip'; t.setAttribute('role', 'tooltip');
  if (pop) t.popover = 'manual'; else t.hidden = true;
  document.body.append(t);
  let su = null, timer = 0;
  const nascondi = () => { clearTimeout(timer); if (pop) { if (t.matches(':popover-open')) t.hidePopover(); } else t.hidden = true; su = null; };
  const mostra = el => {
    su = el; t.textContent = suggerimento(el);
    if (pop) { if (!t.matches(':popover-open')) t.showPopover(); } else t.hidden = false;
    const r = el.getBoundingClientRect(), w = t.offsetWidth, h = t.offsetHeight;
    let x = Math.min(Math.max(8, r.left), innerWidth - w - 8);
    let y = r.bottom + 8;
    if (y + h > innerHeight - 8) y = Math.max(8, r.top - h - 8);
    t.style.left = x + 'px'; t.style.top = y + 'px';
  };
  const cerca = e => { const el = e.target.closest?.('[data-tip],button'); return el && suggerimento(el) ? el : null; };
  const prepara = el => { if (!el.hasAttribute('aria-description')) el.setAttribute('aria-description', suggerimento(el)); };
  document.addEventListener('mouseover', e => { const el = cerca(e); if (!el || el === su) return; prepara(el); clearTimeout(timer); timer = setTimeout(() => mostra(el), 350); });
  document.addEventListener('mouseout', e => { const el = cerca(e); if (el && !el.contains(e.relatedTarget)) nascondi(); });
  document.addEventListener('focusin', e => { const el = cerca(e); if (el && el.matches(':focus-visible')) { prepara(el); mostra(el); } });
  document.addEventListener('focusout', nascondi);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && su) nascondi(); }, true);
  // su schermi tattili non c'è il passaggio del mouse: il tocco sulla «i» mostra la spiegazione
  document.addEventListener('click', e => { const el = e.target.closest?.('.info'); if (el) { prepara(el); su === el ? nascondi() : mostra(el); } else nascondi(); });
  addEventListener('scroll', nascondi, true);
})();

/* ---------- Stampa e PDF: si stampa sempre la Lettura ---------- */
let vistaPrimaStampa = null;
addEventListener('beforeprint', () => { if (P && vista !== 'Lettura') { vistaPrimaStampa = vista; vista = 'Lettura'; disegna(); } });
addEventListener('afterprint', () => { if (vistaPrimaStampa) { vista = vistaPrimaStampa; vistaPrimaStampa = null; disegna(); } });

/* ---------- Correzione ortografica del browser ---------- */
let ortografia = true;
try { ortografia = localStorage.getItem('arcana-ortografia') !== '0'; } catch {}
function applicaOrtografia() {
  document.querySelectorAll('#main textarea, #main input:not([type]), #main input[type=text]').forEach(el => { el.lang = 'it'; el.spellcheck = ortografia; });
  document.querySelectorAll('[data-ort]').forEach(b => { b.setAttribute('aria-pressed', ortografia); b.textContent = 'Ortografia: ' + (ortografia ? 'sì' : 'no'); });
}
document.addEventListener('click', e => {
  if (!e.target.closest('[data-ort]')) return;
  ortografia = !ortografia;
  try { localStorage.setItem('arcana-ortografia', ortografia ? '1' : '0'); } catch {}
  applicaOrtografia();
});

/* ---------- Importa testo esistente ---------- */
const SEPARATORE = /^\s*(?:([*\-_])\s*){3,}$/;
// divide un testo in scene (ed eventualmente capitoli); funzione pura, provata dai test
function dividiTesto(t, modo, unisci = false) {
  t = t.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const blocchi = [], capitoli = [];
  let cur = {titolo: '', righe: []}, cap = '';
  const chiudi = () => { if (cur.titolo || cur.righe.some(r => r.trim())) blocchi.push({...cur, cap}); };
  const livello = {h1: 1, h2: 2, h3: 3}[modo];
  for (const r of t.split('\n')) {
    const h = r.match(/^(#{1,6})[ \t]+(.*?)[ \t]*#*[ \t]*$/);
    if (modo === 'capitoli' && h && h[1].length === 1) { chiudi(); cap = h[2]; capitoli.push(cap); cur = {titolo: '', righe: []}; continue; }
    if (livello && h && h[1].length === livello) { chiudi(); cur = {titolo: h[2], righe: []}; continue; }
    if ((modo === 'stacchi' || modo === 'capitoli') && SEPARATORE.test(r)) { chiudi(); cur = {titolo: '', righe: []}; continue; }
    cur.righe.push(r);
  }
  chiudi();
  const testo = righe => {
    let par = [], out = [];
    for (const r of righe) { if (r.trim()) par.push(r.trim()); else if (par.length) { out.push(par); par = []; } }
    if (par.length) out.push(par);
    return out.map(p => unisci ? p.join(' ') : p.join('\n')).join(unisci ? '\n\n' : '\n\n').trim();
  };
  return {scene: blocchi.map(b => ({titolo: b.titolo, testo: testo(b.righe), cap: b.cap})), capitoli: [...new Set(capitoli)]};
}
async function leggiTestoFile(f) {
  const b = await f.arrayBuffer();
  let t = new TextDecoder('utf-8').decode(b);
  if (t.includes('\uFFFD')) t = new TextDecoder('windows-1252').decode(b);
  return t;
}
function anteprimaImporta() {
  const r = dividiTesto($('#itTesto').value, $('#itModo').value, $('#itUnisci').checked);
  const parole = r.scene.reduce((n, x) => n + (x.testo.match(/[\p{L}\p{N}]+/gu) || []).length, 0);
  $('#itAnteprima').textContent = !r.scene.length ? 'Nessun testo da importare.' : `Verranno aggiunte ${r.scene.length} ${r.scene.length === 1 ? 'scena' : 'scene'}${r.capitoli.length ? ` e ${r.capitoli.length} ${r.capitoli.length === 1 ? 'capitolo' : 'capitoli'}` : ''} (${parole.toLocaleString('it-IT')} parole).`;
  $('#itOk').disabled = !r.scene.length;
}
/* ---------- Importa personaggi da un altro progetto (o dal generatore) ---------- */
let daImportare = [];
const nomeChiave = n => String(n || '').trim().toLocaleLowerCase('it');
AZIONI.importaPers = () => $('#filePers').click();
function aggiornaImportaPers() {
  const scelti = [...document.querySelectorAll('#ipLista input:checked')].length;
  $('#ipOk').disabled = !scelti;
  $('#ipEsito').textContent = `${scelti} di ${daImportare.length} selezionati`;
}
async function leggiPersonaggi(f) {
  try {
    const n = normalizza(JSON.parse(await f.text()));
    if (!n.personaggi.length) throw new Error('Il file non contiene personaggi.');
    const presenti = new Set(P.personaggi.map(x => nomeChiave(x.nome)));
    daImportare = n.personaggi;
    $('#ipDa').textContent = `Dal progetto «${n.titolo || 'senza titolo'}»: ${n.personaggi.length} ${n.personaggi.length === 1 ? 'personaggio' : 'personaggi'}. I personaggi con lo stesso nome di uno già presente non sono selezionati. Si aggiungono come nuove schede; luoghi, scene e relazioni del file non vengono importati.`;
    $('#ipLista').innerHTML = n.personaggi.map((p, i) => {
      const doppio = p.nome.trim() && presenti.has(nomeChiave(p.nome));
      return `<label class="opzione"><input type="checkbox" data-ip="${i}" ${doppio ? '' : 'checked'}> <b>${esc(nomeP(p))}</b>${p.ruolo ? ` · ${esc(p.ruolo)}` : ''}${doppio ? ' <span class="mut">(già presente)</span>' : ''}</label>`;
    }).join('');
    aggiornaImportaPers(); $('#importaPers').showModal();
  } catch (err) { await chiedi('Impossibile importare i personaggi: ' + err.message, {annulla: false}); }
}
document.addEventListener('click', async e => {
  const d = $('#importaPers');
  if (e.target.closest('#ipChiudi')) d.close();
  if (e.target.closest('#ipTutti') || e.target.closest('#ipNessuno')) {
    const tutti = !!e.target.closest('#ipTutti'); document.querySelectorAll('#ipLista input').forEach(c => c.checked = tutti); aggiornaImportaPers();
  }
  if (e.target.closest('#ipOk')) {
    const scelti = [...document.querySelectorAll('#ipLista input:checked')].map(c => daImportare[+c.dataset.ip]);
    if (!scelti.length) return;
    d.close();
    await salva(); await copia(P);
    const snap = structuredClone(P);
    const nuovi = scelti.map(p => ({...structuredClone(p), id: uid()})); // nuovo id: i collegamenti del progetto d'origine non esistono qui
    P.personaggi.push(...nuovi); selP = nuovi[0].id; vista = 'Personaggi';
    tocca(); disegna();
    mostraAnnulla(`${nuovi.length} ${nuovi.length === 1 ? 'personaggio importato' : 'personaggi importati'}`, snap);
  }
});
document.addEventListener('input', e => { if (e.target.matches('#ipLista input')) aggiornaImportaPers(); });

AZIONI.importaTesto = () => {
  $('#itTesto').value = ''; $('#itNome').textContent = ''; $('#itUnisci').checked = false;
  const cap = $('#itModo option[value=capitoli]'); cap.hidden = cap.disabled = P.tipo !== 'romanzo';
  if (P.tipo !== 'romanzo' && $('#itModo').value === 'capitoli') $('#itModo').value = 'stacchi';
  anteprimaImporta(); $('#importaTesto').showModal();
};
document.addEventListener('click', async e => {
  const d = $('#importaTesto');
  if (e.target.closest('#itFile')) $('#itInput').click();
  if (e.target.closest('#itChiudi')) d.close();
  if (e.target.closest('#itOk')) {
    const r = dividiTesto($('#itTesto').value, $('#itModo').value, $('#itUnisci').checked);
    if (!r.scene.length) return;
    d.close();
    await salva(); await copia(P);
    const ids = new Map(r.capitoli.map(c => [c, uid()]));
    if (P.tipo === 'romanzo') r.capitoli.forEach(c => P.capitoli.push({id: ids.get(c), titolo: c}));
    const nuove = r.scene.map(x => ({id: uid(), titolo: x.titolo, sintesi: '', pov: '', luogo: '', linea: '', stato: 'Bozza', capitolo: P.tipo === 'romanzo' && x.cap ? ids.get(x.cap) : '', tappa: '', testo: x.testo, note: '', quando: '', presenti: [], commenti: []}));
    P.scene.push(...nuove); selS = nuove[0].id; vista = 'Scene';
    tocca(); disegna();
  }
});
document.addEventListener('input', e => { if (['itTesto', 'itUnisci'].includes(e.target.id)) anteprimaImporta(); });
document.addEventListener('change', async e => {
  if (e.target.id === 'itModo') anteprimaImporta();
  if (e.target.id === 'itInput') {
    const f = e.target.files[0]; e.target.value = '';
    if (!f) return;
    if (f.size > 8e6) { $('#itNome').textContent = 'File troppo grande.'; return; }
    $('#itTesto').value = await leggiTestoFile(f); $('#itNome').textContent = f.name;
    const t = $('#itTesto').value;
    if (/^#\s/m.test(t) && !SEPARATORE.test(t) && $('#itModo').value === 'stacchi') $('#itModo').value = P.tipo === 'romanzo' ? 'capitoli' : 'h1';
    anteprimaImporta();
  }
});
