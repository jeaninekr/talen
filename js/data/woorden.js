// Woordenlijsten per thema. Kolommen: nederlands | italiaans | spaans | frans | duits
// Meerdere goede antwoorden scheiden met ";". Zelfstandige naamwoorden met lidwoord.
const RUW = {
  restaurant: ['Aan tafel en in het restaurant', `
de rekening|il conto|la cuenta|l'addition|die Rechnung
de menukaart|il menù;il menu|la carta;el menú|la carte;le menu|die Speisekarte
de ober|il cameriere|el camarero|le serveur|der Kellner
bestellen|ordinare|pedir|commander|bestellen
het voorgerecht|l'antipasto|el entrante|l'entrée|die Vorspeise
het hoofdgerecht|il secondo;il piatto principale|el segundo plato;el plato principal|le plat principal|das Hauptgericht
het nagerecht|il dolce;il dessert|el postre|le dessert|der Nachtisch;die Nachspeise
de lepel|il cucchiaio|la cuchara|la cuillère|der Löffel
de vork|la forchetta|el tenedor|la fourchette|die Gabel
het mes|il coltello|el cuchillo|le couteau|das Messer
het glas|il bicchiere|el vaso|le verre|das Glas
de fooi|la mancia|la propina|le pourboire|das Trinkgeld
reserveren|prenotare|reservar|réserver|reservieren
het bord|il piatto|el plato|l'assiette|der Teller
het kraanwater|l'acqua del rubinetto|el agua del grifo|l'eau du robinet|das Leitungswasser`],

  reizen: ['Reizen', `
het station|la stazione|la estación|la gare|der Bahnhof
het perron|il binario|el andén|le quai|der Bahnsteig;das Gleis
het kaartje|il biglietto|el billete|le billet|die Fahrkarte
de vertraging|il ritardo|el retraso|le retard|die Verspätung
overstappen|cambiare treno;cambiare|hacer transbordo;transbordar|changer de train;changer|umsteigen
de bagage|i bagagli;il bagaglio|el equipaje|les bagages|das Gepäck
de koffer|la valigia|la maleta|la valise|der Koffer
de vlucht|il volo|el vuelo|le vol|der Flug
het vliegveld|l'aeroporto|el aeropuerto|l'aéroport|der Flughafen
het paspoort|il passaporto|el pasaporte|le passeport|der Reisepass;der Pass
de hotelkamer|la camera|la habitación|la chambre|das Zimmer;das Hotelzimmer
het strand|la spiaggia|la playa|la plage|der Strand
de bezienswaardigheid|l'attrazione;il monumento|el lugar de interés;el monumento|le monument;le site touristique|die Sehenswürdigkeit
retour|andata e ritorno|ida y vuelta|aller-retour|hin und zurück
de reis|il viaggio|el viaje|le voyage|die Reise`],

  wonen: ['Huis en wonen', `
de huur|l'affitto|el alquiler|le loyer|die Miete
de huurder|l'inquilino|el inquilino|le locataire|der Mieter
de keuken|la cucina|la cocina|la cuisine|die Küche
de slaapkamer|la camera da letto|el dormitorio;la habitación|la chambre|das Schlafzimmer
de badkamer|il bagno|el baño|la salle de bains|das Badezimmer;das Bad
de verdieping|il piano|la planta;el piso|l'étage|der Stock;das Stockwerk
de trap|la scala|la escalera|l'escalier|die Treppe
de buurt|il quartiere|el barrio|le quartier|das Viertel;die Nachbarschaft
de buurman|il vicino|el vecino|le voisin|der Nachbar
verhuizen|traslocare|mudarse|déménager|umziehen
de tuin|il giardino|el jardín|le jardin|der Garten
het dak|il tetto|el tejado|le toit|das Dach
de muur|il muro;la parete|la pared|le mur|die Wand;die Mauer
de sleutel|la chiave|la llave|la clé;la clef|der Schlüssel
de vloer|il pavimento|el suelo|le sol|der Boden;der Fußboden`],

  gezondheid: ['Gezondheid en lichaam', `
de arts|il medico|el médico|le médecin|der Arzt;die Ärztin
de apotheek|la farmacia|la farmacia|la pharmacie|die Apotheke
het (dokters)recept|la ricetta|la receta|l'ordonnance|das Rezept
de koorts|la febbre|la fiebre|la fièvre|das Fieber
de hoofdpijn|il mal di testa|el dolor de cabeza|le mal de tête|die Kopfschmerzen
de verkoudheid|il raffreddore|el resfriado|le rhume|die Erkältung
de keel|la gola|la garganta|la gorge|der Hals
de rug|la schiena|la espalda|le dos|der Rücken
de knie|il ginocchio|la rodilla|le genou|das Knie
de schouder|la spalla|el hombro|l'épaule|die Schulter
hoesten|tossire|toser|tousser|husten
genezen|guarire|curarse|guérir|heilen;genesen
de afspraak|l'appuntamento|la cita|le rendez-vous|der Termin
de verzekering|l'assicurazione|el seguro|l'assurance|die Versicherung
het ziekenhuis|l'ospedale|el hospital|l'hôpital|das Krankenhaus`],

  werk: ['Werk en kantoor', `
de vergadering|la riunione|la reunión|la réunion|die Besprechung;die Sitzung
de collega|il collega;la collega|el compañero;la compañera|le collègue;la collègue|der Kollege;die Kollegin
de baas|il capo|el jefe;la jefa|le patron;la patronne;le chef|der Chef;die Chefin
het salaris|lo stipendio|el sueldo;el salario|le salaire|das Gehalt
de deadline|la scadenza|el plazo|la date limite;l'échéance|die Frist
de ambtenaar|il funzionario;la funzionaria|el funcionario;la funcionaria|le fonctionnaire;la fonctionnaire|der Beamte;die Beamtin
het ministerie|il ministero|el ministerio|le ministère|das Ministerium
het verslag|il rapporto;la relazione|el informe|le rapport|der Bericht
de taak|il compito|la tarea|la tâche|die Aufgabe
solliciteren|candidarsi|solicitar un empleo;postularse|postuler|sich bewerben
het contract|il contratto|el contrato|le contrat|der Vertrag
de vrije dag|il giorno di ferie;il giorno libero|el día libre|le jour de congé|der freie Tag;der Urlaubstag
thuiswerken|lavorare da casa|teletrabajar;trabajar desde casa|télétravailler|im Homeoffice arbeiten;von zu Hause arbeiten
de afdeling|il reparto;l'ufficio|el departamento|le service;le département|die Abteilung
het voorstel|la proposta|la propuesta|la proposition|der Vorschlag`],

  gevoelens: ['Gevoelens en karakter', `
blij|contento;felice|contento;feliz|content;heureux|froh;glücklich
verdrietig|triste|triste|triste|traurig
boos|arrabbiato|enfadado|fâché;en colère|wütend;böse
bang|spaventato|asustado|effrayé|ängstlich
moe|stanco|cansado|fatigué|müde
teleurgesteld|deluso|decepcionado|déçu|enttäuscht
trots|orgoglioso|orgulloso|fier|stolz
jaloers|geloso|celoso|jaloux|eifersüchtig
verlegen|timido|tímido|timide|schüchtern
geduldig|paziente|paciente|patient|geduldig
nieuwsgierig|curioso|curioso|curieux|neugierig
zich zorgen maken|preoccuparsi|preocuparse|s'inquiéter|sich Sorgen machen
zich vervelen|annoiarsi|aburrirse|s'ennuyer|sich langweilen
verrast|sorpreso|sorprendido|surpris|überrascht
eenzaam|solitario;solo|solitario;solo|solitaire;seul|einsam`],

  natuur: ['Natuur en weer', `
het weer|il tempo|el tiempo|le temps|das Wetter
de wolk|la nuvola|la nube|le nuage|die Wolke
de storm|la tempesta|la tormenta|la tempête|der Sturm
de bliksem|il fulmine|el rayo|l'éclair|der Blitz
de sneeuw|la neve|la nieve|la neige|der Schnee
het ijs|il ghiaccio|el hielo|la glace|das Eis
de mist|la nebbia|la niebla|le brouillard|der Nebel
de zon schijnt|c'è il sole|hace sol|il fait soleil;le soleil brille|die Sonne scheint
het bos|il bosco|el bosque|la forêt|der Wald
de heuvel|la collina|la colina|la colline|der Hügel
het meer|il lago|el lago|le lac|der See
de kust|la costa|la costa|la côte|die Küste
het eiland|l'isola|la isla|l'île|die Insel
de vogel|l'uccello|el pájaro;el ave|l'oiseau|der Vogel
het blad (van een boom)|la foglia|la hoja|la feuille|das Blatt`],

  koken: ['Koken', `
koken|cucinare|cocinar|cuisiner|kochen
bakken (in de pan)|friggere|freír|faire frire;frire|braten
snijden|tagliare|cortar|couper|schneiden
mengen|mescolare|mezclar|mélanger|mischen;vermischen
het recept (keuken)|la ricetta|la receta|la recette|das Rezept
de ui|la cipolla|la cebolla|l'oignon|die Zwiebel
de knoflook|l'aglio|el ajo|l'ail|der Knoblauch
de tomaat|il pomodoro|el tomate|la tomate|die Tomate
het zout|il sale|la sal|le sel|das Salz
de peper|il pepe|la pimienta|le poivre|der Pfeffer
de koekenpan|la padella|la sartén|la poêle|die Pfanne
de oven|il forno|el horno|le four|der Ofen
de boter|il burro|la mantequilla|le beurre|die Butter
het meel|la farina|la harina|la farine|das Mehl
de eieren|le uova|los huevos|les œufs;les oeufs|die Eier`],

  cultuur: ['Vrije tijd en cultuur', `
de tentoonstelling|la mostra|la exposición|l'exposition|die Ausstellung
het schilderij|il quadro;il dipinto|el cuadro|le tableau|das Gemälde;das Bild
de voorstelling|lo spettacolo|el espectáculo;la función|le spectacle|die Vorstellung
het concert|il concerto|el concierto|le concert|das Konzert
de zangeres|la cantante|la cantante|la chanteuse|die Sängerin
de roman|il romanzo|la novela|le roman|der Roman
de schrijver|lo scrittore|el escritor|l'écrivain|der Schriftsteller
het theater|il teatro|el teatro|le théâtre|das Theater
wandelen|passeggiare;camminare|pasear;caminar|se promener|spazieren gehen;wandern
fietsen|andare in bicicletta;andare in bici|montar en bicicleta;ir en bici|faire du vélo|Rad fahren;Fahrrad fahren
zwemmen|nuotare|nadar|nager|schwimmen
de hobby|l'hobby;il passatempo|el pasatiempo;la afición|le passe-temps;le loisir|das Hobby
het toegangskaartje|il biglietto|la entrada|le billet|die Eintrittskarte
het museum|il museo|el museo|le musée|das Museum
de film|il film|la película|le film|der Film`],

  familie: ['Familie en relaties', `
de echtgenoot|il marito|el marido|le mari|der Ehemann;der Mann
het vriendje (relatie)|il ragazzo;il fidanzato|el novio|le copain;le petit ami|der Freund
de schoonmoeder|la suocera|la suegra|la belle-mère|die Schwiegermutter
de kleinzoon|il nipote|el nieto|le petit-fils|der Enkel
de grootouders|i nonni|los abuelos|les grands-parents|die Großeltern
de broer|il fratello|el hermano|le frère|der Bruder
de zus|la sorella|la hermana|la sœur;la soeur|die Schwester
het huwelijk|il matrimonio|el matrimonio|le mariage|die Ehe
de bruiloft|le nozze;il matrimonio|la boda|le mariage;les noces|die Hochzeit
trouwen|sposarsi|casarse|se marier|heiraten
scheiden|divorziare|divorciarse|divorcer|sich scheiden lassen
de verjaardag|il compleanno|el cumpleaños|l'anniversaire|der Geburtstag
opvoeden|educare;crescere|criar;educar|élever|erziehen
ruzie maken|litigare|discutir;pelearse|se disputer|sich streiten
het vertrouwen|la fiducia|la confianza|la confiance|das Vertrauen`],

  financien: ['Overheidsfinanciën en belastingen', `
de belasting|l'imposta;la tassa|el impuesto|l'impôt|die Steuer
de begroting|il bilancio|el presupuesto|le budget|der Haushalt
het tekort|il deficit;il disavanzo|el déficit|le déficit|das Defizit
de staatsschuld|il debito pubblico|la deuda pública|la dette publique|die Staatsverschuldung;die Staatsschulden
het belastingtarief|l'aliquota|el tipo impositivo|le taux d'imposition|der Steuersatz
de belastingaangifte|la dichiarazione dei redditi|la declaración de la renta|la déclaration de revenus;la déclaration d'impôts|die Steuererklärung
het inkomen|il reddito|la renta;los ingresos|le revenu|das Einkommen
de belastingbetaler|il contribuente|el contribuyente|le contribuable|der Steuerzahler
de btw|l'IVA|el IVA|la TVA|die Mehrwertsteuer
de aftrekpost|la detrazione;la deduzione|la deducción|la déduction|der Abzug;der Steuerabzug
de uitgaven|le spese;la spesa|los gastos;el gasto|les dépenses|die Ausgaben
de inkomsten (van de staat)|le entrate|los ingresos|les recettes|die Einnahmen
de belastingontduiking|l'evasione fiscale|la evasión fiscal|la fraude fiscale;l'évasion fiscale|die Steuerhinterziehung
de toeslag|il sussidio;l'assegno|la ayuda;el subsidio|l'allocation|der Zuschuss;die Zulage
heffen (belasting)|riscuotere;imporre|gravar;recaudar|prélever|erheben`],

  geopolitiek: ['Geopolitiek en diplomatie', `
de verkiezingen|le elezioni|las elecciones|les élections|die Wahlen
de regering|il governo|el gobierno|le gouvernement|die Regierung
het verdrag|il trattato|el tratado|le traité|der Vertrag
de sanctie|la sanzione|la sanción|la sanction|die Sanktion
de handelsoorlog|la guerra commerciale|la guerra comercial|la guerre commerciale|der Handelskrieg
het invoerrecht|il dazio|el arancel|le droit de douane|der Zoll
de grondstof|la materia prima|la materia prima|la matière première|der Rohstoff
de afhankelijkheid|la dipendenza|la dependencia|la dépendance|die Abhängigkeit
de bondgenoot|l'alleato|el aliado|l'allié|der Verbündete
onderhandelen|negoziare|negociar|négocier|verhandeln
de dreiging|la minaccia|la amenaza|la menace|die Bedrohung
de soevereiniteit|la sovranità|la soberanía|la souveraineté|die Souveränität
de toeleveringsketen|la catena di approvvigionamento|la cadena de suministro|la chaîne d'approvisionnement|die Lieferkette
de grens|il confine|la frontera|la frontière|die Grenze
de vrede|la pace|la paz|la paix|der Frieden`],

  economie: ['Economie', `
de inflatie|l'inflazione|la inflación|l'inflation|die Inflation
de groei|la crescita|el crecimiento|la croissance|das Wachstum
de werkloosheid|la disoccupazione|el desempleo;el paro|le chômage|die Arbeitslosigkeit
de rente|il tasso d'interesse;l'interesse|el tipo de interés;el interés|le taux d'intérêt|der Zins;der Zinssatz
de lening|il prestito|el préstamo|le prêt|der Kredit;das Darlehen
de schuld|il debito|la deuda|la dette|die Schulden;die Schuld
de winst|il profitto;l'utile|el beneficio;la ganancia|le bénéfice|der Gewinn
het verlies|la perdita|la pérdida|la perte|der Verlust
de onderneming|l'impresa;l'azienda|la empresa|l'entreprise|das Unternehmen
de aandeelhouder|l'azionista|el accionista|l'actionnaire|der Aktionär
de markt|il mercato|el mercado|le marché|der Markt
de concurrentie|la concorrenza|la competencia|la concurrence|der Wettbewerb;die Konkurrenz
de vraag (economie)|la domanda|la demanda|la demande|die Nachfrage
het aanbod|l'offerta|la oferta|l'offre|das Angebot
de koopkracht|il potere d'acquisto|el poder adquisitivo|le pouvoir d'achat|die Kaufkraft`],

  klimaat: ['Klimaat en energie', `
de opwarming van de aarde|il riscaldamento globale|el calentamiento global|le réchauffement climatique|die Erderwärmung
de uitstoot|le emissioni|las emisiones|les émissions|die Emissionen;der Ausstoß
duurzaam|sostenibile|sostenible|durable|nachhaltig
de hernieuwbare energie|l'energia rinnovabile;le energie rinnovabili|la energía renovable;las energías renovables|l'énergie renouvelable;les énergies renouvelables|die erneuerbare Energie;die erneuerbaren Energien
de zonnepanelen|i pannelli solari|los paneles solares|les panneaux solaires|die Solarmodule;die Solarzellen
de windturbine|la turbina eolica;la pala eolica|el aerogenerador|l'éolienne|das Windrad
de droogte|la siccità|la sequía|la sécheresse|die Dürre
de overstroming|l'alluvione;l'inondazione|la inundación|l'inondation|die Überschwemmung
het afval|i rifiuti|los residuos;la basura|les déchets|der Abfall;der Müll
recyclen|riciclare|reciclar|recycler|recyceln;recyclen
de stroom (elektriciteit)|l'elettricità;la corrente|la electricidad|l'électricité|der Strom
het aardgas|il gas naturale|el gas natural|le gaz naturel|das Erdgas
verminderen|ridurre|reducir|réduire|verringern;reduzieren
de maatregel|la misura|la medida|la mesure|die Maßnahme
het milieu|l'ambiente|el medio ambiente|l'environnement|die Umwelt`],

  recht: ['Recht en justitie', `
de wet|la legge|la ley|la loi|das Gesetz
de rechter|il giudice|el juez;la jueza|le juge|der Richter;die Richterin
de advocaat|l'avvocato;l'avvocata|el abogado;la abogada|l'avocat;l'avocate|der Anwalt;die Anwältin
de rechtbank|il tribunale|el tribunal|le tribunal|das Gericht
het vonnis|la sentenza|la sentencia|le jugement|das Urteil
de verdachte|l'indagato;il sospettato|el sospechoso|le suspect|der Verdächtige
het bewijs|la prova|la prueba|la preuve|der Beweis
de boete|la multa|la multa|l'amende|die Geldstrafe;das Bußgeld
het hoger beroep|l'appello;il ricorso|el recurso;la apelación|l'appel|die Berufung
naleven|rispettare|cumplir|respecter|einhalten
de regelgeving|la normativa|la normativa|la réglementation|die Vorschriften;die Regelung
het wetsvoorstel|il disegno di legge|el proyecto de ley|le projet de loi|der Gesetzentwurf
de grondwet|la costituzione|la constitución|la constitution|das Grundgesetz;die Verfassung
het recht (aanspraak)|il diritto|el derecho|le droit|das Recht
het misdrijf|il reato;il crimine|el delito|le délit;le crime|das Verbrechen;die Straftat`],

  media: ['Media en nieuws', `
de krant|il giornale|el periódico|le journal|die Zeitung
het artikel|l'articolo|el artículo|l'article|der Artikel
de krantenkop|il titolo|el titular|le titre|die Schlagzeile
het nieuws|le notizie|las noticias|les informations;les nouvelles|die Nachrichten
de journalist|il giornalista;la giornalista|el periodista;la periodista|le journaliste;la journaliste|der Journalist;die Journalistin
het interview|l'intervista|la entrevista|l'entretien;l'interview|das Interview
de bron|la fonte|la fuente|la source|die Quelle
het nepnieuws|le notizie false;le fake news|las noticias falsas;los bulos|les fausses informations;les fausses nouvelles|die Falschmeldungen;die Fake News
de mening|l'opinione|la opinión|l'opinion;l'avis|die Meinung
de lezer|il lettore|el lector|le lecteur|der Leser
publiceren|pubblicare|publicar|publier|veröffentlichen
de sociale media|i social;i social media|las redes sociales|les réseaux sociaux|die sozialen Medien
de omroep|l'emittente|la cadena|la chaîne|der Sender
de censuur|la censura|la censura|la censure|die Zensur
het debat|il dibattito|el debate|le débat|die Debatte`],
};

const KOLOM = { it: 1, es: 2, fr: 3, de: 4 };

export const THEMAS = Object.fromEntries(
  Object.entries(RUW).map(([id, [titel, tekst]]) => [
    id,
    {
      id,
      titel,
      woorden: tekst.trim().split('\n').map((r) => r.split('|').map((c) => c.trim())),
    },
  ])
);

// Volgorde per taal (van makkelijk naar moeilijk, passend bij het niveau)
export const THEMA_VOLGORDE = {
  it: ['reizen', 'wonen', 'koken', 'gezondheid', 'gevoelens', 'natuur', 'cultuur', 'familie', 'restaurant', 'werk', 'media', 'economie', 'klimaat', 'financien', 'geopolitiek', 'recht'],
  fr: ['economie', 'geopolitiek', 'klimaat', 'recht', 'media', 'werk', 'gezondheid', 'cultuur', 'gevoelens', 'wonen', 'reizen', 'natuur', 'familie', 'koken', 'restaurant', 'financien'],
  es: ['recht', 'klimaat', 'economie', 'media', 'financien', 'werk', 'gevoelens', 'gezondheid', 'cultuur', 'natuur', 'wonen', 'reizen', 'koken', 'familie', 'restaurant', 'geopolitiek'],
  de: ['werk', 'reizen', 'gevoelens', 'wonen', 'gezondheid', 'economie', 'financien', 'klimaat', 'media', 'geopolitiek', 'recht', 'cultuur', 'natuur', 'familie', 'koken', 'restaurant'],
};

// [{nl, antwoorden:[...]}] voor een taal en thema
export function woordenlijst(taal, themaId) {
  const t = THEMAS[themaId];
  return t.woorden.map((r) => ({ nl: r[0], antwoorden: r[KOLOM[taal]].split(';').map((s) => s.trim()) }));
}
