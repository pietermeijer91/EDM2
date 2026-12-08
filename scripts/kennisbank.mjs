// Maakt kennisbank.md: alle pagina's van het Delivery Model als platte tekst, voor ARTie.
// De tekst komt uit dezelfde componenten als de site, dus de kennisbank loopt nooit achter.
// Gebruik: npm run kennisbank   (draait ook automatisch na elke build via GitHub Actions)
import * as esbuild from 'esbuild';
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://pietermeijer91.github.io/EDM2/';
const tmp = resolve(root, 'build', 'kennisbank-render.mjs');

// 1. Bundel de view-logica en het artikelcomponent voor Node.
mkdirSync(dirname(tmp), { recursive: true });
await esbuild.build({
  stdin: {
    contents: `
      export { buildView } from './src/view/buildView.js';
      export { default as Article } from './src/components/Article.jsx';
      export { renderToStaticMarkup } from 'react-dom/server';
      export { createElement } from 'react';
      export * as aiTeams from './src/content/aiTeams.js';
      export * as curatedData from './src/content/curatedData.js';
      export * as productVision from './src/content/productVision.js';
      export * as roadmap from './src/content/roadmap.js';
      export * as intent from './src/content/intent.js';
      export * as outcomeDriven from './src/content/outcomeDriven.js';
      export * as aiIntro from './src/content/aiIntro.js';
      export * as aiGovernance from './src/content/aiGovernance.js';
      export * as valueArchitect from './src/content/valueArchitect.js';
      export * as aiPipeline from './src/content/aiPipeline.js';
      export * as aiLifecycle from './src/content/aiLifecycle.js';`,
    resolveDir: root,
    loader: 'js',
  },
  bundle: true,
  platform: 'node',
  banner: { js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);" },
  format: 'esm',
  jsx: 'automatic',
  outfile: tmp,
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.css': 'empty' },
  nodePaths: process.env.NODE_PATH ? process.env.NODE_PATH.split(':') : [],
  logLevel: 'error',
});
const mod = await import(pathToFileURL(tmp).href + '?t=' + Date.now());
const { buildView, Article, renderToStaticMarkup, createElement } = mod;

// Klikbare platen tonen maar één tabblad tegelijk. Voor deze AI-Native pagina's nemen we
// daarom ook de volledige teksten uit de contentbestanden mee (zonder dubbelingen).
const EXTRA = { teams: ['aiTeams'], team: ['aiTeams'], data: ['curatedData'], vision: ['productVision'], roadmap: ['roadmap'], intent: ['intent'], f2: ['outcomeDriven'], aiintro: ['aiIntro'], governance: ['aiGovernance'], architects: ['valueArchitect'], pipeline: ['aiPipeline', 'aiLifecycle'] };
const norm = (t) => t.replace(/\s+/g, ' ').trim().toLowerCase();
function strings(v, acc = []) {
  if (typeof v === 'string') { const t = v.replace(/\s+/g, ' ').trim(); if (t.length >= 30 && /\s/.test(t) && !/^#|^https?:|^[A-Z0-9_]+$/.test(t)) acc.push(t); }
  else if (Array.isArray(v)) v.forEach((x) => strings(x, acc));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => strings(x, acc));
  return acc;
}
function extraFor(key, md) {
  const have = norm(md);
  const seen = new Set();
  const lines = [];
  for (const m of EXTRA[key] || []) for (const t of strings(mod[m])) { const n = norm(t); if (have.includes(n) || seen.has(n)) continue; seen.add(n); lines.push('- ' + t); }
  return lines.length ? '\n\n#### Aanvullend (alle onderdelen van de klikbare platen)\n' + lines.join('\n') : '';
}

// 2. HTML naar leesbare markdown.
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", nbsp: ' ', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', hellip: '…', mdash: '—', ndash: '–', middot: '·', rarr: '→', larr: '←', uarr: '↑', darr: '↓' };
const NOISE = /^(Kopieer link|In dit artikel|Lees meer( →)?|Bekijk →|Gerelateerd|Leestijd.*|Laatst bijgewerkt.*|Terug naar Big Picture|Big Picture|›|·|▶.*|Naar .*|Verdieping: .*|Klik op .*|Ga met de muis .*|Wissel van stand .*|Naar AI-Native SAFe © Scaled Agile, Inc\.)$/;

function toMarkdown(html, related = []) {
  let s = html
    .replace(/<svg[\s\S]*?<\/svg>/g, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/g, ' ')
    .replace(/<h1[^>]*>[\s\S]*?<\/h1>/g, ' ')
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/g, '\n\n#### $1\n\n')
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/g, '\n\n##### $1\n\n')
    .replace(/<li[^>]*>/g, '\n- ')
    .replace(/<(br|hr)\s*\/?>/g, '\n')
    .replace(/<\/(p|div|section|li|ul|ol|figure|figcaption|aside|header|button|span)>/g, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(#?\w+);/g, (m, e) => ENT[e] ?? (e[0] === '#' ? String.fromCodePoint(Number(e.slice(1))) : m));
  const out = [];
  for (let line of s.split('\n')) {
    line = line.replace(/\s+/g, ' ').trim();
    if (!line || NOISE.test(line)) continue;
    if (out[out.length - 1] === line) continue;
    out.push(line);
  }
  const start = out.findIndex((l) => l.startsWith('#### '));
  const end = out.findIndex((l) => /^‹ Vorige|^Volgende ›|^Interne toelichting van EDSN/.test(l));
  let body = out.slice(start < 0 ? 0 : start, end < 0 ? out.length : end);
  // Gerelateerde links staan direct na de kernpunten: die laten we weg.
  const kp = body.indexOf('Kernpunten');
  if (kp >= 0) { const titles = new Set(related); let j = body.length; while (j > kp && titles.has(body[j - 1])) j--; body = body.slice(0, j); }
  // Kernpunten als kop met opsomming.
  const k2 = body.indexOf('Kernpunten');
  if (k2 >= 0) { const items = []; let j = k2 + 1; while (j < body.length && !body[j].startsWith('#')) { items.push('- ' + body[j]); j++; } body = [...body.slice(0, k2), '', '#### Kernpunten', ...items, '', ...body.slice(j)]; }
  // Losse koppen aan hun tekst plakken en lege kopjes weghalen.
  return body.join('\n').replace(/\n(#{4,5} [^\n]+)\n/g, '\n\n$1\n').replace(/\n{3,}/g, '\n\n').trim();
}

// 3. Elke pagina in beide weergaven renderen.
function render(mode, sel) {
  const self = { props: { aiOpen: true, startMode: mode }, state: { mode, sel, aiWelcome: false }, setState() {}, _startTour() {} };
  const view = buildView(self);
  return view;
}

const pages = new Map(); // key -> { title, core, ai }
for (const mode of ['core', 'ai']) {
  const order = render(mode, null).pageOrder;
  for (const key of order) {
    const view = render(mode, key);
    if (!view.page) continue;
    let md;
    try { md = toMarkdown(renderToStaticMarkup(createElement(Article, { view })), (view.page.related || []).map((r) => r.title)); if (mode === 'ai') md += extraFor(key, md); } catch (e) { console.warn(`Overgeslagen: ${mode}/${key}: ${e.message}`); continue; }
    const entry = pages.get(key) || { title: view.page.title, order: pages.size, core: null, ai: null };
    if (mode === 'ai') entry.aiTitle = view.page.title;
    entry[mode] = md;
    pages.set(key, entry);
  }
}

// 4. Wegschrijven.
const today = new Date().toISOString().slice(0, 10);
let out = `# EDSN Delivery Model – kennisbank voor ARTie

Bron: het EDSN Delivery Model (${SITE}). Automatisch gemaakt uit de site op ${today}; niet met de hand bewerken.

Het Delivery Model kent twee weergaven: **Basis EDSN** (onze Lean-Agile werkwijze, gebaseerd op SAFe) en **AI-Native EDSN** (hoe mensen en AI samen waarde leveren). Per onderdeel staat aangegeven welke weergave het betreft.

Instructie voor ARTie: antwoord alleen op basis van deze kennisbank. Noem of het om Basis of AI-Native EDSN gaat en geef altijd de link van het onderdeel. Staat het antwoord er niet in, zeg dat dan en verwijs naar het LACE-team.
`;
let n = 0;
for (const [key, p] of pages) {
  const same = p.core && p.ai && p.core === p.ai;
  out += `\n---\n\n## ${p.aiTitle && !p.core ? p.aiTitle : p.title}\n\n`;
  if (p.core) out += `### Basis EDSN\n\nLink: ${SITE}#${key}\n\n${p.core}\n\n`;
  if (p.ai && !same) out += `### AI-Native EDSN${p.aiTitle && p.aiTitle !== p.title ? ` (${p.aiTitle})` : ''}\n\nLink: ${SITE}#ai/${key}\n\n${p.ai}\n\n`;
  if (same) out += `(In AI-Native EDSN gelijk: ${SITE}#ai/${key})\n\n`;
  n++;
}
writeFileSync(resolve(root, 'kennisbank.md'), out.trim() + '\n');
rmSync(tmp, { force: true });
console.log(`kennisbank.md gemaakt: ${n} onderdelen, ${Math.round(out.length / 1024)} KB`);
