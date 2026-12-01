// Logboek uit "Talen leren – schema en doelen.xlsx" (tot en met 30 november 2026).
// Wordt één keer ingeladen als het logboek op een apparaat nog leeg is.
const RUW = `
2026-11-24|fr|Tekst|Passé composé vs imparfait|Reis naar Tokyo|75|28|A2+|Accord met être (allée/seule) vergeten
2026-11-24|fr|Tekst|Passé composé vs imparfait|Tokyo herschreven + vervolg|136|20|A2+|Accord bij avoir (j'ai décidée)
2026-11-24|es|Werkwoorden|Indefinido + imperfecto de subjuntivo; correlación de tiempos|Irregulares: satisfacer, prever, conducir, caber, erguir|73|16||Subjuntivo tras exigir/recomendar/no creer + tildes -ésemos
2026-11-24|es|Werkwoorden|Imperativo afirm./neg. con pronombres; subjuntivo tras exigir/no creer/recomendar|Imperativo: reírse, irse, ponérselo|35|26||Imperativo negativo sin subjuntivo (no te ríete)
2026-11-24|es|Herhaling|Imperativo afirm./neg. con pronombres; subjuntivo tras exigir/no creer/recomendar|Herhaling: reírse, irse, ponérselo|35|5||Subjuntivo na cuando/hasta que (oyes, terminan)
2026-11-25|it|Vocabulaire||Al ristorante e a tavola|15|13||Spaanse woorden (cuenta, pedire)
2026-11-25|it|Herhaling||Herhaling: al ristorante|15|11||Spelling + enkelvoud/meervoud (il dolci)
2026-11-25|it|Herhaling||Herhaling 2: al ristorante|15|3||Primo/secondo verward + cucchiaio
2026-11-25|fr|Werkwoorden|Futur simple + conditionnel présent|acheter, venir, se lever|36|24||Radical futur/cond. vergeten (achèter-, lèver-)
2026-11-25|fr|Herhaling|Futur simple + conditionnel présent|Herhaling: acheter, se lever|24|2||Élision vergeten (je achèterai → j'achèterai)
2026-11-25|es|Tekst|Concesivas + temporales con subjuntivo|Carta al director: dependencia de China (materias primas)|146|30|B1+/B2|Subjuntivo en temporales (hasta que no tenemos) + calcos NL (hemos que, concurrir)
2026-11-26|it|Tekst|Imperfetto|Quando ero piccola (infanzia)|115|20|A2|Voorzetsels (in Castricum → a, alla nonna → da) + hispanismen (mía, siempre)
2026-11-26|fr|Vocabulaire||Les finances publiques|15|15||Alle woorden onbekend
2026-11-26|fr|Herhaling||Herhaling: finances publiques|15|5||Taux/déclaration verwisseld + revenue→revenu
2026-11-27|it|Werkwoorden|Imperfetto + passato prossimo|essere, fare, svegliarsi|36|3||è zonder accent (e stato)
2026-11-27|fr|Tekst|Hypothèse avec si (3 types)|Si j'étais maire d'Amsterdam|162|14|B1|Si + présent → conditionnel i.p.v. futur (seraient → seront)
2026-11-30|it|Tekst|Preposizioni articolate (+ a/in/da)|Ultimo viaggio: Roma e Gaeta|196|60|A2|Voorzetsels (in Gaeta → a, alla casa → a casa, sulla spiaggia → in spiaggia) + accenten
2026-11-30|fr|Werkwoorden|Subjonctif présent + futur simple|appeler, aller, s'inquiéter|36|4||Accenten (inquiétions/inquiétiez) + élision/pronom réfléchi
`;

export const STARTLOG = RUW.trim().split('\n').map((r, i) => {
  const [datum, taal, type, grammatica, onderwerp, woorden, fouten, niveau, grootsteFout] = r.split('|');
  return { id: `start-${i}`, datum, taal, type, grammatica, onderwerp, woorden: Number(woorden), fouten: Number(fouten), niveau, grootsteFout, gepland: type === 'Herhaling' ? null : `${datum}|${taal}` };
});
