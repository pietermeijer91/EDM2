/**
 * Teksten voor de pagina Vision in AI-Native EDSN.
 * Gebaseerd op het AI-Native SAFe-artikel "Product Vision and Roadmap" (Scaled Agile), vertaald naar de situatie van EDSN.
 */

export const VISION_WHY = [
  'De productvisie is de meest duurzame belofte van een ART. Ze schetst de toekomst die de ART wil maken. Samen met de ART-uitkomsten bepaalt ze de missie van de ART. Ontwikkelt en ondersteunt een ART meerdere producten? Dan heeft elk product een eigen visie, en vormen die samen de missie.',
  'De visie geeft een overtuigend doel en een gedeeld referentiepunt. Daarmee kunnen teams én agents zelf goede beslissingen nemen. Ze moet expliciet zijn, voor iedereen vindbaar en direct gekoppeld aan de ART-uitkomsten. Zo is helder hoe de ambitie op lange termijn samenhangt met wat we nu beloven. Teams en AI kunnen lokaal waarnemen en bijsturen, en blijven toch in lijn met de koers van de organisatie.',
];

/** Vier eigenschappen van een effectieve visie. */
export const VISION_TRAITS = [
  ['Waarde- en klantgericht', 'Benoemt welke klantproblemen we oplossen en welke waarde we leveren. Zo wordt de visie een gedeeld kompas dat alle stakeholders richting en motivatie geeft.'],
  ['Helder en aanpasbaar', 'Kort, makkelijk over te brengen en snel bij te werken. Zo kunnen we bijsturen als nieuwe AI-mogelijkheden, data-inzichten of marktveranderingen daarom vragen.'],
  ['Realistisch en ambitieus', 'Staat met beide benen op de grond en daagt teams tegelijk uit om op vernieuwende manieren vooruit te komen.'],
  ['Toegankelijk', 'Mensen én agents kunnen haar raadplegen en gebruiken.'],
];

export const VISION_FORMATS = ['Ansichtkaart uit de toekomst', 'Video', 'Persbericht', 'Infographic'];
export const VISION_FORMATS_TEXT = 'Kies een vorm die past bij de situatie en het publiek; niet iedereen neemt een boodschap op dezelfde manier op. Laat de toekomstige oplossing zien door de ogen van de klant.';

/** Een geloofwaardige visie: vier toetsen en drie ankers. */
export const VISION_TESTS = [
  ['Wenselijk', 'Klanten en gebruikers willen dit product echt.'],
  ['Levensvatbaar', 'We kunnen het bouwen en aanbieden voor een waarde die hoger is dan de kosten.'],
  ['Haalbaar', 'We kunnen het leveren door zelf te bouwen, te kopen, over te nemen of samen te werken.'],
  ['Duurzaam', 'We kunnen het over de hele levenscyclus beheren op een economisch, sociaal en ecologisch duurzame manier.'],
];

export const VISION_ANCHORS = [
  {
    key: 'data', title: 'Gevoed door data',
    items: [
      ['Gebruikersfeedback', 'Feedback van echte gebruikers maakt van aannames feiten: waar lopen ze vast, wat willen ze, wat doen ze? Zo volgt de koers de echte behoefte in plaats van interne voorkeuren. AI vergroot dat enorm: in plaats van verdrinken in tickets, reviews en enquêtes laten we AI sentiment analyseren, klachten clusteren tot samenhangende wensen en verschuivingen in gedrag signaleren.'],
      ['Markt- en klantinzicht', 'Een visie ontstaat niet in een vacuüm. Kennis van concurrentie, economische verschuivingen en veranderend gedrag helpt om toekomstige vraag te zien voordat die voor iedereen zichtbaar is. AI verwerkt stromen ongestructureerde informatie die mensen nooit handmatig doorkomen, zoals wijzigingen in regelgeving en signalen uit de markt. Zo gaan we van reactief plannen naar proactief positioneren.'],
    ],
  },
  {
    key: 'strategy', title: 'Afgestemd op strategie',
    items: [
      ['Portfolio-uitkomsten', 'Een productvisie staat niet op zichzelf. Ze draagt bij aan de strategische doelen van de organisatie, zodat elke feature en elke stap bijdraagt aan gezamenlijke doelen en we versnippering en verspilling voorkomen.'],
      ['Financiële kaders', 'Budgetgrenzen, rendementsdrempels en cost of delay houden de ambitie economisch gezond. Ze dwingen tot scherp prioriteren: van wat leuk is naar wat duurzaam waarde oplevert.'],
    ],
  },
  {
    key: 'tech', title: 'Verankerd in technologie en architectuur',
    items: [
      ['Technisch haalbaar', 'Een visie heeft alleen waarde als ze past bij onze technische en architecturale basis en ambities. Daarom praat architectuur mee bij het opstellen van de visie.'],
      ['De beperkende factor', 'Sommige producten draaien op bestaande systemen en infrastructuur, andere vragen nieuwe investeringen. Uiteindelijk bepalen technologie, architectuur en ons vermogen om daarin te investeren en op te schalen welke producten we kunnen bouwen. Door dat vanaf het begin mee te nemen, zijn de verwachtingen helder.'],
    ],
  },
];

/** Wat de visie aanstuurt. */
export const VISION_DRIVES = [
  ['artoutcomes', 'ART-uitkomsten', 'Zet de visie om in heldere, meetbare doelen waar teams en agents naartoe werken.'],
  ['intent', 'Intentie', 'Geeft het waarom achter het gedrag van systemen, zodat technologiekeuzes aansluiten op bedrijfswaarde.'],
  ['roadmap', 'Roadmap', 'Bepaalt de koers: elke uitkomst en mijlpaal is een bewuste stap richting het doel van het product.'],
];

/** De visie communiceren. */
export const VISION_COMMS = {
  human: 'Deel klantsuccesverhalen: dan zien teams hoe hun werk echte waarde oplevert en wordt strategie concreet. Zet ook teams en mensen in het zonnetje; dat versterkt de waarden die de visie dragen. Zo blijft de visie een menselijk kompas dat ambitie en dagelijks werk verbindt.',
  ai: 'Daarnaast hoort de visie in de AI-tools en workflows van de ART, zodat ze agents en teams allebei stuurt. Dan is ze geen statisch document meer, maar een operationeel anker.',
  loop: ['Visie in tools en workflows', 'Demo’s, syncs en sense & respond', 'Prestaties en uitkomsten', 'Verhaal bijstellen'],
  loopText: 'Wat we leren uit die tools en workflows stroomt terug in het verhaal. Prestatiedata en gebruikersuitkomsten laten zien hoe de visie werkelijkheid wordt, bevestigen de strategie en laten zien waar we moeten bijsturen.',
};

export const VISION_ROADMAP = 'Een sterke visie alleen garandeert geen succes. Er is ook een plan nodig om die toekomst te bereiken. De visie beschrijft de eindbestemming; de roadmap laat zien hoe we er nu denken te komen. In AI-Native EDSN is dat een uitkomstgerichte roadmap die werkt als rolling forecast: koppig over de visie, flexibel over de details.';

export const VISION_SOURCES = ['Scaled Agile, AI-Native SAFe: "Product Vision and Roadmap"'];
