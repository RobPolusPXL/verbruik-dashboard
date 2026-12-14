#!/usr/bin/env python3
"""Haalt de officiële distributienettarieven van de Vlaamse Nutsregulator op en schrijft ze naar
js/nettarieven.js, per netbeheerder en per kalenderjaar, inclusief 6% btw.

Bron: https://www.vlaamsenutsregulator.be/elektriciteit-en-aardgas/nettarieven/hoeveel-bedragen-de-distributienettarieven
(Excel-bestanden "Distributienettarieven elektriciteit JJJJ.xlsx" en "Distributienettarieven aardgas JJJJ.xlsx").

- Stroom, digitale meter: capaciteitstarief (EUR/kW/jaar), totaal kWh-tarief (c€/kWh), databeheer (EUR/jaar).
- Gas, tariefcategorie T1 en T2: vaste term (EUR/jaar), proportionele term inclusief openbaredienstverplichtingen,
  pensioenlasten en retributies (c€/kWh), databeheer bij jaaropname (EUR/jaar).
- Een jaar dat al in het bestand staat, wordt nooit overschreven. Wijkt een gepubliceerde waarde af van wat er al
  staat, dan stopt het script met een fout en verandert er niets.
"""
import io, json, pathlib, re, sys, urllib.parse, urllib.request

import openpyxl

PAGINA = 'https://www.vlaamsenutsregulator.be/elektriciteit-en-aardgas/nettarieven/hoeveel-bedragen-de-distributienettarieven'
BESTAND = pathlib.Path(__file__).resolve().parent.parent / 'js' / 'nettarieven.js'
BTW = 1.06
GAS_BLADEN = {'FA': 'Fluvius Antwerpen', 'FHV': 'Fluvius Halle-Vilvoorde', 'FI': 'Fluvius Imewo', 'FK': 'Fluvius Kempen',
              'FL': 'Fluvius Limburg', 'FMV': 'Fluvius Midden-Vlaanderen', 'FW': 'Fluvius West', 'FZD': 'Fluvius Zenne-Dijle'}


def haal(url: str) -> bytes:
    req = urllib.request.Request(url, headers={'User-Agent': 'verbruik-dashboard (github.com/RobPolusPXL/verbruik-dashboard)'})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def links() -> dict:
    html = haal(PAGINA).decode('utf-8', 'replace')
    uit = {}
    for url in re.findall(r'href="(https://assets\.vlaamsenutsregulator\.be/[^"]+\.xlsx[^"]*)"', html):
        url = url.replace('&amp;', '&')
        naam = urllib.parse.unquote(url.split('/')[-1].split('?')[0])
        m = re.fullmatch(r'Distributienettarieven (elektriciteit|aardgas) (\d{4})\.xlsx', naam)
        if m:
            uit[('stroom' if m.group(1) == 'elektriciteit' else 'gas', int(m.group(2)))] = url
    if not uit:
        sys.exit('Geen tariefbestanden gevonden op de pagina van de Vlaamse Nutsregulator; de pagina is misschien veranderd.')
    return uit


def naam(s) -> str:
    return re.sub(r'\s+', ' ', str(s)).replace(' -', '-').replace('- ', '-').strip()


def stroom(xlsx: bytes, jaar: int) -> dict:
    ws = openpyxl.load_workbook(io.BytesIO(xlsx), data_only=True).worksheets[0]
    rijen = [list(r) for r in ws.iter_rows(values_only=True)]
    kop = next(r for r in rijen if sum(1 for c in r if c and str(c).strip().startswith('Fluvius')) >= 5)
    kolommen = {i: naam(c) for i, c in enumerate(kop) if c and str(c).strip().startswith('Fluvius')}
    # Blok "Inclusief 6% btw" + "Digitale meter"
    start = next(i for i, r in enumerate(rijen) if r[0] and 'inclusief' in str(r[0]).lower() and r[1] and 'digitale' in str(r[1]).lower())
    waarden = {}
    for r in rijen[start + 1:]:
        if r[0]:
            break
        label = str(r[1] or '').strip().lower()
        sleutel = ('capaciteit' if label.startswith('capaciteitstarief') else
                   'afname' if label == 'totaal kwh-tarief' else
                   'databeheer' if label.startswith('tarief databeheer') else None)
        if sleutel:
            waarden[sleutel] = {kolommen[i]: float(r[i]) for i in kolommen}
    if set(waarden) != {'capaciteit', 'afname', 'databeheer'}:
        sys.exit(f'Stroom {jaar}: niet alle tarieven gevonden ({sorted(waarden)}).')
    return {dnb: {'afname': round(waarden['afname'][dnb] / 10, 6),  # EUR/MWh -> c€/kWh
                  'capaciteit': round(waarden['capaciteit'][dnb], 6),
                  'databeheer': round(waarden['databeheer'][dnb], 2)} for dnb in kolommen.values()}


def gas(xlsx: bytes, jaar: int) -> dict:
    wb = openpyxl.load_workbook(io.BytesIO(xlsx), data_only=True)
    uit = {}
    for afk, dnb in GAS_BLADEN.items():
        ws = wb[f'{afk} GAS Afname']
        rijen = [list(r) for r in ws.iter_rows(values_only=True)]
        kop = next(r for r in rijen if 'T1' in r and 'T2' in r)
        i1, i2 = kop.index('T1'), kop.index('T2')
        def rij(test):
            r = next((r for r in rijen if test(' '.join(str(c) for c in r[:2] if c).lower().strip())
                      and isinstance(r[i1], (int, float))), None)
            if r is None:
                sys.exit(f'Gas {jaar} {dnb}: rij niet gevonden.')
            return r
        vast = rij(lambda t: t == 'vaste term')
        prop = rij(lambda t: t.startswith('proportionele term'))
        odv = rij(lambda t: 'openbaredienstverplichtingen' in t)
        pens = rij(lambda t: 'pensioenen' in t)
        retr = rij(lambda t: 'retributies' in t)
        jaarop = rij(lambda t: 'jaaropname' in t)
        db = float(jaarop[i1])
        def cat(i):
            excl = float(prop[i]) + float(odv[i]) + float(pens[i]) + float(retr[i])  # EUR/kWh
            return {'distributie': round(excl * BTW * 100, 6), 'vast': round(float(vast[i]) * BTW, 2), 'databeheer': round(db * BTW, 2)}
        uit[dnb] = {'T1': cat(i1), 'T2': cat(i2)}
    return uit


def huidige() -> dict:
    if not BESTAND.exists():
        return {'stroom': {}, 'gas': {}}
    m = re.search(r'export const NETTARIEVEN = (\{.*\});', BESTAND.read_text(), re.S)
    return json.loads(m.group(1))


def schrijf(data: dict):
    BESTAND.write_text(
        '// Officiële distributienettarieven per netbeheerder en kalenderjaar, inclusief 6% btw.\n'
        '// Bron: Vlaamse Nutsregulator (Excel per jaar). Automatisch bijgewerkt door scripts/nettarieven.py; niet met de hand aanpassen.\n'
        '// stroom: afname c€/kWh, capaciteit EUR/kW/jaar, databeheer EUR/jaar (digitale meter).\n'
        '// gas: per tariefcategorie distributie c€/kWh (incl. ODV, pensioenlasten, retributies), vast EUR/jaar, databeheer EUR/jaar.\n'
        'export const NETTARIEVEN = ' + json.dumps(data, indent=1, sort_keys=True, ensure_ascii=False) + ';\n')


def main():
    data = huidige()
    nieuw = 0
    for (soort, jaar), url in sorted(links().items()):
        gelezen = (stroom if soort == 'stroom' else gas)(haal(url), jaar)
        for dnb, w in gelezen.items():
            bestaand = data[soort].get(dnb, {}).get(str(jaar))
            if bestaand is None:
                data[soort].setdefault(dnb, {})[str(jaar)] = w
                nieuw += 1
            elif bestaand != w:
                sys.exit(f'{soort} {jaar} {dnb}: gepubliceerde waarde {w} wijkt af van {bestaand}. Niets aangepast.')
    if nieuw:
        schrijf(data)
    print(f'{nieuw} nieuwe jaartarieven.')


if __name__ == '__main__':
    main()
