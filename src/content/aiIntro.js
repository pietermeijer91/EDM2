/**
 * Introductie AI-Native EDSN: pagina, welkomstvenster en rondleiding.
 * Teksten in helder Nederlands; pas "Waar staan we" aan als de situatie verandert.
 */

export const INTRO_HERO = {
  kicker: 'Introductie',
  title: 'AI-Native EDSN in vijf minuten',
  lead: 'AI verandert hoe we software bouwen. Wat vroeger weken kostte, kan nu in dagen of uren. Dat is een kans, maar ook een risico: als bouwen bijna niets meer kost, is de vraag niet meer hoeveel we leveren, maar wat het oplevert. AI-Native EDSN is onze manier om daar goed mee om te gaan.',
};

export const INTRO_WHY = [
  ['Bouwen wordt goedkoop', 'Met AI maken teams in korte tijd veel meer output. Uitvoering is niet langer de bottleneck; kiezen wat we bouwen wel.'],
  ['Meer output is niet meer waarde', 'Een stroom slecht afgestemde features maakt het voor netbeheerders en marktpartijen juist ingewikkelder. We sturen daarom op uitkomsten.'],
  ['Verantwoord blijft voorop', 'Energiedata is gevoelig en de keten moet betrouwbaar blijven. Snelheid met AI kan alleen met heldere kaders en mensen die beslissen.'],
];

export const INTRO_KEEP = {
  text: 'AI-Native EDSN is geen nieuwe start. Het bouwt voort op Basis EDSN. Deze dingen blijven gewoon staan:',
  items: ['De Lean-Agile mindset en SAFe als fundament', 'ART’s als vaste teams-van-teams rond waarde', 'De PI-cadans met PI-planning en vaste ritmes', 'Het tactisch vierkant en de vaste rollen in de ART', 'Mensen die beslissen en verantwoordelijk zijn'],
};

/** De grote verschuivingen, elk met een link naar de pagina die het uitlegt. */
export const INTRO_SHIFTS = [
  ['f2', 'Van output naar uitkomst', 'We meten niet hoeveel we leveren, maar wat het oplevert. Een outcome tree met OKR’s verbindt het teamwerk met de strategie.', 'target'],
  ['teams', 'AI-Native teams', 'Kleine teams van drie tot zeven mensen, aangevuld met AI. Ze werken in een eigen flow van align, sense en respond.', 'team'],
  ['pipeline', 'De AI Agent Pipeline', 'Werk stroomt continu van discover naar release. Agents helpen bij analyse, specificatie en bouwen; mensen beoordelen en beslissen.', 'flow'],
  ['intent', 'Intent, specificaties en context', 'Het waarom, het wat en het waar worden expliciet vastgelegd. Zo kan iedereen, mens én agent, vanuit dezelfde basis werken.', 'doc'],
  ['data', 'Curated data', 'AI is zo goed als de data waarop hij werkt. We bereiden onze kennis en data bewust voor: compleet, juist, actueel en veilig.', 'data'],
  ['governance', 'AI Governance en Ethiek', 'Heldere kaders voor kosten, verantwoord gebruik, agents en risico. Ingebouwd in het werk, zodat teams veilig kunnen versnellen.', 'shield'],
];

/** Basis EDSN tegenover AI-Native EDSN. */
export const INTRO_COMPARE = [
  ['Waar sturen we op?', 'Output: features en story points', 'Uitkomsten met OKR’s en key results'],
  ['Hoe ziet een team eruit?', 'Agile team met vaste rollen', 'Klein AI-Native team met capabilities, aangevuld met AI'],
  ['Hoe stroomt het werk?', 'Continuous Delivery Pipeline', 'AI Agent Pipeline: discover, specify, build, validate, release'],
  ['Wat leggen we vast?', 'Stories en acceptatiecriteria', 'Intent, specificaties en context, machineleesbaar'],
  ['Hoe plannen we?', 'PI Planning met PI Objectives', 'PI Outcome Planning met uitkomsten'],
  ['Hoe leren we?', 'Inspect and Adapt aan het eind van de PI', 'Sense and Respond, elke iteratie en dagelijks in het team'],
  ['Hoe borgen we kwaliteit?', 'Reviews en Definition of Done', 'Ingebouwde policies, mens-in-de-lus en curated data'],
];

/** Wat betekent het voor jou? */
export const INTRO_ROLES = [
  ['eng', 'Engineer / Builder', ['Je bouwt samen met AI-agents en bent eigenaar van alles wat ze opleveren.', 'Je schrijft goede specificaties: die worden belangrijker dan de code zelf.', 'Je zet tijd die AI vrijmaakt in voor lastige problemen en kwaliteit.']],
  ['po', 'Product Owner / PM', ['Je stuurt op uitkomsten en key results in plaats van een lijst features.', 'Je legt intentie helder vast, zodat team en agents dezelfde richting op werken.', 'Je stopt bewust met werk dat geen waarde meer oplevert.']],
  ['sm', 'Scrum Master / Team Coach', ['Je helpt het team een eigen ritme van align, sense en respond te vinden.', 'Je brengt domeinkennis over teamflow in, ook in AI-workflows.', 'Je let op een mensgerichte cultuur: aanspreekbaar, kritisch en in balans.']],
  ['rte', 'RTE', ['Je faciliteert PI Outcome Planning en sense & respond-events op ART-niveau.', 'Je bewaakt de balans tussen teamflow en de cadans van de ART.', 'Je werkt samen met de AI Value Architect aan verantwoord AI-gebruik.']],
  ['mt', 'Manager / MT', ['Je kiest de uitkomsten en de mix van ambitie: roofshots én moonshots.', 'Je investeert in curated data, platformen en kaders, niet alleen in features.', 'Je geeft teams ruimte, met heldere grenzen via governance.']],
];

/** Waar staan we? Pas aan als de situatie verandert. */
export const INTRO_STATUS = [
  ['Loopt al', '#1F9E95', ['Het Delivery Model met de AI-Native weergave', 'ARTie, onze eigen chatbot over de werkwijze', 'LACE probeert AI-Native SAFe uit en werkt in het align-sense-respond-ritme']],
  ['In verkenning', '#6E44B8', ['Outcome-gedreven PI-planning met uitkomsten en OKR’s', 'De rol van AI Value Architect', 'Intentie en werkafspraken vastleggen als curated data']],
  ['Volgende stappen', '#2A1650', ['AI-Native werken uitproberen in een eerste ART', 'Kaders voor AI Governance en Ethiek uitwerken', 'Leerlijn voor medewerkers in 2027']],
];

/** Welkomstvenster bij de eerste keer AI-Native. */
export const INTRO_WELCOME = {
  title: 'Welkom bij AI-Native EDSN',
  text: 'Hier zie je hoe we bij EDSN samen met AI sneller, slimmer en verantwoord waarde leveren. Nieuw hier? Begin met de introductie of loop de rondleiding over de Big Picture.',
};

/** AI-Native rondleiding: [plek, titel, tekst, wie]. */
export const AI_TOUR = [
  ['intent', 'Het begint bij het waarom', 'Elke verandering begint bij een helder waarom. Visie, ART-uitkomsten en intentie leggen vast welke problemen we oplossen en voor wie. Specificaties en context maken dat concreet, voor mensen én agents.', 'Product Management en Business Owners'],
  ['pi', 'Uitkomsten plannen, niet output', 'In de PI Outcome Planning kiezen de teams samen de uitkomsten waar ze de komende PI aan werken. Een outcome tree verbindt elk teamdoel met de strategie.', 'De hele ART en de Business Owners'],
  ['teams', 'AI-Native teams', 'Kleine teams met vier capabilities: Product, Builder, Domain Expert en AI. Ze werken in een eigen flow van align, sense en respond, en zijn samen eigenaar van het resultaat.', 'AI-Native teams'],
  ['pipeline', 'Door de AI Agent Pipeline', 'Het werk stroomt continu van discover via specify, build en validate naar release. Agents helpen bij elke stap; mensen beoordelen, beslissen en stoppen wat geen waarde oplevert.', 'De teams en hun agents'],
  ['aiwf', 'Vier lagen eronder', 'Onder de pipeline liggen AI-ondersteunde workflows, ingebouwde kaders, inzicht en bewijs, en gedeelde platformen. Zo hoeft niet elk team het wiel opnieuw uit te vinden.', 'Engineering Enablement en de AI Value Architects'],
  ['data', 'Curated data voedt alles', 'AI is zo goed als de data waarop hij werkt. Daarom bereiden we onze kennis en data bewust voor: compleet, juist, actueel en veilig toegankelijk, met een eigenaar.', 'Data owners en stewards'],
  ['sense', 'Waarnemen en bijsturen', 'Elke iteratie kijkt de ART samen: halen we onze uitkomsten, hoe reageren klanten, en waar kunnen we beter werken? Daarop sturen we direct bij.', 'De hele ART'],
  ['governance', 'Verantwoord en veilig', 'AI Governance en Ethiek is het fundament: heldere kaders voor kosten, verantwoord gebruik, agents en risico. Zo kunnen teams versnellen zonder de keten in gevaar te brengen.', 'Portfolio, LACE en de AI Value Architects'],
];

export const INTRO_SOURCES = ['Gebaseerd op AI-Native SAFe (Scaled Agile, Inc.), vertaald naar EDSN'];
