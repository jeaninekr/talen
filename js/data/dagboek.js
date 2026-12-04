// Dagboekvragen voor de schrijfopdrachten. De soort vraag past bij de grammatica van de week
// (verleden tijd → over je dag vertellen, futuro → over je plannen, enz.).
// {dag} en {straks} hangen af van het moment waarop je die taal oefent (zie MOMENTEN).

export const MOMENTEN = {
  ochtend: { dag: 'gisteren', straks: 'vandaag' },
  middag: { dag: 'vanochtend', straks: 'vanmiddag en vanavond' },
  avond: { dag: 'vandaag', straks: 'morgen' },
  weekend: { dag: 'deze week', straks: 'volgende week' },
};

// Welke soort vraag hoort bij welke werkwoordstijd (de eerste tijd van de les telt)
const VERLEDEN = ['passato_prossimo', 'imperfetto', 'trapassato_prossimo', 'passato_remoto', 'passe_compose', 'imparfait', 'plus_que_parfait', 'passe_simple', 'indefinido', 'imperfecto', 'perfecto', 'pluscuamperfecto', 'perfekt', 'praeteritum', 'plusquamperfekt'];
const TOEKOMST = ['futuro', 'futuro_anteriore', 'futur', 'futur_anterieur', 'futuro_perfecto'];
const WENS = ['condizionale', 'condizionale_passato', 'congiuntivo_imperfetto', 'congiuntivo_trapassato', 'conditionnel', 'conditionnel_passe', 'condicional', 'condicional_perfecto', 'subjuntivo_imperfecto', 'subjuntivo_pluscuamperfecto', 'konjunktiv2', 'konjunktiv2_vergangenheit'];
const MENING = ['congiuntivo', 'congiuntivo_passato', 'subjonctif', 'subjonctif_passe', 'subjuntivo', 'subjuntivo_perfecto'];
const ADVIES = ['imperativo', 'imperativo_negativo', 'imperatif'];

export function soortVoorTijd(tijd) {
  if (VERLEDEN.includes(tijd)) return 'verleden';
  if (TOEKOMST.includes(tijd)) return 'toekomst';
  if (WENS.includes(tijd)) return 'wens';
  if (MENING.includes(tijd)) return 'mening';
  if (ADVIES.includes(tijd)) return 'advies';
  return 'heden';
}

export const SOORTEN = {
  verleden: { naam: 'Over je dag', hoe: 'Vertel het als een verhaal in de verleden tijd.' },
  heden: { naam: 'Je leven nu', hoe: 'Schrijf in de tegenwoordige tijd, alsof je het nu vertelt.' },
  toekomst: { naam: 'Je plannen', hoe: 'Schrijf over wat er komt, in de toekomende tijd.' },
  wens: { naam: 'Stel je voor', hoe: 'Fantaseer erop los met "als" en "zou": de voorwaardelijke wijs.' },
  mening: { naam: 'Wat vind jij?', hoe: 'Zeg wat je vindt, wenst of voelt, en waarom.' },
  advies: { naam: 'Goede raad', hoe: 'Spreek de lezer direct aan met de gebiedende wijs.' },
};

export const VRAGEN = {
  verleden: [
    'Vertel over {dag}: wat heb je gedaan, wie heb je gezien en hoe voelde je je?',
    'Wat was het fijnste moment van {dag}? Waar was je en wat gebeurde er precies?',
    'Wat heb je {dag} gegeten en gedronken? Waar, met wie, en hoe was het?',
    'Ging er {dag} iets anders dan gepland? Wat gebeurde er en hoe heb je het opgelost?',
    'Een gesprek dat je {dag} had: met wie, waarover, en wat zei de ander?',
    'Iets wat je {dag} hebt gelezen, gezien of gehoord (nieuws, een serie, een podcast) en wat je ervan vond.',
    'Wat heb je {dag} gedaan om te ontspannen of gewoon voor je plezier?',
    'Waar ben je {dag} allemaal geweest? Wat zag en hoorde je onderweg?',
    'Iets wat je {dag} hebt geleerd of ontdekt, groot of klein.',
    'Een herinnering die {dag} ineens bij je bovenkwam. Waar deed iets je aan denken?',
    'Je laatste vakantie: waar was je, hoe was het weer en hoe zag een gewone vakantiedag eruit?',
    'Iets grappigs, geks of onverwachts dat je onlangs hebt meegemaakt.',
    'Een moment van de afgelopen tijd waarop je trots op jezelf was.',
    'Hoe was het toen je klein was? Je huis, je school en wat je na schooltijd deed.',
    'De eerste keer dat je iets spannends deed: een reis alleen, een nieuwe baan, een optreden. Hoe ging het?',
    'Een feest, verjaardag of etentje van de laatste tijd. Wie waren er en wat gebeurde er?',
    'Een weerzien met iemand die je lang niet had gezien. Waar zagen jullie elkaar en waar hadden jullie het over?',
    'Een keer dat je verdwaald was, iets kwijt was of veel te laat kwam.',
    'Een cadeau dat je ooit kreeg of gaf en dat je is bijgebleven.',
    'Een boek, film of serie die indruk op je heeft gemaakt. Wanneer was dat, en wat raakte je?',
  ],
  heden: [
    'Waar ben je nu? Beschrijf wat je om je heen ziet, hoort en ruikt.',
    'Hoe voel je je op dit moment, en waarom?',
    'Beschrijf een gewone werkdag, van opstaan tot slapengaan.',
    'Hoe ziet je ochtendroutine eruit? Wat doe je altijd, en wat sla je weleens over?',
    'Waar ben je deze week vooral mee bezig?',
    'De plek in huis waar je het liefst bent: hoe ziet die eruit en wat doe je daar?',
    'Wat doe je meestal in het weekend? Heb je vaste gewoontes?',
    'Een paar mensen die je vaak ziet: wie zijn het, en hoe zijn ze?',
    'Je buurt: wat is er allemaal, wat vind je er fijn en wat mis je?',
    'Wat eet je op een gewone dag, van ontbijt tot avondeten?',
    'Kleine dingen waar je blij van wordt in je dagelijks leven.',
    'Wat ergert je de laatste tijd, groot of klein?',
    'Je favoriete plek in je stad: waar is het, en wat doe je daar?',
    'Waar denk je de laatste tijd vaak aan?',
    'Wat lees, kijk of luister je op dit moment, en waarom vind je het goed?',
    'Hoe is het weer vandaag, en wat doet het met je humeur?',
    'Je werk: wat doe je precies, en wat vind je er leuk of lastig aan?',
    'Hoe gaat het met je talen? Wat gaat goed en wat vind je nog moeilijk?',
  ],
  toekomst: [
    'Wat ga je {straks} doen? Beschrijf je plannen zo precies mogelijk.',
    'Waar kijk je naar uit in de komende weken, en waarom?',
    'Wat ga je {straks} eten? Kook je zelf, en wat heb je daarvoor nodig?',
    'Je volgende reis of vakantie: waar ga je heen, met wie, en wat ga je doen?',
    'Hoe ziet je leven er over vijf jaar uit, denk je?',
    'Wat ga je doen als je je taaldoel hebt gehaald?',
    'Een doel voor deze maand: wat is het, en hoe ga je het aanpakken?',
    'Een afspraak of gebeurtenis die eraan komt. Hoe denk je dat het gaat?',
    'Wie zie je binnenkort, en wat gaan jullie samen doen?',
    'Wat ga je {straks} anders doen dan normaal?',
    'Wat wil je in de komende jaren nog leren of proberen?',
    'Een voornemen voor de komende tijd, en hoe je ervoor zorgt dat het lukt.',
    'Wat ga je dit jaar nog doen dat je nog nooit hebt gedaan?',
    'Het volgende seizoen komt eraan. Wat ga je doen, en waar verheug je je op?',
  ],
  wens: [
    'Wat zou je doen als je morgen onverwacht een dag vrij had?',
    'Als je een jaar ergens anders mocht wonen: waar zou dat zijn, en hoe zou je dag eruitzien?',
    'Als je {dag} opnieuw mocht doen, wat zou je dan anders doen?',
    'Je wint een flink bedrag: wat zou je ermee doen, en wat juist niet?',
    'Welke raad zou je je jongere zelf geven?',
    'Je droomweekend: waar zou je zijn, met wie, en wat zou je doen?',
    'Als je één dag het leven van iemand anders mocht leiden, wie zou het zijn en waarom?',
    'Wat zou je aan je werk of je week veranderen als het kon?',
    'Een keuze uit je verleden: wat zou er gebeurd zijn als je anders had gekozen?',
    'Wat zou je doen als je elke week een dag extra had?',
    'Wat had je {dag} nog graag gedaan als je meer tijd had gehad?',
    'Hoe zou je ideale huis eruitzien, en waar zou het staan?',
    'Als je één taal meteen vloeiend kon spreken, welke zou het zijn en wat zou je ermee doen?',
    'Iemand die je kent twijfelt of hij of zij een nieuwe taal moet gaan leren. Wat zou je aanraden?',
  ],
  mening: [
    'Wat hoop je voor de mensen om je heen? Schrijf een paar wensen op.',
    'Iets in je buurt of stad dat beter kan: wat zou er moeten veranderen, en waarom?',
    'Wat vind je belangrijk in een vriendschap?',
    'Een nieuwsbericht van de afgelopen dagen: wat vind je ervan?',
    'Waar ben je blij, bang of verbaasd over op dit moment? Waarom?',
    'Wat is er nodig voordat je echt tevreden bent over je taalniveau?',
    'Is je woonplaats een fijne plek om te wonen? Geef voor- en nadelen.',
    'Iemand komt in jouw land wonen. Wat is belangrijk dat die persoon weet?',
    'Iets waarover je twijfelt op dit moment. Wat zijn de argumenten voor en tegen?',
    'Wat moet een bezoeker van jouw stad beslist zien of doen, en wat kan beter overgeslagen worden?',
    'Een gewoonte van anderen die je stoort of juist bewondert.',
    'Wat maakt een dag voor jou geslaagd?',
    'Wat zou je willen dat de mensen om je heen vaker deden?',
    'Werken we te veel of te weinig? Wat vind je, als je naar je eigen week kijkt?',
    'Iets waar je {dag} over hebt nagedacht. Wat vind je ervan?',
  ],
  advies: [
    'Leg iemand stap voor stap uit hoe je je lievelingsgerecht maakt.',
    'Iemand komt bij je logeren. Leg uit hoe die persoon vanaf het station bij je huis komt, en wat onderweg leuk is.',
    'Tips voor iemand die net begint met jouw werk of hobby: wat moet je doen, en wat vooral niet?',
    'Schrijf een briefje aan jezelf voor de komende dagen: wat moet je wel en niet doen?',
    'Je beste tips voor een goede nachtrust.',
    'Een briefje voor iemand die op je huis, planten of huisdier past.',
    'Hoe overleef je een maandagochtend? Geef je beste tips.',
    'Tips voor iemand die een dag in jouw stad is: ga hierheen, eet dit, sla dat over.',
    'Advies aan iemand die een taal wil leren naast een drukke baan.',
    'Je beste tips om een drukke periode zonder stress door te komen.',
  ],
};
