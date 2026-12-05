/**
 * Teksten voor de pagina's AI-Native Teams en Product · Builder(s) · Domain Expert (AI-Native EDSN).
 * Gebaseerd op het AI-Native SAFe-artikel "AI-Native Teams" (Scaled Agile), vertaald naar de situatie van EDSN.
 */

export const TEAM_WHAT = [
  'AI-Native teams combineren menselijke creativiteit met AI. Ze bouwen klantgerichte, door AI versterkte producten en verbeteren continu de workflows waarmee ze die leveren. Teamleden houden de regie met een mens-in-de-lus-aanpak: ze beoordelen wat AI oplevert, bewaken de kwaliteit en halen vooroordelen eruit. Mensen orkestreren workflows en denken kritisch; AI levert de data om complexe patronen te overzien.',
  'Met AI is de hoeveelheid werk die een team kan produceren niet langer de beperking. Als uitvoering niet meer de bottleneck is, hangt de impact van een team af van het juiste werk kiezen, de kwaliteit verbeteren en tools bouwen die de flow versnellen.',
];

export const TEAM_SIZE = 'AI-Native teams zijn meestal kleiner: drie tot zeven mensen, aangevuld met AI. Dat betekent geen krimp van het personeelsbestand. Het betekent dat de ART en de organisatie meer uitkomsten kunnen bereiken en strategieën kunnen uitvoeren die eerder buiten bereik lagen.';

export const TEAM_BALANCE = 'Dat vraagt een nieuwe manier van werken: autonomie en flow, waardoor AI-Native teams floreren, in balans met afstemming en cadans, waardoor de ART samen op koers blijft richting haar uitkomsten.';

/** De vier capabilities. */
export const CAPS = [
  {
    key: 'product', title: 'Product', color: '#6E44B8',
    short: 'Bepaalt het waarom en houdt het team bij de klant.',
    text: 'Helpt het waarom te bepalen, stemt het team af op de productvisie en verwerkt feedback tot inzicht. Deze capability verankert het team in de klantbehoefte, zodat het werk gefocust blijft en wat AI genereert meetbare waarde oplevert.',
    roles: ['Product Owner', 'Product Designer', 'Business Analist', 'Product Marketing'],
  },
  {
    key: 'builder', title: 'Builder', color: '#8C6BD1',
    short: 'Vertaalt intentie met AI naar werkende systemen.',
    text: 'De capability die de meeste teamleden invullen: met AI outputs maken die passen bij de afgesproken uitkomsten. Builders vertalen menselijke intentie naar werkende systemen. Ze ontwikkelen workflows, ontwerpen prompts, bouwen AI-agents en bewaken kwaliteit, security en ethiek in alles wat wordt opgeleverd.',
    roles: ['Engineer', 'Contentontwikkelaar', 'Architect', 'Designer'],
  },
  {
    key: 'domain', title: 'Domain Expert', color: '#7B6BB0',
    short: 'Maakt van algemene AI-voorstellen passende oplossingen.',
    text: 'Brengt de specifieke klant-, operationele en zakelijke context in die nodig is om van algemene AI-voorstellen oplossingen te maken die echt passen. Deze capability brengt vakkennis in de AI-workflows en stuurt belangrijke flow- en productbeslissingen. Domeinkennis is altijd organisatiespecifiek. Ook designers en engineers brengen hun eigen domeinkennis mee, en voor veel teams is de Scrum Master een domeinexpert op het gebied van coaching, teamontwikkeling en het verbeteren van de teamflow.',
    roles: ['Energiemarktexpert', 'Regelgevingsexpert', 'Ketenprocesexpert', 'Scrum Master / Team Coach'],
    rolesLabel: 'Bij EDSN bijvoorbeeld',
    edsn: 'Bij EDSN komt hier de kennis van energiemarkt, regelgeving en ketenprocessen samen.',
  },
  {
    key: 'ai', title: 'AI', color: '#1F9E95',
    short: 'Automatiseert en analyseert, onder menselijk toezicht.',
    text: 'Ontstaat uit de AI-technologie die het team gebruikt. Onder menselijk toezicht automatiseert AI veel stappen in de workflows van het team. AI werkt binnen heldere richtlijnen en wordt regelmatig bijgewerkt en verbeterd. Het team gebruikt AI voor continue analyse en inzichten die belangrijke beslissingen ondersteunen.',
    roles: ['Agents', 'Assistenten', 'Modellen', 'Automatiseringen'],
  },
];

export const CAPS_FLUID = 'In een AI-Native team wisselen mensen vaak vloeiend tussen capabilities. Juist daarom organiseert het team zich rond capabilities in plaats van vaste rollen. Meestal heeft iemand in het begin meer diepgang in één capability, vaak door zijn rol in de organisatie. Wie in een AI-Native team werkt, verbreedt die vaardigheden snel: AI opent kansen om te groeien.';
export const CAPS_OWNERSHIP = 'Werken vanuit capabilities in plaats van rollen vraagt ook om collectief eigenaarschap. Het hele team is eigenaar van het resultaat. Ieder teamlid kijkt hoe hij of zij de uitkomsten die ertoe doen verder kan brengen.';
export const CAPS_VA = 'Een belangrijke rol voor AI-Native teams in de hele ART is de AI Value Architect. Die brengt een systeemblik op AI-oplossingen, coacht teams in het verantwoord inzetten van AI, helpt ze meer waarde uit hun AI-tools en workflows te halen en zorgt dat data, risico, juridische en ethische vragen goed worden belegd.';

/** Align, sense, respond. */
export const ASR_INTRO = 'Waar de AI-Native ART werkt met een vaste cadans van events voor afstemming en leren tussen teams, werkt het AI-Native team flowgericht: geoptimaliseerd voor de snelheid van AI. Om die wendbaarheid in balans te houden met genoeg structuur, organiseert het team zijn samenwerking rond drie activiteiten.';

export const ASR = [
  { key: 'align', title: 'Align', nl: 'Afstemmen', color: '#2A1650', short: 'Samen belangrijke besluiten nemen en als één team richting de uitkomsten bewegen.',
    detail: [
      'Afstemming is direct nodig zodra er een flinke verschuiving is in intentie (het waarom), specificaties (het wat) of context (het waar). Dat kan komen door besluiten buiten het team, of door besluiten die het team zelf neemt op basis van feedback.',
      'Ook als iemand hulp nodig heeft bij een gekozen pad of een nieuwe technologie, of als teamleden een tijd los van elkaar hebben gewerkt en hun werk moeten samenbrengen. Kort gezegd: afstemmen brengt het team weer bij elkaar.',
      'Wachten op een gepland event is bij werken met AI zelden genoeg. Combineer asynchrone kanalen met events op afroep of gepland. Voelt iemand zich niet aligned, dan is dat al reden genoeg voor een afstemmoment.',
    ] },
  { key: 'sense', title: 'Sense', nl: 'Waarnemen', color: '#6E44B8', short: 'Feedback en leerkansen vanuit meerdere perspectieven oppikken en analyseren.',
    detail: [
      'Waarnemen gebeurt continu en grotendeels geautomatiseerd, als vast onderdeel van de dagelijkse workflow. Het team gebruikt AI om product, infrastructuur en gebruikersomgeving te volgen.',
    ],
    sources: [
      ['Klantfeedback', 'Realtime gebruiksgedrag en klantsignalen om veranderende behoeften te zien.'],
      ['Modelprestaties', 'Output van agents volgen om drift, verzinsels of logische fouten te signaleren.'],
      ['Compliance', 'In de AI Agent Pipeline zien wanneer grenzen voor architectuur, security of privacy in zicht komen.'],
      ['Markt en concurrentie', 'Externe krachten en ontwikkelingen die de aannames van het team uitdagen.'],
      ['Interne workflows', 'Doorlooptijden, doorvoer en foutpercentages om knelpunten te vinden.'],
    ] },
  { key: 'respond', title: 'Respond', nl: 'Bijsturen', color: '#1F9E95', short: 'Workflows en producten aanpassen op basis van wat het team leert.',
    detail: [
      'Bijsturen is nodig als blijkt dat een kernhypothese niet klopt, er een nieuwe kans ontstaat of de data om een koerswijziging vraagt. In plaats van door te drukken met een verouderd plan, past het team met kritisch denkvermogen direct zijn koers aan.',
    ],
    examples: [
      'Van focus wisselen als een feature of prototype niet bijdraagt aan de key results',
      'Interfaces herontwerpen voor betere gebruikservaring en toegankelijkheid',
      'Vaste processen inrichten om AI-systemen regelmatig bij te werken',
      'Curated data opschonen en valideren op kwaliteit, juistheid en relevantie',
      'De weging in AI-logica corrigeren',
    ] },
];

export const ASR_FLOW = 'Samen, vele keren herhaald, zorgen deze drie activiteiten voor de flow die een AI-Native team nodig heeft om goed te presteren. Er is geen vast draaiboek: het team bepaalt zelf welke interacties passen bij zijn context. Sommige gebeuren op afroep, andere zijn geplande events. Werk je verspreid, op afstand of in verschillende tijdzones, maak dan heldere teamafspraken over wanneer afstemmen, waarnemen en bijsturen plaatsvinden.';

export const ASR_COMBINE = 'Continu monitoren is iets anders dan bewust tijd nemen om naar de data te kijken. Teams plannen daarom vaak events om inzichten te bespreken, en combineren waarnemen en bijsturen in één event, soms meerdere keren per week. Een gedeelde plek voor inzichten helpt om ook samen te werken als het team niet bij elkaar kan komen.';

/** Een voorbeeldweek. */
export const WEEK = [
  ['Ma', 'Afstemmen op afroep', 'align', 'In gesprek met Product Management merkt het team dat de intentie flink is verschoven door een herziene productvisie. Het team komt direct bij elkaar om af te stemmen.'],
  ['Di', 'Focusdag', null, 'Een dag in de flow van het werk. Tenzij er iets kritieks speelt, werken teamleden alleen of in kleine groepjes. Tijd voor rust en creatief denken weg van het scherm wordt bewust gewaardeerd.'],
  ['Wo', 'Gepland: sense & respond', 'sense', 'Het team bespreekt een nieuwe AI-technologie en hoe die te gebruiken, en kijkt samen naar marktcijfers. Een gepland event mag vervallen als het niet meer nodig is.'],
  ['Do', 'Bijsturen op afroep', 'respond', 'Een teamlid roept het team en enkele stakeholders bij elkaar over een mismatch in context die drift veroorzaakt in een gedeelde agent. Het besluit wordt met alle teams gedeeld.'],
  ['Vr', 'Gepland: align, sense & respond', 'all', 'Voorbereiden op de komende ART-events en afstemmen op alle feedback van de week, alles in één event.'],
];
export const WEEK_NOTE = 'Daarnaast houdt het team de hele week afstemming via asynchrone kanalen. Dit patroon ligt niet vast: het verandert van week tot week, naarmate het team zijn werkwijze verbetert en het werk verandert.';

/** Outputs. */
export const OUTPUTS_INTRO = 'Elke output van een AI-Native team brengt de teamuitkomsten uit de PI Outcome Planning verder, en uiteindelijk klant- of bedrijfswaarde. Teams mogen zoveel soorten output gebruiken als ze nodig hebben, maar minimaal vier soorten helpen om goed te prioriteren tussen leren, hypotheses toetsen, technische investering en waarde leveren.';

export const OUTPUTS = [
  ['Prototypes', 'Leren', '#1F9E95', 'Snelle, goedkope modellen om ideeën en aanpakken te beoordelen, voordat je investeert in dure infrastructuur of bedrijfsprocessen verandert.'],
  ['Experimenten', 'Hypotheses toetsen', '#7B6BB0', 'Technische of zakelijke hypotheses testen in een veilige omgeving, zoals een sandbox of een deel van de klanten. Ze bewijzen of ontkrachten aannames en sturen besluiten over scope, financiering en aanpak.'],
  ['Enablers', 'Technische investering', '#B5473F', 'Werk aan systemen, architectuur, curated data of lokale workflows. Maakt productontwikkeling efficiënter en legt een basis voor toekomstige verbeteringen.'],
  ['Features', 'Waarde leveren', '#2F5F8A', 'Functionaliteit voor gebruikers die de waarde van het product vergroot en meetbare bedrijfswaarde oplevert.'],
];

export const OUTPUTS_OVER = 'Met AI is een team niet langer beperkt in hoeveel outputs het kan maken. AI-Native teams produceren daarom bewust meer dan nodig, om meerdere opties te verkennen, en draaien vaak experimenten en prototypes tegelijk. Dat werkt alleen met de discipline om regelmatig te stoppen met wat geen waarde meer oplevert. Bewust overproduceren en tegelijk niet-waardevol werk schrappen: zo versnellen AI-Native teams innovatie.';

export const TOOLS = [
  ['Teambacklog', 'Alles wat het team kan doen om het product te verbeteren. Helpt bij gesprekken over prioriteit, zodat afstemming over het volgende belangrijkste gaat in plaats van over verre mogelijkheden.'],
  ['Kanbansysteem', 'Maakt het werk dat door het team stroomt zichtbaar en beheersbaar. Geeft afstemming over al het onderhanden werk en helpt de flow te verbeteren.'],
  ['Teamroadmap', 'Het plan om elke teamuitkomst te halen, met belangrijke mijlpalen en releases. Helpt het team zich te richten op de scope die op dat moment nodig is.'],
];
export const TOOLS_NOTE = 'AI-Native teams bepalen zelf hoe ze hun werk organiseren. Eén aanpak voor iedereen bestaat niet: het werk verschilt per team en nieuwe technologie dwingt teams steeds om hun workflows te herzien. Wel zijn er beproefde hulpmiddelen.';

/** ART-cadans. */
export const CADENCE_INTRO = 'Teams werken in flow; de ART zorgt voor cadans over meerdere teams heen, met iteraties, PI’s en events. Ook die ART-events volgen het align-sense-respond-model. In een omgeving die door AI versnelt, geeft die cadans vaste momenten om even stil te staan, met andere teams te verbinden en samen te leren. Ze voorkomt dat de hoeveelheid output knelpunten in kwaliteit en afstemming veroorzaakt, en dwingt tot besluiten over welk werk doorgaat en welk niet.';
export const CADENCE_ALIGN = [
  ['PI Outcome Planning', 'Teams stemmen hun werk af op de ART-uitkomsten en bepalen samen welke uitkomsten ze in de PI kunnen toezeggen, rekening houdend met afhankelijkheden en mijlpalen. Ook delen ze succespatronen en inzichten uit de vorige PI.'],
  ['ART Sync', 'Wekelijks praten vertegenwoordigers van de teams elkaar bij over de voortgang richting de uitkomsten, en vragen ze hulp bij belemmeringen.'],
];
export const CADENCE_SR = ['Hoe staan we ervoor ten opzichte van onze uitkomsten?', 'Hoe zijn onze outputs ontvangen door klanten?', 'Waar kunnen we onze gezamenlijke workflows verbeteren?'];
export const CADENCE_SR_NOTE = 'Gedurende de PI nemen teams deel aan sense & respond-events op ART-niveau, meestal per iteratie. Na het bekijken van de data achter deze drie perspectieven worden besluiten genomen voor de volgende iteratie.';

/** Mensgerichte AI-cultuur. */
export const CULTURE_INTRO = 'Capabilities, flow en outputs zijn belangrijk. Maar onder het succes ligt iets wat nog belangrijker is: een mensgerichte AI-cultuur. Die houdt de balans tussen de innovatie die AI mogelijk maakt en de waarde die alleen mensen kunnen leveren.';
export const CULTURE = [
  ['Blijf aanspreekbaar', 'AI werkt snel, maar mist het morele kompas en kan geen juridische of financiële verantwoordelijkheid dragen. Verstoort een geautomatiseerde oplossing de bedrijfsvoering of faalt een audit, dan liggen de gevolgen bij de mensen in het team.'],
  ['Gebruik AI verantwoord', 'Het team staat volledig achter elke goedgekeurde output. Door AI gegenereerde code, plannen of specificaties indienen zonder de logica echt te begrijpen, is een gebrek aan vakmanschap, vaak met serieuze juridische en ethische gevolgen.'],
  ['Bewaak kwaliteit en echtheid', 'Hoe meer tekst en code er wordt gegenereerd, hoe belangrijker het team als hoeder van kwaliteit en echtheid. Teamleden halen generieke machinetaal weg en zorgen dat het eindresultaat echt menselijk inzicht weerspiegelt.'],
  ['Weeg waarde tegen kosten', 'Agentic workflows kosten veel rekenkracht. Richt AI-inzet op gevalideerde klantproblemen en meetbare resultaten, niet op dubbele of vage prompts die tokenbudget verspillen.'],
  ['Maximaliseer de menselijke bijdrage', 'AI haalt frictie en herhaling weg. Het team investeert de vrijgekomen tijd bewust in waardevol probleemoplossen, samen leren en het verbeteren van workflows: de waarde die alleen mensen leveren.'],
];

export const TEAM_SOURCES = ['Scaled Agile, AI-Native SAFe: "AI-Native Teams"'];
