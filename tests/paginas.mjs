// Kwaliteitscontrole op de site: opent elke pagina in Basis EDSN en AI-Native EDSN.
// Controleert op fouten en React-waarschuwingen, een titel per pagina, deellinks en de mobiele weergave.
// Maakt screenshots van de Big Picture in build/screenshots/.
// Gebruik: npm run build:dev && node tests/paginas.mjs   (onderdeel van npm test)
import { createRequire } from 'node:module';
import { existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const file = resolve(root, 'build/dev.html');
if (!existsSync(file)) { console.error('✗ build/dev.html ontbreekt. Draai eerst: npm run build:dev'); process.exit(1); }
const url = pathToFileURL(file).href;
const shots = resolve(root, 'build/screenshots');
mkdirSync(shots, { recursive: true });

const problems = [];
const MODES = { core: 'Basis EDSN', ai: 'AI-Native EDSN' };

const browser = await chromium.launch();
const open = async (hash = '', width = 1440) => {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const log = [];
  page.on('pageerror', (e) => log.push('Fout: ' + e.message));
  page.on('console', (m) => {
    const t = m.text();
    if ((m.type() === 'error' || m.type() === 'warning') && !/Failed to load resource|ERR_|net::/.test(t)) log.push((m.type() === 'error' ? 'Fout: ' : 'Waarschuwing: ') + t.slice(0, 240));
  });
  await page.goto(url + hash);
  await page.waitForFunction(() => window.__edm && window.__edm.keys().length > 0, null, { timeout: 15000 });
  return { page, log };
};
const go = (page, key, mode) => page.evaluate(([k, m]) => window.__edm.go(k, m), [key, mode]);
const flush = (log, where) => { while (log.length) problems.push(`${where}: ${log.shift()}`); };

// 1. Elke pagina in beide weergaven
const titles = {};
let count = 0;
for (const mode of Object.keys(MODES)) {
  const { page, log } = await open();
  await go(page, null, mode); await page.waitForTimeout(300);
  flush(log, `${MODES[mode]} · Big Picture`);
  const keys = await page.evaluate(() => window.__edm.keys());
  for (const key of keys) {
    await go(page, key, mode); await page.waitForTimeout(60);
    const h1 = (await page.locator('h1').first().innerText().catch(() => '')).trim();
    if (!h1) problems.push(`${MODES[mode]} · ${key}: pagina heeft geen titel`);
    titles[mode + ':' + key] = h1;
    flush(log, `${MODES[mode]} · ${key}`);
    count++;
  }
  await go(page, null, mode); await page.waitForTimeout(1500);
  await page.screenshot({ path: resolve(shots, `big-picture-${mode}.png`) });
  await page.close();
}

// 2. Deellinks: openen in de juiste weergave
const linkCases = [['core', 'rte'], ['core', 't4k'], ['ai', 'architects'], ['ai', 'pipeline'], ['ai', 'governance']].filter(([m, k]) => titles[m + ':' + k] !== undefined);
for (const [mode, key] of linkCases) {
  const hash = mode === 'ai' ? `#ai/${key}` : `#${key}`;
  const { page, log } = await open(hash);
  await page.waitForTimeout(300);
  const h1 = (await page.locator('h1').first().innerText().catch(() => '')).trim();
  if (h1 !== titles[mode + ':' + key]) problems.push(`Deellink ${hash}: opent “${h1}” in plaats van “${titles[mode + ':' + key]}”`);
  await go(page, null, mode); await page.waitForTimeout(200);
  await go(page, key, mode); await page.waitForTimeout(200);
  const back = await page.evaluate(() => location.hash);
  if (back !== hash) problems.push(`Deellink: na navigeren naar ${key} staat in de adresbalk ${back || '(leeg)'} in plaats van ${hash}`);
  flush(log, `Deellink ${hash}`);
  await page.close();
}

// 3. Mobiel: geen horizontaal scrollen op de pagina's
for (const mode of Object.keys(MODES)) {
  const { page, log } = await open('', 400);
  await go(page, null, mode); await page.waitForTimeout(200);
  const keys = await page.evaluate(() => window.__edm.keys());
  for (const key of keys) {
    await go(page, key, mode); await page.waitForTimeout(40);
    const w = await page.evaluate(() => document.documentElement.scrollWidth);
    if (w > 402) problems.push(`Mobiel (400 px) · ${MODES[mode]} · ${key}: pagina is ${w} px breed`);
  }
  flush(log, `Mobiel · ${MODES[mode]}`);
  await page.close();
}
await browser.close();

if (problems.length) {
  console.error(`✗ Pagina's: ${problems.length} probleem/problemen gevonden (${count} pagina's gecontroleerd).\n`);
  [...new Set(problems)].forEach((p) => console.error('  ' + p));
  process.exit(1);
}
console.log(`✓ Pagina's: ${count} pagina's in beide weergaven geopend zonder fouten of waarschuwingen; deellinks en mobiele weergave in orde.`);
console.log(`  Screenshots: build/screenshots/`);
