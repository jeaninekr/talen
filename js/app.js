import { TALEN, TYPES, START, takenVoor, opdracht, lokaleDatum, plusDagen, weekdag, naarDag, kanjiIndex, geplandType, andereVraag } from './plan.js';
import { SOORTEN } from './data/dagboek.js';
import { KANJI } from './data/kanji.js';
import { STARTLOG } from './data/startlog.js';
import { vervoeg, TIJDEN, personen, toonAntwoord, vertaling, HINT } from './werkwoorden.js';
import { woordenlijst } from './data/woorden.js';
import { streekUitleg, SCHRIJFREGELS, romaji } from './kanji-uitleg.js';
import { GITHUB_REPO, SECRET_NAAM } from './config.js';

const app = document.getElementById('app');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];

// ---------------- opslag ----------------
const SLEUTEL = 'talen-v1';
let S = laad();

function laad() {
  let s = null;
  try {
    s = JSON.parse(localStorage.getItem(SLEUTEL) || 'null');
  } catch {
    s = null;
  }
  s = s && typeof s === 'object' ? s : {};
  s.log ||= [];
  s.kanji ||= {};
  s.concept ||= {};
  s.gedaan ||= {};
  s.vraag ||= {};
  if (!s.startGeladen) {
    const ids = new Set(s.log.map((e) => e.id));
    for (const e of STARTLOG) {
      if (!ids.has(e.id)) s.log.push({ ...e });
      if (e.gepland) s.gedaan[e.gepland] = true;
    }
    s.startGeladen = true;
  }
  return s;
}
function bewaar() {
  try {
    localStorage.setItem(SLEUTEL, JSON.stringify(S));
  } catch {
    melding('Opslaan lukte niet (privévenster of volle opslag?).');
  }
}

// ---------------- hulpjes ----------------
function datumTekst(datum, opties = { weekday: 'long', day: 'numeric', month: 'long' }) {
  return new Date(datum + 'T12:00:00').toLocaleDateString('nl-NL', opties);
}
function vandaag() {
  return lokaleDatum();
}
function tijdNu() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}
let toastTimer;
function melding(tekst) {
  let t = $('#toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.setAttribute('role', 'status');
    document.body.appendChild(t);
  }
  t.textContent = tekst;
  t.classList.add('zichtbaar');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('zichtbaar'), 2600);
}
async function kopieer(tekst, bevestiging = 'Gekopieerd') {
  try {
    await navigator.clipboard.writeText(tekst);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = tekst;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  melding(bevestiging);
}
function telWoorden(t) {
  return (t.trim().match(/[\p{L}\p{N}'’-]+/gu) || []).length;
}
function nieuwId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}
function voegLogToe(entry) {
  S.log.push({ id: nieuwId(), ...entry });
  if (entry.gepland) S.gedaan[entry.gepland] = true;
  bewaar();
}
const invoerAttr = (taal) => `lang="${taal}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"`;

// ---------------- nakijken ----------------
function norm(s) {
  return String(s || '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/\s*'\s*/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[.!]$/, '');
}
function zonderAccent(s) {
  return norm(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss').replace(/œ/g, 'oe');
}
function zonderLidwoord(s) {
  return s.replace(/^(il|lo|la|i|gli|le|el|los|las|les|der|die|das|un|uno|una|une|ein|eine) /, '').replace(/^l'/, '');
}
export function beoordeel(gegeven, alts, vocab = false) {
  const g = norm(gegeven);
  if (!g) return 'leeg';
  if (alts.some((a) => norm(a) === g)) return 'goed';
  if (alts.some((a) => zonderAccent(a) === zonderAccent(g))) return 'accent';
  if (vocab && alts.some((a) => zonderLidwoord(zonderAccent(a)) === zonderLidwoord(zonderAccent(g)))) return 'lidwoord';
  return 'fout';
}
const STATUS_TEKST = { goed: '', accent: 'Let op de accenten', lidwoord: 'Let op het lidwoord', fout: '', leeg: 'Niet ingevuld' };

// Algemene invuloefening (werkwoorden en woordjes)
function quiz(el, { taal, items, vocab, onKlaar }) {
  let html = '';
  let groep = null;
  items.forEach((it, k) => {
    if (it.groep !== groep) {
      if (groep !== null) html += '</div></section>';
      groep = it.groep;
      html += `<section class="blok">${groep ? `<h3>${groep}</h3>` : ''}<div class="rijen">`;
    }
    html += `<label class="rij" data-k="${k}"><span class="vraag">${esc(it.label)}</span>
      <input type="text" ${invoerAttr(taal)} data-k="${k}" enterkeyhint="next">
      <span class="antwoord" hidden></span></label>`;
  });
  html += '</div></section>';
  html += `<div class="knoppen"><button class="knop hoofd" data-actie="nakijken">Nakijken</button></div><div class="uitslag" hidden></div>`;
  el.innerHTML = html;

  const inputs = $$('input', el);
  inputs.forEach((inp, i) =>
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (inputs[i + 1]) inputs[i + 1].focus();
        else $('[data-actie="nakijken"]', el).click();
      }
    })
  );

  $('[data-actie="nakijken"]', el).addEventListener('click', () => {
    const resultaten = items.map((it, k) => {
      const inp = inputs[k];
      const status = beoordeel(inp.value, it.alts, vocab);
      const rij = inp.closest('.rij');
      rij.classList.add(status === 'goed' ? 'goed' : 'fout');
      inp.readOnly = true;
      if (status !== 'goed') {
        const a = $('.antwoord', rij);
        a.hidden = false;
        a.innerHTML = `${STATUS_TEKST[status] ? `<em>${STATUS_TEKST[status]}:</em> ` : ''}${esc(toonAntwoord(it.alts))}`;
      }
      return { ...it, gegeven: inp.value.trim(), status, goed: status === 'goed' };
    });
    $('[data-actie="nakijken"]', el).remove();
    const fouten = resultaten.filter((r) => !r.goed);
    const uitslag = $('.uitslag', el);
    uitslag.hidden = false;
    uitslag.innerHTML = `<p class="score">${resultaten.length - fouten.length} van ${resultaten.length} goed · <strong>${fouten.length} ${fouten.length === 1 ? 'fout' : 'fouten'}</strong></p>
      <div class="knoppen">
        ${fouten.length ? '<button class="knop hoofd" data-actie="opnieuw">Oefen de fouten opnieuw</button>' : '<span class="compliment">Alles goed!</span>'}
        ${fouten.length ? '<button class="knop" data-actie="claude">Kopieer fouten voor Claude</button>' : ''}
      </div>`;
    onKlaar?.(resultaten, uitslag);
    uitslag.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

// ---------------- schermen ----------------
function zetNav(naam) {
  $$('nav a').forEach((a) => a.classList.toggle('actief', a.dataset.nav === naam));
}

function route() {
  const pad = location.hash.replace(/^#\/?/, '');
  const [deel, ...rest] = pad.split('/').map(decodeURIComponent);
  window.scrollTo(0, 0);
  if (deel === 'oefen') return toonOefening(rest[0], rest[1], rest[2]);
  if (deel === 'dag') return toonVandaag(rest[0]);
  if (deel === 'kanji') return toonKanji(rest[0] !== undefined && rest[0] !== '' ? Number(rest[0]) : null);
  if (deel === 'voortgang') return toonVoortgang();
  if (deel === 'meer') return toonMeer();
  return toonVandaag();
}

// ---- Vandaag ----
function toonVandaag(gevraagd) {
  zetNav('vandaag');
  const echt = vandaag();
  const dag = /^\d{4}-\d{2}-\d{2}$/.test(gevraagd || '') && gevraagd < echt ? gevraagd : echt;
  const isVandaag = dag === echt;
  const dagLink = (d) => (d === echt ? '#/' : `#/dag/${d}`);
  const taken = takenVoor(dag);
  const nu = tijdNu();
  const ki = kanjiIndex(dag);
  const k = KANJI[ki];
  const ks = S.kanji[ki] || {};
  // Aan de beurt: de laatste taak waarvan de tijd al geweest is; anders de eerste die nog open staat
  const open = taken.filter((t) => !S.gedaan[`${dag}|${t.taal}`]);
  const volgende = isVandaag ? [...open].reverse().find((t) => t.tijd <= nu) || open[0] : null;

  // weekoverzicht
  const maandag = plusDagen(dag, -((weekdag(dag) + 6) % 7));
  let week = '';
  for (let i = 0; i < 7; i++) {
    const d = plusDagen(maandag, i);
    const stippen = takenVoor(d)
      .map((t) => {
        const klaar = S.gedaan[`${d}|${t.taal}`];
        const cls = klaar ? 'klaar' : d < echt ? 'gemist' : 'open';
        return `<span class="stip ${cls}" title="${TALEN[t.taal].naam}: ${klaar ? 'gedaan' : 'nog niet'}"></span>`;
      })
      .join('');
    const cls = `dag ${d === dag ? 'gekozen' : ''} ${d === echt ? 'vandaag' : ''}`;
    const inhoud = `<span>${datumTekst(d, { weekday: 'short' }).slice(0, 2)}</span><div class="stippen">${stippen}</div>`;
    week += d <= echt ? `<a class="${cls}" href="${dagLink(d)}" aria-label="${datumTekst(d)}">${inhoud}</a>` : `<div class="${cls} toekomst">${inhoud}</div>`;
  }

  const kaarten = taken
    .map((t) => {
      const o = opdracht(t.taal, t.type, dag);
      const T = TALEN[t.taal];
      const klaar = S.gedaan[`${dag}|${t.taal}`];
      const isVolgende = volgende === t;
      const detail = t.type === 'Tekst' ? andereVraag(o, S.vraag[`${dag}|${t.taal}`] || 0) : t.type === 'Vocabulaire' ? `Thema: ${o.thema.titel}` : `${o.werkwoorden.join(', ')} · ${o.tijden.map((x) => TIJDEN[t.taal][x]).join(' + ')}`;
      return `<a class="kaart taak ${klaar ? 'klaar' : ''} ${isVolgende ? 'volgende' : ''}" href="#/oefen/${t.taal}/${dag}">
        <div class="taak-kop"><span class="vlag" aria-hidden="true">${T.vlag}</span>
          <div><h2>${T.naam} <span class="type">${t.type}</span></h2>
          <p class="tijd">${t.tijd}${isVolgende && t.tijd <= nu ? ' · <strong>nu aan de beurt</strong>' : !klaar && !isVolgende && (!isVandaag || t.tijd <= nu) ? ' · nog open' : ''}</p></div>
          <span class="status">${klaar ? '✓ gedaan' : ''}</span></div>
        <p class="les">${esc(o.les.titel)}</p>
        <p class="detail">${esc(detail)}</p>
      </a>`;
    })
    .join('');

  const pushAan = S.push?.config;
  app.innerHTML = `
    <header class="kop kop-rij">
      <div><h1>${isVandaag ? 'Vandaag' : esc(datumTekst(dag, { weekday: 'long' }).replace(/^./, (c) => c.toUpperCase()))}</h1>
      <p class="sub">${datumTekst(dag)}${isVandaag ? '' : ` · <a href="#/">naar vandaag</a>`}</p></div>
      <div class="dagnav">
        <a class="knop" href="${dagLink(plusDagen(dag, -1))}" aria-label="Vorige dag">‹</a>
        ${isVandaag ? '<span class="knop uit" aria-hidden="true">›</span>' : `<a class="knop" href="${dagLink(plusDagen(dag, 1))}" aria-label="Volgende dag">›</a>`}
      </div>
    </header>
    <div class="week" aria-label="Week">${week}</div>
    <a class="kaart kanji-kaart" href="#/kanji/${ki}">
      <span class="kanji-mini" lang="ja">${k.kanji}</span>
      <div><h2>Kanji van ${isVandaag ? 'vandaag' : 'deze dag'}</h2><p>${esc(k.betekenis)}</p>
      <p class="chips"><span class="chip ${ks.geschreven ? 'aan' : ''}">${ks.geschreven ? '✓' : '○'} geschreven</span><span class="chip ${ks.kennen ? 'aan' : ''}">${ks.kennen ? '✓' : '○'} uit mijn hoofd</span></p></div>
    </a>
    ${kaarten}
    ${pushAan || !isVandaag ? '' : '<a class="kaart hint" href="#/meer">🔔 Zet de dagelijkse meldingen aan op je iPhone →</a>'}
    <details class="extra"><summary>Extra oefenen</summary>
      <div class="extra-grid">${Object.values(TALEN)
        .map((T) => `<div><strong>${T.vlag} ${T.naam}</strong>${TYPES.map((ty) => `<a class="knop klein" href="#/oefen/${T.code}/${dag}/${ty}">${ty}</a>`).join('')}</div>`)
        .join('')}</div>
    </details>`;
}

// ---- Oefening ----
function toonOefening(taal, datum, typeKeuze) {
  zetNav('vandaag');
  const T = TALEN[taal];
  if (!T) return toonVandaag();
  datum = /^\d{4}-\d{2}-\d{2}$/.test(datum || '') ? datum : vandaag();
  const gepland = geplandType(taal, datum);
  const type = TYPES.includes(typeKeuze) ? typeKeuze : gepland || 'Tekst';
  const o = opdracht(taal, type, datum);
  const sleutel = `${datum}|${taal}`;
  const isGepland = type === gepland;
  const klaar = isGepland && S.gedaan[sleutel];

  app.innerHTML = `
    <header class="kop"><a class="terug" href="${datum === vandaag() ? '#/' : `#/dag/${datum}`}">← ${datum === vandaag() ? 'Vandaag' : esc(datumTekst(datum, { weekday: 'long', day: 'numeric', month: 'long' }))}</a>
      <h1><span aria-hidden="true">${T.vlag}</span> ${T.naam}</h1>
      <p class="sub">${datumTekst(datum)}${isGepland ? ' · ingepland' : ' · extra'} · ${T.niveau} → ${T.doel}</p>
    </header>
    <nav class="tabs" aria-label="Soort opdracht">${TYPES.map((ty) => `<a href="#/oefen/${taal}/${datum}/${ty}" class="${ty === type ? 'actief' : ''}">${ty}${ty === gepland ? ' •' : ''}</a>`).join('')}</nav>
    ${klaar ? '<p class="banner">✓ Deze opdracht staat al in je logboek. Je kunt hem gerust nog een keer doen.</p>' : ''}
    <details class="les-blok" ${type !== 'Vocabulaire' ? 'open' : ''}>
      <summary><span class="label">Week ${o.les.week} · grammatica</span><br>${esc(o.les.titel)}</summary>
      <p>${esc(o.les.uitleg)}</p>
    </details>
    <div id="oefening"></div>`;

  const el = $('#oefening');
  const basisLog = { datum, taal, grammatica: o.les.titel, gepland: isGepland ? sleutel : null };
  if (type === 'Tekst') return tekstOefening(el, o, T, basisLog, sleutel);
  if (type === 'Werkwoorden') return werkwoordOefening(el, o, T, basisLog);
  return woordOefening(el, o, T, basisLog);
}

function claudePrompt(o, T, tekst) {
  return `Je bent mijn docent ${T.naam}. Mijn niveau is nu ${T.niveau}; mijn doel is ${T.doel} (${T.examen}) vóór ${datumTekst(T.deadline, { day: 'numeric', month: 'long', year: 'numeric' })}.

Opdracht van ${datumTekst(o.datum)}: een dagboektekst van ${T.woorden} woorden over mijn eigen leven.
Dagboekvraag: ${o.onderwerp}
Grammaticapunt van deze week: ${o.les.titel}

Verbeter de taal, niet de inhoud. Kijk mijn tekst na en antwoord in het Nederlands:
1. Mijn tekst met alle verbeteringen (verbeterde delen vet).
2. Een tabel met elke fout: origineel | verbeterd | uitleg.
3. Hoe goed gebruik ik het grammaticapunt van deze week? Geef één of twee plekken in mijn tekst waar het nog had gekund.
4. Een niveau-inschatting (ERK) en mijn grootste of vaakst terugkerende fout.
5. Eén concrete tip voor mijn volgende tekst.
Sluit af met precies één regel in dit formaat:
LOG: woorden=<aantal>; fouten=<aantal>; niveau=<ERK>; grootste fout=<korte omschrijving>

Mijn tekst:
"""
${tekst.trim()}
"""`;
}

function tekstOefening(el, o, T, basisLog, sleutel) {
  const conceptSleutel = `${sleutel}|Tekst`;
  o.onderwerp = andereVraag(o, S.vraag[sleutel] || 0);
  el.innerHTML = `
    <section class="opdracht">
      <p class="label">Dagboek · ${esc(SOORTEN[o.soort].naam)} · ${T.woorden} woorden</p>
      <h2 id="vraag">${esc(o.onderwerp)}</h2>
      <p class="tip">${esc(SOORTEN[o.soort].hoe)} Verwerk het grammaticapunt van deze week minstens drie keer, en lees je tekst daarna één keer hardop terug.</p>
      <button class="knop klein" id="andere" type="button">↻ Andere vraag</button>
    </section>
    <label class="veld"><span>Jouw tekst <span class="teller" id="teller">0 woorden</span></span>
      <textarea id="tekst" rows="12" lang="${T.lang}" spellcheck="false" autocapitalize="sentences" placeholder="Schrijf hier je tekst…">${esc(S.concept[conceptSleutel] || '')}</textarea></label>
    <div class="knoppen">
      <button class="knop hoofd" id="kopieer">1. Kopieer voor Claude</button>
      <a class="knop" href="https://claude.ai/new" target="_blank" rel="noopener">2. Open Claude</a>
    </div>
    <p class="klein">Plak de tekst in een nieuw gesprek met Claude. Claude verbetert je tekst en sluit af met een regel die begint met <code>LOG:</code>.</p>
    <section class="logformulier">
      <h3>3. In je logboek zetten</h3>
      <label class="veld"><span>Plak hier de LOG-regel van Claude (optioneel)</span><input id="logregel" type="text" placeholder="LOG: woorden=…; fouten=…; niveau=…; grootste fout=…"></label>
      <div class="velden">
        <label class="veld"><span>Woorden</span><input id="woorden" type="number" inputmode="numeric" min="0"></label>
        <label class="veld"><span>Fouten</span><input id="fouten" type="number" inputmode="numeric" min="0"></label>
        <label class="veld"><span>Niveau</span><input id="niveau" type="text" placeholder="bijv. B1"></label>
      </div>
      <label class="veld"><span>Grootste fout</span><input id="grootste" type="text"></label>
      <div class="knoppen"><button class="knop hoofd" id="opslaan">Opslaan in logboek</button></div>
    </section>`;

  const ta = $('#tekst', el);
  const teller = () => {
    const n = telWoorden(ta.value);
    $('#teller', el).textContent = `${n} ${n === 1 ? 'woord' : 'woorden'}`;
    if (!$('#woorden', el).dataset.handmatig) $('#woorden', el).value = n || '';
  };
  ta.addEventListener('input', () => {
    S.concept[conceptSleutel] = ta.value;
    bewaar();
    teller();
  });
  teller();
  $('#woorden', el).addEventListener('input', (e) => (e.target.dataset.handmatig = '1'));

  $('#andere', el).addEventListener('click', () => {
    S.vraag[sleutel] = ((S.vraag[sleutel] || 0) + 1) % o.vragen.length;
    bewaar();
    o.onderwerp = andereVraag(o, S.vraag[sleutel]);
    $('#vraag', el).textContent = o.onderwerp;
  });

  $('#kopieer', el).addEventListener('click', () => {
    if (telWoorden(ta.value) < 10) return melding('Schrijf eerst je tekst.');
    kopieer(claudePrompt(o, T, ta.value), 'Opdracht + tekst gekopieerd. Plak ze in Claude.');
  });

  $('#logregel', el).addEventListener('input', (e) => {
    const r = e.target.value;
    const pak = (re) => (r.match(re) || [])[1]?.trim();
    const w = pak(/woorden\s*=\s*(\d+)/i);
    const f = pak(/fouten\s*=\s*(\d+)/i);
    const n = pak(/niveau\s*=\s*([^;]+)/i);
    const g = pak(/grootste fout\s*=\s*(.+)$/i);
    if (w) {
      $('#woorden', el).value = w;
      $('#woorden', el).dataset.handmatig = '1';
    }
    if (f) $('#fouten', el).value = f;
    if (n) $('#niveau', el).value = n;
    if (g) $('#grootste', el).value = g;
  });

  $('#opslaan', el).addEventListener('click', () => {
    const woorden = Number($('#woorden', el).value);
    const fouten = Number($('#fouten', el).value);
    if (!woorden || $('#fouten', el).value === '') return melding('Vul in elk geval het aantal woorden en fouten in.');
    voegLogToe({ ...basisLog, type: 'Tekst', onderwerp: o.onderwerp, woorden, fouten, niveau: $('#niveau', el).value.trim(), grootsteFout: $('#grootste', el).value.trim() });
    melding('Opgeslagen in je logboek ✓');
    $('#opslaan', el).textContent = 'Opgeslagen ✓';
    $('#opslaan', el).disabled = true;
  });
}

function foutenVoorClaude(T, fouten) {
  return `Ik oefen ${T.naam} (niveau ${T.niveau}, doel ${T.doel}). Dit had ik fout. Leg in het Nederlands kort uit waarom, en geef per fout een ezelsbruggetje:

${fouten.map((f) => `- ${f.uitleg}: ik schreef "${f.gegeven || '(niets)'}", goed is "${toonAntwoord(f.alts)}"`).join('\n')}`;
}

function werkwoordOefening(el, o, T, basisLog, alleen = null, ronde = 1) {
  const taal = o.taal;
  let items = alleen;
  if (!items) {
    items = [];
    for (const v of o.werkwoorden) {
      for (const t of o.tijden) {
        const vormen = vervoeg(taal, v, t);
        const labels = personen(taal, t);
        vormen.forEach((alts, i) => {
          if (alts) items.push({ groep: `${esc(v)} <span class="vertaling">${esc(vertaling(taal, v))}</span> <small>${esc(TIJDEN[taal][t])}</small>`, label: labels[i], alts, uitleg: `${v}, ${TIJDEN[taal][t]}, ${labels[i]}` });
        });
      }
    }
  }
  const kop = ronde > 1 ? `<p class="banner">Herhaling ${ronde - 1}: alleen je fouten.</p>` : `<p class="klein">Vul alle vormen in. ${HINT[taal]}</p>`;
  el.innerHTML = kop + '<div id="quiz"></div>';
  quiz($('#quiz', el), {
    taal,
    items,
    onKlaar: (res, uitslag) => {
      const fouten = res.filter((r) => !r.goed);
      const eerste = fouten[0];
      voegLogToe({
        ...basisLog,
        gepland: ronde === 1 ? basisLog.gepland : null,
        type: ronde === 1 ? 'Werkwoorden' : 'Herhaling',
        onderwerp: (ronde > 1 ? 'Herhaling: ' : '') + `${o.werkwoorden.join(', ')} (${o.tijden.map((x) => TIJDEN[taal][x]).join(' + ')})`,
        woorden: res.length,
        fouten: fouten.length,
        niveau: '',
        grootsteFout: eerste ? `${eerste.gegeven || '(leeg)'} → ${toonAntwoord(eerste.alts)} (${eerste.uitleg})` : '',
      });
      $('[data-actie="opnieuw"]', uitslag)?.addEventListener('click', () => {
        werkwoordOefening(el, o, T, basisLog, fouten.map(({ groep, label, alts, uitleg }) => ({ groep, label, alts, uitleg })), ronde + 1);
        el.scrollIntoView({ behavior: 'smooth' });
      });
      $('[data-actie="claude"]', uitslag)?.addEventListener('click', () => kopieer(foutenVoorClaude(T, fouten), 'Fouten gekopieerd. Plak ze in Claude.'));
    },
  });
}

function woordOefening(el, o, T, basisLog, alleen = null, ronde = 1) {
  const taal = o.taal;
  const lijst = woordenlijst(taal, o.thema.id);
  const items = alleen || lijst.map((w) => ({ groep: null, label: w.nl, alts: w.antwoorden, uitleg: w.nl }));
  el.innerHTML = `
    <section class="opdracht"><p class="label">Woordjes${ronde > 1 ? ` · herhaling ${ronde - 1}` : ''}</p><h2>${esc(o.thema.titel)}</h2>
      <p class="tip">Vertaal naar het ${T.naam}. Zet bij zelfstandige naamwoorden het lidwoord erbij.</p>
      ${ronde === 1 ? `<details class="bekijk"><summary>Eerst de woorden bekijken</summary><table class="woordtabel">${lijst.map((w) => `<tr><td>${esc(w.nl)}</td><td lang="${T.lang}">${esc(w.antwoorden.join(' / '))}</td></tr>`).join('')}</table><p class="klein">Klap dit weer dicht voordat je begint.</p></details>` : ''}
    </section><div id="quiz"></div>`;
  quiz($('#quiz', el), {
    taal,
    items,
    vocab: true,
    onKlaar: (res, uitslag) => {
      const fouten = res.filter((r) => !r.goed);
      const eerste = fouten[0];
      voegLogToe({
        ...basisLog,
        gepland: ronde === 1 ? basisLog.gepland : null,
        grammatica: '',
        type: ronde === 1 ? 'Vocabulaire' : 'Herhaling',
        onderwerp: (ronde > 1 ? 'Herhaling: ' : '') + o.thema.titel,
        woorden: res.length,
        fouten: fouten.length,
        niveau: '',
        grootsteFout: eerste ? `${eerste.label}: ${eerste.gegeven || '(leeg)'} → ${toonAntwoord(eerste.alts)}` : '',
      });
      $('[data-actie="opnieuw"]', uitslag)?.addEventListener('click', () => {
        woordOefening(el, o, T, basisLog, fouten.map(({ groep, label, alts, uitleg }) => ({ groep, label, alts, uitleg })), ronde + 1);
        el.scrollIntoView({ behavior: 'smooth' });
      });
      $('[data-actie="claude"]', uitslag)?.addEventListener('click', () => kopieer(foutenVoorClaude(T, fouten), 'Fouten gekopieerd. Plak ze in Claude.'));
    },
  });
}

// ---- Kanji ----
const streekCache = {};
async function laadStreken(k) {
  const code = k.codePointAt(0).toString(16).padStart(5, '0');
  if (!streekCache[code]) {
    const r = await fetch(`kanji/${code}.json`);
    if (!r.ok) throw new Error('niet gevonden');
    streekCache[code] = await r.json();
  }
  return streekCache[code];
}

function kanjiStatus(i) {
  const s = S.kanji[i] || {};
  return s.kennen ? 'gekend' : s.geschreven ? 'geschreven' : '';
}

async function toonKanji(gevraagd) {
  zetNav('kanji');
  const max = kanjiIndex(vandaag());
  const idx = gevraagd === null || Number.isNaN(gevraagd) ? max : Math.min(Math.max(0, gevraagd), max);
  const k = KANJI[idx];
  const st = S.kanji[idx] || {};
  const lezing = (tekst) => (tekst ? `<span lang="ja">${esc(tekst)}</span> <span class="romaji">${esc(romaji(tekst))}</span>` : '—');

  const raster = KANJI.slice(0, max + 1)
    .map((x, i) => `<a href="#/kanji/${i}" class="cel ${kanjiStatus(i)} ${i === idx ? 'huidig' : ''}" lang="ja" title="${esc(x.betekenis)}">${x.kanji}</a>`)
    .join('');
  const aantalGekend = Object.values(S.kanji).filter((s) => s.kennen).length;
  const aantalGeschreven = Object.values(S.kanji).filter((s) => s.geschreven).length;
  const herhalen = KANJI.slice(0, max + 1)
    .map((x, i) => [x, i])
    .filter(([, i]) => i !== idx && !(S.kanji[i] || {}).kennen);

  app.innerHTML = `
    <header class="kop"><h1>Kanji ${idx === max ? 'van vandaag' : `nr. ${idx + 1}`}</h1><p class="sub">Nr. ${idx + 1} van ${KANJI.length}${idx === max ? '' : ` · <a href="#/kanji">naar vandaag</a>`}</p></header>
    <section class="kanji-hoofd">
      <div class="tekenvak">
        <svg id="kanji-svg" viewBox="0 0 109 109" role="img" aria-label="Streekvolgorde van ${k.kanji}">
          <line x1="54.5" y1="0" x2="54.5" y2="109" class="hulplijn"/><line x1="0" y1="54.5" x2="109" y2="54.5" class="hulplijn"/>
          <g id="achter"></g><g id="voor"></g><g id="nummers"></g>
        </svg>
      </div>
      <div class="kanji-info">
        <p class="kanji-groot" lang="ja">${k.kanji}</p>
        <p class="betekenis">${esc(k.betekenis)}</p>
        <dl>
          <dt>On-lezing</dt><dd>${lezing(k.on)}</dd>
          <dt>Kun-lezing</dt><dd>${lezing(k.kun)}</dd>
          <dt>Streken</dt><dd id="aantal">…</dd>
          <dt>Voorbeeld</dt><dd><span lang="ja">${esc(k.woord)}</span> · ${lezing(k.lezing)}<br>${esc(k.vertaling)}</dd>
        </dl>
      </div>
    </section>
    <div class="knoppen bediening">
      <button class="knop hoofd" id="speel">▶ Speel af</button>
      <button class="knop" id="terugstap" aria-label="Vorige streek">◀</button>
      <button class="knop" id="stap" aria-label="Volgende streek">Streek ▶</button>
      <label class="schakel"><input type="checkbox" id="nrs" checked> nummers</label>
    </div>
    <section class="checks">
      <label class="check"><input type="checkbox" id="geschreven" ${st.geschreven ? 'checked' : ''}> Ik heb hem geschreven</label>
      <label class="check"><input type="checkbox" id="kennen" ${st.kennen ? 'checked' : ''}> Ik ken hem uit mijn hoofd</label>
    </section>
    <section class="schrijfuitleg"><h2>Zo schrijf je hem</h2><ol id="streken"></ol>
      <details><summary>Algemene schrijfregels</summary><ul>${SCHRIJFREGELS.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></details>
      <p class="klein">Tip: schrijf hem vijf keer op papier en zeg de betekenis hardop. Tik op een stap om die streek te zien.</p>
    </section>
    <nav class="bladeren">
      ${idx > 0 ? `<a class="knop" href="#/kanji/${idx - 1}">← Vorige</a>` : '<span></span>'}
      ${idx < max ? `<a class="knop" href="#/kanji/${idx + 1}">Volgende →</a>` : ''}
    </nav>
    ${herhalen.length ? `<section><h2>Nog herhalen (${herhalen.length})</h2><p class="klein">Kanji die je nog niet uit je hoofd kent.</p><div class="raster">${herhalen.map(([x, i]) => `<a href="#/kanji/${i}" class="cel ${kanjiStatus(i)}" lang="ja">${x.kanji}</a>`).join('')}</div></section>` : ''}
    <section><h2>Alle kanji tot nu toe</h2><p class="klein">${aantalGeschreven} geschreven · ${aantalGekend} uit je hoofd · <span class="cel-legenda geschreven"></span> geschreven <span class="cel-legenda gekend"></span> gekend</p><div class="raster">${raster}</div></section>
    <p class="klein bron">Streekvolgorde: <a href="https://kanjivg.tagaini.net" target="_blank" rel="noopener">KanjiVG</a> (CC BY-SA 3.0).</p>`;

  for (const id of ['geschreven', 'kennen']) {
    $('#' + id).addEventListener('change', (e) => {
      S.kanji[idx] = { ...(S.kanji[idx] || {}), [id]: e.target.checked };
      bewaar();
      melding(e.target.checked ? 'Bijgehouden ✓' : 'Aangepast');
    });
  }

  let data;
  try {
    data = await laadStreken(k.kanji);
  } catch {
    $('#streken').innerHTML = '<li>De streekvolgorde kon niet worden geladen. Ben je offline?</li>';
    return;
  }
  if (!document.getElementById('kanji-svg')) return; // al weggenavigeerd
  const NS = 'http://www.w3.org/2000/svg';
  const achter = $('#achter');
  const voor = $('#voor');
  const nummers = $('#nummers');
  const paden = data.s.map(([, d]) => {
    const a = document.createElementNS(NS, 'path');
    a.setAttribute('d', d);
    a.setAttribute('class', 'streek-achter');
    achter.appendChild(a);
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d);
    p.setAttribute('class', 'streek');
    voor.appendChild(p);
    return p;
  });
  data.n.forEach(([x, y], i) => {
    const t = document.createElementNS(NS, 'text');
    t.setAttribute('x', x);
    t.setAttribute('y', y);
    t.setAttribute('class', 'nummer');
    t.textContent = i + 1;
    nummers.appendChild(t);
  });
  $('#aantal').textContent = String(paden.length);
  const uitleg = streekUitleg(data.s);
  $('#streken').innerHTML = uitleg.map((u) => `<li data-nr="${u.nr}"><button type="button"><span>${esc(u.tekst)} <span class="begin">(begin ${esc(u.begin)})</span></span></button></li>`).join('');

  const lengtes = paden.map((p) => p.getTotalLength());
  paden.forEach((p, i) => {
    p.style.strokeDasharray = lengtes[i];
  });
  let animaties = [];
  let stap = paden.length;
  const toon = (n, markeer = true) => {
    animaties.forEach((a) => a.cancel());
    animaties = [];
    stap = n;
    paden.forEach((p, i) => {
      p.style.strokeDashoffset = i < n ? 0 : lengtes[i];
      p.classList.toggle('actief', markeer && i === n - 1);
    });
    $$('#streken li').forEach((li, i) => li.classList.toggle('actief', markeer && i === n - 1));
  };
  const speel = () => {
    toon(0, false);
    let vertraging = 150;
    paden.forEach((p, i) => {
      const duur = Math.max(250, lengtes[i] * 9);
      const a = p.animate([{ strokeDashoffset: lengtes[i] }, { strokeDashoffset: 0 }], { duration: duur, delay: vertraging, fill: 'forwards', easing: 'ease-in-out' });
      animaties.push(a);
      vertraging += duur + 180;
    });
    stap = paden.length;
  };
  $('#speel').addEventListener('click', speel);
  $('#stap').addEventListener('click', () => toon(stap >= paden.length ? 1 : stap + 1));
  $('#terugstap').addEventListener('click', () => toon(Math.max(1, (stap > paden.length ? paden.length : stap) - 1)));
  $('#nrs').addEventListener('change', (e) => nummers.classList.toggle('verborgen', !e.target.checked));
  $$('#streken li').forEach((li) => li.addEventListener('click', () => toon(Number(li.dataset.nr))));
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) toon(paden.length, false);
  else speel();
}

// ---- Voortgang ----
function toonVoortgang(filter = 'alle') {
  zetNav('voortgang');
  const dag = vandaag();
  const kaarten = Object.values(TALEN)
    .map((T) => {
      const log = S.log.filter((e) => e.taal === T.code);
      const teksten = log.filter((e) => e.type === 'Tekst');
      const metWoorden = log.filter((e) => e.woorden > 0);
      const som = (arr, f) => arr.reduce((a, e) => a + (Number(e[f]) || 0), 0);
      const per100 = metWoorden.length ? (som(metWoorden, 'fouten') / som(metWoorden, 'woorden')) * 100 : null;
      const recent = metWoorden.filter((e) => naarDag(e.datum) > naarDag(dag) - 14);
      const per100recent = recent.length ? (som(recent, 'fouten') / som(recent, 'woorden')) * 100 : null;
      const niveau = [...log].filter((e) => e.niveau && e.niveau !== '—').sort((a, b) => a.datum.localeCompare(b.datum)).pop()?.niveau;
      const laatsteTekst = teksten.map((e) => e.datum).sort().pop();
      let gepland = 0;
      let gedaan = 0;
      for (let d = naarDag(START); d <= naarDag(dag); d++) {
        const ds = new Date(d * 86400000).toISOString().slice(0, 10);
        if (takenVoor(ds).some((t) => t.taal === T.code)) {
          gepland++;
          if (S.gedaan[`${ds}|${T.code}`]) gedaan++;
        }
      }
      const weken = Math.max(0, Math.ceil((naarDag(T.deadline) - naarDag(dag)) / 7));
      const fmt = (x) => (x === null ? '—' : x.toFixed(1).replace('.', ','));
      return `<article class="kaart voortgang">
        <h2><span aria-hidden="true">${T.vlag}</span> ${T.naam}</h2>
        <p class="doel">${esc(T.niveau)} → <strong>${T.doel}</strong> · ${esc(T.examen)}<br>deadline ${datumTekst(T.deadline, { day: 'numeric', month: 'long', year: 'numeric' })} · nog ${weken} weken</p>
        <div class="cijfers">
          <div><span class="getal">${gedaan}/${gepland}</span><span>opdrachten gedaan sinds 30 nov</span></div>
          <div><span class="getal">${teksten.length}</span><span>teksten</span></div>
          <div><span class="getal">${fmt(per100)}</span><span>fouten per 100 woorden/vormen</span></div>
          <div><span class="getal">${fmt(per100recent)}</span><span>idem, laatste 2 weken</span></div>
          <div><span class="getal">${esc(niveau || '—')}</span><span>laatste niveau-inschatting</span></div>
          <div><span class="getal">${laatsteTekst ? datumTekst(laatsteTekst, { day: 'numeric', month: 'short' }) : '—'}</span><span>laatste tekst</span></div>
        </div>
      </article>`;
    })
    .join('');

  const max = kanjiIndex(dag);
  const kGekend = Object.entries(S.kanji).filter(([i, s]) => s.kennen && Number(i) <= max).length;
  const kGeschreven = Object.entries(S.kanji).filter(([i, s]) => s.geschreven && Number(i) <= max).length;

  const rijen = [...S.log]
    .filter((e) => filter === 'alle' || e.taal === filter)
    .sort((a, b) => b.datum.localeCompare(a.datum))
    .map(
      (e) => `<tr>
      <td>${datumTekst(e.datum, { day: 'numeric', month: 'short' })}</td>
      <td>${TALEN[e.taal]?.vlag || ''}</td>
      <td><strong>${esc(e.type)}</strong><br><span class="klein">${esc(e.onderwerp)}${e.grammatica ? ' · ' + esc(e.grammatica) : ''}</span>${e.grootsteFout ? `<br><span class="klein fout-tekst">${esc(e.grootsteFout)}</span>` : ''}</td>
      <td class="num">${e.fouten}/${e.woorden}${e.niveau ? `<br><span class="klein">${esc(e.niveau)}</span>` : ''}</td>
      <td><button class="wis" data-id="${esc(e.id)}" aria-label="Verwijder">✕</button></td></tr>`
    )
    .join('');

  app.innerHTML = `
    <header class="kop"><h1>Voortgang</h1></header>
    ${kaarten}
    <article class="kaart voortgang"><h2><span aria-hidden="true">🇯🇵</span> Japans – kanji</h2>
      <div class="cijfers"><div><span class="getal">${max + 1}</span><span>kanji aan de beurt geweest</span></div>
      <div><span class="getal">${kGeschreven}</span><span>geschreven</span></div><div><span class="getal">${kGekend}</span><span>uit je hoofd</span></div></div></article>
    <section class="logboek"><h2>Logboek</h2>
      <label class="veld inline"><span>Toon</span><select id="filter"><option value="alle">alle talen</option>${Object.values(TALEN).map((T) => `<option value="${T.code}" ${filter === T.code ? 'selected' : ''}>${T.naam}</option>`).join('')}</select></label>
      <table class="logtabel"><thead><tr><th>Datum</th><th></th><th>Opdracht</th><th class="num">Fouten</th><th></th></tr></thead><tbody>${rijen || '<tr><td colspan="5">Nog niets gelogd.</td></tr>'}</tbody></table>
    </section>`;

  $('#filter').addEventListener('change', (e) => toonVoortgang(e.target.value));
  $$('.wis').forEach((b) =>
    b.addEventListener('click', () => {
      if (!confirm('Deze regel uit je logboek verwijderen?')) return;
      const e = S.log.find((x) => x.id === b.dataset.id);
      S.log = S.log.filter((x) => x.id !== b.dataset.id);
      if (e?.gepland && !S.log.some((x) => x.gepland === e.gepland)) delete S.gedaan[e.gepland];
      bewaar();
      toonVoortgang(filter);
    })
  );
}

// ---- Meer: meldingen, back-up, tips ----
const TIPS = [
  ['Spreken met je vriend', 'Spreek één vast moment per dag af waarop jullie alleen Italiaans praten, bijvoorbeeld tijdens het avondeten.'],
  ['Pak je eigen fouten opnieuw op', 'Herschrijf één keer per week een verbeterde tekst zonder naar de correctie te kijken. Dat werkt beter dan steeds nieuwe stof.'],
  ['Gebruik je reistijd', 'Luister in de trein (~45 min) per dag een andere taal: RFI Journal en français facile, DW Langsam gesprochene Nachrichten, RNE.'],
  ['Lees over je eigen vakgebied', 'Le Monde, El País of de FAZ over belastingen en geopolitiek: B2/C1-vocabulaire dat je in het Nederlands al kent.'],
  ['Plan een examen in rond april', 'Een vaste examendatum (DELE, DELF of Goethe) maakt een doel concreet. Check de data per examencentrum.'],
];

function isIos() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}
function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
}
const b64url = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

async function meldingenAanzetten() {
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
    throw new Error(isIos() ? 'Open de site eerst vanaf je beginscherm (zie stap 1).' : 'Deze browser ondersteunt geen pushmeldingen.');
  }
  const toestemming = await Notification.requestPermission();
  if (toestemming !== 'granted') throw new Error('Je hebt geen toestemming gegeven voor meldingen. Dit kun je aanpassen in Instellingen → Meldingen.');
  const reg = await navigator.serviceWorker.ready;
  // Eigen sleutelpaar (VAPID), gemaakt op dit apparaat
  const paar = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  const publiek = await crypto.subtle.exportKey('raw', paar.publicKey);
  const prive = await crypto.subtle.exportKey('jwk', paar.privateKey);
  const oud = await reg.pushManager.getSubscription();
  if (oud) await oud.unsubscribe();
  const abonnement = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: publiek });
  const config = { publicKey: b64url(publiek), privateKey: prive.d, subscription: abonnement.toJSON(), apparaat: isIos() ? 'iPhone' : navigator.platform, gemaakt: vandaag() };
  S.push = { config: JSON.stringify(config) };
  bewaar();
}

function toonMeer() {
  zetNav('meer');
  const secretUrl = `https://github.com/${GITHUB_REPO}/settings/secrets/actions/new`;
  const actionsUrl = `https://github.com/${GITHUB_REPO}/actions/workflows/meldingen.yml`;
  const toestemming = 'Notification' in window ? Notification.permission : 'niet beschikbaar';
  const config = S.push?.config;
  const iosZonderApp = isIos() && !isStandalone();

  app.innerHTML = `
    <header class="kop"><h1>Meer</h1></header>
    <section class="kaart">
      <h2>🔔 Meldingen</h2>
      <p>Maandag t/m vrijdag: <strong>07:37</strong> Italiaans, <strong>12:41</strong> Frans, <strong>19:43</strong> Spaans. Zaterdag en zondag: <strong>10:47</strong> Duits. De eerste melding van de dag noemt ook je kanji.</p>
      <ol class="stappen">
        <li class="${iosZonderApp ? 'nu' : 'klaar'}"><strong>Zet de site op je beginscherm.</strong> Open hem in Safari, tik op de deelknop (vierkantje met pijl) en kies <em>Zet op beginscherm</em>. Open daarna de app vanaf je beginscherm.${isStandalone() ? ' <span class="ok">✓ gedaan</span>' : ''}</li>
        <li class="${config ? 'klaar' : iosZonderApp ? '' : 'nu'}"><strong>Geef toestemming.</strong><br>
          <button class="knop hoofd" id="aanzetten" ${iosZonderApp ? 'disabled' : ''}>${config ? 'Opnieuw instellen' : 'Meldingen aanzetten op dit apparaat'}</button>
          <span class="klein">Toestemming: ${esc(toestemming)}</span></li>
        <li class="${config ? 'nu' : ''}"><strong>Koppel aan de planner op GitHub.</strong> Kopieer de code hieronder, open de GitHub-pagina, vul als naam <code>${SECRET_NAAM}</code> in, plak de code bij <em>Secret</em> en kies <em>Add secret</em>.
          ${config ? `<textarea class="code" readonly rows="4">${esc(config)}</textarea>
          <div class="knoppen"><button class="knop hoofd" id="kopieer-config">Kopieer code</button><a class="knop" href="${secretUrl}" target="_blank" rel="noopener">Open GitHub</a></div>
          <p class="klein">Deze code bevat de sleutel waarmee alleen jouw planner meldingen naar dit apparaat kan sturen. Zet hem alleen in GitHub. Meerdere apparaten? Zet de codes onder elkaar, één per regel, in hetzelfde secret.</p>` : '<p class="klein">De code verschijnt hier na stap 2.</p>'}</li>
        <li><strong>Test het.</strong> <button class="knop klein" id="test-lokaal">Testmelding van dit apparaat</button> Of laat GitHub er nu een sturen: open <a href="${actionsUrl}" target="_blank" rel="noopener">Meldingen in GitHub Actions</a> en kies <em>Run workflow</em>.</li>
      </ol>
      <p id="melding-fout" class="fout-tekst" hidden></p>
    </section>

    <section class="kaart">
      <h2>💾 Back-up</h2>
      <p>Je voortgang staat alleen in deze browser. Maak af en toe een back-up, of zet zo je voortgang over naar een ander apparaat.</p>
      <div class="knoppen"><button class="knop" id="download">Download back-up</button>
      <label class="knop">Zet back-up terug<input type="file" id="herstel" accept="application/json,.json" hidden></label></div>
    </section>

    <section class="kaart"><h2>💡 Tips</h2><ol class="tips">${TIPS.map(([t, h]) => `<li><strong>${esc(t)}</strong><br>${esc(h)}</li>`).join('')}</ol></section>

    <section class="kaart klein"><h2>Over deze site</h2>
      <p>Lesplan, woordenlijsten en werkwoorden staan in de map <code>js/data</code> van de repository en zijn daar aan te passen. Streekvolgorde van de kanji: <a href="https://kanjivg.tagaini.net" target="_blank" rel="noopener">KanjiVG</a> (CC BY-SA 3.0).</p>
    </section>`;

  $('#aanzetten')?.addEventListener('click', async (e) => {
    const knop = e.currentTarget;
    knop.disabled = true;
    knop.textContent = 'Even geduld…';
    try {
      await meldingenAanzetten();
      melding('Meldingen staan aan op dit apparaat ✓');
      toonMeer();
    } catch (err) {
      const f = $('#melding-fout');
      f.hidden = false;
      f.textContent = err.message || String(err);
      knop.disabled = false;
      knop.textContent = 'Probeer opnieuw';
    }
  });
  $('#kopieer-config')?.addEventListener('click', () => kopieer(config, 'Code gekopieerd. Plak hem in GitHub.'));
  $('#test-lokaal').addEventListener('click', async () => {
    try {
      if (Notification.permission !== 'granted') throw new Error('Geef eerst toestemming (stap 2).');
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification('Talen oefenen', { body: 'Meldingen werken op dit apparaat 🎉', icon: 'icons/icon-192.png', tag: 'test' });
    } catch (err) {
      const f = $('#melding-fout');
      f.hidden = false;
      f.textContent = err.message || String(err);
    }
  });
  $('#download').addEventListener('click', () => {
    const { push, ...rest } = S;
    const blob = new Blob([JSON.stringify(rest, null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `talen-backup-${vandaag()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
  $('#herstel').addEventListener('change', async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (!Array.isArray(data.log)) throw new Error('Dit is geen back-up van deze site.');
      if (!confirm(`Back-up met ${data.log.length} logregels terugzetten? Je huidige voortgang op dit apparaat wordt vervangen.`)) return;
      S = { kanji: {}, concept: {}, gedaan: {}, vraag: {}, ...data, push: S.push, startGeladen: true };
      bewaar();
      melding('Back-up teruggezet ✓');
      toonMeer();
    } catch (err) {
      melding(err.message || 'Kon de back-up niet lezen.');
    }
  });
}

// ---------------- start ----------------
const params = new URLSearchParams(location.search);
if (params.get('taal') && TALEN[params.get('taal')]) {
  history.replaceState(null, '', location.pathname + `#/oefen/${params.get('taal')}/${vandaag()}`);
}
window.addEventListener('hashchange', route);
route();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
// Terug in de app na een half uur of langer: herladen, zodat je de nieuwste versie en de juiste dag ziet.
// (Je voortgang en concepten staan in de opslag van het toestel en blijven bewaard.)
let verborgenSinds = 0;
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    verborgenSinds = Date.now();
    return;
  }
  if (verborgenSinds && Date.now() - verborgenSinds > 30 * 60 * 1000) return location.reload();
  if (location.hash === '' || location.hash === '#/') route();
});
