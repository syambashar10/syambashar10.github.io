import { writeFile } from 'node:fs/promises';
import { renderPage } from '../src/templates/page.js';

// Generate static HTML so content, links, and résumés work without JavaScript.
await writeFile(new URL('../index.html', import.meta.url), renderPage());
console.log('Built index.html from src/data and src/templates.');
