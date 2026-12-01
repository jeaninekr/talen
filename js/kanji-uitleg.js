// Schrijfuitleg per streek (uit de KanjiVG-streektypes) en kana → romaji.

const STREEK = {
  '㇐': 'horizontale streep, van links naar rechts',
  '㇑': 'verticale streep, van boven naar beneden',
  '㇒': 'schuine streep naar linksonder, dun uitlopend',
  '㇏': 'schuine streep naar rechtsonder, eindigt breed',
  '㇔': 'korte stip, schuin naar rechtsonder',
  '㇀': 'korte streep schuin omhoog naar rechts',
  '㇕': 'naar rechts, dan met een hoek recht naar beneden',
  '㇆': 'naar rechts, dan naar beneden met een haakje naar links',
  '㇇': 'naar rechts, dan schuin naar linksonder',
  '㇖': 'naar rechts met een klein haakje naar beneden',
  '㇚': 'naar beneden, eindigt met een haakje naar links',
  '㇟': 'naar beneden, met een bocht naar rechts en een haakje omhoog',
  '㇜': 'naar linksonder, dan scherp omhoog naar rechts',
  '㇙': 'naar beneden, dan schuin omhoog naar rechts',
  '㇁': 'gebogen naar beneden, eindigt met een haakje naar links',
  '㇛': 'naar linksonder, dan naar rechtsonder (als een <)',
  '㇉': 'naar beneden, naar rechts en weer naar beneden met een haakje',
  '㇋': 'naar rechts, dan in een kronkel naar beneden met een haakje',
  '㇂': 'gebogen naar rechtsonder, eindigt met een haakje omhoog',
  '㇗': 'naar beneden, dan met een hoek naar rechts',
  '㇃': 'naar rechts, dan in een lange bocht naar rechtsonder met een haakje omhoog',
  '㇄': 'naar beneden, dan met een ronde bocht naar rechts',
  '㇓': 'naar beneden, dan afbuigend naar linksonder',
  '㇈': 'naar rechts, naar beneden en met een bocht naar rechts, met een haakje omhoog',
};

export function streekOmschrijving(type) {
  const basis = (type || '').split('/')[0].charAt(0);
  return STREEK[basis] || 'volg de animatie';
}

function plek(x, y) {
  const h = x < 38 ? 'links' : x > 71 ? 'rechts' : 'midden';
  const v = y < 38 ? 'boven' : y > 71 ? 'onder' : 'midden';
  if (h === 'midden' && v === 'midden') return 'in het midden';
  if (v === 'midden') return `${h} in het midden`;
  if (h === 'midden') return `${v}aan in het midden`;
  return h + v;
}

// Beginpunt van een SVG-pad (eerste M-commando)
export function beginpunt(d) {
  const m = d.match(/^[Mm]\s*([-\d.]+)[ ,]*([-\d.]+)/);
  return m ? [parseFloat(m[1]), parseFloat(m[2])] : [54, 54];
}

export function streekUitleg(streken) {
  return streken.map(([type, d], i) => {
    const [x, y] = beginpunt(d);
    return { nr: i + 1, tekst: streekOmschrijving(type), begin: plek(x, y) };
  });
}

export const SCHRIJFREGELS = [
  'Van boven naar beneden, van links naar rechts.',
  'Horizontaal vóór verticaal als ze elkaar kruisen (十: eerst 一, dan 丨).',
  'Naar links afzwaaiend (丿) vóór naar rechts afzwaaiend (乀), zoals in 人 en 八.',
  'Het midden vóór de zijkanten als die symmetrisch zijn (小, 水).',
  'Een omsluitend vak: eerst links en boven, dan de inhoud, de onderkant als laatste (口, 国).',
  'Een verticale streep dwars door alles schrijf je als laatste (中, 車).',
];

// ---------- kana → romaji (Hepburn) ----------
const KANA = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko', が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so', ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to', だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho', ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo', ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', を: 'o', ん: 'n',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o',
};
const KLEIN_Y = { ゃ: 'a', ゅ: 'u', ょ: 'o' };

function naarHiragana(s) {
  return s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
}

export function romaji(tekst) {
  const s = naarHiragana(tekst);
  let uit = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    const volgende = s[i + 1];
    if (c === 'っ') {
      const r = KANA[volgende] || '';
      uit += r.startsWith('ch') ? 't' : r.charAt(0);
      continue;
    }
    if (c === 'ー') {
      uit += uit.slice(-1);
      continue;
    }
    if (KLEIN_Y[volgende] && KANA[c]) {
      const basis = KANA[c];
      const v = KLEIN_Y[volgende];
      if (basis === 'shi') uit += 'sh' + v;
      else if (basis === 'chi') uit += 'ch' + v;
      else if (basis === 'ji') uit += 'j' + v;
      else uit += basis.slice(0, -1) + 'y' + v;
      i++;
      continue;
    }
    if (KANA[c] !== undefined) uit += KANA[c];
    else if (c === '、') uit += ', ';
    else uit += c;
  }
  return uit;
}
