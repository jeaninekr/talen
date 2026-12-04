// Rooster en opdrachten. Werkt in de browser én in Node (voor de meldingen).
import { LESPLAN } from './data/lesplan.js';
import { VRAGEN, MOMENTEN, soortVoorTijd } from './data/dagboek.js';
import { THEMA_VOLGORDE, THEMAS } from './data/woorden.js';
import { KANJI, KANJI_START } from './data/kanji.js';
import { werkwoorden, heeftTijd } from './werkwoorden.js';

export const START = '2026-11-30'; // maandag van week 1

export const TALEN = {
  it: { code: 'it', naam: 'Italiaans', vlag: '🇮🇹', tijd: '07:37', moment: 'ochtend', niveau: 'A2', doel: 'B2', deadline: '2027-06-21', examen: 'CILS of CELI (B2)', woorden: '120–180', perWeek: 5, lang: 'it' },
  fr: { code: 'fr', naam: 'Frans', vlag: '🇫🇷', tijd: '12:41', moment: 'middag', niveau: 'B1 (roestig)', doel: 'B2', deadline: '2027-03-31', examen: 'DELF B2', woorden: '180–250', perWeek: 5, lang: 'fr' },
  es: { code: 'es', naam: 'Spaans', vlag: '🇪🇸', tijd: '19:43', moment: 'avond', niveau: 'B2/C1', doel: 'C1', deadline: '2027-03-31', examen: 'DELE C1', woorden: '220–260', perWeek: 5, lang: 'es' },
  de: { code: 'de', naam: 'Duits', vlag: '🇩🇪', tijd: '10:47', moment: 'weekend', niveau: 'B1', doel: 'B2', deadline: '2027-03-31', examen: 'Goethe-Zertifikat B2', woorden: '150–200', perWeek: 2, lang: 'de' },
};

// Rotatie maandag t/m vrijdag (uit het schema)
const ROTATIE = {
  it: ['Tekst', 'Werkwoorden', 'Vocabulaire', 'Tekst', 'Werkwoorden'],
  fr: ['Werkwoorden', 'Tekst', 'Werkwoorden', 'Vocabulaire', 'Tekst'],
  es: ['Vocabulaire', 'Werkwoorden', 'Tekst', 'Werkwoorden', 'Tekst'],
};

export const TYPES = ['Tekst', 'Werkwoorden', 'Vocabulaire'];

// ---------- datums (als 'JJJJ-MM-DD', rekenen in UTC om zomertijd te omzeilen) ----------
export function naarDag(datum) {
  const [j, m, d] = datum.split('-').map(Number);
  return Math.round(Date.UTC(j, m - 1, d) / 86400000);
}
export function vanDag(n) {
  return new Date(n * 86400000).toISOString().slice(0, 10);
}
export function plusDagen(datum, n) {
  return vanDag(naarDag(datum) + n);
}
export function weekdag(datum) {
  return new Date(naarDag(datum) * 86400000).getUTCDay(); // 0 = zondag
}
export function isoWeek(datum) {
  const d = new Date(naarDag(datum) * 86400000);
  const dag = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dag);
  const jaarStart = Date.UTC(d.getUTCFullYear(), 0, 1);
  return Math.ceil(((d - jaarStart) / 86400000 + 1) / 7);
}
export function lokaleDatum(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// ---------- rooster ----------
export function takenVoor(datum) {
  const wd = weekdag(datum);
  if (wd >= 1 && wd <= 5) {
    return ['it', 'fr', 'es'].map((taal) => ({ taal, type: ROTATIE[taal][wd - 1], tijd: TALEN[taal].tijd }));
  }
  if (wd === 6) return [{ taal: 'de', type: isoWeek(datum) % 2 === 1 ? 'Werkwoorden' : 'Vocabulaire', tijd: TALEN.de.tijd }];
  return [{ taal: 'de', type: 'Tekst', tijd: TALEN.de.tijd }];
}

export function geplandType(taal, datum) {
  return takenVoor(datum).find((t) => t.taal === taal)?.type || null;
}

// Hoe vaak kwam dit type voor deze taal al voor vóór deze datum (sinds START)?
export function telEerder(taal, type, datum) {
  let n = 0;
  for (let d = naarDag(START); d < naarDag(datum); d++) {
    if (geplandType(taal, vanDag(d)) === type) n++;
  }
  return n;
}

export function weekNummer(datum) {
  return Math.max(0, Math.floor((naarDag(datum) - naarDag(START)) / 7)) + 1;
}

export function lesVoor(taal, datum) {
  const lijst = LESPLAN[taal];
  const w = weekNummer(datum) - 1;
  if (w < lijst.length) return { ...lijst[w], week: w + 1, totaal: lijst.length };
  const les = lijst[w % lijst.length];
  return { ...les, titel: 'Herhaling: ' + les.titel, week: w + 1, totaal: lijst.length };
}

// Vaste, per taal gehusselde volgorde (zelfde op elk apparaat)
function gehusseld(lijst, zaad) {
  let s = [...zaad].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const uit = [...lijst];
  for (let i = uit.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [uit[i], uit[j]] = [uit[j], uit[i]];
  }
  return uit;
}

export function kiesWerkwoorden(taal, tijden, n) {
  const lijst = gehusseld(werkwoorden(taal), 'ww-' + taal).filter((v) => tijden.every((t) => heeftTijd(taal, v, t)));
  const gekozen = [];
  let i = (n * 3) % lijst.length;
  while (gekozen.length < 3 && gekozen.length < lijst.length) {
    const v = lijst[i % lijst.length];
    if (!gekozen.includes(v)) gekozen.push(v);
    i++;
  }
  return gekozen;
}

// ---------- dagboekvragen voor de teksten ----------
export function dagboekSoort(les) {
  return les.dagboek || soortVoorTijd(les.tijden[0]);
}

// Vaste volgorde per taal, met {dag}/{straks} ingevuld voor het moment van die taal
export function dagboekVragen(taal, soort) {
  const m = MOMENTEN[TALEN[taal].moment];
  return gehusseld(VRAGEN[soort], `dagboek-${taal}-${soort}`).map((v) => v.replace(/\{(dag|straks)\}/g, (_, k) => m[k]));
}

// Hoeveel ingeplande teksten met dezelfde soort vraag kwamen er al eerder?
function telEerderSoort(taal, soort, datum) {
  let n = 0;
  for (let d = naarDag(START); d < naarDag(datum); d++) {
    const dag = vanDag(d);
    if (geplandType(taal, dag) === 'Tekst' && dagboekSoort(lesVoor(taal, dag)) === soort) n++;
  }
  return n;
}

// De vraag na x keer op "Andere vraag" tikken
export function andereVraag(o, x = 0) {
  return o.vragen[(o.vraagNr + x) % o.vragen.length];
}

// Volledige opdracht voor een taal, type en datum
export function opdracht(taal, type, datum) {
  const les = lesVoor(taal, datum);
  const n = telEerder(taal, type, datum);
  const o = { taal, type, datum, les, nummer: n + 1 };
  if (type === 'Tekst') {
    o.soort = dagboekSoort(les);
    o.vragen = dagboekVragen(taal, o.soort);
    o.vraagNr = telEerderSoort(taal, o.soort, datum);
    o.onderwerp = o.vragen[o.vraagNr % o.vragen.length];
  } else if (type === 'Vocabulaire') {
    const volgorde = THEMA_VOLGORDE[taal];
    o.thema = THEMAS[volgorde[n % volgorde.length]];
  } else if (type === 'Werkwoorden') {
    o.tijden = les.tijden;
    o.werkwoorden = kiesWerkwoorden(taal, les.tijden, n);
  }
  return o;
}

// ---------- kanji ----------
export function kanjiIndex(datum) {
  const n = naarDag(datum) - naarDag(KANJI_START);
  return Math.max(0, n) % KANJI.length;
}

// ---------- meldingen ----------
export function melding(taal, type, datum) {
  const t = TALEN[taal];
  const o = opdracht(taal, type, datum);
  const wat = type === 'Tekst' ? o.onderwerp : type === 'Vocabulaire' ? `Woorden: ${o.thema.titel}` : `${o.werkwoorden.join(', ')}`;
  let tekst = `${type} · ${o.les.titel}\n${wat}`;
  const eerste = takenVoor(datum)[0];
  if (eerste.taal === taal) {
    const k = KANJI[kanjiIndex(datum)];
    tekst += `\nKanji van vandaag: ${k.kanji} (${k.betekenis})`;
  }
  return {
    titel: `${t.vlag} ${t.naam} – tijd om te oefenen`,
    tekst,
    url: `#/oefen/${taal}/${datum}`,
    tag: `${datum}-${taal}`,
  };
}
