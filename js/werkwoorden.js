// Vervoegingen opbouwen uit js/data/werkwoorden-data.js.
// vervoeg(taal, infinitief, tijd) geeft 6 items terug (één per persoon):
// null = vorm bestaat niet, anders een lijst met goede antwoorden (eerste = standaard).
import { IT, ES, FR, DE, VERTALING } from './data/werkwoorden-data.js';

export function vertaling(taal, inf) {
  return VERTALING[taal]?.[inf] || '';
}

// Hint bij de werkwoordoefening, met een voorbeeld in de taal zelf
export const HINT = {
  it: 'Bij wederkerende werkwoorden schrijf je het voornaamwoord erbij (bijv. <em lang="it">mi sveglio</em>, <em lang="it">ci siamo divertiti</em>).',
  es: 'Bij wederkerende werkwoorden schrijf je het voornaamwoord erbij (bijv. <em lang="es">me levanto</em>, <em lang="es">nos hemos reído</em>).',
  fr: 'Bij wederkerende werkwoorden schrijf je het voornaamwoord erbij, met elisie waar nodig (bijv. <em lang="fr">me lève</em>, <em lang="fr">m\'inquiète</em>, <em lang="fr">s\'est levée</em>). Het onderwerp (je, tu …) schrijf je niet.',
  de: 'Bij scheidbare werkwoorden zet je het voorvoegsel erachter (bijv. <em lang="de">stehe auf</em>, <em lang="de">fing an</em>). Het onderwerp (ich, du …) schrijf je niet.',
};

const RUW = { it: IT, es: ES, fr: FR, de: DE };

export const PERSONEN = {
  it: ['io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'],
  es: ['yo', 'tú', 'él/ella/usted', 'nosotros', 'vosotros', 'ellos/ustedes'],
  fr: ['je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles'],
  de: ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'],
};

export const TIJDEN = {
  it: {
    presente: 'Presente',
    passato_prossimo: 'Passato prossimo',
    imperfetto: 'Imperfetto',
    trapassato_prossimo: 'Trapassato prossimo',
    futuro: 'Futuro semplice',
    futuro_anteriore: 'Futuro anteriore',
    condizionale: 'Condizionale presente',
    condizionale_passato: 'Condizionale passato',
    congiuntivo: 'Congiuntivo presente',
    congiuntivo_passato: 'Congiuntivo passato',
    congiuntivo_imperfetto: 'Congiuntivo imperfetto',
    congiuntivo_trapassato: 'Congiuntivo trapassato',
    passato_remoto: 'Passato remoto',
    imperativo: 'Imperativo',
  },
  es: {
    presente: 'Presente',
    indefinido: 'Pretérito indefinido',
    imperfecto: 'Pretérito imperfecto',
    perfecto: 'Pretérito perfecto',
    pluscuamperfecto: 'Pretérito pluscuamperfecto',
    futuro: 'Futuro simple',
    futuro_perfecto: 'Futuro compuesto',
    condicional: 'Condicional simple',
    condicional_perfecto: 'Condicional compuesto',
    subjuntivo: 'Presente de subjuntivo',
    subjuntivo_perfecto: 'Pretérito perfecto de subjuntivo',
    subjuntivo_imperfecto: 'Imperfecto de subjuntivo',
    subjuntivo_pluscuamperfecto: 'Pluscuamperfecto de subjuntivo',
    imperativo: 'Imperativo afirmativo',
    imperativo_negativo: 'Imperativo negativo',
  },
  fr: {
    present: 'Présent',
    passe_compose: 'Passé composé',
    imparfait: 'Imparfait',
    plus_que_parfait: 'Plus-que-parfait',
    futur: 'Futur simple',
    futur_anterieur: 'Futur antérieur',
    conditionnel: 'Conditionnel présent',
    conditionnel_passe: 'Conditionnel passé',
    subjonctif: 'Subjonctif présent',
    subjonctif_passe: 'Subjonctif passé',
    passe_simple: 'Passé simple',
    imperatif: 'Impératif',
  },
  de: {
    praesens: 'Präsens',
    praeteritum: 'Präteritum',
    perfekt: 'Perfekt',
    plusquamperfekt: 'Plusquamperfekt',
    futur: 'Futur I',
    konjunktiv2: 'Konjunktiv II',
    konjunktiv2_vergangenheit: 'Konjunktiv II Vergangenheit',
  },
};

const UITGANGEN = {
  it: {
    imperfetto: ['o', 'i', 'a', 'amo', 'ate', 'ano'],
    futuro: ['ò', 'ai', 'à', 'emo', 'ete', 'anno'],
    condizionale: ['ei', 'esti', 'ebbe', 'emmo', 'este', 'ebbero'],
    congiuntivo_imperfetto: ['si', 'si', 'se', 'simo', 'te', 'sero'],
  },
  es: {
    imperfecto_ar: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'],
    imperfecto: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
    futuro: ['é', 'ás', 'á', 'emos', 'éis', 'án'],
    condicional: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
    subjuntivo_imperfecto: ['ra', 'ras', 'ra', 'ramos', 'rais', 'ran'],
  },
  fr: {
    imparfait: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'],
    futur: ['ai', 'as', 'a', 'ons', 'ez', 'ont'],
    conditionnel: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'],
  },
  de: {
    praeteritum: ['te', 'test', 'te', 'ten', 'tet', 'ten'],
    konjunktiv2: ['te', 'test', 'te', 'ten', 'tet', 'ten'],
  },
};

const REFL = {
  it: ['mi', 'ti', 'si', 'ci', 'vi', 'si'],
  es: ['me', 'te', 'se', 'nos', 'os', 'se'],
  fr: ['me', 'te', 'se', 'nous', 'vous', 'se'],
  de: ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'],
};

// Samengestelde tijd -> tijd van het hulpwerkwoord
const SAMENGESTELD = {
  it: {
    passato_prossimo: 'presente', trapassato_prossimo: 'imperfetto', futuro_anteriore: 'futuro',
    condizionale_passato: 'condizionale', congiuntivo_passato: 'congiuntivo', congiuntivo_trapassato: 'congiuntivo_imperfetto',
  },
  es: {
    perfecto: 'presente', pluscuamperfecto: 'imperfecto', futuro_perfecto: 'futuro',
    condicional_perfecto: 'condicional', subjuntivo_perfecto: 'subjuntivo', subjuntivo_pluscuamperfecto: 'subjuntivo_imperfecto',
  },
  fr: {
    passe_compose: 'present', plus_que_parfait: 'imparfait', futur_anterieur: 'futur',
    conditionnel_passe: 'conditionnel', subjonctif_passe: 'subjonctif',
  },
  de: { perfekt: 'praesens', plusquamperfekt: 'praeteritum', konjunktiv2_vergangenheit: 'konjunktiv2' },
};

// Tijden waarvan de stam van een andere tijd geleend wordt
const ZELFDE_STAM = { it: { condizionale: 'futuro' }, es: { condicional: 'futuro' }, fr: { conditionnel: 'futur' } };

function parse(tekst) {
  const verbs = {};
  for (const blok of tekst.trim().split(/\n\s*\n/)) {
    const regels = blok.trim().split('\n');
    const [inf, aux, pp, ...kenmerken] = regels[0].split('|').map((s) => s.trim());
    const v = { inf, aux, pp, refl: kenmerken.includes('refl'), verborgen: kenmerken.includes('verborgen'), wuerde: !kenmerken.includes('geenwuerde'), tijden: {} };
    for (const r of regels.slice(1)) {
      const i = r.indexOf(':');
      v.tijden[r.slice(0, i).trim()] = r.slice(i + 1).trim();
    }
    verbs[inf] = v;
  }
  return verbs;
}

const DATA = Object.fromEntries(Object.entries(RUW).map(([t, s]) => [t, parse(s)]));

export function werkwoorden(taal) {
  return Object.values(DATA[taal]).filter((v) => !v.verborgen).map((v) => v.inf);
}

export function werkwoord(taal, inf) {
  return DATA[taal][inf];
}

function accentLaatsteKlinker(stam) {
  const map = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
  for (let i = stam.length - 1; i >= 0; i--) {
    if (map[stam[i]]) return stam.slice(0, i) + map[stam[i]] + stam.slice(i + 1);
  }
  return stam;
}

export function elisie(pron, woord) {
  if (['me', 'te', 'se'].includes(pron) && /^[aeiouyhéèêâîôûàœ]/i.test(woord)) return pron[0] + "'" + woord;
  return pron + ' ' + woord;
}

function metPronomen(taal, i, vorm) {
  const p = REFL[taal][i];
  return taal === 'fr' ? elisie(p, vorm) : p + ' ' + vorm;
}

function stamVormen(taal, v, tijd, stam) {
  let uitg = UITGANGEN[taal][tijd];
  if (taal === 'es' && tijd === 'imperfecto' && /ar(se)?$/.test(v.inf)) uitg = UITGANGEN.es.imperfecto_ar;
  if (!uitg) throw new Error(`Geen uitgangen voor ${taal} ${tijd}`);
  return uitg.map((u, i) => {
    let s = stam;
    if (taal === 'es' && tijd === 'subjuntivo_imperfecto' && i === 3) s = accentLaatsteKlinker(stam);
    let vorm = s + u;
    if (v.refl) vorm = metPronomen(taal, i, vorm);
    return [vorm];
  });
}

function enkelvoudig(taal, v, tijd) {
  let raw = v.tijden[tijd];
  let stamTijd = tijd;
  if (raw === undefined && ZELFDE_STAM[taal]?.[tijd]) {
    const bron = v.tijden[ZELFDE_STAM[taal][tijd]];
    if (bron && bron.startsWith('@')) raw = bron;
  }
  if (raw === undefined) return null;
  let vormen;
  if (raw.startsWith('@')) {
    vormen = stamVormen(taal, v, stamTijd, raw.slice(1));
  } else {
    const delen = raw.split(',').map((s) => s.trim());
    if (delen.length !== 6) throw new Error(`${taal} ${v.inf} ${tijd}: ${delen.length} vormen`);
    vormen = delen.map((d) => (d === '-' ? null : d.split('|').map((x) => x.trim())));
  }
  // Spaans: -se-vorm van het imperfecto de subjuntivo ook goed rekenen
  if (taal === 'es' && tijd === 'subjuntivo_imperfecto') {
    vormen = vormen.map((alts) => {
      const extra = alts.map((a) => a.replace(/ra(s|mos|is|n)?$/, 'se$1'));
      return [...alts, ...extra.filter((e) => !alts.includes(e))];
    });
  }
  // Duits: "würde + infinitief" is ook een goede Konjunktiv II
  if (taal === 'de' && tijd === 'konjunktiv2' && v.wuerde) {
    const wuerde = enkelvoudig('de', DATA.de.werden, 'konjunktiv2');
    vormen = vormen.map((alts, i) => [...alts, `${wuerde[i][0]} ${v.inf}`]);
  }
  return vormen;
}

function deelwoorden(taal, v, i) {
  const pp = v.pp;
  if (taal === 'it' && v.aux === 'essere') {
    const stam = pp.slice(0, -1);
    return i < 3 ? [pp, stam + 'a'] : [stam + 'i', stam + 'e'];
  }
  if (taal === 'fr' && v.aux === 'être') {
    const ev = [pp, pp + 'e'];
    const mv = pp.endsWith('s') ? [pp, pp + 'es'] : [pp + 's', pp + 'es'];
    if (i === 4) return [...new Set([...mv, ...ev])];
    return i < 3 ? ev : mv;
  }
  return [pp];
}

export function vervoeg(taal, inf, tijd) {
  const v = DATA[taal][inf];
  if (!v) return null;

  if (taal === 'es' && tijd === 'imperativo_negativo') {
    if (v.tijden.imperativo === undefined) return null;
    const subj = enkelvoudig(taal, v, 'subjuntivo');
    return subj.map((alts, i) => (i === 0 ? null : alts.map((a) => 'no ' + a)));
  }

  if (taal === 'de' && tijd === 'futur') {
    const w = enkelvoudig('de', DATA.de.werden, 'praesens');
    return w.map((alts) => [`${alts[0]} ${v.inf}`]);
  }

  const auxTijd = SAMENGESTELD[taal][tijd];
  if (auxTijd) {
    const aux = enkelvoudig(taal, DATA[taal][v.aux], auxTijd);
    return aux.map((alts, i) => {
      const uit = [];
      for (const a of alts) {
        for (const p of deelwoorden(taal, v, i)) {
          let vorm = `${a} ${p}`;
          if (v.refl) vorm = metPronomen(taal, i, vorm);
          uit.push(vorm);
        }
      }
      return uit;
    });
  }

  return enkelvoudig(taal, v, tijd);
}

// Leesbare weergave van het goede antwoord, bijv. "sono andato/a".
export function toonAntwoord(alts) {
  if (!alts) return '';
  if (alts.length === 1) return alts[0];
  return alts.join(' / ');
}

export function heeftTijd(taal, inf, tijd) {
  try {
    const r = vervoeg(taal, inf, tijd);
    return !!r && r.some((x) => x);
  } catch {
    return false;
  }
}

export function personen(taal, tijd) {
  const basis = PERSONEN[taal];
  if (/congiuntivo/.test(tijd)) return basis.map((p) => 'che ' + p);
  if (/subjuntivo/.test(tijd)) return basis.map((p) => 'que ' + p);
  if (/subjonctif/.test(tijd)) return basis.map((p) => (p === 'il/elle' || p === 'ils/elles' ? "qu'" + p : 'que ' + p));
  if (taal === 'es' && /imperativo/.test(tijd)) return ['', '(tú)', '(usted)', '(nosotros)', '(vosotros)', '(ustedes)'];
  if (taal === 'it' && tijd === 'imperativo') return ['', '(tu)', '(Lei)', '(noi)', '(voi)', '(Loro)'];
  if (taal === 'fr' && tijd === 'imperatif') return ['', '(tu)', '', '(nous)', '(vous)', ''];
  return basis;
}
