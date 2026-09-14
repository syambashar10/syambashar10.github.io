import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderPage } from '../src/templates/page.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const html = await readFile(resolve(root, 'index.html'), 'utf8');
assert.equal(html.replaceAll('\r\n', '\n'), renderPage(), 'index.html is stale. Run npm run build.');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, 'Duplicate HTML IDs');
let checked = 0;

async function checkReference(reference, source) {
  if (/^(?:https?:|mailto:|tel:|data:)/.test(reference)) return;
  if (reference.startsWith('#')) {
    assert.ok(ids.includes(reference.slice(1)), `Missing anchor: ${reference}`);
    return;
  }
  const path = decodeURIComponent(reference.split(/[?#]/)[0]);
  await access(resolve(dirname(source), path));
  checked += 1;
}
for (const [, reference] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
  await checkReference(reference, resolve(root, 'index.html'));
}
async function checkSource(directory) {
  for (const item of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, item.name);
    if (item.isDirectory()) { await checkSource(path); continue; }
    const source = await readFile(path, 'utf8');
    const imports = item.name.endsWith('.css')
      ? [...source.matchAll(/@import\s+['"]([^'"]+)['"]/g)]
      : [...source.matchAll(/(?:from\s+|import\s*)['"](\.[^'"]+)['"]/g)];
    for (const [, reference] of imports) await checkReference(reference, path);
    if (item.name.endsWith('.css')) {
      for (const [, reference] of source.matchAll(/url\(\s*['"]?([^'"\s)]+)['"]?\s*\)/g)) {
        await checkReference(reference, path);
      }
    }
  }
}
await checkSource(resolve(root, 'src'));
console.log(`Checks passed: reproducible HTML, ${ids.length} unique IDs, internal anchors, and ${checked} asset/module references.`);
