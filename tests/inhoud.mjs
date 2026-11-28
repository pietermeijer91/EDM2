// Kwaliteitscontrole op de inhoud: zoekt naar persoonsgegevens, sleutels en losse eindjes in de bronbestanden.
// Gebruik: node tests/inhoud.mjs   (onderdeel van npm test)
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : /\.(js|jsx|css|html|md)$/.test(f) && files.push(p); });
walk(join(root, 'src'));
files.push(join(root, 'kennisbank.md'));

const checks = [
  ['e-mailadres', /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[A-Za-z]{2,}(?:\.[A-Za-z]{2,})?/g],
  ['telefoonnummer', /(?:\+31|0031|\b0)[1-9](?:[ -]?\d){8}\b/g],
  ['IBAN', /\bNL\d{2}[A-Z]{4}\d{10}\b/g],
  ['API-sleutel of token', /\b(?:sk-ant-[\w-]{10,}|ghp_[A-Za-z0-9]{20,}|github_pat_\w{20,})/g],
  ['los eindje (TODO, FIXME, lorem ipsum)', /\b(?:TODO|FIXME|XXX)\b|lorem ipsum/gi],
];

const hits = [];
for (const f of files) {
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    for (const [what, re] of checks) {
      for (const m of line.matchAll(re)) hits.push(`${relative(root, f)}:${i + 1}  ${what}: ${m[0]}`);
    }
  });
}

if (hits.length) {
  console.error(`✗ Inhoud: ${hits.length} melding(en). Haal persoonsgegevens en losse eindjes weg, of pas tests/inhoud.mjs aan als het terecht is.\n`);
  hits.forEach((h) => console.error('  ' + h));
  process.exit(1);
}
console.log(`✓ Inhoud: ${files.length} bestanden gecontroleerd, geen persoonsgegevens of losse eindjes gevonden.`);
