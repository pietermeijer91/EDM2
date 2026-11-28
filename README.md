# EDSN Delivery Model

De Big Picture van onze werkwijze (Basis EDSN en AI-Native EDSN), met verdiepende pagina's en een zoekbalk.

**Live:** https://pietermeijer91.github.io/EDM2/

## Hoe het werkt

De site is gebouwd in **React**. De broncode staat in `src/`, en wordt gebouwd tot één zelfstandig bestand: `index.html` in de root. GitHub Pages publiceert dat bestand.

Zodra er een wijziging in `src/` op `main` landt, bouwt GitHub Actions de site automatisch opnieuw en zet de nieuwe `index.html` terug in de repo. Je hoeft zelf dus niets te bouwen om iets te publiceren.

| Map / bestand | Wat staat erin |
|---|---|
| `src/config.js` | Instellingen: kleuren, ARTie-link, AI-Native EDSN aan/uit (`aiOpen`) |
| `src/view/buildView.js` | Alle teksten van de pagina's en de data achter de Big Picture |
| `src/content/` | Teksten per onderwerp, zoals de AI Innovation Pipeline (`aiPipeline.js`) |
| `src/components/` | De opmaak: kop, startpagina, Big Picture, artikelpagina en overlays |
| `src/components/pages/` | Pagina-specifieke onderdelen (T4K, Feature Kanban, LACE, Continuous Flow, …) |
| `src/App.jsx` | Gedrag: navigatie, deeplinks, nachtmodus, tour |
| `src/styles.css` | Globale stijlen en animaties |
| `scripts/build.mjs` | Bouwscript (esbuild) |
| `tests/` | Kwaliteitscontrole: inhoud (`inhoud.mjs`) en alle pagina's (`paginas.mjs`) |
| `CLAUDE.md` | Werkafspraken voor Claude (en handig voor iedereen) |
| `kennisbank.md` | Kennisbank voor ARTie in Copilot Studio |

## Lokaal werken

```bash
npm install
npm run dev     # bouwt index.html opnieuw bij elke wijziging; open index.html in je browser
npm run build   # eenmalig bouwen

npx playwright install chromium   # eenmalig, voor de tests
npm run build:dev                 # testversie in build/dev.html
npm test                          # kwaliteitscontrole
```

## Onderhoud met Claude

Twee agents helpen bij het onderhoud. **De mens beslist altijd:** Claude doet voorstellen als pull request, het LACE keurt goed en merget.

| Agent | Wat doet hij? | Wanneer? |
|---|---|---|
| **Wijzigingsagent** (`.github/workflows/claude.yml`) | Maakt een voorstel (pull request) voor een gevraagde wijziging, volgens `CLAUDE.md`, en draait de tests. | Als iemand met schrijfrechten `@claude` noemt in een issue of pull request, of het formulier *Wijziging aan het Delivery Model* gebruikt. |
| **Kwaliteitsagent** (`kwaliteit.yml` en `claude-review.yml`) | Controleert inhoud en alle pagina’s in beide weergaven, maakt screenshots, en Claude leest het voorstel na tegen `CLAUDE.md`. | Bij elke pull request. |

### Zo vraag je een wijziging aan

1. Ga naar **Issues → New issue → Wijziging aan het Delivery Model**.
2. Vul de pagina, de weergave en de wijziging in. Laat `@claude` in de titel staan.
3. Claude reageert in het issue en zet een pull request klaar.
4. Kijk naar de wijziging en de screenshots (bij de kwaliteitscontrole, onder *Artifacts*). Wil je iets anders? Reageer in de pull request met `@claude …`.
5. Goed? Laat iemand van het LACE goedkeuren en mergen. Een paar minuten later staat het live.

### Eenmalig instellen (door een beheerder van de repository)

1. Installeer de [Claude GitHub App](https://github.com/apps/claude) op deze repository.
2. Voeg onder **Settings → Secrets and variables → Actions** één geheim toe:
   - `ANTHROPIC_API_KEY`: een API-sleutel uit de Claude Console (betalen per gebruik, handig voor een team), of
   - `CLAUDE_CODE_OAUTH_TOKEN`: een token van een Claude-abonnement, te maken met `claude setup-token`.
3. Zet onder **Settings → Branches** een regel op `main`: wijzigingen alleen via een pull request, met minstens één goedkeuring en een geslaagde *Kwaliteitscontrole*.
4. Voeg teamleden toe onder **Settings → Collaborators** (schrijfrechten om `@claude` te mogen gebruiken).

Zonder geheim draaien de vaste controles wel; de Claude-review wordt dan overgeslagen.

Bijdragen? Lees [CONTRIBUTING.md](CONTRIBUTING.md).
