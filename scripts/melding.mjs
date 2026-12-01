// Stuurt de pushmelding voor het huidige tijdslot. Draait in GitHub Actions (zie .github/workflows/meldingen.yml).
//
// Omgevingsvariabelen:
//   PUSH_CONFIG  (secret) één of meer regels JSON, gemaakt op de pagina "Meer" van de site
//   SCHEDULE     de cron-regel die deze run startte (github.event.schedule)
//   TAAL         handmatige test: it, fr, es of de (leeg = automatisch)
//   SITE_URL     adres van de site (standaard https://<eigenaar>.github.io/<repo>/)
import webpush from 'web-push';
import { TALEN, takenVoor, melding } from '../js/plan.js';

const ZONE = 'Europe/Amsterdam';

// cron (UTC) → taal + UTC-verschil waarvoor die regel bedoeld is (1 = wintertijd, 2 = zomertijd)
const SLOTS = {
  '37 6 * * 1-5': ['it', 1],
  '37 5 * * 1-5': ['it', 2],
  '41 11 * * 1-5': ['fr', 1],
  '41 10 * * 1-5': ['fr', 2],
  '43 18 * * 1-5': ['es', 1],
  '43 17 * * 1-5': ['es', 2],
  '47 9 * * 0,6': ['de', 1],
  '47 8 * * 0,6': ['de', 2],
};

function info(tekst) {
  console.log(tekst);
}
function waarschuw(tekst) {
  console.log(`::warning::${tekst}`);
}

function amsterdam(nu = new Date()) {
  const delen = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZoneName: 'shortOffset' })
      .formatToParts(nu)
      .map((p) => [p.type, p.value])
  );
  const offset = Number((delen.timeZoneName.match(/GMT([+-]\d+)/) || [0, 0])[1]);
  return { datum: `${delen.year}-${delen.month}-${delen.day}`, minuten: Number(delen.hour) * 60 + Number(delen.minute), offset };
}

function leesConfigs(ruw) {
  const tekst = (ruw || '').trim();
  if (!tekst) return [];
  try {
    const j = JSON.parse(tekst);
    return Array.isArray(j) ? j : [j];
  } catch {
    return tekst
      .split('\n')
      .map((r) => r.trim())
      .filter(Boolean)
      .map((r) => JSON.parse(r));
  }
}

// Handmatige keuze: "it", "It", "Italiaans", "automatisch" … allemaal goed
function leesTaal(invoer) {
  const s = (invoer || '').trim().toLowerCase();
  if (!s || s.startsWith('auto')) return '';
  for (const [code, T] of Object.entries(TALEN)) {
    if (s === code || s.startsWith(code + ' ') || T.naam.toLowerCase().startsWith(s)) return code;
  }
  waarschuw(`Onbekende taal "${invoer}"; ik kies automatisch.`);
  return '';
}

const nu = amsterdam();
const schedule = (process.env.SCHEDULE || '').trim();
let taal = leesTaal(process.env.TAAL);

if (schedule) {
  const slot = SLOTS[schedule];
  if (!slot) {
    info(`Geen meldingsslot voor "${schedule}" (bijv. de maandelijkse onderhoudsrun).`);
    process.exit(0);
  }
  const [slotTaal, offset] = slot;
  if (offset !== nu.offset) {
    info(`Deze regel is voor UTC+${offset}; Amsterdam zit nu op UTC+${nu.offset}. Overslaan.`);
    process.exit(0);
  }
  const [h, m] = TALEN[slotTaal].tijd.split(':').map(Number);
  const teLaat = nu.minuten - (h * 60 + m);
  if (teLaat > 150) {
    waarschuw(`GitHub startte deze run ${teLaat} minuten te laat; melding overgeslagen.`);
    process.exit(0);
  }
  taal = slotTaal;
} else if (!taal) {
  // Handmatige test zonder taal: de eerstvolgende (of laatste) taak van vandaag
  const taken = takenVoor(nu.datum);
  const tijdMin = (t) => t.tijd.split(':').reduce((a, b) => a * 60 + Number(b), 0);
  taal = (taken.find((t) => tijdMin(t) >= nu.minuten) || taken[taken.length - 1]).taal;
}

const taak = takenVoor(nu.datum).find((t) => t.taal === taal);
const type = taak ? taak.type : 'Tekst';
const bericht = melding(taal, type, nu.datum);
info(`Melding voor ${nu.datum}: ${bericht.titel}\n${bericht.tekst}`);

const configs = leesConfigs(process.env.PUSH_CONFIG);
if (!configs.length) {
  waarschuw('Het secret PUSH_CONFIG is nog leeg. Zet meldingen aan op de pagina "Meer" van de site en plak de code in GitHub.');
  process.exit(0);
}

const [eigenaar, repo] = (process.env.GITHUB_REPOSITORY || 'gebruiker/talen').split('/');
const site = process.env.SITE_URL || `https://${eigenaar}.github.io/${repo}/`;

let gelukt = 0;
for (const c of configs) {
  try {
    await webpush.sendNotification(c.subscription, JSON.stringify(bericht), {
      vapidDetails: { subject: site, publicKey: c.publicKey, privateKey: c.privateKey },
      TTL: 3 * 60 * 60,
      urgency: 'high',
      topic: bericht.tag.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 32),
    });
    gelukt++;
    info(`Verstuurd naar ${c.apparaat || 'apparaat'}.`);
  } catch (e) {
    if (e.statusCode === 404 || e.statusCode === 410) {
      waarschuw(`Het abonnement van ${c.apparaat || 'een apparaat'} is verlopen. Zet meldingen opnieuw aan op de site en vervang het secret.`);
    } else {
      waarschuw(`Versturen mislukt (${e.statusCode || ''}): ${e.body || e.message}`);
    }
  }
}
if (!gelukt) process.exit(1);
