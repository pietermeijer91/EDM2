# EDSN Delivery Model – werkafspraken voor Claude

Dit is het EDSN Delivery Model (EDM): de Big Picture van de werkwijze (WoW) van EDSN, gebaseerd op SAFe. Live op https://pietermeijer91.github.io/EDM2/. Eigenaar van de inhoud is het LACE (Lean-Agile Center of Excellence) van EDSN.

## De belangrijkste regel: de mens beslist

- Je maakt **voorstellen**, altijd als pull request. Push nooit rechtstreeks naar `main`.
- Wijzig de **inhoud van de WoW** (rollen, events, mandaten, afspraken) alleen als het issue daar expliciet om vraagt. Twijfel je of iets een inhoudelijke keuze is, vraag het dan in een reactie in plaats van het zelf te beslissen.
- Vul nooit zelf antwoorden in bij de vakken **“Bij EDSN – nog in te vullen”**. Dat zijn keuzes van mensen.
- Laat het LACE de pull request reviewen en mergen.

## Schrijven

- Nederlands, helder en kort. Spreek de lezer aan met “je”. Geen jargon als het niet hoeft; SAFe-termen (ART, PI, Feature, Business Owner) blijven Engels.
- Volg de toon en lengte van de bestaande pagina’s. Liever één zin minder dan één zin meer.
- **Eigen woorden.** Neem nooit letterlijk teksten over uit SAFe-artikelen, trainingen of andere bronnen. Vat samen en vertaal naar de EDSN-situatie, en zet onderaan een korte bronvermelding.
- Geen cijfers of claims zonder bron.
- **Geen persoonsgegevens** (namen van medewerkers, e-mailadressen, telefoonnummers) en geen vertrouwelijke EDSN-informatie. De site is openbaar.

## Twee weergaven

De site heeft **Basis EDSN** (`core`) en **AI-Native EDSN** (`ai`).

- Teksten die per weergave verschillen: `L('tekst Basis EDSN', 'tekst AI-Native EDSN')` in `src/view/buildView.js`.
- Een wijziging voor AI-Native mag **Basis EDSN niet veranderen**, en andersom, tenzij het issue om beide vraagt.
- Kleuren:
  - Basis EDSN: navy `#1B2A5C`, blauw `#0072BC`, cyaan `#00A6D6`, oranje `#F39200`, groen `#95C11F`.
  - AI-Native EDSN: paars `#6E44B8`, donkerpaars `#3A1D6E` / `#2A1650`, zacht paars `#8C6BD1`, groen `#00807E` en `#1F9E95` als accent. Grote balken krijgen het verloop van `#2A1650` naar `#6E44B8`.
  - Oranje is in AI-Native alleen voor de EDSN-huisstijl (logo, ARTie-knop, streep onder de titel). Gebruik in AI-Native-pagina’s de kleuren uit `src/components/ai/parts.jsx` (`AI.*`).

## Waar staat wat

| Wat | Waar |
|---|---|
| Teksten van de meeste pagina’s (`I.<sleutel>`, `C.<sleutel>`), navigatie, inhoudsopgave per pagina | `src/view/buildView.js` |
| Teksten van de rijke AI-Native pagina’s | `src/content/*.js` (pipeline, Value Architect, lifecycle, werkformulieren, rollen, governance) |
| Opmaak per pagina | `src/components/pages/*.jsx` |
| De Big Picture zelf | `src/components/BigPicture.jsx` |
| Algemene artikelpagina (kop, samenvatting, zijbalk, ‘Kopieer link’) | `src/components/Article.jsx` |
| Instellingen (kleuren, ARTie-link, AI-Native open) | `src/config.js` |
| Kennisbank voor ARTie (Copilot Studio) | `kennisbank.md` |

- De sleutel van een pagina staat in de link: `#rte` (Basis EDSN) of `#ai/architects` (AI-Native EDSN).
- Een nieuwe rijke pagina: content in `src/content/`, component in `src/components/pages/` die `null` teruggeeft tenzij `view.page.is…` waar is, een vlag en inhoudsopgave in `buildView.js`, en de component opnemen in `Article.jsx`.
- **Wijzig `index.html` in de root nooit.** Die wordt na de merge automatisch gebouwd door `.github/workflows/build.yml`.
- Pas je inhoud aan die ook in `kennisbank.md` staat, werk dan die sectie bij, zodat ARTie hetzelfde vertelt als de site.

## Bouwen en testen

```bash
npm install
npx playwright install chromium   # eenmalig
npm run build:dev                 # bouwt build/dev.html (met React-waarschuwingen)
npm test                          # kwaliteitscontrole: inhoud + alle pagina's in beide weergaven
```

`npm test` moet slagen voordat je een pull request voorstelt. De test:
- zoekt naar persoonsgegevens en losse eindjes in `src/` (`tests/inhoud.mjs`);
- opent elke pagina in Basis en AI-Native EDSN en controleert op fouten en React-waarschuwingen, deellinks en mobiele weergave (`tests/paginas.mjs`);
- maakt screenshots in `build/screenshots/`.

## Pull request

- Titel in het Nederlands, kort: wat verandert er voor de lezer.
- Beschrijf: welke pagina’s, welke weergave (Basis, AI-Native of beide), en of er inhoudelijke WoW-keuzes in zitten.
- Houd een pull request klein: één onderwerp.
