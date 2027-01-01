#!/usr/bin/env python3
"""Arcana Narrativa - compone i sorgenti in docs/ (app in un solo file HTML).

Uso:  python3 build.py        Solo libreria standard. GPL-3.0-or-later."""
import base64, gzip, json, re, shutil
from pathlib import Path

RADICE = Path(__file__).resolve().parent
SRC, DATI, USCITA = RADICE / 'src', RADICE / 'dati', RADICE / 'docs'


def leggi(percorso):
    return percorso.read_bytes().decode('utf-8')


def comprimi(dati):
    return base64.b64encode(gzip.compress(dati, 9, mtime=0)).decode()


def caratteri():
    def incorpora(m):
        dati = (DATI / 'caratteri' / m.group(1)).read_bytes()
        return 'url(data:font/woff2;base64,' + base64.b64encode(dati).decode() + ')'
    return re.sub(r'url\(@@FONT:(.+?)@@\)', incorpora, leggi(DATI / 'caratteri' / 'caratteri.css'))


def anteprima():
    """Meta tag per le anteprime sui social. L'indirizzo assoluto del sito sta nel file SITO (una riga);
    senza quel file i tag non vengono scritti."""
    f = RADICE / 'SITO'
    sito = f.read_text(encoding='utf-8').strip() if f.exists() else ''
    if not sito:
        return ''
    sito = sito.rstrip('/') + '/'
    desc = 'Racconti e romanzi offline: trama, scene, personaggi, luoghi e lettura in un solo file, senza account.'
    righe = [('name', 'description', desc), ('property', 'og:type', 'website'), ('property', 'og:locale', 'it_IT'),
             ('property', 'og:site_name', 'Arcana Narrativa'), ('property', 'og:title', 'Arcana Narrativa'),
             ('property', 'og:description', desc), ('property', 'og:url', sito), ('property', 'og:image', sito + 'og-image.png'),
             ('property', 'og:image:width', '1200'), ('property', 'og:image:height', '630'),
             ('property', 'og:image:alt', 'Arcana Narrativa: racconti e romanzi offline'),
             ('name', 'twitter:card', 'summary_large_image'), ('name', 'twitter:image', sito + 'og-image.png')]
    return '\n'.join(f'<meta {a}="{b}" content="{c}">' for a, b, c in righe)


def contrari():
    """Pulisce l'estratto del Wikizionario: una riga per parola: parola, categorie (v/n), contrari."""
    with gzip.open(DATI / 'contrari' / 'contrari-it.json.gz', 'rt', encoding='utf-8') as f:
        voci_grezze = json.load(f)['contrari']
    anomali = re.compile(r'[()\[\]{}*:/\\"“”«»=|<>\t\n]')

    def pulisci(w):
        w = ' '.join(w.split()).strip(" .'’-–,") if isinstance(w, str) else ''
        if not w or anomali.search(w) or len(w) > 30 or len(w.split()) > 4 or not re.search(r'[^\W\d_]', w):
            return None
        return w

    uscita = {}
    for parola, categorie in voci_grezze.items():
        parola = pulisci(parola)
        if not parola:
            continue
        parola = parola.lower()
        voci, tipi = uscita.get(parola, ([], set()))
        for categoria, elenco in categorie.items():
            tipi.add('v' if categoria == 'verb' else 'n')
            for grezzo in elenco:
                for pezzo in re.split('[;,]', str(grezzo)):
                    p = pulisci(pezzo)
                    if p and p.lower() != parola and p not in voci:
                        voci.append(p)
        uscita[parola] = (voci, tipi)
    righe = ['\t'.join([k, ''.join(sorted(t))] + v) for k, (v, t) in sorted(uscita.items()) if v]
    return comprimi('\n'.join(righe).encode())


def main():
    versione = leggi(RADICE / 'VERSIONE').strip()
    pagina = leggi(SRC / 'index.html').replace('@@VERSIONE@@', versione)
    parti = {
        '@@STILE@@': leggi(SRC / 'stile.css'),
        '@@LETTORE@@': leggi(SRC / 'orbis-lettore.js'),
        '@@ORBIS@@': leggi(SRC / 'orbis.js'),
        '@@DISCORSI@@': leggi(SRC / 'discorsi.js'),
        '@@SPUNTI@@': leggi(SRC / 'spunti.js'),
        '@@APP@@': leggi(SRC / 'app.js'),
        '@@COLLABORATORE@@': leggi(SRC / 'servizi-ai.js') + leggi(SRC / 'collaboratore.js'),
        '@@CARATTERI@@': caratteri(),
        '@@CONTRARI@@': contrari(),
        '@@SINONIMI@@': comprimi((DATI / 'sinonimi' / 'th_it_IT_v2.dat').read_bytes()),
        '@@NOMI@@': comprimi(leggi(SRC / 'nomi-motore.js').encode()),
        '@@OG@@': anteprima(),
    }
    for segnaposto in parti:
        if pagina.count(segnaposto) != 1:
            raise SystemExit(f'src/index.html: {segnaposto} deve comparire una volta sola')
    # in un solo passaggio: il contenuto inserito non viene riesaminato
    pagina = re.sub('|'.join(map(re.escape, parti)), lambda m: parti[m.group()], pagina)

    USCITA.mkdir(exist_ok=True)
    (USCITA / 'index.html').write_bytes(pagina.encode('utf-8'))
    (USCITA / 'sw.js').write_bytes(leggi(SRC / 'sw.js').replace('@@VERSIONE@@', versione).encode('utf-8'))
    for nome in ('manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'og-image.png'):
        shutil.copy(SRC / nome, USCITA / nome)
    shutil.copy(RADICE / 'LICENSE', USCITA / 'LICENSE')
    (USCITA / '.nojekyll').touch()
    print(f'docs/index.html: versione {versione}, {len(pagina.encode()) / 1e6:.1f} MB')


if __name__ == '__main__':
    main()
