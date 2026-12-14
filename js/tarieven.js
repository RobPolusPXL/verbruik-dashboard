// Tarieven voor de kostenberekening. Er staan hier geen prijzen in:
// - nettarieven: officieel, van de Vlaamse Nutsregulator (js/nettarieven.js, automatisch bijgewerkt)
// - beursindexen: DATS24 (js/indexen.js, automatisch bijgewerkt)
// - alles wat de leverancier bepaalt (formule of vaste prijs, vaste vergoeding, GSC/WKK) en de heffingen:
//   uit de tariefkaart van het eigen contract, die de gebruiker oplaadt en die bij zijn account bewaard wordt.
import { NETTARIEVEN } from './nettarieven.js';

export const BTW = 1.06;
// Minimale bijdrage digitale meter: 2,5 keer het capaciteitstarief (tarieflijst Vlaamse Nutsregulator).
export const MIN_PIEK = 2.5;
export const NETBEHEERDERS = Object.keys(NETTARIEVEN.stroom).sort();

let profiel = { contracten: { stroom: [], gas: [] }, netbeheerder: 'Fluvius Limburg' };

const metPrijs = (c) => ({ ...c, prijs: c.vast ? () => c.prijsVast : (i) => (c.a * i + c.b) * BTW });

// Zet de contracten en de netbeheerder van het aangemelde account (uit zijn instellingen).
export function kiesProfiel(inst = {}) {
  const k = inst.contracten || {};
  profiel = {
    netbeheerder: inst.netbeheerder || 'Fluvius Limburg',
    contracten: Object.fromEntries(['stroom', 'gas'].map((s) => [s, (k[s] || []).map(metPrijs).sort((a, b) => (a.van < b.van ? -1 : 1))])),
  };
}

export const heeftProfiel = () => profiel.contracten.stroom.length + profiel.contracten.gas.length > 0;
export const contracten = (soort) => profiel.contracten[soort];
export const netbeheerder = () => profiel.netbeheerder;
export const start = () => [...profiel.contracten.stroom, ...profiel.contracten.gas].map((c) => c.van).sort()[0] ?? '9999-12-31';

// Nettarieven van een kalenderjaar (gas: tariefcategorie T2), of null als die nog niet gepubliceerd zijn.
export function netVoor(soort, jaar) {
  const t = NETTARIEVEN[soort]?.[profiel.netbeheerder]?.[String(jaar)];
  if (!t) return null;
  return soort === 'gas' ? t.T2 : t;
}
export const netTabel = (soort) => Object.fromEntries(Object.entries(NETTARIEVEN[soort]?.[profiel.netbeheerder] || {}).map(([j, t]) => [j, soort === 'gas' ? t.T2 : t]));

// Water: geen tarieven in de app.
export const waterVoor = () => null;
