// Leest de tariefkaart van een contract (PDF met tekst) en haalt eruit wat de leverancier bepaalt:
// energieprijs (formule of vaste prijs), vaste vergoeding, GSC/WKK, accijns, bijdrage op de energie en,
// voor gas, de transportkosten. Werkt op de opmaak van de tariefkaarten van Energie.be.
// Wat niet gevonden wordt, blijft leeg; de gebruiker controleert alles voor het bewaard wordt.

const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build';
const MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];

const getal = (s) => parseFloat(String(s).replace(/\s+/g, '').replace(/\./g, '').replace(',', '.'));
const isGetal = (s) => /^[\d\s]*,?[\d\s]*$/.test(s.trim()) && /\d/.test(s);

// Getallen die de PDF in stukken knipt ("0," + "8724") weer samenvoegen.
function samen(lijst) {
  const uit = [];
  for (const i of lijst) {
    const vorige = uit.at(-1);
    if (vorige && (vorige.s.endsWith(',') || i.s.startsWith(','))) vorige.s += i.s; else uit.push({ ...i });
  }
  return uit.map((i) => getal(i.s));
}

export async function leesPdf(bestand, pdfjs = null) {
  if (!pdfjs) {
    pdfjs = await import(`${PDFJS}/pdf.min.mjs`);
    pdfjs.GlobalWorkerOptions.workerSrc = `${PDFJS}/pdf.worker.min.mjs`;
  }
  const data = bestand instanceof Uint8Array ? bestand : new Uint8Array(await bestand.arrayBuffer());
  const doc = await pdfjs.getDocument({ data }).promise;
  const items = [];
  let tekst = '';
  for (let p = 1; p <= doc.numPages; p++) {
    const c = await (await doc.getPage(p)).getTextContent();
    for (const i of c.items) if (i.str.trim()) items.push({ p, x: i.transform[4], y: i.transform[5], s: i.str.trim() });
    tekst += c.items.map((i) => i.str + (i.hasEOL ? '\n' : ' ')).join('') + '\n';
  }
  return { items, tekst };
}

// Getal(len) rechts van een label, op dezelfde hoogte.
function rij(items, label, { na = 0, bereik = 8 } = {}) {
  const l = items.filter((i) => label.test(i.s))[na];
  if (!l) return [];
  return samen(items.filter((i) => i.p === l.p && i !== l && i.x > l.x && Math.abs(i.y - l.y) <= bereik && isGetal(i.s))
    .sort((a, b) => a.x - b.x));
}
const eerste = (a) => (a.length ? a[0] : null);

export function parseKaart({ items, tekst }, netbeheerder = 'Fluvius Limburg') {
  const plat = tekst.replace(/\s+/g, ' ').replace(/(\d)\s*,\s*(\d)/g, '$1,$2').replace(/(\d)\s+(\d)/g, '$1$2');
  const titel = plat.match(/((?:Elektriciteit|Gas)[^–]{0,40}?)\s*–\s*(januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)\s+(20\d\d)/i);
  if (!titel) throw new Error('Dit lijkt geen tariefkaart: geen titel met maand en jaar gevonden.');
  const soort = /^gas/i.test(titel[1]) ? 'gas' : 'stroom';
  const naam = `${titel[1].trim()} – ${titel[2].toLowerCase()} ${titel[3]}`;
  const maand = `${titel[3]}-${String(MAANDEN.indexOf(titel[2].toLowerCase()) + 1).padStart(2, '0')}`;
  const vast = /vaste prijs/i.test(plat) || /\bvast\b/i.test(titel[1]);

  const uit = { soort, naam, maand, vast, a: null, b: null, prijs: null, vasteVergoeding: null, gsc: null, wkk: null, accijns: null, bijdrage: null, transport: null };
  if (vast) {
    uit.prijs = eerste(rij(items, /^Energieprijs$/));
  } else {
    const f = plat.match(/\(\s*(\d+,\d+)\s*x\s*(?:Belpex_RLP|TTF_RLP)\s*\+\s*(\d+(?:,\d+)?)\s*\)/i);
    if (f) {
      let a = getal(f[1]), b = getal(f[2]);
      if (a > 0.5) a /= 10; // index in c€/kWh op de kaart, in €/MWh in de app
      uit.a = +a.toFixed(5); uit.b = b;
    }
  }
  uit.vasteVergoeding = eerste(rij(items, /^Vaste(\s+vergoeding)?$/i, { bereik: 10 }));
  if (soort === 'stroom') {
    uit.gsc = eerste(rij(items, /^GSC$/));
    uit.wkk = eerste(rij(items, /^WKK$/));
  }
  // Taksen en heffingen: eerste rij met "accijns" (bij gas de schijf tot 12.000 kWh); de bijdrage op de energie
  // is de onderste rij van dat blok.
  const acc = items.find((i) => /accijns/i.test(i.s));
  if (acc) {
    const rechts = items.filter((i) => i.p === acc.p && i.x > 400 && isGetal(i.s) && i.y <= acc.y + 4 && i.y > acc.y - 100);
    const rijen = [...new Set(rechts.map((i) => Math.round(i.y)))].sort((x, y) => y - x);
    const waarde = (y) => samen(rechts.filter((i) => Math.abs(i.y - y) <= 3).sort((a, b) => a.x - b.x))[0];
    if (rijen.length) { uit.accijns = waarde(rijen[0]); uit.bijdrage = rijen.length > 1 ? waarde(rijen.at(-1)) : null; }
  }
  if (soort === 'gas') {
    const dnb = netbeheerder.replace('Fluvius ', '');
    const lijn = items.find((i) => new RegExp(`\\(\\s*${dnb}\\s*\\)`, 'i').test(i.s) || i.s.includes(dnb));
    if (lijn) {
      const w = items.filter((i) => i.p === lijn.p && i.x > lijn.x && Math.abs(i.y - lijn.y) <= 6 && isGetal(i.s)).sort((a, b) => a.x - b.x).map((i) => getal(i.s));
      if (w.length >= 6) uit.transport = w[4];
    }
  }
  return uit;
}

// Welke velden moet de gebruiker nog invullen?
export function ontbrekend(k) {
  const nodig = ['vasteVergoeding', 'accijns', 'bijdrage', ...(k.vast ? ['prijs'] : ['a', 'b']), ...(k.soort === 'stroom' ? ['gsc', 'wkk'] : ['transport'])];
  return nodig.filter((v) => k[v] == null || Number.isNaN(k[v]));
}
