// Lettore di Orbis Fictus 0.17.0 - GPL-3.0-or-later. File generato da build.py --lettore nel repository
// orbis-fictus: non modificarlo a mano.
const OrbisLettore = (() => {
'use strict';
// Tutti i testi dell'interfaccia. Le letture delle relazioni stanno in relazioni.js, perché fanno parte del formato.

const plurale = (n, uno, molti) => `${n.toLocaleString('it')} ${n === 1 ? uno : molti}`;
// «10 Gelo 312» se il mese ha un nome nel calendario del mondo, altrimenti «10/3/312»
const giornoAnno = (d, mondo) => {
  const mese = mondo.calendario?.mesi[d.mese - 1]?.nome.trim();
  return [d.giorno, mese || d.mese, d.anno].filter(x => x !== null).join(mese ? ' ' : '/');
};
const conEra = (t, era) => era ? `${t} ${era}` : t;
const senzaEra = (d, mondo) => (d.circa ? 'circa ' : '') + giornoAnno(d, mondo);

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
  benvenutoAiuto: 'Crea un mondo, generane uno da modificare oppure apri un file .orbis.json.',
  mondoVuoto: 'Il mondo è vuoto. Comincia da «Nuova voce».',
  titolo: 'Titolo',
  descrizione: 'Descrizione',
  era: 'Sigla dell’era',
  eraAiuto: 'Compare dopo l’anno, per esempio «d.F.».',
  annoCorrente: 'Anno corrente',
  annoNonIntero: 'L’anno deve essere un numero intero, anche negativo: finché non lo è, non viene salvato.',
  calendario: {
    titolo: 'Calendario',
    spiegazione: 'Vale per tutte le date del mondo. Cambiarlo non modifica le date già scritte: quelle che non prevede compaiono nei controlli.',
    nome: 'Nome del calendario',
    mesi: 'Mesi',
    mesiAiuto: 'Le date ricordano il numero del mese, non il nome: spostando o eliminando un mese, le date già scritte passano a quello che ne prende il posto.',
    numero: 'N.', nomeMese: 'Nome', giorniMese: 'Giorni', azioni: 'Azioni',
    cella: (riga, colonna) => `${riga}, ${colonna.toLowerCase()}`,
    mese: (n, nome) => `Mese ${n}${nome.trim() && ` (${nome.trim()})`}`,
    giornoDi: (n, nome) => `Giorno ${n}${nome.trim() && ` (${nome.trim()})`}`,
    su: riga => `Sposta su: ${riga}`, giu: riga => `Sposta giù: ${riga}`, toglie: riga => `Elimina: ${riga}`,
    aggiungiMese: 'Aggiungi mese', aggiungiGiorno: 'Aggiungi giorno',
    durataNonValida: 'I giorni devono essere un numero intero, da 1 in su: finché non lo sono, la durata non viene salvata.',
    incolla: 'Incolla un elenco',
    incollaAiuto: 'Un mese per riga, con il nome e i giorni: «Gelo, 30». I giorni si possono omettere. I mesi si aggiungono in fondo a quelli già presenti.',
    incollaAggiungi: 'Aggiungi questi mesi',
    aggiunti: n => n === 1 ? 'Aggiunto 1 mese.' : `Aggiunti ${n} mesi.`,
    settimana: 'Settimana',
    settimanaNomeAiuto: 'Facoltativo, se non è una settimana: «Decade», «Dodecade»…',
    // non è un errore: lo decide l'autore
    annoFermo: (durata, giorni) => `L’anno dura ${plurale(durata, 'giorno', 'giorni')}, un multiplo esatto di ${giorni}: ogni anno comincia nello stesso giorno e i calendari sono tutti uguali. Perché cambino da un anno all’altro, modifica la durata di un mese o il numero dei giorni qui sopra.`,
    settimanaSpiegazione: 'Facoltativa. Il numero dei giorni è libero. Scorre senza interruzioni sul calendario del mondo: non ricomincia con il mese né con l’anno.',
    primo: 'Il primo giorno dell’anno 1 è',
    nomeGiorno: 'Nome',
    settimanaSenzaDurate: 'Per sapere in che giorno cade una data servono le durate di tutti i mesi.',
    vista: 'Calendario', vediAnno: 'Vedi l’anno',
    annoPrima: 'Anno precedente', annoDopo: 'Anno seguente',
    vistaSenzaMesi: 'Il calendario del mondo non ha ancora mesi.',
    vistaDefinisci: 'Definisci i mesi',
    senzaMese: 'Nell’anno, senza un mese previsto',
    nellAnno: n => n ? `${plurale(n, 'data', 'date')} nell’anno` : 'Nessuna data nell’anno',
    durataIgnota: 'durata non indicata',
    vistaAiuto: 'Scegli un giorno per vedere che cosa vi accade o per segnarvi un evento. Da tastiera: Tab passa da un mese all’altro, le frecce da un giorno all’altro.',
    // «Marte, 10 Gelo 312 d.F.»
    giornoCompleto: (data, mondo, posto) => `${posto === null ? '' : `${mondo.settimana.giorni[posto].trim() || `giorno ${posto + 1}`}, `}${T.data(data, mondo)}`,
    casella: (data, altro) => [data, ...altro].join(' · '),
    vociGiorno: n => plurale(n, 'data', 'date'),
    giornoVuoto: 'Nessuna voce in questo giorno.',
    nuovoEvento: 'Nuovo evento in questo giorno', creaEvento: 'Crea evento',
    eventoCreato: nome => `Creato l’evento «${nome}».`,
    chiudiGiorno: 'Chiudi il giorno',
    troppiGiorni: 'L’anno è troppo lungo per mostrare i singoli giorni.',
    durata: n => plurale(n, 'giorno', 'giorni'),
    riepilogo: (mesi, giorni) => !mesi ? 'Nessun mese definito: nelle date si usano i numeri.'
      : `${plurale(mesi, 'mese', 'mesi')}, ${giorni === null ? 'durata dell’anno non indicata' : plurale(giorni, 'giorno', 'giorni')}`,
    dubbie: righe => `${righe.length === 1 ? 'Riga' : 'Righe'} ${righe.join(', ')}: dopo la virgola serve un numero intero di giorni, da 1 in su. Aggiungendo ora, tutta la riga diventa il nome.`,
    voceMese: (n, nome) => nome ? `${n} – ${nome}` : String(n),
    altri: 'Altri calendari',
    altriSpiegazione: 'Mostrano nelle schede le stesse date, convertite. Le date restano salvate nel calendario qui sopra: togliere o correggere un altro calendario non le cambia.',
    aggiungi: 'Aggiungi calendario',
    elimina: nome => `Elimina ${nome}`,
    senzaNome: '(calendario senza nome)',
    origine: 'Inizio dell’anno 1',
    origineAiuto: 'Nel calendario del mondo, il giorno in cui comincia l’anno 1 di questo. Se mancano mese e giorno vale l’inizio dell’anno.',
    stato: {
      senzaOrigine: 'Finché manca l’inizio dell’anno 1 le date non vengono convertite.',
      origineFuori: 'L’inizio dell’anno 1 indica un mese o un giorno che il calendario del mondo non prevede: le date non vengono convertite.',
      soloAnno: 'Si converte solo l’anno, come se gli anni durassero uguale: per mesi e giorni servono le durate di tutti i mesi, qui e nel calendario del mondo.',
      completa: 'Le date vengono convertite fino al giorno.',
      lunareSenzaDurate: 'Per un calendario lunare servono le durate di tutti i mesi del calendario del mondo.',
      lunareSenzaLuna: 'La luna scelta manca, oppure non ha ancora un periodo e un giorno di luna nuova validi: le date non vengono convertite.',
      lunareSenzaMesi: 'Servono i mesi: l’anno lunare ne ha tanti quanti sono quelli in tabella.',
    },
    durataMesi: 'I mesi', durataFissa: 'hanno una durata fissa', durataLunare: nome => `seguono le fasi di ${nome}`,
    lunaAssente: 'una luna che non c’è più',
    lunareAiuto: 'Ogni mese va da una luna nuova alla seguente, quindi la durata si calcola e cambia di poco. L’anno non è riallineato alle stagioni: non ci sono mesi aggiunti.',
    origineLunareAiuto: 'Nel calendario del mondo. L’anno 1 comincia dalla prima luna nuova a partire da questo giorno.',
    riepilogoLunare: n => n ? `${plurale(n, 'mese lunare', 'mesi lunari')} per anno` : 'Nessun mese definito.',
    daAltro: 'Da un altro calendario',
    daAltroPer: campo => `${campo}: da un altro calendario`,
    quale: 'Calendario',
    usa: data => `Usa ${data}`,
    inserita: data => `Data inserita: ${data}.`,
    piuDate: 'La data cade a cavallo di più periodi del calendario del mondo: scegli quale usare. Con mese e giorno, dove possibile, è più precisa.',
    persoMese: 'Si converte solo l’anno: mese e giorno non vengono usati.',
    nonPrevista: 'Questa data non si può convertire: il calendario scelto non prevede quel mese o quel giorno, oppure l’anno è troppo lontano.',
    avvisi: {
      nonIntero: 'Servono numeri interi; mese e giorno partono da 1.',
      annoMancante: 'Serve l’anno.',
      meseMancante: 'Il giorno richiede il mese.',
    },
    meseAssente: n => `${n} (non previsto)`,
  },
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

  // mondo: ne servono `era` e `calendario`
  data: (d, mondo) => conEra(senzaEra(d, mondo), mondo.era),
  // {da, a} di converti(), nel calendario c
  convertita({da, a}, circa, c) {
    const m = {era: c.era, calendario: c}, uguali = ['anno', 'mese', 'giorno'].every(k => da[k] === a[k]);
    const testo = uguali ? T.data(da, m) : `tra ${senzaEra(da, m)} e ${T.data(a, m)}`;
    return [(circa ? 'circa ' : '') + testo, c.nome.trim()].filter(Boolean).join(' · ');
  },
  lune: {
    titolo: 'Lune',
    spiegazione: 'Facoltative, fino a tre. Le fasi compaiono nella pagina «Calendario» e accanto alle date complete; un calendario aggiuntivo e le festività possono seguirle.',
    aggiungi: 'Aggiungi luna',
    senzaNome: '(luna senza nome)', assente: '(luna che non c’è più)',
    elimina: nome => `Elimina ${nome}`,
    nome: 'Nome',
    periodo: 'Giorni da una luna nuova alla seguente', periodoAiuto: 'Anche con i decimali, per esempio 29,5.',
    periodoNonValido: 'Serve un numero da 2 in su: finché non lo è, il periodo non viene salvato.',
    riferimento: 'Un giorno di luna nuova', riferimentoAiuto: 'Nel calendario del mondo. Da qui si contano tutte le fasi, prima e dopo. Se mancano mese e giorno vale l’inizio dell’anno.',
    stato: {
      incompleta: 'Servono il periodo e un giorno di luna nuova.',
      senzaDurate: 'Per calcolare le fasi servono le durate di tutti i mesi.',
      riferimentoFuori: 'Il giorno di luna nuova indica un mese o un giorno che il calendario non prevede.',
      lontana: 'Il giorno di luna nuova è troppo lontano per calcolare le fasi.',
    },
    fasi: {nuova: 'nuova', crescente: 'crescente', primoQuarto: 'primo quarto', gibbosaCrescente: 'gibbosa crescente', piena: 'piena', gibbosaCalante: 'gibbosa calante', ultimoQuarto: 'ultimo quarto', calante: 'calante'},
    // «Selene: piena · Brina: calante»
    inData: coppie => coppie.map(([nome, fase]) => `${nome}: ${T.lune.fasi[fase]}`).join(' · '),
    nelMese: x => x.map(({giorno, fase}) => `${T.lune.fasi[fase]} ${giorno}`).join(', '),
    nellaGriglia: 'Nella griglia', nessuna: 'nessuna',
  },
  sole: {
    titolo: 'Secondo sole',
    spiegazione: 'Facoltativo, per un pianeta in un sistema binario. I suoi eventi compaiono nella pagina «Calendario» e accanto alle date complete, e le festività possono seguirli. Non ha effetti su clima o temperature.',
    aggiungi: 'Aggiungi il secondo sole', elimina: nome => `Elimina ${nome}`,
    senzaNome: 'Secondo sole', nome: 'Nome',
    tipo: 'Posizione', tipi: {lontano: 'Lontano: il pianeta gira solo attorno al sole principale', vicino: 'Vicino: il pianeta gira attorno a entrambi'},
    orbita: 'Anni di un’orbita', orbitaAiuto: 'Quanti anni impiega a tornare nello stesso punto, da 2 in su, anche con i decimali.',
    periodo: 'Giorni da un’eclissi alla seguente', periodoAiuto: 'Da un passaggio del secondo sole davanti al principale a quello dopo, da 2 in su, anche con i decimali.',
    nonValido: 'Il periodo deve essere un numero da 2 in su e l’anno un numero intero: finché non lo sono, non vengono salvati.',
    riferimento: {lontano: 'Un giorno di congiunzione', vicino: 'Un giorno di eclissi del sole principale'},
    riferimentoAiuto: {
      lontano: 'Nel calendario del mondo, un giorno in cui i due soli sono vicini nel cielo. Da qui si contano tutti gli altri.',
      vicino: 'Nel calendario del mondo, un giorno in cui il secondo sole passa davanti al principale. Da qui si contano tutte le altre.',
    },
    annoVicino: 'Un anno di massimo splendore', annoVicinoAiuto: 'Facoltativo. L’anno in cui è più vicino, se l’orbita è allungata: si ripete a ogni orbita.',
    stato: {
      incompleto: 'Servono il periodo e il giorno da cui contare.',
      senzaDurate: 'Per calcolare gli eventi servono le durate di tutti i mesi.',
      riferimentoFuori: 'Il giorno da cui contare indica un mese o un giorno che il calendario non prevede.',
      lontana: 'Il giorno da cui contare è troppo lontano per calcolare gli eventi.',
    },
    ciclo: {
      lontano: giorni => `Da un’opposizione alla seguente passano circa ${giorni} giorni, più di un anno: le notti illuminate si spostano di anno in anno e fanno il giro del calendario.`,
      vicino: giorni => `Un’eclissi ogni ${giorni} giorni circa, alternando i due soli.`,
    },
    evento(evento, nome) {
      const di = nome ? `di ${nome}` : 'del secondo sole';
      return {congiunzione: `congiunzione ${di}`, opposizione: `opposizione ${di}`, eclissiPrincipale: 'eclissi del sole principale', eclissiSecondo: `eclissi ${di}`}[evento];
    },
    breve: {congiunzione: 'congiunzione', opposizione: 'opposizione', eclissiPrincipale: 'passa davanti al sole principale', eclissiSecondo: 'passa dietro il sole principale',
      alba: 'visibile prima dell’alba', notte: 'illumina gran parte della notte', sera: 'visibile dopo il tramonto'},
    inData: (nome, posizione) => `${nome}: ${T.sole.breve[posizione]}`,
    nelMese: ({eventi, notte}) => [notte.length && `${T.sole.breve.notte} ${T.festivita.tratti(notte)}`, ...[...new Set(eventi.map(x => x.evento))].map(e => `${T.sole.breve[e]} ${eventi.filter(x => x.evento === e).map(x => x.giorno).join(', ')}`)].filter(Boolean).join(' · '),
    splendore: (nome, s) => `${nome}: ${{massimo: 'anno di massimo splendore', minimo: 'anno di minimo splendore', aumento: 'splendore in aumento', calo: 'splendore in calo'}[s]}`,
  },
  festivita: {
    titolo: 'Festività',
    spiegazione: 'Ricorrenze sul calendario del mondo. Compaiono nella pagina «Calendario» e nelle schede delle voci collegate.',
    avvertenza: 'Una festività ricorda il numero del mese e del giorno della settimana, non il nome: spostandoli, passa a quello che ne prende il posto.',
    aggiungi: 'Aggiungi festività',
    senzaNome: '(festività senza nome)',
    elimina: nome => `Elimina ${nome}`,
    nome: 'Nome', descrizione: 'Descrizione',
    tipo: 'Cade', tipi: {data: 'In un giorno fisso', settimana: 'In un giorno della settimana', luna: 'In una fase lunare', sole: 'In un evento del secondo sole'},
    evento: 'Evento', soloSplendore: 'Solo negli anni di massimo splendore',
    tipoSettimana: nome => `In un giorno (${nome})`,
    tipoIgnoto: t => `Regola non prevista da questa versione (${t})`,
    giornoSettimana: nome => nome ? `Giorno (${nome})` : 'Giorno della settimana', giornoAssente: n => `${n} (non previsto)`,
    numero: 'Quale volta', volta: n => n === null ? 'tutte le volte' : n === -1 ? 'l’ultima volta' : `la ${n}ª volta`,
    periodo: 'Nel periodo', tuttoAnno: 'tutto l’anno',
    lune: 'Lune', luneAiuto: 'Con più lune, la festività cade quando raggiungono insieme la stessa fase.',
    fase: 'Fase', fasi: {nuova: 'luna nuova', primoQuarto: 'primo quarto', piena: 'luna piena', ultimoQuarto: 'ultimo quarto'},
    daGiorno: 'A partire dal giorno', daGiornoAiuto: 'Facoltativo. Con un mese e un giorno si conta da quella data in poi, anche oltre la fine del mese.',
    tolleranza: 'Tolleranza in giorni', tolleranzaAiuto: 'Scarto massimo tra la prima e l’ultima luna. Vale il giorno dell’ultima.',
    prossime: (anno, date) => `Prossime volte dall’anno ${anno}: ${date.join('; ')}.`,
    maiPresto: (anno, anni, piuLune) => `Dall’anno ${anno} non cade per almeno ${anni} anni${piuLune ? ': una tolleranza maggiore la rende più frequente' : ''}.`,
    durata: 'Durata in giorni', ogni: 'Ogni quanti anni', dal: 'Primo anno',
    dalAiuto: 'Facoltativo. Da qui si contano gli anni; se manca, si contano dall’anno 1.',
    nonValidi: 'Durata e frequenza devono essere numeri interi da 1 in su, il primo anno un numero intero: finché non lo sono, non vengono salvati.',
    voci: 'Voci collegate', vociAiuto: 'Chi la celebra o che cosa ricorda: religioni, popoli, stati, eventi.', aggiungiVoce: 'Collega una voce',
    // «10 Gelo · 3 giorni · ogni 4 anni · dal 312 d.F.»
    regola(f, mondo) {
      const r = f.regola, nomeMese = n => mondo.calendario?.mesi[n - 1]?.nome.trim();
      const quando = () => {
        if (r.tipo === 'data') {
          if (r.mese === null || r.giorno === null) return '';
          return nomeMese(r.mese) ? `${r.giorno} ${nomeMese(r.mese)}` : `${r.giorno}/${r.mese}`;
        }
        if (r.tipo === 'luna' || r.tipo === 'sole') {
          if (r.tipo === 'luna' && !r.lune.length) return '';
          const nomi = (r.lune ?? []).map(id => { const l = (mondo.lune ?? []).find(x => x.id === id); return l ? l.nome.trim() || T.lune.senzaNome : T.lune.assente; });
          const cosa = r.tipo === 'sole' ? T.sole.evento(r.evento, mondo.secondoSole?.nome.trim()) + (r.soloSplendore ? ' negli anni di massimo splendore' : '')
            : `${T.festivita.fasi[r.fase]} di ${nomi.length > 1 ? `${nomi.slice(0, -1).join(', ')} e ${nomi.at(-1)} insieme` : nomi[0]}${nomi.length > 1 && r.tolleranza ? ` (entro ${plurale(r.tolleranza, 'giorno', 'giorni')})` : ''}`;
          const mese = nomeMese(r.mese);
          const dove = r.mese === null ? 'nell’anno' : r.giorno !== null ? `dal ${mese ? `${r.giorno} ${mese}` : `${r.giorno}/${r.mese}`}` : mese ? `in ${mese}` : `nel mese ${r.mese}`;
          return r.numero === null ? `ogni ${cosa}${r.mese === null || r.giorno !== null ? '' : ` ${dove}`}` : `${cosa}, ${r.numero === -1 ? 'ultima' : `${r.numero}ª`} volta ${dove}`;
        }
        if (r.tipo !== 'settimana' || r.giornoSettimana === null) return '';
        const giorno = mondo.settimana?.giorni[r.giornoSettimana - 1]?.trim() || (mondo.settimana?.nome?.trim() ? `giorno ${r.giornoSettimana} (${mondo.settimana.nome.trim()})` : `giorno ${r.giornoSettimana} della settimana`);
        const dove = r.mese === null ? 'nell’anno' : nomeMese(r.mese) ? `in ${nomeMese(r.mese)}` : `nel mese ${r.mese}`;
        return r.numero === null ? `ogni ${giorno}${r.mese === null ? '' : ` ${dove}`}` : `${giorno}, ${r.numero === -1 ? 'ultima' : `${r.numero}ª`} volta ${dove}`;
      };
      return [quando(), f.durata > 1 && plurale(f.durata, 'giorno', 'giorni'), f.ogni > 1 && `ogni ${f.ogni} anni`, f.dal !== null && `dal ${conEra(String(f.dal), mondo.era)}`]
        .filter(Boolean).join(' · ');
    },
    stato: {
      incompleta: 'non è ancora indicato quando cade',
      meseFuori: 'indica un mese che il calendario non prevede',
      giornoFuori: 'indica un giorno che il calendario non prevede',
      senzaSettimana: 'serve una settimana, che il mondo non ha',
      senzaDurate: 'per calcolare quando cade servono le durate di tutti i mesi',
      giornoSettimanaFuori: 'indica un giorno che la settimana non prevede',
      lunaIncompleta: 'usa una luna che manca, oppure senza un periodo e un giorno di luna nuova validi',
      soleIncompleto: 'usa il secondo sole, che manca oppure non ha ancora un periodo e un giorno validi',
      eventoFuori: 'indica un evento che il secondo sole, nella posizione scelta, non ha',
      senzaSplendore: 'serve un anno di massimo splendore del secondo sole',
      numeroFuori: 'in quel periodo non cade mai così tante volte',
      troppoLunga: 'dura più di un anno: nel calendario si ferma a un anno',
      sconosciuta: 'usa una regola non prevista da questa versione: resta nel file, ma non compare nel calendario',
    },
    // mesi: [{mese, tratti}] di un anno. Oltre qualche data basta il numero: la regola dice già quando
    nellAnnoDi(anno, mesi, mondo) {
      const volte = mesi.reduce((s, x) => s + x.tratti.length, 0), nome = n => mondo.calendario.mesi[n - 1].nome.trim() || `(mese ${n})`;
      return `Nel ${conEra(String(anno), mondo.era)}: ${!volte ? 'non cade' : volte > 6 ? `${volte} volte` : mesi.map(x => `${T.festivita.tratti(x.tratti)} ${nome(x.mese)}`).join('; ')}`;
    },
    tratti: x => x.map(({da, a}) => da === a ? da : `${da}–${a}`).join(', '),
    nellAnno: n => plurale(n, 'festività', 'festività'),
  },
  periodo(inizio, fine, mondo) {
    if (inizio && fine) return conEra(`${senzaEra(inizio, mondo)} – ${senzaEra(fine, mondo)}`, mondo.era);
    if (inizio) return `${T.data(inizio, mondo)} – …`;
    return fine ? `… – ${T.data(fine, mondo)}` : '';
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
      meseFuori: (n, x) => `la data ${x} indica un mese che il calendario non prevede`,
      giornoFuori: (n, x) => `la data ${x} indica un giorno che quel mese non ha`,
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
  cosaCalendario: nome => `calendario «${nome}»`,
  cosaRiga: (elenco, nome) => `${elenco === 'settimana' ? 'giorno' : 'mese'} «${nome}»`,
  cosaLuna: nome => `luna «${nome}»`,
  cosaSole: nome => nome ? `secondo sole «${nome}»` : 'secondo sole',
  cosaFesta: nome => `festività «${nome}»`,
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
  importa: {
    titolo: 'Importa da altre app',
    spiegazione: 'Aggiunge schede a questo mondo da un file di Officina dei Nomi, di Tutlayin («Save language (JSON)») o da un progetto di Arcana Narrativa. Le voci già presenti non cambiano.',
    scegli: 'Importa',
    nonRiuscita: n => `${n} non si può importare`,
    errori: {
      nonRiconosciuto: 'Non è un file che l’app sa importare.',
      mondoOrbis: 'È un mondo di Orbis Fictus: aprilo con «Apri file».',
      schemaFuturo: 'Il file ha un formato più recente di quello conosciuto.',
    },
    anteprima: n => `Importa da ${n}`,
    origini: {
      officina: 'Si leggono soltanto personaggi e luoghi.',
      tutlayin: 'Della lingua si leggono i tratti principali. Restano fuori lessico, grammatica e ciò che Tutlayin inventa sul mondo: regione, popolo e parlanti.',
    },
    tratti: {ordine: 'Ordine delle parole', allineamento: 'Allineamento', scrittura: 'Scrittura', madre: 'Lingua madre', sorella: 'Lingua sorella'},
    codiceInNota: c => `Codice Tutlayin: ${c}`,
    storia: n => `${plurale(n, 'personaggio ha', 'personaggi hanno')} dati sulla storia (ruolo, desiderio, arco, voce, archetipi…): non vengono importati.`,
    relazioniInNota: t => `Relazioni: ${t}`,
    stati: {omonima: 'nome già presente', presente: 'già importata'},
    scelte: (n, tot) => `${n.toLocaleString('it')} di ${plurale(tot, 'scheda', 'schede')} da importare`,
    tutte: 'Seleziona tutte',
    nessuna: 'Deseleziona tutte',
    conferma: 'Importa',
    mondoCambiato: 'Nel frattempo il mondo aperto è cambiato: ripeti l’importazione.',
    cosa: n => plurale(n, 'voce', 'voci'),
    fatta: (v, r) => `Importazione riuscita: ${T.conteggio(v, r)}`,
    omesse: n => `${plurale(n, 'relazione omessa', 'relazioni omesse')}: l’altra scheda non è nel mondo`,
    annulla: cosa => `Annulla: importa ${cosa}`,
    confermaAnnulla: cosa => `Togliere le voci importate (${cosa})?`,
    confermaAnnullaTesto: 'Dopo l’importazione sono state modificate o collegate ad altre voci. Quelle modifiche andrebbero perse e non si potrebbero ripristinare.',
    togli: 'Togli',
    conserva: 'Conserva',
    annullata: cosa => `Importazione annullata: ${cosa}.`,
  },
  genera: {
    titolo: 'Genera un mondo',
    spiegazione: 'Crea un mondo nuovo, con schede, date e relazioni già collegate. Gli altri mondi non cambiano, e tutto si può correggere a mano.',
    genere: 'Tipo di mondo',
    bioma: 'Bioma',
    tecnologia: 'Livello tecnologico',
    dimensione: 'Dimensione',
    caso: 'A caso',
    settimana: 'Settimana', senzaSettimana: 'Nessuna',
    settimanaAiuto: 'A caso, ogni anno comincia in un giorno diverso. Cambiarla non cambia le schede.',
    settimanaVoce: (n, nome) => `${n} giorni${nome === 'Settimana' ? '' : ` (${nome})`}`,
    settimanaDi: (nome, giorni) => `${nome}: ${giorni.join(', ')}`,
    annoFermo: (durata, giorni) => `L’anno di questo mondo dura ${durata} giorni, un multiplo esatto di ${giorni}: ogni anno comincerà nello stesso giorno della settimana.`,
    dimensioneVoce: (nome, n) => `${nome}, circa ${n} voci`,
    seme: 'Seme',
    semeAiuto: 'Con le stesse scelte e la stessa versione dell’app, lo stesso seme dà lo stesso mondo.',
    rigenera: 'Rigenera',
    insolita: (genere, tecnologia) => `Abbinamento insolito: ${genere} con ${tecnologia}. Si può usare, ma alcuni testi possono stonare.`,
    anteprima: 'Anteprima',
    riassunto: (titolo, v, r) => `${titolo}: ${T.conteggio(v, r)}`,
    tempo: (anno, calendario, mesi, altri) => `Anno corrente: ${anno} · ${calendario}, ${plurale(mesi, 'mese', 'mesi')}${altri ? ` · ${altri}` : ''}`,
    gruppo: (tipo, n) => `${tipo} (${n})`,
    crea: 'Crea questo mondo',
    creato: t => `Mondo creato: ${t}.`,
  },
  problemi: {
    valore: p => `${p.dove || 'Mondo'}: «${p.campo}» non valido (${p.valore})`,
    data: p => `${p.dove}: data «${p.campo}» non valida (${p.valore})`,
    calendarioScartato: p => `${p.dove}: non è un calendario (${p.valore}), escluso`,
    lunaScartata: p => `${p.dove}: non è una luna (${p.valore}), esclusa`,
    troppeLune: p => `Le lune sono ${p.valore}: l’app ne prevede al massimo tre, ma le conserva tutte`,
    festaScartata: p => `${p.dove}: non è una festività (${p.valore}), esclusa`,
    festaVoceAssente: p => `${p.dove}: la festività cita una voce inesistente (${p.valore}), conservata`,
    regolaSconosciuta: p => `${p.dove}: regola non prevista da questa versione (${p.valore}), conservata`,
    mese: p => `${p.dove}: mese non valido (${p.valore}), resta senza nome e senza durata`,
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

// Calendari: mesi, durate, controlli e conversione delle date. Nessun accesso al browser.
// Un calendario è {nome, mesi: [{nome, giorni}]}; `giorni` è null se la durata non è indicata.

// Durata scritta a mano → intero da 1 in su, null se manca, undefined se non è valida
function leggiDurata(testo) {
  if (!testo.trim()) return null;
  const n = /^\s*\d+\s*$/.test(testo) ? Number(testo) : 0;
  return Number.isSafeInteger(n) && n > 0 ? n : undefined;
}

// Periodo scritto a mano, anche con la virgola → numero da 2 in su, null se manca, undefined se non è valido
function leggiPeriodo(testo) {
  if (!testo.trim()) return null;
  const n = /^\s*\d+([.,]\d+)?\s*$/.test(testo) ? Number(testo.replace(',', '.')) : 0;
  return Number.isFinite(n) && n >= 2 ? n : undefined;
}

// Mesi incollati, uno per riga: «Gelo, 30». → {mesi, dubbie}: `dubbie` sono i numeri delle righe con una durata non valida.
function leggiMesi(testo) {
  const mesi = [], dubbie = [];
  for (const [i, grezza] of testo.split('\n').entries()) {
    const riga = grezza.trim();
    if (!riga) continue;
    // senza virgola vale come durata l'ultimo numero: «Gelo 30»
    const [, nome, durata] = /^(.*),([^,]*)$/.exec(riga) ?? /^(|.*\s)(\d+)$/.exec(riga) ?? [null, riga, ''];
    const giorni = leggiDurata(durata);
    if (giorni === undefined) dubbie.push(i + 1);
    mesi.push(giorni === undefined ? {nome: riga, giorni: null} : {nome: nome.trim(), giorni});
  }
  return {mesi, dubbie};
}

// Giorni di un anno, oppure null se non si possono sapere
const giorniAnno = mesi => mesi.length && mesi.every(m => m.giorni !== null) ? mesi.reduce((s, m) => s + m.giorni, 0) : null;

// → 'meseFuori', 'giornoFuori' oppure ''. Senza mesi definiti, o senza durata, non si segnala nulla.
function fuoriCalendario(d, calendario) {
  const mesi = calendario?.mesi ?? [];
  if (!d || d.mese === null || !mesi.length) return '';
  if (d.mese > mesi.length) return 'meseFuori';
  const {giorni} = mesi[d.mese - 1];
  return d.giorno !== null && giorni !== null && d.giorno > giorni ? 'giornoFuori' : '';
}

/* ---------- calendari aggiuntivi ---------- */

// Un calendario aggiuntivo ha anche {id, era, origine}: `origine` è il giorno del calendario di riferimento
// in cui comincia il suo anno 1. L'anno prima dell'1 è lo 0, poi il -1.

// Se ha anche `luna`, l'id di una delle `lune` del mondo, è lunare: ogni mese va da una luna nuova alla seguente,
// l'anno ha tanti mesi quanti sono i nomi, e comincia dalla prima luna nuova a partire da `origine`.

function statoConversione(altro, riferimento, lune = []) {
  if (!altro.origine) return 'senzaOrigine';
  if (fuoriCalendario(altro.origine, riferimento)) return 'origineFuori';
  if (altro.luna) {
    if (!giorniAnno(riferimento?.mesi ?? [])) return 'lunareSenzaDurate';
    if (!epocaLuna(lune.find(l => l.id === altro.luna), riferimento)) return 'lunareSenzaLuna';
    return altro.mesi.length ? 'completa' : 'lunareSenzaMesi';
  }
  return giorniAnno(altro.mesi) && giorniAnno(riferimento?.mesi ?? []) ? 'completa' : 'soloAnno';
}

// Giorni trascorsi dal primo giorno dell'anno 0; se mancano mese o giorno vale l'inizio del periodo
const contaGiorni = (d, mesi) => d.anno * giorniAnno(mesi) + mesi.slice(0, (d.mese ?? 1) - 1).reduce((s, m) => s + m.giorni, 0) + (d.giorno ?? 1) - 1;
function dataDaGiorni(n, mesi) {
  const anno = Math.floor(n / giorniAnno(mesi));
  let resto = n - anno * giorniAnno(mesi), mese = 0;
  while (resto >= mesi[mese].giorni) resto -= mesi[mese++].giorni;
  return {anno, mese: mese + 1, giorno: resto + 1};
}

/* ---------- cicli delle lune ---------- */

// Una luna è {id, nome, periodo, riferimento}: `periodo` in giorni, anche decimale; `riferimento` è un giorno di luna nuova.
const FASI = ['nuova', 'primoQuarto', 'piena', 'ultimoQuarto']; // a distanza di un quarto di periodo
// Eventi di un secondo sole, secondo il tipo (vedi sole.js); stanno qui perché servono anche a leggere il file
const SOLI = {lontano: ['congiunzione', 'opposizione'], vicino: ['eclissiPrincipale', 'eclissiSecondo']};
const GIORNI_LUNE = 1e9; // oltre, i decimali del periodo non sono più affidabili

// → {inizio, periodo}, con l'inizio in giorni dall'anno 0, oppure null se le fasi non si possono calcolare
function epocaLuna(luna, calendario) {
  const mesi = calendario?.mesi ?? [];
  if (!luna || luna.periodo === null || !luna.riferimento || !giorniAnno(mesi) || fuoriCalendario(luna.riferimento, calendario)) return null;
  const inizio = contaGiorni(luna.riferimento, mesi);
  return Math.abs(inizio) <= GIORNI_LUNE ? {inizio, periodo: luna.periodo} : null;
}
// Giorno in cui cade la k-esima luna nuova, o la fase a `quota` di periodo dopo. Il margine corregge i decimali: 100 × 29,53
const giornoEvento = (e, k, quota = 0) => Math.floor(e.inizio + (k + quota) * e.periodo + 1e-6);
// L'ultima che cade entro il giorno n
function ultimoEvento(e, n, quota = 0) {
  let k = Math.floor((n - e.inizio) / e.periodo - quota);
  while (giornoEvento(e, k, quota) > n) k--;
  while (giornoEvento(e, k + 1, quota) <= n) k++;
  return k;
}

/* ---------- conversione ---------- */

// Un asse conta i giorni di un calendario a partire dall'anno 0 di quello di riferimento:
// conta(d) è il primo giorno di d, durata(d) quanti ne comprende, data(n) il contrario; `valido` esclude i numeri troppo grandi
const asseFisso = (mesi, scarto = 0) => ({
  conta: d => contaGiorni(d, mesi) + scarto,
  durata: d => d.giorno !== null ? 1 : d.mese !== null ? mesi[d.mese - 1].giorni : giorniAnno(mesi),
  data: n => dataDaGiorni(n - scarto, mesi),
  valido: n => Number.isSafeInteger(n) && Number.isSafeInteger(n - scarto),
});
function asseLunare(altro, riferimento, lune) {
  const e = epocaLuna(lune.find(l => l.id === altro.luna), riferimento), quanti = altro.mesi.length;
  const prima = ultimoEvento(e, contaGiorni(altro.origine, riferimento.mesi) - 1) + 1;
  const mese = d => (d.anno - 1) * quanti + (d.mese ?? 1) - 1, inizio = i => giornoEvento(e, prima + i);
  return {
    conta: d => inizio(mese(d)) + (d.giorno ?? 1) - 1,
    durata: d => d.giorno !== null ? 1 : inizio(mese(d) + (d.mese !== null ? 1 : quanti)) - inizio(mese(d)),
    data(n) {
      const i = ultimoEvento(e, n) - prima, anno = Math.floor(i / quanti);
      return {anno: anno + 1, mese: i - anno * quanti + 1, giorno: n - inizio(i) + 1};
    },
    valido: n => Math.abs(n) <= GIORNI_LUNE,
  };
}
// l'anno 1 comincia dopo un anno intero, lo 0
const asseAltro = (altro, riferimento, lune) => altro.luna ? asseLunare(altro, riferimento, lune)
  : asseFisso(altro.mesi, contaGiorni(altro.origine, riferimento.mesi) - giorniAnno(altro.mesi));

// {da, a} con la stessa precisione di d, da un asse all'altro
function sposta(d, x, y) {
  const primo = x.conta(d), ultimo = primo + x.durata(d) - 1;
  if (![primo, ultimo].every(n => x.valido(n) && y.valido(n))) return null;
  const [da, a] = [primo, ultimo].map(n => {
    const z = y.data(n);
    return {anno: z.anno, mese: d.mese === null ? null : z.mese, giorno: d.giorno === null ? null : z.giorno};
  });
  return {da, a};
}
const soloAnni = (da, a) => Number.isSafeInteger(da) && Number.isSafeInteger(a)
  ? {da: {anno: da, mese: null, giorno: null}, a: {anno: a, mese: null, giorno: null}} : null;
// 0 se l'anno 1 comincia insieme a un anno di riferimento, 1 se comincia durante
const aCavallo = ({mese, giorno}) => (mese ?? 1) === 1 && (giorno ?? 1) === 1 ? 0 : 1;
const convertibile = (altro, riferimento, lune = []) => ['soloAnno', 'completa'].includes(statoConversione(altro, riferimento, lune));

// Data del calendario di riferimento → {da, a} nell'altro, con la stessa precisione. Se `da` e `a` differiscono,
// il periodo indicato cade a cavallo tra i due. → null se la data non si può convertire.
// Senza le durate si converte solo l'anno, supponendo che gli anni siano lunghi uguali.
function converti(d, riferimento, altro, lune = []) {
  if (!d || !convertibile(altro, riferimento, lune) || fuoriCalendario(d, riferimento)) return null;
  if (statoConversione(altro, riferimento, lune) === 'completa') return sposta(d, asseFisso(riferimento.mesi), asseAltro(altro, riferimento, lune));
  const anno = d.anno - altro.origine.anno + 1;
  return soloAnni(anno - aCavallo(altro.origine), anno);
}

// Il contrario: data scritta nell'altro calendario → {da, a} in quello di riferimento
function riconverti(d, riferimento, altro, lune = []) {
  if (!d || !convertibile(altro, riferimento, lune)) return null;
  if (altro.luna) {
    const asse = asseLunare(altro, riferimento, lune);
    // la durata di un mese lunare cambia di volta in volta
    return d.mese > altro.mesi.length || d.giorno !== null && !(d.giorno <= asse.durata({...d, giorno: null})) ? null : sposta(d, asse, asseFisso(riferimento.mesi));
  }
  if (fuoriCalendario(d, altro)) return null;
  if (statoConversione(altro, riferimento) === 'completa') return sposta(d, asseAltro(altro, riferimento), asseFisso(riferimento.mesi));
  const anno = d.anno + altro.origine.anno - 1;
  return soloAnni(anno, anno + aCavallo(altro.origine));
}

// Tutti gli anni o i mesi da `da` ad `a`, tra cui sceglie l'autore; se sono troppi, solo gli estremi
function candidate({da, a}, mesi, massimo = 12) {
  const esito = [da];
  for (let x = da; x.anno !== a.anno || x.mese !== a.mese;) {
    if (esito.length === massimo) return [da, a];
    x = x.mese === null || x.mese >= mesi.length ? {...x, anno: x.anno + 1, mese: x.mese && 1} : {...x, mese: x.mese + 1};
    esito.push(x);
  }
  return esito;
}

/* ---------- settimana e vista annuale ---------- */

// Posto nella settimana, da 0, oppure null se non si può sapere. La settimana scorre senza interruzioni
// e il primo giorno dell'anno 1 è il giorno numero `primo`.
function giornoSettimana(d, calendario, settimana) {
  const mesi = calendario?.mesi ?? [], quanti = settimana?.giorni.length;
  if (!quanti || !giorniAnno(mesi) || fuoriCalendario(d, calendario)) return null;
  const n = contaGiorni(d, mesi) - giorniAnno(mesi) + settimana.primo - 1;
  return Number.isSafeInteger(n) ? (n % quanti + quanti) % quanti : null;
}

// Come sopra per una data di una scheda: solo se indica un giorno preciso
const postoInSettimana = (d, mondo) => d.circa || d.giorno === null ? null : giornoSettimana(d, mondo.calendario, mondo.settimana);

// Durata dell'anno, se è un multiplo della settimana: ogni anno comincia allora nello stesso giorno. Altrimenti null
function annoFermo(calendario, settimana) {
  const quanti = settimana?.giorni.length, durata = giorniAnno(calendario?.mesi ?? []);
  return quanti > 1 && durata && durata % quanti === 0 ? durata : null;
}

// Righe di un mese con `colonne` giorni ciascuna; le caselle prima del primo giorno e dopo l'ultimo sono null
function grigliaMese(giorni, colonne, primo = 0) {
  const righe = [];
  for (let g = 1 - primo; g <= giorni; g += colonne) righe.push(Array.from({length: colonne}, (_, i) => g + i >= 1 && g + i <= giorni ? g + i : null));
  return righe;
}

// Inizi e fini che cadono in un anno: un elenco per mese, e al posto 0 quelli senza mese o con un mese non previsto.
// → [[{voce, data, quando: 'inizio' | 'fine' | 'unico'}]]
function dateAnno(voci, anno, mesi) {
  const esito = Array.from({length: mesi.length + 1}, () => []);
  const metti = (voce, data, quando) => { if (data?.anno === anno) esito[data.mese <= mesi.length ? data.mese ?? 0 : 0].push({voce, data, quando}); };
  for (const v of voci) {
    const unico = v.inizio && v.fine && ['anno', 'mese', 'giorno'].every(k => v.inizio[k] === v.fine[k]);
    metti(v, v.inizio, unico ? 'unico' : 'inizio');
    if (!unico) metti(v, v.fine, 'fine');
  }
  for (const e of esito) e.sort((x, y) => (x.data.mese ?? 0) - (y.data.mese ?? 0) || (x.data.giorno ?? 0) - (y.data.giorno ?? 0) || x.voce.nome.localeCompare(y.voce.nome, 'it'));
  return esito;
}

// Fasi delle lune giorno per giorno. Nessun accesso al browser. I cicli sono in calendari.js.

const FASI_MASSIME = 2000; // oltre, un anno lunghissimo bloccherebbe la pagina
const INTERMEDIE = ['crescente', 'gibbosaCrescente', 'gibbosaCalante', 'calante'];

// Perché le fasi non si possono calcolare, oppure ''
function statoLuna(luna, mondo) {
  if (luna.periodo === null || !luna.riferimento) return 'incompleta';
  if (!giorniAnno(mondo.calendario?.mesi ?? [])) return 'senzaDurate';
  if (fuoriCalendario(luna.riferimento, mondo.calendario)) return 'riferimentoFuori';
  return epocaLuna(luna, mondo.calendario) ? '' : 'lontana';
}

// Fase in un giorno preciso: una delle FASI se cade in quel giorno, altrimenti quella intermedia. → null se non si sa
function faseLuna(luna, d, calendario) {
  const e = epocaLuna(luna, calendario);
  if (!e || !d || d.giorno === null || fuoriCalendario(d, calendario)) return null;
  const n = contaGiorni(d, calendario.mesi);
  if (!(Math.abs(n) <= 1e9)) return null;
  const ultimi = FASI.map((_, q) => giornoEvento(e, ultimoEvento(e, n, q / 4), q / 4));
  for (const q of [0, 2, 1, 3]) if (ultimi[q] === n) return FASI[q]; // con periodi brevi ne cade più d'una
  return INTERMEDIE[ultimi.indexOf(Math.max(...ultimi))];
}

// Fasi principali di un anno, un elenco per mese → [[{giorno, fase}]]
function fasiAnno(luna, anno, calendario) {
  const mesi = calendario?.mesi ?? [], esito = mesi.map(() => []), e = epocaLuna(luna, calendario);
  const primo = e && contaGiorni({anno, mese: 1, giorno: 1}, mesi), ultimo = primo + (giorniAnno(mesi) ?? 0) - 1;
  if (!e || Math.abs(primo) > 1e9 || (ultimo - primo) / e.periodo > FASI_MASSIME) return esito;
  for (const [q, fase] of FASI.entries()) {
    for (let k = ultimoEvento(e, primo - 1, q / 4) + 1, n; (n = giornoEvento(e, k, q / 4)) <= ultimo; k++) {
      const {mese, giorno} = dataDaGiorni(n, mesi);
      esito[mese - 1].push({giorno, fase});
    }
  }
  for (const x of esito) x.sort((a, b) => a.giorno - b.giorno);
  return esito;
}

// Giorni da `da` ad `a` in cui tutte le lune hanno raggiunto la fase, a non più di `tolleranza` giorni l'una dall'altra:
// vale il giorno dell'ultima. Con una luna sola sono semplicemente i giorni di quella fase.
const giorniFase = (epoche, fase, da, a, tolleranza = 0) => giorniCiclo(epoche, FASI.indexOf(fase) / 4, da, a, tolleranza);
// Lo stesso per qualsiasi ciclo {inizio, periodo}, a `q` di periodo dall'inizio
function giorniCiclo(epoche, q, da, a, tolleranza = 0) {
  const [lenta, ...altre] = [...epoche].sort((x, y) => y.periodo - x.periodo), esito = new Set();
  if (Math.max(Math.abs(da), Math.abs(a)) > 1e9 || (a - da) / lenta.periodo > FASI_MASSIME) return [];
  for (let k = ultimoEvento(lenta, da - 1 - tolleranza, q) + 1, n; (n = giornoEvento(lenta, k, q)) <= a; k++) {
    // di ogni altra luna contano l'ultima volta prima di n e la prima dopo
    const gruppi = altre.reduce((g, e) => { const u = ultimoEvento(e, n, q); return g.flatMap(x => [u, u + 1].map(i => [...x, giornoEvento(e, i, q)])); }, [[n]]);
    const scarto = g => Math.max(...g) - Math.min(...g), migliore = gruppi.reduce((x, y) => scarto(y) < scarto(x) ? y : x);
    const giorno = Math.max(...migliore);
    if (scarto(migliore) <= tolleranza && giorno >= da && giorno <= a) esito.add(giorno);
  }
  return [...esito].sort((x, y) => x - y);
}

// Secondo sole: eventi, notti illuminate e splendore. Nessun accesso al browser.
// È {nome, tipo, orbita, periodo, riferimento, annoVicino}.
// 'lontano': compie un'orbita in `orbita` anni; visto dal pianeta torna accanto al sole principale (congiunzione) ogni
// anno × orbita / (orbita - 1) giorni, e a metà strada è all'opposto e illumina la notte (opposizione).
// 'vicino': i due soli si eclissano a vicenda; `periodo` sono i giorni tra due passaggi del secondo davanti al principale.
// In entrambi i casi è un ciclo come quello di una luna, che comincia da `riferimento`.

const LIMITE = 1e9; // oltre, i decimali non sono più affidabili
const EVENTI_MASSIMI = 2000;
// Il primo evento di ogni tipo apre il ciclo, l'altro cade a metà
const quotaEvento = evento => Object.values(SOLI).some(x => x[0] === evento) ? 0 : .5;
const durataSole = sole => sole.tipo === 'lontano' ? sole.orbita : sole.periodo;

// Perché gli eventi non si possono calcolare, oppure ''
function statoSole(sole, mondo) {
  if (durataSole(sole) === null || !sole.riferimento) return 'incompleto';
  if (!giorniAnno(mondo.calendario?.mesi ?? [])) return 'senzaDurate';
  if (fuoriCalendario(sole.riferimento, mondo.calendario)) return 'riferimentoFuori';
  return Math.abs(contaGiorni(sole.riferimento, mondo.calendario.mesi)) <= LIMITE ? '' : 'lontana';
}

// → {inizio, periodo} in giorni, come epocaLuna(), oppure null
function epocaSole(sole, calendario) {
  if (!sole || statoSole(sole, {calendario})) return null;
  const anno = giorniAnno(calendario.mesi);
  return {inizio: contaGiorni(sole.riferimento, calendario.mesi), periodo: sole.tipo === 'lontano' ? anno * sole.orbita / (sole.orbita - 1) : sole.periodo};
}

// Un anno, mese per mese → [{eventi: [{giorno, evento}], notte: [{da, a}]}]; `notte` sono i giorni in cui
// un sole lontano illumina la maggior parte della notte
function soleAnno(sole, anno, calendario) {
  const mesi = calendario?.mesi ?? [], esito = mesi.map(() => ({eventi: [], notte: []})), e = epocaSole(sole, calendario);
  if (!e) return esito;
  const primo = contaGiorni({anno, mese: 1, giorno: 1}, mesi), ultimo = primo + giorniAnno(mesi) - 1;
  if (Math.abs(primo) > LIMITE || (ultimo - primo) / e.periodo > EVENTI_MASSIMI) return esito;
  for (const evento of SOLI[sole.tipo]) for (const n of giorniCiclo([e], quotaEvento(evento), primo, ultimo)) {
    const {mese, giorno} = dataDaGiorni(n, mesi);
    esito[mese - 1].eventi.push({giorno, evento});
  }
  for (const x of esito) x.eventi.sort((a, b) => a.giorno - b.giorno);
  if (sole.tipo === 'lontano') for (let k = ultimoEvento(e, primo, .25); giornoEvento(e, k, .25) <= ultimo; k++) {
    const da = Math.max(primo, giornoEvento(e, k, .25)), a = Math.min(ultimo, giornoEvento(e, k, .75) - 1);
    let inizio = primo;
    for (const [i, {giorni}] of mesi.entries()) {
      const x = Math.max(da, inizio), y = Math.min(a, inizio + giorni - 1);
      if (x <= y) esito[i].notte.push({da: x - inizio + 1, a: y - inizio + 1});
      inizio += giorni;
    }
  }
  return esito;
}

// In un giorno preciso: un evento, oppure quando un sole lontano si vede ('alba', 'notte', 'sera'). → null se non c'è nulla da dire
function posizioneSole(sole, d, calendario) {
  const e = epocaSole(sole, calendario);
  if (!e || !d || d.giorno === null || fuoriCalendario(d, calendario)) return null;
  const n = contaGiorni(d, calendario.mesi);
  if (!(Math.abs(n) <= LIMITE)) return null;
  const ultimo = q => giornoEvento(e, ultimoEvento(e, n, q), q);
  for (const evento of SOLI[sole.tipo]) if (ultimo(quotaEvento(evento)) === n) return evento;
  if (sole.tipo !== 'lontano') return null;
  const quarti = [0, .25, .75].map(ultimo);
  return ['alba', 'notte', 'sera'][quarti.indexOf(Math.max(...quarti))];
}

// Un sole lontano su un'orbita allungata è più luminoso quando è più vicino: → 'massimo', 'minimo', 'aumento', 'calo' o null
function splendoreSole(sole, anno) {
  if (sole?.tipo !== 'lontano' || sole.orbita === null || sole.annoVicino === null || Math.max(Math.abs(anno), Math.abs(sole.annoVicino)) > LIMITE) return null;
  const e = {inizio: sole.annoVicino, periodo: sole.orbita}, [massimo, minimo] = [0, .5].map(q => giornoEvento(e, ultimoEvento(e, anno, q), q));
  return massimo === anno ? 'massimo' : minimo === anno ? 'minimo' : massimo > minimo ? 'calo' : 'aumento';
}

// Festività: in quali giorni cadono, e che cosa impedisce a una regola di cadere. Nessun accesso al browser.
// Una regola è {tipo: 'data', mese, giorno}, {tipo: 'settimana', giornoSettimana, numero, mese}
// {tipo: 'luna', lune, fase, tolleranza, numero, mese, giorno} oppure {tipo: 'sole', evento, soloSplendore, numero, mese, giorno}:
// `numero` è la volta nel mese, o nell'anno se `mese` è null; -1 indica l'ultima, null tutte.
// Con `giorno` il periodo di una regola celeste (luna o sole) è l'anno che comincia da quella data, e può finire in quello dopo.

const VOLTE_MASSIME = 2000; // oltre, un anno lunghissimo bloccherebbe la pagina

const celeste = r => r.tipo === 'luna' || r.tipo === 'sole';
// Giorni del mese o dell'anno a cui si riferisce una regola
const giorniPeriodo = (r, mesi) => r.mese === null || r.giorno > 0 ? giorniAnno(mesi) : mesi[r.mese - 1].giorni;
// Le epoche delle lune di una regola, oppure null se ne manca una o non è definita
function epocheRegola(r, mondo) {
  const epoche = r.lune.map(id => epocaLuna((mondo.lune ?? []).find(l => l.id === id), mondo.calendario));
  return epoche.length && epoche.every(Boolean) ? epoche : null;
}
const volteMassime = (r, mondo) => Math.ceil(giorniPeriodo(r, mondo.calendario.mesi)
  / (r.tipo === 'luna' ? Math.max(...epocheRegola(r, mondo).map(e => e.periodo)) : r.tipo === 'sole' ? epocaSole(mondo.secondoSole, mondo.calendario).periodo : mondo.settimana.giorni.length));

// Perché la festività non cade mai, oppure ''. 'troppoLunga' è l'unico caso in cui cade comunque.
function statoFesta(f, mondo) {
  const r = f.regola, mesi = mondo.calendario?.mesi ?? [], anno = giorniAnno(mesi);
  if (r.tipo === 'data') {
    if (r.mese === null || r.giorno === null) return 'incompleta';
    const fuori = fuoriCalendario(r, mondo.calendario);
    if (fuori) return fuori;
  } else if (r.tipo === 'settimana') {
    if (r.giornoSettimana === null) return 'incompleta';
    if (!mondo.settimana?.giorni.length) return 'senzaSettimana';
    if (!anno) return 'senzaDurate';
    if (r.giornoSettimana > mondo.settimana.giorni.length) return 'giornoSettimanaFuori';
    if (r.mese > mesi.length) return 'meseFuori';
    if (r.numero > volteMassime(r, mondo)) return 'numeroFuori';
  } else if (celeste(r)) {
    if (r.tipo === 'luna' && !r.lune.length || r.giorno !== null && r.mese === null) return 'incompleta';
    if (!anno) return 'senzaDurate';
    const fuori = fuoriCalendario(r, mondo.calendario);
    if (fuori) return fuori;
    if (r.tipo === 'luna' && !epocheRegola(r, mondo)) return 'lunaIncompleta';
    if (r.tipo === 'sole') {
      const sole = mondo.secondoSole;
      if (!epocaSole(sole, mondo.calendario)) return 'soleIncompleto';
      if (!SOLI[sole.tipo].includes(r.evento)) return 'eventoFuori';
      if (r.soloSplendore && splendoreSole(sole, 1) === null) return 'senzaSplendore';
    }
    if (r.numero > volteMassime(r, mondo)) return 'numeroFuori';
  } else return 'sconosciuta';
  return anno && f.durata > anno ? 'troppoLunga' : '';
}

// Senza `dal` gli anni si contano dall'1
const siCelebra = (f, anno) => (f.dal === null || anno >= f.dal) && (anno - (f.dal ?? 1)) % f.ogni === 0;

// Giorni in cui la festività comincia in un anno → [{anno, mese, giorno}]. L'anno può essere quello dopo:
// «la prima luna piena dal 25 Buio».
function iniziFesta(f, anno, mondo) {
  if (!siCelebra(f, anno) || !['', 'troppoLunga'].includes(statoFesta(f, mondo))) return [];
  const r = f.regola;
  if (r.tipo === 'data') return [{anno, mese: r.mese, giorno: r.giorno}];
  const {mesi} = mondo.calendario, primo = {anno, mese: r.mese ?? 1, giorno: r.giorno ?? 1};
  if (celeste(r)) {
    const da = contaGiorni(primo, mesi), a = da + giorniPeriodo(r, mesi) - 1, sole = mondo.secondoSole;
    const giorni = r.tipo === 'luna' ? giorniFase(epocheRegola(r, mondo), r.fase, da, a, r.tolleranza)
      : giorniCiclo([epocaSole(sole, mondo.calendario)], quotaEvento(r.evento), da, a).filter(n => !r.soloSplendore || splendoreSole(sole, dataDaGiorni(n, mesi).anno) === 'massimo');
    return (r.numero === null ? giorni : giorni.slice(r.numero === -1 ? -1 : r.numero - 1, r.numero === -1 ? undefined : r.numero)).map(n => dataDaGiorni(n, mesi));
  }
  const quanti = mondo.settimana.giorni.length;
  const posto = giornoSettimana(primo, mondo.calendario, mondo.settimana);
  if (posto === null) return [];
  const scarto = (r.giornoSettimana - 1 - posto + quanti) % quanti, volte = Math.ceil((giorniPeriodo(r, mesi) - scarto) / quanti);
  const scelte = r.numero === null ? (volte > VOLTE_MASSIME ? [] : Array.from({length: volte}, (_, i) => i)) : [r.numero === -1 ? volte - 1 : r.numero - 1];
  return scelte.filter(i => i >= 0 && i < volte).map(i => dataDaGiorni(contaGiorni(primo, mesi) + scarto + i * quanti, mesi));
}

// Le prossime volte a partire da un anno, cercate per un numero limitato di anni: una coincidenza può non avvenire mai
function prossimeVolte(f, anno, mondo, quante = 3, anni = 200) {
  const esito = [];
  for (let n = Math.max(anno, f.dal ?? anno); n < anno + anni && esito.length < quante; n++) esito.push(...iniziFesta(f, n, mondo));
  return esito.slice(0, quante);
}

// Festività di un anno, un elenco per mese → [[{festa, tratti: [{da, a}]}]], anche quelle cominciate l'anno prima.
// Senza la durata di un mese non si sa dove finisce: vale solo il primo giorno. Una festività non supera l'anno.
function festeAnno(festivita, anno, mondo) {
  const mesi = mondo.calendario?.mesi ?? [], totale = giorniAnno(mesi), esito = mesi.map(() => []);
  for (const festa of festivita) {
    const tratti = mesi.map(() => []), durata = totale ? Math.min(festa.durata, totale) : festa.durata;
    const prima = (totale && durata > 1 ? 1 : 0) + (celeste(festa.regola) && festa.regola.giorno !== null ? 1 : 0);
    for (let quale = anno - prima; quale <= anno; quale++) for (const inizio of iniziFesta(festa, quale, mondo)) {
      let {anno: a, mese, giorno} = inizio, resto = durata;
      while (resto > 0 && a <= anno) {
        const {giorni} = mesi[mese - 1] ?? {giorni: null}, fine = giorni === null ? giorno : Math.min(giorni, giorno + resto - 1);
        if (a === anno) tratti[mese - 1]?.push({da: giorno, a: fine});
        if (giorni === null) break;
        resto -= fine - giorno + 1;
        giorno = 1;
        if (++mese > mesi.length) { mese = 1; a++; }
      }
    }
    for (const [i, t] of tratti.entries()) if (t.length) esito[i].push({festa, tratti: unisciTratti(t)});
  }
  for (const e of esito) e.sort((x, y) => x.tratti[0].da - y.tratti[0].da || x.festa.nome.localeCompare(y.festa.nome, 'it'));
  return esito;
}

// Tratti sovrapposti diventano uno solo; quelli soltanto vicini restano distinti
function unisciTratti(tratti) {
  const esito = [];
  for (const t of tratti.sort((x, y) => x.da - y.da)) {
    const ultimo = esito.at(-1);
    if (ultimo && t.da <= ultimo.a) ultimo.a = Math.max(ultimo.a, t.a); else esito.push({...t});
  }
  return esito;
}

const festeDi = (mondo, id) => (mondo.festivita ?? []).filter(f => f.voci.includes(id));
const controllaFeste = mondo => (mondo.festivita ?? []).map(festa => ({festa, codice: statoFesta(festa, mondo)})).filter(x => x.codice);

// Formato dei dati (FORMATO.md): lettura, normalizzazione e scrittura. Nessun accesso al browser.

const FORMATO = 'orbis-fictus';
const SCHEMA = 1;
const TIPI = ['luogo', 'popolo', 'stato', 'religione', 'lingua', 'personaggio', 'evento', 'altro'];
const REGOLE = ['data', 'settimana', 'luna', 'sole']; // delle festività
const LUNE_MASSIME = 3;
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
  const mesi = (c, dove) => {
    if (!Array.isArray(c.mesi)) { if (c.mesi !== undefined && c.mesi !== null) segnala('valore', dove, 'mesi', c.mesi); c.mesi = []; }
    // un mese non valido resta al suo posto: toglierlo cambierebbe il numero dei successivi
    c.mesi = c.mesi.map((g, i) => {
      const posto = `${dove}.mesi[${i}]`, m = oggetto(g) ? {...g} : {};
      if (!oggetto(g)) segnala('mese', posto, '', g);
      testo(m, 'nome', posto);
      if (!Number.isSafeInteger(m.giorni) || m.giorni < 1) {
        if (m.giorni !== undefined && m.giorni !== null) segnala('valore', posto, 'giorni', m.giorni);
        m.giorni = null;
      }
      return m;
    });
  };
  const intero = (o, k, dove, base, minimo = 1) => {
    const v = o[k];
    if (Number.isSafeInteger(v) && v >= minimo) return;
    o[k] = base;
    if (v !== undefined && v !== null) segnala('valore', dove, k, v);
  };
  const periodo = (o, k, dove) => {
    const v = o[k];
    if (Number.isFinite(v) && v >= 2) return;
    o[k] = null;
    if (v !== undefined && v !== null) segnala('valore', dove, k, v);
  };
  const regola = (f, dove) => {
    if (f.regola !== undefined && f.regola !== null && !oggetto(f.regola)) { segnala('valore', dove, 'regola', f.regola); f.regola = null; }
    const r = f.regola = {...f.regola};
    testo(r, 'tipo', dove, 'data');
    // una regola di una versione più recente resta com'è
    if (!REGOLE.includes(r.tipo)) { segnala('regolaSconosciuta', dove, 'regola', r.tipo); return; }
    intero(r, 'mese', dove, null);
    if (r.tipo !== 'settimana') intero(r, 'giorno', dove, null);
    if (r.tipo === 'data') return;
    if (r.tipo === 'settimana') intero(r, 'giornoSettimana', dove, null);
    else if (r.tipo === 'sole') {
      if (!Object.values(SOLI).flat().includes(r.evento)) { if (r.evento !== undefined && r.evento !== null) segnala('valore', dove, 'evento', r.evento); r.evento = 'opposizione'; }
      if (typeof r.soloSplendore !== 'boolean') { if (r.soloSplendore !== undefined && r.soloSplendore !== null) segnala('valore', dove, 'soloSplendore', r.soloSplendore); r.soloSplendore = false; }
    } else {
      elenco(r, 'lune', dove);
      r.lune = [...new Set(r.lune)];
      if (!FASI.includes(r.fase)) { if (r.fase !== undefined && r.fase !== null) segnala('valore', dove, 'fase', r.fase); r.fase = 'piena'; }
      intero(r, 'tolleranza', dove, 0, 0);
    }
    // null vuol dire «tutte»: un numero guasto non deve moltiplicare la festività
    if (r.numero === undefined) r.numero = null;
    if (r.numero !== null && r.numero !== -1) intero(r, 'numero', dove, 1);
  };
  // `cambiati` ricorda gli id non validi sostituiti, per aggiornare chi li usa; vale solo per le voci
  const cambiati = new Map();
  const identifica = (o, usati, dove) => {
    const v = o.id;
    if (idValido(v) && !usati.has(v)) { usati.add(v); return; }
    o.id = nuovoId();
    usati.add(o.id);
    if (idValido(v)) segnala('idDoppio', dove, 'id', v);
    else {
      segnala('idNonValido', dove, 'id', v);
      if (v !== undefined && usati === idVoci && !cambiati.has(v)) cambiati.set(v, o.id);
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
  // facoltativo: se manca non viene aggiunto
  if (mondo.calendario === null) delete mondo.calendario;
  else if (mondo.calendario !== undefined && !oggetto(mondo.calendario)) { segnala('valore', '', 'calendario', mondo.calendario); delete mondo.calendario; }
  if (mondo.calendario) {
    const c = mondo.calendario = {...mondo.calendario};
    testo(c, 'nome', 'calendario');
    mesi(c, 'calendario');
  }
  if (mondo.settimana === null) delete mondo.settimana;
  else if (mondo.settimana !== undefined && !oggetto(mondo.settimana)) { segnala('valore', '', 'settimana', mondo.settimana); delete mondo.settimana; }
  if (mondo.settimana) {
    const s = mondo.settimana = {...mondo.settimana};
    if (s.nome === null) delete s.nome; else if (s.nome !== undefined) testo(s, 'nome', 'settimana');
    if (!Array.isArray(s.giorni)) { if (s.giorni !== undefined && s.giorni !== null) segnala('valore', 'settimana', 'giorni', s.giorni); s.giorni = []; }
    // come per i mesi, un giorno non valido resta al suo posto
    s.giorni = s.giorni.map((g, i) => { const o = {nome: g}; testo(o, 'nome', `settimana.giorni[${i}]`); return o.nome; });
    if (!Number.isSafeInteger(s.primo) || s.primo < 1) {
      if (s.primo !== undefined && s.primo !== null) segnala('valore', 'settimana', 'primo', s.primo);
      s.primo = 1;
    }
  }
  if (mondo.lune === null) delete mondo.lune;
  else if (mondo.lune !== undefined && !Array.isArray(mondo.lune)) { segnala('valore', '', 'lune', mondo.lune); delete mondo.lune; }
  if (mondo.lune) {
    const usati = new Set();
    mondo.lune = mondo.lune.flatMap((g, i) => {
      if (!oggetto(g)) { segnala('lunaScartata', `lune[${i}]`, '', g); return []; }
      const l = {...g};
      testo(l, 'nome', `lune[${i}]`);
      const dove = l.nome || `lune[${i}]`;
      identifica(l, usati, dove);
      periodo(l, 'periodo', dove);
      data(l, 'riferimento', dove);
      return [l];
    });
    if (mondo.lune.length > LUNE_MASSIME) segnala('troppeLune', '', 'lune', mondo.lune.length);
  }
  if (mondo.secondoSole === null) delete mondo.secondoSole;
  else if (mondo.secondoSole !== undefined && !oggetto(mondo.secondoSole)) { segnala('valore', '', 'secondoSole', mondo.secondoSole); delete mondo.secondoSole; }
  if (mondo.secondoSole) {
    const s = mondo.secondoSole = {...mondo.secondoSole}, dove = 'secondoSole';
    testo(s, 'nome', dove);
    if (!Object.hasOwn(SOLI, s.tipo)) { if (s.tipo !== undefined && s.tipo !== null) segnala('valore', dove, 'tipo', s.tipo); s.tipo = 'lontano'; }
    for (const k of ['orbita', 'periodo']) periodo(s, k, dove);
    data(s, 'riferimento', dove);
    intero(s, 'annoVicino', dove, null, -Infinity);
  }
  if (mondo.calendari === null) delete mondo.calendari;
  else if (mondo.calendari !== undefined && !Array.isArray(mondo.calendari)) { segnala('valore', '', 'calendari', mondo.calendari); delete mondo.calendari; }
  if (mondo.calendari) {
    const usati = new Set();
    mondo.calendari = mondo.calendari.flatMap((g, i) => {
      if (!oggetto(g)) { segnala('calendarioScartato', `calendari[${i}]`, '', g); return []; }
      const c = {...g};
      testo(c, 'nome', `calendari[${i}]`);
      const dove = c.nome || `calendari[${i}]`;
      identifica(c, usati, dove);
      testo(c, 'era', dove);
      mesi(c, dove);
      data(c, 'origine', dove);
      if (c.luna === null) delete c.luna;
      else if (c.luna !== undefined && typeof c.luna !== 'string') { segnala('valore', dove, 'luna', c.luna); delete c.luna; }
      return [c];
    });
  }

  if (mondo.festivita === null) delete mondo.festivita;
  else if (mondo.festivita !== undefined && !Array.isArray(mondo.festivita)) { segnala('valore', '', 'festivita', mondo.festivita); delete mondo.festivita; }
  if (mondo.festivita) {
    const usati = new Set();
    mondo.festivita = mondo.festivita.flatMap((g, i) => {
      if (!oggetto(g)) { segnala('festaScartata', `festivita[${i}]`, '', g); return []; }
      const f = {...g};
      testo(f, 'nome', `festivita[${i}]`);
      const dove = f.nome || `festivita[${i}]`;
      identifica(f, usati, dove);
      testo(f, 'descrizione', dove);
      regola(f, dove);
      intero(f, 'durata', dove, 1);
      intero(f, 'ogni', dove, 1);
      intero(f, 'dal', dove, null, -Infinity);
      elenco(f, 'voci', dove);
      return [f];
    });
  }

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
  for (const f of mondo.festivita ?? []) {
    f.voci = [...new Set(f.voci.map(id => cambiati.get(id) ?? id))];
    for (const id of f.voci) if (!nomi.has(id)) segnala('festaVoceAssente', f.nome || f.id, 'voci', id);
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

// Una voce, relazione, festività, luna o calendario per riga: le differenze tra due versioni del file restano leggibili.
function scriviMondo(mondo) {
  const campi = Object.entries(mondo).filter(([, v]) => v !== undefined).map(([k, v]) => {
    const righe = ['lune', 'calendari', 'festivita', 'voci', 'relazioni'].includes(k) && v.length;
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
  // «Marte, 10 Gelo 312 d.F. (3 Alba 106 A.I. · Imperiale)»: un testo solo, perché Arcana mostra ogni dato su una riga
  const data = d => {
    if (!d) return '';
    const altre = (mondo.calendari ?? []).map(c => [converti(d, mondo.calendario, c, mondo.lune), c]).filter(([x]) => x).map(([x, c]) => T.convertita(x, d.circa, c));
    return T.calendario.giornoCompleto(d, mondo, postoInSettimana(d, mondo)) + (altre.length ? ` (${altre.join('; ')})` : '');
  };
  const rinvio = id => {
    const v = indice.voci.get(id);
    return v ? {id, nome: nome(v)} : {id: '', nome: T.voceAssente(id)};
  };
  // `quando`: i giorni dell'anno corrente; `avviso`: perché non cade, o altro da sapere
  const anno = mondo.annoCorrente, feste = mondo.festivita ?? [];
  const perMese = anno === null ? [] : festeAnno(feste, anno, mondo);
  const schedeFeste = new Map(feste.map(f => {
    const codice = statoFesta(f, mondo), mesi = perMese.flatMap((x, i) => x.filter(y => y.festa === f).map(y => ({mese: i + 1, tratti: y.tratti})));
    return [f, {
      nome: f.nome.trim() || T.festivita.senzaNome, regola: T.festivita.regola(f, mondo), avviso: codice && T.festivita.stato[codice],
      quando: !perMese.length || codice && !mesi.length ? '' : T.festivita.nellAnnoDi(anno, mesi, mondo),
      descrizione: markdown(f.descrizione), voci: f.voci.map(rinvio),
    }];
  }));
  const giorni = mondo.settimana?.giorni ?? [];
  return {
    titolo: mondo.titolo || T.senzaTitolo,
    descrizione: markdown(mondo.descrizione),
    annoCorrente: mondo.annoCorrente === null ? '' : `${mondo.annoCorrente} ${mondo.era}`.trim(),
    modificato: mondo.modificato,
    settimana: giorni.length ? {nome: mondo.settimana.nome?.trim() || T.calendario.settimana, giorni: giorni.map((g, i) => g.trim() || String(i + 1))} : null,
    festivita: [...schedeFeste.values()],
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
          [T.inizio(v.tipo), data(v.inizio)],
          [T.fine(v.tipo), data(v.fine)],
          [T.etichette, v.etichette.join(', ')],
        ].filter(([, x]) => x),
        secondo: v.secondo.map(rinvio),
        festivita: festeDi(mondo, id).map(f => schedeFeste.get(f)),
        // la frase si compone come prima + altra + dopo
        relazioni: (relazioni.get(id) ?? []).map(r => {
          const l = leggi(r, id), t = l.testo || T.relazioneSenzaTesto;
          return {
            prima: l.frase ? '' : t, altra: rinvio(l.altra), dopo: l.frase ? `${t} ${nome(v)}` : '', verita: verita(r),
            periodo: T.periodo(r.inizio, r.fine, mondo), note: r.note, secondo: r.secondo.map(rinvio),
          };
        }),
      };
    },
  };
}

return {apriMondo};
})();
