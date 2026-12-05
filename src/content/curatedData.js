/**
 * Teksten voor de pagina Curated Data (AI-Native EDSN).
 * Gebaseerd op het AI-Native SAFe-artikel "Curated Data" (Scaled Agile), vertaald naar de situatie van EDSN.
 */

export const DATA_INTRO = 'Gecureerde data is informatie van de organisatie die bewust is voorbereid op gebruik door AI. Het verschil met "gewoon data hebben": mensen en agents krijgen er betrouwbare inzichten uit die specifiek zijn voor EDSN, in plaats van losse of elkaar tegensprekende antwoorden. En data is in een AI-Native organisatie meer dan tabellen en databases. Documenten, presentaties, besluitverslagen en ongestructureerde feedback van gebruikers tellen net zo goed mee.';

/** Twee soorten gecureerde data. */
export const DATA_KINDS = [
  {
    title: 'Data die productontwikkeling voedt',
    text: 'De informatie waar mensen en agents uit putten om sneller, goedkoper en beter afgestemd op de bedoeling te ontwikkelen, en om snel te reageren op feedback.',
    edsn: 'Bijvoorbeeld visie, PI-uitkomsten, specificaties en flowmetrics van onze ART’s.',
  },
  {
    title: 'Data die producten voedt',
    text: 'De eigen, onderscheidende data die in de producten zelf zit. Daarop concurreren AI-functies: modellen zijn voor iedereen beschikbaar, je eigen data niet.',
    edsn: 'Bijvoorbeeld de centrale ketendata die EDSN voor de energiemarkt beheert.',
  },
];

/** Vier kenmerken van gecureerde data, plus eigenaarschap als fundament. */
export const DATA_TRAITS = [
  ['Compleet', 'Mensen en agents kunnen bij alle kennis die een vraag of taak vraagt.'],
  ['Juist', 'De informatie is gecontroleerd en betrouwbaar.'],
  ['Onderhouden', 'De data blijft actueel.'],
  ['Veilig toegankelijk', 'De juiste mensen en agents komen bij de juiste data, en niet verder.'],
];

/** De vijf soorten data in de outcome-gedreven productontwikkelcyclus. */
export const DATA_CYCLE_STAGES = ['Uitkomsten', 'Prioriteiten', 'Outputs', 'Metrics', 'Waarde'];

/** Plaat: curated data voedt elke stap van de outcome-gedreven productontwikkelcyclus. */
export const DATA_FLOW = {
  nodes: [
    ['ART-uitkomsten', 'Uitkomsten'],
    ['PI-prioriteiten', 'Prioriteiten'],
    ['Features, enablers, experimenten, prototypes', 'Outputs'],
    ['ART-metrics', 'Metingen'],
    ['Klant- en bedrijfswaarde', 'Waarde'],
  ],
  // [type, label, eerste kolom (1-5), aantal kolommen, rij]
  bars: [
    ['intent', 'Intentie', 1, 3, 1],
    ['context', 'Context', 1, 3, 2],
    ['perf', 'Prestaties', 2, 1, 3],
    ['spec', 'Specificatie', 3, 1, 3],
    ['perf', 'Prestaties', 4, 2, 3],
    ['feedback', 'Feedback', 4, 1, 4],
  ],
};

export const DATA_TYPES = [
  {
    key: 'intent', title: 'Intentie', q: 'Waarom?',
    text: 'Visie, strategische bedoeling en roadmap: wat we op dit moment verwachten. Uitkomsten van de ART worden eruit afgeleid, prioriteiten worden ertegen afgewogen en elke feature, enabler of experiment is ernaar te herleiden.',
    feeds: ['Uitkomsten', 'Prioriteiten', 'Outputs'],
    edsn: 'Strategie, OKR’s, PI-uitkomsten en roadmaps.',
  },
  {
    key: 'context', title: 'Context', q: 'Waar?',
    text: 'De omstandigheden waarin het product moet slagen: markt, klanten, concurrentie en regelgeving. Uitkomsten zijn erop gebaseerd, prioriteiten schuiven mee als er kansen of beperkingen bijkomen, en outputs worden passend gemaakt.',
    feeds: ['Uitkomsten', 'Prioriteiten', 'Outputs'],
    edsn: 'Marktmodel, wet- en regelgeving en de rollen van netbeheerders en marktpartijen.',
  },
  {
    key: 'spec', title: 'Specificatie', q: 'Wat precies?',
    text: 'De gedetailleerde beschrijving van de verwachte output en de regels waaraan die moet voldoen. Hier worden intentie en context bouwbaar en toetsbaar. Agents maken specificaties, bouwen erop voort en worden erop beoordeeld.',
    feeds: ['Outputs'],
    edsn: 'Berichtspecificaties, codes, architectuurkeuzes en acceptatiecriteria.',
  },
  {
    key: 'perf', title: 'Productprestaties', q: 'Werkt het?',
    text: 'Bewijs van hoe het product zich in gebruik gedraagt, gemeten op bedrijfsresultaat, gebruik, klanttevredenheid en technische prestaties. Het onderbouwt economisch prioriteren, toetst hypotheses en laat key results live volgen.',
    feeds: ['Prioriteiten', 'Metrics', 'Waarde'],
    edsn: 'DORA- en flowmetrics, beschikbaarheid en doorlooptijden in de keten.',
  },
  {
    key: 'feedback', title: 'Klantfeedback', q: 'Waarom zo?',
    text: 'Het directe signaal van gebruikers, vooral uit echt gebruik. Het komt samen met de prestatiedata bij de metrics en geeft de reden achter de cijfers: niet alleen dát het gebruik verandert, maar ook waarom.',
    feeds: ['Metrics'],
    edsn: 'Signalen van netbeheerders en marktpartijen, servicedeskvragen en incidenten.',
  },
];

export const DATA_CONNECTED = 'Elke soort data is sterker in combinatie met de andere. Als een uitkomst te herleiden is naar de intentie erachter, de prestatie die haar meet en de feedback die haar verklaart, werkt een verandering in één ervan door in de rest. Mensen en agents redeneren dan vanuit één samenhangend geheel in plaats van losse stukjes. Die verbindingen leggen en onderhouden is de kern van cureren.';

/** Data die producten onderscheidt. */
export const DATA_PRODUCTS = {
  intro: 'Eigen data geeft een voorsprong die anderen niet kunnen nadoen. Steeds meer organisaties zien data daarom als bezit: wat vroeger vrij op internet stond, zit nu vaak achter een betaalmuur. Denk aan een supportassistent die put uit de eigen helpartikelen en eerdere tickets, of een fraudemodel dat getraind is op de transacties van één betaalnetwerk. Ze lossen problemen op die een algemeen model niet kan oplossen.',
  create: 'Onderscheidende data hoeft niet al te bestaan. Je kunt ook een product ontwerpen dat zulke data oplevert zodra mensen het gebruiken. Platforms doen dat bewust: hoe meer gebruikers, hoe waardevoller de data die erdoorheen stroomt.',
  questions: [
    ['Welke onderscheidende data hebben we, of kunnen we opbouwen?', 'Begin bij wat concurrenten niet makkelijk kunnen evenaren. Kijk naar de rijkdom: hoe diep en specifiek is de data, hoe actueel, en is ze echt beter dan wat een ander kan verzamelen?'],
    ['Wat kunnen we ermee?', 'Data is pas potentie. Welke problemen kan ze oplossen en welke nieuwe mogelijkheden kan ze bieden als je haar creatief inzet? Dezelfde dataset kan ongebruikt blijven liggen of een functie worden die niemand anders kan bieden.'],
    ['Wat staat veilig gebruik in de weg?', 'De waardevolste data is vaak ook de gevoeligste. Data wordt pas een bruikbaar bezit voor agents als ze zo is gecureerd dat gevoelige informatie beschermd blijft en alleen opduikt waar dat hoort.'],
  ],
};

/** Prioriteren: wat cureren we eerst? */
export const DATA_PRIORITY = {
  intro: 'Prioriteren begint met twee vragen: hoe belangrijk is het probleem of de kans, en hoe haalbaar is het om de benodigde data gecureerd te krijgen? Vaak is één dataset relevant voor meerdere vraagstukken. Zoek daarom naar patronen: terugkerende vraagstukken in onze doelen, de data waar die van afhangen en de moeite om die data op tijd bruikbaar te maken.',
  states: [
    ['Klaar voor gebruik', 'Al gecureerd: teams en agents kunnen er direct uit putten.', 'low'],
    ['Op orde, slecht ontsloten', 'Intern goed georganiseerd, maar beperkt toegankelijk of slecht gekoppeld.', 'mid'],
    ['Nauwelijks bruikbaar', 'Bestaat amper in een vorm waar mensen of agents iets mee kunnen.', 'high'],
  ],
  statesNote: 'Hoe goed de data nu al is gecureerd, bepaalt wat het kost om een kans te benutten.',
  steps: [
    ['Test eerst', 'Cureren kost moeite, dus het is niet altijd de eerste stap. Valideer een veelbelovende toepassing met een experiment of prototype op een klein deel van de data.'],
    ['Investeer daarna', 'Blijkt de kans de moeite waard? Dan wordt het verwerven en cureren van de data een set enablers op de architectural runway, die we prioriteren zoals ander werk.'],
    ['Begin bij intentie', 'Voor productontwikkeling is intentiedata het logische startpunt: visie, gewenste uitkomsten, strategie en uitvoeringsintentie. Al het andere bouwt erop voort.'],
  ],
  balance: 'De verhouding tussen de twee soorten data is een strategische keuze die met de tijd verschuift. Wie zijn AI-Native vermogen nog opbouwt, richt zich vooral op data die productontwikkeling voedt. Wie al ver is, legt het accent op data die producten voedt. Dat is een gunstige volgorde: data voor productontwikkeling brengt doorgaans veel minder risico mee, en de vaardigheden, afspraken en pipelines die je daarbij opbouwt, neem je mee naar de productdata.',
};

/** Kwaliteiten per kenmerk (ISO/IEC 25012, gegroepeerd). */
export const DATA_QUALITY = [
  ['Compleet', 'Agents kunnen, anders dan mensen, gaten niet opvullen met eigen oordeel.', [['Volledigheid', 'alle verwachte waarden en relaties zijn aanwezig'], ['Consistentie', 'bronnen spreken elkaar niet tegen'], ['Begrijpelijkheid', 'interpreteerbaar, met duidelijke labels en eenheden']]],
  ['Juist', 'De herkomst is terug te volgen. Dat telt zwaarder nu AI samenvattingen maakt die van feiten te onderscheiden moeten blijven.', [['Nauwkeurigheid', 'geeft de werkelijke waarde correct weer'], ['Geloofwaardigheid', 'wordt als waar en betrouwbaar gezien'], ['Precisie', 'zo exact als het gebruik vraagt'], ['Traceerbaarheid', 'een audittrail van toegang en wijzigingen']]],
  ['Onderhouden', 'Agents werken snel: verouderde data levert net zo snel verouderde antwoorden op.', [['Actualiteit', 'heeft de juiste leeftijd voor het gebruik'], ['Herstelbaarheid', 'behoudt kwaliteit en werking bij een storing'], ['Overdraagbaarheid', 'gaat zonder kwaliteitsverlies tussen systemen over']]],
  ['Veilig toegankelijk', 'Agents zijn nu ook gebruikers waar toegang rekening mee moet houden.', [['Toegankelijkheid', 'bereikbaar voor wie het nodig heeft'], ['Vertrouwelijkheid', 'alleen bereikbaar voor wie bevoegd is'], ['Compliance', 'voldoet aan de geldende regels']]],
];

export const DATA_OWNERSHIP = {
  intro: 'Onder alle vier de kenmerken ligt een vijfde kwaliteit waar de rest van afhangt: gecureerde data heeft een eigenaar. Eigenaarschap is geen nieuw vak, en veel organisaties worstelen er al lang mee. Maar zodra mensen en agents op hoge snelheid op data handelen, is het onmisbaar.',
  roles: [
    ['Data owner', 'Is aanspreekbaar en heeft beslisbevoegdheid over een datadomein.'],
    ['Data steward', 'Doet het dagelijkse werk om de data op niveau te houden.'],
  ],
  reach: 'Nieuw is de reikwijdte. Nu veel meer van ons materiaal gecureerde data wordt, hebben we eigenaren en stewards nodig voor soorten data waar we nooit eerder governance op hadden, zoals werkafspraken, besluitverslagen en specificaties.',
};

/** AI helpt bij cureren. */
export const DATA_AI = {
  intro: 'Gecureerde data maken was altijd al lastig. Zelfs gestructureerde data van bronsystemen naar een warehouse brengen vraagt tijdrovend werk aan profilering, modellering en governance. En de vraag groeit: hoe verder een organisatie komt met AI, hoe meer data uit hoe meer bronnen ze nodig heeft.',
  machine: ['Een nieuwe bron scannen op persoonsgegevens voordat die wordt binnengehaald', 'Data profileren, taggen en classificeren', 'Metadata vinden en vastleggen die data begrijpelijk maakt'],
  human: ['Welke bronnen zijn betrouwbaar?', 'Welke informatie valt buiten de grenzen van wat acceptabel is?', 'Waar kan de data zelfverzekerd fout zijn?'],
  advice: 'Laat zoveel mogelijk mechanisch werk over aan AI en automatisering, zodat het werk behapbaar blijft. Investeer daarnaast in tools die het oordeel ondersteunen, zonder het oordeel zelf over te nemen.',
  loop: 'Zo wordt AI ingezet op het vak dat AI zelf voedt: de data die AI aandrijft, wordt voor een deel door AI gecureerd. Zo halen we de achterstand in en houden we het werk dat komt bij.',
};

export const DATA_SOURCES = [
  'Scaled Agile, AI-Native SAFe: "Curated Data"',
  'ISO/IEC 25012:2008, Software product Quality Requirements and Evaluation (SQuaRE): Data quality model',
  'DAMA International, DAMA-DMBOK: Data Management Body of Knowledge, 2e editie, 2017',
];
