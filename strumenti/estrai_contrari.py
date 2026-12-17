#!/usr/bin/env python3
"""Estrae dal Wikizionario italiano (dati wiktextract di kaikki.org) le voci con contrari.

Uso:  python3 estrai_contrari.py                  scarica i dati (circa 42 MB) e li elabora
      python3 estrai_contrari.py FILE.jsonl.gz    elabora un file già scaricato
Scrive contrari-it.json.gz nella cartella corrente. Solo libreria standard.
Dati: Wikizionario, licenza CC BY-SA e GFDL. Script: GPL-3.0-or-later.
"""
import gzip, json, os, sys, urllib.request

URL = "https://kaikki.org/itwiktionary/raw-wiktextract-data.jsonl.gz"
USCITA = "contrari-it.json.gz"

def scarica():
    nome = "itwiktionary.jsonl.gz"
    if not os.path.exists(nome):
        print("Scarico", URL)
        try:
            richiesta = urllib.request.Request(URL, headers={"User-Agent": "ArcanaNarrativa/0.10"})
            with urllib.request.urlopen(richiesta, timeout=60) as r, open(nome + ".part", "wb") as f:
                while blocco := r.read(1 << 20):
                    f.write(blocco)
            os.replace(nome + ".part", nome)
        except OSError as e:
            sys.exit(f"Scaricamento non riuscito: {e}\nScarica il file dei dati grezzi da "
                     "https://kaikki.org/itwiktionary/rawdata.html e passalo come argomento.")
    return nome

def parole(voce, chiave):
    """Raccoglie il campo sia a livello di voce sia dentro i singoli significati."""
    for blocco in [voce] + voce.get("senses", []):
        for x in blocco.get(chiave, []):
            if x.get("word"):
                yield x["word"].strip()

def main():
    percorso = sys.argv[1] if len(sys.argv) > 1 else scarica()
    apri = gzip.open if percorso.endswith(".gz") else open
    contrari, italiane, con_sinonimi = {}, 0, set()
    with apri(percorso, "rt", encoding="utf-8") as f:
        for riga in f:
            voce = json.loads(riga)
            if voce.get("lang_code") != "it" or not voce.get("word"):
                continue
            italiane += 1
            parola = voce["word"]
            if any(parole(voce, "synonyms")):
                con_sinonimi.add(parola)
            trovati = list(parole(voce, "antonyms"))
            if trovati:
                elenco = contrari.setdefault(parola, {}).setdefault(voce.get("pos", ""), [])
                elenco.extend(w for w in dict.fromkeys(trovati) if w not in elenco and w != parola)
    risultato = {"fonte": "Wikizionario italiano tramite kaikki.org (wiktextract)",
                 "licenza": "CC BY-SA / GFDL", "contrari": contrari}
    with gzip.open(USCITA, "wt", encoding="utf-8") as f:
        json.dump(risultato, f, ensure_ascii=False, separators=(",", ":"))
    print(f"Voci italiane lette: {italiane}\nParole con contrari: {len(contrari)}\n"
          f"Parole con sinonimi: {len(con_sinonimi)}\nScritto {USCITA} ({os.path.getsize(USCITA)//1024} kB)")
    if not contrari:
        print("ATTENZIONE: nessun contrario trovato. Il formato dei dati potrebbe essere diverso da quello atteso.")

if __name__ == "__main__":
    main()
