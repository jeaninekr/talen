# Talen oefenen

Een website om elke dag te oefenen met Italiaans, Frans, Spaans en Duits, plus elke dag één kanji. De site werkt op je iPhone als app op je beginscherm en stuurt pushmeldingen op vaste tijden.

| Dag | Tijd | Taal | Opdracht |
|---|---|---|---|
| ma–vr | 07:37 | 🇮🇹 Italiaans (A2 → B2, CILS/CELI, 21 juni 2027) | ma Tekst · di Werkwoorden · wo Vocabulaire · do Tekst · vr Werkwoorden |
| ma–vr | 12:41 | 🇫🇷 Frans (B1 → B2, DELF, 31 maart 2027) | ma Werkwoorden · di Tekst · wo Werkwoorden · do Vocabulaire · vr Tekst |
| ma–vr | 19:43 | 🇪🇸 Spaans (B2/C1 → C1, DELE, 31 maart 2027) | ma Vocabulaire · di Werkwoorden · wo Tekst · do Werkwoorden · vr Tekst |
| za | 10:47 | 🇩🇪 Duits (B1 → B2, Goethe, 31 maart 2027) | Werkwoorden (oneven week) / Vocabulaire (even week) |
| zo | 10:47 | 🇩🇪 Duits | Tekst |
| elke dag | – | 🇯🇵 Japans | één kanji (JLPT N5, daarna N4) |

## Wat de site doet

- **Vandaag**: je opdrachten van vandaag, de kanji van de dag en een weekoverzicht.
- **Werkwoorden**: drie werkwoorden in twee tijden, passend bij het grammaticapunt van de week. De site kijkt na (ook accenten), en je kunt daarna alleen je fouten opnieuw oefenen.
- **Vocabulaire**: 15 woorden per thema, van Nederlands naar de doeltaal, met lidwoord. De site kijkt na.
- **Tekst**: een dagboekopdracht. Je schrijft over je eigen dag of iets wat je hebt meegemaakt, en de vraag past bij de grammatica van de week (verleden tijd → vertel over je dag, futuro → je plannen, condizionale → stel je voor…). Past de vraag niet bij je dag, tik dan op *Andere vraag*. Met *Kopieer voor Claude* gaan de opdracht en je tekst naar Claude om te verbeteren. Claude sluit af met een `LOG:`-regel die je terugplakt in je logboek.
- **Kanji**: de kanji met betekenis, lezingen (met romaji), een voorbeeldwoord, een animatie van de streekvolgorde, per streek een uitleg in het Nederlands, en twee vinkjes: *geschreven* en *ken ik uit mijn hoofd*.
- **Voortgang**: per taal het aantal opdrachten, teksten, fouten per 100 woorden, laatste niveau, weken tot de deadline, en je logboek. Het logboek uit de spreadsheet staat er al in.
- **Meer**: meldingen aanzetten, back-up en tips.

Je voortgang wordt in de browser van je telefoon bewaard (geen account, geen server). Maak af en toe een back-up via *Meer*.

## Eenmalig instellen

### 1. Repository openbaar maken en GitHub Pages aanzetten
GitHub Pages is alleen gratis voor openbare repositories. In de repository staan alleen het lesplan en de code, niets persoonlijks behalve je oefenschema.

1. Ga naar **Settings → General**, helemaal onderaan bij *Danger Zone*: **Change visibility → Public**.
2. Ga naar **Settings → Pages**. Kies bij *Source* **Deploy from a branch**, branch **main**, map **/ (root)**, en klik op *Save*.
3. Na een minuut staat de site op **https://jeaninekr.github.io/talen/**.

### 2. Op je iPhone zetten
1. Open de site in **Safari**.
2. Tik op de deelknop (vierkantje met pijl omhoog) → **Zet op beginscherm**.
3. Open de app vanaf je beginscherm. Meldingen werken alleen zo, niet in Safari zelf (iOS 16.4 of nieuwer).

### 3. Meldingen aanzetten
1. Ga in de app naar **Meer** en tik op **Meldingen aanzetten op dit apparaat**. Geef toestemming.
2. Tik op **Kopieer code** en daarna op **Open GitHub**.
3. Vul als *Name* `PUSH_CONFIG` in, plak de code bij *Secret* en kies **Add secret**.
4. Test het: ga naar **Actions → Meldingen → Run workflow**. Binnen een minuut krijg je een melding.

De code bevat een sleutel die op je iPhone is gemaakt. Daarmee kan alleen de planner in deze repository meldingen naar jouw telefoon sturen. De sleutel staat als *secret* in GitHub en is niet zichtbaar in de code.

Meerdere apparaten? Zet op elk apparaat de meldingen aan en plak alle codes onder elkaar, één per regel, in hetzelfde secret.

## Goed om te weten

- **Tijden**: GitHub Actions start geplande taken soms een paar minuten later, bij drukte soms langer. Is een run meer dan 2,5 uur te laat, dan wordt de melding overgeslagen. De tijden houden rekening met zomer- en wintertijd.
- **60 dagen**: GitHub zet geplande taken uit als er 60 dagen niets aan de repository verandert. De workflow houdt zichzelf één keer per maand actief. Krijg je toch een e-mail dat de workflow is uitgezet, zet hem dan weer aan onder *Actions*.
- **Verlopen melding**: als je de app verwijdert of meldingen uitzet, vervalt het abonnement. Zet dan meldingen opnieuw aan en vervang het secret.

## Zelf aanpassen

Alles staat in `js/data`:

| Bestand | Inhoud |
|---|---|
| `lesplan.js` | Grammaticapunt per week (met uitleg en werkwoordstijden) |
| `dagboek.js` | Dagboekvragen voor de teksten, per soort (verleden, heden, toekomst, wens, mening, advies) |
| `woorden.js` | Woordenlijsten per thema (Nederlands, Italiaans, Spaans, Frans, Duits) |
| `werkwoorden-data.js` | Vervoegingen. Samengestelde tijden maakt de site zelf. |
| `kanji.js` | De kanji-reeks met betekenis, lezingen en voorbeeld |

Het rooster en de tijden staan in `js/plan.js`. Verander je een tijd, pas dan ook de cron-regels aan in `.github/workflows/meldingen.yml`.

Na een wijziging kun je controleren of alles nog klopt:

```bash
node test/controle.mjs
```

Lokaal bekijken: `python3 -m http.server 8000` en open http://localhost:8000.

## Bronnen

Streekvolgorde van de kanji: [KanjiVG](https://kanjivg.tagaini.net) door Ulrich Apel, licentie [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Zie `kanji/LEESMIJ.txt`.
