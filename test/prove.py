#!/usr/bin/env python3
"""Prove automatiche sull'app generata in docs/. GPL-3.0-or-later.

Uso:  python3 build.py && python3 test/prove.py
Richiede Playwright con Chromium:  pip install playwright && playwright install chromium"""
import functools, http.server, json, socketserver, sys, tempfile, threading, time, traceback
from pathlib import Path
from playwright.sync_api import sync_playwright

DOCS = Path(__file__).resolve().parent.parent / 'docs'

# il selettore di file del sistema non è pilotabile: si usa un file nell'archivio privato del browser
SELETTORE_FINTO = """
window.showOpenFilePicker = async () => [await (await navigator.storage.getDirectory()).getFileHandle('prova.json')];
window.showSaveFilePicker = async () => (await navigator.storage.getDirectory()).getFileHandle('prova.json', {create: true});
FileSystemHandle.prototype.queryPermission = async () => localStorage.getItem('perm') || 'granted';
FileSystemHandle.prototype.requestPermission = async () => { localStorage.setItem('perm', 'granted'); return 'granted'; };
"""
LEGGI = "async () => (await (await (await navigator.storage.getDirectory()).getFileHandle('prova.json')).getFile()).text()"
SCRIVI = """async t => { const h = await (await navigator.storage.getDirectory()).getFileHandle('prova.json');
  const w = await h.createWritable(); await w.write(t); await w.close(); }"""


class Muto(http.server.SimpleHTTPRequestHandler):
    # connessione tenuta aperta: su alcuni PC Windows, se il server la chiude subito dopo l'invio, la pagina resta bloccata
    protocol_version = 'HTTP/1.1'

    def log_message(self, *a):
        pass

    def copyfile(self, origine, uscita):
        # la pagina (4 MB) si invia a blocchi
        while blocco := origine.read(65536):
            uscita.write(blocco)
            time.sleep(0.002)


def dal_menu(g, scelta):
    g.click('#apriMenu')
    g.click(scelta)


def scheda(g, nome):
    g.click(f'#nav button[data-id={nome}]')


def schede(g):
    return g.locator('#nav button').all_inner_texts()


def salvato(g):
    g.wait_for_timeout(900)


def importa(g, dati):
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False, encoding='utf-8') as f:
        json.dump(dati, f)
    g.set_input_files('#file', f.name)
    g.wait_for_timeout(700)


def nuova_scena(g, testo):
    scheda(g, 'Scene')
    g.click('[data-a=aggiungiS]')
    g.fill('textarea[data-k=testo]', testo)


def prova_avvio(g):
    assert schede(g) == ['Progetto', 'Trama', 'Scene', 'Personaggi', 'Lettura', 'Controlli']
    for nome in schede(g):
        scheda(g, nome)
        assert g.inner_text('#main').strip(), nome


def prova_persistenza(g):
    nuova_scena(g, "L'alba arrivò **tardi**.")
    g.reload()
    scheda(g, 'Scene')
    assert g.input_value('textarea[data-k=testo]') == "L'alba arrivò **tardi**."
    scheda(g, 'Lettura')
    assert g.locator('.resa strong').inner_text() == 'tardi'


def prova_esportazioni(g):
    nuova_scena(g, 'Testo di prova.')
    with g.expect_download() as d:
        dal_menu(g, '[data-a=md]')
    assert 'Testo di prova.' in Path(d.value.path()).read_text(encoding='utf-8')
    with g.expect_download() as d:
        dal_menu(g, '[data-a=docx]')
    import zipfile, re
    z = zipfile.ZipFile(d.value.path())
    assert z.testzip() is None
    doc = z.read('word/document.xml').decode('utf-8')
    assert 'Testo di prova.' in doc and 'word/styles.xml' in z.namelist()
    with g.expect_download() as d:
        g.click('[data-a=esporta]')
    dati = json.loads(Path(d.value.path()).read_text(encoding='utf-8'))
    assert dati['formato'] == 'arcana-narrativa' and dati['scene'][0]['testo'] == 'Testo di prova.'


def prova_docx_e_cartelle(g):
    nuova_scena(g, '# Titolo\n"Ciao" disse **lui** e *lei* & <u>sotto</u>.\n* * *\nFine == rimasta.')
    assert g.inner_text('#contaB') == '58' or int(g.inner_text('#contaB').replace('.', '')) > 40
    assert g.inner_text('#contaC') == '0,0'
    with g.expect_download() as d:
        dal_menu(g, '[data-a=docx]')
    import zipfile
    doc = zipfile.ZipFile(d.value.path()).read('word/document.xml').decode('utf-8')
    for atteso in ['Heading2', '“Ciao”', '<w:b/>', '<w:i/>', '<w:u w:val="single"/>', '&amp;', 'Stacco']:
        assert atteso in doc, (atteso, doc[-900:])
    assert '**' not in doc and '==' in doc  # il «==» isolato resta testo


def prova_genere(g):
    scheda(g, 'Progetto')
    assert g.locator('#generi option').count() >= 10
    g.fill('[data-k=genere]', 'Giallo storico')
    g.reload(); scheda(g, 'Progetto')
    assert g.input_value('[data-k=genere]') == 'Giallo storico'


def prova_suggerimenti(g):
    for b in g.locator('header button').all():
        assert b.get_attribute('data-tip'), b.inner_text()
        assert not b.get_attribute('title')
    g.click('#apriMenu')
    g.hover('[data-a=md]')
    g.wait_for_selector('#tip', state='visible')
    assert 'Markdown' in g.inner_text('#tip')
    g.mouse.move(600, 500)
    g.wait_for_selector('#tip', state='hidden')
    nuova_scena(g, 'x')
    g.hover('.info')
    g.wait_for_selector('#tip', state='visible')
    assert 'indicatori di formato' in g.inner_text('#tip')


def prova_lettura_navigazione(g):
    for i in range(4):
        nuova_scena(g, ('Riga lunga. ' * 400) + str(i))
    scheda(g, 'Lettura')
    for b in g.locator('#main button').all():
        if b.is_visible() and b.get_attribute('data-a') != 'vista':
            assert b.get_attribute('data-tip') or b.get_attribute('data-nav'), b.inner_text()
    n = g.locator('article.pezzo').count()
    assert n >= 4
    g.click('[data-nav=fine]'); g.wait_for_timeout(300)
    assert g.evaluate('scrollY + innerHeight >= document.documentElement.scrollHeight - 2')
    g.click('[data-nav=inizio]'); g.wait_for_timeout(300)
    assert g.evaluate('scrollY') == 0
    def cima(k):
        return g.evaluate(f"document.querySelectorAll('article.pezzo')[{k}].getBoundingClientRect().top")
    g.click('[data-nav=succ]'); g.wait_for_timeout(300)   # dal titolo si va alla prima scena
    assert abs(cima(0)) < 12, cima(0)
    g.click('[data-nav=succ]'); g.wait_for_timeout(300)
    assert abs(cima(1)) < 12, cima(1)
    g.click('[data-nav=succ]'); g.wait_for_timeout(300)
    assert abs(cima(2)) < 12, cima(2)
    g.click('[data-nav=prec]'); g.wait_for_timeout(300)
    assert abs(cima(1)) < 12, cima(1)
    assert g.is_visible('[data-nav=prec]')


def prova_indice_e_suggerimenti(g):
    # racconto: indice piatto, senza capitoli
    for i in range(3):
        nuova_scena(g, ('Testo lungo. ' * 300) + str(i))
    scheda(g, 'Lettura')
    g.set_viewport_size({'width': 1400, 'height': 800})
    assert g.locator('.ind-s').count() == 3 and g.locator('.ind-c').count() == 0
    assert g.is_visible('.ind-s >> nth=2')
    g.click('.ind-s >> nth=2'); g.wait_for_timeout(300)
    assert abs(g.evaluate("document.querySelectorAll('article.pezzo')[2].getBoundingClientRect().top")) < 12
    assert 'on' in g.get_attribute('.ind-s >> nth=2', 'class')
    # romanzo con capitoli
    scheda(g, 'Progetto')
    g.click('[data-a=aggiungiCapitolo]'); g.click('[data-a=aggiungiCapitolo]')
    scheda(g, 'Scene')
    caps = g.locator('select[data-k=capitolo] option').all_inner_texts()
    assert len(caps) == 3, caps
    for i, c in enumerate([1, 1, 2]):
        g.click(f'#main button[data-a=selS] >> nth={i}')
        g.select_option('select[data-k=capitolo]', index=c)
    scheda(g, 'Lettura')
    assert g.locator('details.ind-c').count() == 2
    assert g.locator('details.ind-c[open]').count() <= 2
    g.click('details.ind-c >> nth=0 >> summary >> .ind-t'); g.wait_for_timeout(300)
    assert abs(g.evaluate("document.querySelectorAll('h3.capitolo')[0].getBoundingClientRect().top")) < 12
    # suggerimenti su schede, azioni e dentro una finestra modale
    g.evaluate('scrollTo(0, 0)'); g.wait_for_timeout(300)   # lo scorrimento nasconde i suggerimenti: si aspetta che finisca
    for testo in ('Trama', 'Lettura'):
        bb = g.locator(f'#nav >> text={testo}').bounding_box(); g.mouse.move(5, 5); g.mouse.move(bb['x'] + 5, bb['y'] + 5)
        g.wait_for_selector('#tip', state='visible'); g.mouse.move(5, 300); g.wait_for_selector('#tip', state='hidden')
    g.click('#apriGuida'); g.wait_for_selector('#guida[open]')
    bb = g.locator('#chiudiGuida').bounding_box(); g.mouse.move(bb['x'] + 5, bb['y'] + 5)
    g.wait_for_selector('#tip', state='visible')
    assert g.evaluate("document.elementFromPoint(%d, %d) !== null" % (bb['x'] + 5, bb['y'] + 5))
    g.keyboard.press('Escape')


def prova_apostrofi_in_lettura(g):
    nuova_scena(g, "Dell'alba.")
    g.fill('input[data-k=titolo]', "L'alba dell'eroe")
    scheda(g, 'Lettura')
    assert "'" not in g.inner_text('article.pezzo .barra .titolo')
    assert "’" in g.inner_text('article.pezzo .barra .titolo')
    assert "'" not in g.inner_text('.ind-s >> nth=0')
    assert "'" not in g.inner_text('article.pezzo p')


def prova_scene_del_personaggio(g):
    scheda(g, 'Personaggi')
    g.click('[data-a=aggiungiP]'); g.fill('input[data-k=nome]', 'Elena')
    for t in ('Prima', 'Seconda', 'Terza'):
        nuova_scena(g, t)
    scheda(g, 'Scene')
    g.click('#main button[data-a=selS] >> nth=0')
    g.check('input[data-k=presenti] >> nth=0')
    g.click('#main button[data-a=selS] >> nth=2')
    g.check('input[data-k=presenti] >> nth=0')
    scheda(g, 'Personaggi')
    assert 'Presente in 2 scene' in g.inner_text('.scene-di summary')
    g.click('.scene-di summary')
    assert g.locator('.scene-di li').count() == 2
    g.click('.scene-di .vai-scena >> nth=1')
    assert g.locator('textarea[data-k=testo]').count() == 1


def prova_importa_testo(g):
    # funzione di divisione, provata direttamente
    d = lambda t, m, u=False: g.evaluate('([t, m, u]) => dividiTesto(t, m, u)', [t, m, u])
    r = d('Uno.\nDue.\n\n* * *\nTre.\n---\nQuattro.', 'stacchi')
    assert [x['testo'] for x in r['scene']] == ['Uno.\nDue.', 'Tre.', 'Quattro.'], r
    r = d('Intro\n# Primo\nA\n## Sotto\nB\n# Secondo\nC', 'h1')
    assert [x['titolo'] for x in r['scene']] == ['', 'Primo', 'Secondo'] and '## Sotto' in r['scene'][1]['testo'], r
    r = d('# Cap uno\nA\n***\nB\n# Cap due\nC', 'capitoli')
    assert r['capitoli'] == ['Cap uno', 'Cap due'] and [x['cap'] for x in r['scene']] == ['Cap uno', 'Cap uno', 'Cap due'], r
    r = d('riga a\nriga b\n\nnuovo par\nsegue', 'unica', True)
    assert r['scene'][0]['testo'] == 'riga a riga b\n\nnuovo par segue', r
    assert d('\ufeff  \n\n', 'stacchi')['scene'] == []
    # dialogo: romanzo con capitoli
    scheda(g, 'Progetto')
    g.click('[data-a=importaTesto]'); g.wait_for_selector('#importaTesto[open]')
    g.fill('#itTesto', '# Alfa\nPrima scena.\n* * *\nSeconda scena.\n# Beta\nTerza scena.')
    g.select_option('#itModo', 'capitoli')
    assert 'aggiunte 3 scene e 2 capitoli' in g.inner_text('#itAnteprima'), g.inner_text('#itAnteprima')
    g.click('#itOk'); g.wait_for_timeout(500)
    scheda(g, 'Lettura')
    assert g.locator('article.pezzo').count() == 3 and g.locator('h3.capitolo').count() == 2
    assert 'Terza scena.' in g.inner_text('.libro')
    # file
    scheda(g, 'Progetto')
    g.click('[data-a=importaTesto]')
    with tempfile.NamedTemporaryFile('w', suffix='.txt', delete=False, encoding='cp1252') as f:
        f.write('Perché sì.\n* * *\nCosì è.')
    g.set_input_files('#itInput', f.name)
    g.wait_for_function("document.querySelector('#itTesto').value.length > 0")
    assert 'Perché' in g.input_value('#itTesto') and 'Così' in g.input_value('#itTesto')
    g.click('#itOk'); g.wait_for_timeout(400)
    scheda(g, 'Scene')
    assert g.locator('#main button[data-a=selS]').count() == 5


def prova_stampa(g):
    for i in range(2):
        nuova_scena(g, f'Testo della scena {i}. ' * 20)
    scheda(g, 'Progetto')
    g.evaluate("dispatchEvent(new Event('beforeprint'))")
    assert g.locator('article.pezzo').count() == 2
    g.evaluate("dispatchEvent(new Event('afterprint'))")
    assert g.locator('#main .card').count() >= 1 and g.locator('article.pezzo').count() == 0
    scheda(g, 'Lettura')
    g.emulate_media(media='print')
    for sel in ('header', '#nav', '.indice', '.barra-nav', '.pezzo > .barra', 'footer'):
        assert not g.locator(sel).first.is_visible(), sel
    assert g.locator('.resa').first.is_visible()
    pdf = Path(tempfile.mkdtemp()) / 'prova.pdf'
    g.pdf(path=str(pdf))
    dati = pdf.read_bytes()
    assert dati.startswith(b'%PDF') and len(dati) > 2000


def prova_ortografia(g):
    nuova_scena(g, 'Elwyndra cavalcava.')
    assert g.evaluate("document.querySelector('textarea[data-k=testo]').spellcheck") is True
    assert g.evaluate("document.querySelector('textarea[data-k=testo]').lang") == 'it'
    g.click('[data-ort]')
    assert g.evaluate("document.querySelector('textarea[data-k=testo]').spellcheck") is False
    g.reload(); scheda(g, 'Scene')
    assert g.evaluate("document.querySelector('textarea[data-k=testo]').spellcheck") is False
    assert 'no' in g.inner_text('[data-ort]')


def prova_annulla_eliminazione(g):
    nuova_scena(g, 'Prima.')
    nuova_scena(g, 'Seconda.')
    scheda(g, 'Scene')
    g.click('#main button[data-a=togli][data-o=sc]')
    g.click('dialog[open] button[value=si]')
    g.wait_for_selector('#annulla', state='visible')
    assert g.locator('#main button[data-a=selS]').count() == 1
    g.click('#annullaBtn')
    assert g.locator('#main button[data-a=selS]').count() == 2
    assert g.is_hidden('#annulla')
    # dopo un'altra modifica l'annullamento non è più offerto
    g.click('#main button[data-a=togli][data-o=sc]')
    g.click('dialog[open] button[value=si]')
    g.wait_for_selector('#annulla', state='visible')
    g.fill('textarea[data-k=testo]', 'Cambiata.')
    assert g.is_hidden('#annulla')


def prova_statistiche(g):
    nuova_scena(g, ' '.join(['parola'] * 50))
    g.wait_for_timeout(700)
    scheda(g, 'Progetto')
    assert 'Oggi: 50' in ' '.join(g.inner_text('#stat').split()), g.inner_text('#stat')
    g.fill('[data-k=obiettivoGiorno]', '200')
    assert g.locator('#stat progress').count() >= 1
    assert 'di 200' in g.inner_text('#stat')
    scheda(g, 'Scene')
    g.fill('textarea[data-k=testo]', ' '.join(['parola'] * 20))   # cancellare riduce, mai sotto zero
    g.wait_for_timeout(700)
    scheda(g, 'Progetto')
    assert 'Oggi: 20' in g.inner_text('#stat').replace('\n', ' ')
    g.reload(); scheda(g, 'Progetto')
    assert 'Oggi: 20' in g.inner_text('#stat').replace('\n', ' ')


def prova_archivio_durevole(g):
    g.evaluate("window.__persist = 0; navigator.storage.persist = async () => { window.__persist++; return true; }")
    nuova_scena(g, 'Testo.')
    g.wait_for_timeout(900)
    nuova_scena(g, 'Altro testo.')
    g.wait_for_timeout(900)
    assert g.evaluate('window.__persist') == 1


def vista_crono(g, quale):
    g.click(f'[data-a=cronoVista][data-id={quale}]')


def prova_cronologia(g):
    scheda(g, 'Progetto')
    assert 'Cronologia' not in schede(g) and 'Mondo' not in schede(g)
    g.check('[data-av=cronologia]'); g.check('[data-av=mondo]')
    assert 'Cronologia' in schede(g) and 'Mondo' in schede(g)
    for t in ('Uno', 'Due', 'Tre'):
        nuova_scena(g, t)
        g.fill('input[data-k=titolo]', t)
    scheda(g, 'Scene')
    quando = {0: '14/03/1894 21:30', 1: '13 marzo 1894', 2: ''}
    for i, q in quando.items():
        g.click(f'#main button[data-a=selS] >> nth={i}')
        g.fill('input[data-k=quando]', q)
    scheda(g, 'Cronologia'); vista_crono(g, 'date')
    def ordine():
        return [' '.join(t.split()) for t in g.locator('#cronoLista button[data-a=selC]').all_inner_texts()]
    o = ordine()
    assert [x.split('Scena')[1].split()[0] for x in o] == ['2', '1', '3'], o
    assert 'Senza data' in g.inner_text('#cronoLista')
    # fatto fuori scena, prima di tutto; l'elenco si riordina mentre si scrive
    g.click('[data-a=aggiungiEv]')
    g.fill('input[data-k=titolo]', 'Il delitto')
    g.fill('input[data-k=quando]', '12/03/1894 23:00')
    assert ordine()[0].startswith('12/03/1894 23:00 · Fatto'), ordine()
    g.fill('input[data-k=quando]', '15-03-1894')   # formato non riconosciuto: finisce dopo le date
    g.fill('input[data-k=quando]', '1894-03-20')
    assert [x for x in ordine() if 'Fatto' in x][0].startswith('1894-03-20')
    assert ordine().index([x for x in ordine() if 'Fatto' in x][0]) == 2, ordine()
    # ordine naturale per i testi
    d = lambda q: g.evaluate('q => chiaveQuando(q)', q)
    assert d('Giorno 3')['r'] == 1 and d('')['r'] == 2 and d('1 gennaio 1900')['k'].startswith('1900-01-01')
    assert g.evaluate("['Giorno 10', 'Giorno 2'].sort((a, b) => confrontaQuando(chiaveQuando(a), chiaveQuando(b)))") == ['Giorno 2', 'Giorno 10']
    # eliminazione e annulla
    g.click('#main button[data-a=togli][data-o=ev]'); g.click('dialog[open] button[value=si]')
    assert not any('Fatto' in x for x in ordine())
    g.click('#annullaBtn')
    assert any('Fatto' in x for x in ordine())
    # Mondo
    scheda(g, 'Mondo')
    g.click('[data-a=aggiungiVc]')
    g.fill('input[data-k=nome]', 'Il Velo')
    g.fill('input[data-k=categoria]', 'Magia')
    g.fill('textarea[data-k=descrizione]', 'Il confine tra i mondi.')
    g.click('[data-a=aggiungiVc]')
    g.fill('input[data-k=nome]', 'Casata Orsini')
    g.fill('input[data-k=categoria]', 'Fazione')
    g.reload(); scheda(g, 'Mondo')
    testo = g.inner_text('.cols .list')
    assert 'Magia' in testo and 'Fazione' in testo and 'Il Velo' in testo
    g.click('.cols .list button:has-text("Il Velo")')
    assert g.input_value('textarea[data-k=descrizione]') == 'Il confine tra i mondi.'


def progetto_fabula(**altro):
    # delitto(1) raccontato per ultimo, arresto(5) anticipato all'inizio, fuga(2) mai raccontata
    return {'formato': 'arcana-narrativa', 'schemaDati': 1, 'id': 'fab', 'titolo': 'F', 'tipo': 'racconto',
            'scene': [{'id': f's{i}', 'titolo': f'Scena {c}', 'sintesi': f'Sintesi {c}', 'testo': 'x'} for i, c in enumerate('ABCD', 1)],
            'eventi': [{'id': 'delitto', 'titolo': 'Il delitto', 'nota': 'Col candelabro.', 'scene': ['s4']},
                       {'id': 'fuga', 'titolo': 'La fuga', 'scene': []},
                       {'id': 'indagine', 'titolo': 'Indagine', 'scene': ['s2']},
                       {'id': 'sospetto', 'titolo': 'Sospetto', 'scene': ['s3', 's4']},
                       {'id': 'arresto', 'titolo': 'Arresto', 'scene': ['s1']}], **altro}


def fatti(g):
    return g.evaluate('P.eventi.map(e => e.titolo)')


def prova_fabula_scheda(g):
    nuova_scena(g, 'Uno.'); g.fill('input[data-k=titolo]', 'Il ballo')
    nuova_scena(g, 'Due.'); g.fill('input[data-k=titolo]', 'Il ricordo')
    assert g.locator('.fatti').count() == 0
    scheda(g, 'Progetto'); g.check('[data-av=cronologia]'); scheda(g, 'Cronologia')
    for t in ('Terzo', 'Primo', 'Secondo'):
        g.click('[data-a=aggiungiEv]'); g.fill('#main input[data-k=titolo]', t)
    g.select_option('#evDopo', label='2. Primo'); assert fatti(g) == ['Terzo', 'Primo', 'Secondo']
    g.select_option('#evDopo', ''); assert fatti(g) == ['Secondo', 'Terzo', 'Primo']
    assert g.evaluate('document.activeElement.id') == 'evDopo'
    g.click('#cronoLista button:has-text("Primo")'); g.click('#main .card [data-a=su]'); g.click('#main .card [data-a=su]')
    assert fatti(g) == ['Primo', 'Secondo', 'Terzo']
    assert '1. Primo' in g.inner_text('#cronoLista') and 'non raccontato' in g.inner_text('#cronoLista')
    # più scene per lo stesso fatto; l'elenco si aggiorna subito
    g.check('#main .elenco-spunte input >> nth=1'); g.check('#main .elenco-spunte input >> nth=0')
    assert 'scene 1, 2' in g.inner_text('#cronoLista button >> nth=0')
    g.fill('#main textarea[data-k=nota]', 'La verità.')
    # dalla scheda Scene
    scheda(g, 'Scene'); g.click('#main [data-a=selS] >> nth=0')
    assert g.locator('.fatti input:checked').count() == 1
    g.check('.fatti input >> nth=2'); assert g.evaluate('P.eventi[2].scene') == [g.evaluate('P.scene[0].id')]
    g.click('[data-a=fattoInScena]')
    assert g.locator('#main .elenco-spunte input:checked').count() == 1 and g.evaluate('P.eventi.length') == 4
    salvato(g); atteso = g.evaluate('P.eventi')
    with g.expect_download() as d:
        g.click('[data-a=esporta]')
    dati = json.loads(Path(d.value.path()).read_text(encoding='utf-8'))
    g.reload(); assert g.evaluate('P.eventi') == atteso
    importa(g, {**dati, 'id': 'altro'}); assert g.evaluate('P.eventi') == atteso


def prova_fabula_dalle_scene_e_date(g):
    importa(g, progetto_fabula(eventi=[], avanzate={'cronologia': True}))
    scheda(g, 'Cronologia'); g.click('[data-a=fattiDaScene]')
    assert g.evaluate('P.eventi.map(e => [e.titolo, e.nota, e.scene])') == [[f'Scena {c}', f'Sintesi {c}', [f's{i}']] for i, c in enumerate('ABCD', 1)]
    assert g.locator('[data-a=fattiDaScene]').count() == 0
    g.click('#annullaBtn'); assert fatti(g) == []
    g.click('[data-a=fattiDaScene]'); assert g.locator('#dateContrarie').count() == 0
    for i, q in ((0, '14/03/1894'), (2, '12/03/1894 23:00')):
        g.click(f'#cronoLista [data-a=selC] >> nth={i}'); g.fill('#main input[data-k=quando]', q)
    assert 'il 1 ha una data successiva al 3' in g.inner_text('#dateContrarie')
    assert 'Fabula: ordine dei fatti diverso dalle date' in dict(g.evaluate('controlli()'))
    g.click('[data-a=ordinaFatti]')   # chi non ha data segue il fatto che lo precede
    assert fatti(g) == ['Scena C', 'Scena D', 'Scena A', 'Scena B'] and g.locator('#dateContrarie').count() == 0
    g.click('#annullaBtn'); assert fatti(g)[0] == 'Scena A'
    # stesso giorno, ora indicata in uno solo: nessuna contraddizione
    g.evaluate("() => { P.eventi[0].quando = '12/03/1894 23:00'; P.eventi[2].quando = '12/03/1894'; }")
    assert g.evaluate('dateContrarie()') is None


def prova_fabula_e_intreccio(g):
    importa(g, progetto_fabula())
    assert 'Cronologia' in schede(g)
    tipi = lambda: [(x['s'], x['n'], x['tipo']) for x in g.evaluate('intreccio()')]
    assert tipi() == [('s1', 4, 'anticipa'), ('s2', 2, 'linea'), ('s3', 3, 'linea'), ('s4', 0, 'torna'), ('s4', 3, 'riprende')], tipi()
    scheda(g, 'Cronologia'); vista_crono(g, 'confronto')
    assert g.locator('.confronto line').count() == 5
    s = g.locator('.confronto .cf-col >> nth=1').locator('button').all_inner_texts()
    assert 'anticipa: 5' in s[0] and 'fatto 3' in s[1] and 'torna indietro: 1' in s[3] and 'riprende: 4' in s[3], s
    # le linee partono dal centro delle righe: l'ultima riga è alla stessa altezza nell'elenco e nel disegno
    scarto = g.evaluate("""() => { const r = [...document.querySelectorAll('.cf-col')[0].children].at(-1).getBoundingClientRect(), s = document.querySelector('.confronto > svg').getBoundingClientRect();
        return Math.abs((r.top + r.bottom) / 2 - (s.top + s.height * (P.eventi.length - .5) / P.eventi.length)); }""")
    assert scarto < 2, scarto
    assert 'non raccontato' in g.inner_text('.cf-col .vuoto')
    assert dict(g.evaluate('controlli()'))['Fatti della fabula non raccontati in nessuna scena'] == '2. La fuga'
    # un clic porta al fatto, l'altro alla scena
    g.click('.cf-col button:has-text("Il delitto")'); assert g.input_value('#main textarea[data-k=nota]') == 'Col candelabro.'
    vista_crono(g, 'confronto'); g.click('.cf-col button:has-text("Scena B")')
    assert g.input_value('#main input[data-k=titolo]') == 'Scena B'
    # racconto nell'ordine dei fatti, e flashback con due soli fatti
    g.evaluate("() => P.eventi.forEach((e, i) => e.scene = i < 4 ? [P.scene[i].id] : [])")
    assert {x[2] for x in tipi()} == {'linea'}
    g.evaluate("() => P.eventi.forEach((e, i) => e.scene = i < 2 ? [P.scene[1 - i].id] : [])")
    assert [x[2] for x in tipi()] == ['linea', 'torna']


def prova_fabula_eliminazioni_e_ricerca(g):
    importa(g, progetto_fabula())
    scheda(g, 'Scene'); g.click('[data-a=selS][data-id=s4]'); conferma_eliminazione(g, 'sc')
    assert g.evaluate('[P.eventi[0].scene, P.eventi[3].scene]') == [[], ['s3']]
    g.click('#annullaBtn'); assert g.evaluate('P.eventi[3].scene') == ['s3', 's4']
    scheda(g, 'Cronologia'); vista_crono(g, 'confronto')
    scheda(g, 'Progetto'); g.uncheck('[data-av=cronologia]')
    assert not any('abula' in t for t, _ in g.evaluate('controlli()'))
    g.click('#apriCerca'); g.check('#ctutto'); g.fill('#cq', 'candelabro'); g.click('[data-vai]')
    assert 'Cronologia' in schede(g) and g.evaluate('getSelection().toString()') == 'candelabro'


def prova_fabula_dati_vecchi_e_schermo_stretto(g):
    # fino alla 1.13: una sola «scena», ordine deciso dalla data
    importa(g, progetto_fabula(id='v113', eventi=[{'id': 'b', 'titolo': 'B', 'quando': '2/1/1900', 'scena': 's2', 'nota': 'n'}, {'id': 'a', 'titolo': 'A', 'quando': '1/1/1900', 'scena': ''}]))
    assert g.evaluate('P.eventi') == [{'id': 'a', 'titolo': 'A', 'quando': '1/1/1900', 'nota': '', 'scene': []}, {'id': 'b', 'titolo': 'B', 'quando': '2/1/1900', 'nota': 'n', 'scene': ['s2']}]
    dati = progetto_fabula(id='stretto')
    dati['eventi'][0]['titolo'] = dati['scene'][0]['titolo'] = 'parolalunghissima' * 8
    dati['eventi'].append({'id': 'rotto', 'titolo': 3, 'scene': ['manca', 7]})
    importa(g, dati); assert g.evaluate('P.eventi[5]') == {'id': 'rotto', 'titolo': '', 'quando': '', 'nota': '', 'scene': ['manca']}
    for larghezza in (390, 320):
        g.set_viewport_size({'width': larghezza, 'height': 800})
        scheda(g, 'Cronologia')
        for v in ('confronto', 'date', 'fabula'):
            vista_crono(g, v); assert g.evaluate('document.documentElement.scrollWidth - innerWidth') <= 0, (larghezza, v)
        g.click('#cronoLista [data-a=selC] >> nth=0'); assert g.evaluate('document.documentElement.scrollWidth - innerWidth') <= 0, larghezza
        scheda(g, 'Scene'); assert g.evaluate('document.documentElement.scrollWidth - innerWidth') <= 0, larghezza


def prova_cronologia_dati_vecchi(g):
    base = {'formato': 'arcana-narrativa', 'schemaDati': 1, 'id': 'vecchio', 'titolo': 'V', 'estese': True,
            'luoghi': [{'id': 'l1', 'nome': 'Sala'}], 'scene': [{'id': 's1', 'titolo': 'A', 'testo': 'x'}]}
    importa(g, base)
    av = g.evaluate('() => P.avanzate')
    assert av == {'luoghi': True, 'oggetti': True, 'relazioni': True, 'cronologia': False, 'mondo': False, 'discorsi': False, 'fili': False, 'dialogo': False}, av
    assert g.evaluate('() => P.eventi.length + P.voci.length + (P.scene[0].quando === "" ? 0 : 1)') == 0
    base2 = {**base, 'id': 'nuovo', 'estese': False, 'scene': [{'id': 's1', 'titolo': 'A', 'testo': 'x', 'quando': '1 maggio 1900'}], 'voci': [{'id': 'v1', 'nome': 'N'}]}
    importa(g, base2)
    av = g.evaluate('() => P.avanzate')
    assert av['cronologia'] is True and av['mondo'] is True and av['luoghi'] is False, av


def prova_dati_vecchi(g):
    importa(g, {'formato': 'arcana-narrativa', 'schemaDati': 1, 'id': 'vecchio', 'titolo': 'Vecchio',
                'personaggi': [{'id': 'c', 'nome': 'Cugino'}], 'luoghi': [{'id': 'l', 'nome': 'Poligono'}],
                'scene': [{'id': 's', 'testo': 'Prima.'}],
                'movimenti': [{'luogo': 'l', 'personaggi': ['c'], 'quando': 'lunedì'}]})
    assert 'Relazioni' in schede(g)
    scheda(g, 'Relazioni')
    assert g.input_value('.rel [data-k=rel]') == 'si trova in'
    assert g.input_value('.rel [data-k=note]') == 'lunedì'


def prova_schemi(g):
    for chiave, quante in (('propp', 31), ('gatto', 15), ('cerchio', 8), ('wells', 7), ('kisho', 4), ('libera', 0)):
        scheda(g, 'Trama')
        g.select_option('#schema', chiave)
        g.wait_for_timeout(150)
        if g.locator('dialog[open] button[value=si]').count():
            g.click('dialog[open] button[value=si]')
        assert g.locator('input[data-o=ta]').count() == quante, chiave


def prova_sinonimi(g):
    nuova_scena(g, 'felice')
    g.click('.fmt [data-sin]')
    g.wait_for_selector('#esitoSin h3')
    g.click('#esitoSin [data-voce=infelice] >> nth=0')
    assert g.input_value('textarea[data-k=testo]') == 'infelice'


def prova_relazioni(g):
    importa(g, {'formato': 'arcana-narrativa', 'schemaDati': 1, 'titolo': 'Giallo',
                'personaggi': [{'id': 'e', 'nome': 'Ettore'}], 'oggetti': [{'id': 'p', 'nome': 'Pistola'}],
                'luoghi': [{'id': 'c', 'nome': 'Cassetto'}, {'id': 'g', 'nome': 'Poligono'}],
                'relazioni': [{'a': 'p', 'rel': 'si trova in', 'b': 'c'}, {'a': 'e', 'rel': 'porta con sé', 'b': 'p'},
                              {'a': 'e', 'rel': 'si trova in', 'b': 'g'}]})
    scheda(g, 'Relazioni')
    g.locator('#main details summary').click()
    assert 'con Ettore (Poligono)' in g.locator('table.pos').inner_text()
    voci = g.locator('.rel >> nth=0').locator('[data-k=rel] option').all_inner_texts()
    assert 'si trova in' in voci and 'coniuge di' not in voci


def prova_luoghi_gruppi(g):
    importa(g, {'formato': 'arcana-narrativa', 'schemaDati': 1, 'titolo': 'Mappa', 'luoghi': [
        {'id': 'it', 'nome': 'Italia', 'tipo': 'Paese'}, {'id': 'ro', 'nome': 'Roma', 'tipo': 'Città', 'dentro': 'it'},
        {'id': 'ca', 'nome': 'Casa', 'tipo': 'Edificio', 'dentro': 'ro'}, {'id': 'st', 'nome': 'Studio', 'tipo': 'Stanza', 'dentro': 'ca'},
        {'id': 'ap', 'nome': 'Appia', 'tipo': 'Via', 'dentro': 'ro'}, {'id': 'ri', 'nome': 'Rifugio', 'tipo': 'Bunker', 'dentro': 'ro'}]})
    scheda(g, 'Progetto')
    g.check('[data-av=luoghi]')
    scheda(g, 'Luoghi')
    voce = lambda n: g.locator('.list button', has_text=n).first
    assert 'k-geo' in voce('Italia').get_attribute('class') and 'k-interno' in voce('Studio').get_attribute('class')
    assert 'k-altro' in voce('Rifugio').get_attribute('class') and '⚠' not in g.locator('.list').inner_text()
    assert 'geografico' in g.inner_text('.legenda')
    voce('Studio').click()
    tipi = g.locator('[data-tipoluogo] option').all_inner_texts()
    assert all(t in tipi for t in ['Via', 'Piazza', 'Viale', 'Strada', 'Altro…'])
    assert g.locator('[data-tipoluogo] optgroup').count() == 2 and g.locator('[data-k=dentro] optgroup').count() == 3
    # collocazione insolita: la conferma può essere rifiutata (si torna al valore precedente) o accettata (mai blocco)
    g.select_option('[data-k=dentro]', 'ro')
    assert g.locator('dialog[open]').count() == 1 and 'insolita' in g.inner_text('dialog[open]')
    g.click('dialog[open] button[value=no]')
    assert g.input_value('[data-k=dentro]') == 'ca' and '⚠' not in g.locator('.list').inner_text()
    g.select_option('[data-k=dentro]', 'ro')
    g.click('dialog[open] button[value=si]')
    assert g.input_value('[data-k=dentro]') == 'ro' and '⚠' in voce('Studio').inner_text() and 'insolita' in g.inner_text('#main .avviso')
    # la collocazione ammessa non chiede nulla; il cambio di tipo controlla anche i contenuti
    g.select_option('[data-k=dentro]', 'ca')
    assert g.locator('dialog[open]').count() == 0 and '⚠' not in g.locator('.list').inner_text()
    voce('Casa').click()
    g.select_option('[data-tipoluogo]', 'Paese')
    assert 'insolita' in g.inner_text('dialog[open]')
    g.click('dialog[open] button[value=si]')
    assert '⚠' in voce('Casa').inner_text() and '⚠' in voce('Studio').inner_text()
    # tipo libero
    g.select_option('[data-tipoluogo]', '__altro')
    g.fill('input[data-k=tipo]', 'Pianeta')
    salvato(g)
    g.reload(); scheda(g, 'Luoghi'); voce('Casa').click()
    assert g.input_value('input[data-k=tipo]') == 'Pianeta' and g.input_value('[data-tipoluogo]') == '__altro'
    assert 'k-altro' in voce('Casa').get_attribute('class')


CONTROLLO_MOTORE = """async () => {
  let seme = 12345; Math.random = () => (seme = (seme * 1664525 + 1013904223) >>> 0) / 4294967296;
  const prima = nomi === null, N = await caricaNomi(), male = [], tot = {n: 0};
  const buono = (d, v) => { tot.n++; if (typeof v !== 'string' || !v.trim() || /undefined|NaN|\\bnull\\b|\\[object|\\$/.test(v)) male.push(d + ' -> ' + JSON.stringify(v)); };
  const sotto = [...new Set(Object.values(N.sottotipiDiTipo).flat())];
  for (const cat of ['reali', 'sounding']) for (const lang of Object.keys(N.lingue)) {
    N.config({category: cat, language: lang});
    for (const t of ['maschile', 'femminile']) for (let i = 0; i < 8; i++) buono(`${cat}/${lang}/${t}`, N.genera(t));
    for (const s of ['all', ...sotto]) for (let i = 0; i < 3; i++) buono(`${cat}/${lang}/${s}`, N.genera('localita', s));
  }
  for (const [cat, razze] of [['fantasy', N.razzeFantasy], ['scifi', N.razzeScifi]]) for (const r of Object.keys(razze)) {
    N.config({category: cat, race: r});
    for (const t of ['maschile', 'femminile']) for (let i = 0; i < 8; i++) buono(`${cat}/${r}/${t}`, N.genera(t));
    for (const s of sotto) for (let i = 0; i < 3; i++) buono(`${cat}/${r}/${s}`, N.genera('localita', s));
  }
  for (const setting of ['auto', 'contemporanea', 'fantasy', 'fantascienza']) for (const cat of ['reali', 'fantasy', 'scifi']) {
    N.config({category: cat, setting, language: 'it', race: cat === 'fantasy' ? 'orchi' : 'umani_scifi'});
    for (let i = 0; i < 10; i++) {
      const c = N.personaggio(N.chiaviPersonaggio, i % 2 ? 'maschile' : 'femminile', {altri: ['Marta']});
      for (const k of N.chiaviPersonaggio) {
        if (k === 'sfere' || k === 'archetipi') { tot.n++; if (!Array.isArray(c[k]) || c[k].length !== 1) male.push('pers/' + k); }
        else buono(`pers/${cat}/${setting}/${k}`, c[k]);
      }
    }
  }
  N.config({category: 'reali', language: 'ja'});
  const vie = new Set(Array.from({length: 40}, () => N.genera('localita', 'via')));
  N.config({category: 'reali', language: 'it'});
  const paesi = new Set(Array.from({length: 80}, () => N.genera('localita', 'paese')));
  return {prima, male, n: tot.n, vie: [...vie], paesi: [...paesi], lingue: Object.keys(N.lingue).length};
}"""


def prova_motore_nomi(g):
    assert g.evaluate('nomi') is None  # caricamento pigro: non all'avvio
    r = g.evaluate(CONTROLLO_MOTORE)
    assert r['prima'] and r['n'] > 3000 and r['lingue'] == 22, r['n']
    assert not r['male'], r['male'][:10]
    # toponimi stranieri: forma originale col solo generico tradotto tra parentesi
    assert any(v.endswith(')') and ' (Via ' in v for v in r['vie']), r['vie'][:5]
    assert r['paesi'] and all('(' not in v for v in r['paesi']), r['paesi'][:5]
    assert g.evaluate('(async () => (await caricaNomi()) === (await caricaNomi()))()')


def prova_proponi_nomi(g):
    importa(g, {'formato': 'arcana-narrativa', 'schemaDati': 1, 'titolo': 'Nomi',
                'personaggi': [{'id': 'a', 'nome': ''}, {'id': 'b', 'nome': 'Bruno'}],
                'luoghi': [{'id': 'v', 'nome': '', 'tipo': 'Via'}, {'id': 'x', 'nome': '', 'tipo': 'Bunker'}]})
    assert g.evaluate('nomi') is None
    scheda(g, 'Personaggi')
    g.locator('.list button', has_text='Senza nome').click()
    assert g.locator('#nm [data-nm]').count() == 0  # impostazioni solo dopo il primo caricamento
    g.click('#nm [data-a=nomiProponi]')
    g.wait_for_selector('.nm-chip')
    chip = g.locator('.nm-chip')
    assert 1 <= chip.count() <= 8 and 'Reale' in g.inner_text('.nm-fonte')
    nome = chip.nth(1).inner_text()
    chip.nth(1).click()
    assert g.input_value('#main input[data-k=nome]') == nome
    assert nome in g.locator('.list').inner_text()          # sostituzione immediata, l'elenco si aggiorna
    assert g.evaluate('P.personaggi[0].nome') == nome
    # impostazioni: dipendono dalla categoria, restano nel browser e non nel progetto
    g.locator('#nmImp summary').click()
    g.select_option('[data-nm=category]', 'sounding')
    lingue = g.locator('[data-nm=language] option').all_inner_texts()
    assert lingue[0] == 'Italiano' and lingue[1:] == sorted(lingue[1:], key=lambda t: t.casefold()) and len(lingue) == 22, lingue
    g.select_option('[data-nm=category]', 'fantasy')
    assert g.locator('[data-nm=race]').count() == 1 and g.locator('[data-nm=language]').count() == 0
    assert g.locator('[data-nm=fantasyIdentity]').count() == 1 and g.locator('[data-nm=includeEpithet]').count() == 1
    g.select_option('[data-nm=genere]', 'femminile')
    g.click('#nm [data-a=nomiProponi]')
    g.wait_for_function("document.querySelector('.nm-fonte')?.textContent.includes('Fantasy')")
    assert 'Altri nomi' in g.inner_text('#nm .nm-azioni')
    assert g.evaluate("JSON.parse(localStorage.getItem('arcana-nomi')).category") == 'fantasy'
    assert 'arcana-nomi' not in json.dumps(g.evaluate('P')) and 'category' not in g.evaluate('JSON.stringify(P)')
    # luoghi: il tipo guida il generatore; tipo senza generatore specifico: avviso e nomi geografici generici
    g.select_option('[data-nm=category]', 'reali'); g.select_option('[data-nm=language]', 'ja')
    scheda(g, 'Progetto'); g.check('[data-av=luoghi]'); scheda(g, 'Luoghi')
    g.locator('.list button', has_text='Senza nome').first.click()
    g.click('#nm [data-a=nomiProponi]'); g.wait_for_selector('.nm-chip')
    assert 'Reale · Giapponese' in g.inner_text('.nm-fonte') and 'nessun generatore' not in g.inner_text('.nm-fonte')
    assert any(c.endswith(')') and '(Via ' in c for c in g.locator('.nm-chip').all_inner_texts()), g.locator('.nm-chip').all_inner_texts()
    g.locator('.list button', has_text='Senza nome').last.click()
    g.click('#nm [data-a=nomiProponi]'); g.wait_for_function("document.querySelector('.nm-fonte')?.textContent.includes('Bunker')")
    g.locator('.nm-chip').first.click()
    assert g.evaluate("P.luoghi.filter(l => l.nome).length") == 1 and g.evaluate("P.luoghi.find(l => l.tipo === 'Bunker').nome") != ''


def prova_genera_personaggi_e_luoghi(g):
    importa(g, {'formato': 'arcana-narrativa', 'schemaDati': 1, 'titolo': 'Gen',
                'personaggi': [{'id': 'a', 'nome': 'Ada', 'ruolo': 'Capitana della guardia'}]})
    scheda(g, 'Personaggi')
    g.click('[data-a=nomiGeneraP]')
    g.wait_for_function('P.personaggi.length === 2')
    p = g.evaluate('P.personaggi[1]')
    for k in ['nome', 'descrizione', 'ruolo', 'desiderio', 'bisogno', 'difetto', 'arco', 'voce', 'relazioni', 'note']:
        assert p[k].strip() and 'undefined' not in p[k], (k, p[k])
    assert len(p['sfere']) == 1 and len(p['archetipi']) == 1
    assert g.input_value('#main input[data-k=nome]') == p['nome'] and p['nome'] in g.locator('.list').inner_text()
    # «Completa i campi vuoti»: i campi scritti restano, quelli vuoti si riempiono
    g.locator('.list button', has_text='Ada').click()
    g.click('[data-a=nomiCompleta]')
    g.wait_for_function("P.personaggi[0].voce !== ''")
    a = g.evaluate('P.personaggi[0]')
    assert a['nome'] == 'Ada' and a['ruolo'] == 'Capitana della guardia'
    assert all(a[k].strip() for k in ['descrizione', 'desiderio', 'bisogno', 'difetto', 'arco', 'voce', 'relazioni', 'note'])
    g.click('[data-a=nomiCompleta]')
    assert 'Nessun campo vuoto' in g.inner_text('dialog[open]')
    g.click('dialog[open] button[value=si]')
    # rigenerazione di un campo: gli altri non cambiano; difetto, bisogno e arco cambiano insieme
    prima = g.evaluate('({...P.personaggi[0]})')
    g.click('[data-a=nomiRigenera][data-k=voce]')
    g.wait_for_function('P.personaggi[0].voce !== ' + json.dumps(prima['voce']))
    dopo = g.evaluate('({...P.personaggi[0]})')
    assert all(dopo[k] == prima[k] for k in ['descrizione', 'desiderio', 'difetto', 'bisogno', 'arco', 'note', 'ruolo'])
    g.click('[data-a=nomiRigenera][data-k=difetto]')
    g.wait_for_function('P.personaggi[0].arco !== ' + json.dumps(dopo['arco']))
    assert g.evaluate('P.personaggi[0].voce') == dopo['voce']
    # luoghi: tipo scelto, nome generato nello stile delle impostazioni
    scheda(g, 'Progetto'); g.check('[data-av=luoghi]'); scheda(g, 'Luoghi')
    assert g.input_value('#nmTipoGen') == 'Città'
    g.select_option('#nmTipoGen', 'Stanza')
    g.click('[data-a=nomiGeneraL]')
    g.wait_for_function('P.luoghi.length === 1')
    l = g.evaluate('P.luoghi[0]')
    assert l['tipo'] == 'Stanza' and l['nome'].strip() and l['dentro'] == ''
    assert g.input_value('#main input[data-k=nome]') == l['nome']
    assert g.input_value('#nmTipoGen') == 'Stanza'


def prova_anteprima_social(g):
    og = g.evaluate("Object.fromEntries([...document.querySelectorAll('meta[property]')].filter(m => m.getAttribute('property').startsWith('og:')).map(m => [m.getAttribute('property'), m.content]))")
    assert og['og:image'] == og['og:url'] + 'og-image.png' and og['og:url'].startswith('https://') and og['og:url'].endswith('/'), og
    assert og['og:image:width'] == '1200' and og['og:image:height'] == '630' and og['og:title'] == 'Arcana Narrativa'
    assert g.evaluate("[...document.querySelectorAll('meta')].find(m => m.name === 'twitter:card').content") == 'summary_large_image'
    png = (Path(__file__).resolve().parent.parent / 'docs' / 'og-image.png').read_bytes()
    assert png[:8] == b'\x89PNG\r\n\x1a\n' and int.from_bytes(png[16:20], 'big') == 1200 and int.from_bytes(png[20:24], 'big') == 630


def prova_stile_errori_ortografia(g):
    # in prova non ci sono dizionari: si controlla che la regola sia valida e usi il colore dei pulsanti
    assert g.evaluate("CSS.supports('selector(::spelling-error)')")
    regola = g.evaluate("[...document.styleSheets].flatMap(s => [...s.cssRules]).map(r => r.cssText).find(t => t.includes('::spelling-error')) || ''")
    assert 'textarea::spelling-error' in regola and 'dotted' in regola and '2px' in regola and 'var(--acc)' in regola, regola


def prova_copia_per_ai(g):
    importa(g, {'formato': 'arcana-narrativa', 'schemaDati': 1, 'titolo': 'Prova',
                'scene': [{'id': 'a', 'titolo': 'Una', 'testo': 'Il commissario aprì la porta. Non disse nulla.'}]})
    scheda(g, 'Scene')
    g.locator('.list button', has_text='Una').click()
    # gli appunti di Windows restituiscono gli a capo come CRLF
    letti = lambda: g.evaluate('navigator.clipboard.readText()').replace('\r\n', '\n')
    # senza selezione: scena intera, con l'istruzione predefinita
    g.click('[data-ai]')
    g.wait_for_function("document.querySelector('#aiStato').textContent.startsWith('Copiato')")
    t = letti()
    assert t.startswith('Correggi refusi') and t.endswith('---\nIl commissario aprì la porta. Non disse nulla.\n---'), t
    assert 'scena intera' in g.inner_text('#aiStato') and '8 parole' in g.inner_text('#aiStato')
    # con selezione: solo il passaggio, e un'altra istruzione
    g.select_option('[data-ai-prompt]', 'alternative')
    g.evaluate("(() => { const t = document.querySelector('textarea[data-k=testo]'); t.focus(); t.setSelectionRange(0, 29); })()")
    g.click('[data-ai]')
    g.wait_for_function("document.querySelector('#aiStato').textContent.includes('selezionato')")
    t = letti()
    assert t.startswith('Proponi tre alternative') and t.endswith('---\nIl commissario aprì la porta.\n---'), t
    assert g.evaluate('P.scene[0].testo') == 'Il commissario aprì la porta. Non disse nulla.'  # il testo non cambia
    # istruzione personale: si ricorda nel browser, non nel progetto
    g.select_option('[data-ai-prompt]', 'personale')
    g.click('[data-ai]')
    assert 'Scrivi prima' in g.inner_text('#aiStato')
    g.fill('[data-ai-personale]', 'Controlla il ritmo.')
    g.click('[data-ai]')
    g.wait_for_function("document.querySelector('#aiStato').textContent.startsWith('Copiato')")
    assert letti().startswith('Controlla il ritmo.\n\n---')
    g.reload(); scheda(g, 'Scene'); g.locator('.list button', has_text='Una').click()
    assert g.input_value('[data-ai-prompt]') == 'personale' and g.input_value('[data-ai-personale]') == 'Controlla il ritmo.'
    assert 'Controlla il ritmo' not in g.evaluate('JSON.stringify(P)')


def prova_relazioni_molte_e_promemoria_json(g):
    pers = [{'id': f'p{i}', 'nome': f'Persona {i}'} for i in range(6)]
    rel = [{'id': f'r{i}', 'a': f'p{i % 6}', 'rel': 'amico/a di', 'b': f'p{(i + 1) % 6}'} for i in range(45)]
    importa(g, {'formato': 'arcana-narrativa', 'schemaDati': 1, 'titolo': 'Molte', 'personaggi': pers, 'relazioni': rel,
                'avanzate': {'relazioni': True}})
    scheda(g, 'Relazioni')
    assert g.locator('.rel.compatta').count() == 45 and g.locator('.rel select').count() == 0
    assert 'Persona 0 amico/a di Persona 1' in g.inner_text('#r-r0')
    g.click('#r-r3 [data-a=apriRelazione]')
    assert g.locator('.rel.compatta').count() == 44 and g.locator('#r-r3 select').count() >= 4
    g.select_option('#r-r3 [data-k=rel]', 'è nemico/a di') if g.locator('#r-r3 [data-k=rel] option[value="è nemico/a di"]').count() else None
    g.click('[data-a=aggiungiR]')
    assert g.locator('.rel:not(.compatta)').count() == 2 and g.evaluate('P.relazioni.length') == 46  # la nuova è subito completa
    # promemoria del JSON: gialla se l'ultimo salvataggio è vecchio, o se non c'è mai stato con un testo già avviato
    stato = lambda: (g.inner_text('#stato'), g.evaluate("document.querySelector('#stato').classList.contains('avviso-json')"))
    g.evaluate("(() => { P.paroleTot = 500; P.esportato = ''; P.modificato = new Date().toISOString(); stato(); })()")
    assert stato() == ('Salvato nel browser · JSON non aggiornato (mai salvato)', True), stato()
    g.evaluate("(() => { P.esportato = new Date(Date.now() - 5 * 864e5).toISOString(); stato(); })()")
    assert stato() == ('Salvato nel browser · JSON non aggiornato (ultimo: 5 giorni fa)', True), stato()
    g.evaluate("(() => { P.esportato = new Date(Date.now() - 3600e3).toISOString(); P.modificato = new Date().toISOString(); stato(); })()")
    assert stato() == ('Salvato nel browser · JSON non aggiornato (ultimo: oggi)', False), stato()
    g.evaluate("(() => { P.paroleTot = 20; P.esportato = ''; stato(); })()")
    assert stato()[1] is False  # progetto appena iniziato: nessun avviso
    g.evaluate("(() => { P.esportato = new Date(Date.now() + 1000).toISOString(); stato(); })()")
    assert stato() == ('Salvato · JSON aggiornato', False)


def prova_importa_personaggi(g):
    importa(g, {'formato': 'arcana-narrativa', 'schemaDati': 1, 'titolo': 'Mio',
                'personaggi': [{'id': 'x1', 'nome': 'Anna', 'ruolo': 'protagonista'}]})
    scheda(g, 'Personaggi')
    altro = {'formato': 'arcana-narrativa', 'schemaDati': 1, 'titolo': 'Altro',  # senza id, come l'export di Officina dei Nomi
             'personaggi': [{'nome': 'anna', 'ruolo': 'doppia'},
                            {'nome': 'Berto', 'ruolo': 'antagonista', 'desiderio': 'il trono', 'sfere': ['Potere'], 'archetipi': ['Ombra']},
                            {'nome': 'Carla'}],
                'luoghi': [{'nome': 'Rocca'}]}
    def carica(dati):
        with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False, encoding='utf-8') as f:
            json.dump(dati, f)
        g.set_input_files('#filePers', f.name)
        g.wait_for_timeout(500)
    carica(altro)
    assert g.locator('dialog[open]#importaPers').count() == 1
    assert g.locator('#ipLista input').count() == 3
    assert g.locator('#ipLista input:checked').count() == 2  # il doppione (stesso nome, maiuscole a parte) è deselezionato
    assert 'già presente' in g.inner_text('#ipLista label:first-child')
    g.click('#ipNessuno'); assert g.locator('#ipOk').is_disabled()
    g.click('#ipTutti'); assert g.locator('#ipLista input:checked').count() == 3
    g.click('#ipLista label:first-child input')
    g.click('#ipOk'); g.wait_for_timeout(500)
    nomi = g.evaluate('P.personaggi.map(p => p.nome)')
    assert nomi == ['Anna', 'Berto', 'Carla'], nomi
    ids = g.evaluate('P.personaggi.map(p => p.id)')
    assert len(set(ids)) == 3 and 'x1' in ids
    b = g.evaluate("P.personaggi.find(p => p.nome === 'Berto')")
    assert b['desiderio'] == 'il trono' and b['sfere'] == ['Potere'] and b['archetipi'] == ['Ombra']
    assert g.evaluate('P.luoghi.length') == 0
    assert g.evaluate('selP') == b['id']
    g.click('#annulla button'); g.wait_for_timeout(300)  # annulla
    assert g.evaluate('P.personaggi.length') == 1
    # file non valido
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False, encoding='utf-8') as f:
        f.write('{"a": 1}')
    g.set_input_files('#filePers', f.name); g.wait_for_timeout(400)
    assert g.locator('dialog[open]#importaPers').count() == 0
    assert 'Impossibile importare' in g.inner_text('dialog[open]')


def prova_schede_avanzate(g):
    assert len(schede(g)) == 6
    g.check('[data-av=luoghi]')
    assert 'Luoghi' in schede(g) and 'Oggetti' not in schede(g) and 'Relazioni' not in schede(g)
    g.check('[data-av=relazioni]')
    assert len(schede(g)) == 8
    g.check('[data-av=oggetti]')
    assert len(schede(g)) == 9
    g.uncheck('[data-av=luoghi]')
    assert 'Luoghi' not in schede(g) and len(schede(g)) == 8
    g.reload(); scheda(g, 'Progetto')
    assert g.is_checked('[data-av=oggetti]') and not g.is_checked('[data-av=luoghi]')


def prova_file_automatico(g):
    g.click('#autoFile')
    g.wait_for_timeout(1000)
    g.fill('[data-k=titolo]', 'Uno')
    g.wait_for_timeout(2500)
    assert json.loads(g.evaluate(LEGGI))['titolo'] == 'Uno'
    dati = json.loads(g.evaluate(LEGGI))
    dati.update(titolo='Altrove', modificato='2099-01-01T00:00:00.000Z')
    g.evaluate(SCRIVI, json.dumps(dati))
    g.fill('[data-k=titolo]', 'Due')
    g.wait_for_timeout(2500)
    assert json.loads(g.evaluate(LEGGI))['titolo'] == 'Altrove', 'un file cambiato fuori non va sovrascritto'
    assert g.inner_text('#autoFile') == 'File cambiato'


def prova_cerca_sostituisci(g):
    importa(g, {'formato': 'arcana-narrativa', 'schemaDati': 1, 'titolo': 'Cerca', 'personaggi': [{'nome': 'Anna'}],
                'scene': [{'testo': "Anna parlò. ANNA! Annalisa no, l'anna sì."}, {'testo': 'Anna tacque.'}]})
    g.click('#apriCerca')
    g.fill('#cq', 'anna')
    g.fill('#cr', 'Elena')
    assert g.locator('.trovato').count() == 4
    g.locator('.trovato input').nth(3).uncheck()
    g.click('#csost')
    g.click('#chiudiCerca')
    scheda(g, 'Scene')
    assert g.input_value('textarea[data-k=testo]') == "Elena parlò. ELENA! Annalisa no, l'Elena sì."
    g.click('[data-a=selS] >> nth=1')
    assert g.input_value('textarea[data-k=testo]') == 'Anna tacque.'
    g.click('#apriCerca')
    g.check('#ctutto')
    assert g.locator('.trovato').count() == 2
    g.click('[data-vai="1"]')
    assert g.input_value('[data-o=pe][data-k=nome]') == 'Anna'


def prova_concentrazione(g):
    nuova_scena(g, 'felice')
    g.click('.fmt [data-conc]')
    assert g.locator('#nav').is_hidden() and g.locator('[data-k=titolo]').is_hidden()
    assert g.locator('textarea[data-k=testo]').is_visible()
    g.click('.barra-conc [data-sin]')
    g.wait_for_selector('#esitoSin h3')
    g.keyboard.press('Escape')
    assert g.locator('#sinonimi').is_hidden() and g.locator('#nav').is_hidden()
    g.keyboard.press('Escape')
    g.wait_for_selector('#nav', state='visible')
    g.wait_for_timeout(400)  # lascia arrivare l'evento asincrono di uscita dallo schermo intero
    g.keyboard.press('Control+Alt+f')
    g.click('.barra-conc [data-conc]')
    g.wait_for_selector('#nav', state='visible')


def prova_offline(g):
    g.evaluate('navigator.serviceWorker.ready')
    g.reload()
    g.context.set_offline(True)
    g.reload()
    assert schede(g)


def prova_scheda_scena_richiudibile(g):
    g.set_viewport_size({'width': 1366, 'height': 768})
    scheda(g, 'Scene'); g.click('[data-a=aggiungiS]')
    sintesi, testo = '[data-o=sc][data-k=sintesi]', 'textarea[data-k=testo]'
    assert g.locator(sintesi).is_hidden() and g.locator('[data-o=sc][data-k=titolo]').is_visible()
    assert g.locator(testo).bounding_box()['y'] < 500, 'il testo deve vedersi senza scorrere'
    assert 'punto di vista' in g.inner_text('#scRiassunto')
    # aperta: resta aperta quando la vista si ridisegna e dopo un ricaricamento
    g.click('#schedaSc > summary')
    g.fill(sintesi, 'Un faro <b>spento</b>'); g.fill('[data-o=sc][data-k=luogo]', 'Faro <i>')
    g.fill('#nuovoPg', 'Anna'); g.keyboard.press('Enter')
    assert g.inner_text('#scRiassunto').endswith('Faro <i> · 1 personaggio')
    g.select_option('[data-o=sc][data-k=tappa]', index=1)
    assert g.locator(sintesi).is_visible() and 'Mondo ordinario' in g.inner_text('#scRiassunto')
    salvato(g); g.reload(); scheda(g, 'Scene')
    assert g.locator(sintesi).is_visible()
    # chiusa da tastiera: la ricerca la riapre sul campo trovato, senza cambiare la preferenza
    g.focus('#schedaSc > summary'); g.keyboard.press('Enter')
    assert g.locator(sintesi).is_hidden()
    g.click('#apriCerca'); g.check('#ctutto'); g.fill('#cq', 'spento'); g.click('[data-vai="0"]')
    assert g.locator(sintesi).is_visible() and g.evaluate('document.activeElement.dataset.k') == 'sintesi'
    g.reload(); scheda(g, 'Scene')
    assert g.locator(sintesi).is_hidden() and g.input_value(sintesi) == 'Un faro <b>spento</b>'


def prova_menu(g):
    voci = ['nuovo', 'importa', 'md', 'docx', 'stampa']
    assert all(g.locator(f'#menu [data-a={v}]').count() == 1 for v in voci) and g.locator('#menu').is_hidden()
    g.click('#apriMenu')
    assert g.locator('#menu').is_visible() and g.get_attribute('#apriMenu', 'aria-expanded') == 'true'
    g.keyboard.press('Escape')
    assert g.locator('#menu').is_hidden() and g.evaluate('document.activeElement.id') == 'apriMenu'
    g.click('#apriMenu'); g.click('#main', position={'x': 3, 'y': 3})
    assert g.locator('#menu').is_hidden() and g.get_attribute('#apriMenu', 'aria-expanded') == 'false'
    dal_menu(g, '#tema')
    assert g.evaluate('document.documentElement.dataset.tema') == 'scuro' and g.locator('#menu').is_hidden()
    with g.expect_file_chooser():
        dal_menu(g, '[data-a=importa]')
    dal_menu(g, '[data-a=nuovo]'); g.wait_for_selector('dialog[open]')
    g.reload()
    for larghezza in (1366, 700, 390, 320):
        g.set_viewport_size({'width': larghezza, 'height': 800}); g.wait_for_timeout(100)
        g.click('#apriMenu')
        b = g.locator('#menu').bounding_box()
        assert b['x'] >= 0 and b['x'] + b['width'] <= larghezza, (larghezza, b)
        g.keyboard.press('Escape')


def prova_istruzioni(g):
    g.click('#apriGuida')
    visibile = g.inner_text('#guida')
    assert 'Per cominciare' in visibile and g.locator('#guida ol').first.locator('li').count() == 5
    assert len(visibile.split()) < 200, len(visibile.split())
    assert g.locator('#guida details[open]').count() == 0
    sezioni = g.locator('#guida details')
    assert sezioni.count() == 10
    for i in range(sezioni.count()):
        sezioni.nth(i).locator('summary').click()
        assert sezioni.nth(i).locator('li').first.is_visible()


def prova_schermo_stretto(g):
    g.set_viewport_size({'width': 390, 'height': 800})
    for k in ('luoghi', 'oggetti', 'relazioni'):
        g.check(f'[data-av={k}]')
    for nome in schede(g):
        scheda(g, nome)
        assert g.evaluate('document.documentElement.scrollWidth - innerWidth') <= 0, nome


def mondo_di_prova(nome='Bòrea', voci=(), relazioni=()):
    male = '<img src=x onerror=alert(1)>'
    return json.dumps({'formato': 'orbis-fictus', 'schemaDati': 1, 'id': 'm', 'titolo': 'Mondo ' + male, 'descrizione': male, 'era': 'd.F.',
        'calendario': {'nome': 'C', 'mesi': [{'nome': 'Gelo', 'giorni': 30}, {'nome': 'Luce', 'giorni': 30}]},
        'calendari': [{'id': 'i', 'nome': male, 'era': 'A.I.', 'mesi': [{'nome': 'Alba', 'giorni': 60}], 'origine': {'anno': 3, 'mese': 2, 'giorno': 1}}],
        'voci': [{'id': 'a', 'tipo': 'stato', 'nome': nome, 'sintesi': 'Regno del nord', 'note': 'segretissimo', 'inizio': {'anno': 12},
                  'descrizione': '**Forte** e ' + male + ' [sito](https://example.org/"onclick="alert`1`) [no](javascript:alert(1))'},
                 {'id': 'b', 'tipo': 'personaggio', 'nome': male, 'verita': 'falso', 'secondo': ['a'], 'sottotipo': male, 'altriNomi': [male],
                  'inizio': {'anno': 12, 'mese': 2, 'giorno': 5}}, *voci],
        'relazioni': [{'id': 'r', 'a': 'b', 'rel': 'guida', 'b': 'a', 'inizio': {'anno': 20}, 'note': male},
                      {'id': 's', 'a': 'a', 'rel': male, 'libera': True, 'b': 'b'}, {'id': 't', 'a': 'a', 'rel': 'odia', 'libera': True, 'b': 'zz'}, *relazioni]})


def apri_orbis(g):
    scheda(g, 'Progetto')
    g.check('[data-av=mondo]')
    scheda(g, 'Mondo')
    g.click('.orbis-sezioni [data-id="1"]')


def prova_orbis_consultazione(g):
    progetto = lambda: g.evaluate('JSON.stringify(P)')
    apri_orbis(g); salvato(g)
    prima = progetto()
    g.evaluate("t => navigator.storage.getDirectory().then(d => d.getFileHandle('prova.json', {create: true})).then(async h => { const w = await h.createWritable(); await w.write(t); await w.close(); })", mondo_di_prova())
    g.click('[data-orbis=collega]'); g.wait_for_selector('#orbisTesta')
    testo = g.evaluate(LEGGI)
    testa = g.inner_text('#orbisTesta')
    assert '2 voci, 2 relazioni' in testa and 'voce inesistente' in testa and '<img' in testa, testa
    # ricerca senza accenti, tipo, note escluse
    g.fill('#orbisCerca', 'borea')
    assert g.locator('.orbis-lista button').count() == 1
    g.fill('#orbisCerca', 'segretissimo')
    assert 'Nessuna voce trovata' in g.inner_text('#orbisElenco')
    g.fill('#orbisCerca', ''); g.select_option('#orbisTipo', 'personaggio')
    assert g.locator('.orbis-lista button').count() == 1
    g.select_option('#orbisTipo', '')
    # scheda e relazioni nei due versi
    g.click('.orbis-lista [data-id=a]')
    s = g.inner_text('#orbisScheda')
    assert '12 d.F. (tra 9 e 10 A.I. · <img' in s, s
    assert '12 d.F.' in s and 'è guidato da' in s and '20 d.F.' in s and 'segretissimo' not in s, s
    assert g.locator('#orbisScheda a').count() == 1 and g.get_attribute('#orbisScheda a', 'href').startswith('https://example.org/')
    g.locator('#orbisScheda [data-orbis=apri]').first.click()
    s = g.inner_text('#orbisScheda')
    assert '5 Luce 12 d.F. (5 Alba 10 A.I. · <img' in s, s
    assert 'Falso' in s and 'Secondo: Bòrea' in s and 'guida Bòrea' in s, s
    assert g.evaluate("document.activeElement.matches('#orbisScheda h2')")
    # il testo del file resta testo
    assert g.locator('#main img, #main [onclick], #main [onerror]').count() == 0
    # né il progetto né il file cambiano; il collegamento resta dopo la riapertura
    assert progetto() == prima and g.evaluate(LEGGI) == testo
    g.reload(); scheda(g, 'Mondo'); g.wait_for_selector('#orbisTesta')
    assert progetto() == prima
    # tastiera
    g.focus('#orbisCerca'); g.keyboard.press('ArrowDown'); g.keyboard.press('End'); g.keyboard.press('Enter')
    assert g.inner_text('#orbisScheda h2')
    # un altro progetto non vede il mondo; eliminando il primo sparisce anche il collegamento
    pid = g.evaluate('P.id')
    g.evaluate("aggiungiAllElenco(nuovoProgetto('Altro', 'romanzo', 'libera'))"); g.wait_for_timeout(300)
    assert g.evaluate('orbis') is None
    g.select_option('#progetti', pid); g.wait_for_function('orbis')
    g.click('[data-a=vista][data-id=Progetto]'); g.click('[data-a=eliminaProgetto]'); g.click('dialog[open] button[value=si]')
    g.wait_for_function('id => P.id !== id', arg=pid)
    assert g.evaluate("id => orbisArchivio('readonly', s => s.get(id)).then(x => x === undefined)", pid)


def prova_orbis_settimana_festivita(g):
    male = '<img src=x onerror=alert(1)>'
    def mondo(**altro):
        m = json.loads(mondo_di_prova())
        m.update({'annoCorrente': 12, 'settimana': {'nome': 'Decade' + male, 'giorni': ['Uno', male, 'Tre'], 'primo': 1},
            'lune': [{'id': 'l', 'nome': 'Lia', 'periodo': 20, 'riferimento': {'anno': 1}}],
            'festivita': [{'id': 'f', 'nome': 'Festa ' + male, 'descrizione': '**Canti** ' + male, 'regola': {'tipo': 'data', 'mese': 2, 'giorno': 29}, 'durata': 3, 'voci': ['b', 'zz']},
                          {'id': 'h', 'nome': 'Persa', 'regola': {'tipo': 'data', 'mese': 9, 'giorno': 1}}], **altro})
        return json.dumps(m)
    apri_orbis(g)
    g.evaluate("() => navigator.storage.getDirectory().then(d => d.getFileHandle('prova.json', {create: true})).then(() => {})")
    g.evaluate(SCRIVI, mondo()); g.click('[data-orbis=collega]'); g.wait_for_selector('#orbisTesta')
    g.click('#orbisTesta summary:text("Settimana e festività")')
    t = g.inner_text('#orbisTesta')
    assert 'Decade<img' in t and 'Uno, <img' in t and '29 Luce · 3 giorni' in t and 'Nel 12 d.F.: 1 Gelo; 29–30 Luce' in t and 'Da verificare: indica un mese' in t, t
    # dalla festività si apre la voce collegata; il riquadro resta aperto anche quando il file cambia
    g.locator('#orbisTesta [data-orbis=apri]').first.click()
    s = g.inner_text('#orbisScheda')
    # giorno 695 dall'inizio dell'anno 1, con settimane di tre giorni: il secondo
    assert '<img src=x onerror=alert(1)>, 5 Luce 12 d.F.' in s and 'Festività' in s and 'Canti' in s and 'Voci collegate' not in s, s
    assert g.locator('#main img, #main [onclick], #main [onerror]').count() == 0
    g.click('.orbis-lista [data-id=a]')
    assert 'Festività' not in g.inner_text('#orbisScheda')
    g.evaluate(SCRIVI, mondo(titolo='Cambiato')); g.click('[data-orbis=rileggi]')
    g.wait_for_function("document.querySelector('#orbisTesta h2').textContent === 'Cambiato'")
    assert g.locator('#orbisTesta details[open]').count() == 1
    # senza settimana né festività non resta un riquadro vuoto
    g.evaluate(SCRIVI, mondo(titolo='Vuoto', settimana=None, festivita=[])); g.click('[data-orbis=rileggi]')
    g.wait_for_function("document.querySelector('#orbisTesta h2').textContent === 'Vuoto'")
    assert g.locator('#orbisTesta summary').all_inner_texts() == ['Descrizione del mondo']


def prova_orbis_file_cambiato(g):
    apri_orbis(g)
    g.evaluate("navigator.storage.getDirectory().then(d => d.getFileHandle('prova.json', {create: true}))")
    # un file inutilizzabile non si collega
    g.evaluate(SCRIVI, '{"formato": "arcana-narrativa"}')
    g.click('[data-orbis=collega]'); g.wait_for_selector('dialog[open]')
    assert 'Non è un file di Orbis Fictus' in g.inner_text('dialog[open]')
    g.click('dialog[open] button'); assert g.evaluate('orbis') is None
    g.evaluate(SCRIVI, mondo_di_prova()); g.click('[data-orbis=collega]'); g.wait_for_selector('#orbisTesta')
    torna = "dispatchEvent(new Event('focus'))"
    # si rilegge al ritorno, senza perdere la ricerca
    g.fill('#orbisCerca', 'regno'); g.evaluate(SCRIVI, mondo_di_prova('Nuova Bòrea')); g.evaluate(torna)
    g.wait_for_function("document.querySelector('.orbis-lista').textContent.includes('Nuova Bòrea')")
    assert g.input_value('#orbisCerca') == 'regno' and g.evaluate("document.activeElement.id") == 'orbisCerca'
    # contenuto rotto o schema futuro: resta l'ultima copia valida, anche dopo la riapertura
    for rotto, atteso in (('{"formato"', 'JSON'), (mondo_di_prova().replace('"schemaDati": 1', '"schemaDati": 2'), 'più recente')):
        g.evaluate(SCRIVI, rotto); g.evaluate(torna)
        g.wait_for_function("t => document.querySelector('.orbis-avviso').textContent.includes(t)", arg=atteso)
        assert 'Nuova Bòrea' in g.inner_text('.orbis-lista')
    g.reload(); scheda(g, 'Mondo'); g.wait_for_selector('.orbis-lista')
    assert 'Nuova Bòrea' in g.inner_text('.orbis-lista')
    # permesso scaduto: copia, poi «Rileggi»
    g.evaluate(SCRIVI, mondo_di_prova('Terza')); g.evaluate("localStorage.setItem('perm', 'prompt')"); g.evaluate(torna)
    g.wait_for_function("document.querySelector('.orbis-avviso').textContent.includes('permesso')")
    g.click('[data-orbis=rileggi]'); g.wait_for_function("document.querySelector('.orbis-lista').textContent.includes('Terza')")
    # file eliminato, poi scollegato
    g.evaluate("navigator.storage.getDirectory().then(d => d.removeEntry('prova.json'))"); g.evaluate(torna)
    g.wait_for_function("document.querySelector('.orbis-avviso').textContent.includes('spostato')")
    assert 'Terza' in g.inner_text('.orbis-lista')
    g.click('[data-orbis=scollega]'); g.click('dialog[open] button[value=si]'); g.wait_for_selector('[data-orbis=collega].pri')
    g.reload(); g.wait_for_timeout(300); assert g.evaluate('orbis') is None


def prova_orbis_senza_file_system_access(g):
    g.evaluate('delete window.showOpenFilePicker')
    apri_orbis(g)
    for nome in ('Prima', 'Seconda'):
        with g.expect_file_chooser() as scelta:
            g.click('[data-orbis=collega]')
        scelta.value.set_files({'name': 'x.orbis.json', 'mimeType': 'application/json', 'buffer': mondo_di_prova(nome).encode()})
        g.wait_for_function("n => document.querySelector('.orbis-lista')?.textContent.includes(n)", arg=nome)
    assert 'Copia del file «x.orbis.json», versione del' in g.inner_text('#orbisTesta') and g.locator('[data-orbis=rileggi]').count() == 0
    g.set_viewport_size({'width': 375, 'height': 800})
    assert g.evaluate('document.documentElement.scrollWidth - innerWidth') <= 0
    g.reload(); scheda(g, 'Mondo'); g.wait_for_selector('.orbis-lista')
    assert 'Seconda' in g.inner_text('.orbis-lista')


# ---------- Discorsi ----------
def progetto_discorsi(**altro):
    return {'formato': 'arcana-narrativa', 'schemaDati': 1, 'id': 'disc', 'titolo': 'D', 'schema': 'viaggio', 'tipo': 'racconto',
            'tappe': [{'id': f'v{i}', 'nome': f'Tappa {i}'} for i in range(1, 13)],
            'personaggi': [{'id': 'e', 'nome': 'Elena'}],
            'scene': [{'id': 's1', 'titolo': 'Inizio', 'testo': 'Era sera.', 'tappa': 'v1'}, {'id': 's2', 'titolo': 'Scontro', 'testo': 'Armi.', 'tappa': 'v8'}],
            'discorsi': [{'id': 'd1', 'titolo': 'Ai soldati', 'tipo': 'battaglia', 'scena': 's1', 'chi': 'e', 'aChi': 'la folla', 'stesura': 'Uomini!',
                          'risposte': {'battaglia.pericolo': 'Sono di più.', 'battaglia.identita': 'Fratelli.', 'comune.rischio': 'Il nome.'}}], **altro}


def discorsi(g):
    return g.evaluate('P.discorsi')


def conferma_eliminazione(g, tipo):
    g.click(f'#main button[data-a=togli][data-o={tipo}]')
    g.click('dialog[open] button[value=si]')
    g.wait_for_selector('#annulla', state='visible')


def prova_discorsi_attivazione(g):
    assert 'Discorsi' not in schede(g)
    nuova_scena(g, 'x')
    assert g.locator('[data-a=discInScena]').count() == 0
    scheda(g, 'Progetto')
    g.check('[data-av=discorsi]')
    assert 'Discorsi' in schede(g)
    salvato(g); g.reload()
    assert 'Discorsi' in schede(g)


def prova_discorsi_dati(g):
    nuova_scena(g, 'x')
    scheda(g, 'Progetto'); g.check('[data-av=discorsi]'); scheda(g, 'Discorsi')
    g.click('[data-a=aggiungiD]')
    assert g.locator('#main .dove').count() == 0 and g.locator('textarea[data-o=dr]').count() == 4   # senza tipo: solo domande comuni
    g.fill('input[data-k=titolo]', 'Addio al porto')
    assert g.inner_text('.list button.on') == 'Addio al porto'
    assert g.locator('select[data-k=tipo] optgroup').count() == 3 and g.locator('select[data-k=tipo] option').count() == 15
    g.select_option('select[data-k=tipo]', 'addio')
    assert 'chiudere un legame' in g.inner_text('#funzione') and 'Fuori posto' in g.inner_text('.dove')
    g.fill('input[data-k=aChi]', 'il fratello')
    g.fill('[data-k="comune.cambia"]', 'Restano soli.')
    g.fill('[data-k="addio.ricordo"]', 'La barca.')
    g.fill('[data-k=stesura]', 'Non torno più.')
    assert g.inner_text('#contaD') == '3'
    salvato(g)
    assert g.evaluate('totale()') == 1          # la stesura non conta nel totale
    atteso = discorsi(g)
    assert atteso[0]['risposte'] == {'comune.cambia': 'Restano soli.', 'addio.ricordo': 'La barca.'}, atteso
    g.reload(); scheda(g, 'Discorsi')
    assert discorsi(g) == atteso and g.input_value('[data-k="addio.ricordo"]') == 'La barca.'
    with g.expect_download() as d:
        g.click('[data-a=esporta]')
    dati = json.loads(Path(d.value.path()).read_text(encoding='utf-8'))
    assert dati['schemaDati'] == 1
    importa(g, {**dati, 'id': 'altro'})
    assert g.evaluate('P.id') == 'altro' and discorsi(g) == atteso
    # cambio di tipo e ritorno
    scheda(g, 'Discorsi')
    g.select_option('select[data-k=tipo]', 'invettiva')
    assert g.locator('[data-k="addio.ricordo"]').count() == 0 and g.locator('[data-k="invettiva.colpo"]').count() == 1
    g.select_option('select[data-k=tipo]', 'addio')
    assert g.input_value('[data-k="addio.ricordo"]') == 'La barca.' and g.input_value('[data-k="comune.cambia"]') == 'Restano soli.'


def prova_discorsi_stesura_e_scena(g):
    importa(g, progetto_discorsi())
    assert 'Discorsi' in schede(g)              # attiva da sola se ci sono discorsi
    scheda(g, 'Discorsi')
    g.click('[data-a=discPorta]')               # ordine dei passi, senza le domande comuni
    assert g.input_value('[data-k=stesura]') == 'Uomini!\n\nFratelli.\n\nSono di più.'
    g.fill('[data-k=stesura]', '')
    assert g.is_disabled('[data-a=discInFondo]') and g.is_disabled('[data-a=discCopia]')
    g.fill('[data-k=stesura]', 'Avanti!')
    g.click('[data-a=discCopia]'); g.wait_for_function("document.querySelector('#discStato').textContent.includes('copiata')")
    assert g.evaluate('navigator.clipboard.readText()') == 'Avanti!'
    g.click('[data-a=discInFondo]')
    testo = lambda: g.evaluate("P.scene.find(s => s.id === 's1').testo")
    assert testo() == 'Era sera.\n\nAvanti!' and g.input_value('[data-k=stesura]') == 'Avanti!'
    salvato(g)
    g.click('#annullaBtn')
    assert testo() == 'Era sera.' and discorsi(g)[0]['stesura'] == 'Avanti!'
    g.select_option('select[data-o=di][data-k=scena]', '')
    assert g.is_disabled('[data-a=discInFondo]')
    # discorso libero: si portano le risposte alle domande comuni
    g.select_option('select[data-k=tipo]', 'libero')
    g.click('[data-a=discPorta]')
    assert g.input_value('[data-k=stesura]') == 'Avanti!\n\nIl nome.'
    # scheda Scene: elenco e creazione
    g.select_option('select[data-o=di][data-k=scena]', 's2')
    scheda(g, 'Scene'); g.click('[data-a=selS][data-id=s2]'); g.click('[data-a=apriD]')
    assert g.input_value('input[data-k=titolo]') == 'Ai soldati'
    scheda(g, 'Scene'); g.click('[data-a=discInScena]')
    assert len(discorsi(g)) == 2 and g.input_value('select[data-o=di][data-k=scena]') == 's2'


def prova_discorsi_tappe(g):
    importa(g, progetto_discorsi())
    scheda(g, 'Discorsi')
    tappe = lambda: g.locator('.dove li').evaluate_all('v => v.map(x => x.dataset.tappa)')
    assert tappe() == ['v7', 'v8', 'v11']
    assert 'Scontro' in g.inner_text('.dove li[data-tappa=v8]') and 'nessuna scena' in g.inner_text('.dove li[data-tappa=v7]')
    scheda(g, 'Trama'); g.fill('input[data-o=ta][data-id=v8]', 'La notte lunga'); conferma = g.locator('[data-a=togli][data-o=ta][data-id=v7]')
    conferma.click(); g.click('dialog[open] button[value=si]')
    scheda(g, 'Discorsi')
    assert tappe() == ['v8', 'v11'] and 'La notte lunga' in g.inner_text('.dove li[data-tappa=v8]')
    g.click('.dove [data-a=apriScena]')
    assert g.input_value('input[data-k=titolo]') == 'Scontro'
    scheda(g, 'Trama'); g.select_option('#schema', 'libera'); g.click('dialog[open] button[value=si]')
    scheda(g, 'Discorsi')
    assert tappe() == [] and 'subito prima dello scontro' in g.inner_text('.dove')


def prova_discorsi_nessun_controllo(g):
    dati = progetto_discorsi()
    dati['discorsi'][0]['tipo'] = 'addio'       # un addio nella prima scena
    importa(g, dati)
    con = g.evaluate('controlli()')
    assert g.evaluate('() => { const d = P.discorsi; P.discorsi = []; const c = controlli(); P.discorsi = d; return c; }') == con
    scheda(g, 'Controlli')
    assert 'discors' not in g.inner_text('#main').lower()


def prova_discorsi_eliminazioni(g):
    importa(g, progetto_discorsi())
    scheda(g, 'Scene'); g.click('[data-a=selS][data-id=s1]'); conferma_eliminazione(g, 'sc')
    assert discorsi(g)[0]['scena'] == '' and discorsi(g)[0]['stesura'] == 'Uomini!'
    g.click('#annullaBtn'); assert discorsi(g)[0]['scena'] == 's1'
    scheda(g, 'Personaggi'); conferma_eliminazione(g, 'pe')
    assert discorsi(g)[0]['chi'] == ''
    g.click('#annullaBtn'); assert discorsi(g)[0]['chi'] == 'e'
    scheda(g, 'Discorsi'); conferma_eliminazione(g, 'di')
    assert discorsi(g) == []
    g.click('#annullaBtn'); assert g.input_value('[data-k=stesura]') == 'Uomini!'


def prova_discorsi_dati_non_validi(g):
    vecchio = progetto_discorsi(id='v16', avanzate={'luoghi': True, 'oggetti': False, 'relazioni': False, 'cronologia': False, 'mondo': False})
    del vecchio['discorsi']
    importa(g, vecchio)
    assert discorsi(g) == [] and 'Discorsi' not in schede(g) and 'Luoghi' in schede(g)
    importa(g, progetto_discorsi(id='rotto', discorsi=[
        {'id': 'a', 'tipo': 'inventato', 'risposte': 'no'}, {'id': 'b', 'tipo': 'toString', 'risposte': [1, 2], 'titolo': 5},
        {'id': 'c', 'tipo': 'addio', 'scena': 'manca', 'chi': 'manca', 'risposte': {'addio.fine': 3, 'addio.ricordo': 'sì', 'senza-punto': 'x'}}, None, 'x']))
    d = discorsi(g)
    assert [x['tipo'] for x in d] == ['', '', 'addio'] and [x['risposte'] for x in d] == [{}, {}, {'addio.ricordo': 'sì'}] and d[1]['titolo'] == ''
    scheda(g, 'Discorsi')
    for i in range(3):
        g.click(f'#main [data-a=selD] >> nth={i}')
        assert g.locator('#main .discorso').count() == 1 and g.is_disabled('[data-a=discInFondo]')
    importa(g, progetto_discorsi(id='nonelenco', discorsi={'a': 1}))
    assert discorsi(g) == []


def prova_discorsi_contenuti(g):
    r = g.evaluate("""() => {
      const id = new Set(Object.values(SCHEMI).flatMap(s => s[1].map(t => t.id))), male = [], unici = a => new Set(a).size === a.length;
      for (const [k, t] of Object.entries(DISCORSI_TIPI)) {
        for (const x of t.tappe) if (!id.has(x)) male.push(k + ': ' + x);
        if (!unici(t.passi.map(p => p[0])) || !unici(t.tappe)) male.push(k + ': doppioni');
        if (k !== 'libero' && !['nome', 'funzione', 'posizione', 'fuori', 'tecniche', 'rischi', 'esempi'].every(c => t[c])) male.push(k + ': campi');
      }
      const nei = DISCORSI_GRUPPI.flatMap(x => x[1]);
      if (JSON.stringify([...nei, 'libero'].sort()) !== JSON.stringify(Object.keys(DISCORSI_TIPI).sort())) male.push('gruppi');
      if (!unici(DISCORSI_COMUNI.map(p => p[0]))) male.push('comuni');
      return {male, n: nei.length}; }""")
    assert r == {'male': [], 'n': 13}, r


def prova_discorsi_cerca(g):
    importa(g, progetto_discorsi())
    g.click('#apriCerca'); g.check('#ctutto')
    g.fill('#cq', 'Fratelli')                   # nelle risposte
    assert g.locator('.trovato').count() == 1 and 'risposta' in g.inner_text('.trovato')
    g.fill('#cr', 'Sorelle'); g.click('#csost')
    g.wait_for_function("P.discorsi[0].risposte['battaglia.identita'] === 'Sorelle.'")
    g.fill('#cq', 'Uomini')                     # nella stesura
    assert g.locator('.trovato').count() == 1
    g.click('[data-vai]')
    assert g.evaluate('document.activeElement.dataset.k') == 'stesura' and g.evaluate('getSelection().toString()') == 'Uomini'


def prova_discorsi_schermo_stretto(g):
    dati = progetto_discorsi()
    dati['scene'][1]['titolo'] = 'Un titolo di scena molto lungo ' * 5
    importa(g, dati)
    for larghezza in (390, 320):
        g.set_viewport_size({'width': larghezza, 'height': 800})
        for nome in ('Discorsi', 'Scene'):
            scheda(g, nome)
            if nome == 'Discorsi':
                g.click('.spunti summary')
            assert g.evaluate('document.documentElement.scrollWidth - innerWidth') <= 0, (nome, larghezza)


def prova_istruzione_personale_nascosta(g):
    nuova_scena(g, 'x')
    assert g.is_hidden('[data-ai-personale]')
    g.select_option('[data-ai-prompt]', 'personale')
    assert g.is_visible('[data-ai-personale]')
    g.select_option('[data-ai-prompt]', 'sintesi')
    assert g.is_hidden('[data-ai-personale]')


# ---------- Riquadro Dialogo ----------
def progetto_dialogo(**altro):
    return {'formato': 'arcana-narrativa', 'schemaDati': 1, 'id': 'dial', 'titolo': 'D', 'avanzate': {'dialogo': True},
            'personaggi': [{'id': 'e', 'nome': 'Elena', 'voce': 'Frasi brevi.', 'desiderio': 'Partire.'}, {'id': 'b', 'nome': 'Bruno'}],
            'scene': [{'id': 's1', 'titolo': 'Porto', 'testo': 'Era sera.', 'presenti': ['e']}, {'id': 's2', 'titolo': 'Casa', 'testo': 'Alba.'}], **altro}


def prova_dialogo_attivazione(g):
    nuova_scena(g, 'x')
    assert g.locator('#dialogo').count() == 0
    prima = schede(g)
    scheda(g, 'Progetto'); g.check('[data-av=dialogo]')
    assert schede(g) == prima                   # nessuna scheda in più
    salvato(g); g.reload(); scheda(g, 'Scene')
    assert g.locator('#dialogo').count() == 1 and g.get_attribute('#dialogo', 'open') is None
    g.click('#dialogo summary')
    assert 'Segna i personaggi presenti' in g.inner_text('#dialogoVoci') and g.locator('#dialogo li').count() == 5


def prova_dialogo_voci(g):
    importa(g, progetto_dialogo())
    scheda(g, 'Scene'); g.click('#dialogo summary')
    voci = lambda: g.locator('#dialogo .voce').all_inner_texts()
    assert len(voci()) == 1 and 'Elena' in voci()[0] and 'Frasi brevi.' in voci()[0] and 'Partire.' in voci()[0]
    # i presenti cambiano senza ridisegnare il testo né spostare il cursore
    g.evaluate("() => { const t = document.querySelector('textarea[data-k=testo]'); t.dataset.segno = '1'; t.setSelectionRange(3, 3); }")
    g.check('input[data-k=presenti][value=b]')
    assert len(voci()) == 2 and voci()[1].count('non indicato') == 2
    g.select_option('select[data-k=pov]', 'terza:b'); g.uncheck('input[data-k=presenti][value=b]')
    assert len(voci()) == 2                     # resta come punto di vista
    g.select_option('select[data-k=pov]', '')
    assert len(voci()) == 1
    g.fill('#nuovoPg', 'Carla'); g.click('[data-a=pgVeloce]')
    assert len(voci()) == 2 and 'Carla' in voci()[1]
    assert g.evaluate("() => { const t = document.querySelector('textarea[data-k=testo]'); return [t.dataset.segno, t.selectionStart, t.value]; }") == ['1', 3, 'Era sera.']
    # resta aperto cambiando scena; il nome apre la scheda
    g.click('[data-a=selS][data-id=s2]')
    assert g.get_attribute('#dialogo', 'open') is not None and voci() == []
    g.click('[data-a=selS][data-id=s1]')
    g.click('.foglio .fmt [data-conc]')
    assert g.is_hidden('#dialogo')
    g.keyboard.press('Escape')
    assert g.is_visible('#dialogo')
    g.click('#dialogo [data-a=apriP][data-id=e]')
    assert g.input_value('#main input[data-k=nome]') == 'Elena'


def prova_dialogo_dati_vecchi_e_schermo_stretto(g):
    importa(g, progetto_dialogo(id='v17', avanzate={'luoghi': False, 'oggetti': False, 'relazioni': False, 'cronologia': False, 'mondo': False, 'discorsi': True}))
    assert g.evaluate('P.avanzate.dialogo') is False and 'Discorsi' in schede(g)
    dati = progetto_dialogo(id='lungo')
    dati['personaggi'][0].update(nome='Elena' * 20, voce='parolalunghissima' * 12)
    importa(g, dati)
    scheda(g, 'Scene'); g.click('#dialogo summary')
    for larghezza in (390, 320):
        g.set_viewport_size({'width': larghezza, 'height': 800})
        # il nome lunghissimo è anche nelle caselle dei presenti: qui si misura solo il riquadro
        assert g.evaluate("() => { const d = document.querySelector('#dialogo'); return d.scrollWidth - d.clientWidth; }") <= 0, larghezza
    importa(g, progetto_dialogo()); scheda(g, 'Scene')
    assert g.evaluate('document.documentElement.scrollWidth - innerWidth') <= 0
    g.click('#apriGuida')
    assert 'Scrivere i dialoghi' in g.inner_text('#guida')


# ---------- Spunti e fiocco di neve ----------
def prova_spunti_contenuti(g):
    r = g.evaluate("""() => {
      const v = SPUNTI.flatMap(x => x.voci), tutto = JSON.stringify([SPUNTI, MESCOLA, FIOCCO]);
      return {n: v.length, semi: new Set(v.map(x => x[0])).size, incipit: new Set(v.map(x => x[2])).size,
        pieni: v.every(x => x.length === 4 && x.every(t => t.trim())), dritti: tutto.includes("'"),
        generi: SPUNTI.flatMap(x => x.generi).filter(x => !GENERI_LETTERARI.includes(x)), passi: FIOCCO.length,
        campi: FIOCCO.filter(f => f.da && typeof P[f.da] !== 'string' || f.campo && typeof P[f.campo] !== 'string' || f.vai && !VISTE[f.vai]).length}; }""")
    assert r == {'n': 80, 'semi': 80, 'incipit': 80, 'pieni': True, 'dritti': False, 'generi': [], 'passi': 10, 'campi': 0}, r


def prova_spunti_uso(g):
    scheda(g, 'Progetto')
    g.fill('[data-k=genere]', 'Horror'); g.fill('[data-k=premessa]', 'La mia idea.')
    g.click('[data-a=spunti]')
    assert g.locator('#spGenere option:checked').inner_text() == 'Horror e gotico' and g.is_disabled('#spPrec')
    primo = g.inner_text('#spEsito')
    visti = {primo}
    for _ in range(7):
        g.click('#spNuovo'); visti.add(g.inner_text('#spEsito'))
    assert len(visti) == 8                      # nessuna ripetizione finché non sono finiti
    ultimo = g.inner_text('#spEsito'); g.click('#spNuovo'); assert g.inner_text('#spEsito') != ultimo
    for _ in range(8):
        g.click('#spPrec')
    assert g.inner_text('#spEsito') == primo and g.is_disabled('#spPrec')
    x = g.evaluate('spuntiStoria[spuntoPos]')
    g.click('#spUsa')
    assert g.locator('#fiocco[open]').count() == 1
    p = g.evaluate('P')
    assert p['premessa'] == f"La mia idea.\n\n{x['seme']} {x['gancio']}" and g.input_value('#fiocco [data-k=premessa]') == p['premessa']
    assert len(p['scene']) == 1 and p['scene'][0]['testo'] == x['incipit'] and p['scene'][0]['note'] == 'Semina: ' + x['semina']
    g.click('#annullaBtn')
    assert g.evaluate('P.premessa') == 'La mia idea.' and g.evaluate('P.scene.length') == 0
    # con una prima scena già scritta l'incipit va in una scena nuova, all'inizio; una vuota viene usata
    nuova_scena(g, 'Testo mio.')
    scheda(g, 'Progetto'); g.click('[data-a=spunti]'); g.click('#spUsa')
    s = g.evaluate('P.scene')
    assert len(s) == 2 and s[0]['titolo'] == 'Incipit' and s[1]['testo'] == 'Testo mio.'
    salvato(g); g.reload()
    assert [x['titolo'] for x in g.evaluate('P.scene')] == ['Incipit', '']
    scheda(g, 'Scene'); g.click('#main [data-a=selS] >> nth=0'); g.fill('textarea[data-k=testo]', '')
    scheda(g, 'Progetto'); g.click('[data-a=spunti]'); g.click('#spMescola')
    assert 'Combinazione casuale' in g.inner_text('#spEsito') and 'undefined' not in g.inner_text('#spEsito')
    g.click('#spUsa'); assert g.evaluate('P.scene.length') == 2 and g.evaluate('P.scene[0].testo') == ''
    scheda(g, 'Progetto'); g.click('[data-a=spunti]'); g.click('#spUsa')
    assert g.evaluate('P.scene.length') == 2 and g.evaluate('P.scene[0].testo') != ''


def prova_fiocco(g):
    scheda(g, 'Personaggi'); g.click('[data-a=aggiungiP]'); g.fill('#main input[data-k=nome]', 'Elena')
    scheda(g, 'Trama')
    assert g.locator('#fiocco').count() == 1 and g.get_attribute('#fiocco', 'open') is None
    prima = g.evaluate('controlli()')
    g.click('#fiocco summary')
    assert g.locator('#fiocco li').count() == 10 and g.locator('input[data-o=ta]').count() == 12   # affianca lo schema
    porta = '[data-a=fioccoPorta] >> nth=0'
    assert g.is_disabled(porta)
    g.fill('#fiocco [data-k=premessa]', 'Un notaio eredita.')
    assert g.is_enabled(porta)
    g.fill('[data-k=fioccoParagrafo]', 'Già scritto.')
    g.click(porta)
    assert g.input_value('[data-k=fioccoParagrafo]') == 'Già scritto.\n\nUn notaio eredita.'
    assert g.locator('#fiocco[open]').count() == 1
    g.click('#annullaBtn'); assert g.input_value('[data-k=fioccoParagrafo]') == 'Già scritto.'
    g.fill('[data-k=fioccoPagina]', 'La pagina.'); g.fill('[data-k=fioccoSinossi]', 'Quattro pagine di zaffiro.')
    assert g.evaluate('controlli()') == prima and g.evaluate('totale()') == 0
    with g.expect_download() as d:
        g.click('[data-a=esporta]')
    dati = json.loads(Path(d.value.path()).read_text(encoding='utf-8'))
    g.reload()
    assert g.evaluate('[P.premessa, P.fioccoParagrafo, P.fioccoPagina]') == ['Un notaio eredita.', 'Già scritto.', 'La pagina.']
    importa(g, {**dati, 'id': 'altro'})
    assert g.evaluate('[P.id, P.fioccoSinossi]') == ['altro', 'Quattro pagine di zaffiro.']
    # la ricerca apre il metodo sul punto giusto
    g.click('#apriCerca'); g.check('#ctutto'); g.fill('#cq', 'zaffiro'); g.click('[data-vai]')
    assert g.evaluate('document.activeElement.dataset.k') == 'fioccoSinossi' and g.evaluate('getSelection().toString()') == 'zaffiro'
    # cambiare schema non tocca il metodo
    g.select_option('#schema', 'kisho')
    if g.locator('dialog[open] button[value=si]').count():
        g.click('dialog[open] button[value=si]')
    assert g.input_value('[data-k=fioccoPagina]') == 'La pagina.'
    g.click('#fiocco [data-a=apriP] >> nth=0')
    assert g.input_value('#main input[data-k=nome]') == 'Elena'
    for k in ('fioccoPagina',):                 # progetto della 1.8, e valore non valido
        vecchio = {kk: v for kk, v in dati.items() if not kk.startswith('fiocco')}
        importa(g, {**vecchio, 'id': 'v18', k: 5})
        assert g.evaluate('[P.fioccoParagrafo, P.fioccoPagina]') == ['', '']


def prova_spunti_e_fiocco_schermo_stretto(g):
    for larghezza in (390, 320):
        g.set_viewport_size({'width': larghezza, 'height': 800})
        scheda(g, 'Progetto'); g.click('[data-a=spunti]')
        assert g.evaluate("() => { const d = document.querySelector('#spunti'); return d.scrollWidth - d.clientWidth; }") <= 0
        g.click('#spUsa')
        assert g.evaluate('document.documentElement.scrollWidth - innerWidth') <= 0, larghezza


# ---------- Ganci e semine ----------
def progetto_fili(**altro):
    return {'formato': 'arcana-narrativa', 'schemaDati': 1, 'id': 'fili', 'titolo': 'F', 'tipo': 'racconto',
            'scene': [{'id': f's{i}', 'titolo': f'Scena {c}', 'testo': 'x'} for i, c in enumerate('ABC', 1)],
            'fili': [{'id': 'f1', 'tipo': 'semina', 'titolo': 'La pistola', 'apre': 's1', 'chiude': 's3', 'descrizione': 'Sul camino.'},
                     {'id': 'f2', 'tipo': 'gancio', 'titolo': 'Chi ha bussato', 'apre': 's2'}], **altro}


def apri_fili(g):
    g.click('#nav button[data-id="Ganci e semine"]')


def titoli_controlli(g):
    return {t: d for t, d in g.evaluate('controlli()') if 'Ganci' in t}


def prova_fili_scheda(g):
    nuova_scena(g, 'Uno.'); nuova_scena(g, 'Due.')
    assert 'Ganci e semine' not in schede(g) and g.locator('[data-a=filoInScena]').count() == 0
    scheda(g, 'Progetto'); g.check('[data-av=fili]'); apri_fili(g)
    g.click('[data-a=aggiungiF]')
    g.fill('#main input[data-k=titolo]', 'La chiave')
    assert 'La chiave' in g.inner_text('#filiLista') and 'Da collocare (1)' in g.inner_text('#filiLista')
    g.select_option('select[data-k=apre]', index=1)
    assert 'Aperti (1)' in g.inner_text('#filiLista') and 'scena 1 → ?' in g.inner_text('#filiLista')
    g.select_option('select[data-k=tipo]', 'gancio')
    assert 'Trova risposta' in g.inner_text('#main .card')
    g.select_option('select[data-k=chiude]', index=2)
    assert g.evaluate('document.activeElement.dataset.k') == 'chiude'
    g.fill('#main textarea[data-k=descrizione]', 'Apre la soffitta.')
    assert 'Chiusi (1)' in g.inner_text('#filiLista')
    salvato(g); atteso = g.evaluate('P.fili')
    with g.expect_download() as d:
        g.click('[data-a=esporta]')
    dati = json.loads(Path(d.value.path()).read_text(encoding='utf-8'))
    g.reload(); assert g.evaluate('P.fili') == atteso and 'Ganci e semine' in schede(g)
    importa(g, {**dati, 'id': 'altro'}); assert g.evaluate('P.fili') == atteso
    # dalla scheda Scene
    scheda(g, 'Scene'); g.click('#main [data-a=selS] >> nth=1')
    assert 'Si chiudono qui' in g.inner_text('.fili') and 'Si aprono qui' not in g.inner_text('.fili')
    g.click('.fili [data-a=apriF]'); assert g.input_value('#main input[data-k=titolo]') == 'La chiave'
    g.click('#main [data-a=apriScena] >> nth=0'); g.click('[data-a=filoInScena]')
    assert g.locator('select[data-k=apre]').input_value() == g.evaluate('P.scene[0].id') and g.evaluate('P.fili.length') == 2


def prova_fili_controlli(g):
    importa(g, progetto_fili())
    assert 'Ganci e semine' in schede(g)        # attiva da sola se ci sono dati
    assert titoli_controlli(g) == {'Ganci e semine rimasti aperti': 'Chi ha bussato (scena 2)'}
    # spostando le scene l'ordine si rovescia
    scheda(g, 'Scene'); g.click('[data-a=selS][data-id=s3]')
    for _ in range(2):
        g.click('#main .card [data-a=su][data-o=sc]')
    assert titoli_controlli(g)['Ganci e semine chiusi prima di essere aperti'] == 'La pistola (scena 2 → 1)'
    apri_fili(g); g.click('[data-a=selF][data-id=f1]')
    assert g.locator('#filoNota').count() == 1 and g.locator('dialog[open]').count() == 0
    scheda(g, 'Progetto'); g.uncheck('[data-av=fili]')
    assert titoli_controlli(g) == {} and g.evaluate('P.fili.length') == 2


def prova_fili_eliminazioni_e_ricerca(g):
    importa(g, progetto_fili())
    scheda(g, 'Scene'); g.click('[data-a=selS][data-id=s1]'); conferma_eliminazione(g, 'sc')
    assert g.evaluate('[P.fili.length, P.fili[0].apre, P.fili[0].chiude]') == [2, '', 's3']
    assert titoli_controlli(g) == {'Ganci e semine rimasti aperti': 'Chi ha bussato (scena 1)'}
    g.click('#annullaBtn'); assert g.evaluate('P.fili[0].apre') == 's1'
    apri_fili(g); g.click('[data-a=selF][data-id=f1]'); conferma_eliminazione(g, 'fi')
    assert g.evaluate('P.fili.length') == 1
    g.click('#annullaBtn'); assert g.evaluate('P.fili.length') == 2
    # la ricerca riattiva la scheda spenta
    scheda(g, 'Progetto'); g.uncheck('[data-av=fili]')
    g.click('#apriCerca'); g.check('#ctutto'); g.fill('#cq', 'camino'); g.click('[data-vai]')
    assert 'Ganci e semine' in schede(g) and g.evaluate('getSelection().toString()') == 'camino'


def prova_fili_dati_e_schermo_stretto(g):
    vecchio = progetto_fili(id='v19'); del vecchio['fili']
    importa(g, vecchio); assert g.evaluate('P.fili') == [] and 'Ganci e semine' not in schede(g)
    importa(g, progetto_fili(id='rotto', fili=[{'id': 'a', 'tipo': 'boh', 'titolo': 3, 'apre': 'manca'}, None, 'x']))
    assert g.evaluate('P.fili') == [{'id': 'a', 'titolo': '', 'descrizione': '', 'apre': 'manca', 'chiude': '', 'tipo': 'semina'}]
    apri_fili(g); assert 'Da collocare (1)' in g.inner_text('#filiLista') and titoli_controlli(g) == {}
    dati = progetto_fili(); dati['fili'][0]['titolo'] = 'parolalunghissima' * 8
    importa(g, dati)
    for larghezza in (390, 320):
        g.set_viewport_size({'width': larghezza, 'height': 800})
        apri_fili(g); assert g.evaluate('document.documentElement.scrollWidth - innerWidth') <= 0, larghezza
        scheda(g, 'Scene'); g.click('[data-a=selS][data-id=s1]')
        assert g.evaluate("() => { const d = document.querySelector('.fili'); return d.scrollWidth - d.clientWidth; }") <= 0, larghezza


API = 'https://api.anthropic.com/v1/'


class Claude:
    """API simulata: risponde con i turni in coda e conserva le richieste ricevute."""
    def __init__(self, g, *turni):
        self.turni, self.richieste, self.testate = list(turni), [], []
        g.route(API + '**', self.rispondi)

    def rispondi(self, via):
        cors = {'access-control-allow-origin': '*'}
        self.testate.append(via.request.headers)
        if '/models/' in via.request.url:
            ok = via.request.headers['x-api-key'] == 'sk-prova'
            return via.fulfill(status=200 if ok else 401, headers=cors, json={'id': 'm'} if ok else {'type': 'error', 'error': {'message': 'invalid <b>x-api-key</b>'}})
        self.richieste.append(via.request.post_data_json)
        t = self.turni.pop(0)
        if isinstance(t, int):
            return via.fulfill(status=t, headers=cors, json={'type': 'error', 'error': {'message': 'prova'}})
        via.fulfill(status=200, headers={**cors, 'content-type': 'text/event-stream; charset=utf-8'}, body=t)


def flusso(*blocchi, fine=None, chiudi=True):
    """Blocchi: stringa = testo, dizionario = proposta (o blocco già pronto, se ha «type»)."""
    ev = [{'type': 'message_start', 'message': {'model': 'claude-opus-5-6', 'usage': {'input_tokens': 1000, 'output_tokens': 1}}}]
    for i, b in enumerate(blocchi):
        if isinstance(b, str):
            inizio, delta = {'type': 'text', 'text': ''}, [{'type': 'text_delta', 'text': b[:3]}, {'type': 'text_delta', 'text': b[3:]}]
        elif b.get('type') == 'thinking':
            inizio, delta = {'type': 'thinking', 'thinking': '', 'signature': ''}, [{'type': 'thinking_delta', 'thinking': ''}, {'type': 'signature_delta', 'signature': 'firma'}]
        elif 'type' in b:
            inizio, delta = b, []
        else:
            j = json.dumps(b, ensure_ascii=False)
            inizio, delta = {'type': 'tool_use', 'id': f'uso{i}', 'name': 'proponi_modifica', 'input': {}}, [{'type': 'input_json_delta', 'partial_json': x} for x in (j[:9], j[9:])]
        ev += [{'type': 'content_block_start', 'index': i, 'content_block': inizio}, *({'type': 'content_block_delta', 'index': i, 'delta': d} for d in delta), {'type': 'content_block_stop', 'index': i}]
    fine = fine or ('tool_use' if any(isinstance(b, dict) and 'type' not in b for b in blocchi) else 'end_turn')
    if chiudi:
        ev += [{'type': 'message_delta', 'delta': {'stop_reason': fine}, 'usage': {'output_tokens': 500}}, {'type': 'message_stop'}]
    return ''.join(f"event: {e['type']}\ndata: {json.dumps(e, ensure_ascii=False)}\n\n" for e in ev)


TESTO_COLL = 'Il traghetto era in ritardo.\nMarta era molto "arrabbiata" con Elio.\nElio taceva.\nPoi Elio taceva.'


def progetto_coll(**altro):
    return {'formato': 'arcana-narrativa', 'schemaDati': 1, 'id': 'coll', 'titolo': 'Il molo', 'tipo': 'racconto', 'genere': 'Noir',
            'personaggi': [{'id': 'p1', 'nome': 'Marta', 'difetto': 'Orgogliosa'}, {'id': 'p2', 'nome': 'Assente', 'difetto': 'SEGRETO'}],
            'scene': [{'id': 's1', 'titolo': 'Partenza', 'testo': TESTO_COLL, 'presenti': ['p1'], 'pov': 'terza:p1'},
                      {'id': 's2', 'titolo': 'Arrivo', 'sintesi': 'Marta torna.', 'testo': 'ALTRA SCENA'}], **altro}


def attiva_coll(g, *turni, **altro):
    c = Claude(g, *turni)
    importa(g, progetto_coll(**altro)); scheda(g, 'Scene')
    g.click('#apriColl'); g.fill('#collChiave', 'sk-prova'); g.click('#collAttiva')
    g.wait_for_selector('#collChat:not([hidden])')
    return c


def chiedi_coll(g, testo):
    g.fill('#collTesto', testo); g.click('#collInviaBtn')
    g.wait_for_selector('#collInviaBtn:not([hidden])')


def inviato(richiesta):
    """Testo dell'ultimo messaggio spedito."""
    return '\n'.join(b.get('text') or b.get('content') for b in richiesta['messages'][-1]['content'])


def seleziona(g, passo):
    g.evaluate("""p => { const t = document.querySelector('textarea[data-k=testo]'), i = t.value.indexOf(p); t.focus(); t.setSelectionRange(i, i + p.length); }""", passo)


def prova_coll_chiave(g):
    c = Claude(g)
    assert g.is_hidden('#coll')
    g.click('#apriColl'); g.click('#collAttiva'); assert 'Incolla' in g.inner_text('#collEsito') and not c.testate
    g.fill('#collChiave', 'sbagliata'); g.click('#collAttiva')
    g.wait_for_function("document.querySelector('#collEsito').textContent.includes('non è valida')")
    assert g.locator('#collEsito b').count() == 0 and g.is_hidden('#collChat')
    g.fill('#collChiave', 'sk-prova'); g.click('#collAttiva'); g.wait_for_selector('#collChat:not([hidden])')
    dove = "[sessionStorage, localStorage].map(x => x.getItem('arcana-collaboratore-chiave'))"
    assert g.evaluate(dove) == ['sk-prova', None] and g.input_value('#collChiave') == ''
    g.click('#collOpzioni'); g.check('#collRicordaSi'); assert g.evaluate(dove) == [None, 'sk-prova']
    # non entra né nel progetto né nelle copie
    salvato(g)
    with g.expect_download() as d:
        g.click('[data-a=esporta]')
    assert 'sk-prova' not in Path(d.value.path()).read_text(encoding='utf-8')
    assert 'sk-prova' not in g.evaluate("(async () => JSON.stringify([await tutti(), await leggiCopie(P.id)]))()")
    g.reload(); g.click('#apriColl'); assert g.is_visible('#collChat')
    g.click('#collOpzioni'); g.click('#collDimentica')
    assert g.evaluate(dove) == [None, None] and g.is_visible('#collSenzaChiave') and not c.richieste


def prova_coll_altri_indirizzi_bloccati(g):
    assert g.evaluate("fetch('https://example.org/').then(() => 'passa', () => 'bloccata')") == 'bloccata'


def prova_coll_contesto(g):
    c = attiva_coll(g, flusso({'type': 'thinking'}, 'Sì, è **coerente**.'), flusso('Ancora.'), flusso('Infine.'))
    g.click('#collVedi'); anteprima = g.inner_text('#collInvio pre'); g.click('#collInvioChiudi')
    chiedi_coll(g, 'Marta è coerente?')
    r, t = c.richieste[0], inviato(c.richieste[0])
    for atteso in ('Genere: Noir', 'Orgogliosa', 'terza persona, Marta', TESTO_COLL, 'Marta è coerente?'):
        assert atteso in t, atteso
    assert 'SEGRETO' not in t and 'ALTRA SCENA' not in t and 'Marta torna' not in t and '<passaggio_selezionato>' not in t
    assert TESTO_COLL in anteprima and r['system'] in anteprima and 'proponi_modifica' in anteprima
    assert r['model'] == 'claude-opus-5-6' and r['stream'] and 'thinking' not in r and 'temperature' not in r
    assert c.testate[-1]['anthropic-dangerous-direct-browser-access'] == 'true' and c.testate[-1]['x-api-key'] == 'sk-prova'
    assert g.inner_text('.voce-ai strong') == 'coerente' and '$' in g.inner_text('#collCosto')
    # il contesto già inviato non si ripete; la conversazione precedente resta identica, ragionamenti compresi
    seleziona(g, 'Elio taceva.'); assert '2 parole' in g.inner_text('#collPasso')
    g.check('[data-vede=sintesi]'); chiedi_coll(g, 'E qui?')
    r2, t2 = c.richieste[1], inviato(c.richieste[1])
    assert r2['messages'][0] == r['messages'][0] and (r2['system'], r2['tools']) == (r['system'], r['tools'])
    assert r2['messages'][1]['content'] == [{'type': 'thinking', 'thinking': '', 'signature': 'firma'}, {'type': 'text', 'text': 'Sì, è **coerente**.'}]
    assert '<passaggio_selezionato>\nElio taceva.\n' in t2 and '2. Arrivo: Marta torna.' in t2 and 'Noir' not in t2 and '<scena>' not in t2
    # una scena modificata si rimanda
    g.fill('textarea[data-k=testo]', 'Nuovo testo.'); chiedi_coll(g, 'Ora?')
    assert 'Nuovo testo.' in inviato(c.richieste[2]) and c.richieste[2]['messages'][:4][:3] == r2['messages']


def prova_coll_sostituisci(g):
    nuovo = 'Marta posò la valigia.\n«Vai tu» disse.'; vecchio = 'Marta era molto "arrabbiata" con Elio.'
    c = attiva_coll(g, flusso('Ecco.', {'originale': vecchio, 'nuovo': nuovo, 'motivo': 'Mostra.'}), flusso('Bene.'), flusso('Ok.'))
    chiedi_coll(g, 'Mostra la rabbia')
    assert g.evaluate('P.scene[0].testo') == TESTO_COLL      # da sola non cambia nulla
    assert g.inner_text('.proposta del') == vecchio and g.inner_text('.proposta ins') == nuovo
    scheda(g, 'Trama'); g.click('[data-coll=sostituisci]')   # da un'altra scheda riapre la scena
    atteso = TESTO_COLL.replace(vecchio, nuovo)
    assert g.input_value('textarea[data-k=testo]') == atteso == g.evaluate('P.scene[0].testo')
    assert 'Sostituito' in g.inner_text('.proposta')
    g.focus('textarea[data-k=testo]'); g.keyboard.press('Control+z')
    assert g.evaluate('P.scene[0].testo') == TESTO_COLL and g.is_visible('[data-coll=sostituisci]')
    g.click('[data-coll=sostituisci]'); assert g.evaluate('P.scene[0].testo') == atteso
    chiedi_coll(g, 'Grazie')
    primo = c.richieste[1]['messages'][-1]['content'][0]
    assert primo['type'] == 'tool_result' and primo['tool_use_id'] == 'uso1' and 'accettato' in primo['content']
    assert c.richieste[1]['messages'][1]['content'][1] == {'type': 'tool_use', 'id': 'uso1', 'name': 'proponi_modifica', 'input': {'originale': vecchio, 'nuovo': nuovo, 'motivo': 'Mostra.'}}
    chiedi_coll(g, 'Ancora'); assert not any(b['type'] == 'tool_result' for b in c.richieste[2]['messages'][-1]['content'])
    salvato(g); g.reload(); assert g.evaluate('P.scene[0].testo') == atteso


def prova_coll_testo_cambiato_e_ripetuto(g):
    p = lambda o, n='Zac.': {'originale': o, 'nuovo': n, 'motivo': ''}
    c = attiva_coll(g, flusso(p('Il traghetto era in ritardo.'), p('Elio taceva.'), p('Non esiste.'), p('')), flusso(p('Elio taceva.')))
    chiedi_coll(g, 'x')
    assert g.locator('[data-coll=sostituisci]').count() == 1 and g.locator('.proposta .avviso').count() == 3
    testo = TESTO_COLL.replace('era in ritardo', 'arrivò'); g.fill('textarea[data-k=testo]', testo)
    g.click('[data-coll=sostituisci]')
    assert g.evaluate('P.scene[0].testo') == testo and 'è cambiato' in g.inner_text('.proposta >> nth=0')
    # con la selezione si sa quale delle due occorrenze cambiare
    g.evaluate("(() => { const t = document.querySelector('textarea[data-k=testo]'); t.focus(); t.setSelectionRange(t.value.lastIndexOf('Poi'), t.value.length); })()")
    chiedi_coll(g, 'y')
    esiti = c.richieste[1]['messages'][-1]['content'][:4]
    assert [e.get('is_error', False) for e in esiti] == [False, True, True, True]
    g.fill('textarea[data-k=testo]', 'Prima riga.\n' + testo)   # lo spostamento non conta
    g.click('.voce-ai:last-child [data-coll=sostituisci]')
    assert g.evaluate('P.scene[0].testo') == 'Prima riga.\n' + testo[:-len('Elio taceva.')] + 'Zac.'


def prova_coll_commento_e_scarto(g):
    o = 'Marta era molto "arrabbiata" con Elio.'
    attiva_coll(g, flusso({'originale': o, 'nuovo': 'Marta <i>tacque</i>.', 'motivo': 'Sobrio.'}, {'originale': 'Elio', 'nuovo': 'Lui', 'motivo': ''}))
    chiedi_coll(g, 'x'); assert g.locator('.proposta i').count() == 0
    g.click('[data-coll=commento]'); g.click('.proposta >> nth=1 >> [data-coll=scarta]')
    assert g.evaluate('P.scene[0].testo') == TESTO_COLL and 'Scartata' in g.inner_text('.proposta >> nth=1')
    scheda(g, 'Lettura')
    assert g.inner_text('.commentato') == 'Marta era molto “arrabbiata” con Elio.' and 'Sobrio.' in g.inner_text('.nota')
    assert g.locator('.nota .avviso').count() == 0


def prova_coll_scena_vuota(g):
    attiva_coll(g, flusso({'originale': '', 'nuovo': 'Era notte.', 'motivo': ''}), scene=[{'id': 's1', 'titolo': 'V', 'testo': ''}])
    chiedi_coll(g, 'Comincia'); g.click('[data-coll=sostituisci]'); assert g.evaluate('P.scene[0].testo') == 'Era notte.'


def prova_coll_errori(g):
    c = attiva_coll(g, 429, flusso('A metà', chiudi=False), flusso('Parte', {'originale': 'Elio', 'nuovo': 'x', 'motivo': ''}, fine='max_tokens'), flusso('No', fine='refusal'), flusso('Fine.'))
    chiedi_coll(g, 'domanda')
    assert 'Troppe richieste' in g.inner_text('#collErrore') and g.input_value('#collTesto') == 'domanda' and g.locator('.voce-tu').count() == 0
    chiedi_coll(g, 'domanda'); assert g.is_hidden('#collErrore') and 'interrotta' in g.inner_text('.voce-ai .avviso')
    chiedi_coll(g, 'seconda'); assert 'troncata' in g.inner_text('.voce-ai:last-child') and g.locator('.proposta').count() == 0
    chiedi_coll(g, 'terza'); assert 'sicurezza' in g.inner_text('#collErrore') and g.input_value('#collTesto') == 'terza'
    chiedi_coll(g, 'quarta')
    m = c.richieste[-1]['messages']
    assert [x['role'] for x in m] == ['user', 'assistant'] * 2 + ['user'] and m[1]['content'] == [{'type': 'text', 'text': 'A metà'}] and m[3]['content'] == [{'type': 'text', 'text': 'Parte'}]


def prova_coll_ripiego(g):
    salto = {'type': 'fallback', 'from': {'model': 'claude-opus-5-6'}, 'to': {'model': 'claude-opus-5-5'}}
    c = attiva_coll(g, flusso({'type': 'thinking'}, 'Inizio', salto, {'type': 'thinking'}, ' e fine.'), flusso('Ok.'))
    chiedi_coll(g, 'x'); assert 'Inizio e fine.' in g.inner_text('.voce-ai')
    chiedi_coll(g, 'y'); assert [b['type'] for b in c.richieste[1]['messages'][1]['content']] == ['text', 'fallback', 'thinking', 'text']


def prova_coll_interrompi(g):
    attiva_coll(g)
    # una risposta che resta aperta: il primo pezzo arriva, il resto no
    g.evaluate("""pezzi => { let n = 0; window.fetch = async (u, o) => new Response(new ReadableStream({start(c) {
      if (n++) c.enqueue(new TextEncoder().encode(pezzi)); o.signal.addEventListener('abort', () => c.error(new DOMException('x', 'AbortError'))); }})); }""", flusso('Prima parte', chiudi=False))
    g.fill('#collTesto', 'uno'); g.press('#collTesto', 'Control+Enter'); g.click('#collFerma'); g.wait_for_selector('#collInviaBtn:not([hidden])')
    assert g.input_value('#collTesto') == 'uno' and 'interrotta' in g.inner_text('#collErrore')
    g.click('#collInviaBtn'); g.wait_for_function("document.querySelector('.voce-ai .detto')?.textContent === 'Prima parte'")
    g.click('#collFerma'); g.wait_for_selector('#collInviaBtn:not([hidden])')
    assert 'Prima parte' in g.inner_text('.voce-ai') and g.evaluate('collConv().messaggi.length') == 2
    g.click('#collNuova'); g.click('dialog[open] button[value=si]')
    assert g.locator('.voce-tu').count() == 0 and g.evaluate('collConv().messaggi.length') == 0


def prova_coll_progetti_separati(g):
    c = attiva_coll(g, flusso('Uno.'), flusso('Due.')); chiedi_coll(g, 'del primo')
    importa(g, progetto_coll(id='coll2', titolo='Altro')); assert g.locator('.voce-tu').count() == 0
    chiedi_coll(g, 'del secondo'); assert len(c.richieste[1]['messages']) == 1
    g.select_option('#progetti', 'coll'); g.wait_for_function("document.querySelector('.voce-tu')?.textContent.includes('del primo')")


def prova_coll_aspetto(g):
    attiva_coll(g, flusso('x', {'originale': 'Elio', 'nuovo': 'parolalunghissima' * 12, 'motivo': ''})); chiedi_coll(g, 'parolalunghissima' * 12)
    for larghezza in (1280, 1040, 768, 390, 320):
        g.set_viewport_size({'width': larghezza, 'height': 800})
        for nome in ('Scene', 'Lettura', 'Progetto'):
            g.evaluate("v => { vista = v; disegna(); }", nome)
            assert g.evaluate('document.documentElement.scrollWidth - innerWidth') <= 0, (larghezza, nome)
        assert g.evaluate("(() => { const d = document.querySelector('#collVoci'); return d.scrollWidth - d.clientWidth; })()") <= 0, larghezza
        assert g.evaluate("document.querySelector('#collInviaBtn').getBoundingClientRect().bottom") <= 800
    g.set_viewport_size({'width': 1280, 'height': 800}); scheda(g, 'Scene')
    g.evaluate("document.body.classList.add('concentrato')"); assert g.is_hidden('#coll')
    g.evaluate("document.body.classList.remove('concentrato')"); g.emulate_media(media='print'); assert g.is_hidden('#coll')


ALTRE = {'chatgpt': 'https://api.openai.com/v1/', 'gemini': 'https://generativelanguage.googleapis.com/v1beta/', 'openrouter': 'https://openrouter.ai/api/v1/'}


class Altra(Claude):
    """Come Claude, per un altro servizio."""
    def __init__(self, g, k, *turni):
        self.turni, self.richieste, self.testate, self.indirizzi, self.k = list(turni), [], [], [], k
        g.route(ALTRE[k] + '**', self.rispondi)

    def rispondi(self, via):
        q, cors = via.request, {'access-control-allow-origin': '*'}
        self.testate.append(q.headers); self.indirizzi.append(q.url[len(ALTRE[self.k]):])
        if q.method == 'GET':
            ok = (q.headers.get('x-goog-api-key') or q.headers.get('authorization')) in ('sk-prova', 'Bearer sk-prova')
            if ok:
                return via.fulfill(status=200, headers=cors, json={})
            # Gemini risponde 400 anche quando la chiave è sbagliata
            return via.fulfill(status=400 if self.k == 'gemini' else 401, headers=cors, json={'error': {'message': 'API key not valid.' if self.k == 'gemini' else 'no'}})
        self.richieste.append(q.post_data_json)
        t = self.turni.pop(0)
        if isinstance(t, tuple):
            return via.fulfill(status=t[0], headers=cors, json={'error': t[1]})
        via.fulfill(status=200, headers={**cors, 'content-type': 'text/event-stream; charset=utf-8'}, body=t)


def sse(eventi, chiave):
    return ': commento\n\n' + ''.join(f"event: {e[chiave]}\ndata: {json.dumps(e, ensure_ascii=False)}\n\n" for e in eventi) + 'data: [DONE]\n\n'


def elementi_responses(*blocchi):
    return [{'type': 'reasoning', 'id': 'rs0', 'summary': [], 'encrypted_content': 'cifrato'}] + [
        {'type': 'message', 'id': f'm{i}', 'role': 'assistant', 'status': 'completed', 'phase': 'final_answer', 'content': [{'type': 'output_text', 'text': b, 'annotations': []}]} if isinstance(b, str)
        else {'type': 'function_call', 'id': f'fc{i}', 'call_id': f'uso{i}', 'name': 'proponi_modifica', 'arguments': json.dumps(b, ensure_ascii=False)} for i, b in enumerate(blocchi)]


def flusso_responses(*blocchi, fine='completed', perche=None, chiudi=True, **uso):
    ev = [{'type': 'response.created', 'response': {}}]
    for i, x in enumerate(elementi_responses(*blocchi)):
        ev.append({'type': 'response.output_item.added', 'output_index': i, 'item': {**x, 'content': [], 'arguments': ''}})
        if x['type'] == 'message':
            t = x['content'][0]['text']; ev += [{'type': 'response.output_text.delta', 'output_index': i, 'delta': d} for d in (t[:3], t[3:])]
        elif x['type'] == 'function_call':
            ev += [{'type': 'response.function_call_arguments.delta', 'output_index': i, 'delta': d} for d in (x['arguments'][:9], x['arguments'][9:])]
        if chiudi:
            ev.append({'type': 'response.output_item.done', 'output_index': i, 'item': x})
    if chiudi:
        ev.append({'type': 'response.' + fine, 'response': {'model': 'm', 'incomplete_details': {'reason': perche}, 'error': {'message': 'guasto'}, 'usage': {'input_tokens': 1000, 'input_tokens_details': {'cached_tokens': 500}, 'output_tokens': 1000, **uso}}})
    return sse(ev, 'type')


def passi_gemini(*blocchi):
    return [{'type': 'thought', 'signature': 'firma'}] + [{'type': 'model_output', 'content': [{'type': 'text', 'text': b}]} if isinstance(b, str)
        else {'type': 'function_call', 'id': f'uso{i}', 'name': 'proponi_modifica', 'arguments': b} for i, b in enumerate(blocchi)]


def flusso_gemini(*blocchi, fine='completed', chiudi=True):
    ev = [{'event_type': 'interaction.created', 'interaction': {'status': 'in_progress'}}]
    for i, x in enumerate(passi_gemini(*blocchi)):
        inizio, delta = {'type': x['type']}, []
        if x['type'] == 'thought':
            delta = [{'type': 'thought_signature', 'signature': 'firma'}]
        elif x['type'] == 'model_output':      # il testo può cominciare già nel primo evento
            t = x['content'][0]['text']; inizio['content'] = [{'type': 'text', 'text': t[:3]}]; delta = [{'type': 'text', 'text': t[3:]}]
        else:
            j = json.dumps(x['arguments'], ensure_ascii=False); inizio = {**x, 'arguments': {}}; delta = [{'type': 'arguments_delta', 'arguments': d} for d in (j[:9], j[9:])]
        ev += [{'event_type': 'step.start', 'index': i, 'step': inizio}, *({'event_type': 'step.delta', 'index': i, 'delta': d} for d in delta), {'event_type': 'step.stop', 'index': i}]
    if chiudi:
        ev.append({'event_type': 'interaction.completed', 'interaction': {'status': fine, 'usage': {'total_input_tokens': 1000, 'total_cached_tokens': 500, 'total_output_tokens': 600, 'total_thought_tokens': 400}}})
    return sse(ev, 'event_type')


def attiva_altra(g, k, *turni):
    c = Altra(g, k, *turni)
    importa(g, progetto_coll()); scheda(g, 'Scene')
    g.click('#apriColl'); g.select_option('#collServizio', k)
    g.fill('#collChiave', 'sbagliata'); g.click('#collAttiva')
    g.wait_for_function("document.querySelector('#collEsito').textContent.includes('non è valida')")
    g.fill('#collChiave', 'sk-prova'); g.click('#collAttiva'); g.wait_for_selector('#collChat:not([hidden])')
    return c


VECCHIO = 'Marta era molto "arrabbiata" con Elio.'
PROPOSTA = {'originale': VECCHIO, 'nuovo': 'Marta posò la «valigia».', 'motivo': 'Mostra.'}


def giro_completo(g):
    """Domanda, proposta accettata, seconda domanda: uguale per tutti i servizi."""
    chiedi_coll(g, 'Mostra la rabbia')
    assert g.inner_text('.voce-ai .detto') == 'Ecco.' and g.inner_text('.proposta del') == VECCHIO
    g.click('[data-coll=sostituisci]'); assert g.evaluate('P.scene[0].testo') == TESTO_COLL.replace(VECCHIO, PROPOSTA['nuovo'])
    chiedi_coll(g, 'Grazie'); assert g.is_hidden('#collErrore') and 'Prego.' in g.inner_text('.voce-ai:last-child')


def prova_coll_chatgpt(g):
    c = attiva_altra(g, 'chatgpt', flusso_responses('Ecco.', PROPOSTA), flusso_responses('Prego.'))
    assert c.indirizzi == ['models/gpt-6.2-sol'] * 2 and not c.richieste
    giro_completo(g)
    r, r2 = c.richieste
    assert c.indirizzi[2:] == ['responses'] * 2 and c.testate[-1]['authorization'] == 'Bearer sk-prova'
    assert r['model'] == 'gpt-6.2-sol' and r['store'] is False and r['stream'] and 'Parla' not in r['instructions'] and r['tools'][0]['strict'] is True
    schema = r['tools'][0]['parameters']; assert set(schema['required']) == set(schema['properties']) and schema['additionalProperties'] is False
    assert [x['role'] for x in r['input']] == ['user'] and TESTO_COLL in r['input'][0]['content'][-2]['text'] and r['input'][0]['content'][-1] == {'type': 'input_text', 'text': 'Mostra la rabbia'}
    assert r2['input'][0] == r['input'][0] and r2['input'][1:4] == elementi_responses('Ecco.', PROPOSTA)
    assert r2['input'][4]['type'] == 'function_call_output' and r2['input'][4]['call_id'] == 'uso1' and 'accettato' in r2['input'][4]['output'] and r2['input'][5]['role'] == 'user'
    # 500 nuovi a 2 $, 500 riletti a 0,1 $, 1000 ricevuti a 10 $ per milione, due volte
    assert abs(g.evaluate('collConv().costo') - 2 * .01105) < 1e-9


def prova_coll_openrouter(g):
    c = attiva_altra(g, 'openrouter', flusso_responses('Ecco.', PROPOSTA, cost=.0123), flusso_responses('Prego.', cost=.01), flusso_responses('Parte', chiudi=False), flusso_responses('Fine.', cost=0))
    assert c.indirizzi == ['key'] * 2
    giro_completo(g)
    r = c.richieste[0]
    assert r['model'] == 'mistralai/mistral-large-4-0' and r['provider'] == {'data_collection': 'deny'} and 'reasoning' not in r and r['store'] is False
    assert abs(g.evaluate('collConv().costo') - .0223) < 1e-9
    chiedi_coll(g, 'x'); assert 'interrotta' in g.inner_text('.voce-ai:last-child .avviso')
    chiedi_coll(g, 'y'); parte = c.richieste[3]['input'][-2]
    assert parte['role'] == 'assistant' and parte['id'] and parte['content'][0] == {'type': 'output_text', 'text': 'Parte', 'annotations': []}
    # nome del modello scritto a mano
    g.click('#collOpzioni'); assert g.is_hidden('#collModello') and g.is_visible('#collModelloLibero')
    g.focus('#collModelloLibero'); assert g.input_value('#collModelloLibero') == ''      # così l'elenco è completo
    g.press('#collModelloLibero', 'Tab'); assert g.input_value('#collModelloLibero') == 'mistralai/mistral-large-4-0'
    g.fill('#collModelloLibero', 'senza barra'); g.press('#collModelloLibero', 'Tab')
    assert 'azienda/modello' in g.inner_text('#collModelloEsito') and g.evaluate('collModello()') == 'mistralai/mistral-large-4-0'
    g.fill('#collModelloLibero', 'x-ai/grok-4.7'); g.press('#collModelloLibero', 'Tab')
    g.click('#collOpzioni'); assert 'x-ai/grok-4.7' in g.inner_text('#collChi') and g.locator('.voce-tu').count() == 0
    g.reload(); assert g.evaluate('[collOpz.servizio, collModello()]') == ['openrouter', 'x-ai/grok-4.7']


def prova_coll_gemini(g):
    c = attiva_altra(g, 'gemini', flusso_gemini('Ecco.', PROPOSTA, fine='requires_action'), flusso_gemini('Prego.'), flusso_gemini('Parte', fine='incomplete'), flusso_gemini('Fine.'))
    assert c.indirizzi == ['models/gemini-4-neon'] * 2
    giro_completo(g)
    r, r2 = c.richieste
    assert c.indirizzi[-1] == 'interactions?alt=sse' and c.testate[-1]['x-goog-api-key'] == 'sk-prova' and 'authorization' not in c.testate[-1]
    assert r['store'] is False and r['stream'] and 'proponi_modifica' in r['system_instruction'] and 'additionalProperties' not in r['tools'][0]['parameters']
    assert r2['input'][0] == r['input'][0] and r2['input'][0]['type'] == 'user_input' and r2['input'][1:4] == passi_gemini('Ecco.', PROPOSTA)
    esito = r2['input'][4]; assert (esito['type'], esito['name'], esito['call_id']) == ('function_result', 'proponi_modifica', 'uso1') and 'accettato' in esito['result'][0]['text']
    assert abs(g.evaluate('collConv().costo') - 2 * (500 * 3 + 500 * .15 + 1000 * 15) / 1e6) < 1e-9
    chiedi_coll(g, 'x'); assert 'troncata' in g.inner_text('.voce-ai:last-child .avviso')
    chiedi_coll(g, 'y'); assert c.richieste[3]['input'][-2] == {'type': 'model_output', 'content': [{'type': 'text', 'text': 'Parte'}]}


def prova_coll_altre_errori(g):
    c = attiva_altra(g, 'chatgpt', (429, {'code': 'insufficient_quota', 'message': 'no'}), flusso_responses('x', fine='failed'), flusso_responses('x', fine='incomplete', perche='content_filter'), flusso_responses('Ciao', fine='incomplete', perche='max_output_tokens'),
                     flusso_responses('Uno', 'Due'), flusso_responses({'originale': 'solo'}), flusso_responses('Ok.'))
    chiedi_coll(g, 'domanda'); assert 'credito' in g.inner_text('#collErrore') and g.input_value('#collTesto') == 'domanda'
    chiedi_coll(g, 'domanda'); assert 'guasto' in g.inner_text('.voce-ai .avviso')
    chiedi_coll(g, 'due'); assert 'ChatGPT non ha risposto' in g.inner_text('#collErrore')
    chiedi_coll(g, 'tre'); assert 'troncata' in g.inner_text('.voce-ai:last-child') and c.richieste[3]['input'][-2] == {'role': 'assistant', 'content': 'x'}
    chiedi_coll(g, 'quattro'); assert g.locator('.voce-ai:last-child .detto p').count() == 2      # due messaggi non si attaccano
    chiedi_coll(g, 'cinque'); assert 'incompleti' in g.inner_text('.voce-ai:last-child') and g.locator('[data-coll=sostituisci]').count() == 0
    chiedi_coll(g, 'sei'); assert 'incompleti' in c.richieste[-1]['input'][-2]['output']
    o = Altra(g, 'gemini', sse([{'event_type': 'error', 'error': {'message': 'bloccata'}}], 'event_type')); g.click('#collOpzioni'); g.select_option('#collServizio', 'gemini')
    g.fill('#collChiave', 'sk-prova'); g.click('#collAttiva'); g.wait_for_selector('#collChat:not([hidden])')
    chiedi_coll(g, 'z'); assert 'bloccata' in g.inner_text('#collErrore') and len(o.richieste) == 1


def prova_coll_servizi_separati(g):
    c = attiva_coll(g, flusso('Da Claude.', {'originale': VECCHIO, 'nuovo': 'Zac.', 'motivo': ''}), flusso('Ancora Claude.'))
    o = Altra(g, 'chatgpt', flusso_responses('Da GPT.'), flusso_responses('Da Terra.'))
    chiedi_coll(g, 'SEGRETO PER CLAUDE'); g.click('[data-coll=sostituisci]')
    g.fill('#collTesto', 'bozza'); g.click('#collOpzioni'); g.select_option('#collServizio', 'chatgpt')
    assert g.is_visible('#collChiave') and g.input_value('#collChiave') == '' and g.is_hidden('#collChat') and 'OpenAI' in g.inner_text('#collPaga')
    g.check('#collRicorda'); g.fill('#collChiave', 'sk-prova'); g.click('#collAttiva'); g.wait_for_selector('#collChat:not([hidden])')
    assert g.input_value('#collTesto') == 'bozza' and g.locator('.voce-tu').count() == 0 and 'ChatGPT' in g.inner_text('#collChat summary') and 'GPT-6.2 Sol' in g.inner_text('#collChi')
    g.click('#collVedi'); assert 'ChatGPT, modello gpt-6.2-sol' in g.inner_text('#collInvio pre') and 'SEGRETO' not in g.inner_text('#collInvio pre'); g.click('#collInvioChiudi')
    g.click('#collInviaBtn'); g.wait_for_selector('#collInviaBtn:not([hidden])')
    assert 'SEGRETO' not in json.dumps(o.richieste) and 'Da Claude' not in json.dumps(o.richieste) and 'bozza' in json.dumps(o.richieste)
    # un altro modello ha la sua conversazione
    g.click('#collOpzioni'); g.select_option('#collModello', 'gpt-6.1-terra'); g.click('#collOpzioni'); assert g.locator('.voce-tu').count() == 0
    chiedi_coll(g, 'x'); assert o.richieste[1]['model'] == 'gpt-6.1-terra' and len(o.richieste[1]['input']) == 1
    # Ctrl+Z mentre è aperto un altro servizio: la proposta di Claude torna disponibile
    # (il browser ha un solo elenco di annullamenti per pagina: prima annulla ciò che si è scritto nel pannello)
    for _ in range(12):
        if g.evaluate('P.scene[0].testo') == TESTO_COLL:
            break
        g.focus('textarea[data-k=testo]'); g.keyboard.press('Control+z')
    assert g.evaluate('P.scene[0].testo') == TESTO_COLL
    g.click('#collOpzioni'); assert 'attivo' in g.inner_text('#collServizio option[value=claude]')
    g.select_option('#collServizio', 'claude'); g.click('#collOpzioni')
    assert 'SEGRETO PER CLAUDE' in g.inner_text('.voce-tu') and g.is_visible('[data-coll=sostituisci]')
    chiedi_coll(g, 'y'); assert 'Da GPT' not in json.dumps(c.richieste) and len(c.richieste[1]['messages']) == 3
    dove = "[sessionStorage, localStorage].map(x => ['', '-chatgpt'].map(k => x.getItem('arcana-collaboratore-chiave' + k)))"
    assert g.evaluate(dove) == [['sk-prova', None], [None, 'sk-prova']]
    g.click('#collOpzioni'); g.click('#collDimentica'); assert g.evaluate(dove) == [[None, None], [None, 'sk-prova']]
    assert g.evaluate("localStorage.getItem('arcana-collaboratore')").count('sk-prova') == 0


def prova_coll_impostazioni_precedenti(g):
    g.evaluate("localStorage.setItem('arcana-collaboratore', JSON.stringify({modello: 'claude-sonnet-5-6', servizio: 'boh', modelli: {gemini: 'toString', openrouter: '<b>/x y'}, vede: {sintesi: true}}))")
    g.reload(); assert g.evaluate('[collOpz.servizio, collOpz.modelli.claude, collOpz.modelli.gemini, collOpz.modelli.openrouter, collOpz.vede.sintesi]') == ['claude', 'claude-sonnet-5-6', 'gemini-4-neon', 'mistralai/mistral-large-4-0', True]
    # ogni servizio previsto è ammesso dalla regola sui collegamenti, e ogni modello in elenco ha un prezzo
    assert g.evaluate("""(() => { const csp = document.querySelector('meta[http-equiv=Content-Security-Policy]').content;
      return Object.values(COLL_SERVIZI).every(s => csp.includes(new URL(s.api).origin) && (s.libero || Object.keys(s.modelli).every(m => s.prezzi[m]))); })()""")
    g.click('#apriColl')
    for larghezza in (1280, 390, 320):
        g.set_viewport_size({'width': larghezza, 'height': 800})
        for k in ('claude', 'chatgpt', 'gemini', 'openrouter'):
            g.select_option('#collServizio', k); g.evaluate("collTieniChiave(collOpz.servizio, '', false); collMostra()")
            for chiave in ('', 'finta'):
                g.evaluate("v => { collTieniChiave(collOpz.servizio, v, false); collImpostazioni = true; collMostra(); }", chiave)
                assert g.evaluate("(() => { const d = document.querySelector('#collImpo'); return Math.max(d.scrollWidth - d.clientWidth, document.documentElement.scrollWidth - innerWidth); })()") <= 0, (larghezza, k)


def main():
    if not (DOCS / 'index.html').exists():
        sys.exit('Manca docs/index.html: eseguire prima python3 build.py')
    socketserver.TCPServer.allow_reuse_address = True
    server = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Muto, directory=str(DOCS)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    indirizzo = f'http://127.0.0.1:{server.server_address[1]}/index.html'
    # con degli argomenti si eseguono solo le prove il cui nome ne contiene uno
    prove = [v for k, v in globals().items() if k.startswith('prova_') and (len(sys.argv) < 2 or any(a in k for a in sys.argv[1:]))]
    fallite = 0
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for prova in prove:
            # ogni prova parte da un archivio vuoto
            contesto = browser.new_context(viewport={'width': 1280, 'height': 800},
                                           service_workers='allow' if prova is prova_offline else 'block')
            contesto.grant_permissions(['clipboard-read', 'clipboard-write'])
            g = contesto.new_page()
            g.set_default_timeout(8000)
            errori = []
            g.on('pageerror', lambda e: errori.append(str(e)))
            g.on('request', lambda r: r.url.startswith('http') and '127.0.0.1' not in r.url
                 and not (prova.__name__.startswith('prova_coll_') and r.url.startswith((API, *ALTRE.values()))) and errori.append(r.url))
            if prova in (prova_file_automatico, prova_orbis_consultazione, prova_orbis_settimana_festivita, prova_orbis_file_cambiato):
                g.add_init_script(SELETTORE_FINTO)
            if prova is not prova_scheda_scena_richiudibile:
                # le altre prove usano i campi della scheda della scena: la trovano aperta
                g.add_init_script("localStorage.getItem('arcana-scheda-scena') ?? localStorage.setItem('arcana-scheda-scena', '1')")
            try:
                g.goto(indirizzo)
                g.wait_for_selector('#nav button')
                prova(g)
                assert not errori, errori
                print('ok     ', prova.__name__)
            except Exception:
                fallite += 1
                print('FALLITA', prova.__name__)
                traceback.print_exc()
            contesto.close()
        browser.close()
    server.shutdown()
    print(f'{len(prove) - fallite}/{len(prove)} superate')
    sys.exit(1 if fallite else 0)


if __name__ == '__main__':
    main()
