/* ---------- Consultazione di un mondo di Orbis Fictus (scheda Mondo) ----------
   Sola lettura: il file del mondo non viene mai scritto e il progetto non sa nulla del collegamento, che vale per questo browser.
   Sta in un database a parte: aggiungerlo a «arcana-narrativa» ne alzerebbe la versione e le copie precedenti dell'app
   non aprirebbero più i progetti. La lettura del formato è in orbis-lettore.js, generato dal repository di Orbis Fictus. */
let orbis = null;      // {pid, nome, handle, testo, versione, peso}: testo è l'ultima copia valida del file
let orbisLetto = null; // orbis.testo già interpretato
let orbisStato = '';   // '', 'permesso', 'errore', 'nonValido'
let orbisMotivo = '', orbisDurevole = true, orbisAperto = false, orbisSel = '', orbisCerca = '', orbisTipo = '';

let orbisDb = null;
async function orbisArchivio(modo, fai) {
  orbisDb ??= new Promise((ok, ko) => {
    const r = indexedDB.open('arcana-narrativa-mondi', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('mondi', {keyPath: 'pid'});
    r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); orbisDb = null; }; ok(r.result); };
    r.onerror = () => { orbisDb = null; ko(r.error); };
  });
  const t = (await orbisDb).transaction('mondi', modo), esito = fai(t.objectStore('mondi'));
  await new Promise((ok, ko) => { t.oncomplete = ok; t.onerror = t.onabort = () => ko(t.error); });
  return esito.result;
}
async function orbisSalva(rec) {
  try { await orbisArchivio('readwrite', s => s.put(rec)); orbisDurevole = true; }
  catch (e) { console.warn('Collegamento al mondo non salvato', e); orbisDurevole = false; }
}
const orbisDimentica = pid => orbisArchivio('readwrite', s => s.delete(pid)).catch(e => console.warn('Collegamento al mondo', e));

// all'apertura di un progetto
async function mostraOrbis() {
  const pid = P.id;
  orbis = orbisLetto = null; orbisStato = orbisMotivo = orbisSel = orbisCerca = orbisTipo = ''; orbisAperto = false; orbisDurevole = true;
  let rec;
  try { rec = await orbisArchivio('readonly', s => s.get(pid)); } catch (e) { console.warn('Collegamento al mondo', e); }
  if (!rec || P?.id !== pid || orbis) return;
  orbis = rec;
  if (!P.voci.length) orbisAperto = true;
  if (vista === 'Mondo') disegna();
  await rileggiOrbis();
}

// senza comando esplicito non chiede permessi e legge il contenuto solo se il file risulta cambiato
let orbisOccupato = false;
async function rileggiOrbis(comando = false) {
  const rec = orbis;
  if (!rec?.handle || orbisOccupato) return;
  orbisOccupato = true;
  let esito = '', motivo = '', nuovo = null, letto = null;
  try {
    let permesso = await rec.handle.queryPermission({mode: 'read'});
    if (permesso !== 'granted' && comando) permesso = await rec.handle.requestPermission({mode: 'read'});
    if (permesso !== 'granted') esito = 'permesso';
    else {
      const f = await rec.handle.getFile();
      if (comando || f.lastModified !== rec.versione || f.size !== rec.peso) {
        const testo = await f.text();
        try { letto = OrbisLettore.apriMondo(testo); nuovo = {testo, versione: f.lastModified, peso: f.size}; }
        catch (e) { esito = 'nonValido'; motivo = e.message; }
      }
    }
  } catch (e) { console.warn('Lettura del mondo', e); esito = 'errore'; }
  orbisOccupato = false;
  if (rec !== orbis) return;
  const cambiato = nuovo || esito !== orbisStato || motivo !== orbisMotivo;
  orbisStato = esito; orbisMotivo = motivo;
  if (nuovo) { Object.assign(rec, nuovo); orbisLetto = letto; await orbisSalva(rec); }
  if (cambiato && rec === orbis) aggiornaOrbis();
}

function fileDaSelettore() {
  return new Promise(ok => {
    const i = document.createElement('input');
    i.type = 'file'; i.accept = '.json,application/json'; i.id = 'orbisFile'; i.hidden = true;
    const fine = f => { i.remove(); ok(f); };
    i.addEventListener('change', () => fine(i.files[0] ?? null));
    i.addEventListener('cancel', () => fine(null));
    document.querySelector('#orbisFile')?.remove();
    document.body.append(i); i.click();
  });
}
async function collegaOrbis() {
  const pid = P.id;
  let handle = null, f;
  try {
    if ('showOpenFilePicker' in window) {
      [handle] = await showOpenFilePicker({types: [{description: 'Mondo di Orbis Fictus', accept: {'application/json': ['.json']}}]});
    }
  } catch (e) {
    if (e.name === 'AbortError') return;
    console.warn('Selettore di file', e); // per esempio in un'anteprima dentro un'altra pagina
  }
  try {
    f = handle ? await handle.getFile() : await fileDaSelettore();
    if (!f) return;
    const testo = await f.text(), letto = OrbisLettore.apriMondo(testo);
    if (P?.id !== pid) return;
    orbis = {pid, nome: f.name, handle, testo, versione: f.lastModified, peso: f.size};
    orbisLetto = letto; orbisStato = orbisMotivo = orbisSel = orbisCerca = orbisTipo = '';
    await orbisSalva(orbis);
  } catch (e) { return void await chiedi(`Impossibile usare ${f ? `«${f.name}»` : 'il file'}: ${e.message}`, {annulla: false}); }
  if (vista === 'Mondo' && P?.id === pid) { disegna(); $('#orbisCerca')?.focus(); }
}
async function scollegaOrbis() {
  const pid = P.id;
  if (!await chiedi('Scollegare il mondo da questo progetto? Il file non viene toccato.')) return;
  await orbisDimentica(pid);
  if (P?.id !== pid) return;
  orbis = orbisLetto = null; orbisStato = orbisMotivo = '';
  disegna(); $('[data-orbis=collega]')?.focus();
}

/* I testi del mondo arrivano da un file qualsiasi: ognuno passa da esc prima di entrare nella pagina. */
const orbisRiga = nodi => nodi.map(n => typeof n === 'string' ? esc(n)
  : n.t === 'a' ? `<a href="${esc(n.href)}" target="_blank" rel="noopener noreferrer">${orbisRiga(n.c)}</a>`
  : n.t === 'b' ? `<strong>${orbisRiga(n.c)}</strong>` : `<em>${orbisRiga(n.c)}</em>`).join('');
const orbisTesto = blocchi => blocchi.map(b => b.t === 'riga' ? '<hr>'
  : b.t === 'ul' || b.t === 'ol' ? `<${b.t}>${b.c.map(x => `<li>${orbisRiga(x)}</li>`).join('')}</${b.t}>`
  : b.t === 'titolo' ? `<h4>${orbisRiga(b.c)}</h4>`
  : b.t === 'citazione' ? `<blockquote>${orbisRiga(b.c)}</blockquote>` : `<p>${orbisRiga(b.c)}</p>`).join('');
const orbisRinvio = x => x.id ? `<button type="button" class="orbis-vai" data-orbis="apri" data-id="${esc(x.id)}">${esc(x.nome)}</button>` : `<span class="mut">${esc(x.nome)}</span>`;
const orbisSegno = t => t ? ` <span class="orbis-segno">${esc(t)}</span>` : '';
const orbisSecondo = l => l.length ? `<div class="mut">Secondo: ${l.map(orbisRinvio).join(', ')}</div>` : '';
// `voci`: mostra anche le voci collegate, che nella scheda di una di loro sarebbero ripetute
const orbisFeste = (feste, voci) => `<ul class="orbis-rel">${feste.map(f => `<li><strong>${esc(f.nome)}</strong>${[f.regola, f.quando].filter(Boolean).map(t => `<div class="mut">${esc(t)}</div>`).join('')}${f.avviso ? `<div class="mut">Da verificare: ${esc(f.avviso)}</div>` : ''}${f.descrizione.length ? `<div class="orbis-testo">${orbisTesto(f.descrizione)}</div>` : ''}${voci && f.voci.length ? `<div class="mut">Voci collegate: ${f.voci.map(orbisRinvio).join(', ')}</div>` : ''}</li>`).join('')}</ul>`;

function orbisTesta() {
  const m = orbisLetto, data = new Date(orbis.versione).toLocaleString('it-IT', {dateStyle: 'medium', timeStyle: 'short'});
  const avvisi = [
    {permesso: 'Il browser chiede di nuovo il permesso di leggere il file: premi «Rileggi».', errore: 'Il file non si può leggere: potrebbe essere stato spostato, rinominato o eliminato.', nonValido: `Il file è cambiato, ma ora non si può usare. ${orbisMotivo}`}[orbisStato],
    orbisStato && 'Intanto resta consultabile l’ultima copia letta.',
    !orbisDurevole && 'Il browser non ha salvato il collegamento: vale finché questa pagina resta aperta.',
    m.escluse && (m.escluse === 1 ? 'Una relazione punta a una voce inesistente e non è mostrata.' : `${m.escluse} relazioni puntano a voci inesistenti e non sono mostrate.`),
    m.correzioni && 'Il file contiene valori non validi, qui ignorati: aprilo in Orbis Fictus per vederli.'
  ].filter(Boolean);
  const descrizione = orbisTesto(m.descrizione);
  return `<h2>${esc(m.titolo)}</h2>
    <p class="mut">${esc([m.conteggio, m.annoCorrente && `anno corrente ${m.annoCorrente}`].filter(Boolean).join(' · '))}<br>${orbis.handle ? 'File' : 'Copia del file'} «${esc(orbis.nome)}», versione del ${esc(data)}. Sola lettura: il mondo si modifica in Orbis Fictus.</p>
    ${avvisi.length ? `<p class="orbis-avviso">${avvisi.map(esc).join(' ')}</p>` : ''}
    ${descrizione ? `<details><summary>Descrizione del mondo</summary><div class="orbis-testo">${descrizione}</div></details>` : ''}
    ${m.settimana || m.festivita.length ? `<details><summary>${[m.settimana && 'Settimana', m.festivita.length && 'Festività'].filter(Boolean).join(' e ').replace('e Festività', 'e festività')}</summary>${m.settimana ? `<p>${esc(m.settimana.nome)}: ${esc(m.settimana.giorni.join(', '))}</p>` : ''}${m.festivita.length ? orbisFeste(m.festivita, true) : ''}</details>` : ''}
    <div class="row">${orbis.handle
      ? '<button type="button" data-orbis="rileggi" data-tip="Rilegge subito il file. Succede già da solo quando torni a questa finestra, se il file è cambiato">Rileggi</button><button type="button" data-orbis="collega" data-tip="Sceglie un altro file .orbis.json">Cambia file</button>'
      : '<button type="button" data-orbis="collega" data-tip="Questo browser non può rileggere il file da solo: sceglilo di nuovo dopo averlo modificato">Scegli di nuovo il file</button>'}<button type="button" data-orbis="scollega" data-tip="Toglie il mondo da questo progetto; il file non viene toccato">Scollega</button></div>`;
}
function orbisElenco() {
  const trovate = orbisLetto.cerca(orbisCerca, orbisTipo), attiva = trovate.some(v => v.id === orbisSel) ? orbisSel : trovate[0]?.id;
  return `<p class="mut" role="status">${trovate.length ? `${trovate.length} ${trovate.length === 1 ? 'voce' : 'voci'}` : 'Nessuna voce trovata'}</p>
    <div class="list orbis-lista">${trovate.map(v => `<button type="button" data-orbis="apri" data-id="${esc(v.id)}" tabindex="${v.id === attiva ? 0 : -1}" ${v.id === orbisSel ? 'class="on" aria-current="true"' : ''}>${esc(v.nome)}${orbisSegno(v.verita)}<small>${esc([v.tipo, v.sintesi].filter(Boolean).join(' · '))}${v.trovatoIn ? ` (${esc(v.trovatoIn)})` : ''}</small></button>`).join('')}</div>`;
}
function orbisScheda() {
  const v = orbisLetto.scheda(orbisSel);
  if (!v) return '<p class="mut">Scegli una voce dall’elenco per consultarla.</p>';
  return `<article class="card"><h2 tabindex="-1">${esc(v.nome)}${orbisSegno(v.verita)}</h2><p class="mut">${esc(v.tipo)}</p>
    ${v.sintesi ? `<p><strong>${esc(v.sintesi)}</strong></p>` : ''}
    ${v.dati.length ? `<dl>${v.dati.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join('')}</dl>` : ''}${orbisSecondo(v.secondo)}
    <div class="orbis-testo">${orbisTesto(v.descrizione)}</div></article>
    <section class="card"><h3>Relazioni</h3>${v.relazioni.length ? `<ul class="orbis-rel">${v.relazioni.map(r => `<li>${esc(r.prima)} ${orbisRinvio(r.altra)} ${esc(r.dopo)}${orbisSegno(r.verita)}${r.periodo || r.note ? `<div class="mut">${esc([r.periodo, r.note].filter(Boolean).join(' · '))}</div>` : ''}${orbisSecondo(r.secondo)}</li>`).join('')}</ul>` : '<p class="mut">Nessuna relazione.</p>'}</section>
    ${v.festivita.length ? `<section class="card"><h3>Festività</h3>${orbisFeste(v.festivita, false)}</section>` : ''}`;
}
function vistaOrbis() {
  if (!orbis) return `<div class="card"><h2>Orbis Fictus</h2><p>Collega un mondo creato con Orbis Fictus per consultarne qui le voci mentre scrivi. È in sola lettura e resta separato dalle voci del progetto.</p>
    <p class="mut">Il collegamento vale per questo browser e non entra nel file del progetto: su un altro dispositivo si sceglie di nuovo il file.</p>
    <button type="button" class="pri" data-orbis="collega" data-tip="Sceglie un file .orbis.json">Collega un mondo</button></div>`;
  try { orbisLetto ??= OrbisLettore.apriMondo(orbis.testo); } catch (e) {
    return `<div class="card"><p>La copia di «${esc(orbis.nome)}» non si può leggere. ${esc(e.message)}</p><div class="row"><button type="button" data-orbis="collega">Scegli di nuovo il file</button><button type="button" data-orbis="scollega">Scollega</button></div></div>`;
  }
  const tipi = [['', 'Tutti i tipi'], ...orbisLetto.tipi];
  if (!tipi.some(([t]) => t === orbisTipo)) orbisTipo = '';
  return `<div class="card" id="orbisTesta">${orbisTesta()}</div><div class="cols"><div>
    <label>Cerca nel mondo<input id="orbisCerca" type="search" autocomplete="off" spellcheck="false" value="${esc(orbisCerca)}"></label>
    <label>Tipo<select id="orbisTipo">${opzioni(tipi, orbisTipo)}</select></label><div id="orbisElenco">${orbisElenco()}</div></div>
    <div id="orbisScheda">${orbisScheda()}</div></div>`;
}
// le due sezioni della scheda Mondo
const orbisSezioni = () => `<div class="row orbis-sezioni" role="group" aria-label="Sezioni della scheda Mondo">${[['', 'Voci del progetto', 'Le voci scritte in questo progetto'], ['1', 'Orbis Fictus', 'Consulta un mondo creato con Orbis Fictus, in sola lettura']].map(([v, t, tip]) => `<button type="button" data-orbis="sezione" data-id="${v}" class="${!!v === orbisAperto ? 'on' : ''}" aria-pressed="${!!v === orbisAperto}" data-tip="${tip}">${t}</button>`).join('')}</div>`;

// il file è cambiato: si ridisegna, senza perdere la ricerca, la posizione nell'elenco né il punto in cui si è con la tastiera
function aggiornaOrbis() {
  if (vista !== 'Mondo' || !orbisAperto) return;
  const el = document.activeElement, zona = el?.closest('#orbisTesta, #orbisElenco, #orbisScheda'), {orbis: azione, id = ''} = el?.dataset ?? {};
  const cerca = el?.id === 'orbisCerca' ? [el.selectionStart, el.selectionEnd] : null, alto = $('.orbis-lista')?.scrollTop ?? 0; // i riquadri aperti restano aperti
  const aperti = [...document.querySelectorAll('#orbisTesta details[open] > summary')].map(x => x.textContent);
  disegna();
  for (const x of document.querySelectorAll('#orbisTesta summary')) if (aperti.includes(x.textContent)) x.parentElement.open = true;
  if ($('.orbis-lista')) $('.orbis-lista').scrollTop = alto;
  if (cerca) { $('#orbisCerca')?.focus({preventScroll: true}); $('#orbisCerca')?.setSelectionRange(...cerca); }
  else if (el?.id === 'orbisTipo') $('#orbisTipo')?.focus({preventScroll: true});
  else if (zona && azione) [...document.querySelectorAll(`#${zona.id} [data-orbis="${azione}"]`)].find(x => (x.dataset.id ?? '') === id)?.focus({preventScroll: true});
}
function apriVoceOrbis(id) {
  orbisSel = id;
  $('#orbisScheda').innerHTML = orbisScheda();
  const voci = [...document.querySelectorAll('.orbis-lista button')], scelta = voci.find(b => b.dataset.id === id);
  for (const b of voci) {
    b.classList.toggle('on', b === scelta);
    if (b === scelta) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    if (scelta) b.tabIndex = b === scelta ? 0 : -1;
  }
  scelta?.scrollIntoView({block: 'nearest'});
  const titolo = $('#orbisScheda h2');
  titolo?.focus({preventScroll: true}); titolo?.scrollIntoView({block: 'nearest'});
}

document.addEventListener('click', async e => {
  const b = e.target.closest('button[data-orbis]');
  if (!b) return;
  const {orbis: azione, id} = b.dataset;
  if (azione === 'apri') apriVoceOrbis(id);
  else if (azione === 'sezione') { orbisAperto = !!id; disegna(); $(`.orbis-sezioni [data-id="${id}"]`).focus(); }
  else if (azione === 'collega') await collegaOrbis();
  else if (azione === 'rileggi') await rileggiOrbis(true);
  else if (azione === 'scollega') await scollegaOrbis();
});
document.addEventListener('input', e => {
  if (e.target.id === 'orbisCerca') orbisCerca = e.target.value;
  else if (e.target.id === 'orbisTipo') orbisTipo = e.target.value;
  else return;
  $('#orbisElenco').innerHTML = orbisElenco();
});
document.addEventListener('keydown', e => {
  const voci = () => [...document.querySelectorAll('.orbis-lista button')];
  if (e.target.id === 'orbisCerca' && e.key === 'ArrowDown') { const v = voci()[0]; if (v) { e.preventDefault(); v.focus(); } return; }
  if (!e.target.closest?.('.orbis-lista')) return;
  const l = voci(), i = l.indexOf(e.target), n = {ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: l.length - 1}[e.key];
  if (n === undefined) return;
  e.preventDefault();
  if (n < 0) $('#orbisCerca').focus(); else l[Math.min(n, l.length - 1)].focus();
});
addEventListener('focus', () => rileggiOrbis());
document.addEventListener('visibilitychange', () => { if (!document.hidden) rileggiOrbis(); });
