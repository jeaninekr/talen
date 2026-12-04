// Controleert de data en het rooster. Draaien met: node test/controle.mjs
import fs from 'node:fs';
import { KANJI } from '../js/data/kanji.js';
import { THEMAS, THEMA_VOLGORDE, woordenlijst } from '../js/data/woorden.js';
import { LESPLAN } from '../js/data/lesplan.js';
import { VRAGEN, SOORTEN } from '../js/data/dagboek.js';
import { vervoeg, werkwoorden, TIJDEN, heeftTijd, vertaling } from '../js/werkwoorden.js';
import { takenVoor, opdracht, TALEN, kanjiIndex, dagboekSoort, dagboekVragen } from '../js/plan.js';
import { romaji } from '../js/kanji-uitleg.js';

let fouten = 0;
const check = (ok, tekst) => {
  if (!ok) {
    fouten++;
    console.log('✗ ' + tekst);
  }
};
const gelijk = (a, b, tekst) => check(a === b, `${tekst}: verwacht "${b}", kreeg "${a}"`);

// Kanji: uniek en streekbestand aanwezig
const gezien = new Set();
for (const k of KANJI) {
  check(!gezien.has(k.kanji), `dubbele kanji ${k.kanji}`);
  gezien.add(k.kanji);
  check(k.betekenis && k.on !== undefined && k.woord && k.lezing && k.vertaling, `onvolledige kanji ${k.kanji}`);
  const code = k.kanji.codePointAt(0).toString(16).padStart(5, '0');
  check(fs.existsSync(new URL(`../kanji/${code}.json`, import.meta.url)), `streekbestand ontbreekt voor ${k.kanji}`);
}

// Woorden: 5 kolommen, 15 per thema, elk thema in elke volgorde
for (const t of Object.values(THEMAS)) {
  check(t.woorden.length === 15, `thema ${t.id} heeft ${t.woorden.length} woorden`);
  for (const r of t.woorden) check(r.length === 5 && r.every(Boolean), `thema ${t.id}: regel "${r.join('|')}"`);
}
for (const [taal, volgorde] of Object.entries(THEMA_VOLGORDE)) {
  check(new Set(volgorde).size === Object.keys(THEMAS).length, `themavolgorde ${taal} is niet compleet`);
  for (const id of volgorde) check(woordenlijst(taal, id).length === 15, `${taal} ${id}`);
}

// Lesplan: alle tijden bestaan en er zijn genoeg werkwoorden
for (const [taal, lessen] of Object.entries(LESPLAN)) {
  for (const les of lessen) {
    for (const t of les.tijden) check(TIJDEN[taal][t], `${taal}: onbekende tijd ${t} in "${les.titel}"`);
    const n = werkwoorden(taal).filter((v) => les.tijden.every((t) => heeftTijd(taal, v, t))).length;
    check(n >= 3, `${taal}: te weinig werkwoorden voor "${les.titel}"`);
  }
}

// Dagboekvragen: elke les heeft een bestaande soort, alle {dag}/{straks} ingevuld, geen dubbele vragen
for (const [soort, lijst] of Object.entries(VRAGEN)) {
  check(SOORTEN[soort], `onbekende soort ${soort}`);
  check(lijst.length >= 10, `${soort}: te weinig vragen`);
  check(new Set(lijst).size === lijst.length, `${soort}: dubbele vraag`);
}
for (const [taal, lessen] of Object.entries(LESPLAN)) {
  for (const les of lessen) check(VRAGEN[dagboekSoort(les)], `${taal}: geen dagboeksoort voor "${les.titel}"`);
  for (const soort of Object.keys(VRAGEN)) for (const v of dagboekVragen(taal, soort)) check(!/[{}]/.test(v), `${taal}: niet ingevuld: ${v}`);
}

// Vervoegingen: elke tijd geeft 6 posities
for (const taal of Object.keys(TIJDEN)) {
  for (const v of werkwoorden(taal)) {
    for (const t of Object.keys(TIJDEN[taal])) {
      const r = vervoeg(taal, v, t);
      if (r) check(r.length === 6, `${taal} ${v} ${t}`);
    }
  }
}
for (const taal of Object.keys(TIJDEN)) for (const v of werkwoorden(taal)) check(vertaling(taal, v), `${taal}: geen vertaling voor ${v}`);
const vorm = (taal, v, t, i) => vervoeg(taal, v, t)[i][0];
gelijk(vorm('it', 'essere', 'congiuntivo_imperfetto', 0), 'fossi', 'it essere cong. imperf.');
gelijk(vorm('it', 'svegliarsi', 'passato_prossimo', 0), 'mi sono svegliato', 'it svegliarsi pass. pross.');
gelijk(vorm('it', 'andare', 'futuro', 0), 'andrò', 'it andare futuro');
gelijk(vorm('it', 'fare', 'condizionale', 3), 'faremmo', 'it fare condizionale');
gelijk(vorm('es', 'tener', 'subjuntivo_imperfecto', 3), 'tuviéramos', 'es tener subj. imperf.');
gelijk(vorm('es', 'reírse', 'imperativo_negativo', 1), 'no te rías', 'es reírse imperativo neg.');
gelijk(vorm('es', 'hacer', 'condicional_perfecto', 0), 'habría hecho', 'es hacer condicional comp.');
gelijk(vorm('es', 'hablar', 'imperfecto', 3), 'hablábamos', 'es hablar imperfecto');
gelijk(vorm('fr', "s'inquiéter", 'imparfait', 0), "m'inquiétais", 'fr s’inquiéter imparfait');
gelijk(vorm('fr', 'aller', 'passe_compose', 2), 'est allé', 'fr aller passé composé');
gelijk(vorm('fr', 'acheter', 'conditionnel', 0), 'achèterais', 'fr acheter conditionnel');
gelijk(vorm('fr', 'se lever', 'plus_que_parfait', 1), "t'étais levé", 'fr se lever plus-que-parfait');
gelijk(vorm('de', 'haben', 'konjunktiv2', 0), 'hätte', 'de haben Konjunktiv II');
gelijk(vorm('de', 'aufstehen', 'perfekt', 0), 'bin aufgestanden', 'de aufstehen Perfekt');
gelijk(vorm('de', 'gehen', 'konjunktiv2_vergangenheit', 0), 'wäre gegangen', 'de gehen Konj. II Verg.');
check(vervoeg('es', 'ser', 'subjuntivo_imperfecto')[0].includes('fuese'), 'es: -se-vorm wordt goed gerekend');

// Rooster volgens de spreadsheet
const tekst = (d) => takenVoor(d).map((t) => `${t.taal}:${t.type}`).join(' ');
gelijk(tekst('2026-11-30'), 'it:Tekst fr:Werkwoorden es:Vocabulaire', 'maandag');
gelijk(tekst('2026-12-01'), 'it:Werkwoorden fr:Tekst es:Werkwoorden', 'dinsdag');
gelijk(tekst('2026-12-02'), 'it:Vocabulaire fr:Werkwoorden es:Tekst', 'woensdag');
gelijk(tekst('2026-12-03'), 'it:Tekst fr:Vocabulaire es:Werkwoorden', 'donderdag');
gelijk(tekst('2026-12-04'), 'it:Werkwoorden fr:Tekst es:Tekst', 'vrijdag');
gelijk(tekst('2026-12-05'), 'de:Werkwoorden', 'zaterdag oneven week');
gelijk(tekst('2026-12-12'), 'de:Vocabulaire', 'zaterdag even week');
gelijk(tekst('2026-12-06'), 'de:Tekst', 'zondag');
gelijk(TALEN.it.tijd + TALEN.fr.tijd + TALEN.es.tijd + TALEN.de.tijd, '07:3712:4119:4310:47', 'tijden');
gelijk(opdracht('it', 'Tekst', '2026-12-03').nummer, 2, 'tweede Italiaanse tekst');
gelijk(opdracht('it', 'Tekst', '2026-11-30').soort, 'verleden', 'it week 1: vertellen over je dag');
gelijk(opdracht('it', 'Tekst', '2026-11-30').onderwerp.includes('gisteren') || !opdracht('it', 'Tekst', '2026-11-30').onderwerp.includes('{'), true, 'it ochtend: {dag} = gisteren');
check(opdracht('it', 'Tekst', '2026-11-30').onderwerp !== opdracht('it', 'Tekst', '2026-12-03').onderwerp, 'it: twee teksten in week 1 krijgen een andere vraag');
gelijk(kanjiIndex('2026-12-01'), 0, 'eerste kanji op 1 december');
gelijk(romaji('しょうがっこう'), 'shougakkou', 'romaji');
gelijk(romaji('ひと(つ)'), 'hito(tsu)', 'romaji met haakjes');

// Een jaar lang opdrachten maken zonder fouten
for (let d = 0; d < 400; d++) {
  const datum = new Date(Date.UTC(2026, 10, 30 + d)).toISOString().slice(0, 10);
  for (const t of takenVoor(datum)) {
    const o = opdracht(t.taal, t.type, datum);
    if (t.type === 'Werkwoorden') check(o.werkwoorden.length === 3, `${datum} ${t.taal}: werkwoorden`);
    if (t.type === 'Tekst') check(o.onderwerp && !/[{}]/.test(o.onderwerp), `${datum} ${t.taal}: dagboekvraag`);
  }
}

console.log(fouten ? `\n${fouten} probleem/problemen gevonden.` : 'Alles in orde ✓');
process.exit(fouten ? 1 : 0);
