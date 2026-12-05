/**
 * Teksten voor de pagina Intent, Specifications, and Context in AI-Native EDSN.
 * Gebaseerd op het AI-Native SAFe-artikel "AI-Native Intent, Specifications, and Context" (Scaled Agile), vertaald naar de situatie van EDSN.
 */

export const ISC_INTRO = 'Wil je van AI een precieze, betrouwbare partner maken in plaats van een algemene chatbot, dan zijn drie pijlers nodig: intentie, specificaties en context. Zonder die combinatie werkt AI in een vacuüm en komt ze met irrelevante of verzonnen antwoorden. Zijn de pijlers helder en met elkaar verbonden, dan hebben alle mensen en agents één gemeenschappelijke taal.';

export const ISC_PILLARS = [
  { key: 'intent', q: 'Waarom?', title: 'Intentie', text: 'De strategie waarmee de ART haar visie en uitkomsten waarmaakt: welke verandering ze wil bereiken en welke problemen ze daarvoor kiest op te lossen.' },
  { key: 'spec', q: 'Wat en hoe?', title: 'Specificaties', text: 'Maken van de intentie voldoende oplossingsdetail: levende, machineleesbare documenten die zeggen hoe een goede oplossing eruitziet en binnen welke grenzen ze moet blijven.' },
  { key: 'context', q: 'Waar?', title: 'Context', text: 'Ons begrip van de omgeving waarin het product moet slagen. Niet alleen hoe die er nu uitziet, maar ook hoe snel ze verandert.' },
];

export const ISC_PILLARS_NOTE = 'De drie hangen van elkaar af en beïnvloeden elkaar. Maak je ze expliciet, dan zijn ze het gedeelde fundament waar de ART vanuit redeneert, of de volgende beslissing nu door een mens of een agent wordt genomen.';

/** Intentie. */
export const ISC_INTENT = {
  intro: 'Intentie is het doel achter een uitkomst: het waarom dat een key result meet, niet alleen het getal zelf. Productvisie en ART-uitkomsten geven het uiteindelijke waarom; in de intentie wordt dat waarom specifiek. Welke klanten bedienen we, welke problemen lossen we op, op welke weddenschappen zetten we in, en waarom is elk ervan de moeite waard? Intentie blijft in de taal van het waarom: een niveau concreter dan de uitkomsten en net niet hoe de oplossing wordt gebouwd.',
  ai: 'Voor mensen geeft een helder waarom de gedeelde reden achter de vele beslissingen die een team elke dag neemt. Voor AI geeft het een "functioneel karakter": een vast referentiepunt om vanuit te redeneren als prioriteiten botsen of iets onduidelijk is. AI versterkt wat je erin stopt. Is de intentie vaag, dan levert AI vage, algemene resultaten. Is ze helder, dan wordt AI een betrouwbare partner in plaats van alleen gereedschap.',
  ladder: [
    ['Productvisie', 'De bestemming', 'vision'],
    ['ART-uitkomsten', 'Meetbare doelen', 'artoutcomes'],
    ['Strategie-intentie', 'Waar spelen we, hoe winnen we?', null],
    ['Uitvoeringsintentie', 'Toetsbare weddenschappen', null],
    ['Specificaties', 'Wat en hoe', null],
  ],
  strategy: 'Visie en ART-uitkomsten beschrijven de bestemming, niet de weg ernaartoe. Strategie-intentie voegt de volgende laag toe met de twee kernkeuzes van elke productstrategie.',
  play: ['Waar spelen we?', 'Welke klanten met onvervulde behoeften kunnen wij het best bedienen, waar hebben we een geloofwaardige kans om te winnen, en net zo bewust: waar doen we niet aan mee? Een segment verdient zijn plek omdat we er kunnen winnen, niet omdat het het grootst is.'],
  win: ['Hoe winnen we?', 'Waarom kiezen die klanten voor dit product en niet voor een alternatief? Welke waarde vinden ze nergens anders, en hoe maken positionering, prijs en verpakking daar een reden van om te kiezen en te blijven kiezen?'],
  artifacts: ['Segmentatiebrief', 'Product tree', 'Waardepropositie'],
  artifactsNote: 'Die keuzes leunen op het begrip uit de context, en wijzen omgekeerd aan waar dat begrip dieper moet naarmate de strategie scherper wordt.',
  exec: 'Elke output van de ART komt voort uit intentie. Waarom denken we dat deze output de strategie verder helpt? Wat leren we ervan, en waarom moeten we dat weten? Welke aanname toetsen we, welk risico brengen we in kaart?',
  execTypes: [
    ['Experimenten en prototypes', 'Om te leren', 'Elk beantwoordt een vraag die de strategie nog niet kan beslechten, en levert het bewijs om door te zetten of bij te sturen. Een resultaat dat een kansloos idee vroeg stopt, is hier waarde, geen mislukking.'],
    ['Features en enablers', 'Om te bouwen', 'Elk heeft een benefit hypothesis: de waarde die een feature moet opleveren, of het toekomstige werk dat een enabler veiliger en sneller maakt. Het waarom is een argument waar het team nu genoeg vertrouwen in heeft om op te handelen.'],
  ],
  execNote: 'Elk van deze begint als uitvoeringsintentie en wordt uitgewerkt in specificaties voordat het als eenheid van werk en leren door de pipeline stroomt, altijd terug te leiden naar de intentie die het in gang zette.',
  human: {
    intro: 'Elke keuze hier is een kwestie van oordeel: welke klanten, waar winnen we, welke weddenschappen zijn het waard? In de intentie beslist een organisatie wat ze belangrijk vindt en wat ze wil bereiken. Dat zijn besluiten die mensen moeten nemen en dragen.',
    agents: ['Synthetiseren wat de context vertelt', 'Segmentatieopties modelleren', 'Concepten schrijven', 'De redenering kritisch toetsen'],
    people: ['De keuze maken', 'De verantwoordelijkheid dragen', 'De intentie verinnerlijken'],
    internal: 'Opschrijven is maar de helft. Wie intentie bepaalt en wie ernaar handelt, moet haar ook verinnerlijken. Intentie die een agent heeft gegenereerd maar die het team nooit echt draagt, verliest haar doel, hoe goed ze ook leest. Zo blijven mensen baas over hun tools.',
  },
};

/** Specificaties. */
export const ISC_SPEC = {
  intro: 'Specificaties maken van intentie oplossingsdetail waar mensen en agents mee kunnen bouwen. Dit volgt het opkomende patroon van spec-driven development, met tools als OpenSpec, GitHub Spec Kit en AWS Kiro. De tools zullen veranderen, het patroon blijft. Het is de AI-Native opvolger van behavior-driven development (BDD): waar BDD verwacht gedrag uitvoerbaar maakte, wordt nu de specificatie het document waar AI vanuit bouwt en op wordt afgerekend.',
  types: [
    ['Functionaliteitsspecificatie', 'Beschrijft de beoogde oplossing: wat een goede oplossing doet, en hoe het team weet dat ze dat doet. Eén specificatie per capability of leerweddenschap.'],
    ['Policyspecificatie', 'Legt de grenzen vast waarbinnen elke oplossing moet blijven. Een policy geldt voor al het werk en wordt geërfd, niet steeds herhaald.'],
  ],
  anatomy: [
    ['Gedrag', 'Wat de oplossing doet bij welke input.'],
    ['Ontwerp', 'De vorm van de oplossing, vastgelegd voordat er code wordt gegenereerd.'],
    ['Tests', 'Dat de oplossing werkt zoals bedoeld, en vooral dat ze de intentie waarmaakt. AI-functionaliteit is niet-deterministisch, dus testen moet omgaan met de variatie in antwoorden van taalmodellen.'],
  ],
  life: [
    ['Kortlevend', 'Experimenten en prototypes', 'Stuurt één leermoment. Daarna blijft alleen een verslag van wat is geprobeerd. Niet verspild: het bewijs werkt de intentie en context bij.'],
    ['Duurzaam', 'Features en enablers', 'De capability blijft bestaan en de specificatie groeit mee. Daarom is de specificatie, niet de gegenereerde code, het bezit dat de moeite waard is om te bewaren.'],
  ],
  goodFunc: [
    ['Herleidbaar', 'naar de intentie die erachter zit'],
    ['Op zichzelf staand', 'benoemt wat het raakt en wat buiten scope valt'],
    ['Op maat', 'genoeg detail om te genereren, compact genoeg om te reviewen'],
    ['Toetsbaar', 'tegen de intentie en de policies die gelden'],
  ],
  policies: [
    ['Systeemkwaliteiten', 'Hoe goed de oplossing het doet: performance, security, schaalbaarheid, betrouwbaarheid. De non-functionele eisen uit SAFe, nu vastgelegd zodat ze hefboom geven.'],
    ['Standaarden', 'Externe en interne regels: een verplichte versleutelingsstandaard, een goedgekeurd protocol, een wettelijke verplichting, een set goedgekeurde componenten. Eén keer gekozen, overal nageleefd.'],
    ['Processen', 'Hoe het werk verloopt en wanneer het af is. Een Definition of Done is een procespolicy: mensen en agents delen één lat. Goedkeuringsmodellen en mens-in-de-lus-momenten horen hier ook bij.'],
  ],
  reach: 'Wat AI verandert, is het bereik. Als agents in hoog tempo oplossingen genereren, wordt een policy die één keer machineleesbaar is vastgelegd bij elke oplossing gecontroleerd, in plaats van afhankelijk van wie er toevallig reviewt. Kwaliteit bouw je in, je inspecteert haar niet achteraf, zei Deming al. Een expliciete policy houdt dat principe overeind op machinesnelheid.',
  goodPol: [
    ['Afgebakend', 'helder wanneer de policy geldt'],
    ['Toetsbaar en gekwantificeerd', 'objectieve maatstaven, geen ambities'],
    ['Herleidbaar naar de bron', 'de standaard, regel of context waar ze vandaan komt'],
  ],
  context: 'Context vertelt een functionaliteitsspecificatie waarop ze moet testen: de omstandigheden, randgevallen en faalscenario’s bepalen waar test- en evaldekking het diepst moet zijn. Context vormt ook policies: welke gelden, en hoe fijnmazig. Hoe scherper we onze context begrijpen, hoe beter een regel die eerst overal gold, kan worden beperkt tot de delen die hem echt nodig hebben.',
};

/** Context. */
export const ISC_CONTEXT = {
  intro: 'Productcontext beschrijft de omgeving waarin een product werkt: data, systemen en de mensen die het gebruiken. AI-Native SAFe voegt daar de agents en modellen aan toe die met ons product werken. Een goed beeld van de context schept vertrouwen in de betrouwbaarheid van AI, helpt storingen voorzien en laat nieuwe kansen zien.',
  aspects: [
    ['Klant', 'Hoe gebruikers het product ervaren: hun gewoonten, omgeving en werkomstandigheden, hun behoeften en verwachtingen. Vastgelegd in bijvoorbeeld empathie-interviews en customer journeys. En hoe snel die verwachtingen veranderen nu AI bijstelt wat mensen van een product verwachten.', 'Hoe netbeheerders en marktpartijen met onze diensten werken.'],
    ['Markt', 'Het speelveld: concurrenten en alternatieven, de kopers en de ritmes en momenten die bepalen wanneer een zet landt. Dat speelveld verandert sneller nu AI-Native nieuwkomers klanten in een fractie van de tijd bereiken.', 'De ontwikkelingen in de energiemarkt en de energietransitie.'],
    ['Operationeel', 'De fysieke en operationele werkelijkheid: de infrastructuur waar het product op leunt, de omgevingen waarin het draait en hoe het wordt ondersteund en onderhouden.', 'Onze platformen, IT Foundation en de eisen aan beschikbaarheid.'],
    ['Ecosysteem', 'Het netwerk waar het product van afhangt en aan bijdraagt: gekoppelde producten, interfaces en systemen, en steeds vaker agents en modellen die er direct op handelen. Bepaalt hoeveel het product kan veranderen zonder iets te breken.', 'Ketenpartijen, berichtenverkeer en koppelingen in de keten.'],
    ['Regelgeving', 'De externe regels die grenzen stellen: standaarden, wettelijke plichten en eisen per land, van de AVG tot sectorregels en nieuwe AI-regels zoals de EU AI Act. Zelden onderhandelbaar, en snel in beweging.', 'Energiewet, codes en toezicht, AVG en de EU AI Act.'],
  ],
  current: 'Elke context is in beweging, vaak meerdere tegelijk. Een concurrent lanceert, een regel verandert, een klantverwachting verschuift: een beeld dat op één moment is vastgelegd, klopt al snel niet meer. Context bijhouden is daarom een vaste discipline, geen fase die je afrondt.',
  split: [['Agents signaleren', 'Volgen concurrenten, regelgeving en het ecosysteem en melden wat verschuift, veel sneller dan mensen alleen kunnen.'], ['Mensen duiden', 'Beoordelen wat het signaal betekent en wegen de gevolgen. De interpretatie blijft menselijk.']],
  depth: 'Het beeld hoeft niet overal even diep te zijn. Het wordt scherper waar de intentie scherper wordt: kiest de strategie een segment of probleem, dan onderzoekt de ART dat deel van haar omgeving grondig en laat de rest rusten tot de focus verschuift.',
};

/** In de praktijk. */
export const ISC_PRACTICE = {
  intro: 'Zijn intentie, specificaties en context als één verbonden geheel vastgelegd, dan hoeft niemand een agent nog vanaf nul te briefen. Een korte vraag is genoeg: de agent haalt wat hij nodig heeft uit de stapel eromheen. Omdat alles één keer is vastgelegd en gedeeld, redeneren alle mensen en agents vanuit dezelfde antwoorden. Dat maakt het resultaat consistenter en betrouwbaarder.',
  flow: [
    ['Mens', 'Stelt een korte vraag', 'human'],
    ['Agent', 'Haalt uitkomsten, intentie, specificaties, policies en context op', 'agent'],
    ['Agent', 'Schrijft een conceptspecificatie', 'agent'],
    ['Mens', 'Beoordeelt en keurt goed', 'human'],
  ],
  autonomy: 'In agentic workflows kan de agent zo’n specificatie zelfstandig opstellen en ter beoordeling aanbieden. De mens beoordeelt dan in plaats van zelf alles bij elkaar te zoeken. Die autonomie is alleen veilig als de stapel samenhangend en actueel blijft.',
  keep: [
    ['Samenhangend door traceerbaarheid', 'De drie lagen verwijzen naar elkaar. Verandert de intentie, dan bereikt die verandering de specificaties en context die ervan afhangen.'],
    ['Actueel door terugkoppeling', 'De stapel is de input voor de AI Agent Pipeline, en wat de pipeline leert, komt terug: discovery verdiept intentie en context, specificeren scherpt ze aan, en releasen toetst ze aan de werkelijkheid.'],
    ['Bruikbaar als Curated Data', 'Vastgelegd is niet genoeg. Intentie, specificaties en context moeten beheerd, vindbaar en betrouwbaar zijn om op te kunnen bouwen.'],
  ],
  close: 'Of je nu een AI-Native of een traditioneel product bouwt: teams hebben een gedeelde werkelijkheid nodig. Een heldere verbinding tussen intentie, specificaties en context houdt teams consistent van concept tot levering. Door feedback uit de AI Agent Pipeline steeds te benutten, stoppen teams snel met doodlopende paden en grijpen ze nieuwe kansen. Zo worden mensen sterker door hun tools, en worden de producten beter.',
};

export const ISC_SOURCES = [
  'Scaled Agile, AI-Native SAFe: "AI-Native Intent, Specifications, and Context" (laatst bijgewerkt 30 juni 2026)',
  'Stephen Bungay, The Art of Action, 2011',
  'A.G. Lafley en Roger L. Martin, Playing to Win, 2013',
  'Birgitta Böckeler, Understanding spec-driven development (martinfowler.com)',
  'W. Edwards Deming, Out of the Crisis',
];
