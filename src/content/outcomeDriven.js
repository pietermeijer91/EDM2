/**
 * Verdieping voor de pagina Outcome-Driven Development (AI-Native EDSN).
 * Gebaseerd op het AI-Native SAFe-artikel "Outcome-Driven Product Development in AI-Native SAFe" (Scaled Agile),
 * met de outcome tree als inspiratie voor de plaat.
 */

export const OD_WHY = 'Kiezen voor uitkomsten in plaats van outputs is geen cosmetische keuze. Het verandert hoe een organisatie werkt en wat ze ervoor terugkrijgt. Het voorkomt de "build trap", waarin we blind features toevoegen die klanten niet gebruiken, en geeft teams ruimte om creatieve oplossingen voor klantproblemen te bedenken. Uitkomsten zorgen ook voor afstemming, doorbreken silo’s en stimuleren systeemdenken over teams en ART’s heen.';

export const OD_CYCLE_INTRO = 'Weten waar je heen wilt, zegt nog niets over de weg ernaartoe. Brengt elke stap ons dichterbij? Welke inspanningen lonen en welke niet? En moet wat we leren de bestemming zelf veranderen? Uitkomsten worden pas resultaten als we zien wat werkt, feedback krijgen op wat niet werkt en onderweg bijsturen: soms het werk, soms de uitkomst zelf. De cyclus bouwt voort op de Outcome Loop van Mik Kersten en werkt op elk niveau.';

/** De vijf elementen van de cyclus, met de betekenis per niveau. */
export const OD_CYCLE = [
  { key: 'outcomes', title: 'Uitkomsten', lead: 'maken de strategische bedoeling expliciet',
    text: 'Uitkomsten zijn de bestemmingen die een organisatie kiest: waar haar strategie naartoe gaat. Strategie is meer dan haar uitkomsten, maar via uitkomsten wordt ze iets wat je kunt nastreven en waarop je kunt worden aangesproken.',
    pf: 'De bijdrage van het portfolio aan de strategie van de organisatie.', art: 'De bijdrage die een ART of team in de komende PI wil leveren.' },
  { key: 'prio', title: 'Prioriteren', lead: 'legt de investering vast',
    text: 'Een bestemming betekent weinig tot je besluit waarin je investeert om er te komen. Hier ontmoet de bedoeling de grenzen van wat we kunnen financieren en bemensen.',
    pf: 'Financiering richten op de uitkomsten die het meest ertoe doen.', art: 'Capaciteit toezeggen aan de uitkomsten die de ART of het team wil bereiken.' },
  { key: 'outputs', title: 'Outputs', lead: 'tellen pas als ze uitkomsten opleveren',
    text: 'Je kunt heel veel features opleveren en toch niets bereiken wat telt. Een product dat niemand koopt of een feature die niemand gebruikt, is output die nog geen uitkomst heeft opgeleverd.',
    pf: 'De producten en oplossingen die naar de markt gaan.', art: 'Features, prototypes, enablers en experimenten.' },
  { key: 'metrics', title: 'Metrics', lead: 'meten hoe outputs presteren',
    text: 'Maak geen output zonder te weten welke metrics die moet bewegen: een directe koppeling aan een uitkomstmaat, of een fijnere metric die oorzaak en toevallig verband helpt onderscheiden. Zo verschuift de focus naar outputs die werken, en stoppen we met outputs die dat niet doen.',
    pf: 'Hoe het portfolio presteert op zijn uitkomstmaten.', art: 'Hoe elke feature of elk experiment de gekoppelde metrics beweegt.' },
  { key: 'value', title: 'Klant- en bedrijfswaarde', lead: 'maken het rendement concreet',
    text: 'Waarde is het doel van de hele cyclus, maar wordt snel abstract. Klant- en bedrijfswaarde maken haar concreet: de bereikte klantuitkomsten en de bedrijfsresultaten die daaruit volgen.',
    pf: 'Het rendement op de toegekende financiering.', art: 'De waarde van experimenten en features, en de voortgang richting de uitkomsten waarmee de cyclus begon.' },
];

/** De outcome tree: niveaus en tijdshorizon. */
export const OD_TREE_INTRO = 'AI kan razendsnel outputs maken, en daarmee groeit het risico dat we de verkeerde dingen bouwen. De outcome tree, een idee van Mik Kersten, verbindt het dagelijkse werk met de strategie. Zo voorkomt hij dat teams en ART’s losse experimenten draaien. Portfolio’s stellen uitkomsten voor een jaar of langer; teams soms voor weken of zelfs dagen. Zonder verbinding trekken die alle kanten op.';

export const OD_TREE = [
  { key: 'pf', title: 'Portfolio-uitkomsten', scope: 'De bijdrage van het portfolio aan de strategie van de organisatie', horizon: 'Strategische investeringscyclus (meestal jaarlijks)', by: 'Portfolioleiding', ok: 'Directie van de organisatie' },
  { key: 'art', title: 'ART-uitkomsten', scope: 'De bijdrage van de ART aan de portfolio-uitkomsten', horizon: 'Strategische investeringscyclus', by: 'ART-leiding en Business Owners', ok: 'Portfolioleiding' },
  { key: 'pi', title: 'PI-uitkomsten', scope: 'De focus voor de komende PI die de ART-uitkomsten het meest verder brengt', horizon: 'PI', by: 'ART-leiding, vooral Product Management', ok: 'Business Owners' },
  { key: 'team', title: 'Teamuitkomsten', scope: 'De bijdrage van het team aan de PI-uitkomsten van de ART', horizon: 'PI', by: 'AI-Native teams', ok: 'Business Owners' },
];

/** OKR's. */
export const OD_OKR = {
  intro: 'Uitkomsten in AI-Native SAFe worden uitgedrukt als OKR’s. Het Objective beschrijft de gewenste uitkomst: het wat en het waarom. De Key Results beantwoorden samen de vraag: hoe weten we dat we het objective hebben bereikt? Ze meten de voortgang én de voorwaarden voor succes. Per objective zijn er meestal twee tot vijf key results.',
  bar: 'OKR’s vragen om een hoog tempo en de bereidheid om doelen bij te stellen als er nieuw bewijs komt. Vroeger hielden alleen een paar techpioniers dat vol; met AI ligt dat tempo binnen bereik van elke organisatie die AI-Native werkt. Dan moeten OKR’s ook veel meer dragen: elk niveau en elke tijdshorizon, producten én werkwijze, besturing en governance. Dat legt de lat voor goed geformuleerde OKR’s hoger.',
};

/** Vier categorieën van waardecreatie. */
export const OD_CATS_INTRO = 'AI-Native organisaties creëren op meerdere manieren waarde. Vroeger kenden OKR’s twee categorieën: de producten die je bouwt en het verbeterwerk dat ze draaiende houdt. AI-Native SAFe maakt daar vier van. Stel vooraf bewust de vraag welke categorieën passen, en in welke verhouding. Zelden is dat alle vier in gelijke mate. Nu AI het mogelijk maakt om tegelijk te werken aan innovatie, groei, efficiëntie en kwaliteit, wordt die mix een bewuste keuze in plaats van een bijproduct van beperkte capaciteit.';

export const OD_CATS = [
  { key: 'prod', side: 'Klantgericht: meer omzet en impact', title: 'Producten en diensten bouwen', color: '#6E44B8', ex: 'Maak autonome bezorging de optie die klanten als eerste kiezen',
    text: 'Verbeteren wat we klanten bieden. AI laat ons meer, beter en sneller bouwen, dus de lat ligt hoger, en concurrenten die even snel gaan maken stilstaan tot een risico.' },
  { key: 'grow', side: 'Klantgericht: meer omzet en impact', title: 'Groei opschalen', color: '#8C6BD1', ex: 'Win marktaandeel in drie nieuwe grootstedelijke markten',
    text: 'Ons bereik vergroten: meer klanten, meer markten, meer omzet. AI doorbreekt het oude verband tussen groei en personeel, dus groeiambities kunnen veel gedurfder.' },
  { key: 'eff', side: 'Intern gericht: lagere kosten', title: 'Operationele efficiëntie', color: '#1F9E95', ex: 'Verlaag de kosten per bezorging met gelijkblijvende service',
    text: 'Verbeteren hoe we werken: lagere kosten, minder moeite en verspilling. Efficiëntiewinst die vroeger marginaal was, is nu aanzienlijk.' },
  { key: 'qual', side: 'Intern gericht: lagere kosten', title: 'Kwaliteit verbeteren en risico beperken', color: '#2A1650', ex: 'Werk veilig en binnen de regels terwijl het volume groeit',
    text: 'Beschermen wat al is opgebouwd: hogere kwaliteit, betere compliance, minder risico. AI helpt problemen te vinden, maar brengt ook nieuwe risico’s mee.' },
];

/** Ambitie: roofshot en moonshot. */
export const OD_SHOTS = [
  ['Roofshot', 'Een behoudende ambitie: lager risico, met zeer waarschijnlijke en tastbare resultaten. Optimalisatiewerk past hier goed.'],
  ['Moonshot', 'Een zeer ambitieuze sprong die een innovatieve doorbraak nastreeft. Het risico is hoog, maar het doel is niet onmogelijk. Een moonshot dwingt om voorbij kleine, veilige verbeteringen te kijken en te herzien hoe we het probleem nu oplossen.'],
];
export const OD_SHOTS_NOTE = 'Deze termen vervangen bewust de oudere woorden "committed" en "aspirational". Nu strategie snel kan omslaan, is elk objective een belofte om binnen de afgesproken periode ons best te doen. Commitment is iets wat je doet bij de planning, geen eigenschap van een objective. En "aspirational" suggereert dat een ambitieus doel niet geloofwaardig is, terwijl het tegendeel bedoeld is. Een gezonde set bevat beide: wie alleen roofshots neemt, optimaliseert het heden ten koste van de doorbraken die de toekomst veiligstellen.';

/** Goede key results. */
export const OD_KR = {
  value: ['Waardegericht', 'Een key result beschrijft de waarde die ontstaat, niet de output die haar zou kunnen opleveren. Helpende vragen:', ['Wat is de gewenste impact van deze output?', 'Hoe weet ik dat deze output impact had?', 'Welk meetbaar resultaat wil ik daarmee bereiken?']],
  measure: ['Meetbaar', 'Bereiken is een kwestie van gradatie, geen ja-of-nee. Een key result moet op elk moment onderweg af te lezen zijn, niet pas aan het eind. Anders kun je niet bijsturen. Handige formuleringen:', ['Moet stijgen van X naar Y', 'Moet dalen van Y naar X', 'Moet boven X blijven', 'Moet onder Y blijven']],
};

/** Drie perspectieven voor een gebalanceerde set key results. */
export const OD_PERSP_INTRO = 'Een gebalanceerde set key results meet meer dan één perspectief. Andy Grove, de bedenker van OKR’s, leerde het principe van gepaarde maatstaven: zet je een metric in beweging, koppel er dan een aan die de schade bewaakt die het najagen ervan kan veroorzaken. Groei kan de kwaliteit onder druk zetten, efficiëntie kan de klantervaring aantasten. AI-Native SAFe gebruikt daarvoor drie perspectieven.';

export const OD_PERSP = [
  ['Klant en business', 'Levert de uitkomst waarde op voor de klant en voor de organisatie? Het meest bekende perspectief, gemeten met zowel voorlopende als achterlopende indicatoren: vroege signalen van klantreacties en daarna omzet, behoud en impact.', '#6E44B8'],
  ['Haalbaarheid en risico', 'Is de uitkomst bereikbaar, moeten we haar nastreven, en wat kan er misgaan? Te vaak worden uitkomsten in een vergaderzaal gesteld, los van wat de organisatie kan en hoeveel risico ze wil lopen. Vooral voorlopende indicatoren: vroeg bewijs dat een aanpak werkt of dat een risico wel of niet uitkomt.', '#1F9E95'],
  ['Leren en groeien', 'Wat leert de organisatie van het nastreven van de uitkomst, en hoe wordt ze er sterker van? Ook voorlopende indicatoren: wat een prototype bewees, wat een experiment uitsloot, wat een markttest liet zien.', '#2A1650'],
];
export const OD_PERSP_NOTE = 'De mix verschuift met de tijdshorizon. Een jaarset balanceert voorlopende en achterlopende indicatoren; PI- en teamuitkomsten leunen meer op voorlopende indicatoren die vroeg genoeg beweging laten zien om op te sturen.';

/** Voorbeeld van gebalanceerde key results (uit het artikel, vertaald). */
export const OD_BALANCED = [
  ['Maak autonome bezorging de optie die klanten als eerste kiezen', 'prod', 'Aandeel geschikte orders dat autonoom wordt bezorgd stijgt van 40% naar 70%', 'Mislukte overdrachten blijven onder 1% terwijl het dagvolume verdubbelt', 'De drie ordertypes valideren die klanten het liefst geautomatiseerd zien'],
  ['Win marktaandeel in drie nieuwe grootstedelijke markten', 'grow', '50.000 actieve klanten in de nieuwe markten binnen een jaar', 'Toestemming van toezichthouders in alle drie de markten vóór de lancering', null],
  ['Verlaag de kosten per bezorging met gelijkblijvende service', 'eff', 'Kosten per bezorging dalen van $6,20 naar $4,00 bij 98% op tijd', 'Menselijke escalaties blijven onder 5% terwijl automatisering toeneemt', 'Tien dispatchbeslissingen vinden die veilig als volgende kunnen worden geautomatiseerd'],
  ['Werk veilig en binnen de regels terwijl het volume groeit', 'qual', null, 'Veiligheidsincidenten blijven op nul per 100.000 bezorgingen', 'Een near-miss-model bouwen dat meer dan 80% van de historische fouten voorspelt'],
];

/** Voorbeeld van een outcome tree in OKR's (uit het artikel, vertaald). `up` verwijst naar de key results erboven. */
export const OD_EXAMPLE = [
  { level: 'Portfolio', obj: 'Een dominante positie in de markt voor autonome bezorging', krs: [
    ['KR1', 'Bedienbare markt groeit naar 75% binnen 18 maanden', []],
    ['KR2', 'NPS stijgt van 35 naar 60', []],
    ['KR3', 'Herhaalaankopen stijgen van 60% naar 80%', []] ] },
  { level: 'ART', obj: 'Het proces van order tot bezorging stroomlijnen en versnellen', krs: [
    ['KR4', 'Mediane tijd van order tot bezorging daalt van 90 naar 30 minuten', ['KR2', 'KR3']],
    ['KR5', '98% van de bezorgingen op tijd en onbeschadigd', ['KR2', 'KR3']],
    ['KR6', 'Aandeel autonoom bezorgde orders stijgt van 40% naar 80%', ['KR1']] ] },
  { level: 'PI', obj: 'Bewijzen dat autonome bezorging betrouwbaar genoeg is om op te schalen', krs: [
    ['KR7', '10.000 standaard autonome bezorgingen in de pilotzone met minstens 98% succes', ['KR6']],
    ['KR8', 'Het percentage ordertypes dat autonoom kan, verdubbelt', ['KR6', 'KR4']],
    ['KR9', 'Meer dan 90% succes bij afwijkende bezorgingen: ’s nachts, bij slecht weer, gekoeld', ['KR6']] ] },
  { level: 'Team', obj: 'Voertuigen voor orders in de zone automatisch toewijzen, met minimale menselijke tussenkomst', krs: [
    ['KR10', 'Het juiste voertuig voor 98% van de standaard en 90% van de afwijkende orders', ['KR7', 'KR8', 'KR9']],
    ['KR11', '90% van de menselijke escalaties is binnen 60 seconden opgelost', ['KR8']],
    ['KR12', 'Toewijzing blijft binnen 5 seconden bij drie keer de huidige piek', ['KR7', 'KR8']] ] },
];

export const OD_ALIGN = [
  'De outcome tree is het belangrijkste middel om strategische intentie levend te houden. Hij overbrugt de afstand tussen productstrategie en het dagelijkse werk van teams. In een AI-Native omgeving maakt die verbinding decentralisatie mogelijk: teams wachten niet op instructies van bovenaf, maar gebruiken de tree om hun werk te herleiden naar de uitkomsten die er voor klant en organisatie het meest toe doen. Zo ontstaat een cultuur met veel afstemming én veel autonomie.',
  'Dat vraagt strategisch zelfvertrouwen van teams. Nu technische output, zoals nette, goede code, snel gemeengoed wordt, moeten teams meer zijn dan een "feature factory" die taken van bovenaf uitvoert. Ze worden uitkomstgerichte partners die snappen hoe hun vakmanschap klant- en bedrijfswaarde oplevert. Niet iedere engineer hoeft productstrateeg te worden, maar iedereen moet het eigen werk kunnen verbinden met de resultaten die er echt toe doen.',
];

export const OD_SOURCES = ['Scaled Agile, AI-Native SAFe: "Outcome-Driven Product Development in AI-Native SAFe"', 'Mik Kersten, Output to Outcome, IT Revolution, 2026'];
