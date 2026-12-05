/**
 * Teksten voor de pagina Roadmap in AI-Native EDSN.
 * Gebaseerd op het AI-Native SAFe-artikel "Product Vision and Roadmap" (Scaled Agile), vertaald naar de situatie van EDSN.
 */

export const RM_WHY = [
  'Een sterke visie geeft richting, maar garandeert geen succes. Er is ook een plan nodig om die toekomst te bereiken. Waar de visie de ambitie beschrijft, maakt de roadmap er werk van dat we kunnen ontwikkelen en leveren.',
  'De roadmap is een levend communicatiemiddel. Ze laat voortgang zien en houdt tegelijk de visie in beeld. Teams die weten wat eraan komt, nemen betere beslissingen. Klanten en partners weten wat ze kunnen verwachten, en wie communiceert kan op tijd plannen.',
];

/** Vijf redenen voor een roadmap. */
export const RM_PURPOSES = [
  ['Naar de markt', 'Klanten, leveranciers en partners moeten weten wanneer wat komt. Ze hebben tijd nodig om veranderingen te plannen, te testen en in hun eigen omgeving in te voeren.'],
  ['Grote initiatieven sturen', 'Sommige initiatieven lopen jaren. De roadmap geeft dan het lange-termijnbeeld dat initiatieven, onderzoek en capaciteitsverdeling stuurt.'],
  ['Strategische punten verduidelijken', 'De roadmap maakt strategische mijlpalen zichtbaar. Nieuwe richtlijnen van overheid en toezichthouders kunnen er direct in worden meegenomen.'],
  ['Stakeholders afstemmen', 'Finance, communicatie en andere interne partijen hebben tijd nodig voor prognoses, campagnes en afstemming met klanten en partners. De roadmap zorgt voor transparantie en samenwerking.'],
  ['Onzekerheid verkleinen', 'AI-Native productontwikkeling is per definitie onzeker. Een statische roadmap wekt een schijn van zekerheid en leidt tot gebroken beloftes. Een rolling forecast stuurt op actuele data en blijft toch helder.'],
];

export const RM_WHAT = [
  'Een uitkomstgerichte roadmap is een strategisch communicatiemiddel. De focus verschuift van een vaste volgorde van features naar de bedoeling: welke problemen lossen we op en welke uitkomsten bereiken we?',
  'Teams sturen zo op intentie en uitkomsten en kunnen bijsturen op wat ze leren, in plaats van vast te zitten aan een verouderd plan. Uitkomsten en leermijlpalen gaan voor outputs. Dat geeft helderheid en houdt ruimte voor flexibiliteit. Dezelfde roadmap is aan te passen voor de eigen teams of voor een extern publiek.',
];

/** Vier soorten mijlpalen. `shape` bepaalt het symbool in de plaat. */
export const RM_MILESTONES = [
  { key: 'fixed', title: 'Vaste datum', shape: 'square', color: '#C2554B', text: 'Gebeurtenissen en contractuele verplichtingen die op of vóór een bepaalde datum vallen. De timing ligt buiten de ART en zet vaak verwachtingen bij markt en klanten.' },
  { key: 'learning', title: 'Leren', shape: 'circle', color: '#1F9E95', text: 'Het moment waarop de ART een technische of zakelijke kans of hypothese toetst. Ze markeren voortgang richting uitkomsten en helpen bewust te kiezen, ook over de vraag of het werk nog de moeite waard is.' },
  { key: 'sync', title: 'Synchronisatie', shape: 'triangle', color: '#2F7FC1', text: 'Het moment waarop het werk van twee of meer teams samenkomt, zoals een afhankelijkheid of integratiepunt. Wordt deze gemist, dan loopt het afhankelijke werk vaak vast.' },
  { key: 'release', title: 'Release', shape: 'diamond', color: '#6E44B8', text: 'Een gepland moment waarop klanten waarde krijgen. De meeste releases gaan on demand en kunnen schuiven, maar een release kan ook samenvallen met een vaste datum als het marktritme die bepaalt.' },
];

/** De voorbeeldroadmap (abstract): drie ART-uitkomsten en een rij voor overige afspraken, over drie PI's (elk 5 iteraties). */
export const RM_LANES = [
  {
    title: 'ART-uitkomst 1', krs: [['KR 1.1', 0, 5], ['KR 1.2', 5, 10]],
    marks: [['learning', 3, 'Hypothese getoetst'], ['release', 7, 'Release'], ['learning', 12, 'Doorgaan of stoppen?']],
  },
  {
    title: 'ART-uitkomst 2', krs: [['KR 2.1', 2, 9], ['KR 2.2', 9, 15]],
    marks: [['sync', 5, 'Integratie teams'], ['release', 10, 'Release'], ['release', 14, 'Release']],
  },
  {
    title: 'ART-uitkomst 3', krs: [['KR 3.1', 6, 15]],
    marks: [['learning', 8, 'Prototype getest'], ['sync', 11, 'Koppeling ketenpartij']],
  },
  {
    title: 'Overige afspraken', krs: [],
    marks: [['fixed', 4, 'Wettelijke deadline'], ['fixed', 9.5, 'Marktevent + release']],
  },
];

export const RM_VIEWS = 'Dit voorbeeld zet voortgang af tegen ART-uitkomsten over drie PI’s. Dezelfde aanpak werkt voor een strategische roadmap op portfolio-uitkomsten of een tactische roadmap op teamuitkomsten. Als we de data onder onze productontwikkeling goed beheren, zijn dat gewoon verschillende weergaven van dezelfde dataset.';

export const RM_PARTS = [
  ['Mijlpalen', 'Vaste punten waarop verwachtingen samenkomen, hoe dynamisch de omgeving ook is.'],
  ['Releases', 'Helpen teams om de weg naar de markt te organiseren en uit te voeren.'],
  ['Uitkomsten', 'Laten zien welk effect de releases moeten hebben, met de key results van de tussendoelen.'],
];

export const RM_EXAMPLE = 'Voorbeeld: een groot branche-event is een harde mijlpaal, gekoppeld aan een release, ook al ligt de precieze scope nog niet helemaal vast. In de weken erna zien we de uitkomsten: meer interesse van klanten, meer betrokkenheid uit de sector en positieve reacties.';

export const RM_FIXED = 'Een uitkomstgerichte roadmap laat outputs zoals features helemaal weg. Toch staat niet alles vrij: externe afspraken met de markt, schaal en integratie dwingen vaste punten af. Kritieke controlemomenten, externe afhankelijkheden en evaluatiedata: daarvoor zijn de mijlpalen.';

/** De roadmap als strategisch instrument. */
export const RM_QUESTIONS = [
  'Brengen onze tussenstappen ons samen dichter bij de uitkomst die we nastreven?',
  'Zijn er onderdelen ondervertegenwoordigd, of gaten die we moeten dichten?',
  'Is duidelijk welke runway nodig is, zoals data, architectuur en infrastructuur, voor wat we willen?',
  'Is de roadmap in balans over alle uitkomsten die we hebben toegezegd, en past ze bij de huidige prioriteiten?',
];

export const RM_STRATEGIC = [
  'Zo wordt de roadmap een instrument voor systeemdenken. Ze is veel meer dan een plaatje in een presentatie: ze is de visualisatie van ons werksysteem. Verandert er iets, dan verandert dat in de onderliggende data. Zo laat de roadmap altijd de werkelijkheid zien.',
  'De roadmap helpt ook om het werk in balans te houden, bijvoorbeeld tussen het optimaliseren van bestaande producten en het verkennen van nieuwe mogelijkheden. Zo bedient de ART de behoeften van nu en investeert ze in groei op lange termijn.',
];

export const RM_BALANCE = [
  ['Stabiel', 'De missie van de ART en haar producten'],
  ['Wendbaar', 'Details en volgorde van outputs en uitkomsten, op basis van feedback en leren'],
];

export const RM_COMMIT = 'Hoe dynamisch het ook is: vaste afspraken zijn een realiteit. Weeg elke wijziging af tegen de impact op wat al is toegezegd. Dat bepaalt op zijn minst hoe we verwachtingen managen.';

export const RM_CLOSE = 'Een roadmap bepaalt de strategie niet, maar maakt haar zichtbaar voor stakeholders. De productvisie vertelt wat het einddoel is; de roadmap laat zien hoe we er nu denken te komen.';

export const RM_SOURCES = ['Scaled Agile, AI-Native SAFe: "Product Vision and Roadmap"'];
